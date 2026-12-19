import * as THREE from 'three/webgpu';
import { CEIL_H, FLOOR_H, PLATE_W, PLATE_D, INSET, floorY, roomOf } from './data.js';
import { layout, turn, footprint } from './layout.js';
import { MeshBuilder } from './util.js';
import * as T from './tex.js';
import { surface } from './surfaces.js';

// Builds a furnished 3D model of an apartment template from the same plan
// data the drawing uses. It serves three views: the walk-through, the
// furnished plan (seen from above with the ceiling off) and room thumbnails.

export const EYE = 1.5;
const HW = PLATE_W / 2, HD = PLATE_D / 2;

function makeMaterials(SF) {
  const rep = (t, w, h = w) => { t.repeat.set(1 / w, 1 / h); return t; };
  const s = (color, roughness = 0.9, extra = {}) => new THREE.MeshStandardNodeMaterial({ color, roughness, ...extra });
  return {
    wall: s(0xf1ede6, 0.95), ceil: s(0xfaf8f4, 1),
    oak: surface(s(0xffffff, 1), SF.oak),
    tile: s(0xffffff, 0.3, { map: rep(T.tile(), 1.2) }),
    deck: s(0xffffff, 0.7, { map: rep(T.tile([150, 142, 132], 93), 1.2) }),
    stone: surface(s(0xffffff, 1), SF.stone),
    metal: s(0x3f3936, 0.45, { metalness: 0.5 }),
    glass: s(0xd4e6e8, 0.03, { transparent: true, opacity: 0.13, depthWrite: false, envMapIntensity: 1.2 }),
    fabric: s(0xb3a99b, 1), fabric2: s(0xcfc6b8, 1), accent: s(0x8f80c9, 1), sage: s(0xa7b39c, 1),
    wood: s(0xb48d62, 0.55), dark: s(0x4a3d33, 0.6), white: s(0xf3f1ed, 0.45), cab: s(0x71675e, 0.55),
    quartz: s(0xffffff, 0.25, { map: T.quartz() }), ceramic: s(0xfbfbf9, 0.12), chrome: s(0xd5d9db, 0.18, { metalness: 1 }),
    mirror: s(0xe3eaec, 0.04, { metalness: 1 }), green: s(0x55803a, 1), bedding: s(0xf6f3ee, 1), linen: s(0xe6dfd2, 1),
    screen: s(0x0b0c0e, 0.2), shade: s(0xfff3dc, 0.9, { emissive: 0xffe2b0, emissiveIntensity: 0.9 }),
    rugSand: s(0xffffff, 1, { map: rep(T.weave('#d9cdb8', 131), 0.5) }),
    rugIris: s(0xffffff, 1, { map: rep(T.weave('#a79dc8', 132), 0.5) }),
    rugStone: s(0xffffff, 1, { map: rep(T.weave('#b8b0a3', 133), 0.5) }),
    pot: s(0x5b524b, 0.6, { metalness: 0.3 }), head: s(0xb9ae9e, 1), door: s(0x6e523c, 0.55),
    btile: s(0xffffff, 0.35, { map: rep(T.tile([190, 192, 184], 97, 'rgba(150,150,142,0.45)'), 1.2, 1.2) }),
    art: s(0xffffff, 0.9, { map: T.art() }),
    spot: new THREE.MeshBasicNodeMaterial({ color: 0xfff6e4 }),
    cap: new THREE.MeshBasicNodeMaterial({ color: 0x2a2523 }),
    shadow: new THREE.MeshBasicNodeMaterial({ map: T.softRect(), transparent: true, depthWrite: false, opacity: 0.42, toneMapped: false }),
  };
}

// --- furniture ---------------------------------------------------------------
const ico = new THREE.IcosahedronGeometry(1, 1);

