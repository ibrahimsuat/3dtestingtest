import * as THREE from 'three/webgpu';
import {
  Fn, If, Loop, Break, vec2, vec3, vec4, float, int, uv, texture, uniform, output, mrt, mix, max, min, pow, exp, abs, dot, length, clamp,
  smoothstep, step, floor, sqrt, select, screenCoordinate, getViewPosition, sRGBTransferOETF, interleavedGradientNoise, fract,
} from 'three/tsl';
import { ao } from 'three/addons/tsl/display/GTAONode.js';
import { smaa } from 'three/addons/tsl/display/SMAANode.js';
import { AIR } from './air.js';
import { BLANK, blankLinear, enc, dec, airColN, fx, SUNU, SCENE_DEPTH, overlayShared, fragZ } from './kit.js';
import {
  grade, rainFall, rand, uGlow, uExposure, uSaturation, uContrast, uNeutral, uAgx, uSplit, uCine, uVibrance, uLift, uTint,
} from './gen/post.tsl.js';

// How a frame is made.
//  1. The still world is drawn into an HDR target, larger than the screen and multisampled.
//  2. Its depth is copied to a plain one-value-per-pixel texture, and ambient occlusion at two scales is worked out
//     from that and multiplied in, together with the air: the veil of haze and the shafts of sunlight in it.
//  3. That sample is blended into a history: by temporal anti-aliasing while the view turns, as a running average at
//     rest. While the camera rests, every new sample is drawn with a sub-pixel shift, so the average settles into a
//     clean still: smooth edges, no shading noise.
//  4. Things that move (cars, people, highlights) are drawn on their own and laid over the average.
//  5. One last pass adds glow, tone maps each sub-sample, sharpens and grades; SMAA then smooths what edges are left.
//
// Each sample is drawn in a compressed form (x / (1 + max)), so that the hardware averages the multisampling without
// one bright sub-sample swamping an edge. It is expanded again before it joins the running average, which is kept in
// scene light; the last pass tone maps each sub-sample before it averages them down to the screen.
//
// All of it is written in three.js's shading language, so the same passes run on WebGPU and on WebGL 2.

const LUMA = vec3(0.2126, 0.7152, 0.0722);
export { overlayShared };

/** Every material drawn in the overlay pass tests itself against the still world's depth. */
export function overlayPatch(mat, depth = true) {
  if (depth) {
    fx(mat).color.push(() => {
      fragZ.greaterThan(overlayShared.tSceneDepth.sample(screenCoordinate.xy.div(overlayShared.uOverRes)).r.add(0.00002)).discard();
    });
  }
  if (mat.transparent) {
    // keep a proper alpha in the overlay target, so it can be laid over the picture afterwards
    mat.blending = THREE.CustomBlending; mat.blendSrc = THREE.SrcAlphaFactor; mat.blendDst = THREE.OneMinusSrcAlphaFactor;
    mat.blendSrcAlpha = THREE.OneFactor; mat.blendDstAlpha = THREE.OneMinusSrcAlphaFactor;
  }
  mat.needsUpdate = true;
  return mat;
}

const hdrTarget = (samples, depthTexture) => {
  const t = new THREE.RenderTarget(1, 1, { type: THREE.HalfFloatType, samples, colorSpace: THREE.LinearSRGBColorSpace, ...(depthTexture ? { depthTexture } : {}) });
  t.texture.generateMipmaps = false;
  t.texture.name = 'output';   // what the compressing output below is written to
  return t;
};
const flatTarget = (type = THREE.HalfFloatType) => { const t = new THREE.RenderTarget(1, 1, { type, depthBuffer: false }); t.texture.generateMipmaps = false; return t; };
const pass = (fragmentNode) => { const m = new THREE.NodeMaterial(); m.fragmentNode = fragmentNode; m.depthTest = false; m.depthWrite = false; m.toneMapped = false; m.blending = THREE.NoBlending; return m; };

