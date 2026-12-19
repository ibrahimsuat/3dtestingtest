// People, cars and birds: shaped surfaces instead of boxes and cylinders.
import * as THREE from 'three/webgpu';
import { MeshBuilder, rng } from './util.js';

const C = (h) => new THREE.Color(h);

// ---- surfaces through rows of points ---------------------------------------------------------------------------
/** Smooth normals for a grid of points, rows[i][k] = [x, y, z], pointing away from the middle of each row. */
function skin(rows, closed) {
  const nI = rows.length, nK = rows[0].length, kMax = closed ? nK : nK - 1;
  const nor = rows.map((r) => r.map(() => [0, 0, 0]));
  for (let i = 0; i < nI - 1; i++) for (let k = 0; k < kMax; k++) {
    const k1 = (k + 1) % nK, a = rows[i][k], b = rows[i][k1], c = rows[i + 1][k1], d = rows[i + 1][k];
    const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2];
    const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
    for (const t of [nor[i][k], nor[i][k1], nor[i + 1][k1], nor[i + 1][k]]) { t[0] += n[0]; t[1] += n[1]; t[2] += n[2]; }
  }
  let s = 0;
  for (let i = 0; i < nI; i++) {
    let cx = 0, cy = 0, cz = 0;
    for (const p of rows[i]) { cx += p[0]; cy += p[1]; cz += p[2]; }
    cx /= nK; cy /= nK; cz /= nK;
    const shut = Math.abs(rows[i][0][0] - rows[i][1][0]) + Math.abs(rows[i][0][1] - rows[i][1][1]) + Math.abs(rows[i][0][2] - rows[i][1][2]) < 1e-7;
    if (shut) {          // a row drawn together into one point closes the end: it gets one normal
      const t = [0, 0, 0];
      for (const n of nor[i]) { t[0] += n[0]; t[1] += n[1]; t[2] += n[2]; }
      for (const n of nor[i]) { n[0] = t[0]; n[1] = t[1]; n[2] = t[2]; }
    }
    for (let k = 0; k < nK; k++) { const p = rows[i][k], n = nor[i][k]; s += n[0] * (p[0] - cx) + n[1] * (p[1] - cy) + n[2] * (p[2] - cz); }
  }
  const f = s < 0 ? -1 : 1;
  for (const r of nor) for (const n of r) { const l = Math.hypot(n[0], n[1], n[2]) || 1; n[0] *= f / l; n[1] *= f / l; n[2] *= f / l; }
  return { nor, flip: f < 0 };
}

/** One patch of the grid, between rows i, i+1 and columns k, k+1. */
function patch(b, rows, sk, i, k, colour) {
  const nK = rows[0].length, k1 = (k + 1) % nK, base = b.p.length / 3;
  if (!b.col) b.col = new Array(base * 3).fill(1);
  for (const [a, c] of [[i, k], [i, k1], [i + 1, k1], [i + 1, k]]) {
    b.p.push(rows[a][c][0], rows[a][c][1], rows[a][c][2]); b.n.push(sk.nor[a][c][0], sk.nor[a][c][1], sk.nor[a][c][2]);
    b.uv.push(0, 0); b.col.push(colour.r, colour.g, colour.b);
  }
  if (sk.flip) b.idx.push(base, base + 2, base + 1, base, base + 3, base + 2); else b.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
}

/**
 * A rounded tube through oval rings [x, y, z, half width, half depth, colour]. The rings stand along y; `m` turns
 * and moves the finished shape. A ring's colour runs up to the next ring. Both ends are closed.
 */
function tube(b, rings, seg = 10, m = null) {
  const v = new THREE.Vector3();
  const row = (r, shut) => {
    const out = [];
    for (let k = 0; k < seg; k++) {
      const a = (k / seg) * Math.PI * 2;
      v.set(r[0] + (shut ? 0 : r[3] * Math.cos(a)), r[1], r[2] + (shut ? 0 : r[4] * Math.sin(a)));
      if (m) v.applyMatrix4(m);
      out.push([v.x, v.y, v.z]);
    }
    return out;
  };
  const rows = [row(rings[0], true), ...rings.map((r) => row(r, false)), row(rings[rings.length - 1], true)];
  const cols = [rings[0][5], ...rings.map((r) => r[5]), rings[rings.length - 1][5]];
  const sk = skin(rows, true);
  for (let i = 0; i < rows.length - 1; i++) for (let k = 0; k < seg; k++) patch(b, rows, sk, i, k, cols[i]);
}

// ---- people ------------------------------------------------------------------------------------------------
const SKINS = [0xd9b8a0, 0xc49c82, 0x9c755a, 0x74533f, 0xe2cab6, 0x594235, 0xb8917a];
const HAIRS = [0x2a211b, 0x17130f, 0x4d3524, 0x7a5a34, 0xa9a39a, 0x9c5a2c, 0xcdb48a];
const TOPS = [0xe9e6de, 0xf3f1ec, 0x26303f, 0x1c1e22, 0x6f7780, 0x9c3b30, 0x38513f, 0xc9a659, 0x8fb0c8, 0xc98f8f, 0x4a5f7d, 0xb9c2b0, 0x5a3f52, 0xd8d0c0];
const JACKETS = [0x1c1e22, 0x2a3442, 0x4b4a40, 0x6b5a45, 0x39443a, 0x7b2f2c, 0x8a8f96, 0xb5a78c];
const JEANS = [0x3b4f6b, 0x2a3850, 0x6f86a3, 0x1d2430, 0x4a5d78];
const TROUSERS = [0x1a1b1e, 0x2d3138, 0xb7a98a, 0x242c3a, 0x4a4f3d, 0x6b6660, 0x8a7a62];
const SKIRTS = [0x1a1b1e, 0x7b2f3a, 0x2f4a5a, 0xd8cdb8, 0x4a5a3a, 0xc27a52, 0x2a3442];
const SHOES = [0xe9e7e2, 0x161514, 0x5a3d28, 0xdcdad4, 0x23262b, 0x8a3a2e];
const BAGS = [0x1c1e22, 0x3a4658, 0x7a5a3a, 0x8a2f2a, 0x4a5240, 0xb9b2a2];

/**
 * A person built from shaped parts: body and head in one piece, and thigh, shin with foot, upper arm and forearm
 * with hand for each side, so knees and elbows can bend. Everything is in metres for someone 1.76 m tall.
 */
