import * as THREE from 'three/webgpu';
import { Fn, vec2, vec3, vec4, float, uv, uniform, normalize, clamp, texture, materialColor, materialRoughness, normalMap, reference } from 'three/tsl';
import * as G from './gen/surfaces.tsl.js';
import { fx } from './kit.js';

// The main surface textures are drawn on the graphics card when the page starts, not on canvases and not downloaded.
// Each surface is a small program that answers, for any point of a repeating tile: what colour is it, how high does
// it stand (in metres) and how rough is it. From that two textures are made:
//   map  colour, up to 2048 pixels across
//   nrm  the slope of the height as a normal (red, green), the roughness (blue) and the height (alpha)
// surface() below makes a standard material read them, so joints, grain and pebbles catch the sun and the shine
// varies across the surface.
//
// Everything repeats exactly: the noise wraps at the tile edge.
//
// The programs themselves are in gen/surfaces.tsl.js (their GLSL originals are in glsl/surfaces.glsl). Each returns
// three columns: the colour, then (height, roughness, 0).

// tile: size of one repeat in metres. size: pixels across. data: the colour texture holds numbers, not colour.
const SURF = {
  stone: { tile: [4.2, 3.15], size: 2048 },      // limestone cladding: three panels by four courses, half bond
  paving: { tile: [2.4, 2.4], size: 2048 },      // sawn stone paving in courses of uneven lengths
  setts: { tile: [3.2, 3.2], size: 2048 },       // granite setts with rounded shoulders, in running courses
  lawn: { tile: [4.8, 4.8], size: 2048 },        // mown lawn: four stripes, the blades lie the way the mower went
  yard: { tile: [7.0, 7.0], size: 1024 },        // rough grass of back gardens and verges
  asphalt: { tile: [4.0, 4.0], size: 1024 },     // road surface: stone in bitumen, patched and seamed
  flags: { tile: [4.8, 4.8], size: 1024 },       // concrete paving flags of the streets around
  pavers: { tile: [1.6, 1.6], size: 1024 },      // clay pavers of the patios
  gravel: { tile: [3.0, 3.0], size: 1024 },      // washed gravel
  soil: { tile: [3.0, 3.0], size: 1024 },        // planted beds: ground cover over bark mulch
  timber: { tile: [1.2, 1.2], size: 1024 },      // timber boards running along U
  oak: { tile: [2.4, 2.4], size: 2048 },         // oak floor boards of uneven length, satin finish
  brickwork: { tile: [2.7, 2.7], size: 2048, data: true },   // red = tone of each brick, green = mortar, blue = weather stains
  rooftile: { tile: [2.4, 2.4], size: 1024, data: true },    // red = tone of each tile, green = the dark lines, blue = moss
};

const made = new WeakMap();

/** Draws every surface once for this renderer. Returns { name: { map, nrm, tile } }. */
export function surfaces(renderer, { low = false } = {}) {
  if (made.has(renderer)) return made.get(renderer);
  const out = {}, quad = new THREE.QuadMesh();
  const aniso = renderer.getMaxAnisotropy();
  const before = renderer.getRenderTarget();
  const target = (size, srgb) => new THREE.RenderTarget(size, size, {
    depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter,
    wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, anisotropy: aniso, colorSpace: srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace,
  });
  for (const [name, d] of Object.entries(SURF)) {
    const size = low ? d.size / 2 : d.size, nsize = d.data ? size : size / 2;
    const surf = G['surf_' + name], tile = vec2(d.tile[0], d.tile[1]);
    const at = uv();
    // colour: four samples per pixel
    const colour = new THREE.NodeMaterial(); colour.depthTest = false; colour.depthWrite = false;
    colour.fragmentNode = Fn(() => {
      const acc = vec3(0).toVar(), texel = float(1 / size);
      for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) acc.addAssign(surf(at.add(vec2(i - 0.5, j - 0.5).mul(0.5).mul(texel))).element(0));
      return vec4(acc.mul(0.25), 1.0);
    })();
    const relief = new THREE.NodeMaterial(); relief.depthTest = false; relief.depthWrite = false;
    relief.fragmentNode = Fn(() => {
      const texel = float(1 / nsize);
      const s = surf(at).element(1).toVar(), hx = surf(at.add(vec2(texel, 0))).element(1).x, hy = surf(at.add(vec2(0, texel))).element(1).x;
      const g = vec2(hx.sub(s.x), hy.sub(s.x)).div(tile.mul(texel));
      const n = normalize(vec3(g.negate(), 1.0));
      return vec4(n.xy.mul(0.5).add(0.5), clamp(s.y, 0.0, 1.0), clamp(s.x.mul(30.0).add(0.5), 0.0, 1.0));
    })();
    const a = target(size, !d.data), n = target(nsize, false);
    quad.material = colour; renderer.setRenderTarget(a); quad.render(renderer);
    quad.material = relief; renderer.setRenderTarget(n); quad.render(renderer);
    colour.dispose(); relief.dispose();
    out[name] = { map: a.texture, nrm: n.texture, tile: d.tile };
  }
  renderer.setRenderTarget(before);
  made.set(renderer, out);
  return out;
}

/** Gives a standard material one of the surfaces: colour, relief and roughness, repeating every tile metres. */
export function surface(mat, set, tile = set.tile) {
  const at = uv().div(vec2(tile[0], tile[1]));
  const nrmT = texture(set.nrm, at);
  mat.colorNode = materialColor.mul(texture(set.map, at));
  mat.roughness = 1;
  mat.roughnessNode = clamp(materialRoughness.mul(nrmT.b), 0.04, 1.0);
  const nm = normalMap(nrmT, reference('normalScale', 'vec2', mat));
  nm.unpackNormalMode = THREE.NormalRGPacking;
  mat.normalNode = nm;
  mat.userData.surface = { set, tile, at, nrmT };
  fx(mat);   // (a key of its own, so two materials with different surfaces never share a program)
  return mat;
}
