import * as THREE from 'three/webgpu';
import {
  Fn, If, Loop, Continue, vec2, vec3, vec4, float, int, uv, texture, texture3D, uniform, property, mrt, mix, max, min, dot, length, clamp, sqrt, normalize, cross,
  smoothstep, step, dFdx, dFdy, positionWorld, normalWorld, roughness, diffuseContribution, select,
} from 'three/tsl';
import { fx, eachMaterial } from './kit.js';

// Baked global illumination for the estate.
//
// Two things the plain lighting cannot know are worked out on the graphics card and kept in small 3D pictures laid
// over the estate, which every material then looks up at the point it is shading:
//
//  1. How much of the sky each spot sees. The scene's depth is drawn from a few dozen directions spread over the
//     sky; each cell of the volume counts the directions it can see, and remembers which way they lean. The light
//     of the sky is turned down by that: courtyards, recesses and the ground between the towers get darker, the
//     open lawn and the roofs keep all of it. It depends on the buildings only, so it is done once.
//  2. Sunlight thrown back by what it lands on. The scene is drawn as the sun sees it (so everything in that
//     picture is sunlit), cut into a grid of small patches, and every cell of the volume gathers what those patches
//     send it, with a short march through the first volume so the light does not pass through a tower. Shaded walls
//     pick up the warm light of the paving, soffits are lit from below. It is done again whenever the hour or the
//     weather changes.
//
// Both are drawn layer by layer into 3D render targets (no compute shaders), so they work the same on WebGPU and on
// WebGL 2. Both are spread over a few frames. Phones get a coarser volume and fewer directions and patches; the lookup in
// the materials is the same three texture reads on every device.

const TIERS = {
  // cells of the volume, sky directions, sun patches per side, steps of the march, work per frame
  phone: { nx: 64, ny: 24, nz: 84, dirs: 16, depth: 384, vpl: 18, steps: 4, dirsPerFrame: 2, layersPerFrame: 6 },
  desktop: { nx: 112, ny: 40, nz: 152, dirs: 40, depth: 768, vpl: 28, steps: 6, dirsPerFrame: 3, layersPerFrame: 4 },
};
const MIN = new THREE.Vector3(-76, 0, -126), MAX = new THREE.Vector3(76, 62, 72);

const vol3 = (T, count = 1) => {
  const t = new THREE.RenderTarget3D(T.nx, T.ny, T.nz, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false, count, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false });
  for (const x of t.textures) {
    x.type = THREE.HalfFloatType; x.format = THREE.RGBAFormat; x.minFilter = THREE.LinearFilter; x.magFilter = THREE.LinearFilter;
    x.wrapS = x.wrapT = x.wrapR = THREE.ClampToEdgeWrapping; x.generateMipmaps = false; x.colorSpace = THREE.NoColorSpace; x.isRenderTargetTexture = true;
  }
  return t;
};
// stand-ins until the volumes exist (a texture node cannot be left empty)
const BLANK3 = new THREE.Data3DTexture(new Uint8Array([0, 0, 0, 0]), 1, 1, 1); BLANK3.needsUpdate = true;

/** What every lit material shares. */
export const GIU = {
  tGiVis: texture3D(BLANK3), tGiE: texture3D(BLANK3), tGiD: texture3D(BLANK3),
  uGiMin: uniform(MIN.clone()), uGiInv: uniform(new THREE.Vector3(1, 1, 1)),
  uGiBias: uniform(1.6), uGiAmt: uniform(new THREE.Vector3(0, 0, 0)),   // sky shading, bounce, both zero until baked
};

