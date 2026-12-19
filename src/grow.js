// Trees grown branch by branch. The growth rules (a trunk that sends out rings of child branches, each bent a little
// at every section, the last level carrying sprays of photographed twigs) follow ez-tree by Daniel Greenheck,
// https://github.com/dgreenheck/ez-tree, MIT licence:
//
//   Copyright (c) 2024 Daniel Greenheck. Permission is hereby granted, free of charge, to any person obtaining a
//   copy of this software and associated documentation files (the "Software"), to deal in the Software without
//   restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute,
//   sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do
//   so, subject to the following conditions: The above copyright notice and this permission notice shall be
//   included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT
//   WARRANTY OF ANY KIND.
//
// What is different here: the result is two plain geometries (wood and twigs) one unit tall with the foot of the
// trunk at the origin, for drawing many copies of; the bark is mapped along each branch so it is not stretched;
// each twig card carries a normal pointing out of the crown and a shade that darkens towards the crown's heart,
// which is what makes a crown read as a solid, rounded mass; and the level of detail can be turned down for trees
// further off.
import * as THREE from 'three/webgpu';

class RNG {
  constructor(seed) { this.w = (123456789 + seed) & 0xffffffff; this.z = (987654321 - seed) & 0xffffffff; }
  random(max = 1, min = 0) {
    this.z = (36969 * (this.z & 65535) + (this.z >> 16)) & 0xffffffff;
    this.w = (18000 * (this.w & 65535) + (this.w >> 16)) & 0xffffffff;
    return (max - min) * ((((this.z << 16) + (this.w & 65535)) >>> 0) / 4294967296) + min;
  }
}

const UP = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);

/**
 * Grows one tree. o: { seed, evergreen, levels, woodMax (no wood drawn above this level), angle[], children[], gnarl[], length[], radius[], sections[],
 * segments[], start[], taper[], twist[], force, leaves: { count, start, angle, size, vary, double } }.
 * Returns { wood, leaves } geometries, one unit tall.
 */