export function makeFigure(sd, { child = false, woman: w0 } = {}) {
  const rr = rng(sd * 7919 + 101), pk = (a) => C(a[Math.floor(rr() * a.length)]);
  for (let i = 0; i < 4; i++) rr();
  const woman = w0 ?? rr() > 0.5;
  const skinC = pk(SKINS), hair = pk(HAIRS), shoe = pk(SHOES);
  const build = 0.93 + rr() * 0.2;
  // clothes
  let topKind = rr() < 0.42 ? 0 : rr() < 0.55 ? 1 : rr() < 0.75 ? 2 : 3;        // T-shirt, long sleeves, jacket, hoodie
  let botKind = rr() < 0.36 ? 1 : rr() < 0.6 ? 0 : 2;                           // trousers, jeans, shorts
  if (woman) { const q = rr(); if (q < 0.22) botKind = 3; else if (q < 0.4) botKind = 4; if (rr() < 0.15 && topKind === 0) topKind = 4; }   // skirt, dress, sleeveless
  if (botKind === 4 && topKind > 1) topKind = 0;
  const top = topKind >= 2 && topKind < 4 ? pk(JACKETS) : pk(TOPS);
  const bot = botKind === 1 ? pk(JEANS) : botKind >= 3 ? (botKind === 4 ? top : pk(SKIRTS)) : pk(TROUSERS);
  const bulk = topKind === 2 || topKind === 3 ? 1.1 : 1;
  const bare = botKind >= 3, shorts = botKind === 2;
  const hairKind = woman ? (rr() < 0.5 ? 1 : rr() < 0.6 ? 2 : 0) : (rr() < 0.14 ? 3 : 0);
  const pack = rr() < 0.2, tote = !pack && rr() < 0.18, bagC = pk(BAGS);

  const hipW = 0.168 * build * (woman ? 1.03 : 1), waistW = 0.148 * build * (woman ? 0.85 : 1);
  const chestW = 0.183 * build * (woman ? 0.9 : 1), shW = 0.19 * build * (woman ? 0.88 : 1), dz = build * (woman ? 0.95 : 1);
  const hem = topKind === 2 ? 0.87 : topKind === 3 ? 0.92 : 0.99;
  const body = new MeshBuilder(), thigh = new MeshBuilder(), shin = new MeshBuilder(), upper = new MeshBuilder(), fore = new MeshBuilder();
  const torso = [
    [0, 0.80, 0, 0.09, 0.08], [0, 0.86, 0, hipW * 0.95, 0.105 * dz], [0, 0.93, -0.006, hipW, 0.116 * dz],
    [0, 1.0, 0, (hipW + waistW) / 2, 0.108 * dz], [0, 1.08, 0.006 + (build - 1) * 0.12, waistW, (0.1 + Math.max(0, build - 1) * 0.12) * dz],
    [0, 1.2, 0.008, (waistW + chestW) / 2 + 0.005, 0.108 * dz], [0, 1.32, woman ? 0.02 : 0.012, chestW, (woman ? 0.128 : 0.118) * dz],
    [0, 1.4, 0.005, shW + 0.005, 0.105 * dz], [0, 1.455, 0, shW * 0.93, 0.085 * dz], [0, 1.49, -0.003, 0.1, 0.07],
    [0, 1.505, -0.003, 0.056, 0.056], [0, 1.56, 0, 0.05, 0.053],
  ];
  for (const r of torso) {
    const clothed = r[1] >= hem && r[1] < 1.5;
    if (clothed) { r[3] = r[3] * bulk + (bulk > 1 ? 0.008 : 0); r[4] = r[4] * bulk + (bulk > 1 ? 0.008 : 0); }
    r[5] = r[1] >= 1.5 ? skinC : clothed ? top : bot;
  }
  if (hem < 0.99) torso.splice(torso.findIndex((r) => r[1] >= hem), 0, [0, hem, 0, hipW * bulk + 0.012, 0.115 * dz * bulk + 0.012, top]);
  tube(body, torso, 18);
  // a collar, and on a jacket the shirt showing down the open front
  tube(body, [[0, 1.492, -0.003, 0.068, 0.066, top], [0, 1.522, -0.003, 0.061, 0.061, top]], 14);
  if (topKind === 2) { const shirt = pk(TOPS); tube(body, torso.filter((r) => r[1] > hem + 0.03 && r[1] < 1.47).map((r) => [0, r[1], r[2] + r[4] - 0.006, 0.022 + 0.03 * (r[1] - hem), 0.012, shirt]), 8); }
  // head, with a chin and a crown; larger on a child
  const hs = child ? 1.22 : 1, hy = (y) => 1.545 + (y - 1.545) * hs;
  tube(body, [[0, 1.545, 0.03, 0.028, 0.03], [0, 1.57, 0.018, 0.052, 0.066], [0, 1.605, 0.008, 0.066, 0.084], [0, 1.655, 0, 0.074, 0.094],
    [0, 1.705, -0.003, 0.075, 0.097], [0, 1.745, -0.005, 0.062, 0.082], [0, 1.772, -0.006, 0.03, 0.04]].map((r) => [0, hy(r[1]), r[2] * hs, r[3] * hs, r[4] * hs, skinC]), 18);
  // a face: nose, ears, eyes under brows, a mouth
  {
    const F = (list, col, seg = 8) => tube(body, list.map((r) => [r[0] * hs, hy(r[1]), r[2] * hs, r[3] * hs, r[4] * hs, col]), seg);
    const dark = C(0x17120f), shade = skinC.clone().multiplyScalar(0.9), lip = skinC.clone().lerp(C(0x8a3a34), 0.45), brow = hair.clone().multiplyScalar(0.7);
    F([[0, 1.63, 0.094, 0.008, 0.006], [0, 1.646, 0.1, 0.014, 0.013], [0, 1.672, 0.095, 0.009, 0.008], [0, 1.692, 0.091, 0.007, 0.005]], shade);
    for (const sg of [-1, 1]) {
      F([[sg * 0.074, 1.628, -0.006, 0.008, 0.012], [sg * 0.078, 1.655, -0.009, 0.012, 0.021], [sg * 0.076, 1.686, -0.008, 0.008, 0.014]], shade);
      F([[sg * 0.03, 1.662, 0.0855, 0.006, 0.003], [sg * 0.03, 1.668, 0.0865, 0.011, 0.005], [sg * 0.03, 1.674, 0.0855, 0.006, 0.003]], dark, 6);
      F([[sg * 0.031, 1.684, 0.0865, 0.013, 0.004], [sg * 0.031, 1.689, 0.0855, 0.014, 0.004]], brow, 6);
    }
    F([[0, 1.597, 0.0885, 0.015, 0.004], [0, 1.602, 0.0895, 0.019, 0.004], [0, 1.607, 0.0885, 0.014, 0.004]], lip, 6);
  }
  const headM = new THREE.Matrix4().makeTranslation(0, hy(1.67), 0).multiply(new THREE.Matrix4().makeRotationX(-0.3)).multiply(new THREE.Matrix4().makeScale(hs, hs, hs));
  if (hairKind !== 3) tube(body, [[0, -0.032, -0.004, 0.079, 0.101], [0, 0.02, -0.004, 0.082, 0.104], [0, 0.062, -0.005, 0.073, 0.093], [0, 0.097, -0.006, 0.05, 0.064], [0, 0.114, -0.006, 0.02, 0.026]].map((r) => [...r, hair]), 18, headM);
  else tube(body, [[0, 0.0, -0.01, 0.076, 0.097], [0, 0.06, -0.008, 0.07, 0.09], [0, 0.103, -0.006, 0.03, 0.04]].map((r) => [...r, hair.clone().lerp(skinC, 0.45)]), 12, headM);
  if (hairKind === 1) tube(body, [[0, hy(1.36), -0.07, 0.08, 0.028], [0, hy(1.48), -0.088, 0.096, 0.04], [0, hy(1.62), -0.07, 0.088, 0.06], [0, hy(1.71), -0.04, 0.07, 0.07]].map((r) => [...r, hair]), 10);
  if (hairKind === 2) tube(body, [[0, hy(1.5), -0.135, 0.018, 0.018], [0, hy(1.59), -0.128, 0.032, 0.03], [0, hy(1.67), -0.105, 0.03, 0.036]].map((r) => [...r, hair]), 8);
  if (topKind === 3) tube(body, [[0, 1.4, -0.1, 0.1, 0.03], [0, 1.47, -0.105, 0.11, 0.05], [0, 1.53, -0.085, 0.08, 0.04]].map((r) => [...r, top]), 8);   // hood
  if (bare) tube(body, [[0, 0.56, 0, botKind === 4 ? 0.2 : 0.19, 0.17], [0, 0.8, 0, 0.19, 0.15], [0, 0.95, -0.003, hipW + 0.012, 0.125 * dz], [0, 1.04, 0, waistW + 0.008, 0.106 * dz]].map((r) => [...r, bot]), 12);
  if (pack) tube(body, [[0, 1.06, -0.15, 0.1, 0.05], [0, 1.12, -0.175, 0.135, 0.085], [0, 1.36, -0.17, 0.13, 0.08], [0, 1.45, -0.14, 0.09, 0.05]].map((r) => [...r, bagC]), 8);

  // legs
  const lw = (woman ? 0.94 : 1) * (0.96 + (build - 1) * 0.5), loose = botKind === 0 ? 1.14 : botKind === 1 ? 1.07 : 1;
  const legC = bare ? skinC : bot;
  tube(thigh, [[0, 0.03, 0, 0.07, 0.075], [0, -0.03, 0, 0.082, 0.088], [0, -0.18, 0, 0.073, 0.078], [0, -0.32, 0, 0.058, 0.062], [0, -0.4, 0, 0.052, 0.054]]
    .map((r) => [r[0], r[1], r[2], r[3] * lw * (shorts && r[1] > -0.3 ? 1.12 : bare ? 0.95 : loose), r[4] * lw * (shorts && r[1] > -0.3 ? 1.12 : bare ? 0.95 : loose), shorts && r[1] <= -0.3 ? skinC : legC]), 12);
  const shinC = shorts || bare ? skinC : bot, lo = shorts || bare ? 0.95 : loose * 1.04;
  tube(shin, [[0, 0.02, 0, 0.05, 0.053], [0, -0.05, 0, 0.05, 0.052], [0, -0.14, -0.012, 0.05, 0.056], [0, -0.28, -0.006, 0.04, 0.042], [0, -0.4, 0, 0.034, 0.037], [0, -0.445, 0, 0.036, 0.04]]
    .map((r) => [r[0], r[1], r[2], Math.max(r[3] * lw * lo, lo > 1 ? 0.046 : 0), Math.max(r[4] * lw * lo, lo > 1 ? 0.048 : 0), shinC]), 12);
  const footM = new THREE.Matrix4().makeTranslation(0, -0.5, 0).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
  tube(shin, [[0, -0.075, -0.04, 0.03, 0.028], [0, -0.04, -0.047, 0.04, 0.042], [0, 0.03, -0.045, 0.045, 0.042], [0, 0.1, -0.035, 0.047, 0.032], [0, 0.165, -0.026, 0.04, 0.024], [0, 0.195, -0.018, 0.02, 0.012]].map((r) => [...r, shoe]), 12, footM);
  const lum = shoe.r * 0.3 + shoe.g * 0.5 + shoe.b * 0.2, sole = lum > 0.5 ? C(0xb9b7b2) : C(0x0c0c0d);
  tube(shin, [[0, -0.078, -0.011, 0.031, 0.011], [0, 0.03, -0.011, 0.047, 0.011], [0, 0.165, -0.011, 0.041, 0.011], [0, 0.198, -0.011, 0.02, 0.009]].map((r) => [...r, sole]), 10, footM);

  // arms
  const aw = (woman ? 0.88 : 1) * (0.97 + (build - 1) * 0.5), sleeve = topKind === 0 ? -0.17 : topKind === 4 ? 0.1 : -9;
  tube(upper, [[0, 0.045, 0, 0.03, 0.035], [0, 0.02, 0, 0.05, 0.052], [0, -0.05, 0, 0.05, 0.052], [0, -0.16, 0, 0.044, 0.046], [0, -0.2, 0, 0.042, 0.044], [0, -0.29, 0, 0.037, 0.039]]
    .map((r) => { const cl = r[1] > sleeve; return [r[0], r[1], r[2], r[3] * aw * (cl ? bulk * 1.06 : 1), r[4] * aw * (cl ? bulk * 1.06 : 1), cl ? top : skinC]; }), 12);
  const long = sleeve < -1;
  tube(fore, [[0, 0.015, 0, 0.036, 0.038], [0, -0.06, 0, 0.04, 0.041], [0, -0.16, 0, 0.033, 0.034], [0, -0.245, 0, 0.026, 0.028]]
    .map((r) => [r[0], r[1], r[2], r[3] * aw * (long ? bulk * 1.08 : 1), r[4] * aw * (long ? bulk * 1.08 : 1), long ? top : skinC]), 8);
  tube(fore, [[0, -0.245, 0, 0.02, 0.03], [0, -0.3, 0, 0.019, 0.042], [0, -0.355, 0.004, 0.016, 0.036], [0, -0.4, 0.008, 0.01, 0.022]].map((r) => [...r, skinC]), 10);
  tube(fore, [[0, -0.268, 0.03, 0.008, 0.012], [0, -0.305, 0.046, 0.009, 0.011], [0, -0.342, 0.05, 0.006, 0.008]].map((r) => [...r, skinC]), 6);
  const foreBag = new MeshBuilder();
  if (tote) {
    tube(foreBag, [[0, 0.015, 0, 0.036, 0.038], [0, -0.06, 0, 0.04, 0.041], [0, -0.16, 0, 0.033, 0.034], [0, -0.245, 0, 0.026, 0.028]]
      .map((r) => [r[0], r[1], r[2], r[3] * aw * (long ? bulk * 1.08 : 1), r[4] * aw * (long ? bulk * 1.08 : 1), long ? top : skinC]), 8);
    tube(foreBag, [[0, -0.245, 0, 0.02, 0.03], [0, -0.3, 0, 0.019, 0.042], [0, -0.355, 0.004, 0.016, 0.036], [0, -0.4, 0.008, 0.01, 0.022]].map((r) => [...r, skinC]), 8);
    tube(foreBag, [[0, -0.268, 0.03, 0.008, 0.012], [0, -0.305, 0.046, 0.009, 0.011], [0, -0.342, 0.05, 0.006, 0.008]].map((r) => [...r, skinC]), 6);
    foreBag.box(0.01, -0.44, -0.008, 0.016, -0.3, 0.008, bagC);                                            // handles
    tube(foreBag, [[0.03, -0.71, 0, 0.04, 0.11], [0.03, -0.68, 0, 0.055, 0.13], [0.03, -0.47, 0, 0.04, 0.125], [0.03, -0.44, 0, 0.015, 0.115]].map((r) => [...r, bagC]), 8);
  }
  const h = (child ? 0.66 + rr() * 0.08 : woman ? 0.93 : 1) * (0.96 + rr() * 0.08);
  return {
    body: body.build(), thigh: thigh.build(), shin: shin.build(), upper: upper.build(), fore: fore.build(), foreBag: tote ? foreBag.build() : null,
    hx: 0.086 * lw * (woman ? 1.04 : 1), sx: shW * bulk + 0.03, h, woman, tote, stride: 0.9 + rr() * 0.2, swing: tote ? 0.55 : 0.75 + rr() * 0.5,
  };
}