/** Makes a lit material look the baked light up. Safe to call on any material; only the standard ones are changed. */
export function giMaterial(m) {
  if (!m || !m.isMeshStandardNodeMaterial || m.userData.gi) return;
  m.userData.gi = true;
  // userData.giSky scales the sky shading for one material (leaves carry their own)
  const sky = m.userData.giSky ?? 1;
  fx(m).indirect.push((rl) => {
    If(GIU.uGiAmt.x.add(GIU.uGiAmt.y).greaterThan(0.0), () => {
      const N = normalWorld, C = positionWorld.add(N.mul(GIU.uGiBias)).sub(GIU.uGiMin).mul(GIU.uGiInv).toVar();
      const W = clamp(min(min(C.x, C.x.oneMinus()), min(C.y.oneMinus(), min(C.z, C.z.oneMinus()))).mul(14.0), 0.0, 1.0).toVar();
      If(W.greaterThan(0.0), () => {
        const V = GIU.tGiVis.sample(C).level(0).toVar();
        // the share of the sky's light this way-facing surface still gets
        const R = V.a.add(dot(N, V.rgb).mul(2.0)).div(max(N.y.add(1.0), 0.25)).toVar();
        R.assign(clamp(mix(V.a, R, smoothstep(-0.6, 0.0, N.y)), 0.0, 1.0));
        R.assign(mix(1.0, R, GIU.uGiAmt.x.mul(W).mul(sky)));
        rl.indirectDiffuse.mulAssign(R);
        rl.indirectSpecular.mulAssign(mix(1.0, R, roughness.mul(0.7)));
        const D = GIU.tGiD.sample(C).level(0).xyz.toVar(), L = length(D).toVar();
        const F = mix(0.25, max(dot(N, D.div(max(L, 1e-4))), 0.0), min(L, 1.0));
        rl.indirectDiffuse.addAssign(GIU.tGiE.sample(C).level(0).rgb.mul(F.mul(GIU.uGiAmt.y).mul(W).mul(1 / Math.PI)).mul(diffuseContribution));
      });
    });
  });
  m.needsUpdate = true;
}