function emitter(B, f) {
  const r = f.r || 0;
  const m4 = new THREE.Matrix4();
  return {
    box(mat, x0, y0, z0, x1, y1, z1) {
      const [ax, az] = turn(r, x0, z0), [bx, bz] = turn(r, x1, z1);
      B[mat].box(f.x + Math.min(ax, bx), y0, f.z + Math.min(az, bz), f.x + Math.max(ax, bx), y1, f.z + Math.max(az, bz));
    },
    cyl(mat, x, z, rad, y0, y1, seg = 18, radTop = rad) {
      const [wx, wz] = turn(r, x, z);
      const g = new THREE.CylinderGeometry(radTop, rad, y1 - y0, seg);
      B[mat].geo(g, m4.makeTranslation(f.x + wx, (y0 + y1) / 2, f.z + wz));
      g.dispose();
    },
    face(mat, x0, y0, x1, y1, z, u0, u1) {
      const [ax, az] = turn(r, x0, z), [bx, bz] = turn(r, x1, z), [nx, nz] = turn(r, 0, 1);
      B[mat]._quad([f.x + ax, y0, f.z + az], [f.x + bx, y0, f.z + bz], [f.x + bx, y1, f.z + bz], [f.x + ax, y1, f.z + az], [nx, 0, nz], [u0, 0, u1, 0, u1, 1, u0, 1]);
    },
    blob(mat, x, y, z, sx, sy = sx, sz = sx) {
      const [wx, wz] = turn(r, x, z);
      B[mat].geo(ico, m4.compose(new THREE.Vector3(f.x + wx, y, f.z + wz), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz)));
    },
  };
}