export class Post {
  constructor(renderer, { samples = 4, glow = true, ao: aoOn = true } = {}) {
    const r = this.r = renderer;
    this.aoOn = aoOn; this.glowOn = glow; this.n = 0; this.frame = 0;
    // WebGPU multisamples by four or not at all
    samples = r.backend.isWebGPUBackend ? (samples >= 4 ? 4 : 1) : samples;
    // every material's finished colour is compressed on its way into the world's targets
    this.encode = mrt({ output: vec4(enc(output.rgb), output.a) });
    this.depthMS = new THREE.DepthTexture(1, 1);
    this.target = hdrTarget(samples, this.depthMS);
    this.over = hdrTarget(samples);
    this.mirror = hdrTarget(samples);        // the world as the water sees it
    this.flat = new THREE.RenderTarget(1, 1, { depthTexture: SCENE_DEPTH }); this.flat.texture.generateMipmaps = false;
    this.acc = [flatTarget(), flatTarget()]; this.cur = flatTarget(); this.prevVP = new THREE.Matrix4();
    this.ldr = flatTarget(THREE.UnsignedByteType);
    this.mips = [];
    this.quad = new THREE.QuadMesh();
    const at = uv();

    // ---- depth: the multisampled depth, one value per pixel
    {
      const m = new THREE.NodeMaterial();
      m.depthNode = texture(this.depthMS, at).r; m.fragmentNode = vec4(0, 0, 0, 1);
      m.depthTest = true; m.depthFunc = THREE.AlwaysDepth; m.depthWrite = true; m.toneMapped = false;
      this.depthMat = m;
    }
    const tDepth = texture(SCENE_DEPTH);

    // ---- one sample joins the average: occlusion and the air go in here
    const U = this.accU = {
      tSample: texture(this.target.texture), aoAmount: uniform(1), ao2Amount: uniform(0.6),
      uProjInv: uniform(new THREE.Matrix4()), uCamWorld: uniform(new THREE.Matrix4()), uCamPos: uniform(new THREE.Vector3()),
      uSunDir: uniform(new THREE.Vector3(0, 1, 0)), uAirAmb: uniform(AIR.amb), uAirSun: uniform(AIR.sun),
      uFog: uniform(new THREE.Vector4(0, 100, 0, 0)),     // thickness per metre at the ground, height it thins over, distance it starts at, on or off
      uShaft: uniform(new THREE.Vector4(0, 500, 14, 0)),  // strength per metre, reach in metres, steps, a new offset for every sample
    };
    if (aoOn) {
      // the occlusion passes look through a stand-in camera that is given the sample's own matrices
      this.aoCam = new THREE.PerspectiveCamera();
      this.gtao = [0, 1].map((i) => {
        const g = ao(tDepth, null, this.aoCam);
        g.distanceExponent.value = i ? 1.2 : 1.5; g.distanceFallOff.value = 1; g.scale.value = i ? 1.0 : 1.2; g.samples.value = 16;
        g.useTemporalFiltering = true;   // another set of directions for every sample, so the grain averages away
        return g;
      });
    }
    // The air has two parts. The veil thickens towards the ground and with distance, and takes the colour of the sky
    // in the direction looked at. The shafts are the sunlight the air itself catches: the line of sight is walked in
    // steps and each step asks the sun's shadow map whether the sun reaches it, so beams show between the towers and
    // the towers' shadows stand in the air as well as on the ground.
    const accum = (withAO) => Fn(() => {
      const c = dec(U.tSample.sample(at).rgb).toVar();
      if (withAO) {
        const a = mix(1.0, this.gtao[0].getTextureNode().sample(at).r, U.aoAmount).mul(mix(1.0, this.gtao[1].getTextureNode().sample(at).r, U.ao2Amount));
        // occlusion belongs to the sky light, so it bites less where the sun is full on a surface
        const occ = mix(a, 1.0, smoothstep(0.55, 1.5, dot(c, LUMA)).mul(0.42)).toVar();
        // light that does get into a crevice has bounced off the walls: it comes out a little warmer
        c.mulAssign(mix(vec3(occ), pow(vec3(occ), vec3(0.86, 1.0, 1.14)), 0.5));
      }
      If(U.uFog.w.greaterThan(0.5), () => {
        const z = tDepth.sample(at).r.toVar();
        const v = getViewPosition(at, z, U.uProjInv).toVar();
        const C = U.uCamPos, Dw = U.uCamWorld.mul(vec4(v, 1.0)).xyz.sub(C).toVar();
        const L = length(Dw).toVar(), D = Dw.div(L).toVar(), cs = dot(D, U.uSunDir).toVar();
        If(z.lessThan(0.999999), () => {
          // the sky has its own air painted in; everything else is seen through the veil
          const s0 = min(U.uFog.z, L).toVar(), k = D.y.div(U.uFog.y).toVar();
          const a = exp(max(C.y.add(D.y.mul(s0)), -4.0).div(U.uFog.y).negate()).toVar(), b = exp(max(C.y.add(D.y.mul(L)), -4.0).div(U.uFog.y).negate()).toVar();
          const thick = select(abs(k).greaterThan(1e-4), a.sub(b).div(k), L.sub(s0).mul(a));
          const T = exp(max(U.uFog.x.mul(thick), 0.0).negate()).toVar();
          // far out everything is air, so the land meets the sky without an edge
          T.mulAssign(smoothstep(650.0, 1300.0, L).oneMinus());
          c.assign(c.mul(T).add(airColN(cs, U.uAirAmb, U.uAirSun).mul(T.oneMinus())));
        });
        const reach = min(L, U.uShaft.y).toVar(), ds = reach.div(U.uShaft.z).toVar();
        const j = fract(interleavedGradientNoise(screenCoordinate.xy).add(U.uShaft.w)).toVar(), lit = float(0.0).toVar();
        Loop({ start: int(0), end: int(24), type: 'int', condition: '<' }, ({ i }) => {
          If(float(i).greaterThanEqual(U.uShaft.z), () => { Break(); });
          const q = C.add(D.mul(float(i).add(j).mul(ds))).toVar();
          const sc = SUNU.uSunM.mul(vec4(q, 1.0)).toVar(), p = sc.xyz.div(sc.w).toVar();
          const inside = step(0.0, p.x).mul(step(p.x, 1.0)).mul(step(0.0, p.y)).mul(step(p.y, 1.0)).mul(step(p.z, 1.0));
          const vis = mix(1.0, SUNU.tShadow.sample(vec2(p.x, p.y.oneMinus())).compare(p.z.sub(0.0006)), inside);
          lit.addAssign(vis.mul(exp(max(q.y, 0.0).div(-80.0))));
        });
        // sunlit air glows most looking towards the sun, so the shafts show against the light and fade side on
        c.addAssign(U.uAirSun.mul(U.uShaft.x.mul(lit).mul(ds).mul(float(0.1).add(float(0.09).div(pow(float(1.36).sub(cs.mul(1.2)), 1.5))))));
      });
      // the average is kept in scene light, so the penumbras and the sky's shadows add up the way light does
      return vec4(min(c, vec3(48.0)), 1.0);
    })();
    this.accMat = pass(accum(false));
    this.accAoMat = aoOn ? pass(accum(true)) : null;

    // ---- the history
    // Temporal anti-aliasing. Every frame is drawn a fraction of a pixel off the last, and joins a history of the
    // frames before it. While the view turns, each pixel finds where the thing it shows was in the last frame (from
    // its depth and the two cameras) and takes the history from there, so edges stay smooth and fine detail stops
    // crawling. History that no longer fits (something came out from behind something else) is pulled into the
    // range of colours around the pixel in the new frame. At rest nothing moves, and the history is a plain running
    // average.
    const R = this.resU = {
      tCur: texture(this.cur.texture), tPrev: texture(this.acc[0].texture), w: uniform(1), keep: uniform(0), res: uniform(new THREE.Vector2(1, 1)),
      uProjInv: uniform(new THREE.Matrix4()), uCamWorld: uniform(new THREE.Matrix4()), uVP: uniform(new THREE.Matrix4()), uPrevVP: uniform(new THREE.Matrix4()),
    };
    this.avgMat = pass(vec4(mix(R.tPrev.sample(at).rgb, R.tCur.sample(at).rgb, R.w), 1.0));
    // the history is read with a sharp (Catmull-Rom) filter, so being moved a part of a pixel each frame does not blur it
    const history = (p) => {
      const sp = p.mul(R.res).toVar(), t1 = floor(sp.sub(0.5)).add(0.5).toVar(), f = sp.sub(t1).toVar();
      const w0 = f.mul(f.mul(f.mul(-0.5).add(1.0)).sub(0.5)).toVar(), w1 = f.mul(f).mul(f.mul(1.5).sub(2.5)).add(1.0).toVar();
      const w2 = f.mul(f.mul(f.mul(-1.5).add(2.0)).add(0.5)).toVar(), w3 = f.mul(f).mul(f.mul(0.5).sub(0.5)).toVar();
      const w12 = w1.add(w2).toVar(), t0 = t1.sub(1.0).div(R.res).toVar(), t3 = t1.add(2.0).div(R.res).toVar(), t12 = t1.add(w2.div(w12)).div(R.res).toVar();
      const k1 = w12.x.mul(w0.y), k2 = w0.x.mul(w12.y), k3 = w12.x.mul(w12.y), k4 = w3.x.mul(w12.y), k5 = w12.x.mul(w3.y);
      const sum = R.tPrev.sample(vec2(t12.x, t0.y)).rgb.mul(k1).add(R.tPrev.sample(vec2(t0.x, t12.y)).rgb.mul(k2)).add(R.tPrev.sample(t12).rgb.mul(k3))
        .add(R.tPrev.sample(vec2(t3.x, t12.y)).rgb.mul(k4)).add(R.tPrev.sample(vec2(t12.x, t3.y)).rgb.mul(k5));
      return max(sum.div(k1.add(k2).add(k3).add(k4).add(k5)), vec3(0.0));
    };
    this.taaMat = pass(Fn(() => {
      const c = R.tCur.sample(at).rgb.toVar(), px = vec2(1.0).div(R.res).toVar();
      // the nearest thing in the pixel's surroundings decides how it moved, so the edge of a tower moves with the tower
      const z = float(1.0).toVar(), zo = vec2(0.0).toVar();
      const m1 = vec3(0.0).toVar(), m2 = vec3(0.0).toVar(), lo = vec3(1e4).toVar(), hi = vec3(-1e4).toVar();
      for (let j = -1; j <= 1; j++) {
        for (let i = -1; i <= 1; i++) {
          const o = vec2(i, j), q = at.add(o.mul(px));
          const d = tDepth.sample(q).r.toVar();
          If(d.lessThan(z), () => { z.assign(d); zo.assign(o); });
          const s = enc(R.tCur.sample(q).rgb).toVar();
          m1.addAssign(s); m2.addAssign(s.mul(s)); lo.assign(min(lo, s)); hi.assign(max(hi, s));
        }
      }
      const v = getViewPosition(at.add(zo.mul(px)), z, R.uProjInv).toVar();
      const wpos = R.uCamWorld.mul(vec4(v, 1.0)).toVar(), a = R.uVP.mul(wpos).toVar(), b = R.uPrevVP.mul(wpos).toVar();
      // (the picture's v runs down while the camera's y runs up)
      const vel = a.xy.div(a.w).sub(b.xy.div(b.w)).mul(vec2(0.5, -0.5)).toVar(), puv = at.sub(vel).toVar();
      const mu = m1.div(9.0).toVar(), sg = sqrt(max(m2.div(9.0).sub(mu.mul(mu)), vec3(0.0))).toVar();
      lo.assign(max(lo, mu.sub(sg.mul(1.3)))); hi.assign(min(hi, mu.add(sg.mul(1.3))));
      const h = clamp(enc(history(puv)), lo, hi).toVar();
      const ok = R.keep.mul(step(0.0, puv.x)).mul(step(puv.x, 1.0)).mul(step(0.0, puv.y)).mul(step(puv.y, 1.0)).mul(step(0.0, b.w)).toVar();
      // a pixel moving fast across the screen leans more on the new frame
      const fresh = mix(1.0, clamp(length(vel.mul(R.res)).mul(0.012).add(0.09), 0.09, 0.3), ok);
      return vec4(dec(mix(h, enc(c), fresh)), 1.0);
    })());

    // ---- glow: 13 tap downsample (with a soft knee on the first step) and 9 tap tent upsample
    const B = this.blurU = { tMap: texture(blankLinear()), px: uniform(new THREE.Vector2()), knee: uniform(1) };
    const down = (knee) => Fn(() => {
      const pick = (x, y) => {
        const c = B.tMap.sample(at.add(vec2(x, y).mul(B.px))).rgb;
        if (!knee) return c;
        return min(c.mul(smoothstep(B.knee, B.knee.mul(2.4), dot(c, LUMA))), vec3(8.0));
      };
      const e = pick(0, 0), corners = pick(-2, 2).add(pick(2, 2)).add(pick(-2, -2)).add(pick(2, -2));
      const edges = pick(0, 2).add(pick(-2, 0)).add(pick(2, 0)).add(pick(0, -2)), inner = pick(-1, 1).add(pick(1, 1)).add(pick(-1, -1)).add(pick(1, -1));
      return vec4(e.mul(0.125).add(corners.mul(0.03125)).add(edges.mul(0.0625)).add(inner.mul(0.125)), 1.0);
    })();
    this.downMat = pass(down(false)); this.kneeMat = pass(down(true));
    this.upMat = pass(Fn(() => {
      const t = (x, y) => B.tMap.sample(at.add(vec2(x, y).mul(B.px))).rgb;
      const s = t(0, 0).mul(4.0).add(t(1, 0).add(t(-1, 0)).add(t(0, 1)).add(t(0, -1)).mul(2.0)).add(t(1, 1)).add(t(-1, -1)).add(t(1, -1)).add(t(-1, 1));
      return vec4(s.div(16.0), 1.0);
    })());
    this.upMat.blending = THREE.AdditiveBlending; this.upMat.transparent = true;

    // ---- the last pass: glow, tone map, grade, sharpen, rain, vignette
    const F = this.finU = {
      tAccum: texture(this.acc[0].texture), tOver: texture(this.over.texture), tGlow: texture(blankLinear()), px: uniform(new THREE.Vector2()), size: uniform(new THREE.Vector2(1, 1)),
      spread: uniform(0), overOn: uniform(0), vignette: uniform(0.22), sharpen: uniform(0.3), rain: uniform(0), rainT: uniform(0),
    };
    uLift.value.set(0.0075, 0.0095, 0.0125); uTint.value.set(0.985, 1.0, 1.02);
    const shade = Fn(([p]) => {
      const c = F.tAccum.sample(p).rgb.toVar(), o = F.tOver.sample(p).toVar();
      c.assign(mix(c, dec(o.rgb.div(max(o.a, 0.001))), o.a.mul(F.overOn)));
      return grade(c, F.tGlow.sample(p).rgb);
    });
    this.finalMat = pass(Fn(() => {
      // each screen pixel is the mean of four tone mapped sub-samples of the larger picture
      const d = F.px.mul(F.spread).toVar();
      const c = shade(at.add(d.mul(vec2(-1, -1)))).add(shade(at.add(d.mul(vec2(1, -1))))).add(shade(at.add(d.mul(vec2(-1, 1))))).add(shade(at.add(d))).mul(0.25).toVar();
      If(uCine.greaterThan(0.0), () => {
        // a lens does not bring all colours to quite the same place: a trace of red and blue fringe out at the corners
        const q = at.sub(0.5), off = q.mul(dot(q, q)).mul(0.006).mul(uCine).toVar();
        c.r.assign(mix(c.r, shade(at.add(off)).r, 0.8)); c.b.assign(mix(c.b, shade(at.sub(off)).b, 0.8));
      });
      If(F.sharpen.greaterThan(0.0), () => {
        const a = shade(at.add(vec2(F.px.x, 0.0))).toVar(), b = shade(at.sub(vec2(F.px.x, 0.0))).toVar(), e = shade(at.add(vec2(0.0, F.px.y))).toVar(), f = shade(at.sub(vec2(0.0, F.px.y))).toVar();
        const lo = min(c, min(min(a, b), min(e, f))), hi = max(c, max(max(a, b), max(e, f)));
        c.assign(clamp(c.add(c.sub(a.add(b).add(e).add(f).mul(0.25)).mul(F.sharpen)), lo, hi));
      });
      If(F.rain.greaterThan(0.0), () => {
        // the drops show against dark things and all but vanish against the bright sky, as rain does
        const bg = dot(c, vec3(0.3, 0.6, 0.1)), fc = vec2(at.x, at.y.oneMinus()).mul(F.size);
        const fall = rainFall(fc, F.rainT, max(0.6, float(0.001).div(F.px.y)));
        c.addAssign(vec3(0.6, 0.66, 0.76).mul(fall).mul(F.rain).mul(0.17).mul(smoothstep(0.2, 0.75, bg).mul(0.7).oneMinus()));
      });
      const q = at.sub(0.5);
      c.mulAssign(smoothstep(0.2, 1.0, dot(q, q).mul(2.0)).mul(F.vignette).oneMinus());
      return vec4(sRGBTransferOETF(c), 1.0);
    })());

    // ---- SMAA: the finished picture is searched for edges, each edge is followed to its ends to find what shape of
    // step it is, and the pixels along it are blended by exactly the share of each that the true edge covers. The
    // grain goes on after it, so it stays crisp.
    const tLdr = texture(this.ldr.texture);
    this.smaa = smaa(tLdr);
    const O = this.outU = { amount: uniform(1), grain: uniform(0.022), seed: uniform(0) };
    this.outMat = pass(Fn(() => {
      const c = mix(tLdr.sample(at).rgb, this.smaa.getTextureNode().sample(at).rgb, O.amount).toVar();
      const n = rand(screenCoordinate.xy.add(O.seed)).sub(0.5);
      c.addAssign(n.mul(O.grain.mul(dot(c, vec3(0.333)).mul(0.6).oneMinus()).add(1.0 / 255.0)));
      return vec4(c, 1.0);
    })());
  }

