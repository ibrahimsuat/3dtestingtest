import * as THREE from 'three/webgpu';
import { growTree } from './grow.js';
import {
  If, Fn, vec2, vec3, vec4, float, uniform, texture, mix, max, normalize, dot, refract, clamp as clampT, pow, smoothstep, step, sin, abs, cross, select, atan, asin, fract,
  diffuseColor, roughness, specularColor, property, positionWorld, positionLocal, positionGeometry, normalGeometry, normalView,
  normalViewGeometry, normalWorldGeometry, cameraPosition, cameraViewMatrix, modelWorldMatrixInverse, varying, instanceIndex, instanceColor,
  screenCoordinate, positionViewDirection, fwidth, diffuseContribution, emissive,
} from 'three/tsl';
import {
  TOWERS, SLOTS, TEMPLATES, FLOOR_H, GROUND_H, PLATE_W, PLATE_D, INSET, floorY, towerToWorld, spreadX, spreadZ,
} from './data.js';
import { MeshBuilder, Instances, rng, curve2, distToPolyline, inPoly, clamp } from './util.js';
import * as T from './tex.js';
import { surface } from './surfaces.js';
import { AIR, airPhase, HAZE } from './air.js';
import { makePerson, poseWalk, poseStand, makeCar, CAR_KINDS, makeBirds } from './life.js';
import { sH3, sN3, fx, wp, upN, dec, BLANK, blankLinear, SUNU, overlayShared, fragZ } from './kit.js';
import { skyCol } from './gen/sky.tsl.js';
import { glassRoom } from './gen/glass.tsl.js';
import { ringsW, waterUnder, wetFilm } from './gen/water.tsl.js';
import { ctxWall } from './gen/ctx.tsl.js';

// Direction towards the sun: the last hour of the afternoon, low in the south-west, so shadows run long and the
// light comes in gold against blue shade.
export const SUN_DIR = new THREE.Vector3(0.26, 0.66, 0.96).normalize();   // moved by the time of day, see Viewer._env
// what the hour and the weather change inside the materials: how far dusk has come (rooms and street lamps light
// up), and how deep into the small hours it is
export const ENVU = { uDusk: uniform(0), uLate: uniform(0) };
// Wet ground in rain mirrors the world: the picture the water mirrors, taken about the ground instead (viewer.js)
export const WETU = { tWet: texture(blankLinear()), uWetM: uniform(new THREE.Matrix4()), uWet: uniform(0), uWetT: uniform(0) };
export { SUNU };
export { AIR, airPhase, HAZE };

const HW = PLATE_W / 2, HD = PLATE_D / 2;
const REVEAL = 0.62;        // depth of window reveals in the stone
const STONE_IN = 0.28;      // how much the stone takes in each side of a window slot
const BLADE = 1.35;         // width of the stone blade at the corner beside each stack of balconies
const BALCONY = 2.0;        // balcony projection
const FRAME = 1.7;          // how far the stone frame round the balconies stands out (the balconies go a little further)

// How bright the tree leaves are overall: the leaf sheet and the shading inside the crowns are both dark.
const LEAF_GAIN = 1.18;
const TWIG_GAIN = 0.92;   // the photographed twigs of the grown trees

// ---------------------------------------------------------------------------
// Sky
// ---------------------------------------------------------------------------
/**
 * The photographed sky (public/sky, made from an HDRI by tools/sky.py): the texture, how much of it is used, how
 * bright it is taken to be, and where its own sun stood, as a share of the way round the picture.
 */
export const SKYU = { tSky: texture(blankLinear(THREE.RepeatWrapping)), on: uniform(0), gain: uniform(2.0), sunU: uniform(0.6005) };

export function makeSky(forLight = false) {
  // nt: where the moon is, and how far night has fallen. wx: how overcast, how dark with rain.
  // tod: how bright the sky is, how golden the hour is. soft: 1 for the picture that lights the scene (no sun disc).
  const U = {
    nt: uniform(new THREE.Vector4(0, 1, 0, 0)), sun: uniform(SUN_DIR.clone()), soft: uniform(forLight ? 1 : 0), amb: uniform(AIR.amb), sunC: uniform(AIR.sun),
    wx: uniform(new THREE.Vector2(0, 0)), tod: uniform(new THREE.Vector2(1, 0)),
  };
  const mat = new THREE.MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false, fog: false });
  // where this direction falls in the photographed sky: round from its sun to ours, and up from the horizon to
  // the top of the picture (it is stored as (value / 8) ^ (1 / 2.6), see tools/sky.py)
  const n = normalize(positionLocal);
  // (wrapped here rather than by the sampler: on WebGPU the sampler keeps the settings of the stand-in texture)
  const round = fract(atan(n.z, n.x).sub(atan(U.sun.z, U.sun.x)).div(2 * Math.PI).add(SKYU.sunU));
  const up = asin(clampT(n.y, 0.0, 1.0)).div(Math.PI / 2);
  const photo = pow(SKYU.tSky.sample(vec2(round, up.oneMinus())).rgb, vec3(2.6)).mul(SKYU.gain.mul(8.0));
  mat.colorNode = vec4(skyCol(positionLocal, U.sun, U.soft, U.amb, U.sunC, U.wx, U.tod, U.nt, vec4(photo, SKYU.on)), 1.0);
  mat.uniforms = U;
  const m = new THREE.Mesh(new THREE.SphereGeometry(2200, 48, 24), mat);
  m.frustumCulled = false;
  m.renderOrder = -10;
  return m;
}

/** A rough skyline for the reflections: glass that faces across the city mirrors buildings low down, sky above. */
export function envBackdrop() {
  const g = new THREE.Group(), R = rng(53);
  const geo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const cols = [0xcdbfa8, 0x8e7a68, 0xa39a8e, 0x6f6a66, 0xb9ad9a, 0x7f5e4c];
  for (let i = 0; i < 46; i++) {
    const a = i / 46 * 6.2832 + R() * 0.1, rad = 260 + R() * 160;
    const m = new THREE.Mesh(geo, new THREE.MeshBasicNodeMaterial({ color: cols[Math.floor(R() * cols.length)] }));
    m.position.set(Math.sin(a) * rad, -3, Math.cos(a) * rad);
    m.scale.set(40 + R() * 50, 26 + R() * R() * 90, 40 + R() * 50);
    m.rotation.y = a;
    g.add(m);
  }
  // trees along the foot of it
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(240, 240, 16, 40, 1, true), new THREE.MeshBasicNodeMaterial({ color: 0x3f5a2c, side: THREE.DoubleSide }));
  belt.position.y = 5; g.add(belt);
  return g;
}