const FURN = {
  rug(e, f) { e.box({ sand: 'rugSand', iris: 'rugIris', stone: 'rugStone' }[f.c] || 'rugSand', -f.w / 2, 0, -f.d / 2, f.w / 2, 0.012, f.d / 2); },
  sofa(e, f, seat = 'fabric') {
    const w = f.w, d = 0.95, h = w / 2, k = d / 2;
    e.box(seat, -h, 0.12, -k, h, 0.42, k);
    e.box(seat, -h, 0.42, -k, h, 0.82, -k + 0.22);
    e.box(seat, -h, 0.42, -k + 0.22, -h + 0.18, 0.64, k); e.box(seat, h - 0.18, 0.42, -k + 0.22, h, 0.64, k);
    const n = Math.max(1, Math.round((w - 0.36) / 0.78)), cw = (w - 0.36) / n;
    for (let i = 0; i < n; i++) {
      const x0 = -h + 0.18 + i * cw;
      e.box('fabric2', x0 + 0.015, 0.42, -k + 0.24, x0 + cw - 0.015, 0.56, k - 0.02);
      e.box('fabric2', x0 + 0.03, 0.56, -k + 0.22, x0 + cw - 0.03, 0.88, -k + 0.4);
    }
    if (w > 1.2) { e.box('accent', -h + 0.22, 0.56, -k + 0.4, -h + 0.62, 0.92, -k + 0.52); e.box('sage', h - 0.62, 0.56, -k + 0.4, h - 0.22, 0.9, -k + 0.52); }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) e.box('dark', sx * (h - 0.1) - 0.025, 0, sz * (k - 0.1) - 0.025, sx * (h - 0.1) + 0.025, 0.12, sz * (k - 0.1) + 0.025);
  },
  armchair(e) { FURN.sofa(e, { w: 0.85 }, 'linen'); },
  coffee(e, f) {
    const h = f.w / 2, k = f.d / 2;
    e.box('wood', -h, 0.3, -k, h, 0.36, k);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) e.box('dark', sx * (h - 0.07) - 0.02, 0, sz * (k - 0.07) - 0.02, sx * (h - 0.07) + 0.02, 0.3, sz * (k - 0.07) + 0.02);
    e.box('linen', -0.14, 0.36, -0.2, 0.1, 0.4, 0.1); e.box('accent', -0.12, 0.4, -0.18, 0.08, 0.425, 0.08);
    e.cyl('ceramic', 0.08, 0.28, 0.12, 0.36, 0.42, 18, 0.16);
  },
  tv(e, f) {
    const h = f.w / 2;
    e.box('wood', -h, 0.14, -0.2, h, 0.5, 0.2); e.box('dark', -h + 0.03, 0, -0.17, h - 0.03, 0.14, 0.14);
    e.box('screen', -0.68, 0.78, -0.2, 0.68, 1.56, -0.16);
    e.cyl('ceramic', h - 0.25, 0, 0.07, 0.5, 0.74, 14, 0.04); e.box('linen', -h + 0.12, 0.5, -0.12, -h + 0.42, 0.56, 0.1);
  },
  lamp(e) {
    e.cyl('metal', 0, 0, 0.15, 0, 0.03); e.cyl('metal', 0, 0, 0.012, 0.03, 1.46, 6);
    e.cyl('shade', 0, 0, 0.2, 1.44, 1.74, 20, 0.16);
  },
  plant(e) {
    e.cyl('pot', 0, 0, 0.17, 0, 0.42, 16, 0.21); e.cyl('dark', 0, 0, 0.02, 0.42, 0.9, 6);
    e.blob('green', 0, 1.05, 0, 0.34, 0.4, 0.34); e.blob('green', 0.16, 1.32, 0.05, 0.24); e.blob('green', -0.14, 1.28, -0.1, 0.22); e.blob('green', 0.02, 1.52, 0.02, 0.2, 0.26, 0.2);
  },
  run(e, f) {
    const h = f.w / 2, k = 0.31, tall = Math.min(1.25, f.w * 0.3);
    e.box('cab', -h, 0, -k, -h + tall, 2.3, k);
    e.box('screen', -h + 0.32, 0.95, k, -h + 0.92, 1.5, k + 0.012);
    e.box('dark', -h + tall, 0, -k, h, 0.1, k - 0.06);
    e.box('cab', -h + tall, 0.1, -k, h, 0.88, k);
    e.box('quartz', -h + tall, 0.88, -k, h, 0.92, k + 0.02);
    e.box('quartz', -h + tall, 0.92, -k, h, 1.46, -k + 0.02);
    e.box('cab', -h + tall, 1.46, -k, h, 2.3, -k + 0.36);
    const mid = (-h + tall + h) / 2;
    e.box('screen', mid - 0.62, 0.92, -0.2, mid - 0.02, 0.926, 0.22);
    e.box('chrome', mid + 0.5, 0.905, -0.2, mid + 1.0, 0.925, 0.18); e.box('dark', mid + 0.53, 0.9, -0.17, mid + 0.97, 0.927, 0.15);
    e.cyl('chrome', mid + 0.75, -0.25, 0.014, 0.92, 1.2, 8);
  },
  island(e, f) {
    const h = f.w / 2, k = f.d / 2;
    e.box('dark', -h + 0.04, 0, -k + 0.04, h - 0.04, 0.1, k - 0.3);
    e.box('cab', -h, 0.1, -k, h, 0.88, k - 0.26);
    e.box('quartz', -h - 0.03, 0.88, -k - 0.03, h + 0.03, 0.93, k + 0.03);
    const n = f.w > 1.7 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const x = -h + (i + 0.5) * (f.w / n);
      e.cyl('linen', x, k + 0.22, 0.17, 0.62, 0.67); e.cyl('metal', x, k + 0.22, 0.015, 0.02, 0.62, 6); e.cyl('metal', x, k + 0.22, 0.15, 0, 0.02);
    }
    for (const x of [-h * 0.45, h * 0.45]) { e.cyl('shade', x, 0, 0.13, 1.62, 1.84, 18, 0.05); e.cyl('metal', x, 0, 0.004, 1.84, CEIL_H, 4); }
    e.cyl('ceramic', h * 0.5, -0.05, 0.13, 0.93, 0.99, 18, 0.17); e.blob('green', h * 0.5, 1.02, -0.05, 0.08);
  },
  dining(e, f) {
    const h = f.w / 2, k = f.d / 2;
    e.box('wood', -h, 0.71, -k, h, 0.75, k);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) e.box('wood', sx * (h - 0.08) - 0.03, 0, sz * (k - 0.1) - 0.03, sx * (h - 0.08) + 0.03, 0.71, sz * (k - 0.1) + 0.03);
    const per = f.n / 2;
    for (let i = 0; i < per; i++) {
      const z = -k + (i + 0.5) * (f.d / per);
      for (const sx of [-1, 1]) {
        const x = sx * (h + 0.16);
        e.box('linen', x - 0.21, 0.42, z - 0.21, x + 0.21, 0.47, z + 0.21);
        e.box('dark', x + sx * 0.17, 0.47, z - 0.21, x + sx * 0.21, 0.86, z + 0.21);
        for (const a of [-1, 1]) for (const b of [-1, 1]) e.box('dark', x + a * 0.18 - 0.015, 0, z + b * 0.18 - 0.015, x + a * 0.18 + 0.015, 0.42, z + b * 0.18 + 0.015);
      }
    }
    e.cyl('ceramic', 0, 0, 0.07, 0.75, 0.97, 14, 0.045); e.blob('green', 0, 1.1, 0, 0.14, 0.17, 0.14); e.blob('accent', 0.06, 1.18, 0.04, 0.06);
  },
  bed(e, f) {
    const w = f.w, d = f.d || 2.1, h = w / 2, k = d / 2;
    e.box('head', -h - 0.05, 0, -k, h + 0.05, 1.15, -k + 0.08);
    e.box('head', -h, 0.08, -k + 0.08, h, 0.3, k);
    e.box('bedding', -h + 0.02, 0.3, -k + 0.08, h - 0.02, 0.54, k - 0.02);
    e.box('linen', -h - 0.012, 0.36, -k + 0.78, h + 0.012, 0.585, k - 0.005);
    e.box(f.w > 1.7 ? 'accent' : 'sage', -h - 0.018, 0.38, k - 0.72, h + 0.018, 0.6, k - 0.22);
    const n = w > 1.3 ? 2 : 1, pw = w / n;
    for (let i = 0; i < n; i++) e.box('bedding', -h + i * pw + 0.08, 0.54, -k + 0.14, -h + (i + 1) * pw - 0.08, 0.68, -k + 0.58);
    if (n === 2) e.box('linen', -0.24, 0.6, -k + 0.5, 0.24, 0.72, -k + 0.72);
  },
  bedside(e) {
    e.box('wood', -0.22, 0.06, -0.22, 0.22, 0.5, 0.22); e.box('dark', -0.2, 0, -0.2, 0.2, 0.06, 0.2);
    e.cyl('ceramic', 0, 0, 0.05, 0.5, 0.68, 12); e.cyl('shade', 0, 0, 0.12, 0.68, 0.88, 16, 0.09);
  },
  wardrobe(e, f) {
    const h = f.w / 2, k = (f.d || 0.6) / 2;
    e.box('white', -h, 0, -k, h, 2.4, k);
    const n = Math.max(2, Math.round(f.w / 0.55));
    for (let i = 1; i < n; i++) e.box('dark', -h + i * f.w / n - 0.004, 0.05, k, -h + i * f.w / n + 0.004, 2.36, k + 0.004);
  },
  desk(e, f) {
    const h = f.w / 2;
    e.box('wood', -h, 0.72, -0.28, h, 0.75, 0.28);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) e.box('metal', sx * (h - 0.04) - 0.015, 0, sz * 0.24 - 0.015, sx * (h - 0.04) + 0.015, 0.72, sz * 0.24 + 0.015);
    e.box('screen', -0.17, 0.75, -0.2, 0.17, 0.765, 0.04); e.box('screen', -0.17, 0.765, -0.21, 0.17, 0.98, -0.195);
    e.cyl('metal', h - 0.16, -0.14, 0.05, 0.75, 0.77); e.cyl('shade', h - 0.16, -0.14, 0.07, 1.02, 1.14, 14, 0.04); e.cyl('metal', h - 0.16, -0.14, 0.006, 0.77, 1.02, 5);
    e.box('linen', -0.2, 0.44, 0.34, 0.2, 0.49, 0.74); e.box('dark', -0.2, 0.49, 0.7, 0.2, 0.88, 0.74);
    for (const a of [-1, 1]) for (const b of [0.38, 0.7]) e.box('dark', a * 0.17 - 0.015, 0, b - 0.015, a * 0.17 + 0.015, 0.44, b + 0.015);
  },
  tub(e, f) {
    const h = f.w / 2, k = 0.375;
    e.box('ceramic', -h, 0, -k, h, 0.56, k);
    e.box('tile', -h + 0.07, 0.5, -k + 0.07, h - 0.07, 0.563, k - 0.07);
    e.cyl('chrome', -h + 0.12, 0, 0.015, 0.56, 0.74, 8); e.box('chrome', -h + 0.1, 0.72, -0.02, -h + 0.28, 0.745, 0.02);
    e.box('glass', h - 0.85, 0.56, k - 0.02, h - 0.03, 2.0, k);
  },
  shower(e, f) {
    const h = f.w / 2, k = f.d / 2;
    e.box('ceramic', -h, 0, -k, h, 0.035, k);
    e.box('glass', -h + 0.02, 0.035, k - 0.02, h - 0.72, 2.05, k);
    e.box('chrome', -h + 0.02, 2.05, k - 0.025, h - 0.72, 2.07, k + 0.005);
    e.cyl('chrome', 0, -k + 0.06, 0.012, 1.0, 2.1, 8); e.cyl('chrome', 0, -k + 0.22, 0.11, 2.08, 2.1, 16);
    e.box('chrome', -0.012, 2.09, -k + 0.06, 0.012, 2.11, -k + 0.22);
  },
  vanity(e, f) {
    const h = f.w / 2, k = (f.d || 0.5) / 2;
    e.box('wood', -h, 0.36, -k, h, 0.82, k); e.box('quartz', -h, 0.82, -k, h, 0.86, k + 0.01);
    e.cyl('ceramic', 0, 0.02, 0.15, 0.86, 0.98, 20, 0.2);
    e.cyl('chrome', 0, -k + 0.07, 0.012, 0.86, 1.1, 8); e.box('chrome', -0.012, 1.08, -k + 0.07, 0.012, 1.1, -k + 0.2);
    e.box('mirror', -h + 0.04, 1.12, -k, h - 0.04, 1.95, -k + 0.02);
  },
  wc(e) {
    e.box('ceramic', -0.18, 0.12, -0.26, 0.18, 0.4, 0.26); e.box('ceramic', -0.19, 0.4, -0.24, 0.19, 0.43, 0.27);
    e.box('chrome', -0.12, 0.98, -0.28, 0.12, 1.12, -0.268);
  },
  console(e, f) {
    const h = f.w / 2;
    e.box('wood', -h, 0.78, -0.17, h, 0.82, 0.17);
    for (const sx of [-1, 1]) e.box('metal', sx * (h - 0.03) - 0.012, 0, -0.15, sx * (h - 0.03) + 0.012, 0.78, 0.15);
    e.cyl('ceramic', -h * 0.45, 0, 0.06, 0.82, 1.06, 14, 0.04); e.blob('green', -h * 0.45, 1.2, 0, 0.13, 0.18, 0.13);
    e.box('mirror', -0.36, 1.08, -0.172, 0.36, 1.84, -0.155);
    e.box('linen', h * 0.25, 0.82, -0.1, h * 0.7, 0.86, 0.08);
  },
  utilrun(e, f) {
    const h = f.w / 2, k = (f.d || 0.6) / 2;
    e.box('white', -h, 0, -k, 0, 2.3, k); e.box('dark', -h / 2 - 0.004, 0.05, k, -h / 2 + 0.004, 2.25, k + 0.004);
    e.box('white', 0, 0, -k, h, 0.9, k); e.box('quartz', 0, 0.9, -k, h, 0.94, k + 0.02);
    e.box('screen', h * 0.25, 0.25, k, h * 0.75, 0.7, k + 0.01);
    e.box('white', 0, 1.5, -k, h, 2.3, -k + 0.34);
  },
  outdoor(e) {
    e.cyl('metal', 0, 0, 0.32, 0.69, 0.715, 20); e.cyl('metal', 0, 0, 0.02, 0.02, 0.69, 6); e.cyl('metal', 0, 0, 0.2, 0, 0.02);
    for (const sx of [-1, 1]) {
      const x = sx * 0.63;
      e.box('linen', x - 0.2, 0.4, -0.2, x + 0.2, 0.45, 0.2); e.box('metal', x + sx * 0.17, 0.45, -0.2, x + sx * 0.2, 0.82, 0.2);
      for (const a of [-1, 1]) for (const b of [-1, 1]) e.box('metal', x + a * 0.18 - 0.012, 0, b * 0.18 - 0.012, x + a * 0.18 + 0.012, 0.4, b * 0.18 + 0.012);
    }
    e.cyl('ceramic', 0.05, 0.03, 0.05, 0.715, 0.8, 12);
  },
  art(e, f) {
    const h = f.w / 2, y0 = 1.32, y1 = y0 + f.w * 0.62, c = f.c || 0;
    e.box('dark', -h, y0, -0.03, h, y1, 0);
    e.face('art', -h + 0.035, y0 + 0.035, h - 0.035, y1 - 0.035, 0.002, c / 3, (c + 1) / 3);
  },
  planter(e, f) {
    const h = f.w / 2, k = f.d / 2;
    e.box('pot', -h, 0, -k, h, 0.46, k);
    const n = Math.max(2, Math.round(f.d / 0.4));
    for (let i = 0; i < n; i++) { const z = -k + (i + 0.5) * f.d / n; e.blob(i % 2 ? 'green' : 'sage', 0, 0.58 + (i % 2) * 0.05, z, 0.24, 0.26, 0.24); }
  },
};