export class GI {
  constructor(renderer, { tier = 'desktop' } = {}) {
    const r = this.r = renderer, T = this.T = TIERS[tier] || TIERS.desktop;
    this.tier = tier; this.webgpu = !!r.backend.isWebGPUBackend;
    this.size = MAX.clone().sub(MIN); this.centre = MIN.clone().add(MAX).multiplyScalar(0.5);
    this.cell = Math.max(this.size.x / T.nx, this.size.y / T.ny, this.size.z / T.nz);
    GIU.uGiInv.value.set(1 / this.size.x, 1 / this.size.y, 1 / this.size.z);
    GIU.uGiBias.value = this.cell * 1.15;

    this.vis = vol3(T, 1);
    this.front = vol3(T, 2); this.back = vol3(T, 2);
    for (const t of [this.front, this.back]) { t.textures[0].name = 'output'; t.textures[1].name = 'lean'; }

    const depth = new THREE.DepthTexture(T.depth, T.depth); depth.minFilter = depth.magFilter = THREE.NearestFilter;
    this.depthRT = new THREE.RenderTarget(T.depth, T.depth, { depthTexture: depth, generateMipmaps: false });
    this.depthMat = new THREE.MeshBasicNodeMaterial({ colorWrite: false, side: THREE.DoubleSide });
    this.geoRT = new THREE.RenderTarget(T.vpl, T.vpl, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false });
    this.radRT = new THREE.RenderTarget(T.vpl * 4, T.vpl * 4, { type: THREE.HalfFloatType, samples: 4, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, colorSpace: THREE.LinearSRGBColorSpace });
    this.vplRT = new THREE.RenderTarget(T.vpl, T.vpl, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false, depthBuffer: false });
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 1000);
    this.cam.coordinateSystem = r.coordinateSystem;
    this.cam.layers.set(0);

    // (these write numbers, not colours: nothing may be blended, which the renderer would otherwise do by alpha)
    const quad = (node) => { const m = new THREE.NodeMaterial(); m.fragmentNode = node; m.depthTest = false; m.depthWrite = false; m.toneMapped = false; m.blending = THREE.NoBlending; return m; };
    const at = uv();
    const U = this.U = {
      uMin: uniform(MIN), uSize: uniform(this.size), uZ: uniform(0),
      uM: uniform(new THREE.Matrix4()), uDir: uniform(new THREE.Vector3()), uBias: uniform(0), uW: uniform(1 / T.dirs),
      uL: uniform(new THREE.Vector3()), uC: uniform(this.centre), uO: uniform(this.centre), uU: uniform(new THREE.Vector3()), uV: uniform(new THREE.Vector3()),
      uArea: uniform(1), uR0: uniform(4), uReach: uniform(70),
    };
    // the middle of the cell this pixel of this layer stands for
    const cellP = () => U.uMin.add(vec3(at.x, at.y, U.uZ.add(0.5).div(T.nz)).mul(U.uSize));

    // ---- 1. the sky: one direction's worth of "can this cell see out that way", added to the volume
    const tDepth = texture(depth);
    this.visMat = quad(Fn(() => {
      const h = U.uM.mul(vec4(cellP(), 1.0)).toVar(), s = h.xyz.div(h.w).toVar();
      const lit = step(s.z.sub(U.uBias), tDepth.sample(s.xy).level(0).r).toVar();
      return vec4(U.uDir.mul(lit), lit).mul(U.uW);
    })());
    Object.assign(this.visMat, { transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor });

    // ---- 2a. what the sun sees: which way each surface faces, and how far along the sun's line it lies
    {
      const m = this.rsmMat = new THREE.NodeMaterial(); m.side = THREE.DoubleSide; m.toneMapped = false; m.blending = THREE.NoBlending;
      m.fragmentNode = Fn(() => {
        const n = normalize(cross(dFdx(positionWorld), dFdy(positionWorld))).toVar();
        n.assign(select(dot(n, U.uL).lessThan(0.0), n.negate(), n));
        return vec4(n, dot(positionWorld.sub(U.uC), U.uL));
      })();
    }
    // ---- 2b. the sunlit picture, cut down to one colour per patch
    const tRadFull = texture(this.radRT.texture), tx = 1 / (T.vpl * 4);
    this.downMat = quad(Fn(() => {
      const c = tRadFull.sample(at.add(vec2(-tx, -tx))).add(tRadFull.sample(at.add(vec2(tx, -tx)))).add(tRadFull.sample(at.add(vec2(-tx, tx)))).add(tRadFull.sample(at.add(vec2(tx, tx)))).mul(0.25).toVar();
      // one mirror-bright patch must not light the whole courtyard
      return vec4(min(c.rgb, vec3(3.5)), c.a);
    })());
    // ---- 2c. every cell gathers what the patches send it
    const tGeo = texture(this.geoRT.texture), tRad = texture(this.vplRT.texture);
    this.tVis = texture3D(this.vis.texture);
    const gE = property('vec3', 'giGatherE'), gD = property('vec3', 'giGatherD');
    {
      const m = this.gatherMat = new THREE.NodeMaterial(); m.depthTest = false; m.depthWrite = false; m.toneMapped = false; m.blending = THREE.NoBlending;
      const N = T.vpl, STEPS = T.steps;
      m.colorNode = Fn(() => {
        const p = cellP().toVar();
        const E = vec3(0.0).toVar(), D = vec3(0.0).toVar(), S = float(0.0).toVar();
        Loop({ start: int(0), end: int(N), type: 'int', condition: '<', name: 'j' }, ({ j }) => {
          Loop({ start: int(0), end: int(N), type: 'int', condition: '<', name: 'i' }, ({ i }) => {
            const q2 = vec2(float(i), float(j)).add(0.5).div(N).toVar();
            const g = tGeo.sample(q2).level(0).toVar();
            If(dot(g.xyz, g.xyz).lessThan(0.25), () => { Continue(); });
            // (a picture's v runs down from the top, the sun camera's up runs up)
            const q = U.uO.add(U.uU.mul(q2.x.mul(2.0).sub(1.0))).add(U.uV.mul(q2.y.mul(-2.0).add(1.0))).add(U.uL.mul(g.a)).toVar();
            const d = q.sub(p).toVar(), r2 = dot(d, d).toVar(), rr = sqrt(r2).toVar();
            If(rr.greaterThan(U.uReach), () => { Continue(); });
            const w = d.div(max(rr, 0.001)).toVar();
            const ce = max(dot(g.xyz, w.negate()), 0.0);
            const fall = rr.div(U.uReach).oneMinus().toVar();
            const k = U.uArea.mul(ce).div(max(dot(g.xyz, U.uL), 0.2)).div(max(r2, U.uR0.mul(U.uR0))).mul(fall.mul(fall)).toVar();
            If(k.lessThan(0.0004), () => { Continue(); });
            // nothing gets through a tower: the first volume is zero inside anything solid
            const span = rr.sub(5.2).toVar(), open = float(1.0).toVar();
            If(span.greaterThan(0.5), () => {
              Loop({ start: int(0), end: int(STEPS), type: 'int', condition: '<', name: 's' }, ({ s }) => {
                const x = p.add(w.mul(float(2.6).add(span.mul(float(s).add(0.5).div(STEPS)))));
                open.mulAssign(smoothstep(0.0, 0.05, this.tVis.sample(x.sub(U.uMin).div(U.uSize)).level(0).a));
              });
            });
            const c = tRad.sample(q2).level(0).rgb.mul(k.mul(open)).toVar();
            const l = dot(c, vec3(0.3, 0.6, 0.1)).toVar();
            E.addAssign(c); D.addAssign(w.mul(l)); S.addAssign(l);
          });
        });
        gE.assign(E); gD.assign(D.div(max(S, 1e-6)));
        return vec4(0.0, 0.0, 0.0, 1.0);
      })();
      m.mrtNode = mrt({ output: vec4(gE, 1.0), lean: vec4(gD, 1.0) });
    }
    this.quad = new THREE.QuadMesh();

    this.dir = 0; this.layer = -1; this.want = false; this.ready = false; this.failed = false; this.amount = { sky: 0.74, bounce: 1.25 };
    GIU.tGiVis.value = this.vis.texture; GIU.tGiE.value = this.front.textures[0]; GIU.tGiD.value = this.front.textures[1];
    this._col = new THREE.Color(); this._hid = [];
  }

  /**
   * Looks at the finished sky volume where it must be full (the open air above the roofs). A graphics card that
   * cannot draw into these volumes leaves it empty; the baked light is then switched off again.
   */
  async _check(viewer) {
    try {
      const T = this.T, px = await this.r.readRenderTargetPixelsAsync(this.vis, T.nx >> 1, 0, 1, 1, 0, T.nz >> 1);
      const bottom = await this.r.readRenderTargetPixelsAsync(this.vis, T.nx >> 1, T.ny - 1, 1, 1, 0, T.nz >> 1);
      if (px && bottom && Math.max(px[3], bottom[3]) < 0.5) { this._fail('the sky volume came back empty'); if (viewer) { viewer._giLook(); viewer.dirty = true; } }
    } catch (e) { /* cannot be read back here: take it on trust */ }
  }

  _fail(why) { this.failed = true; GIU.uGiAmt.value.set(0, 0, 0); console.warn('baked lighting is off:', why); }

  /** Asks for the bounced sunlight to be worked out again (the hour or the weather has changed). */
  refresh() { this.want = true; }

  // ---- the passes ---------------------------------------------------------------------------------------------

  _state() {
    const r = this.r;
    return { rt: r.getRenderTarget(), auto: r.autoClear, a: r.getClearAlpha(), c: r.getClearColor(this._col).getHex(), mrt: r.getMRT() };
  }

  _restore(s) { const r = this.r; r.setRenderTarget(s.rt); r.autoClear = s.auto; r.setClearColor(s.c, s.a); r.setMRT(s.mrt); }

  /** Takes out what should not block or bounce light: the sky's dome, leaves, glass you can see through. */
  _hide(scene) {
    const hid = this._hid; hid.length = 0;
    scene.traverse((o) => {
      if (!o.visible || !(o.isMesh || o.isLine || o.isPoints)) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!o.isMesh || !m || m.transparent || m.alphaTest > 0 || m.side === THREE.BackSide || o.userData.sky) { o.visible = false; hid.push(o); }
    });
  }

  _show() { for (const o of this._hid) o.visible = true; this._hid.length = 0; }

  /** Lines the camera up to look down a direction at the whole volume. Returns the half-width and half-height. */
  _aim(d, back) {
    const c = this.cam, C = this.centre, h = this.size;
    c.position.copy(C).addScaledVector(d, back); c.up.set(0, 1, 0); c.lookAt(C); c.updateMatrixWorld();
    const ux = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 0), uy = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 1);
    const ext = (a) => 0.5 * (Math.abs(a.x) * h.x + Math.abs(a.y) * h.y + Math.abs(a.z) * h.z);
    const hu = ext(ux) + 1, hv = ext(uy) + 1, hd = ext(d) + 1;
    c.left = -hu; c.right = hu; c.top = hv; c.bottom = -hv; c.near = 4; c.far = back + hd + 4; c.updateProjectionMatrix();
    return { ux, uy, hu, hv };
  }

  _layers(target, mat, clear, from = 0, to = this.T.nz) {
    const r = this.r; this.quad.material = mat;
    for (let z = from; z < to; z++) { r.setRenderTarget(target, z); if (clear) r.clear(true, false, false); this.U.uZ.value = z; this.quad.render(r); }
  }

  _visDir(scene, k) {
    const r = this.r, T = this.T, y = (k + 0.5) / T.dirs, a = k * 2.39996323, h = Math.sqrt(1 - y * y);
    const d = new THREE.Vector3(Math.cos(a) * h, y, Math.sin(a) * h);
    this._aim(d, 520);
    const over = scene.overrideMaterial; scene.overrideMaterial = this.depthMat;
    r.setRenderTarget(this.depthRT); r.autoClear = true; r.render(scene, this.cam);
    scene.overrideMaterial = over;
    const u = this.U;
    // from the world to where the point falls in that picture (v runs down) and how deep it lies there
    const zs = this.webgpu ? 1 : 0.5, zo = this.webgpu ? 0 : 0.5;
    u.uM.value.set(0.5, 0, 0, 0.5, 0, -0.5, 0, 0.5, 0, 0, zs, zo, 0, 0, 0, 1).multiply(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse);
    u.uDir.value.copy(d); u.uBias.value = this.cell * 0.62 / (this.cam.far - this.cam.near);
    r.autoClear = false;
    if (k === 0) { r.setClearColor(0x000000, 0); }
    this._layers(this.vis, this.visMat, k === 0);
  }

  /** The scene as the sun sees it: once for where things are and which way they face, once for how bright. */
  _capture(viewer) {
    const r = this.r, scene = viewer.site.scene, T = this.T, L = viewer.lightDir;
    const { ux, uy, hu, hv } = this._aim(L, 320);
    r.setClearColor(0x000000, 0); r.autoClear = true;
    this.U.uL.value.copy(L);
    const over = scene.overrideMaterial; scene.overrideMaterial = this.rsmMat;
    r.setRenderTarget(this.geoRT); r.render(scene, this.cam);
    scene.overrideMaterial = over;
    // the real materials, lit as they are now but without the last bake's bounce on top
    const amt = GIU.uGiAmt.value.y; GIU.uGiAmt.value.y = 0;
    viewer._sun(0);
    r.setRenderTarget(this.radRT); r.render(scene, this.cam);
    GIU.uGiAmt.value.y = amt;
    this.quad.material = this.downMat; r.setRenderTarget(this.vplRT); this.quad.render(r);
    const u = this.U, sx = 2 * hu / T.vpl, sy = 2 * hv / T.vpl;
    u.uU.value.copy(ux).multiplyScalar(hu); u.uV.value.copy(uy).multiplyScalar(hv);
    u.uArea.value = sx * sy; u.uR0.value = 0.62 * Math.sqrt(sx * sy); u.uReach.value = 78;
  }

  _gather(n) {
    const r = this.r; r.autoClear = false;
    const to = Math.min(this.T.nz, this.layer + n);
    this._layers(this.back, this.gatherMat, false, this.layer, to); this.layer = to;
    if (this.layer < this.T.nz) return false;
    const t = this.front; this.front = this.back; this.back = t; this.layer = -1;
    GIU.tGiE.value = this.front.textures[0]; GIU.tGiD.value = this.front.textures[1];
    return true;
  }

  /**
   * A frame's worth of baking. Returns true when the light in the picture has just changed.
   * all: finish everything now (used when the first picture must already be right, and by the test renders).
   */
  step(viewer, all = false) {
    if (this.failed) return false;
    const T = this.T, scene = viewer.site.scene;
    if (this.dir >= T.dirs && this.layer < 0 && !this.want) return false;
    const s = this._state();
    let changed = false;
    this.r.setMRT(null);
    try {
      if (this.dir < T.dirs) {
        this._hide(scene);
        for (let i = 0; i < (all ? T.dirs : T.dirsPerFrame) && this.dir < T.dirs; i++) this._visDir(scene, this.dir++);
        this._show();
        if (this.dir >= T.dirs) { changed = true; GIU.uGiAmt.value.x = this.amount.sky; this._check(viewer); }
      }
      if (this.dir >= T.dirs && (all || !changed)) {
        if (this.layer < 0 && this.want) {
          this.want = false; this._hide(scene); this._capture(viewer); this._show(); this.layer = 0;
          if (!all) { this._restore(s); return changed; }
        }
        if (this.layer >= 0 && this._gather(all ? T.nz : T.layersPerFrame)) { GIU.uGiAmt.value.y = this.amount.bounce; this.ready = true; changed = true; }
      }
    } catch (e) {
      this._show(); this._fail(e && e.message); changed = true;
    }
    this._restore(s);
    return changed;
  }

  /** The sky's share, all of it at once: it is the larger change, so the first picture should have it. */
  start(viewer) {
    if (this.failed || this.dir >= this.T.dirs) return;
    const s = this._state(), scene = viewer.site.scene;
    this.r.setMRT(null);
    try {
      this._hide(scene); while (this.dir < this.T.dirs) this._visDir(scene, this.dir++); this._show();
      GIU.uGiAmt.value.x = this.amount.sky; this._check(viewer);
    } catch (e) { this._show(); this._fail(e && e.message); }
    this._restore(s);
  }

  finish(viewer) { let n = 0; while ((this.dir < this.T.dirs || this.layer >= 0 || this.want) && n++ < 4 && !this.failed) this.step(viewer, true); viewer.dirty = true; return { ready: this.ready, failed: this.failed, tier: this.tier }; }
}