// ---------------------------------------------------------------------------
// Materials
// ---------------------------------------------------------------------------
function materials(uTime, SF) {
  const rep = (t, w, h = w) => { t.repeat.set(1 / w, 1 / h); return t; };
  const std = (o) => new THREE.MeshStandardNodeMaterial({ roughness: 0.9, metalness: 0, ...o });
  const TL = new THREE.TextureLoader();
  const treeTex = (n, srgb = true) => {
    const t = TL.load('trees/' + n + '.webp');
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const M = {
    // limestone: under the drawn texture's brightness and warmer, so it reads as the beige of the photographs
    stone: std({ color: new THREE.Color(0.8, 0.735, 0.645) }),
    // charcoal panels between the windows of a slot, and the edges of the balcony slabs
    spandrel: std({ color: 0x2c2d30, roughness: 0.5, metalness: 0.3, envMapIntensity: 0.7 }),
    metal: std({ color: 0x424346, roughness: 0.4, metalness: 0.6, envMapIntensity: 1.2 }),
    glass: std({ color: 0xffffff, roughness: 0.03, metalness: 0, envMapIntensity: 1.5 }),
    balustrade: std({ color: 0x9db6b0, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.2, depthWrite: false, envMapIntensity: 2.2 }),
    gravel: std({}),
    plant: std({ color: 0x8d8f8e, roughness: 0.6, metalness: 0.3 }),
    paving: std({ color: 0xd2cdc5 }),
    setts: std({}),
    lawn: std({ color: 0xd8dccb }),
    soil: std({}),
    brick: std({}),
    sand: std({ map: rep(T.flat('#cdb48a', 5, 7000, 0.07, 2), 2), roughness: 1 }),
    timber: std({}),
    asphalt: std({}),
    line: std({ color: 0xd9d6cc }),
    ground: std({ color: 0x66705b, roughness: 1 }),
    block: std({}),
    yard: std({}),
    hedge: std({ color: 0x2f4d27, roughness: 1 }),
    water: std({ color: 0xffffff, roughness: 0.05, metalness: 0, envMapIntensity: 1 }),
    leafCard: std({ map: T.leafAtlas(), alphaTest: 0.36, alphaToCoverage: true, side: THREE.DoubleSide, vertexColors: true, roughness: 0.74 }),
    trunk: std({ color: 0x4d3f33, roughness: 1 }),
    // the grown trees (src/grow.js): photographed twigs and bark, see tools/trees.py
    leafLime: std({ map: treeTex('lime'), alphaTest: 0.42, alphaToCoverage: true, side: THREE.DoubleSide, vertexColors: true, roughness: 0.72 }),
    leafAsh: std({ map: treeTex('ash'), alphaTest: 0.42, alphaToCoverage: true, side: THREE.DoubleSide, vertexColors: true, roughness: 0.72 }),
    leafPine: std({ map: treeTex('pine'), alphaTest: 0.36, alphaToCoverage: true, side: THREE.DoubleSide, vertexColors: true, roughness: 0.8 }),
    barkOak: std({ map: treeTex('bark-oak-color'), normalMap: treeTex('bark-oak-normal', false), roughness: 0.95 }),
    barkPine: std({ map: treeTex('bark-pine-color'), normalMap: treeTex('bark-pine-normal', false), roughness: 0.95 }),
    // car paint: metallic colour under a clear lacquer, which is what gives the sharp reflections
    paint: new THREE.MeshPhysicalNodeMaterial({ color: 0xffffff, roughness: 0.38, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.1, vertexColors: true }),
    person: std({ color: 0xffffff, roughness: 0.9, vertexColors: false }),
    ctx: std({ color: 0xffffff, roughness: 0.92 }),
    ctxRoof: std({ color: 0xffffff, roughness: 0.85 }),
    pot: std({ color: 0x3a3836, roughness: 0.7 }),
    // the dark polished cladding of the garden fronts, and the solar panels on the roofs
    ctxBit: std({ color: 0xffffff, roughness: 0.85 }),
    gloss: std({ color: 0x505154, roughness: 0.24, metalness: 0.4, envMapIntensity: 1.1 }),
    pv: std({ color: 0x0a1424, roughness: 0.12, metalness: 0.55, envMapIntensity: 1.2 }),
    carGlass: std({ color: 0x0b1013, roughness: 0.06, envMapIntensity: 1.35 }),
    carTrim: std({ color: 0xffffff, roughness: 0.55, metalness: 0.15, vertexColors: true }),
  };
  // Water. From above it is clear: the tiled floor of the basin shows through, bent by the moving surface and netted
  // with the light the ripples gather. At a glancing angle it turns into a mirror of the towers and the sky; that
  // picture is drawn by the viewer from below the surface (see _mirror in viewer.js) and looked up here.
  // There are two of it. One belongs to the settled picture and stands still. The other, the live one, is drawn over
  // it on every frame with the ripples, the net of light and the reflections all moving.
  const ripples = T.ripples();
  const WU = M.water.userData.uniforms = {
    uRainW: uniform(0), tRefl: texture(blankLinear()), uReflM: uniform(new THREE.Matrix4()), uReflOn: uniform(0), uStill: uniform(0),
    tEdge: texture(blankLinear()), uEdgeBox: uniform(new THREE.Vector4(0, 0, 1, 1)), uCaus: uniform(0.27),
  };
  const waterNodes = (mat, live) => {
    const t = live ? uTime : WU.uStill;
    // how far a point is inside the basin, in metres (negative outside it); the coping overhangs the edge by 0.25
    const edgeW = (p) => WU.tEdge.sample(p.sub(WU.uEdgeBox.xy).mul(WU.uEdgeBox.zw)).r.sub(0.5).mul(3.2).sub(0.25);
    const rip = (at) => texture(ripples, at).xy.mul(2.0).sub(1.0);
    // the surface: a slow swell, the ripples the wind makes on it and a fine chop, each drifting its own way
    const slopeW = (p) => rip(p.div(6.3).add(t.mul(vec2(0.011, 0.019)))).mul(0.5)
      .add(rip(p.yx.div(2.9).add(t.mul(vec2(-0.027, 0.014)))).mul(0.36))
      .add(rip(p.div(1.1).add(t.mul(vec2(0.04, -0.055)))).mul(0.2));
    const nW = property('vec3', 'waterN'), wV = property('vec3', 'waterV'), causP = property('float', 'waterCaus');
    const F = fx(mat);
    F.color.push(() => {
      const slW = slopeW(wp.xz).toVar();
      If(WU.uRainW.greaterThan(0.0), () => { slW.addAssign(ringsW(wp.xz, t).mul(WU.uRainW.mul(1.7))); });
      nW.assign(normalize(vec3(slW.x.mul(0.2), 1.0, slW.y.mul(0.2))));
      const coverW = float(1.0).toVar();
      if (live) {
        // the live water only shows where the settled picture has water too: tested at four points of the pixel,
        // so whatever stands in front of it keeps a smooth edge
        const z = fragZ, zb = z.sub(0.00002).sub(fwidth(z).mul(1.2)).toVar();
        coverW.assign(0.0);
        for (const [ox, oy] of [[-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]]) {
          coverW.addAssign(step(zb, overlayShared.tSceneDepth.sample(screenCoordinate.xy.add(vec2(ox, oy)).div(overlayShared.uOverRes)).r));
        }
        coverW.lessThan(0.5).discard();
        coverW.mulAssign(0.25);
      }
      wV.assign(normalize(cameraPosition.sub(wp)));
      const wR = refract(wV.negate(), nW, 0.75).toVar();
      const run = wR.xz.div(max(wR.y.negate(), 0.2)).toVar();
      const d0 = edgeW(wp.xz).toVar(), d1 = edgeW(wp.xz.add(run.mul(1.7))).toVar();
      const uw = waterUnder(wp, wR, slW, t, d0, d1).toVar();
      diffuseColor.rgb.assign(uw.rgb); causP.assign(uw.w);
      diffuseColor.a.mulAssign(coverW);
    });
    mat.normalNode = cameraViewMatrix.transformDirection(nW);
    F.variants.push(() => { specularColor.assign(vec3(0.02)); });
    F.finish.push((out, rl) => {
      const rc = WU.uReflM.mul(vec4(wp, 1.0)).toVar();
      // the mirror picture is pushed about by the slope of the surface, more so far off where the view is flat
      const ruv = clampT(rc.xy.div(rc.w).add(nW.xz.mul(0.09)), 0.002, 0.998);
      const refl = dec(WU.tRefl.sample(ruv).rgb);
      const fr = float(0.02).add(pow(dot(nW, wV).saturate().oneMinus(), 5.0).mul(0.98));
      // the caustics are sunlight gathered by the ripples: they come and go with the sun and the shadows on the water
      // (the sunlight reaching this spot, shadows included, is the direct light over the colour it lit)
      const sunHere = rl.directDiffuse.div(max(diffuseColor.rgb, vec3(1e-4)));
      out.assign(rl.directDiffuse.add(sunHere.mul(vec3(0.55, 0.86, 0.8)).mul(causP.mul(WU.uCaus))).add(rl.indirectDiffuse).add(rl.directSpecular).add(mix(rl.indirectSpecular, refl.mul(fr), WU.uReflOn)));
    });
  };
  waterNodes(M.water, false);
  M.waterLive = std({ color: 0xffffff, roughness: 0.05, metalness: 0, envMapIntensity: 1, transparent: true });
  M.waterLive.blending = THREE.CustomBlending; M.waterLive.blendSrc = THREE.SrcAlphaFactor; M.waterLive.blendDst = THREE.OneMinusSrcAlphaFactor;
  M.waterLive.blendSrcAlpha = THREE.OneFactor; M.waterLive.blendDstAlpha = THREE.OneMinusSrcAlphaFactor;
  waterNodes(M.waterLive, true);

  // nothing outdoors is one flat colour: patchy wear on every ground surface
  const worn = (mat, amt, sc) => {
    fx(mat).color.push(() => {
      diffuseColor.rgb.mulAssign(float(1 - amt * 0.55).add(sN3(wp.mul(sc)).mul(0.6).add(sN3(wp.mul(sc * 5.3).add(4.0)).mul(0.4)).mul(amt)));
    });
  };
  worn(M.asphalt, 0.3, 0.05); worn(M.block, 0.2, 0.08); worn(M.yard, 0.36, 0.035); worn(M.paving, 0.12, 0.06);
  worn(M.ground, 0.4, 0.012); worn(M.lawn, 0.14, 0.18); worn(M.setts, 0.14, 0.12); worn(M.gravel, 0.16, 0.3);

  // limestone: slow tonal drift over the wall and a little weathering low down
  fx(M.stone).color.push(() => {
    const sm = sN3(wp.mul(0.21)).mul(0.6).add(sN3(wp.mul(vec3(1.9, 0.5, 1.9)).add(7.0)).mul(0.4));
    diffuseColor.rgb.mulAssign(sm.mul(0.1).add(0.945).mul(mix(0.95, 1.0, smoothstep(0.0, 5.0, wp.y))));
    diffuseColor.rgb.assign(mix(diffuseColor.rgb, diffuseColor.rgb.mul(vec3(1.02, 0.995, 0.965)), sN3(wp.mul(0.07).add(3.0))));
  });

  // colour, relief and roughness of each surface come from the textures drawn in surfaces.js; the wear and the
  // tonal drift above still work on top of them
  surface(M.stone, SF.stone); surface(M.paving, SF.paving); surface(M.setts, SF.setts); surface(M.lawn, SF.lawn);
  surface(M.soil, SF.soil); surface(M.brick, SF.pavers); surface(M.timber, SF.timber); surface(M.asphalt, SF.asphalt);
  surface(M.gravel, SF.gravel); surface(M.block, SF.flags); surface(M.yard, SF.yard);
  M.lawn.normalScale.set(1.6, 1.6); M.yard.normalScale.set(1.4, 1.4);

  // rain: a film of water on the hard ground, deeper in the dips, mirrors the towers and the sky. The mirror picture
  // is the one drawn for the pool; where there is none (phones) uWet stays at zero and the ground only shines.
  const wet = (mat) => {
    fx(mat).finish.push((out, rl) => {
      If(WETU.uWet.greaterThan(0.0), () => {
        const wetNw = normalView.transformDirection(cameraViewMatrix).toVar();
        If(wetNw.y.greaterThan(0.8).and(wp.y.lessThan(0.5)), () => {
          const fm = wetFilm(wp, wetNw, WETU.uWetT).toVar(), wetS = fm.xyz, pud = fm.w;
          const film = mix(0.4, 1.0, pud);
          const rc = WETU.uWetM.mul(vec4(wp.x, 0.0, wp.z, 1.0)).toVar();
          const ruv = clampT(rc.xy.div(rc.w).add(wetS.xz.mul(0.06)), 0.002, 0.998);
          const wr = dec(WETU.tWet.sample(ruv).rgb);
          const wf = float(0.02).add(pow(dot(wetS, normalize(cameraPosition.sub(wp))).saturate().oneMinus(), 4.5).mul(0.98));
          out.assign(mix(out, out.mul(pud.mul(0.25).oneMinus()).sub(rl.indirectSpecular).add(wr.mul(wf)), film.mul(WETU.uWet)));
        });
      });
    });
  };
  for (const k of ['asphalt', 'paving', 'setts', 'block', 'brick']) if (M[k]) wet(M[k]);

  // glazing: rooms drawn behind every pane, curtains and blinds in some, and a mirror of the sky that grows at a
  // glancing angle (the rooms themselves are in gen/glass.tsl.js)
  {
    const roomGlow = property('vec3', 'roomGlow');
    // where the pane is and which way it is seen from, in the tower's own frame
    const vGp = varying(positionLocal, 'vGp'), vGn = varying(normalGeometry, 'vGn');
    const vGv = varying(positionLocal.sub(modelWorldMatrixInverse.mul(vec4(cameraPosition, 1.0)).xyz), 'vGv');
    const F = fx(M.glass);
    F.color.push(() => {
      const room = glassRoom(vGp, vGv, vGn, ENVU.uDusk, ENVU.uLate).toVar();
      diffuseColor.rgb.assign(room[0]);
      roomGlow.assign(room[1]);
    });
    // no two panes sit quite flat, which is what breaks the reflection up (each pane's lean is in its vertex colour)
    M.glass.normalNode = Fn((builder) => (builder.object.instanceColor ? normalize(normalView.add(instanceColor.sub(0.5).mul(0.045))) : normalView))();
    M.glass.emissiveNode = roomGlow;
    F.variants.push(() => { specularColor.assign(vec3(0.19, 0.2, 0.215)); });
  }

  // tree leaves: cards of leaves with air between them. The light takes each card to face the way its mass of
  // foliage does, whichever side of the card is seen, so a crown shades as a set of rounded masses.
  // Leaves let the low sun through. A crown seen against the light glows from inside, and the side of it turned
  // away from the sun is not left black. The sun's shadow is looked up a crown's depth nearer the sun, so a tree's
  // own leaves do not put the glow out but a tower standing in the light does. One set of uniforms serves every
  // leaf material (the viewer sets them through leafCard.userData.uniforms).
  const LU = { uSunCol: uniform(new THREE.Color(0, 0, 0)), uSunDirW: uniform(SUN_DIR.clone()), uThru: uniform(new THREE.Vector2(0.3, 1.1)), uLeafSky: uniform(1) };
  // a little sway, each tree in its own time
  const ph = float(instanceIndex).mul(1.37), py = positionGeometry.y, px = positionGeometry.x;
  const sway = sin(uTime.mul(1.25).add(ph).add(py.mul(3.0))).mul(0.006).add(sin(uTime.mul(2.3).add(ph.mul(1.7)).add(px.mul(9.0))).mul(0.003)).mul(smoothstep(0.25, 1.0, py));
  const leafLook = (m, gain) => {
    m.color.setScalar(gain);
    m.userData.giSky = 0.45;   // a crown's own shade is already in its cards (see giMaterial in gi.js)
    m.userData.uniforms = LU;
    const F = fx(m), base = Object.getPrototypeOf(m).setupPosition;
    // (the sway is put on before the tree is stood in its place)
    m.setupPosition = function (builder) { positionLocal.addAssign(vec3(sway, 0.0, sway.mul(0.6))); return base.call(this, builder); };
    // the light takes the card's own normal (pointing out of its mass of foliage), whichever side is seen
    m.normalNode = normalViewGeometry;
    F.indirect.push((rl) => {
      const open = float(1.0).toVar();
      const sc = SUNU.uSunM.mul(vec4(wp.add(LU.uSunDirW.mul(5.0)), 1.0)).toVar(), p = sc.xyz.div(sc.w).toVar();
      If(p.x.greaterThan(0.0).and(p.x.lessThan(1.0)).and(p.y.greaterThan(0.0)).and(p.y.lessThan(1.0)).and(p.z.lessThan(1.0)), () => {
        open.assign(SUNU.tShadow.sample(vec2(p.x, p.y.oneMinus())).compare(p.z.sub(0.0008)));
      });
      const Ls = cameraViewMatrix.transformDirection(LU.uSunDirW);
      const thru = pow(dot(positionViewDirection, Ls.negate()).saturate(), 3.0), away = dot(normalView, Ls).negate().saturate();
      rl.directDiffuse.addAssign(LU.uSunCol.mul(diffuseContribution).mul(vec3(1.08, 1.05, 0.5)).mul(open.mul(LU.uThru.x.mul(away).add(LU.uThru.y.mul(thru))).mul(1 / Math.PI)));
      // and skylight gets passed from leaf to leaf, so the shaded depth of a crown is dim, not black
      rl.indirectDiffuse.addAssign(vec3(0.3, 0.42, 0.6).mul(diffuseContribution).mul(LU.uLeafSky.mul(1 / Math.PI)));
    });
  };
  leafLook(M.leafCard, LEAF_GAIN);
  for (const m of [M.leafLime, M.leafAsh, M.leafPine]) leafLook(m, TWIG_GAIN);
  return M;
}

// ---------------------------------------------------------------------------
// Towers
// ---------------------------------------------------------------------------
function facadeHoles(t) {
  const H = t.height;
  const holes = { px: [], nx: [], pz: [], nz: [] };
  const top = H - 0.35;
  for (const s of SLOTS) {
    const tpl = TEMPLATES[s.tpl];
    for (const o of tpl.openings) {
      if (o.at !== 0 || (o.kind !== 'window' && o.kind !== 'slide')) continue;
      if (o.axis === 'z') {
        let a = o.a, b = o.b;
        if (o.kind === 'slide') { a = tpl.balcony.rect[0]; b = tpl.balcony.rect[2]; }
        const s0 = s.sz * (HD - INSET - a), s1 = s.sz * (HD - INSET - b);
        holes[s.sx > 0 ? 'px' : 'nx'].push({
          s0: Math.min(s0, s1), s1: Math.max(s0, s1), y0: o.kind === 'slide' ? 0.3 : GROUND_H - 0.2, y1: top, kind: o.kind === 'slide' ? 'bay' : 'window',
        });
      } else {
        const s0 = s.sx * (HW - INSET - o.a), s1 = s.sx * (HW - INSET - o.b);
        holes[s.sz > 0 ? 'pz' : 'nz'].push({ s0: Math.min(s0, s1), s1: Math.max(s0, s1), y0: GROUND_H - 0.2, y1: top, kind: 'window' });
      }
    }
  }
  // stair and lift core on the city side
  holes.nx.push({ s0: -3.6, s1: -2.5, y0: GROUND_H - 0.2, y1: top, kind: 'window' });
  holes.nx.push({ s0: -1.5, s1: -0.4, y0: GROUND_H - 0.2, y1: top, kind: 'window' });
  // The garden front, as in the photographs: between its two stacks of balconies, three big windows of three tall
  // panes each, evenly spaced, in place of the rooms' own smaller ones.
  {
    const bays = holes.px.filter((h) => h.kind === 'bay'), a = Math.max(...bays.filter((h) => h.s1 < 0).map((h) => h.s1));
    const b = Math.min(...bays.filter((h) => h.s0 > 0).map((h) => h.s0)), n = 3, w = 4.2, gap = (b - a - n * w) / (n + 1);
    holes.px = holes.px.filter((h) => h.kind !== 'window');
    for (let i = 0; i < n; i++) { const s0 = a + gap + i * (w + gap); holes.px.push({ s0, s1: s0 + w, y0: GROUND_H - 0.2, y1: top, kind: 'window', pane: 1.4 }); }
  }
  // garden entrance
  holes.px.push({ s0: -3.5, s1: -0.1, y0: 0, y1: 3.5, kind: 'door' });
  // As in the photographs the stone is the wider part of the wall and the windows the narrower: each window slot is
  // taken in by STONE_IN on both sides (the rooms inside keep their full windows; the stone covers the frame).
  // (not on the garden front, whose windows sit in the dark cladding)
  for (const [face, f] of Object.entries(holes)) for (const h of f) {
    if (h.kind !== 'window' || face === 'px') continue;
    const k = Math.min(STONE_IN, (h.s1 - h.s0 - 0.8) / 2);
    if (k > 0) { h.s0 += k; h.s1 -= k; }
  }
  return holes;
}

const potGreens0 = [0x4c7436, 0x577f3b, 0x3e6431, 0x678c45, 0x8a7fb6, 0xb27f9c, 0xc2aa76];
function buildTower(t, M, R) {
  const g = new THREE.Group();
  g.position.set(t.x, 0, t.z);
  g.rotation.y = t.rot;
  g.name = `tower-${t.id}`;
  const H = t.height, top = H + 1.1, r = REVEAL;
  const stone = new MeshBuilder(), metal = new MeshBuilder(), gravel = new MeshBuilder(), plant = new MeshBuilder(), span = new MeshBuilder();

  metal.box(-(HW - r), 0, -(HD - r), HW - r, H, HD - r, null, '-y');
  gravel.box(-(HW - r), H, -(HD - r), HW - r, H + 0.12, HD - r, null, '-y');
  // ---- the roof: ballast, a lift house, and plant behind a louvred screen ----
  const gloss = new MeshBuilder(), deck = new MeshBuilder(), sedum = new MeshBuilder(), pave = new MeshBuilder();
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const slats = new Instances(unit, M.plant, 420);
  const fans = new Instances(new THREE.CylinderGeometry(0.5, 0.5, 1, 16).translate(0, 0.5, 0), M.metal, 24, { shadow: false });
  const pvs = new Instances(new THREE.BoxGeometry(1, 0.04, 1).rotateX(0.2).translate(0, 0.42, 0), M.pv, 60);
  const roofPlants = new Instances(shrubGeo(), M.leafCard, 90, { shadow: false });
  const rc = new THREE.Color();
  const Y = H + 0.12;
  // coping on the parapet, and a rail for the cleaning cradle just inside it
  for (const [x0, z0, x1, z1] of [[-HW - 0.05, -HD - 0.05, HW + 0.05, -HD + r + 0.05], [-HW - 0.05, HD - r - 0.05, HW + 0.05, HD + 0.05], [-HW - 0.05, -HD, -HW + r + 0.05, HD], [HW - r - 0.05, -HD, HW + 0.05, HD]]) metal.box(x0, top, z0, x1, top + 0.07, z1);
  for (const [x0, z0, x1, z1] of [[-HW + 1.1, -HD + 1.1, HW - 1.1, -HD + 1.18], [-HW + 1.1, HD - 1.18, HW - 1.1, HD - 1.1], [-HW + 1.1, -HD + 1.1, -HW + 1.18, HD - 1.1], [HW - 1.18, -HD + 1.1, HW - 1.1, HD - 1.1]]) metal.box(x0, Y + 0.16, z0, x1, Y + 0.22, z1);
  for (let i = 0; i < 9; i++) for (const sg of [-1, 1]) metal.box(sg * (HW - 1.14) - 0.04, Y, -HD + 1.2 + i * (2 * HD - 2.4) / 8 - 0.04, sg * (HW - 1.14) + 0.04, Y + 0.16, -HD + 1.2 + i * (2 * HD - 2.4) / 8 + 0.04);
  // lift and stair house: stone clad, a slab roof that oversails it, a door and a louvre
  stone.box(-4.3, H, -4.7, -0.3, H + 2.75, 1.3, null, '-y');
  metal.box(-4.6, H + 2.75, -5.0, 0.0, H + 2.9, 1.6);
  metal.box(-2.9, Y, 1.3, -1.9, Y + 2.1, 1.36); metal.box(-4.0, Y + 0.5, 1.3, -3.3, Y + 1.9, 1.35);
  // a mast and aerials on top of it
  metal.box(-3.75, H + 2.9, -4.25, -3.65, H + 6.4, -4.15); metal.box(-4.15, H + 5.6, -4.22, -3.25, H + 5.66, -4.18); metal.box(-3.72, H + 5.0, -4.6, -3.68, H + 5.06, -3.8);
  // the plant compound: a screen of slats, and inside it the air handling units with their fans and ducts
  {
    const x0 = -7.7, x1 = 0.6, z0 = 3.4, z1 = 11.3, hS = 2.1;
    for (let k = 0; k < 15; k++) {
      const y = Y + 0.25 + k * (hS - 0.3) / 14;
      slats.add((x0 + x1) / 2, y, z0, x1 - x0, 0.09, 0.05); slats.add((x0 + x1) / 2, y, z1, x1 - x0, 0.09, 0.05);
      slats.add(x0, y, (z0 + z1) / 2, 0.05, 0.09, z1 - z0); slats.add(x1, y, (z0 + z1) / 2, 0.05, 0.09, z1 - z0);
    }
    for (const [px, pz] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1], [(x0 + x1) / 2, z0], [(x0 + x1) / 2, z1], [x0, (z0 + z1) / 2], [x1, (z0 + z1) / 2]]) metal.box(px - 0.05, Y, pz - 0.05, px + 0.05, Y + hS + 0.1, pz + 0.05);
    const ahu = (ax, az, w, d, h, nf) => {
      plant.box(ax, Y + 0.25, az, ax + w, Y + 0.25 + h, az + d, null, '-y');
      metal.box(ax + 0.1, Y, az + 0.1, ax + w - 0.1, Y + 0.25, az + d - 0.1, null, '-y');
      for (let i = 0; i < nf; i++) fans.add(ax + w * (i + 0.5) / nf, Y + 0.25 + h, az + d / 2, Math.min(d, w / nf) * 0.72, 0.18, Math.min(d, w / nf) * 0.72);
      metal.box(ax + 0.15, Y + 0.6, az - 0.03, ax + w - 0.15, Y + h, az, null, '');
    };
    ahu(x0 + 0.7, z0 + 0.8, 3.2, 1.7, 1.5, 3); ahu(x0 + 0.7, z0 + 3.4, 2.4, 1.6, 1.3, 2); ahu(x0 + 4.6, z0 + 0.9, 2.2, 2.6, 1.6, 2); ahu(x0 + 0.9, z0 + 5.8, 4.2, 1.4, 1.1, 4);
    // ducts from the units over to the lift house, and a run of pipes on feet
    plant.box(x0 + 3.9, Y + 0.9, z0 + 1.3, x0 + 4.6, Y + 1.4, z0 + 1.9); plant.box(x0 + 5.2, Y + 0.5, 1.3, x0 + 5.9, Y + 1.1, z0 + 0.9);
    for (let i = 0; i < 3; i++) metal.box(x0 + 5.0 + i * 0.16, Y + 0.3, z0 + 3.9, x0 + 5.08 + i * 0.16, Y + 0.38, z1 - 0.5);
    for (let z = z0 + 4.2; z < z1 - 0.6; z += 1.4) metal.box(x0 + 4.95, Y, z, x0 + 5.45, Y + 0.3, z + 0.12);
  }
  // The rest of the roof is ballast, as in the photographs: a few more cabinets and vents on it, and a walkway of
  // slabs from the lift house along to them.
  for (const [ax, az, w, d, h] of [[3.2, -9.6, 2.6, 1.4, 1.1], [5.2, -3.4, 1.6, 1.6, 0.9], [3.0, 5.2, 3.4, 1.8, 1.2], [-6.6, -9.4, 1.8, 1.2, 0.8], [5.6, 9.2, 1.4, 1.4, 1.0]]) {
    plant.box(ax, Y + 0.2, az, ax + w, Y + 0.2 + h, az + d, null, '-y'); metal.box(ax + 0.1, Y, az + 0.1, ax + w - 0.1, Y + 0.2, az + d - 0.1, null, '-y');
    fans.add(ax + w / 2, Y + 0.2 + h, az + d / 2, Math.min(w, d) * 0.7, 0.14, Math.min(w, d) * 0.7);
  }
  for (let i = 0; i < 13; i++) pave.box(0.9, H + 0.1, -10.4 + i * 1.62, 1.9, Y + 0.03, -10.4 + i * 1.62 + 1.5, null, '-y');
  for (const [vx, vz] of [[-6.2, -3.0], [6.6, -7.4], [6.8, 2.4], [-2.2, -9.6]]) { metal.box(vx - 0.12, Y, vz - 0.12, vx + 0.12, Y + 0.7, vz + 0.12, null, '-y'); metal.box(vx - 0.2, Y + 0.7, vz - 0.2, vx + 0.2, Y + 0.78, vz + 0.2); }

  const holes = facadeHoles(t);
  const emit = {
    px: (a, b, y0, y1) => stone.box(HW - r, y0, a, HW, y1, b, null, '-y'),
    nx: (a, b, y0, y1) => stone.box(-HW, y0, a, -(HW - r), y1, b, null, '-y'),
    pz: (a, b, y0, y1) => stone.box(a, y0, HD - r, b, y1, HD, null, '-y'),
    nz: (a, b, y0, y1) => stone.box(a, y0, -HD, b, y1, -(HD - r), null, '-y'),
  };
  // anything on a face: s along it, d the depth behind the stone's outer plane (negative stands proud of it)
  const onFace = (b, face, s0, s1, y0, y1, d0, d1, skip = '') => {
    if (face === 'px') b.box(HW - d1, y0, s0, HW - d0, y1, s1, null, skip);
    else if (face === 'nx') b.box(-HW + d0, y0, s0, -HW + d1, y1, s1, null, skip);
    else if (face === 'pz') b.box(s0, y0, HD - d1, s1, y1, HD - d0, null, skip);
    else b.box(s0, y0, -HD + d0, s1, y1, -HD + d1, null, skip);
  };
  // The garden front. Between its end piers the stone gives way to dark polished cladding, set back a little, with
  // the edge of every floor carried across it as a band: the black, glossy middle the towers turn to the garden.
  const gs = holes.px.filter((h) => h.kind !== 'door');
  const g0 = Math.min(...gs.map((h) => h.s0)), g1 = Math.max(...gs.map((h) => h.s1)), gy0 = GROUND_H - 0.2, gy1 = H - 0.25;
  emit.pxDark = (a, b, y0, y1) => {
    if (y0 < gy0) stone.box(HW - r, y0, a, HW, Math.min(y1, gy0), b, null, '-y');
    if (y1 > gy1) stone.box(HW - r, Math.max(y0, gy1), a, HW, y1, b, null, '-y');
    const c0 = Math.max(y0, gy0), c1 = Math.min(y1, gy1);
    if (c1 > c0) gloss.box(HW - r, c0, a, HW - 0.13, c1, b, null, '-y');
  };
  // As in the photographs the garden front is framed in stone like a picture: the blades at its two corners (see the
  // balconies below) and a deep band across the top, all standing out as far as the balconies do, so the dark front
  // and its balconies sit back inside a thick stone frame.
  onFace(stone, 'px', -HD, HD, H - 0.95, top, -FRAME, 0.02);
  for (let n = 1; n <= t.floors; n++) onFace(gloss, 'px', g0 - 0.02, g1 + 0.02, floorY(n) - 0.58, floorY(n) + 0.08, 0.05, r - 0.02);
  onFace(gloss, 'px', g0 - 0.02, g1 + 0.02, gy1 - 0.3, gy1, 0.05, r - 0.02);
  // a stone band under the parapet and a plinth at the foot, a few centimetres proud, all the way round
  for (const face of ['px', 'nx', 'pz', 'nz']) {
    const al = face[1] === 'x' ? HD + 0.05 : HW + 0.05;
    onFace(stone, face, -al, al, H - 0.05, H + 0.2, -0.05, 0.02); onFace(stone, face, -al, al, 0, 0.55, -0.05, 0.02, '-y');
  }
  // dark metal frames down both sides of every window slot, and a sill at each floor
  for (const face of ['px', 'nx', 'pz', 'nz']) for (const h of holes[face]) {
    if (h.kind === 'door') continue;
    const dark = face === 'px';
    onFace(dark ? gloss : metal, face, h.s0, h.s0 + 0.07, h.y0, h.y1, 0.1, r - 0.02); onFace(dark ? gloss : metal, face, h.s1 - 0.07, h.s1, h.y0, h.y1, 0.1, r - 0.02);
    if (h.kind === 'window' && !dark) for (let n = 1; n <= t.floors; n++) onFace(metal, face, h.s0, h.s1, floorY(n) + 0.04, floorY(n) + 0.1, 0.02, r - 0.02);
    // between one floor's window and the next a charcoal panel, so each slot reads as one dark strip up the stone
    if (!dark) for (let n = 1; n <= t.floors; n++) onFace(span, face, h.s0 + 0.07, h.s1 - 0.07, floorY(n) + 2.55, n === t.floors ? h.y1 : floorY(n + 1) + 0.1, r - 0.08, r - 0.01);
  }
  for (const face of ['px', 'nx', 'pz', 'nz']) {
    const along = face[1] === 'x' ? HD : HW - r;
    const cuts = new Set([-along, along]);
    for (const h of holes[face]) { cuts.add(clamp(h.s0, -along, along)); cuts.add(clamp(h.s1, -along, along)); }
    const S = [...cuts].sort((a, b) => a - b);
    for (let i = 0; i < S.length - 1; i++) {
      const a = S[i], b = S[i + 1];
      if (b - a < 1e-4) continue;
      const mid = (a + b) / 2;
      const ys = holes[face].filter((h) => h.s0 <= mid && h.s1 >= mid).map((h) => [h.y0, h.y1]).sort((p, q) => p[0] - q[0]);
      let y = 0;
      const em = face === 'px' && a >= g0 - 1e-3 && b <= g1 + 1e-3 ? emit.pxDark : emit[face];
      for (const [y0, y1] of ys) { if (y0 > y + 1e-3) em(a, b, y, y0); y = Math.max(y, y1); }
      if (y < top) em(a, b, y, top);
    }
  }

  // glazing, balconies
  const nGlass = 3200, glassGeo = new THREE.BoxGeometry(1, 1, 1);
  const glass = new Instances(glassGeo, M.glass, nGlass, { shadow: false });
  const slabs = new Instances(glassGeo, M.spandrel, 4 * t.floors + 8);
  const rails = new Instances(glassGeo, M.balustrade, 12 * t.floors + 8, { shadow: false, receive: false });
  const col = new THREE.Color();
  // the colour of a pane is only a random seed for its shader (see the glass material)
  const paneColor = () => col.setRGB(R(), R(), R());
  const plants = new Instances(shrubGeo(), M.leafCard, 90 * t.floors + 16, { shadow: false });
  const pots = new Instances(glassGeo, M.pot, 26 * t.floors + 16, { shadow: false });
  const potGreens = [0x4c7436, 0x577f3b, 0x3e6431, 0x678c45, 0x8a7fb6, 0xb27f9c];
  const pane = (face, s, y, w, h) => {
    const off = HW - r + 0.03, offz = HD - r + 0.03;
    if (face === 'px') glass.add(off, y, s, 0.06, h, w, 0, paneColor());
    else if (face === 'nx') glass.add(-off, y, s, 0.06, h, w, 0, paneColor());
    else if (face === 'pz') glass.add(s, y, offz, w, h, 0.06, 0, paneColor());
    else glass.add(s, y, -offz, w, h, 0.06, 0, paneColor());
  };
  const row = (face, s0, s1, y, h, target) => {
    const w = s1 - s0, n = Math.max(1, Math.round(w / target)), gap = 0.07, pw = (w - gap * (n + 1)) / n;
    for (let i = 0; i < n; i++) pane(face, s0 + gap + pw / 2 + i * (pw + gap), y, pw, h);
  };

  for (const face of ['px', 'nx', 'pz', 'nz']) {
    for (const h of holes[face]) {
      if (h.kind === 'door') {
        row(face, h.s0, h.s1, 1.7, 3.2, 1.1);
        metal.box(HW - 0.2, 3.5, h.s0 - 0.5, HW + 2.6, 3.68, h.s1 + 0.5);
        continue;
      }
      if (h.kind === 'bay') {
        row(face, h.s0, h.s1, 0.4 + (GROUND_H - 1.1) / 2, GROUND_H - 1.1, 1.2);
        // The stone frames each stack of balconies, as in the photographs: a blade at the corner as deep as the
        // balconies, from the ground to the parapet, and a head across the top one.
        const outer = Math.abs(h.s1) > Math.abs(h.s0) ? 1 : -1;
        onFace(stone, face, outer > 0 ? HD - BLADE : -HD, outer > 0 ? HD : -HD + BLADE, 0, top, -FRAME, 0.02);
        if (face !== 'px') onFace(stone, face, h.s0 - 0.25, h.s1 + 0.25, H - 0.32, top, -FRAME, 0.02);
        h.outer = outer;
        // the balconies run from their open side to the blade
        h.b0 = outer > 0 ? h.s0 - 0.15 : -HD + BLADE; h.b1 = outer > 0 ? HD - BLADE : h.s1 + 0.15;
      }
      for (let n = 1; n <= t.floors; n++) {
        const fy = floorY(n);
        row(face, h.s0, h.s1, fy + 0.1 + 1.225, 2.45, h.pane || (h.kind === 'bay' ? 1.15 : 0.95));
        if (h.kind !== 'bay') continue;
        const sgn = face === 'px' ? 1 : -1, w = h.b1 - h.b0, mid = (h.b0 + h.b1) / 2;
        slabs.add(sgn * (HW - r + (BALCONY + r) / 2), fy - 0.14, mid, BALCONY + r, 0.28, w);
        rails.add(sgn * (HW + BALCONY - 0.03), fy + 0.55, mid, 0.03, 1.1, w);
        // glass on the open side; the corner side is closed by the stone blade
        if (h.outer > 0) rails.add(sgn * (HW + BALCONY / 2), fy + 0.55, h.s0 - 0.135, BALCONY, 1.1, 0.03);
        else rails.add(sgn * (HW + BALCONY / 2), fy + 0.55, h.s1 + 0.135, BALCONY, 1.1, 0.03);
        // and on the corner side, where the balcony comes out past the stone blade
        rails.add(sgn * (HW + (FRAME + BALCONY) / 2 - 0.05), fy + 0.55, h.outer > 0 ? h.b1 - 0.015 : h.b0 + 0.015, BALCONY - FRAME + 0.1, 1.1, 0.03);
        // a slim dark handrail along the top of the glass
        { const xo = HW + BALCONY, xa = sgn > 0 ? xo - 0.06 : -xo, xb = sgn > 0 ? xo : -xo + 0.06, xi = sgn > 0 ? HW - r : -xo, xj = sgn > 0 ? xo : -(HW - r);
          metal.box(xa, fy + 1.1, h.outer > 0 ? h.s0 - 0.17 : h.b0, xb, fy + 1.15, h.outer > 0 ? h.b1 : h.s1 + 0.17);
          if (h.outer > 0) metal.box(xi, fy + 1.1, h.s0 - 0.17, xj, fy + 1.15, h.s0 - 0.11); else metal.box(xi, fy + 1.1, h.s1 + 0.11, xj, fy + 1.15, h.s1 + 0.17); }
        // the balconies are kept clear, as in the photographs: glass, a dark slab edge and the stone round them
      }
    }
  }

  const mesh = (b, mat, cast = true) => { const m = new THREE.Mesh(b.build(), mat); m.castShadow = cast; m.receiveShadow = true; g.add(m); return m; };
  mesh(stone, M.stone); mesh(metal, M.metal); mesh(gravel, M.gravel, false); mesh(plant, M.plant); mesh(span, M.spandrel);
  mesh(gloss, M.gloss); if (!deck.empty) mesh(deck, M.timber); if (!sedum.empty) mesh(sedum, M.lawn, false); mesh(pave, M.paving, false);
  g.add(glass.done(), slabs.done(), rails.done(), plants.done(), pots.done(), slats.done(), fans.done(), pvs.done(), roofPlants.done());
  rails.mesh.renderOrder = 2;
  return g;
}

