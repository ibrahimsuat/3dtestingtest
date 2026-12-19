import * as THREE from 'three/webgpu';
import {
  Fn, vec3, vec4, float, fract, dot, floor, mix, max, sub, mul, pow, varying, positionWorld, normalGeometry, nodeObject, texture, uniform,
} from 'three/tsl';

// What the shaders share, written in three.js's shading language (TSL), which the renderer turns into WGSL for
// WebGPU and into GLSL for its WebGL 2 fallback.

/** Stand-ins for textures that are set later (a texture node cannot be left empty). */
export const BLANK = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); BLANK.needsUpdate = true;
export const WHITE = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); WHITE.needsUpdate = true;
/**
 * A stand-in for a picture that is looked up smoothly. On WebGPU the sampler a texture node is first built with can
 * stay with it after the texture is swapped, so a stand-in left at the DataTexture default (nearest texel, no
 * blending) would make the real picture blocky there. These carry the filtering and wrapping of what replaces them.
 */
export const blankLinear = (wrapS = THREE.ClampToEdgeWrapping, wrapT = THREE.ClampToEdgeWrapping) => {
  const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearFilter; t.wrapS = wrapS; t.wrapT = wrapT; t.needsUpdate = true;
  return t;
};
export const BLANK_DEPTH = new THREE.DepthTexture(1, 1); BLANK_DEPTH.compareFunction = THREE.LessEqualCompare;

/** The sun's shadow map and matrix, for the shaders that look it up themselves: the leaves and the air (set by the viewer). */
export const SUNU = { tShadow: texture(BLANK_DEPTH), uSunM: uniform(new THREE.Matrix4()) };
/** The still world's depth, one value per pixel: what the moving things and the passes after it test against (filled by post.js). */
export const SCENE_DEPTH = new THREE.DepthTexture(1, 1);
export const overlayShared = { tSceneDepth: texture(SCENE_DEPTH), uOverRes: uniform(new THREE.Vector2(1, 1)) };

/** The depth of the fragment being drawn, as the depth buffer stores it. */
class FragZ extends THREE.Node {
  static get type() { return 'FragZ'; }
  constructor() { super('float'); }
  generate(b) { return b.renderer.backend.isWebGPUBackend ? b.getBuiltin('position', 'fragCoord', 'vec4<f32>') + '.z' : 'gl_FragCoord.z'; }
}
export const fragZ = /*@__PURE__*/ nodeObject(new FragZ());

// ---- value noise shared by the materials --------------------------------------------------------------------
export const sH3 = /*@__PURE__*/ Fn(([p_immutable]) => {
  const p = p_immutable.toVar();
  p.assign(fract(p.mul(vec3(0.1031, 0.1030, 0.0973))));
  p.addAssign(dot(p, p.yxz.add(33.33)));
  return fract(p.x.add(p.y).mul(p.z));
}, { p: 'vec3', return: 'float' });

export const sN3 = /*@__PURE__*/ Fn(([p]) => {
  const i = floor(p).toVar(), f0 = fract(p).toVar();
  const f = f0.mul(f0).mul(sub(3.0, mul(2.0, f0))).toVar();
  return mix(
    mix(mix(sH3(i), sH3(i.add(vec3(1, 0, 0))), f.x), mix(sH3(i.add(vec3(0, 1, 0))), sH3(i.add(vec3(1, 1, 0))), f.x), f.y),
    mix(mix(sH3(i.add(vec3(0, 0, 1))), sH3(i.add(vec3(1, 0, 1))), f.x), mix(sH3(i.add(vec3(0, 1, 1))), sH3(i.add(vec3(1, 1, 1))), f.x), f.y), f.z);
}, { p: 'vec3', return: 'float' });

// ---- the compressed form the world's picture is stored in (see post.js) -----------------------------------------
export const enc = (c) => c.div(max(c.r, max(c.g, c.b)).add(1.0));
export const dec = (e) => e.div(max(float(1.0).sub(max(e.r, max(e.g, e.b))), 0.004));

// ---- the air ---------------------------------------------------------------------------------------------------
export const airPhaseN = (c) => float(0.12).add(float(0.064).div(pow(float(1.36).sub(c.mul(1.2)), 1.5)));
export const airColN = (c, amb, sunC) => amb.add(sunC.mul(airPhaseN(c)));

// ---- what the material patches used to hand from the vertex to the fragment shader ------------------------------
/** The point being shaded, in the world. */
export const wp = positionWorld;
/** How far the face points up or down, from the mesh's own normal (before any instance turns it). */
export const upN = /*@__PURE__*/ varying(normalGeometry.y.abs(), 'vUpK');

// ---- hooks into the standard material ----------------------------------------------------------------------------
// The old renderer changed the stock shaders by patching their text. Here the same places are reached by wrapping
// the methods a node material builds itself with:
//   color     after the base colour (colour, map, vertex and instance colours) is in diffuseColor
//   variants  after roughness, metalness and the specular colour are set
//   indirect  after the image-based light is in; gets (reflectedLight, builder)
//   finish    after all the light is added up; gets (outgoingLight, reflectedLight, builder)
let _id = 0;
export function fx(m) {
  if (m.userData.fx) return m.userData.fx;
  if (!m.isNodeMaterial) throw new Error('fx() needs a node material');
  const f = { color: [], variants: [], indirect: [], finish: [], id: ++_id };
  Object.defineProperty(m.userData, 'fx', { value: f, enumerable: false });
  const proto = Object.getPrototypeOf(m);
  m.setupDiffuseColor = function (b) { proto.setupDiffuseColor.call(this, b); for (const h of f.color) h(b); };
  m.setupVariants = function (b) { proto.setupVariants.call(this, b); for (const h of f.variants) h(b); };
  m.setupLightingModel = function (b) {
    const lm = proto.setupLightingModel.call(this, b);
    if (!lm) return lm;
    const ind = lm.indirect, fin = lm.finish;
    lm.indirect = function (bb) { ind.call(this, bb); for (const h of f.indirect) h(bb.context.reflectedLight, bb); };
    lm.finish = function (bb) { fin.call(this, bb); for (const h of f.finish) h(bb.context.outgoingLight, bb.context.reflectedLight, bb); };
    return lm;
  };
  // two materials that differ only in their hooks must not share a compiled program
  m.customProgramCacheKey = function () { return proto.customProgramCacheKey.call(this) + '|fx' + f.id; };
  return f;
}

/** Every material of an object tree (or a list of materials), once each. */
export function eachMaterial(root, fn) {
  const seen = new Set();
  root.traverse((o) => {
    for (const m of (Array.isArray(o.material) ? o.material : o.material ? [o.material] : [])) if (!seen.has(m)) { seen.add(m); fn(m, o); }
  });
}

export { THREE };