// --- apartment shell -----------------------------------------------------------
function buildApartment(tpl, M) {
  const L = layout(tpl);
  const mk = () => Object.fromEntries(Object.keys(M).map((k) => [k, new MeshBuilder()]));
  const B = mk(), U = mk(), C = mk();

  // floors
  for (const room of tpl.rooms) {
    const mat = room.kind === 'bath' ? 'tile' : 'oak';
    for (const r of room.rects) B[mat].box(r[0], -0.12, r[1], r[2], 0, r[3], null, '-y');
  }
  const bal = tpl.balcony.rect;
  B.deck.box(bal[0], -0.06, bal[1], bal[2], 0, bal[3], null, '-y');
  B.metal.box(bal[0] - 0.02, -0.22, bal[1] - 0.02, bal[2] + 0.02, -0.06, bal[3]);
  // glass balustrade with a slim top rail
  const rail = (x0, z0, x1, z1) => { B.glass.box(x0, 0, z0, x1, 1.1, z1); B.metal.box(x0 - 0.01, 1.1, z0 - 0.01, x1 + 0.01, 1.13, z1 + 0.01); };
  rail(bal[0], bal[1], bal[2], bal[1] + 0.025); rail(bal[0], bal[1], bal[0] + 0.025, bal[3] - 0.3); rail(bal[2] - 0.025, bal[1], bal[2], bal[3] - 0.3);
  // slab and balcony above
  U.ceil.box(-0.3, CEIL_H, -0.3, tpl.w + 0.3, FLOOR_H - 0.25, tpl.d + 0.3, null, '+y');
  U.metal.box(bal[0] - 0.02, FLOOR_H - 0.22, bal[1] - 0.02, bal[2] + 0.02, FLOOR_H - 0.06, bal[3]);

  // One run of wall. Each side that faces a room gets a skirting board, or tiles in a bathroom.
  const wall = (T2, w, y0, y1, { grow = true, caps = false } = {}) => {
    const { axis, at, a, b, ext, out } = w;
    const gA = grow && !w.endA, gB = grow && !w.endB;
    const put = (target, mat, t0, t1, ga, gb, ya = y0, yb = y1) => {
      const a2 = a - ga, b2 = b + gb;
      if (axis === 'x') target[mat].box(t0, ya, a2, t1, yb, b2); else target[mat].box(a2, ya, t0, b2, yb, t1);
    };
    let fA, fB;
    if (!ext) {
      put(T2, 'wall', at - 0.05, at + 0.05, gA ? 0.05 : 0, gB ? 0.05 : 0);
      if (caps) put(C, 'cap', at - 0.05, at + 0.05, gA ? 0.05 : 0, gB ? 0.05 : 0, CEIL_H, CEIL_H + 0.03);
      fA = at - 0.05; fB = at + 0.05;
    } else {
      const inner = out < 0 ? [at - 0.02, at + 0.06] : [at - 0.06, at + 0.02];
      const outer = out < 0 ? [at - 0.3, at - 0.02] : [at + 0.02, at + 0.3];
      put(T2, 'wall', inner[0], inner[1], gA ? 0.05 : 0, gB ? 0.05 : 0);
      put(T2, 'stone', outer[0], outer[1], gA ? 0.3 : 0, gB ? 0.3 : 0);
      if (caps) put(C, 'cap', Math.min(inner[0], outer[0]), Math.max(inner[1], outer[1]), gA ? 0.3 : 0, gB ? 0.3 : 0, CEIL_H, CEIL_H + 0.03);
      if (out < 0) fB = at + 0.06; else fA = at - 0.06;
    }
    for (const [room, f, dir] of [[w.A, fA, -1], [w.B, fB, 1]]) {
      if (!room || f === undefined) continue;
      const t0 = Math.min(f, f + dir * 0.012), t1 = Math.max(f, f + dir * 0.012);
      if (room.kind === 'bath') put(T2, 'btile', t0, t1, 0, 0);
      else if (y0 === 0) put(T2, 'white', t0, t1, 0, 0, 0, 0.09);
    }
  };
  for (const w of L.walls) wall(B, w, 0, CEIL_H, { caps: true });

  const along = (target, mat, axis, at, t0, t1, a, b, y0, y1) => {
    if (axis === 'x') target[mat].box(at + t0, y0, a, at + t1, y1, b); else target[mat].box(a, y0, at + t0, b, y1, at + t1);
  };
  for (const o of L.openings) {
    if (o.kind === 'open') continue;
    if (o.kind === 'door' || o.kind === 'entrance') {
      wall(U, o, 2.1, CEIL_H, { grow: false });
      if (o.kind === 'entrance') { along(B, 'door', o.axis, o.at, -0.03, 0.03, o.a + 0.02, o.b - 0.02, 0, 2.08); continue; }
      const hinge = o.hinge === 'a' ? o.a + 0.03 : o.b - 0.03;
      const reach = o.into * 0.84;
      const p0 = Math.min(o.at, o.at + reach), p1 = Math.max(o.at, o.at + reach);
      if (o.axis === 'x') B.white.box(p0, 0, hinge - 0.02, p1, 2.06, hinge + 0.02); else B.white.box(hinge - 0.02, 0, p0, hinge + 0.02, 2.06, p1);
      continue;
    }
    // glazing
    wall(U, { ...o, ext: true }, 2.45, CEIL_H, { grow: false });
    along(B, 'glass', o.axis, o.at, -0.012, 0.012, o.a + 0.05, o.b - 0.05, 0.06, 2.4);
    along(B, 'metal', o.axis, o.at, -0.05, 0.05, o.a, o.b, 0, 0.06);
    along(B, 'metal', o.axis, o.at, -0.05, 0.05, o.a, o.b, 2.4, 2.45);
    const n = o.kind === 'slide' ? Math.max(2, Math.round((o.b - o.a) / 1.0)) : (o.b - o.a > 1.3 ? 2 : 1);
    for (let i = 0; i <= n; i++) {
      const p = o.a + (o.b - o.a) * i / n;
      along(B, 'metal', o.axis, o.at, -0.05, 0.05, Math.max(o.a, p - 0.03), Math.min(o.b, p + 0.03), 0.06, 2.4);
    }
    // sheer curtain stacked at one side
    along(B, 'bedding', o.axis, o.at, o.out < 0 ? 0.1 : -0.16, o.out < 0 ? 0.16 : -0.1, o.a - 0.05, o.a + 0.22, 0.03, 2.52);
  }

  // recessed downlights
  const disc = new THREE.CylinderGeometry(0.045, 0.045, 0.012, 14), m4 = new THREE.Matrix4();
  for (const room of tpl.rooms) for (const r of room.rects) {
    const w = r[2] - r[0], d = r[3] - r[1], nx = Math.max(1, Math.round(w / 1.9)), nz = Math.max(1, Math.round(d / 1.9));
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) U.spot.geo(disc, m4.makeTranslation(r[0] + (i + 0.5) * w / nx, CEIL_H - 0.004, r[1] + (j + 0.5) * d / nz));
  }

  // daylight spilling in from each window (no shadows, short reach)
  const lights = new THREE.Group();
  for (const o of L.openings) {
    if (o.kind !== 'window' && o.kind !== 'slide') continue;
    const mid = (o.a + o.b) / 2, inn = -o.out * 1.1, big = o.kind === 'slide';
    const p = new THREE.PointLight(0xfff3e0, big ? 2.0 : 1.1, big ? 9 : 6.5, 1.6);
    if (o.axis === 'x') p.position.set(o.at + inn, 2.15, mid); else p.position.set(mid, 2.15, o.at + inn);
    lights.add(p);
  }

  // furniture and contact shadows
  for (const f of tpl.furn) {
    FURN[f.t](emitter(B, f), f);
    if (f.t === 'rug' || f.t === 'lamp' || f.t === 'art') continue;
    const [x0, z0, x1, z1] = footprint(f), g = 0.16;
    const y = f.z < 0 ? 0.004 : 0.016;
    B.shadow.plane(x0 - g, z0 - g, x1 + g, z1 + g, y);
  }

  const toGroup = (set, cast = true) => {
    const g = new THREE.Group();
    for (const k of Object.keys(set)) {
      if (set[k].empty) continue;
      const m = new THREE.Mesh(set[k].build(), M[k]);
      const flat = k === 'shadow' || k === 'glass' || k === 'cap' || k === 'shade' || k === 'spot';
      m.castShadow = cast && !flat; m.receiveShadow = !flat;
      if (k === 'glass') m.renderOrder = 3; if (k === 'shadow') m.renderOrder = 1;
      g.add(m);
    }
    return g;
  };
  const group = new THREE.Group();
  const main = toGroup(B), upper = toGroup(U), caps = toGroup(C, false);
  caps.visible = false;
  group.add(main, upper, caps, lights);
  return { group, main, upper, caps, lights, links: L.links };
}