export function makePerson(sd, mat, cast, opts) {
  const f = makeFigure(sd, opts), g = new THREE.Group();
  const part = (geo, parent, x, y) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, 0); m.castShadow = cast; m.receiveShadow = true; parent.add(m); return m; };
  const u = { fig: f, body: part(f.body, g, 0, 0) };
  for (const [s, sgn] of [['L', -1], ['R', 1]]) {
    u['leg' + s] = part(f.thigh, g, sgn * f.hx, 0.9); u['shin' + s] = part(f.shin, u['leg' + s], 0, -0.4);
    u['arm' + s] = part(f.upper, g, sgn * f.sx, 1.435); u['fore' + s] = part(s === 'R' && f.foreBag ? f.foreBag : f.fore, u['arm' + s], 0, -0.29);
    u['arm' + s].rotation.z = sgn * 0.07;
  }
  g.userData = u; g.scale.setScalar(f.h);
  return g;
}

/** How far below the hip the sole of a foot is, for a thigh swung by a and a knee bent by k. */
const reach = (a, k) => 0.4 * Math.cos(a) + 0.5 * Math.cos(a - k);

/** One moment of a walk; p runs through 2π for every two steps. Returns how far the hips drop. */
export function poseWalk(u, p) {
  const f = u.fig, A = 0.4 * f.stride;
  let drop = 9;
  for (const [s, ph] of [['L', 0], ['R', Math.PI]]) {
    const q = p + ph, fwd = 0.08 + A * Math.sin(q);                                  // thigh, forwards positive
    const knee = 0.07 + 0.95 * Math.pow(Math.max(0, Math.cos(q + 0.6)), 1.6);        // bends as the leg comes through
    u['leg' + s].rotation.x = -fwd; u['shin' + s].rotation.x = knee;
    drop = Math.min(drop, 0.9 - reach(fwd, knee));
    const sw = Math.sin(q + Math.PI) * 0.36 * f.swing * (s === 'R' && f.tote ? 0.35 : 1);     // arms go against the legs
    u['arm' + s].rotation.x = -0.03 - sw; u['fore' + s].rotation.x = -(0.16 + 0.34 * Math.max(0, sw) + 0.1 * f.swing);
  }
  u.body.rotation.y = Math.sin(p) * 0.05; u.body.rotation.z = Math.cos(p) * 0.012;
  return drop;
}