// ---------------------------------------------------------------------------
// Trees (grown by src/grow.js)
// ---------------------------------------------------------------------------
// How each kind of tree grows, at each level of detail: 0 for the garden (about 15 000 triangles a tree), 1 for the
// streets nearby (about 2 500; phones use it in the garden too) and 2 for the far city (about 350: a trunk and a dozen large sprays). Further
// off, the same tree is grown with fewer, larger sprays of twigs, and the thin wood is left out (woodMax).
// kind 0 is the broad, round, dense-leaved tree of the reference (a lime); 1 a taller, more open ash; 2 a spruce.
const lv = (a, b, c, d = 0) => ({ 0: a, 1: b, 2: c, 3: d });
const broad = (lod, o) => lod === 0 ? o.near : lod === 1 ? o.mid : o.far;
export const TREE_KINDS = [
  (seed, lod) => ({
    seed: 1000 + seed * 7919, evergreen: false, force: 0.006, gnarl: lv(0.02, 0.12, 0.16, 0.1), twist: lv(0.12, -0.1, 0, 0), taper: lv(0.7, 0.62, 0.7, 0.75),
    ...broad(lod, {
      near: { levels: 3, angle: lv(0, 46, 50, 38), children: lv(8, 4, 3), length: lv(22, 15, 9, 6), radius: lv(1.15, 0.68, 0.68, 0.8), sections: lv(8, 6, 4, 2), segments: lv(9, 5, 3, 3), start: lv(0, 0.46, 0.12, 0.1),
        leaves: { count: 16, start: 0.06, angle: 44, size: 3.8, vary: 0.45, double: true } },
      mid: { levels: 2, woodMax: 1, angle: lv(0, 46, 48), children: lv(7, 4), length: lv(22, 15, 12), radius: lv(1.15, 0.68, 0.6), sections: lv(4, 3, 2), segments: lv(6, 3, 3), start: lv(0, 0.46, 0.2),
        leaves: { count: 14, start: 0.04, angle: 46, size: 6.0, vary: 0.35, double: true } },
      far: { levels: 1, woodMax: 0, angle: lv(0, 50), children: lv(11), length: lv(22, 19), radius: lv(1.15, 0.6), sections: lv(3, 2), segments: lv(5, 3), start: lv(0, 0.42),
        leaves: { count: 7, start: 0.15, angle: 40, size: 11, vary: 0.25, double: true } },
    }),
  }),
  (seed, lod) => ({
    seed: 2000 + seed * 104729, evergreen: false, force: 0.012, gnarl: lv(0.02, 0.16, 0.18, 0.1), twist: lv(0.09, -0.07, 0, 0), taper: lv(0.7, 0.7, 0.7, 0.7),
    ...broad(lod, {
      near: { levels: 3, angle: lv(0, 34, 56, 50), children: lv(7, 4, 3), length: lv(26, 15, 8, 4.5), radius: lv(1.2, 0.62, 0.72, 0.7), sections: lv(10, 7, 5, 3), segments: lv(10, 5, 3, 3), start: lv(0, 0.3, 0.25, 0),
        leaves: { count: 12, start: 0, angle: 52, size: 3.3, vary: 0.6, double: true } },
      mid: { levels: 2, woodMax: 1, angle: lv(0, 34, 52), children: lv(7, 4), length: lv(26, 16, 10), radius: lv(1.2, 0.62, 0.6), sections: lv(5, 3, 2), segments: lv(6, 3, 3), start: lv(0, 0.3, 0.2),
        leaves: { count: 14, start: 0.04, angle: 52, size: 5.4, vary: 0.4, double: true } },
      far: { levels: 1, woodMax: 0, angle: lv(0, 36), children: lv(11), length: lv(26, 20), radius: lv(1.2, 0.6), sections: lv(3, 2), segments: lv(5, 3), start: lv(0, 0.32),
        leaves: { count: 7, start: 0.15, angle: 46, size: 10, vary: 0.25, double: true } },
    }),
  }),
  (seed, lod) => ({
    seed: 3000 + seed * 31, evergreen: true, levels: 1, force: -0.003, gnarl: lv(0.012, 0.08), twist: lv(0, 0), taper: lv(0.7, 0.7),
    angle: lv(0, 104), length: lv(50, 21), radius: lv(1.05, 0.38), start: lv(0, 0.24),
    ...broad(lod, {
      near: { children: lv(84), sections: lv(12, 5), segments: lv(8, 3), leaves: { count: 24, start: 0.05, angle: 39, size: 2.2, vary: 0.2, double: true } },
      mid: { woodMax: 0, children: lv(44), sections: lv(6, 2), segments: lv(5, 3), leaves: { count: 8, start: 0.08, angle: 39, size: 4.2, vary: 0.2, double: true } },
      far: { woodMax: 0, children: lv(24), sections: lv(3, 2), segments: lv(4, 3), leaves: { count: 4, start: 0.15, angle: 39, size: 7, vary: 0.2, double: true } },
    }),
  }),
];