// --- public API -----------------------------------------------------------------
export class Interior {
  constructor(sunDir, SF) {
    this.scene = new THREE.Scene();
    this.M = makeMaterials(SF);
    this.holder = new THREE.Group();
    this.holder.matrixAutoUpdate = false;
    this.scene.add(this.holder);
    this.sunDir = sunDir.clone();
    this.sun = new THREE.DirectionalLight(0xfff0dc, 3.6);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const c = this.sun.shadow.camera; c.left = -12; c.right = 12; c.top = 12; c.bottom = -12; c.near = 1; c.far = 80;
    this.sun.shadow.bias = -0.0006; this.sun.shadow.normalBias = 0.03;
    this.scene.add(this.sun, this.sun.target);
    this.fill = new THREE.HemisphereLight(0xf4f7fb, 0xf1e4cf, 0.8);
    this.scene.add(this.fill);
    this.cache = {};
    this.current = null;
    this.tpl = null;
  }

  setEnvironment(tex) { this.scene.environment = tex; this.scene.environmentIntensity = 0.72; }

  use(tpl) {
    if (!this.cache[tpl.key]) this.cache[tpl.key] = buildApartment(tpl, this.M);
    if (this.current) this.holder.remove(this.current.group);
    this.current = this.cache[tpl.key];
    this.tpl = tpl;
    this.holder.add(this.current.group);
  }

