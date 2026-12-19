import * as THREE from 'three/webgpu';

/** Small seeded PRNG so the generated site is identical on every load. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const smooth = (t) => t * t * (3 - 2 * t);

/**
 * Accumulates boxes and quads into one BufferGeometry with UVs in metres,
 * so tiling textures keep their real-world scale on every face.
 */
export class MeshBuilder {
  constructor(uvScale = 1) {
    this.p = []; this.n = []; this.uv = []; this.idx = []; this.col = null;
    this.s = uvScale;
  }

  _quad(a, b, c, d, n, uvs, color) {
    const i = this.p.length / 3;
    this.p.push(...a, ...b, ...c, ...d);
    for (let k = 0; k < 4; k++) this.n.push(...n);
    this.uv.push(...uvs);
    if (color) {
      if (!this.col) this.col = new Array((i) * 3).fill(1);
      for (let k = 0; k < 4; k++) this.col.push(color.r, color.g, color.b);
    } else if (this.col) {
      for (let k = 0; k < 4; k++) this.col.push(1, 1, 1);
    }
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }

  /** Axis-aligned box given by min/max corners. skip: faces to omit, e.g. '-y'. */
  box(x0, y0, z0, x1, y1, z1, color, skip = '') {
    const s = this.s;
    if (!skip.includes('+x')) this._quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [1, 0, 0],
      [-z1 * s, y0 * s, -z0 * s, y0 * s, -z0 * s, y1 * s, -z1 * s, y1 * s], color);
    if (!skip.includes('-x')) this._quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [-1, 0, 0],
      [z0 * s, y0 * s, z1 * s, y0 * s, z1 * s, y1 * s, z0 * s, y1 * s], color);
    if (!skip.includes('+z')) this._quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1],
      [x0 * s, y0 * s, x1 * s, y0 * s, x1 * s, y1 * s, x0 * s, y1 * s], color);
    if (!skip.includes('-z')) this._quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [0, 0, -1],
      [-x1 * s, y0 * s, -x0 * s, y0 * s, -x0 * s, y1 * s, -x1 * s, y1 * s], color);
    if (!skip.includes('+y')) this._quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], [0, 1, 0],
      [x0 * s, -z1 * s, x1 * s, -z1 * s, x1 * s, -z0 * s, x0 * s, -z0 * s], color);
    if (!skip.includes('-y')) this._quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0],
      [x0 * s, z0 * s, x1 * s, z0 * s, x1 * s, z1 * s, x0 * s, z1 * s], color);
    return this;
  }

  /** Box by centre and size, rotated about Y by `rot` around (cx, cz). */
  rbox(cx, cy, cz, sx, sy, sz, rot = 0, color) {
    if (!rot) return this.box(cx - sx / 2, cy - sy / 2, cz - sz / 2, cx + sx / 2, cy + sy / 2, cz + sz / 2, color);
    const start = this.p.length / 3;
    this.box(-sx / 2, cy - sy / 2, -sz / 2, sx / 2, cy + sy / 2, sz / 2, color);
    const c = Math.cos(rot), s = Math.sin(rot);
    for (let i = start; i < this.p.length / 3; i++) {
      const x = this.p[i * 3], z = this.p[i * 3 + 2];
      this.p[i * 3] = cx + x * c + z * s; this.p[i * 3 + 2] = cz - x * s + z * c;
      const nx = this.n[i * 3], nz = this.n[i * 3 + 2];
      this.n[i * 3] = nx * c + nz * s; this.n[i * 3 + 2] = -nx * s + nz * c;
    }
    return this;
  }

  /** Flat polygon (array of [x, z]) at height y, facing up. */
  poly(points, y, color) {
    const shape = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, z)));
    const g = new THREE.ShapeGeometry(shape);
    const pos = g.attributes.position, index = g.index;
    const start = this.p.length / 3;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getY(i);
      this.p.push(x, y, z); this.n.push(0, 1, 0); this.uv.push(x * this.s, -z * this.s);
      if (color) { if (!this.col) this.col = new Array(start * 3).fill(1); this.col.push(color.r, color.g, color.b); } else if (this.col) this.col.push(1, 1, 1);
    }
    for (let i = 0; i < index.count; i += 3) {
      // ShapeGeometry is wound for +Z in XY; flip so the face points +Y in XZ
      this.idx.push(start + index.getX(i), start + index.getX(i + 2), start + index.getX(i + 1));
    }
    g.dispose();
    return this;
  }

  /** Ribbon of constant width along a polyline of [x, z], at height y. */
  ribbon(pts, width, y, color) {
    const start = this.p.length / 3;
    const h = width / 2;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      let dx = b[0] - a[0], dz = b[1] - a[1];
      const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      const nx = -dz, nz = dx;
      const L = [pts[i][0] + nx * h, pts[i][1] + nz * h], R = [pts[i][0] - nx * h, pts[i][1] - nz * h];
      this.p.push(L[0], y, L[1], R[0], y, R[1]);
      this.n.push(0, 1, 0, 0, 1, 0);
      this.uv.push(L[0] * this.s, -L[1] * this.s, R[0] * this.s, -R[1] * this.s);
      if (color) { if (!this.col) this.col = new Array(start * 3).fill(1); this.col.push(color.r, color.g, color.b, color.r, color.g, color.b); } else if (this.col) this.col.push(1, 1, 1, 1, 1, 1);
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const k = start + i * 2;
      this.idx.push(k, k + 3, k + 1, k, k + 2, k + 3);
    }
    return this;
  }

  /** Append any BufferGeometry, transformed by a Matrix4. */
  geo(geometry, matrix, color) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    const pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
    const start = this.p.length / 3;
    const v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(matrix);
    if (color && !this.col) this.col = new Array(start * 3).fill(1);
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(matrix); this.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z);
      this.uv.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
      if (color) this.col.push(color.r, color.g, color.b); else if (this.col) this.col.push(1, 1, 1);
      this.idx.push(start + i);
    }
    return this;
  }

  /** Upward facing rectangle with 0..1 UVs (decals, contact shadows). */
  plane(x0, z0, x1, z1, y) {
    this._quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], [0, 1, 0], [0, 0, 1, 0, 1, 1, 0, 1]);
    return this;
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    if (this.col) {
      while (this.col.length < this.p.length) this.col.push(1);
      g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    }
    g.setIndex(this.idx);
    g.computeBoundingSphere();
    return g;
  }

  get empty() { return this.idx.length === 0; }
}