// ---------------------------------------------------------------------------
// Vegetation geometry
// ---------------------------------------------------------------------------
// A shrub is one low mass of the same leaf cards; a clump of grass is a fan of upright cards of blades.
function lowGeo(grass) {
  const R = rng(grass ? 61 : 53), V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const P = [], N = [], C = [], U = [];
  const n = grass ? 7 : 11;
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.2832 + R() * 0.6, lift = grass ? 0.25 + R() * 0.3 : R() * 1.25;       // angle up from the ground
    const d = V(Math.cos(a) * Math.cos(lift), Math.sin(lift), Math.sin(a) * Math.cos(lift));
    const out = grass ? 0.12 + R() * 0.1 : 0.2 + R() * 0.16;
    const c = V(d.x * out, grass ? 0.36 : 0.26 + d.y * out * 0.9, d.z * out);
    // grass stands up and leans out; shrub leaves face out of the mound
    const n3 = grass ? V(d.x + (R() - 0.5) * 0.5, 0.35, d.z + (R() - 0.5) * 0.5).normalize() : V(d.x + (R() - 0.5) * 0.9, d.y + 0.3 + (R() - 0.5) * 0.9, d.z + (R() - 0.5) * 0.9).normalize();
    let t = grass ? V(0, 1, 0).cross(n3).normalize() : V(R() - 0.5, R() - 0.5, R() - 0.5).cross(n3).normalize();
    const bt = V().crossVectors(n3, t), hs = grass ? 0.36 : 0.27 * (0.8 + R() * 0.4);
    const sn = V(d.x * 0.7, d.y * 0.7 + 0.6, d.z * 0.7).normalize();
    const shade = (grass ? 0.75 : 0.5 + 0.5 * clamp(d.y * 1.4 + 0.2, 0, 1)) * (0.86 + R() * 0.28);
    const cell = grass ? 3 : Math.floor(R() * 3), u0 = (cell % 2) * 0.5, v0 = Math.floor(cell / 2) * 0.5;
    for (const [e, f] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
      const ox = t.x * e + bt.x * f, oy = t.y * e + bt.y * f, oz = t.z * e + bt.z * f;
      P.push(c.x + ox * hs, c.y + oy * hs, c.z + oz * hs);
      const nx = sn.x + ox * 0.3, ny = sn.y + oy * 0.3, nz = sn.z + oz * 0.3, nl = Math.hypot(nx, ny, nz) || 1;
      N.push(nx / nl, ny / nl, nz / nl);
      const k = shade * (grass ? 0.55 + 0.45 * (f * 0.5 + 0.5) : 1);
      C.push(k, k, k * 0.94);
      U.push(u0 + (e * 0.5 + 0.5) * 0.5, v0 + (f * 0.5 + 0.5) * 0.5);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  return g;
}
let shrubCache = null, tuftCache = null;
const shrubGeo = () => shrubCache || (shrubCache = lowGeo(false));
const tuftGeo = () => tuftCache || (tuftCache = lowGeo(true));

// ---------------------------------------------------------------------------
// The site
// ---------------------------------------------------------------------------
export function buildSite({ lowDetail = false, surfaces: SF } = {}) {
  const R = rng(7);
  const uTime = uniform(0);
  const M = materials(uTime, SF);
  const scene = new THREE.Scene();
  const root = new THREE.Group();
  scene.add(root);
  const towerGroups = {};

  for (const t of TOWERS) { const tg = buildTower(t, M, R); towerGroups[t.id] = tg; root.add(tg); }

  // ---- flat landscape layers ------------------------------------------------
  const B = {};
  for (const k of ['paving', 'setts', 'lawn', 'soil', 'brick', 'sand', 'timber', 'asphalt', 'line', 'stone', 'metal', 'gravel', 'hedge', 'water', 'ground', 'block', 'yard']) B[k] = new MeshBuilder();
  // The plan below is written in the first, closer coordinates; X and Z carry it onto the real one (spreadX and
  // spreadZ in data.js). Ground (G, PS, RR) is drawn out with the plan; an object (obj) keeps its size and only moves.
  const X = spreadX, Z = spreadZ, P = ([x, z]) => [X(x), Z(z)], PS = (pts) => pts.map(P);
  const RR = ([x0, z0, x1, z1]) => [X(x0), Z(z0), X(x1), Z(z1)];
  const G = (b, x0, y0, z0, x1, y1, z1, skip = '-y') => b.box(X(x0), y0, Z(z0), X(x1), y1, Z(z1), null, skip);
  const obj = (x, z, fn) => {
    const from = Object.fromEntries(Object.entries(B).map(([k, b]) => [k, b.p.length]));
    fn();
    const dx = X(x) - x, dz = Z(z) - z;
    for (const [k, b] of Object.entries(B)) for (let i = from[k]; i < b.p.length; i += 3) { b.p[i] += dx; b.p[i + 2] += dz; }
  };

  // surrounding ground and streets
  B.ground.box(-1500, -0.6, -1500, 1500, -0.14, 1500, null, '-y');
  const PLOT = RR([-45, -83, 45, 57.5]);
  B.paving.box(PLOT[0], -0.3, PLOT[1], PLOT[2], 0, PLOT[3], null, '-y');
  // pavements round the plot
  G(B.paving, -58, -0.3, 57.5, 58, 0.02, 66);
  G(B.paving, -58, -0.3, -91, 58, 0.02, -83);
  G(B.paving, -58, -0.3, -83, -45, 0.02, 57.5);
  G(B.paving, 45, -0.3, -83, 58, 0.02, 57.5);
  // roads: the four streets round the plot, then a regular grid further out
  // the same grid carries on to where the haze swallows it
  const RINGS = lowDetail ? 5 : 9;
  // (colsX0 and rows0, the town's blocks, stay in the first coordinates: the blocks are placed further down)
  const colsX0 = [0], rows0 = [], roadX = [X(64)], roadZS = [72], roadZN = [Z(-97)];
  for (let i = 1; i < RINGS; i++) { colsX0.push(22 + i * 98); roadX.push(X(71 + i * 98)); }
  for (let i = 0; i < RINGS - 1; i++) { rows0.push(123 + i * 86, -144 - i * 86); roadZS.push(166 + i * 86); roadZN.push(Z(-187 - i * 86)); }
  const EXT = roadX[RINGS - 1] + 7, LINES = 300;
  for (const x of roadX) for (const sgn of [-1, 1]) B.asphalt.box(sgn * x - 6, -0.3, -EXT, sgn * x + 6, -0.11, EXT, null, '-y');
  for (const z of [...roadZS, ...roadZN]) B.asphalt.box(-EXT, -0.3, z - 6, EXT, -0.108, z + 6, null, '-y');
  for (const z of [...roadZS, ...roadZN]) if (Math.abs(z) < LINES) for (let x = -LINES; x < LINES; x += 9) B.line.box(x, -0.105, z - 0.1, x + 4, -0.1, z + 0.1, null, '-y');
  for (const x0 of roadX) if (x0 < LINES) for (const sgn of [-1, 1]) for (let z = -LINES; z < LINES; z += 9) B.line.box(sgn * x0 - 0.1, -0.105, z, sgn * x0 + 0.1, -0.1, z + 4, null, '-y');
  // far pavements
  B.paving.box(-LINES, -0.3, 78, LINES, 0.0, 82, null, '-y');

  // garden ground
  const GARDEN = RR([-22.5, -60.5, 22.5, 54]);
  B.soil.box(GARDEN[0], 0, GARDEN[1], GARDEN[2], 0.04, GARDEN[3], null, '-y');
  // planting strips outside the towers
  G(B.soil, -45, 0, -83, -41.5, 0.04, 54);
  G(B.soil, 41.5, 0, -83, 45, 0.04, 54);
  G(B.soil, -45, 0, -83, 45, 0.04, -79.5);

  // water
  const canal = PS([[-6.0, 24], [-1.2, 24], [-1.2, 6], [1.6, -14], [-6.0, -14]]);
  const pool = PS([[-6.0, 31.5], [-1.2, 31.5], [-1.2, 27.2], [-6.0, 27.2]]);
  const pond = []; for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832; pond.push(P([-1.5 + Math.cos(a) * 2.3, -27.5 + Math.sin(a) * 4.2])); }
  const waters = [canal, pool, pond];
  // The water lies well below the coping, so the inside of the basin shows above it. And it has depth: the shader
  // needs to know how far each point is from the basin's edge, to find where the line of sight meets a wall under
  // the surface. That distance is drawn once into a small texture.
  const WATER_Y = 0.07;
  {
    const X0 = X(-7.6), X1 = X(3.2), Z0 = Z(-33), Z1 = Z(33), CELL = lowDetail ? 0.1 : 0.06, nx = Math.ceil((X1 - X0) / CELL), nz = Math.ceil((Z1 - Z0) / CELL), RANGE = 1.6;
    const data = new Uint8Array(nx * nz), segs = [];
    for (const w of waters) for (let i = 0; i < w.length; i++) segs.push([w[i], w[(i + 1) % w.length]]);
    const boxes = waters.map((w) => [Math.min(...w.map((q) => q[0])) - RANGE, Math.max(...w.map((q) => q[0])) + RANGE, Math.min(...w.map((q) => q[1])) - RANGE, Math.max(...w.map((q) => q[1])) + RANGE]);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = X0 + (i + 0.5) * CELL, z = Z0 + (j + 0.5) * CELL;
      let d = RANGE;
      if (boxes.some((b) => x > b[0] && x < b[1] && z > b[2] && z < b[3])) {
        for (const [a, b] of segs) {
          const dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1), 0, 1);
          d = Math.min(d, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t));
        }
        if (!waters.some((w) => inPoly(w, x, z))) d = -d;
      } else d = -RANGE;
      data[j * nx + i] = Math.round((d / RANGE * 0.5 + 0.5) * 255);
    }
    const tex = new THREE.DataTexture(data, nx, nz, THREE.RedFormat, THREE.UnsignedByteType);
    tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.unpackAlignment = 1; tex.needsUpdate = true;
    const wu = M.water.userData.uniforms;
    wu.tEdge.value = tex; wu.uEdgeBox.value.set(X0, Z0, 1 / (X1 - X0), 1 / (Z1 - Z0));
  }
  for (const w of waters) {
    B.water.poly(w, WATER_Y);
    for (let i = 0; i < w.length; i++) {
      const a = w[i], b = w[(i + 1) % w.length];
      const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
      B.paving.rbox((a[0] + b[0]) / 2, 0.16, (a[1] + b[1]) / 2, len + 0.5, 0.32, 0.5, Math.atan2(-dz, dx));
    }
  }

  // paths
  const paths = [
    { pts: curve2(PS([[12, 54], [11.6, 47], [8.2, 39], [3.4, 31.5], [1.2, 24], [1.0, 10], [2.3, -2], [3.9, -14], [4.6, -21], [6.8, -30], [7.6, -40], [5, -50], [1.5, -56], [0, -60.5]])), w: 3.2 },
    { pts: curve2(PS([[-12, 54], [-12, 45], [-9.8, 35], [-8.7, 24], [-8.7, -13], [-7.2, -21], [-7.8, -30], [-8.4, -40], [-5.4, -50], [-1.5, -56], [0, -60.5]])), w: 2.4 },
    { pts: PS([[-19.6, 54], [-19.6, -58.5]]), w: 2.6 },
    { pts: PS([[19.6, 54], [19.6, -58.5]]), w: 2.6 },
    { pts: PS([[-19.6, -19.5], [19.6, -19.5]]), w: 2.4 },
    { pts: PS([[-19.6, 39.5], [-11, 39.5]]), w: 2.0 },
    { pts: PS([[-19.6, 3], [-8.7, 3]]), w: 2.0 },
    { pts: PS([[-19.6, -47.5], [19.6, -47.5]]), w: 2.2 },
    { pts: PS([[-19.6, -58], [19.6, -58]]), w: 2.6 },
    { pts: PS([[10, 22], [19.6, 22]]), w: 2.0 },
  ];
  for (const p of paths) B.paving.ribbon(p.pts, p.w, 0.14);

  // lawns
  const ell = (cx, cz, rx, rz, n = 28) => { const o = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832; o.push(P([cx + Math.cos(a) * rx, cz + Math.sin(a) * rz])); } return o; };
  const lawns = [
    PS([[5, 47.5], [12.6, 47.5], [12.6, 25], [4.6, 25], [3.6, 30], [7, 38]]),
    PS([[-17.9, 48], [-11.2, 48], [-11.2, 29], [-17.9, 29]]),
    ell(0.3, -39.5, 5.6, 7.2),
    PS([[-17.9, -50], [-10, -50], [-10, -56], [-17.9, -56]]),
    PS([[10, -50], [17.9, -50], [17.9, -56], [10, -56]]),
    PS([[14.6, 14], [17.9, 14], [17.9, -12], [14.6, -12]]),
    PS([[-17.9, -24], [-12, -24], [-12, -42], [-17.9, -42]]),
  ];
  for (const l of lawns) B.lawn.poly(l, 0.09);
  // The gaps between the towers of a row, and the ground either side of the closing tower: lawns either side of a
  // path through to the street (their trees and planting are added with the others below)
  const sideLawns = [];
  for (const sx of [-1, 1]) {
    const xa = sx < 0 ? -51 : 33.2, xb = sx < 0 ? -33.2 : 51;
    for (const [z0, z1] of [[1, 19], [-43, -25]]) { const zm = (z0 + z1) / 2; sideLawns.push([xa, z0 + 1.2, xb, zm - 1.4], [xa, zm + 1.4, xb, z1 - 1.2]); }
    sideLawns.push([xa, -109.4, xb, -95.2], [xa, -90.8, xb, -71]);
  }
  for (const [x0, z0, x1, z1] of sideLawns) B.lawn.box(x0, 0, z0, x1, 0.09, z1, null, '-y');
  // stepped lawn terrace beside the pergola
  obj(13.6, 31, () => { for (let i = 0; i < 4; i++) B.paving.box(12.7 + i * 0.55, 0, 25.5, 12.95 + i * 0.55, 0.16 + i * 0.02, 37, null, '-y'); });

  // patios and courts
  const bricks = [[14.9, 25.5, 18.2, 37.5], [-4.5, -24.5, 7.2, -15.2]].map(RR);
  for (const t of TOWERS) {
    const [ex, ez] = towerToWorld(t, HW + 2.6, -1.8);
    if (t.id === 'D') bricks.push([ex - 4, ez - 2.6, ex + 4, ez + 1.2]);
    else bricks.push([ex - 2.6, ez - 4, ex + 2.6, ez + 4]);
  }
  for (const [x0, z0, x1, z1] of bricks) B.brick.box(x0, 0, z0, x1, 0.11, z1, null, '-y');
  const sand = ell(9.4, 5, 5.6, 9.2);
  B.sand.poly(sand, 0.1);
  // timber deck across the canal
  G(B.timber, -8.4, 0, 24, 0.9, 0.36, 27.2);

  // forecourt setts and gatehouse
  G(B.setts, 5.8, 0, 47.5, 16.2, 0.05, 57.5);
  G(B.setts, 5.8, 0.0, 57.5, 17.5, 0.06, 66);
  G(B.setts, -16.2, 0, 50, -5.8, 0.05, 57.5);
  G(B.setts, -17.5, 0.0, 57.5, -5.8, 0.06, 66);
  B.stone.box(-4.6, 0, 48.6, 4.6, 3.3, 54.2, null, '-y');
  B.metal.box(-4.9, 3.3, 48.3, 4.9, 3.55, 54.5);
  B.gravel.box(-4.5, 3.55, 48.7, 4.5, 3.6, 54.1, null, '-y');
  B.metal.box(-4.66, 0.9, 51.6, -2.2, 2.75, 54.26);                  // glazed corner frame
  B.timber.box(-0.9, 0.05, 54.2, 0.4, 2.5, 54.28);                   // door
  for (const px of [-16.3, -5.7, 5.7, 16.3].map(X)) B.stone.box(px - 0.6, 0, 53.4, px + 0.6, 2.7, 54.6, null, '-y');
  // gates: bronze slats with timber leaves, filling the openings between the piers
  const ga = X(5.7) + 0.8, gb = X(16.3) - 0.8, gm = (ga + gb) / 2;
  for (const sx of [-1, 1]) {
    for (let x = ga; x < gb - 0.05; x += 0.22) B.metal.box(sx > 0 ? x : -x - 0.07, 0.12, 53.95, sx > 0 ? x + 0.07 : -x, 2.35, 54.05);
    B.metal.box(sx > 0 ? ga - 0.2 : -gb - 0.1, 2.3, 53.92, sx > 0 ? gb + 0.1 : -ga + 0.2, 2.42, 54.08);
  }
  B.timber.box(gm - 1.75, 0.15, 53.9, gm - 0.25, 2.3, 54.1); B.timber.box(gm + 0.15, 0.15, 53.9, gm + 1.65, 2.3, 54.1);
  B.timber.box(-gm - 1.4, 0.15, 53.9, -gm + 1.4, 2.3, 54.1);
  // boundary walls and frontage planters
  G(B.stone, -45, 0, 53.6, -16.9, 2.1, 54.2); G(B.stone, 16.9, 0, 53.6, 45, 2.1, 54.2);
  const planters = [[-44, 54.6, -18.5, 57.3], [18.5, 54.6, 44, 57.3], [-4.6, 54.6, -1.4, 56.8], [1.0, 54.6, 4.6, 56.8]].map(RR);
  for (const [x0, z0, x1, z1] of planters) {
    B.stone.box(x0, 0, z0, x1, 0.6, z1, null, '-y');
    B.soil.box(x0 + 0.25, 0.6, z0 + 0.25, x1 - 0.25, 0.64, z1 - 0.25, null, '-y');
  }

  // hedges framing the side walks
  for (const sx of [-1, 1]) {
    const h1 = X(sx * 17.6), h2 = X(sx * 21.7);
    for (let z = Z(-57); z < 52; z += 8.5) {
      const z1 = Math.min(z + 6.8, 52);
      const blocked = bricks.some(([x0, z0, x1, zz1]) => (h1 > x0 - 1 && h1 < x1 + 1) && !(z1 < z0 - 0.5 || z > zz1 + 0.5));
      if (!blocked) B.hedge.box(h1 - 0.45, 0, z, h1 + 0.45, 1.15, z1, null, '-y');
      B.hedge.box(h2 - 0.4, 0, z, h2 + 0.4, 0.9, z1, null, '-y');
    }
  }

  // pergola over the brick terrace
  const pergola = (x0, z0, x1, z1) => {
    for (const px of [x0, x1]) for (let pz = z0; pz <= z1 + 0.01; pz += (z1 - z0) / 3) B.timber.box(px - 0.09, 0.1, pz - 0.09, px + 0.09, 2.7, pz + 0.09);
    B.timber.box(x0 - 0.2, 2.7, z0 - 0.1, x0 + 0.1, 2.9, z1 + 0.1); B.timber.box(x1 - 0.1, 2.7, z0 - 0.1, x1 + 0.2, 2.9, z1 + 0.1);
    for (let pz = z0; pz <= z1; pz += 0.34) B.timber.box(x0 - 0.35, 2.9, pz, x1 + 0.35, 3.04, pz + 0.07);
  };
  pergola(X(15.3), Z(27), X(17.8), Z(36.5));
  pergola(X(-3.6), Z(-23.6), X(0.6), Z(-21.4));

  // play structures on the sand
  const play = (x, z) => {
    for (const [dx, dz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) B.timber.box(x + dx - 0.07, 0.1, z + dz - 0.07, x + dx + 0.07, 3.0, z + dz + 0.07);
    B.timber.box(x - 0.9, 1.35, z - 0.9, x + 0.9, 1.45, z + 0.9);
    B.timber.box(x - 1.05, 2.95, z - 1.05, x + 1.05, 3.08, z + 1.05);
    B.timber.box(x - 0.9, 1.45, z - 0.9, x + 0.9, 2.1, z - 0.84);
    B.timber.rbox(x + 2.0, 0.75, z, 2.6, 0.08, 0.7, 0.0);
  };
  play(X(8.6), Z(9.4));
  // swing frame
  obj(10.7, 1.0, () => {
    for (const sz of [-1.6, 1.6]) { B.timber.rbox(10.4, 1.25, 1.0 + sz, 0.1, 2.6, 0.1); B.timber.rbox(11.0, 1.25, 1.0 + sz, 0.1, 2.6, 0.1); }
    B.timber.box(10.6, 2.5, -0.8, 10.8, 2.62, 2.8);
  });
  B.timber.rbox(X(7.4), 0.25, Z(-0.5), 3.2, 0.22, 0.22, 0.5); B.timber.rbox(X(11.6), 0.25, Z(11.5), 2.6, 0.22, 0.22, -0.7);

  // benches
  const benches = [[-2.5, -17.2, 0], [3.5, -17.2, 0], [5.9, -21, 1.57], [16.5, 30, 1.57], [16.5, 34, 1.57], [-10.4, 8, 1.57], [-10.4, -6, 1.57], [3.4, 2, 1.57], [-13, 39.5, 0], [0.3, -48.8, 0]];
  // a park bench: slatted seat and back on two metal end frames with armrests
  for (const [bx, bz, rot] of benches) {
    const x = X(bx), z = Z(bz), cs = Math.cos(rot), sn = Math.sin(rot);
    const part = (b, lx, ly, lz, sx, sy, sz) => b.rbox(x + cs * lx + sn * lz, ly, z - sn * lx + cs * lz, sx, sy, sz, rot);
    for (let i = 0; i < 5; i++) part(B.timber, 0, 0.46, -0.19 + i * 0.1, 1.9, 0.035, 0.085);
    for (let i = 0; i < 3; i++) part(B.timber, 0, 0.62 + i * 0.125, -0.27 - i * 0.022, 1.9, 0.095, 0.03);
    for (const e of [-0.82, 0, 0.82]) {
      part(B.metal, e, 0.22, 0.2, 0.05, 0.44, 0.05); part(B.metal, e, 0.45, -0.3, 0.05, 0.9, 0.05); part(B.metal, e, 0.42, -0.04, 0.05, 0.04, 0.5);
      if (e) part(B.metal, e, 0.66, -0.03, 0.06, 0.04, 0.54);
    }
  }
  // swing seats on their chains
  obj(10.7, 1.0, () => { for (const zc of [0.3, 1.7]) { B.timber.box(10.52, 0.5, zc - 0.24, 10.88, 0.55, zc + 0.24); for (const dz of [-0.21, 0.21]) B.metal.box(10.69, 0.55, zc + dz - 0.012, 10.714, 2.5, zc + dz + 0.012); } });
  // the gatehouse: a canopy over its door, and mullions across the glazed corner
  B.metal.box(-1.7, 2.62, 54.2, 1.2, 2.74, 55.4); B.metal.box(-1.62, 2.5, 55.28, -1.54, 2.62, 55.36); B.metal.box(1.04, 2.5, 55.28, 1.12, 2.62, 55.36);
  for (const mx of [-3.95, -3.4, -2.85]) B.metal.box(mx - 0.03, 0.9, 54.25, mx + 0.03, 2.75, 54.34);
  B.metal.box(-4.6, 1.78, 54.25, -2.2, 1.84, 54.33);

  // ---- placement tests ------------------------------------------------------
  const inRect = (x, z, [x0, z0, x1, z1], m = 0) => x > x0 - m && x < x1 + m && z > z0 - m && z < z1 + m;
  const free = (x, z, m = 0.5) => {
    if (!inRect(x, z, GARDEN, -0.6)) return false;
    for (const p of paths) if (distToPolyline(p.pts, x, z) < p.w / 2 + m) return false;
    for (const w of waters) if (inPoly(w, x, z)) return false;
    for (const l of lawns) if (inPoly(l, x, z)) return false;
    for (const b of bricks) if (inRect(x, z, b, m)) return false;
    if (inPoly(sand, x, z)) return false;
    if (inRect(x, z, RR([-8.4, 24, 0.9, 27.2]), m)) return false;
    if (inRect(x, z, RR([-16.5, 47, 16.5, 54]), 0)) return false;
    if (inRect(x, z, RR([12.5, 25, 15, 37.2]), 0)) return false;
    if (Math.abs(Math.abs(x) - X(17.6)) < 0.9 || Math.abs(Math.abs(x) - X(21.7)) < 0.8) return false;
    return true;
  };

  // ---- trees ----------------------------------------------------------------
  const trees = [];
  const addTree = (x, z, h, kind, base = 0) => { trees.push({ x, z, h, kind, base }); };
  // conifer row along the west side of the canal, and specimen trees
  for (let z = Z(-12); z <= 22; z += 6.8) addTree(X(-10.9) + R() * 0.5, z + R(), 6.5 + R() * 2.2, R() > 0.5 ? 0 : 1);
  const specimens = [
    [-4, 40, 9], [0.5, 37, 7.5], [-6.5, 44, 8], [3, 43.5, 6.5], [-2, 33.5, 7], [9, 44, 7], [7.5, 31, 6.5], [-14.5, 33, 8], [-14.8, 44, 7], [-15.5, 22, 8],
    [-14.5, 12, 7], [-15, -4, 8.5], [-14.5, -13, 7], [3.6, 19, 6], [4.5, -8, 7], [14, 18.5, 7.5], [15.8, 9, 6], [16, -3, 7], [12, -10, 6.5], [-2.6, -12, 0],
    [9.5, -17.5, 7], [-9, -17.5, 7.5], [12.5, -27, 8], [14, -37, 7], [12, -44, 7.5], [-13.5, -30, 7.5], [-12, -45.5, 7], [6.5, -53.5, 7], [-6.5, -53.5, 7.5], [-15, -52.5, 6.5],
    [15, -52.5, 6.5], [1.5, -19.8, 6], [-9.5, 51, 6], [3.5, 28, 6.5], [-3.5, 28.5, 0], [15.5, 44, 7], [14.5, 50.5, 6.5], [-14.8, 51, 6],
  ];
  for (const [x, z, h] of specimens) if (h) addTree(X(x), Z(z), h * 0.86, R() > 0.5 ? 0 : 1);
  // extra scattered trees in the beds
  for (let i = 0, n = 0; i < 2400 && n < 84; i++) {
    const x = X(-17) + R() * (X(17) - X(-17)), z = Z(-58) + R() * (48 - Z(-58));
    if (!free(x, z, 1.4)) continue;
    if (trees.some((t) => Math.hypot(t.x - x, t.z - z) < 3.7)) continue;
    addTree(x, z, 4.6 + R() * 3, R() > 0.5 ? 0 : 1); n++;
  }
  for (const [x0, z0, x1, z1] of sideLawns) {
    const n = Math.max(1, Math.round((x1 - x0) * (z1 - z0) / 110));
    for (let i = 0; i < n; i++) addTree(x0 + 2.2 + (i + 0.2 + R() * 0.6) / n * (x1 - x0 - 4.4), z0 + 1.6 + R() * (z1 - z0 - 3.2), 5.5 + R() * 3, R() > 0.5 ? 0 : 1);
  }
  // street and frontage trees
  for (const x of [-41, -35, -29, -23, 23, 29, 35, 41].map(X)) addTree(x, 56, 6 + R() * 1.5, 0, 0.6);
  addTree(X(-3), 55.7, 5, 1, 0.6); addTree(X(2.8), 55.7, 5.2, 0, 0.6);
  for (let x = -60; x <= 60; x += 12.5) if (Math.abs(x) > 8) addTree(x + R() * 2, 80.2, 7 + R() * 2, 1);
  for (let z = Z(-76); z < 50; z += 11) { addTree(X(-43.3), z + R() * 3, 6 + R() * 2.5, 0); addTree(X(43.3), z + R() * 3, 6 + R() * 2.5, 1); }
  for (let x = -50; x <= 50; x += 10) addTree(x + R() * 3, Z(-81.2), 6 + R() * 2, R() > 0.5 ? 0 : 1);

  // grass verges along the kerbs round the plot, each with its own row of trees, and the same across the street
  const verges = [[52.6, -80, 57.0, 55], [-57.0, -80, -52.6, 55], [-56, -90.3, 56, -86.9], [19, 64.3, 56, 65.7], [-56, 64.3, -19, 65.7], [-56, 79.7, 56, 81.8]].map(RR);
  for (const [x0, z0, x1, z1] of verges) B.lawn.box(x0, 0, z0, x1, 0.075, z1, null, '-y');
  for (let z = Z(-74); z < 52; z += 10.5) { addTree(X(54.8) + (R() - 0.5), z + R() * 2, 7 + R() * 3, R() > 0.5 ? 0 : 1); addTree(X(-54.8) + (R() - 0.5), z + R() * 2, 7 + R() * 3, R() > 0.5 ? 0 : 1); }
  for (let x = -60; x <= 60; x += 11) addTree(x + R() * 2, Z(-88.6), 7 + R() * 3, R() > 0.5 ? 0 : 1);
  for (let x = 34; x <= 64; x += 10) { addTree(x + R(), 65, 6 + R() * 2, 0); addTree(-x - R(), 65, 6 + R() * 2, 1); }

  // ---- neighbourhood ---------------------------------------------------------
  const ctxBox = new Instances(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), M.ctx, lowDetail ? 1600 : 6800);
  const roofGeo = new THREE.BufferGeometry();
  {
    // unit gabled roof: ridge along X
    const p = [-0.5, 0, 0.5, 0.5, 0, 0.5, 0.5, 1, 0, -0.5, 1, 0, 0.5, 0, -0.5, -0.5, 0, -0.5, -0.5, 1, 0, 0.5, 1, 0,
      -0.5, 0, -0.5, -0.5, 0, 0.5, -0.5, 1, 0, 0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 1, 0];
    roofGeo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    roofGeo.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 11, 12, 13]);
    roofGeo.computeVertexNormals();
  }
  const ctxRoof = new Instances(roofGeo, M.ctxRoof, lowDetail ? 1000 : 5200);
  // the small things that make a town: chimneys, parapets and roof plant, garden fences and sheds, street lamps
  // the lenses of the street lamps and bollards are the one cream colour that lights up when dusk comes
  M.ctxBit.emissiveNode = property('vec3', 'bitGlow');
  fx(M.ctxBit).color.push(() => { M.ctxBit.emissiveNode.assign(vec3(1.0, 0.8, 0.5).mul(step(0.97, diffuseColor.r).mul(step(diffuseColor.b, 0.7)).mul(ENVU.uDusk).mul(7.0))); });
  const bits = new Instances(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), M.ctxBit, lowDetail ? 2500 : 60000);
  // round, tapering columns: street lamps and the garden's bollard lights
  const poles = new Instances(new THREE.CylinderGeometry(0.055, 0.1, 1, 12).translate(0, 0.5, 0), M.ctxBit, lowDetail ? 64 : 2400);
  // the light each lamp throws on the ground: a soft disc laid on it, faded in as dusk comes (viewer.js sets it)
  const poolMat = new THREE.MeshBasicNodeMaterial({ map: T.glow(), color: new THREE.Color().setRGB(0.3, 0.215, 0.12), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const pools = new Instances(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), poolMat, lowDetail ? 400 : 2800, { shadow: false, receive: false });
  const flatRoof = (ox, oz, w, h, d, n = 3) => {
    const pc = 0xb3b0aa;
    bits.add(ox, h, oz - d / 2 + 0.15, w, 0.55, 0.3, 0, pc); bits.add(ox, h, oz + d / 2 - 0.15, w, 0.55, 0.3, 0, pc);
    bits.add(ox - w / 2 + 0.15, h, oz, 0.3, 0.55, d, 0, pc); bits.add(ox + w / 2 - 0.15, h, oz, 0.3, 0.55, d, 0, pc);
    for (let i = 0; i < n; i++) bits.add(ox + (R() - 0.5) * (w - 5), h, oz + (R() - 0.5) * (d - 5), 1.4 + R() * 2.2, 0.8 + R() * 1.0, 1.2 + R() * 2, 0, R() > 0.5 ? 0x8f9294 : 0x73777b);
  };
  const bricksC = [0x775c50, 0x7f675b, 0x6c554b, 0x8a7868, 0x735f58, 0x82776c];
  const paleC = [0xc4c0b6, 0xb9b5ab, 0xb2aea6, 0xa5a39e, 0xc9c6bf, 0xa99c8c, 0x9a9792];
  const roofC = [0x414348, 0x37393e, 0x4b423e, 0x46484d, 0x51463f];
  const pick = (a) => a[Math.floor(R() * a.length)], pc = new THREE.Color();
  const glassTC = [0x8fa3b0, 0x7e93a3, 0x9aa9b4, 0x86a0a8];
  // what turns a plain block into a building: a band under the roof, piers at the corners, fins between the bays (on
  // the grid the wall shader paints its windows on) and stacks of balconies down the two long sides
  const dress = (x, z, w, d, h, glazed, trim, pale, finer) => {
    bits.add(x, h - 0.9, z, w + 0.7, 0.9, d + 0.7, 0, pale);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) bits.add(x + sx * w / 2, 0, z + sz * d / 2, 1.3, h + 0.4, 1.3, 0, glazed ? trim : pale);
    const step = glazed ? 1 : 2;
    for (let k = Math.ceil((x - w / 2 + 1) / 3.4); k * 3.4 < x + w / 2 - 1; k++) if (k % step === 0) for (const sz of [-1, 1]) bits.add(k * 3.4, 0, z + sz * (d / 2 + 0.12), glazed ? 0.22 : 0.5, h, 0.36, 0, trim);
    for (let k = Math.ceil((z - d / 2 + 1) / 3.4); k * 3.4 < z + d / 2 - 1; k++) if (k % step === 0) for (const sx of [-1, 1]) bits.add(x + sx * (w / 2 + 0.12), 0, k * 3.4, 0.36, h, glazed ? 0.22 : 0.5, 0, trim);
    if (glazed || !finer) return;
    const nF = Math.floor((h - 4) / 3.1), ph3 = Math.floor(R() * 3);
    if (w >= d) {
      for (let k = Math.ceil((x - w / 2 + 2.2) / 3.4); (k + 1) * 3.4 < x + w / 2 - 2.2; k++) if ((k + ph3) % 3 === 0) for (const sz of [-1, 1]) for (let f = 1; f <= nF; f++) {
        bits.add((k + 0.5) * 3.4, f * 3.1 + 0.55, z + sz * (d / 2 + 0.7), 3.0, 0.16, 1.4, 0, 0xa9a8a4); bits.add((k + 0.5) * 3.4, f * 3.1 + 0.7, z + sz * (d / 2 + 1.37), 3.0, 1.0, 0.06, 0, 0xc3ccd0);
      }
    } else {
      for (let k = Math.ceil((z - d / 2 + 2.2) / 3.4); (k + 1) * 3.4 < z + d / 2 - 2.2; k++) if ((k + ph3) % 3 === 0) for (const sx of [-1, 1]) for (let f = 1; f <= nF; f++) {
        bits.add(x + sx * (w / 2 + 0.7), f * 3.1 + 0.55, (k + 0.5) * 3.4, 1.4, 0.16, 3.0, 0, 0xa9a8a4); bits.add(x + sx * (w / 2 + 1.37), f * 3.1 + 0.7, (k + 0.5) * 3.4, 0.06, 1.0, 3.0, 0, 0xc3ccd0);
      }
    }
  };
  // A high-rise neighbour. Not one box: a base, a shaft with piers at the corners and fins between the bays (they fall
  // between the windows the wall shader paints), stacks of balconies, a band under the roof, a set-back top storey,
  // a lift house, plant and a parapet, and on the glazed ones a mast.
  const highrise = (x, z, w, d, h, far) => {
    const style = R(), glazed = style < 0.3, wall = glazed ? pick(glassTC) : style < 0.82 ? pick(paleC) : pick(bricksC);
    const fine = far < 620 && !lowDetail, finer = far < 470 && !lowDetail;
    const trim = pc.set(wall).multiplyScalar(glazed ? 0.55 : 0.8).getHex(), pale = glazed ? 0xb8bdbf : 0xcfcabf;
    if (R() < 0.7) {
      const ph = 4.4 + R() * 2.6, pw = w + 5, pd = d + 5;
      ctxBox.add(x, 0, z, pw, ph, pd, 0, glazed ? 0x9b9d9c : pick(paleC));
      if (fine) { flatRoof(x, z, pw, ph, pd, 0); bits.add(x, ph - 0.7, z, pw + 0.5, 0.5, pd + 0.5, 0, 0x4b4d50); }
    }
    ctxBox.add(x, 0, z, w, h, d, 0, wall);
    let top = h, tw = w, td = d;
    if (R() < 0.6) { const sh = 3.4 + Math.floor(R() * 3) * 3.1; tw = w - 4.5; td = d - 4.5; ctxBox.add(x, h, z, tw, sh, td, 0, R() < 0.5 ? wall : pick(paleC)); if (fine) flatRoof(x, z, w, h, d, 0); top = h + sh; }
    ctxBox.add(x + (R() - 0.5) * (tw - 8), top, z + (R() - 0.5) * (td - 9), 5 + R() * 2, 2.8, 6 + R() * 2, 0, 0x8c8a86);
    if (!fine) return;
    flatRoof(x, z, tw, top, td, 5);
    if (glazed || R() < 0.3) { const mh = 7 + R() * 12; bits.add(x + tw * 0.3, top, z - td * 0.3, 0.28, mh, 0.28, 0, 0x55585c); bits.add(x + tw * 0.3, top + mh * 0.7, z - td * 0.3, 1.6, 0.1, 0.1, 0, 0x55585c); }
    dress(x, z, w, d, h, glazed, trim, pale, finer);
  };
  // blocks that are always tower clusters, so the skyline behind the estate has height wherever it is seen from
  const TOWER_CELLS = [[-120, -230], [-218, -144], [218, -144], [-218, 123], [120, 295], [0, -316], [316, 24], [-316, -54], [218, 209]];
  // The street front of one terraced house: a bay window with its own little roof, a painted door under a porch on a
  // step, a low wall round the front garden, and on some a dormer in the roof. al runs along the street, out away from the house.
  const doorC = [0x2c3a4a, 0x5a2b27, 0x23402c, 0x1e1f22, 0x3d4a57, 0x6a5a2c, 0xe4e1d8];
  const houseFront = (alongX, hc, face, ridge, sgn, hw, h2, rh, dd, wallC) => {
    const P = (al, y, o, sal, sy, so, col) => (alongX ? bits.add(al, y, o, sal, sy, so, 0, col) : bits.add(o, y, al, so, sy, sal, 0, col));
    const flip = R() < 0.5 ? 1 : -1, bx = hc - flip * hw * 0.2, dx = hc + flip * hw * 0.29, storeys = h2 > 8.3 ? 2 : 1;
    P(bx, 0.25, face + sgn * 0.42, hw * 0.44, 2.75 * storeys + 0.2, 0.84, 0xdcd7cb);
    for (let f = 0; f < storeys; f++) { P(bx, 0.95 + f * 2.9, face + sgn * 0.85, hw * 0.36, 1.55, 0.05, 0x1d242a); P(bx, 0.95 + f * 2.9, face + sgn * 0.87, 0.07, 1.55, 0.03, 0xdcd7cb); P(bx, 1.75 + f * 2.9, face + sgn * 0.87, hw * 0.36, 0.06, 0.03, 0xdcd7cb); }
    P(bx, 2.75 * storeys + 0.45, face + sgn * 0.47, hw * 0.48, 0.14, 1.02, 0x3c3e42);
    P(dx, 0, face + sgn * 0.45, 1.3, 0.16, 0.9, 0xa9a195); P(dx, 0.16, face + sgn * 0.03, 0.95, 2.05, 0.09, pick(doorC)); P(dx, 2.21, face + sgn * 0.03, 0.95, 0.4, 0.07, 0x1d242a);
    P(dx, 2.68, face + sgn * 0.38, 1.5, 0.09, 0.78, 0xe6e2d8); P(dx - 0.68, 0.16, face + sgn * 0.7, 0.07, 2.52, 0.07, 0xe6e2d8); P(dx + 0.68, 0.16, face + sgn * 0.7, 0.07, 2.52, 0.07, 0xe6e2d8);
    P(hc, 0, face + sgn * 1.28, hw - 0.25, 0.55, 0.13, wallC); P(hc - hw / 2 + 0.12, 0, face + sgn * 0.66, 0.13, 0.55, 1.3, wallC);
    if (R() < 0.38) {
      const o = ridge + sgn * dd * 0.24, y = h2 + rh * 0.28;
      P(hc, y, o, 1.7, 1.25, 1.9, 0xd6d1c5); P(hc, y + 0.3, o + sgn * 0.96, 1.2, 0.75, 0.04, 0x1d242a); P(hc, y + 1.25, o, 1.95, 0.1, 2.1, 0x3c3e42);
    }
  };
  const blockW = 86, blockD = 74;
  const cells = [];
  // [centre x, centre z, depth, and the centre in the first coordinates (which TOWER_CELLS names)]
  for (const cx0 of colsX0) for (const sgn of cx0 ? [-1, 1] : [1]) {
    const ox = sgn * cx0;
    for (const oz of rows0) cells.push([X(ox), Z(oz), blockD, ox, oz]);
    if (cx0) for (const oz of [24, -54]) { const z0 = Z(oz - 35), z1 = Z(oz + 35); cells.push([X(ox), (z0 + z1) / 2, z1 - z0, ox, oz]); }
  }
  for (const [cx, cz, bd, ox, oz] of cells) {
    const far = Math.hypot(cx, cz), thin = far > 430 ? 0.4 : 1;
    // every block sits on its pavement, with green in the middle
    B.block.box(cx - blockW / 2, -0.3, cz - bd / 2, cx + blockW / 2, 0.0, cz + bd / 2, null, '-y');
    const type = R();
    const trees = (n, w, d, h0, h1) => { for (let i = 0; i < Math.ceil(n * thin * (lowDetail ? 0.4 : 1)); i++) addTree(cx + (R() - 0.5) * w, cz + (R() - 0.5) * d, h0 + R() * h1, R() > 0.5 ? 0 : 1); };
    // street trees along the kerb, all the way round
    if (far < 520 && !lowDetail) {
      for (let x = cx - blockW / 2 + 6; x < cx + blockW / 2 - 4; x += 13 + R() * 5) for (const sgn of [-1, 1]) if (R() > 0.1) addTree(x, cz + sgn * (bd / 2 - 0.9), 6.5 + R() * 3.5, R() > 0.5 ? 0 : 1);
      for (let z = cz - bd / 2 + 8; z < cz + bd / 2 - 6; z += 14 + R() * 5) for (const sgn of [-1, 1]) if (R() > 0.14) addTree(cx + sgn * (blockW / 2 - 0.9), z, 6.5 + R() * 3.5, R() > 0.5 ? 0 : 1);
    }
    if (TOWER_CELLS.some(([a, b]) => a === ox && b === oz) || (type > 0.86 && far > 250 && far < 780)) {
      // a cluster of high-rises round a planted court
      B.yard.box(cx - blockW / 2 + 3, 0, cz - bd / 2 + 3, cx + blockW / 2 - 3, 0.03, cz + bd / 2 - 3, null, '-y');
      const n = 2 + Math.floor(R() * 2);
      for (let i = 0; i < n; i++) {
        const w = Math.min(18 + R() * 7, blockW / n - 8), d = 18 + R() * 10, h = Math.min(far < 330 ? 80 : 130, 46 + R() * R() * 84);
        highrise(cx + (i - (n - 1) / 2) * (blockW / n) * 0.9, cz + (R() - 0.5) * (bd - d - 16), w, d, Math.round(h / 3.1) * 3.1 + 0.4, far);
      }
      trees(24, blockW * 0.92, bd * 0.92, 7, 6);
    } else if (type < 0.15 && far < 700) {
      // mid-rise apartment slabs in a planted court
      B.yard.box(cx - blockW / 2 + 4, 0, cz - bd / 2 + 4, cx + blockW / 2 - 4, 0.03, cz + bd / 2 - 4, null, '-y');
      const n = 2 + Math.floor(R() * 2);
      for (let i = 0; i < n; i++) {
        const w = 15 + R() * 8, d = 30 + R() * 22, h = 13 + R() * 16;
        const ox = cx + (i - (n - 1) / 2) * (blockW / n) * 0.86, oz = cz + (R() - 0.5) * 12, dd = Math.min(d, bd - 10);
        const mc = R() > 0.45 ? pick(paleC) : pick(bricksC);
        ctxBox.add(ox, 0, oz, w, h, dd, 0, mc);
        // lift overrun and a parapet line, so the roofs are not bare lids
        ctxBox.add(ox + (R() - 0.5) * 4, h, oz + (R() - 0.5) * 8, 5 + R() * 3, 2.2, 6 + R() * 4, 0, 0x8c8a86);
        if (far < 520 && !lowDetail) { flatRoof(ox, oz, w, h, dd, 4); dress(ox, oz, w, dd, h, false, pc.set(mc).multiplyScalar(0.8).getHex(), 0xcfcabf, far < 420); }
      }
      trees(36, blockW * 0.92, bd * 0.92, 7, 6);
    } else if (type < 0.27) {
      // park or school with trees, and on most of them a football pitch
      B.yard.box(cx - blockW / 2 + 2, 0, cz - bd / 2 + 2, cx + blockW / 2 - 2, 0.03, cz + bd / 2 - 2, null, '-y');
      const pitch = far < 560 && R() > 0.3, px = cx + 15, pw = 44, pd = Math.min(28, bd - 22);
      if (pitch) {
        B.lawn.box(px - pw / 2 - 2, 0.03, cz - pd / 2 - 2, px + pw / 2 + 2, 0.06, cz + pd / 2 + 2, null, '-y');
        const ln = (x0, z0, x1, z1) => B.line.box(Math.min(x0, x1) - 0.07, 0.06, Math.min(z0, z1) - 0.07, Math.max(x0, x1) + 0.07, 0.075, Math.max(z0, z1) + 0.07, null, '-y');
        ln(px - pw / 2, cz - pd / 2, px + pw / 2, cz - pd / 2); ln(px - pw / 2, cz + pd / 2, px + pw / 2, cz + pd / 2); ln(px - pw / 2, cz - pd / 2, px - pw / 2, cz + pd / 2); ln(px + pw / 2, cz - pd / 2, px + pw / 2, cz + pd / 2); ln(px, cz - pd / 2, px, cz + pd / 2);
        for (const sg of [-1, 1]) { const gx = px + sg * pw / 2; ln(gx, cz - 8, gx - sg * 7, cz - 8); ln(gx, cz + 8, gx - sg * 7, cz + 8); ln(gx - sg * 7, cz - 8, gx - sg * 7, cz + 8); for (const pz of [-3.2, 3.2]) { bits.add(gx, 0, cz + pz, 0.1, 2.3, 0.1, 0, 0xf1efe9); bits.add(gx + sg * 0.7, 0, cz + pz, 1.4, 0.06, 0.06, 0, 0xf1efe9); bits.add(gx + sg * 1.4, 0, cz + pz, 0.06, 1.1, 0.06, 0, 0xf1efe9); } bits.add(gx, 2.25, cz, 0.1, 0.1, 6.5, 0, 0xf1efe9); bits.add(gx + sg * 1.4, 1.05, cz, 0.06, 0.06, 6.5, 0, 0xf1efe9); }
        for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832; B.line.rbox(px + Math.cos(a) * 4.5, 0.068, cz + Math.sin(a) * 4.5, 1.5, 0.015, 0.14, -a + Math.PI / 2); }
      }
      for (let i = 0; i < Math.ceil(52 * thin * (lowDetail ? 0.4 : 1)); i++) {
        const tx = cx + (R() - 0.5) * blockW * 0.9, tz = cz + (R() - 0.5) * bd * 0.9;
        if (pitch && Math.abs(tx - px) < pw / 2 + 4 && Math.abs(tz - cz) < pd / 2 + 4) continue;
        addTree(tx, tz, 8 + R() * 8, R() > 0.5 ? 0 : 1);
      }
      { const sw = 20 + R() * 8, sd = 16 + R() * 8, sh = 7 + R() * 4, sx = cx - blockW / 2 + 8 + sw / 2, sz = cz + (R() - 0.5) * 12;
        ctxBox.add(sx, 0, sz, sw, sh, sd, 0, pick(paleC)); if (far < 520 && !lowDetail) { flatRoof(sx, sz, sw, sh, sd, 3); dress(sx, sz, sw, sd, sh, false, 0x8d8a84, 0xcfcabf, false); bits.add(sx, 0, sz + sd / 2 + 1.2, 6, 3.1, 2.4, 0, 0xd8d4ca); bits.add(sx, 3.1, sz + sd / 2 + 1.3, 6.6, 0.16, 2.9, 0, 0x4b4d50); } }
    } else {
      // terraces round the edge with back gardens inside
      const hh = 7 + R() * 3.5, col = pick(bricksC), rc = pick(roofC), dd = 9.5;
      B.yard.box(cx - blockW / 2 + dd + 2, 0, cz - bd / 2 + dd + 2, cx + blockW / 2 - dd - 2, 0.03, cz + bd / 2 - dd - 2, null, '-y');
      for (const sgn of [-1, 1]) {
        const z = cz + sgn * (bd / 2 - dd / 2 - 1.5);
        // a terrace is a run of houses: break it so no roof is one long slab
        const runs = far > 430 ? 1 : 2 + Math.floor(R() * 2), rw = (blockW - 8) / runs;
        for (let i = 0; i < runs; i++) {
          const x = cx - (blockW - 8) / 2 + rw * (i + 0.5), h2 = hh + (R() - 0.5) * 1.6, c2 = R() > 0.6 ? pick(bricksC) : col, rh = 3.2 + R() * 0.8;
          ctxBox.add(x, 0, z, rw - 0.6, h2, dd, 0, c2);
          ctxRoof.add(x, h2, z, rw - 0.6, rh, dd + 0.6, 0, R() > 0.7 ? pick(roofC) : rc);
          if (far < 430 && !lowDetail) {
            // a chimney on every party wall, and behind each house its own garden: fences, a shed at the end of some
            const nH = Math.max(2, Math.round((rw - 0.6) / 5.6)), hw = (rw - 0.6) / nH, gl = Math.min(12, bd / 2 - dd - 6);
            for (let k = 0; k <= nH; k++) {
              const hx = x - (rw - 0.6) / 2 + k * hw;
              if (k > 0 && k < nH) { const chz = z + (R() - 0.5) * 1.2; bits.add(hx, h2 + rh * 0.62, chz, 0.6, rh * 0.38 + 1.1, 1.05, 0, pc.set(c2).multiplyScalar(0.86)); for (const pz of [-0.27, 0.27]) bits.add(hx, h2 + rh + 1.1, chz + pz, 0.24, 0.34, 0.24, 0, 0x9c5a3c); }
              if (far < 330 && k < nH) houseFront(true, hx + hw / 2, z + sgn * dd / 2, z, sgn, hw, h2, rh, dd, pc.set(c2).multiplyScalar(0.9).getHex());
              if (far < 330 && gl > 5) {
                bits.add(hx, 0, z - sgn * (dd / 2 + gl / 2), 0.09, 1.55, gl, 0, R() > 0.3 ? 0x655646 : 0x34492c);
                if (k < nH && R() < 0.42) { const shx = hx + hw * (0.3 + R() * 0.4), shz = z - sgn * (dd / 2 + gl - 1.5); bits.add(shx, 0, shz, 1.9, 1.9, 2.4, 0, R() > 0.5 ? 0x4c4b48 : 0x6b5a45); ctxRoof.add(shx, 1.9, shz, 2.1, 0.55, 2.7, 0, 0x37393e); bits.add(shx - 0.3, 0.1, shz + sgn * 1.21, 0.7, 1.6, 0.03, 0, 0x2f2e2c); }
                if (k < nH && R() < 0.5) bits.add(hx + hw / 2, 0, z - sgn * (dd / 2 + 1.7), hw - 1.0, 0.06, 3.0, 0, 0xa9a195);
              }
            }
            if (far < 330 && gl > 5) bits.add(x, 0, z - sgn * (dd / 2 + gl), rw - 0.6, 1.55, 0.09, 0, 0x655646);
          }
        }
        const x = cx + sgn * (blockW / 2 - dd / 2 - 1.5);
        const col2 = pick(bricksC);
        ctxBox.add(x, 0, cz, dd, hh + 0.6, bd - 34, 0, col2);
        ctxRoof.add(x, hh + 0.6, cz, bd - 34, 3.4, dd + 0.6, Math.PI / 2, rc);
        if (far < 430 && !lowDetail) {
          const nS = Math.max(2, Math.round((bd - 34) / 5.6)), sw = (bd - 34) / nS;
          for (let k = 0; k < nS; k++) {
            if (k) bits.add(x + (R() - 0.5) * 1.2, hh + 0.6 + 3.4 * 0.62, cz - (bd - 34) / 2 + k * sw, 1.05, 3.4 * 0.38 + 1.1, 0.6, 0, pc.set(col2).multiplyScalar(0.86));
            if (far < 330) houseFront(false, cz - (bd - 34) / 2 + (k + 0.5) * sw, x + sgn * dd / 2, x, sgn, sw, hh + 0.6, 3.4, dd, pc.set(col2).multiplyScalar(0.9).getHex());
          }
        }
      }
      trees(46, blockW - 24, bd - 24, 6, 7);
      if (R() > 0.4) ctxBox.add(cx + (R() - 0.5) * 20, 0, cz + (R() - 0.5) * 8, 22 + R() * 16, 4 + R() * 3, 8 + R() * 5, 0, pick(bricksC));
    }
    // street trees along the block's southern edge
    if (far < 430 && (!lowDetail || far < 300)) for (let i = 0; i < 6; i++) addTree(cx - blockW / 2 + 5 + i * (blockW - 10) / 5, cz + bd / 2 + 2.2, 6 + R() * 3, R() > 0.5 ? 0 : 1);
  }
  // more of them out in the haze
  for (let i = 0; i < (lowDetail ? 16 : 40); i++) {
    const a = R() * 6.2832, rad = 420 + R() * 420;
    highrise(Math.sin(a) * rad, Math.cos(a) * rad, 18 + R() * 12, 18 + R() * 12, Math.round((34 + R() * R() * 80) / 3.1) * 3.1 + 0.4, 1e4);
  }
  // street lamps down both sides of the nearer streets, and zebra crossings where they meet
  if (!lowDetail) {
    const LR = 300, lamp = (x, z, dx, dz) => {
      // a tapering column on a wider foot, an arm that rises a little, and a flat lantern with its lens underneath
      poles.add(x, 0, z, 1, 7.5, 1, 0, 0x3a3d40); poles.add(x, 0, z, 1.8, 1.1, 1.8, 0, 0x33363a);
      pools.add(x + dx * 1.78, 0.07, z + dz * 1.78, 8.5, 1, 8.5);
      bits.add(x + dx * 0.45, 7.42, z + dz * 0.45, dx ? 0.95 : 0.09, 0.09, dz ? 0.95 : 0.09, 0, 0x3a3d40);
      bits.add(x + dx * 1.15, 7.5, z + dz * 1.15, dx ? 0.6 : 0.09, 0.08, dz ? 0.6 : 0.09, 0, 0x3a3d40);
      bits.add(x + dx * 1.75, 7.47, z + dz * 1.75, dx ? 0.78 : 0.3, 0.13, dz ? 0.78 : 0.3, 0, 0x2f3236);
      bits.add(x + dx * 1.78, 7.43, z + dz * 1.78, dx ? 0.56 : 0.22, 0.05, dz ? 0.56 : 0.22, 0, 0xfff2d0);
    };
    const crossZ = [...roadZS, ...roadZN];
    for (const x0 of roadX) if (x0 < LR) for (const sgn of [-1, 1]) for (const side of [-1, 1]) for (let z = -LR + (side > 0 ? 14 : 0); z < LR; z += 28) {
      if (crossZ.some((rz) => Math.abs(z - rz) < 9)) continue;
      lamp(sgn * x0 + side * 6.7, z, -side, 0);
    }
    for (const z0 of crossZ) if (Math.abs(z0) < LR) for (const side of [-1, 1]) for (let x = -LR + (side > 0 ? 14 : 0); x < LR; x += 28) {
      if (roadX.some((rx) => Math.abs(Math.abs(x) - rx) < 9) || (z0 === 72 && side < 0 && Math.abs(x) < 27)) continue;
      lamp(x, z0 + side * 6.7, 0, -side);
    }
    for (const x0 of roadX) if (x0 < LR) for (const sgn of [-1, 1]) for (const z0 of crossZ) if (Math.abs(z0) < LR) {
      const X = sgn * x0;
      for (const a of [-1, 1]) for (let k = -5; k <= 5; k++) {
        B.line.box(X + a * 8.6 - 1.3, -0.105, z0 + k * 1.02 - 0.27, X + a * 8.6 + 1.3, -0.098, z0 + k * 1.02 + 0.27, null, '-y');
        B.line.box(X + k * 1.02 - 0.27, -0.105, z0 + a * 8.6 - 1.3, X + k * 1.02 + 0.27, -0.098, z0 + a * 8.6 + 1.3, null, '-y');
      }
    }
  }
  // procedural windows on the neighbours, and a little weather on the walls
  // The neighbours' walls: brick coursing (or plain render on the pale ones), a window in every bay, felt on flat roofs.
  // The brickwork is laid out in world space, so it runs unbroken round every box whatever its size.
  {
    const glow = property('vec3', 'ctxGlow'), wb = property('vec2', 'ctxWinBrick'), bkn = property('vec2', 'ctxBkN'), tWp = property('vec3', 'ctxT');
    const F = fx(M.ctx);
    F.color.push(() => {
      const wn = normalWorldGeometry;
      tWp.assign(select(abs(wn.x).greaterThan(abs(wn.z)), vec3(0.0, 0.0, 1.0), vec3(1.0, 0.0, 0.0)));
      const buv = vec2(dot(wp, tWp), wp.y).div(2.7).toVar();
      const bk = texture(SF.brickwork.map, buv).toVar();
      bkn.assign(texture(SF.brickwork.nrm, buv).xy.mul(2.0).sub(1.0));
      const w = ctxWall(diffuseColor.rgb, tWp, wp, upN, bk, ENVU.uDusk, ENVU.uLate).toVar();
      diffuseColor.rgb.assign(w[0]); glow.assign(w[1]); wb.assign(w[2].xy);
    });
    M.ctx.emissiveNode = glow;
    F.variants.push(() => { roughness.assign(mix(roughness, 0.16, wb.x.mul(0.85))); });
    // the brick's relief, and none of it on the glass
    M.ctx.normalNode = normalize(normalView.add(cameraViewMatrix.transformDirection(tWp.mul(bkn.x).add(vec3(0.0, 1.0, 0.0).mul(bkn.y))).mul(wb.y.mul(wb.x.oneMinus()))));
  }
  // pitched roofs: courses of tiles running up the slope, a few of them mossy
  {
    const rtn = property('vec2', 'roofN'), tWp = property('vec3', 'roofT'), bWp = property('vec3', 'roofB');
    fx(M.ctxRoof).color.push(() => {
      const wn = normalWorldGeometry;
      tWp.assign(select(abs(wn.x).greaterThan(abs(wn.z)), vec3(0.0, 0.0, 1.0), vec3(1.0, 0.0, 0.0)));
      const bW = normalize(cross(wn, tWp)).toVar();
      bWp.assign(select(bW.y.lessThan(0.0), bW.negate(), bW));
      const ruv = vec2(dot(wp, tWp), dot(wp, bWp)).div(2.4).toVar();
      const rt = texture(SF.rooftile.map, ruv).toVar();
      rtn.assign(texture(SF.rooftile.nrm, ruv).xy.mul(2.0).sub(1.0));
      diffuseColor.rgb.mulAssign(rt.r.mul(0.64).add(0.68).mul(rt.g.mul(0.5).oneMinus()));
      diffuseColor.rgb.assign(mix(diffuseColor.rgb, vec3(0.13, 0.17, 0.07), rt.b.mul(0.32)));
      diffuseColor.rgb.mulAssign(sN3(wp.mul(vec3(0.5, 2.0, 0.5))).mul(0.28).add(0.84));
    });
    M.ctxRoof.normalNode = normalize(normalView.add(cameraViewMatrix.transformDirection(tWp.mul(rtn.x).add(bWp.mul(rtn.y)))));
  }

  // ---- instanced vegetation ------------------------------------------------
  // Three shapes of tree, each grown a few different ways, each at three levels of detail: the garden, the streets
  // nearby, the far city. A tree is one instance of its leaves and one of its wood.
  const lodOf = (t) => Math.max(lowDetail ? 1 : 0, Math.abs(t.x) < 70 && t.z > -126 && t.z < 86 ? 0 : Math.hypot(t.x, t.z) < 300 ? 1 : 2);
  const leafTints = [0x4a6a34, 0x3f5e2f, 0x557538, 0x38532c, 0x5f7c40, 0x486838, 0x516f33, 0x40603a];
  const conTints = [0x32562c, 0x3a6034, 0x2b4b29];
  const accentTints = [0x8c9c38, 0x8a4a36, 0x963c3a, 0x9a8a3e];
  const c = new THREE.Color();
  const groups = new Map();
  for (const t of trees) {
    const lod = lodOf(t), variant = Math.floor(R() * (lod === 2 ? 2 : 4));
    const key = t.kind + lod * 3 + variant * 9;
    if (!groups.has(key)) groups.set(key, { kind: t.kind, lod, variant, list: [] });
    groups.get(key).list.push(t);
  }
  const treeMeshes = [], treeTris = [0, 0, 0];
  // the twigs are photographed green; a tree's tint only shifts it a little either way (the tints' own mean is 1)
  const mean = (list) => list.reduce((a, h) => a.add(c.set(h)), new THREE.Color(0, 0, 0)).multiplyScalar(1 / list.length);
  const leafMean = mean(leafTints), conMean = mean(conTints);
  const leafMats = [M.leafLime, M.leafAsh, M.leafPine], barkMats = [M.barkOak, M.barkOak, M.barkPine];
  for (const g of groups.values()) {
    const geo = growTree(TREE_KINDS[g.kind](g.variant + 1, g.lod));
    const leaves = new Instances(geo.leaves, leafMats[g.kind], g.list.length, { shadow: g.lod < 2 });
    const wood = new Instances(geo.wood, barkMats[g.kind], g.list.length, { shadow: g.lod < 2 });
    treeTris[g.lod] += (geo.tris.wood + geo.tris.leaves) * g.list.length;
    for (const t of g.list) {
      const conifer = t.kind === 2;
      const w = t.h * (conifer ? 0.9 + R() * 0.15 : 0.85 + R() * 0.3), rot = R() * 6.28;
      c.set(pick(conifer ? conTints : leafTints));
      // now and then an ornamental tree: copper, red or yellow-green
      if (!conifer && R() < 0.06) c.set(pick(accentTints));
      const m0 = conifer ? conMean : leafMean, k = 0.88 + R() * 0.24;
      c.setRGB(Math.min(c.r / m0.r, 2.4) * k, Math.min(c.g / m0.g, 2.4) * k, Math.min(c.b / m0.b, 2.4) * k);
      leaves.add(t.x, t.base, t.z, w, t.h, w, rot, c);
      wood.add(t.x, t.base, t.z, w, t.h, w, rot);
    }
    treeMeshes.push(leaves.done(), wood.done());
  }
  console.info('trees', trees.length, 'triangles by distance', treeTris.join(' / '));

  // shrubs, lavender and grasses in the beds
  const shrubs = new Instances(shrubGeo(), M.leafCard, lowDetail ? 4600 : 27000, { shadow: !lowDetail });
  const tufts = new Instances(tuftGeo(), M.leafCard, lowDetail ? 2000 : 9400, { shadow: false });
  const noise = (x, z) => Math.sin(x * 0.31 + 1.7) * Math.cos(z * 0.23 - 0.4) + Math.sin((x + z) * 0.17) * 0.6;
  const greens = [0x476638, 0x4f6f3a, 0x3b5a31, 0x5d7a44, 0x425f39, 0x6c7d50];
  const lav = [0x8a7fb6, 0x978cc2, 0x7d73a8, 0xa59bcb];
  const gold = [0xc2aa76, 0xccb684, 0xb89f6a, 0xd6c497];
  const pinks = [0xb27f9c, 0xc194ab, 0xdcd6e6];
  const tries = lowDetail ? 28000 : 126000;
  for (let i = 0; i < tries; i++) {
    const x = GARDEN[0] + R() * (GARDEN[2] - GARDEN[0]), z = GARDEN[1] + R() * (GARDEN[3] - GARDEN[1]);
    if (!free(x, z, 0.25)) continue;
    const k = noise(x, z) + (R() - 0.5) * 0.5;
    if (k > 0.75) tufts.add(x, 0.04, z, 0.5 + R() * 0.45, 0.6 + R() * 0.6, 0.5 + R() * 0.45, R() * 6.28, pick(gold));
    else if (k > 0.3) { const s = 0.32 + R() * 0.3; shrubs.add(x, 0.04, z, s, s * (0.9 + R() * 0.5), s, R() * 6.28, pick(lav)); }
    else if (k < -1.05) { const s = 0.3 + R() * 0.3; shrubs.add(x, 0.04, z, s, s * 0.9, s, R() * 6.28, pick(pinks)); }
    else { const s = 0.4 + R() * 0.75; shrubs.add(x, 0.04, z, s, s * (0.8 + R() * 0.5), s, R() * 6.28, pick(greens)); }
  }
  // planters and perimeter strips
  const strip = (x0, z0, x1, z1, y, n) => {
    for (let i = 0; i < n; i++) {
      const x = x0 + R() * (x1 - x0), z = z0 + R() * (z1 - z0), k = R();
      const s = 0.4 + R() * 0.6;
      if (k > 0.8) tufts.add(x, y, z, 0.6, 0.7 + R() * 0.5, 0.6, R() * 6.28, pick(gold));
      else shrubs.add(x, y, z, s, s * 0.85, s, R() * 6.28, pick(k > 0.62 ? lav : greens));
    }
  };
  for (const [x0, z0, x1, z1] of planters) strip(x0 + 0.5, z0 + 0.5, x1 - 0.5, z1 - 0.5, 0.64, Math.round((x1 - x0) * 6));
  for (const [x0, z0, x1, z1] of sideLawns) { const n = Math.round((x1 - x0) * 3); strip(x0 + 0.3, z0 + 0.3, x1 - 0.3, z0 + 1.3, 0.09, n); strip(x0 + 0.3, z1 - 1.3, x1 - 0.3, z1 - 0.3, 0.09, n); }
  strip(...RR([-44.5, -82, -42, 53]), 0.04, 900); strip(...RR([42, -82, 44.5, 53]), 0.04, 900); strip(...RR([-44, -82.6, 44, -80]), 0.04, 620);
  if (!lowDetail) {
    // low planting along the verges, and creeper over the boundary walls at the front
    strip(...RR([52.8, -80, 56.8, 55]), 0.07, 740); strip(...RR([-56.8, -80, -52.8, 55]), 0.07, 740); strip(...RR([-56, -90.1, 56, -87.1]), 0.07, 500);
    strip(...RR([19, 64.4, 56, 65.6]), 0.07, 150); strip(...RR([-56, 64.4, -19, 65.6]), 0.07, 150); strip(...RR([-56, 79.9, 56, 81.6]), 0.07, 340);
    for (const sx of [-1, 1]) for (let x = X(18); x < X(44.5); x += 0.55 + R() * 0.5) {
      if (R() < 0.3) continue;
      const hgt = 0.5 + R() * 1.5, sw = 0.9 + R() * 0.8;
      shrubs.add(sx * x, hgt - 0.3, 54.26, sw, sw * (0.7 + R() * 0.5), 0.3, 0, pick(greens)); shrubs.add(sx * x, hgt - 0.3, 53.54, sw, sw * (0.7 + R() * 0.5), 0.3, 0, pick(greens));
      if (R() < 0.5) shrubs.add(sx * x, 2.0, 53.9, sw, 0.5, 0.8, R() * 6.28, pick(greens));
    }
  }

  // ---- meshes ---------------------------------------------------------------
  const add = (key, mat, { cast = true, receive = true } = {}) => {
    if (B[key].empty) return null;
    const m = new THREE.Mesh(B[key].build(), mat); m.castShadow = cast; m.receiveShadow = receive; root.add(m); return m;
  };
  add('ground', M.ground, { cast: false }); add('block', M.block, { cast: false }); add('yard', M.yard, { cast: false });
  add('paving', M.paving); add('setts', M.setts, { cast: false }); add('lawn', M.lawn, { cast: false }); add('soil', M.soil, { cast: false });
  add('brick', M.brick, { cast: false }); add('sand', M.sand, { cast: false }); add('timber', M.timber); add('asphalt', M.asphalt, { cast: false });
  add('line', M.line, { cast: false }); add('stone', M.stone); add('metal', M.metal); add('gravel', M.gravel, { cast: false }); add('hedge', M.hedge);
  const waterMesh = add('water', M.water, { cast: false });
  if (!lowDetail) {
    // bollard lights down both sides of the two main garden paths
    for (const pi of [0, 1]) {
      const pts = paths[pi].pts, hw = paths[pi].w / 2 + 0.28; let run = 3;
      for (let k = 1; k < pts.length; k++) {
        const dx = pts[k][0] - pts[k - 1][0], dz = pts[k][1] - pts[k - 1][1], l = Math.hypot(dx, dz) || 1;
        for (; run < l; run += 6.5) for (const sd of [-1, 1]) {
          const bx = pts[k - 1][0] + dx / l * run + dz / l * hw * sd, bz = pts[k - 1][1] + dz / l * run - dx / l * hw * sd;
          if (waters.some((w) => inPoly(w, bx, bz)) || inRect(bx, bz, RR([-9, 23.5, 1.5, 27.7]))) continue;
          pools.add(bx, 0.17, bz, 2.3, 1, 2.3); poles.add(bx, 0.1, bz, 1.5, 0.8, 1.5, 0, 0x2e3134); bits.add(bx, 0.9, bz, 0.2, 0.05, 0.2, 0, 0x2e3134); bits.add(bx, 0.83, bz, 0.15, 0.07, 0.15, 0, 0xfff2d0);
        }
        run -= l;
      }
    }
  }
  root.add(...treeMeshes, shrubs.done(), tufts.done(), ctxBox.done(), ctxRoof.done(), bits.done(), poles.done());
  const lampPools = pools.done(); lampPools.visible = false; lampPools.renderOrder = 3; root.add(lampPools);

  // gatehouse glass
  const gh = new MeshBuilder();
  gh.box(-4.7, 1.0, 51.8, -4.62, 2.65, 54.1); gh.box(-4.5, 1.0, 54.22, -2.3, 2.65, 54.3);
  const ghGlass = new THREE.Mesh(gh.build(), new THREE.MeshStandardNodeMaterial({ color: 0x10171b, roughness: 0.06, envMapIntensity: 1.9 }));
  root.add(ghGlass);

  // ---- life: cars and people -------------------------------------------------
  const life = new THREE.Group();
  root.add(life);
  // Cars: four kinds, each a shaped body with glass, wheels in arches, lamps and plates. They keep to the left.
  const carGeo = {}; for (const k of CAR_KINDS) carGeo[k] = makeCar(k, true);
  const carCols = [0xc9ccd0, 0x8f959c, 0x2b2e33, 0xe6e4df, 0x6b7884, 0x7d2f2a, 0x1c1e22, 0x35506e, 0xd8d9da, 0x4a4f55];
  // the moving cars have their own copies of the materials, because those are drawn over the still picture
  const liveGlass = M.carGlass.clone(), liveTrim = M.carTrim.clone(), carParts = [liveGlass, liveTrim];
  const mkCar = (x, z, rot, colour, kind = 'hatch') => {
    const g = new THREE.Group(), geo = carGeo[kind], pm = M.paint.clone(); pm.color.set(colour);
    for (const [gm, mat] of [[geo.paint, pm], [geo.glass, liveGlass], [geo.trim, liveTrim]]) { const m = new THREE.Mesh(gm, mat); m.castShadow = false; m.receiveShadow = true; g.add(m); }
    carParts.push(pm);
    g.position.set(x, -0.11, z); g.rotation.y = rot; life.add(g); return g;
  };
  // streets lined with parked cars
  {
    const REACH = lowDetail ? 130 : 215, cc = new THREE.Color(), share = { hatch: 0.42, saloon: 0.2, suv: 0.28, van: 0.1 }, cap = lowDetail ? 260 : 760;
    const lots = {};
    for (const k of CAR_KINDS) { const geo = lowDetail ? makeCar(k, false) : carGeo[k], n = Math.ceil(cap * share[k] * 1.5); lots[k] = [new Instances(geo.paint, M.paint, n), new Instances(geo.glass, M.carGlass, n), new Instances(geo.trim, M.carTrim, n)]; }
    const park = (x, z, rot) => {
      const q = R(), k = q < share.hatch ? 'hatch' : q < share.hatch + share.saloon ? 'saloon' : q < 1 - share.van ? 'suv' : 'van';
      if (R() < 0.12) rot += Math.PI;                                // a few face the other way
      const s = 0.95 + R() * 0.08;
      cc.set(k === 'van' && R() < 0.7 ? 0xe6e4df : pick(carCols)).multiplyScalar(0.78 + R() * 0.3);
      lots[k][0].add(x, -0.11, z, s, s, s, rot, cc); lots[k][1].add(x, -0.11, z, s, s, s, rot); lots[k][2].add(x, -0.11, z, s, s, s, rot);
    };
    const crossZ = [...roadZS, ...roadZN];
    for (const x0 of roadX) if (x0 < REACH) for (const sgn of [-1, 1]) for (const side of [-1, 1]) for (let z = -REACH; z < REACH; z += 5.7 + R() * 1.6) {
      if (R() > 0.55 || crossZ.some((rz) => Math.abs(z - rz) < 13)) continue;
      park(sgn * x0 + side * 4.75, z, side > 0 ? -Math.PI / 2 : Math.PI / 2);
    }
    for (const z0 of crossZ) if (Math.abs(z0) < REACH) for (const side of [-1, 1]) for (let x = -REACH; x < REACH; x += 5.7 + R() * 1.6) {
      if (R() > 0.55 || roadX.some((rx) => Math.abs(Math.abs(x) - rx) < 13)) continue;
      if (z0 === 72 && side < 0 && Math.abs(x) < 30) continue;      // keep the gates clear
      park(x, z0 + side * 4.75, side > 0 ? Math.PI : 0);
    }
    for (const k of CAR_KINDS) for (const inst of lots[k]) life.add(inst.done());
  }
  const movers = [
    { m: mkCar(0, 70, 0, 0xd5d6d8, 'hatch'), from: -260, to: 260, z: 70, speed: 9, dir: 1, off: 0 },
    { m: mkCar(0, 74, Math.PI, 0x3a4048, 'suv'), from: -260, to: 260, z: 74, speed: 7.5, dir: -1, off: 190 },
    { m: mkCar(120, 70, 0, 0x7d2f2a, 'saloon'), from: -260, to: 260, z: 70, speed: 8.2, dir: 1, off: 300 },
    { m: mkCar(0, Z(-99), 0, 0x8f959c, 'hatch'), from: -260, to: 260, z: Z(-99), speed: 8.6, dir: 1, off: 120 },
    { m: mkCar(0, Z(-95), Math.PI, 0xe6e4df, 'van'), from: -260, to: 260, z: Z(-95), speed: 9.4, dir: -1, off: 40 },
    { m: mkCar(X(66), 0, -Math.PI / 2, 0x2b2e33, 'suv'), from: -260, to: 260, x: X(66), speed: 8.8, dir: 1, off: 210 },
    { m: mkCar(X(62), 0, Math.PI / 2, 0xc9ccd0, 'hatch'), from: -260, to: 260, x: X(62), speed: 7.9, dir: -1, off: 330 },
    { m: mkCar(X(-62), 0, -Math.PI / 2, 0x6b7884, 'saloon'), from: -260, to: 260, x: X(-62), speed: 9.1, dir: 1, off: 80 },
    { m: mkCar(X(-66), 0, Math.PI / 2, 0x35506e, 'hatch'), from: -260, to: 260, x: X(-66), speed: 8.3, dir: -1, off: 400 },
  ];
  const blobMat = new THREE.MeshBasicNodeMaterial({ map: T.blob(), transparent: true, depthWrite: false, opacity: 0.6 });
  const blobGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  for (const mv of movers) { const s = new THREE.Mesh(blobGeo, blobMat); s.scale.set(5.9, 1, 2.9); s.position.y = 0.02; mv.m.add(s); }

  // People: shaped bodies with knees and elbows, in everyday clothes, some with bags. The ones who walk take real
  // steps: the knee bends as the leg comes through and the arms swing against the legs. The ones who stand are
  // part of the still picture and throw real shadows.
  const walkers = [];
  const personMat = new THREE.MeshStandardNodeMaterial({ roughness: 0.82, vertexColors: true });
  const street1 = [[-62, 61.5], [62, 61.5]], street2 = [[62, 63], [-62, 63]];
  // [route, sideways offset, where along it, direction, child]: a few walk in pairs
  const plan = [
    [paths[0].pts, 0.5, 0.12, 1], [paths[0].pts, -0.25, 0.12, 1], [paths[0].pts, 0.2, 0.55, -1], [paths[0].pts, -0.6, 0.83, 1],
    [paths[1].pts, 0.3, 0.3, -1], [paths[1].pts, -0.4, 0.3, -1, 1], [paths[1].pts, 0, 0.72, 1],
    [paths[2].pts, 0.3, 0.2, 1], [paths[2].pts, -0.4, 0.66, -1], [paths[3].pts, 0.2, 0.4, 1], [paths[3].pts, -0.5, 0.4, 1], [paths[3].pts, 0, 0.85, -1],
    [paths[4].pts, 0, 0.5, 1], [paths[7].pts, 0.3, 0.3, -1], [paths[8].pts, 0, 0.6, 1],
    [street1, 0, 0.2, 1], [street1, 0.7, 0.2, 1, 1], [street1, 0, 0.7, -1], [street2, 0, 0.45, 1], [street2, -0.6, 0.9, -1],
  ];
  plan.slice(0, lowDetail ? 10 : plan.length).forEach(([pts, side, at, dir, child], i) => {
    const m = makePerson(i + 1, personMat, false, { child: !!child });
    const s = new THREE.Mesh(blobGeo, blobMat); s.scale.set(1.0, 1, 0.8); m.add(s);
    life.add(m);
    let len = 0; const cum = [0];
    for (let k = 1; k < pts.length; k++) { len += Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]); cum.push(len); }
    // partners keep the same pace
    walkers.push({ m, blob: s, pts, cum, len, side, off: at * len, speed: 1.15 + (Math.round(at * 100) % 5) * 0.06, dir });
  });

  const placeWalker = (wk, time) => {
    let d = (wk.off + time * wk.speed * wk.dir) % (2 * wk.len);
    if (d < 0) d += 2 * wk.len;
    let back = false;
    if (d > wk.len) { d = 2 * wk.len - d; back = true; }
    let k = 1; while (k < wk.cum.length - 1 && wk.cum[k] < d) k++;
    const a = wk.pts[k - 1], b = wk.pts[k], seg = wk.cum[k] - wk.cum[k - 1] || 1, f = (d - wk.cum[k - 1]) / seg;
    const ux = (b[0] - a[0]) / seg, uz = (b[1] - a[1]) / seg;
    const yLevel = Math.abs(a[1]) > 60 ? 0.02 : 0.14, u = wk.m.userData, h = u.fig.h;
    // two steps for every turn of the cycle; shorter people take quicker steps
    const drop = poseWalk(u, (wk.off + time * wk.speed) * (Math.PI * 2 / (1.5 * h * u.fig.stride)));
    wk.m.position.set(a[0] + (b[0] - a[0]) * f + uz * wk.side, yLevel - drop * h, a[1] + (b[1] - a[1]) * f - ux * wk.side);
    wk.m.rotation.y = Math.atan2(ux, uz) + (back !== (wk.dir < 0) ? Math.PI : 0);
    wk.blob.position.y = 0.02 / h + drop;
  };

  // people standing about, in twos mostly
  M.person.vertexColors = true; M.person.roughness = 0.82;
  if (!lowDetail) {
    const stand = (sd, x, z, rot, y = 0.14) => {
      const g = makePerson(100 + sd, M.person, true);
      g.position.set(x, y - poseStand(g.userData, sd) * g.userData.fig.h, z); g.rotation.y = rot;
      root.add(g);
    };
    const pair = (sd, x, z, a, y) => { stand(sd, x + Math.sin(a) * 0.45, z + Math.cos(a) * 0.45, a + Math.PI, y); stand(sd + 1, x - Math.sin(a) * 0.45, z - Math.cos(a) * 0.45, a + 0.2, y); };
    const on = (path, k, side = 0.6) => { const pts = paths[path].pts, i = Math.min(pts.length - 2, Math.floor(k * (pts.length - 1))); const dx = pts[i + 1][0] - pts[i][0], dz = pts[i + 1][1] - pts[i][1], l = Math.hypot(dx, dz) || 1; return [pts[i][0] + dz / l * side, pts[i][1] - dx / l * side]; };
    pair(1, ...on(0, 0.34), 0.6); pair(3, ...on(1, 0.52, -0.5), 2.2); pair(5, ...on(0, 0.68, 0.8), 4.0);
    stand(7, ...on(2, 0.45, 0.5), 1.2); stand(8, ...on(3, 0.62, -0.5), -1.9); pair(9, ...on(8, 0.4, 0.4), 1.0);
    pair(11, X(-18), 61.8, 0.4, 0.02); stand(13, X(24), 62.6, -2.2, 0.02); stand(14, X(6), 58.5, 2.8, 0.02);
  }

  // gulls over the estate
  const birds = makeBirds({ flocks: lowDetail ? 2 : 4, low: lowDetail });
  life.add(birds.group);

  const update = (time) => {
    uTime.value = time;
    for (const mv of movers) {
      const L = mv.to - mv.from;
      const d = ((mv.off + time * mv.speed) % L + L) % L;
      if (mv.x !== undefined) mv.m.position.z = mv.dir > 0 ? mv.from + d : mv.to - d; else mv.m.position.x = mv.dir > 0 ? mv.from + d : mv.to - d;
    }
    for (const wk of walkers) placeWalker(wk, time);
    birds.update(time);
  };
  update(0);

  // what is drawn over the settled picture: the things that move, and their materials
  const overlay = { objects: [...movers.map((mv) => mv.m), ...walkers.map((wk) => wk.m), birds.group], materials: [blobMat, personMat, birds.material, ...carParts] };
  // The water belongs to the still picture, so it only moves on when a new still starts.
  const waterLive = new THREE.Mesh(waterMesh.geometry, M.waterLive); waterLive.receiveShadow = true; waterLive.renderOrder = 5; root.add(waterLive);
  overlay.objects.push(waterLive);
  const water = { y: WATER_Y, mesh: waterMesh, live: waterLive, uniforms: M.water.userData.uniforms, setTime(t) { this.uniforms.uStill.value = t; } };
  return { scene, root, towerGroups, update, materials: M, life, overlay, water, lampPools };
}