  /** mode: 'tour' (ceiling on) or 'plan' (ceiling off, wall caps on). */
  setMode(mode) {
    this.current.upper.visible = mode === 'tour';
    this.current.caps.visible = mode === 'plan';
    this.current.lights.visible = mode === 'tour';
    this.fill.intensity = mode === 'plan' ? 0.7 : 0.8;
    this.M.shadow.opacity = mode === 'plan' ? 0.34 : 0.6;
  }

  _aimSun(dir) {
    const centre = new THREE.Vector3(this.tpl.w / 2, 1, this.tpl.d / 2 - 0.5).applyMatrix4(this.holder.matrix);
    this.sun.position.copy(centre).addScaledVector(dir, 40);
    this.sun.target.position.copy(centre);
    this.sun.target.updateMatrixWorld();
  }

  /** Put the apartment where the residence really is, so windows look onto the real site. */
  place(unit) {
    this.use(unit.tpl);
    const s = unit.slot, t = unit.tower;
    const A = new THREE.Matrix4().set(
      0, 0, -s.sx, s.sx * (HW - INSET),
      0, 1, 0, floorY(unit.floor) + 0.02,
      -s.sz, 0, 0, s.sz * (HD - INSET),
      0, 0, 0, 1,
    );
    const W = new THREE.Matrix4().makeRotationY(t.rot).setPosition(t.x, 0, t.z);
    this.holder.matrix.multiplyMatrices(W, A);
    this.holder.matrixWorldNeedsUpdate = true;
    this.holder.updateMatrixWorld(true);
    this.setMode('tour');
    this._aimSun(this.sunDir);
  }