/** Smooth open curve through [x, z] control points, resampled every `step` metres. */
export function curve2(points, step = 1.2) {
  const c = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.5);
  const n = Math.max(2, Math.ceil(c.getLength() / step));
  return c.getSpacedPoints(n).map((v) => [v.x, v.z]);
}

export function distToPolyline(pts, x, z) {
  let best = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const ax = pts[i][0], az = pts[i][1], bx = pts[i + 1][0], bz = pts[i + 1][1];
    const dx = bx - ax, dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1);
    const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
    if (d < best) best = d;
  }
  return best;
}

export function inPoly(pts, x, z) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i][0], zi = pts[i][1], xj = pts[j][0], zj = pts[j][1];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
}

/** Fixed-capacity InstancedMesh with a simple add(). */
export class Instances {
  constructor(geometry, material, capacity, { shadow = true, receive = true } = {}) {
    this.mesh = new THREE.InstancedMesh(geometry, material, capacity);
    this.mesh.count = 0;
    this.mesh.castShadow = shadow;
    this.mesh.receiveShadow = receive;
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler();
    this._p = new THREE.Vector3(); this._s = new THREE.Vector3(); this._c = new THREE.Color();
  }

  add(x, y, z, sx = 1, sy = 1, sz = 1, rotY = 0, color) {
    const i = this.mesh.count;
    if (i >= this.mesh.instanceMatrix.count) return -1;
    this._e.set(0, rotY, 0); this._q.setFromEuler(this._e);
    this._m.compose(this._p.set(x, y, z), this._q, this._s.set(sx, sy, sz));
    this.mesh.setMatrixAt(i, this._m);
    if (color !== undefined) this.mesh.setColorAt(i, color.isColor ? color : this._c.set(color));
    this.mesh.count = i + 1;
    return i;
  }

  done() {
    this.mesh.instanceMatrix.needsUpdate = true;
    if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true;
    this.mesh.computeBoundingSphere();
    return this.mesh;
  }
}