/** Someone standing about: weight on one leg, arms loose, now and then a hand raised to a phone or mid-gesture. */
export function poseStand(u, sd) {
  const rr = rng(sd * 31 + 500), f = u.fig, side = rr() > 0.5 ? 1 : -1;
  u.legL.rotation.x = side > 0 ? -0.1 - rr() * 0.08 : 0.02; u.legR.rotation.x = side > 0 ? 0.02 : -0.1 - rr() * 0.08;
  u.shinL.rotation.x = side > 0 ? 0.2 + rr() * 0.1 : 0.03; u.shinR.rotation.x = side > 0 ? 0.03 : 0.2 + rr() * 0.1;
  u.legL.rotation.z = -0.03; u.legR.rotation.z = 0.03;
  u.armL.rotation.x = (rr() - 0.5) * 0.16; u.armR.rotation.x = (rr() - 0.5) * 0.16;
  u.foreL.rotation.x = -0.12 - rr() * 0.2; u.foreR.rotation.x = -0.12 - rr() * 0.2;
  const kind = rr();
  if (kind < 0.3 && !f.tote) { u.armR.rotation.x = -0.28; u.armR.rotation.z = -0.1; u.foreR.rotation.x = -1.95; u.body.rotation.x = 0.03; }      // looking at a phone
  else if (kind < 0.5) { u.armL.rotation.x = -0.35; u.foreL.rotation.x = -1.1; }                                                               // talking with a hand
  else if (kind < 0.62) { u.armL.rotation.x = 0.25; u.foreL.rotation.x = -0.5; u.armR.rotation.x = 0.25; u.foreR.rotation.x = -0.5; }          // hands behind
  u.body.rotation.y = (rr() - 0.5) * 0.2;
  return 0.9 - Math.max(reach(-u.legL.rotation.x, u.shinL.rotation.x), reach(-u.legR.rotation.x, u.shinR.rotation.x));
}