  /** cw x ch is the canvas in device pixels; the world is drawn scale times larger each way. */
  setSize(cw, ch, scale = 1) {
    cw = Math.max(2, Math.floor(cw)); ch = Math.max(2, Math.floor(ch));
    const w = Math.max(2, Math.round(cw * scale)), h = Math.max(2, Math.round(ch * scale));
    if (w === this.w && h === this.h && cw === this.cw && ch === this.ch) return;
    this.w = w; this.h = h; this.cw = cw; this.ch = ch; this.scale = scale; this.n = 0;
    this.ldr.setSize(cw, ch);
    this.target.setSize(w, h); this.flat.setSize(w, h); this.over.setSize(cw, ch); this.mirror.setSize(Math.max(2, w >> 1), Math.max(2, h >> 1));
    for (const a of this.acc) a.setSize(w, h);
    this.cur.setSize(w, h); this.resU.res.value.set(w, h);
    // the occlusion is worked out at half the world's size (the pass sizes itself from the canvas)
    if (this.gtao) for (const g of this.gtao) g.resolutionScale = 0.5 * w / cw;
    for (const m of this.mips) m.dispose();
    this.mips = [];
    let mw = w, mh = h;
    for (let i = 0; i < 6; i++) { mw = Math.max(2, mw >> 1); mh = Math.max(2, mh >> 1); const t = flatTarget(); t.setSize(mw, mh); this.mips.push(t); }
    this.finU.px.value.set(1 / cw, 1 / ch); this.finU.size.value.set(cw, ch);
    overlayShared.uOverRes.value.set(cw, ch);
    // sub-sample offsets, in screen pixels: at twice the size they land on the four texels under the pixel
    this.finU.spread.value = 0.25 * Math.min(1, Math.max(0, scale - 1) * 1.4);
  }