export function growTree(o) {
  const rng = new RNG(o.seed);
  const W = { p: [], n: [], uv: [], idx: [] }, L = { p: [], n: [], uv: [], c: [] };
  const queue = [{ origin: new THREE.Vector3(), orient: new THREE.Euler(), length: o.length[0], radius: o.radius[0], level: 0, sections: o.sections[0], segments: o.segments[0], v0: 0 }];
  const qF = new THREE.Quaternion().setFromUnitVectors(UP, new THREE.Vector3(0, 1, 0));
  const qT = new THREE.Quaternion(), qS = new THREE.Quaternion(), q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), q3 = new THREE.Quaternion();
  const v = new THREE.Vector3(), nv = new THREE.Vector3();

  const leaf = (origin, orient) => {
    const s = o.leaves.size * (1 + rng.random(o.leaves.vary, -o.leaves.vary));
    const card = (rot) => {
      const e = new THREE.Euler(0, rot, 0);
      for (const [x, y, u, w] of [[-0.5, 1, 0, 1], [-0.5, 0, 0, 0], [0.5, 0, 1, 0], [0.5, 1, 1, 1]]) {
        v.set(x * s, y * s, 0).applyEuler(e).applyEuler(orient).add(origin);
        L.p.push(v.x, v.y, v.z); L.uv.push(u, w);
      }
    };
    card(0); if (o.leaves.double) card(Math.PI / 2);
  };

  const branchOut = (count, level, secs, isLeaf) => {
    const off = rng.random();
    for (let i = 0; i < count; i++) {
      const start = rng.random(1, isLeaf ? o.leaves.start : o.start[level]);
      const k = Math.floor(start * (secs.length - 1)), A = secs[k], B = secs[Math.min(k + 1, secs.length - 1)];
      const a = (start - k / (secs.length - 1)) * (secs.length - 1);
      const origin = new THREE.Vector3().lerpVectors(A.origin, B.origin, a);
      const pq = new THREE.Quaternion().setFromEuler(B.orient).slerp(q3.setFromEuler(A.orient), a);
      q1.setFromAxisAngle(X, (isLeaf ? o.leaves.angle : o.angle[level]) * Math.PI / 180);
      q2.setFromAxisAngle(UP, 2 * Math.PI * (off + i / count));
      const orient = new THREE.Euler().setFromQuaternion(pq.multiply(q2.multiply(q1)));
      if (isLeaf) { leaf(origin, orient); continue; }
      const radius = o.radius[level] * ((1 - a) * A.radius + a * B.radius);
      const length = o.length[level] * (o.evergreen ? 1 - start : 1);
      queue.push({ origin, orient, length, radius, level, sections: o.sections[level], segments: o.segments[level], v0: A.v + (B.v - A.v) * a });
    }
  };

  while (queue.length) {
    const b = queue.shift(), base = W.p.length / 3, N = b.segments + 1, emit = b.level <= (o.woodMax ?? 99);
    const orient = b.orient.clone(), origin = b.origin.clone();
    const secLen = b.length / b.sections;
    const secs = [];
    let vAlong = b.v0;
    for (let i = 0; i <= b.sections; i++) {
      let r = b.radius;
      if (i === b.sections && b.level === o.levels) r = 0.001;
      else if (o.evergreen) r *= 1 - i / b.sections;
      else r *= 1 - o.taper[b.level] * (i / b.sections);
      // bark: round the branch once across, and along it in steps as long as the trunk is round
      for (let j = 0; j <= b.segments && emit; j++) {
        const t = (2 * Math.PI * (j % b.segments)) / b.segments;
        nv.set(Math.cos(t), 0, Math.sin(t)).applyEuler(orient);
        v.copy(nv).multiplyScalar(r).add(origin);
        W.p.push(v.x, v.y, v.z); W.n.push(nv.x, nv.y, nv.z); W.uv.push(j / b.segments, vAlong);
      }
      secs.push({ origin: origin.clone(), orient: orient.clone(), radius: r, v: vAlong });
      origin.add(v.set(0, secLen, 0).applyEuler(orient));
      vAlong += secLen / (2 * Math.PI * Math.max(o.radius[0], 0.05)) * 1.6;
      const g = Math.max(1, 1 / Math.sqrt(Math.max(r, 1e-3))) * o.gnarl[b.level];
      orient.x += rng.random(g, -g); orient.z += rng.random(g, -g);
      qS.setFromEuler(orient).multiply(qT.setFromAxisAngle(UP, o.twist[b.level]));
      qS.rotateTowards(qF, o.force / Math.max(r, 1e-3));
      orient.setFromQuaternion(qS);
    }
    if (emit) for (let i = 0; i < b.sections; i++) for (let j = 0; j < b.segments; j++) {
      const a = base + i * N + j, c = a + 1, d = a + N, e = c + N;
      W.idx.push(a, d, c, c, d, e);
    }
    if (!o.evergreen) {
      const last = secs[secs.length - 1];
      if (b.level < o.levels) queue.push({ origin: last.origin, orient: last.orient, length: o.length[b.level + 1], radius: last.radius, level: b.level + 1, sections: b.sections, segments: b.segments, v0: last.v });
      else leaf(last.origin, last.orient);
    }
    if (b.level === o.levels) branchOut(o.leaves.count, 0, secs, true);
    else branchOut(o.children[b.level], b.level + 1, secs, false);
  }

  // one unit tall, standing on the origin
  const box = new THREE.Box3();
  for (let i = 0; i < L.p.length; i += 3) box.expandByPoint(v.set(L.p[i], L.p[i + 1], L.p[i + 2]));
  for (let i = 0; i < W.p.length; i += 3) box.expandByPoint(v.set(W.p[i], W.p[i + 1], W.p[i + 2]));
  const k = 1 / Math.max(box.max.y, 1e-3);
  const scale = (a) => { for (let i = 0; i < a.length; i++) a[i] *= k; };
  scale(W.p); scale(L.p);

  // the crown: where its middle is and how far it reaches, for the normals and the shade of the twigs
  const cb = new THREE.Box3();
  for (let i = 0; i < L.p.length; i += 3) cb.expandByPoint(v.set(L.p[i], L.p[i + 1], L.p[i + 2]));
  const mid = cb.getCenter(new THREE.Vector3()), half = cb.getSize(new THREE.Vector3()).multiplyScalar(0.5).max(new THREE.Vector3(1e-3, 1e-3, 1e-3));
  for (let q = 0; q < L.p.length; q += 12) {
    // the card's middle, seen as a point in a sphere the shape of the crown
    v.set(0, 0, 0);
    for (let j = 0; j < 4; j++) v.x += L.p[q + j * 3] / 4, v.y += L.p[q + j * 3 + 1] / 4, v.z += L.p[q + j * 3 + 2] / 4;
    const d = v.sub(mid).divide(half), depth = Math.min(d.length(), 1.2);
    nv.copy(d).normalize(); if (!Number.isFinite(nv.x)) nv.set(0, 1, 0);
    nv.y += 0.25; nv.normalize();
    // deep in the crown little light gets through; the lower half sees less sky than the top
    const shade = THREE.MathUtils.clamp(0.42 + 0.58 * depth, 0.4, 1) * (0.86 + 0.14 * THREE.MathUtils.clamp(d.y * 0.5 + 0.5, 0, 1));
    for (let j = 0; j < 4; j++) { L.n.push(nv.x, nv.y, nv.z); L.c.push(shade, shade, shade); }
  }

  const wood = new THREE.BufferGeometry();
  wood.setAttribute('position', new THREE.Float32BufferAttribute(W.p, 3));
  wood.setAttribute('normal', new THREE.Float32BufferAttribute(W.n, 3));
  wood.setAttribute('uv', new THREE.Float32BufferAttribute(W.uv, 2));
  wood.setIndex(W.p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(W.idx, 1) : new THREE.Uint16BufferAttribute(W.idx, 1));
  const leaves = new THREE.BufferGeometry();
  const nq = L.p.length / 12, li = [];
  for (let i = 0; i < nq; i++) li.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
  leaves.setAttribute('position', new THREE.Float32BufferAttribute(L.p, 3));
  leaves.setAttribute('normal', new THREE.Float32BufferAttribute(L.n, 3));
  leaves.setAttribute('uv', new THREE.Float32BufferAttribute(L.uv, 2));
  leaves.setAttribute('color', new THREE.Float32BufferAttribute(L.c, 3));
  leaves.setIndex(L.p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(li, 1) : new THREE.Uint16BufferAttribute(li, 1));
  for (const g of [wood, leaves]) { g.computeBoundingBox(); g.computeBoundingSphere(); }
  return { wood, leaves, tris: { wood: W.idx.length / 3, leaves: li.length / 3 } };
}