  /** Neutral placement for plan renders and thumbnails. */
  placeNeutral(tpl, mode) {
    this.use(tpl);
    this.holder.matrix.identity();
    this.holder.matrixWorldNeedsUpdate = true;
    this.holder.updateMatrixWorld(true);
    this.setMode(mode);
    this._aimSun(mode === 'plan' ? new THREE.Vector3(-0.42, 1, -0.5).normalize() : new THREE.Vector3(-0.5, 0.62, -0.6).normalize());
  }

  eye(roomId) {
    const r = roomOf(this.tpl, roomId);
    return new THREE.Vector3(r.view[0], EYE, r.view[1]).applyMatrix4(this.holder.matrix);
  }

  /** Default direction to look in when arriving in a room (world space). */
  look(roomId) {
    const r = roomOf(this.tpl, roomId);
    const d = r.look || { living: [-0.75, -1], kitchen: [0.12, 1], bed: [0.35, -1], bath: [0, 1], hall: [-1, -0.12] }[r.kind] || [0.15, -1];
    return new THREE.Vector3(d[0], 0, d[1]).transformDirection(this.holder.matrix);
  }

  /** Head tilt to start with in a room, radians. */
  tilt(roomId) { return roomId === 'balcony' ? -0.2 : roomOf(this.tpl, roomId).kind === 'bath' ? -0.16 : -0.07; }

  /** Doorways leading out of a room: [{ to, name, pos }]. */
  waypoints(roomId) {
    const out = [];
    for (const l of this.current.links) {
      const to = l.a === roomId ? l.b : l.b === roomId ? l.a : null;
      if (!to || !this.tpl.tour.includes(to)) continue;
      out.push({ to, name: roomOf(this.tpl, to).name, pos: new THREE.Vector3(l.pos[0], 1.05, l.pos[1]).applyMatrix4(this.holder.matrix), door: new THREE.Vector3(l.pos[0], EYE, l.pos[1]).applyMatrix4(this.holder.matrix) });
    }
    return out;
  }

  /** Doorway between two rooms if they are directly connected. */
  doorBetween(a, b) {
    const l = this.current.links.find((k) => (k.a === a && k.b === b) || (k.a === b && k.b === a));
    return l ? new THREE.Vector3(l.pos[0], EYE, l.pos[1]).applyMatrix4(this.holder.matrix) : null;
  }
}