  /** A new frame for the passes that work once a frame (occlusion, SMAA). */
  _tickNodes() { const nf = this.r._nodes && this.r._nodes.nodeFrame; if (nf) nf.update(); }

  _quad(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.quad.render(this.r); }

  /** Draws into one of the world's targets, compressed. */
  _world(target, draw) {
    const r = this.r, m = r.getMRT();
    r.setMRT(this.encode);
    r.setRenderTarget(target);
    draw();
    r.setRenderTarget(null);
    r.setMRT(m);
  }

  /** Draws one sample of the still world and folds it into the average. index 0 starts the average again. */
  sample(draw, camera, look, index, air = null, taa = null) {
    const r = this.r, u = this.accU, had = this.n > 0, auto = r.autoClear;
    this.frame++;
    this._tickNodes();
    this._world(this.target, draw);
    r.autoClear = true;
    this._quad(this.depthMat, this.flat);
    const withAO = this.aoOn && look.ao !== 0;
    if (withAO) {
      const [g1, g2] = this.gtao, c = this.aoCam;
      c.projectionMatrix.copy(camera.projectionMatrix); c.projectionMatrixInverse.copy(camera.projectionMatrixInverse); c.near = camera.near; c.far = camera.far;
      g1.radius.value = look.aoRadius; g1.thickness.value = look.aoThickness; u.aoAmount.value = look.ao ?? 1;
      // the wide shading stands in for the shadows of the open sky
      const wide = (index === 0 ? look.ao2 : (look.ao2Still ?? look.ao2)) || 0;
      g2.radius.value = look.ao2Radius || 1; g2.thickness.value = (look.ao2Radius || 1) * 1.6; u.ao2Amount.value = wide;
    }
    // the air in front of this sample: seen from this sample's own camera and lit through this sample's own shadows
    if (air) {
      u.uProjInv.value.copy(camera.projectionMatrixInverse); u.uCamWorld.value.copy(camera.matrixWorld); u.uCamPos.value.setFromMatrixPosition(camera.matrixWorld);
      u.uSunDir.value.copy(air.sunDir);
      u.uFog.value.set(look.fog ?? 0, look.fogHeight ?? 120, air.start, 1);
      u.uShaft.value.set(look.shaft ?? 0, look.shaftReach ?? 520, air.steps, index ? (index * 0.61803398875) % 1 : taa ? (this.frame * 0.61803398875) % 1 : 0);
    } else u.uFog.value.w = 0;
    // running average, ping-pong between two targets
    const [prev, next] = this.acc, q = this.resU, temporal = index === 0 && !!taa;
    r.autoClear = false;
    this._quad(withAO ? this.accAoMat : this.accMat, this.cur);
    q.tPrev.value = prev.texture; q.w.value = index === 0 ? 1 : 1 / (index + 1); q.keep.value = had ? 1 : 0;
    if (temporal) {
      q.uProjInv.value.copy(camera.projectionMatrixInverse); q.uCamWorld.value.copy(camera.matrixWorld);
      q.uVP.value.copy(taa.vp); q.uPrevVP.value.copy(this.prevVP); this.prevVP.copy(taa.vp);
    }
    this._quad(temporal ? this.taaMat : this.avgMat, next);
    r.setRenderTarget(null); r.autoClear = auto;
    this.acc.reverse();
    this.n = index + 1;
  }