// ---- cars --------------------------------------------------------------------------------------------------
// Each kind is a list of sections from nose to tail: [x, underside, half width, waist line, top, half width at the top].
// Where the top rises above the waist there are windows; in front of that it is the bonnet, behind it the boot.
const KINDS = {
  hatch: {
    keys: [[2.14, 0.30, 0.56, 0.54, 0.63, 0.46], [2.08, 0.21, 0.76, 0.62, 0.71, 0.62], [1.94, 0.18, 0.85, 0.67, 0.76, 0.69], [1.66, 0.17, 0.89, 0.73, 0.82, 0.73],
      [1.2, 0.17, 0.895, 0.8, 0.89, 0.74], [0.92, 0.17, 0.895, 0.84, 0.93, 0.73], [0.18, 0.17, 0.895, 0.88, 1.43, 0.6], [-0.45, 0.17, 0.895, 0.89, 1.46, 0.6],
      [-1.32, 0.17, 0.895, 0.92, 1.42, 0.59], [-1.9, 0.17, 0.885, 0.96, 1.05, 0.72], [-2.06, 0.2, 0.84, 0.82, 0.9, 0.68], [-2.13, 0.28, 0.68, 0.64, 0.72, 0.54]],
    screen: [0.18, 0.92], back: [-1.9, -1.32], side: [-1.32, 0.92], pillars: [[-0.36, -0.28]], axles: [1.32, -1.3], wheel: 0.32,
  },
  saloon: {
    keys: [[2.35, 0.30, 0.58, 0.54, 0.63, 0.48], [2.29, 0.21, 0.78, 0.62, 0.71, 0.64], [2.14, 0.18, 0.87, 0.67, 0.76, 0.71], [1.85, 0.17, 0.91, 0.73, 0.82, 0.75],
      [1.3, 0.17, 0.915, 0.8, 0.89, 0.76], [0.95, 0.17, 0.915, 0.84, 0.93, 0.75], [0.15, 0.17, 0.915, 0.88, 1.41, 0.6], [-0.5, 0.17, 0.915, 0.89, 1.44, 0.6],
      [-1.05, 0.17, 0.915, 0.91, 1.4, 0.59], [-1.75, 0.17, 0.915, 0.94, 1.04, 0.72], [-2.2, 0.18, 0.9, 0.93, 1.02, 0.72], [-2.3, 0.21, 0.84, 0.8, 0.9, 0.66], [-2.36, 0.28, 0.68, 0.62, 0.72, 0.54]],
    screen: [0.15, 0.95], back: [-1.75, -1.05], side: [-1.05, 0.95], pillars: [[-0.38, -0.3]], axles: [1.48, -1.38], wheel: 0.32,
  },
  suv: {
    keys: [[2.3, 0.36, 0.6, 0.66, 0.76, 0.5], [2.24, 0.27, 0.8, 0.74, 0.84, 0.66], [2.1, 0.24, 0.89, 0.8, 0.9, 0.74], [1.8, 0.23, 0.93, 0.86, 0.96, 0.78],
      [1.25, 0.23, 0.94, 0.94, 1.03, 0.79], [0.98, 0.23, 0.94, 0.98, 1.07, 0.78], [0.3, 0.23, 0.94, 1.02, 1.62, 0.64], [-0.6, 0.23, 0.94, 1.03, 1.66, 0.64],
      [-1.6, 0.23, 0.94, 1.06, 1.63, 0.63], [-2.1, 0.23, 0.93, 1.1, 1.2, 0.76], [-2.24, 0.26, 0.88, 0.94, 1.03, 0.72], [-2.3, 0.34, 0.72, 0.74, 0.83, 0.58]],
    screen: [0.3, 0.98], back: [-2.1, -1.6], side: [-1.6, 0.98], pillars: [[-0.3, -0.22], [-1.3, -1.22]], axles: [1.42, -1.36], wheel: 0.36, clad: true,
  },
  van: {
    keys: [[2.45, 0.36, 0.62, 0.7, 0.8, 0.52], [2.4, 0.26, 0.84, 0.8, 0.9, 0.7], [2.26, 0.23, 0.93, 0.88, 0.98, 0.78], [2.0, 0.22, 0.96, 0.98, 1.07, 0.8],
      [1.7, 0.22, 0.97, 1.05, 1.14, 0.8], [1.05, 0.22, 0.97, 1.08, 1.86, 0.8], [0, 0.22, 0.97, 1.08, 1.92, 0.82], [-2.3, 0.22, 0.97, 1.08, 1.92, 0.82],
      [-2.42, 0.24, 0.95, 1.08, 1.88, 0.8], [-2.45, 0.3, 0.9, 1.05, 1.8, 0.74]],
    screen: [1.05, 1.7], back: null, side: [0.35, 1.7], pillars: [], axles: [1.55, -1.45], wheel: 0.34,
  },
};
export const CAR_KINDS = Object.keys(KINDS);

const DARK = new THREE.Color(0.022, 0.024, 0.027), TYRE = new THREE.Color(0.02, 0.02, 0.021), RIM = new THREE.Color(0.62, 0.63, 0.65);
const LAMP = new THREE.Color(0.95, 0.95, 0.9), TAIL = new THREE.Color(0.5, 0.02, 0.02), WHITE = new THREE.Color(1, 1, 1), PLATE_F = new THREE.Color(0.92, 0.92, 0.9), PLATE_R = new THREE.Color(0.9, 0.72, 0.08);