  /** Draws the world upside down for the water to mirror, stored the same way as the samples. */
  reflect(draw) { this._world(this.mirror, draw); }

  /** Draws the moving things over nothing; they test against the depth of the last sample in their shaders. */
  overlay(draw) {
    this.hasOver = !!draw;
    if (!draw) return;
    const r = this.r, col = r.getClearColor(new THREE.Color()), al = r.getClearAlpha();
    r.setClearColor(0x000000, 0);
    this._world(this.over, draw);
    r.setClearColor(col, al);
  }

  /** Glow, tone mapping, grade: the picture goes to the canvas (or, for a test, into a target). */
  present(look, to = null) {
    const r = this.r, u = this.finU, auto = r.autoClear, B = this.blurU, O = this.outU;
    const accum = this.acc[0];
    this._tickNodes();
    if (this.glowOn) {
      let src = accum.texture, sw = this.w, sh = this.h;
      r.autoClear = false;
      B.knee.value = look.glowKnee || 0.9;
      for (let i = 0; i < this.mips.length; i++) {
        const m = this.mips[i];
        B.tMap.value = src; B.px.value.set(1 / sw, 1 / sh);
        this._quad(i === 0 ? this.kneeMat : this.downMat, m);
        src = m.texture; sw = m.width; sh = m.height;
      }
      for (let i = this.mips.length - 1; i > 0; i--) {
        const from = this.mips[i], to2 = this.mips[i - 1];
        B.tMap.value = from.texture; B.px.value.set(1 / from.width, 1 / from.height);
        this._quad(this.upMat, to2);
      }
      u.tGlow.value = this.mips[0].texture; uGlow.value = look.glow ?? 0.05;
    } else { u.tGlow.value = BLANK; uGlow.value = 0; }
    u.tAccum.value = accum.texture; u.overOn.value = this.hasOver ? 1 : 0;
    uExposure.value = look.exposure ?? 1; uNeutral.value = look.neutral ? 1 : 0;
    uSplit.value = look.split ?? 0; uCine.value = look.cine ?? 0; uVibrance.value = look.vibrance ?? 0; uAgx.value = look.agx ?? 0;
    uContrast.value = look.contrast ?? 1.1; uSaturation.value = look.saturation ?? 1.06;
    u.rain.value = look.rain ?? 0; u.rainT.value = (performance.now() / 1000) % 600; u.vignette.value = look.vignette ?? 0.22; u.sharpen.value = look.sharpen ?? 0.3;
    r.autoClear = auto;
    this._quad(this.finalMat, this.ldr);
    // SMAA is strongest on the first, single-sample picture; once the still has built up its own smooth edges it steps back
    O.amount.value = (look.edges ?? 1) * (1 - 0.75 * Math.min(1, Math.max(0, (this.n - 3) / 12)));
    O.grain.value = look.grain ?? 0.022; O.seed.value = (O.seed.value + 7.31) % 97;
    this._quad(this.outMat, to);
    r.setRenderTarget(null);
  }

  dispose() {
    for (const t of [this.target, this.flat, this.cur, this.ldr, this.over, this.mirror, ...this.acc, ...this.mips]) t.dispose();
    if (this.gtao) for (const g of this.gtao) g.dispose();
    this.smaa.dispose();
  }
}