/** A car as three geometries: painted body (white, tinted per car), glass, and the dark and bright fittings. */
export function makeCar(kind = 'hatch', fine = true) {
  const K = KINDS[kind], paint = new MeshBuilder(), glass = new MeshBuilder(), trim = new MeshBuilder();
  // sections: the listed ones, plus one at every place a window starts or stops
  const keys = K.keys.map((k) => k.slice());
  const at = (x) => {
    for (let i = 0; i < keys.length - 1; i++) if (x <= keys[i][0] && x >= keys[i + 1][0]) { const a = keys[i], b = keys[i + 1], t = (a[0] - x) / (a[0] - b[0] || 1); return a.map((v, j) => v + (b[j] - v) * t); }
    return keys[keys.length - 1].slice();
  };
  // More sections between the listed ones, on a smooth curve through them, so the body has no flat facets. A value
  // never leaves the range of the two sections it lies between, so a windscreen cannot dip before it rises.
  if (fine) {
    const src = keys.map((k) => k.slice()), out = [];
    for (let i = 0; i < src.length - 1; i++) {
      const p0 = src[Math.max(0, i - 1)], p1 = src[i], p2 = src[i + 1], p3 = src[Math.min(src.length - 1, i + 2)];
      const n = Math.abs(p1[0] - p2[0]) > 0.3 ? 3 : Math.abs(p1[0] - p2[0]) > 0.1 ? 2 : 1;
      for (let j = 0; j < n; j++) {
        const t = j / n;
        out.push(p1.map((v, q) => {
          if (j === 0) return v;
          if (q === 0) return v + (p2[0] - v) * t;
          // Catmull-Rom over uneven spacing, by x
          const x = p1[0] + (p2[0] - p1[0]) * t, h = p2[0] - p1[0];
          const m1 = (p2[q] - p0[q]) / ((p2[0] - p0[0]) || 1) * h, m2 = (p3[q] - p1[q]) / ((p3[0] - p1[0]) || 1) * h;
          const t2 = t * t, t3 = t2 * t, y = (2 * t3 - 3 * t2 + 1) * p1[q] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2[q] + (t3 - t2) * m2;
          return Math.min(Math.max(y, Math.min(p1[q], p2[q])), Math.max(p1[q], p2[q]));
        }));
      }
    }
    out.push(src[src.length - 1]);
    keys.length = 0; keys.push(...out);
  }
  for (const x of [...K.side, ...K.pillars.flat()]) if (!keys.some((k) => Math.abs(k[0] - x) < 0.012)) { const s = at(x); keys.splice(keys.findIndex((k) => k[0] < x), 0, s); }
  const half = ([x, yb, w, belt, top, wt]) => [[x, yb, 0], [x, yb, w - 0.12], [x, yb + 0.08, w - 0.02], [x, yb + (belt - yb) * 0.5, w], [x, belt - 0.04, w - 0.012],
    [x, belt, w - 0.05], [x, top - 0.055, wt + 0.035], [x, top - 0.008, wt - 0.04], [x, top + 0.012, wt * 0.5], [x, top + 0.02, 0]];
  const rows = keys.map((k) => { const h = half(k); return [...h, ...h.slice(1, 9).reverse().map(([x, y, z]) => [x, y, -z])]; });
  const sk = skin(rows, true), inside = (x, r) => r && x > r[0] && x < r[1];
  const xN = keys[0][0], xT = keys[keys.length - 1][0];
  for (let i = 0; i < rows.length - 1; i++) {
    const xm = (keys[i][0] + keys[i + 1][0]) / 2;
    for (let k = 0; k < 18; k++) {
      const band = k < 9 ? k : 17 - k;
      let b = paint, col = WHITE;
      if (band === 0) { b = trim; col = DARK; }
      else if (band === 5 && inside(xm, K.side)) { if (K.pillars.some((p) => inside(xm, p))) { b = trim; col = DARK; } else b = glass; }
      else if ((band === 7 || band === 8) && (inside(xm, K.screen) || inside(xm, K.back))) b = glass;
      else if ((band === 3 || band === 4) && xm > xN - 0.22) { b = trim; col = LAMP; }
      else if ((band === 3 || band === 4) && xm < xT + 0.24) { b = trim; col = TAIL; }
      else if ((band === 1 && K.clad) || ((band === 1 || band === 2) && (xm > xN - 0.07 || xm < xT + 0.08))) { b = trim; col = DARK; }
      patch(b, rows, sk, i, k, col);
    }
  }
  // the nose and the tail
  const cap = (row, nx, b, col) => {
    let cy = 0; for (const p of row) cy += p[1] / row.length;
    const base = b.p.length / 3; if (!b.col) b.col = new Array(base * 3).fill(1);
    b.p.push(row[0][0], cy, 0); b.n.push(nx, 0, 0); b.uv.push(0, 0); b.col.push(col.r, col.g, col.b);
    for (const p of row) { b.p.push(p[0], p[1], p[2]); b.n.push(nx, 0, 0); b.uv.push(0, 0); b.col.push(col.r, col.g, col.b); }
    for (let k = 0; k < row.length; k++) { const a = base + 1 + k, c = base + 1 + (k + 1) % row.length; if (nx > 0) b.idx.push(base, c, a); else b.idx.push(base, a, c); }
  };
  const first = rows[0], last = rows[rows.length - 1], kf = keys[0], kl = keys[keys.length - 1];
  cap(first, 1, trim, DARK); cap(last, -1, paint, WHITE);
  const quadX = (b, x, y0, y1, z0, z1, nx, col) => { const s = b.p.length / 3; if (!b.col) b.col = new Array(s * 3).fill(1); for (const [y, z] of [[y0, z0], [y0, z1], [y1, z1], [y1, z0]]) { b.p.push(x, y, z); b.n.push(nx, 0, 0); b.uv.push(0, 0); b.col.push(col.r, col.g, col.b); } if (nx > 0) b.idx.push(s, s + 2, s + 1, s, s + 3, s + 2); else b.idx.push(s, s + 1, s + 2, s, s + 2, s + 3); };
  quadX(trim, kf[0] + 0.006, kf[1] + 0.05, kf[1] + 0.16, -0.26, 0.26, 1, PLATE_F);
  quadX(trim, kl[0] - 0.006, kl[1] + 0.16, kl[1] + 0.27, -0.26, 0.26, -1, PLATE_R);
  // wing mirrors
  const cowl = K.screen[1], kc = at(cowl - 0.14);
  for (const s of [-1, 1]) { trim.box(cowl - 0.2, kc[3] + 0.02, Math.min(s * (kc[2] - 0.06), s * (kc[2] + 0.15)), cowl - 0.12, kc[3] + 0.13, Math.max(s * (kc[2] - 0.06), s * (kc[2] + 0.15)), DARK); }
  if (fine) {
    // door seams, handles, a dark line under the windows, the grille's bars, fog lamps, an aerial, an exhaust
    const sideAt = (x, y) => { const k = at(x), mid = k[1] + (k[3] - k[1]) * 0.5; return y >= mid ? k[2] - 0.012 * Math.min(1, (y - mid) / Math.max(0.01, k[3] - 0.04 - mid)) : k[2] - 0.02 * Math.min(1, (mid - y) / Math.max(0.01, mid - k[1] - 0.08)); };
    const xb = (K.pillars[0] ? (K.pillars[0][0] + K.pillars[0][1]) / 2 : cowl - 1.25), doors = kind === 'van' ? [cowl - 0.25, cowl - 1.4] : [cowl - 0.12, xb, xb - (kind === 'suv' ? 0.98 : 0.95)];
    for (const sgn of [-1, 1]) {
      for (const x of doors) { const k = at(x); for (let j = 0; j < 4; j++) { const y0 = k[1] + 0.1 + (k[3] - k[1] - 0.14) * j / 4, y1 = k[1] + 0.1 + (k[3] - k[1] - 0.14) * (j + 1) / 4, z = Math.max(sideAt(x, y0), sideAt(x, y1)) + 0.004; trim.box(x - 0.006, y0, Math.min(sgn * (z - 0.02), sgn * z), x + 0.006, y1, Math.max(sgn * (z - 0.02), sgn * z), DARK); } }
      for (let d = 0; d < doors.length - 1; d++) { const x = doors[d + 1] + 0.16, k = at(x), y = k[3] - 0.13, z = sideAt(x, y) + 0.012; trim.box(x - 0.08, y - 0.014, Math.min(sgn * (z - 0.03), sgn * z), x + 0.08, y + 0.014, Math.max(sgn * (z - 0.03), sgn * z), kind === 'van' ? DARK : RIM); }
    }
    for (const sgn of [-1, 1]) quadX(trim, kf[0] + 0.004, kf[1] + 0.02, kf[1] + 0.07, sgn > 0 ? 0.28 : -0.42, sgn > 0 ? 0.42 : -0.28, 1, LAMP);   // fog lamps
    // grille bars and a badge on the nose
    for (let j = 0; j < 3; j++) quadX(trim, kf[0] + 0.004, kf[1] + 0.18 + j * 0.035, kf[1] + 0.192 + j * 0.035, -kf[2] * 0.72, kf[2] * 0.72, 1, RIM);
    quadX(trim, kf[0] + 0.007, kf[3] - 0.01, kf[3] + 0.05, -0.05, 0.05, 1, RIM);
    // aerial on the roof, exhaust under the tail
    if (K.back) { const kr = at(K.back[1] + 0.25); trim.box(K.back[1] + 0.12, kr[4] + 0.012, -0.022, K.back[1] + 0.34, kr[4] + 0.06, 0.022, DARK); }
    trim.box(xT - 0.03, kl[1] - 0.02, 0.38, xT + 0.12, kl[1] + 0.035, 0.46, RIM);
  }
  // wheels in their arches
  const R0 = K.wheel, seg = fine ? 22 : 10;
  const ring = (b, x, z, sgn, r0, r1, col, a0 = 0, a1 = Math.PI * 2, n = seg) => {
    const s = b.p.length / 3; if (!b.col) b.col = new Array(s * 3).fill(1);
    for (let j = 0; j <= n; j++) { const a = a0 + (a1 - a0) * j / n, c = Math.cos(a), sn = Math.sin(a); for (const r of [r0, r1]) { b.p.push(x + c * r, R0 + sn * r, z); b.n.push(0, 0, sgn); b.uv.push(0, 0); b.col.push(col.r, col.g, col.b); } }
    for (let j = 0; j < n; j++) { const q = s + j * 2; if (sgn > 0) b.idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); else b.idx.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); }
  };
  const tyreProfile = [[R0 * 0.6, -0.1], [R0 * 0.94, -0.105], [R0, -0.07], [R0, 0.07], [R0 * 0.94, 0.105], [R0 * 0.6, 0.1]].map(([r, y]) => new THREE.Vector2(r, y));
  const tyre = new THREE.LatheGeometry(tyreProfile, seg);
  for (const xa of K.axles) {
    const w = at(xa)[2];
    for (const s of [-1, 1]) {
      const zc = s * (w - 0.085);
      ring(trim, xa, s * (w + 0.004), s, 0, R0 * 1.19, DARK, -0.3, Math.PI + 0.3, Math.max(8, seg >> 1));        // the shadowed arch
      trim.geo(tyre, new THREE.Matrix4().makeTranslation(xa, R0, zc).multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2)), TYRE);
      ring(trim, xa, zc + s * 0.094, s, 0, R0 * 0.63, fine ? DARK : RIM);
      if (fine) {
        ring(trim, xa, zc + s * 0.1, s, R0 * 0.55, R0 * 0.64, RIM); ring(trim, xa, zc + s * 0.1, s, 0, R0 * 0.16, RIM);
        for (let j = 0; j < 5; j++) { const a = j * Math.PI * 2 / 5 + 0.3; ring(trim, xa, zc + s * 0.1, s, R0 * 0.12, R0 * 0.58, RIM, a - 0.16, a + 0.16, 2); }
      }
    }
  }
  tyre.dispose();
  return { paint: paint.build(), glass: glass.build(), trim: trim.build(), length: kf[0] - kl[0] };
}

// ---- birds -------------------------------------------------------------------------------------------------
/** Gulls: a body and two wings that bend at the wrist. They fly in loose flocks over the estate, flapping and gliding. */
export function makeBirds({ flocks = 3, low = false } = {}) {
  const mat = new THREE.MeshStandardNodeMaterial({ roughness: 0.8, vertexColors: true, side: THREE.DoubleSide });
  const white = C(0xe6e4de), grey = C(0xa9afb8), tip = C(0x1c1d20), beak = C(0xd9a42a);
  const body = new MeshBuilder();
  const along = new THREE.Matrix4().makeRotationX(Math.PI / 2);              // the body lies along z, head first
  tube(body, [[0, -0.3, 0, 0.012, 0.006, white], [0, -0.2, -0.005, 0.07, 0.012, white], [0, -0.1, 0, 0.05, 0.045, white], [0, 0.02, 0.01, 0.075, 0.07, white], [0, 0.13, 0.005, 0.065, 0.06, white],
    [0, 0.2, -0.015, 0.04, 0.04, white], [0, 0.245, -0.02, 0.036, 0.036, white], [0, 0.275, -0.012, 0.018, 0.017, beak], [0, 0.32, 0, 0.006, 0.006, beak]], 8, along);
  const wing = (b, pts, cols) => {      // a flat blade, slightly raised along its middle
    const s = b.p.length / 3; if (!b.col) b.col = new Array(s * 3).fill(1);
    pts.forEach(([x, z], i) => { b.p.push(x, 0, z); b.n.push(0, 1, 0); b.uv.push(0, 0); b.col.push(cols[i].r, cols[i].g, cols[i].b); });
    for (let i = 1; i < pts.length - 1; i++) b.idx.push(s, s + i + 1, s + i);
  };
  const inner = new MeshBuilder(), outer = new MeshBuilder();
  wing(inner, [[0, 0.11], [0.36, 0.13], [0.36, -0.07], [0, -0.1]], [grey, grey, grey, grey]);
  wing(outer, [[0, 0.13], [0.2, 0.09], [0.4, -0.02], [0.39, -0.06], [0.18, -0.08], [0, -0.07]], [grey, grey, tip, tip, grey, grey]);
  const gBody = body.build(), gIn = inner.build(), gOut = outer.build();
  const group = new THREE.Group(), birds = [];
  const R = rng(4242);
  const mk = (size) => {
    const g = new THREE.Group(), b = new THREE.Mesh(gBody, mat); g.add(b);
    const u = {};
    for (const [s, sgn] of [['L', -1], ['R', 1]]) {
      const a = new THREE.Group(); a.position.set(sgn * 0.05, 0.03, 0.03); a.scale.x = sgn;
      const mi = new THREE.Mesh(gIn, mat), mo = new THREE.Mesh(gOut, mat); mo.position.x = 0.36; mi.add(mo); a.add(mi); g.add(a);
      u['in' + s] = mi; u['out' + s] = mo;
    }
    g.traverse((c) => { c.castShadow = false; c.receiveShadow = false; c.frustumCulled = false; });
    g.scale.setScalar(size); g.userData = u; group.add(g);
    return g;
  };
  // Each flock goes round a wide loop; a couple of birds on their own circle low over the water garden.
  const tracks = [];
  for (let f = 0; f < flocks; f++) tracks.push({ cx: (R() - 0.5) * 50, cz: (R() - 0.5) * 60, rx: 95 + R() * 70, rz: 90 + R() * 70, w: (0.075 + R() * 0.03) * (f % 2 ? -1 : 1), w2: 1.31 + R() * 0.3, ph: R() * 6.28, y: 70 + f * 6 + R() * 5, n: low ? 4 : 8 + Math.floor(R() * 5), spread: 10 });
  tracks.push({ cx: 0, cz: 4, rx: 13, rz: 38, w: 0.24, w2: 1, ph: 1.2, y: 22, n: 1, spread: 0 }, { cx: 0, cz: -2, rx: 12, rz: 30, w: -0.2, w2: 1, ph: 4.0, y: 36, n: low ? 1 : 2, spread: 3 });
  for (const t of tracks) for (let i = 0; i < t.n; i++) {
    birds.push({ m: mk(1.15 + R() * 0.25), t, lag: i * (0.55 + R() * 0.5), ox: (R() - 0.5) * t.spread * 2, oy: (R() - 0.5) * t.spread * 0.7, oz: (R() - 0.5) * t.spread * 2, f: 2.6 + R() * 0.7, ph: R() * 6.28, gl: R() * 6.28 });
  }
  const P = new THREE.Vector3(), Q = new THREE.Vector3(), Q2 = new THREE.Vector3();
  const where = (b, time, out) => {
    const t = b.t, s = time - b.lag, a = s * t.w + t.ph;
    return out.set(t.cx + Math.sin(a) * t.rx + b.ox + Math.sin(s * 0.31 + b.ph) * 1.6, t.y + b.oy + Math.sin(a * 0.7 + b.ph) * 5 + Math.sin(s * 0.47 + b.gl) * 0.8, t.cz + Math.cos(a * t.w2) * t.rz + b.oz + Math.cos(s * 0.27 + b.ph) * 1.6);
  };
  const update = (time) => {
    for (const b of birds) {
      where(b, time, P); where(b, time + 0.12, Q); where(b, time + 0.6, Q2);
      const hx = Q.x - P.x, hy = Q.y - P.y, hz = Q.z - P.z, yaw = Math.atan2(hx, hz), yaw2 = Math.atan2(Q2.x - Q.x, Q2.z - Q.z);
      let turn = yaw2 - yaw; if (turn > Math.PI) turn -= Math.PI * 2; if (turn < -Math.PI) turn += Math.PI * 2;
      b.m.position.copy(P);
      b.m.rotation.set(-Math.atan2(hy, Math.hypot(hx, hz)) * 0.8, yaw, Math.max(-0.7, Math.min(0.7, -turn * 3.2)), 'YXZ');
      // flap for a while, then hold the wings out and glide
      const g = Math.sin(time * 0.33 + b.gl) + Math.sin(time * 0.19 + b.ph) * 0.6, power = Math.min(1, Math.max(0.06, 0.5 - g * 1.4));
      const a = time * b.f * Math.PI * 2 + b.ph, up = Math.sin(a) * 0.62 * power + 0.1 + (1 - power) * 0.12, bend = Math.sin(a - 1.0) * 0.5 * power - 0.2 + power * 0.05;
      const u = b.m.userData;
      u.inL.rotation.z = up; u.inR.rotation.z = up; u.outL.rotation.z = bend; u.outR.rotation.z = bend;
      b.m.position.y += -Math.sin(a) * 0.05 * power;
    }
  };
  return { group, update, material: mat };
}
