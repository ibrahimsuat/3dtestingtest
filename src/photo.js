// Picture-based viewer. The site is shown as photoreal pictures taken from a
// ring of fixed viewpoints; floors, residences and tower labels are drawn on
// top with the same camera the pictures were rendered with, so they line up.
// Room interiors are 360° pictures (see pano.js).
import * as THREE from 'three/webgpu';
import { RINGS, ringPose, PANOS, panoFor, photoTour } from './views.js';
import WAYS from './panoways.js';
import { PanoView } from './pano.js';
import {
  TOWERS, TEMPLATES, PLATE_W, PLATE_D, FLOOR_H, GROUND_H, floorY, slotBox, slotAt, worldToTower, towerToWorld, roomOf, unitById,
} from './data.js';
import { clamp } from './util.js';

const HW = PLATE_W / 2, HD = PLATE_D / 2;
const GROW_X = 1.75, GROW_Z = 0.15;      // highlight wraps the balconies
const NS = 'http://www.w3.org/2000/svg';
const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

/** Distance along a world ray to a tower's volume, or null. */
function rayTower(t, o, d, grow) {
  const c = Math.cos(t.rot), s = Math.sin(t.rot);
  const ox = (o.x - t.x) * c - (o.z - t.z) * s, oz = (o.x - t.x) * s + (o.z - t.z) * c;
  const dx = d.x * c - d.z * s, dz = d.x * s + d.z * c;
  let t0 = -Infinity, t1 = Infinity;
  const slab = (p, v, lo, hi) => {
    if (Math.abs(v) < 1e-9) return p >= lo && p <= hi;
    let a = (lo - p) / v, b = (hi - p) / v; if (a > b) [a, b] = [b, a];
    t0 = Math.max(t0, a); t1 = Math.min(t1, b); return t0 <= t1;
  };
  if (!slab(ox, dx, -HW - grow, HW + grow) || !slab(o.y, d.y, 0, t.height + grow) || !slab(oz, dz, -HD - grow, HD + grow)) return null;
  return t1 < 0 ? null : Math.max(0, t0);
}

/** Convex hull of 2D points (monotone chain). */
function hull(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  lo.pop(); up.pop();
  return lo.concat(up);
}

const str = (poly) => poly.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

/** Tower-local box of a selection: whole tower, one floor, or one residence. */
function selBox(sel, whole = false) {
  const t = sel.tower;
  if (whole) return { x0: -HW - GROW_X, x1: HW + GROW_X, y0: 0, y1: t.height, z0: -HD - GROW_Z, z1: HD + GROW_Z, ext: { xn: 1, xp: 1, zn: 1, zp: 1 } };
  const fy = floorY(sel.floor);
  const b = { x0: -HW - GROW_X, x1: HW + GROW_X, y0: fy - 0.2, y1: fy + FLOOR_H - 0.24, z0: -HD - GROW_Z, z1: HD + GROW_Z, ext: { xn: 1, xp: 1, zn: 1, zp: 1 } };
  if (sel.slot) {
    const s = sel.slot, sb = slotBox(s);
    b.x0 = s.sx > 0 ? 0 : -HW - GROW_X; b.x1 = s.sx > 0 ? HW + GROW_X : 0;
    b.z0 = sb[1] - (s.sz < 0 ? GROW_Z : 0); b.z1 = sb[3] + (s.sz > 0 ? GROW_Z : 0);
    b.ext = { xn: s.sx < 0, xp: s.sx > 0, zn: s.sz < 0, zp: s.sz > 0 };
  }
  return b;
}

/** Outside faces of a box as world-space quads with their outward normals. */
function boxFaces(t, b) {
  const W = (x, y, z) => { const [wx, wz] = towerToWorld(t, x, z); return new THREE.Vector3(wx, y, wz); };
  const N = (x, z) => { const [nx, nz] = towerToWorld({ x: 0, z: 0, rot: t.rot }, x, z); return new THREE.Vector3(nx, 0, nz); };
  const f = [];
  if (b.ext.xp) f.push({ n: N(1, 0), w: 1.5, q: [W(b.x1, b.y0, b.z0), W(b.x1, b.y0, b.z1), W(b.x1, b.y1, b.z1), W(b.x1, b.y1, b.z0)] });
  if (b.ext.xn) f.push({ n: N(-1, 0), q: [W(b.x0, b.y0, b.z0), W(b.x0, b.y0, b.z1), W(b.x0, b.y1, b.z1), W(b.x0, b.y1, b.z0)] });
  if (b.ext.zp) f.push({ n: N(0, 1), q: [W(b.x0, b.y0, b.z1), W(b.x1, b.y0, b.z1), W(b.x1, b.y1, b.z1), W(b.x0, b.y1, b.z1)] });
  if (b.ext.zn) f.push({ n: N(0, -1), q: [W(b.x0, b.y0, b.z0), W(b.x1, b.y0, b.z0), W(b.x1, b.y1, b.z0), W(b.x0, b.y1, b.z0)] });
  return f;
}

function boxCorners(t, b) {
  const out = [];
  for (const x of [b.x0, b.x1]) for (const y of [b.y0, b.y1]) for (const z of [b.z0, b.z1]) { const [wx, wz] = towerToWorld(t, x, z); out.push(new THREE.Vector3(wx, y, wz)); }
  return out;
}

export class PhotoViewer {
  constructor({ host, canvas, markers, chips, on = {}, base = '' }) {
    this.host = host; this.canvas = canvas; this.markerHost = markers; this.chipHost = chips; this.on = on; this.base = base;
    this.mode = 'site'; this.view = { type: 'overview' };
    this.sel = null; this.hov = null;
    this.inset = { x: 0, y: 0 };
    this.ringName = this._ringFor(); this.ring = RINGS[this.ringName];
    this.idx = this.ring.home || 0; this.cams = {}; this.cache = {};
    this.cur = { z: 1, u: 0.5, v: 0.5, pull: 0 }; this.goal = { z: 1, u: 0.5, v: 0.5, pull: 0 };
    this.turn = null; this.queue = 0; this.jump = null;
    this.layers = [this._makeLayer(), this._makeLayer()]; this.front = 0;
    this.layers[1].el.style.opacity = 0;
    this.pano = null; this.tour = null;
    this._buildMarkers();
    this._bind();
    this.resize();
    this.ready = this._show(this.idx, true).then(() => { this._preload(); });
    this.last = performance.now(); this.dirty = true;
    this._tick = this._tick.bind(this);
    requestAnimationFrame(this._tick);
  }

  // ------------------------------------------------------------------ pictures
  _ringFor() { const w = this.host.clientWidth || innerWidth, h = this.host.clientHeight || innerHeight; return w / h < 0.85 ? 'tall' : 'wide'; }
  _src(ringName, i) { return `${this.base}site/${ringName}-${String(i).padStart(2, '0')}.webp`; }

  _cam(i, ringName = this.ringName) {
    const key = `${ringName}${i}`;
    if (!this.cams[key]) {
      const ring = RINGS[ringName], p = ringPose(ring, i);
      const cam = new THREE.PerspectiveCamera(ring.fov, ring.aspect, 3, 6000);
      cam.position.set(...p.pos); cam.lookAt(...p.aim); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
      cam.userData.az = p.az;
      this.cams[key] = cam;
    }
    return this.cams[key];
  }

  _load(ringName, i) {
    const key = `${ringName}${i}`;
    if (!this.cache[key]) {
      const img = new Image(); img.decoding = 'async'; img.src = this._src(ringName, i);
      this.cache[key] = { img, done: (img.decode ? img.decode() : new Promise((res) => { img.onload = res; img.onerror = res; })).catch(() => {}) };
    }
    return this.cache[key].done;
  }

  async _preload() {
    const n = this.ring.n, name = this.ringName;
    for (let k = 1; k <= n / 2; k++) for (const i of [(this.idx + k) % n, (this.idx - k + n) % n]) { if (name !== this.ringName) return; await this._load(name, i); }
  }

  _makeLayer() {
    const el = document.createElement('div'); el.className = 'ph-layer';
    const img = document.createElement('img'); img.className = 'ph-img'; img.alt = ''; img.draggable = false;
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'ph-over'); svg.setAttribute('preserveAspectRatio', 'none');
    el.append(img, svg); this.host.appendChild(el);
    return { el, img, svg, idx: -1, ring: null };
  }

  /** Bring picture i to the front. */
  async _show(i, instant = false) {
    const name = this.ringName;
    await this._load(name, i);
    if (name !== this.ringName) return;
    const back = this.layers[1 - this.front], front = this.layers[this.front];
    back.img.src = this._src(name, i); back.idx = i; back.ring = name;
    back.svg.setAttribute('viewBox', `0 0 ${this.ring.w} ${this.ring.h}`);
    this.idx = i;
    this._frame(true);
    this._drawOver(back);
    back.el.style.transition = instant ? 'none' : `opacity ${this.queue ? 170 : 340}ms ease`;
    back.el.style.zIndex = 2; front.el.style.zIndex = 1;
    this._place(back);
    back.el.getBoundingClientRect();
    back.el.style.opacity = 1;
    this.front = 1 - this.front;
    this.dirty = true;
    this._layoutMarkers();
    this.on.camera && this.on.camera(this._cam(i).userData.az);
    if (!instant) await new Promise((res) => setTimeout(res, this.queue ? 150 : 330));
    front.el.style.transition = 'none'; front.el.style.opacity = 0;
  }

  /** Turn the site by a number of pictures (positive: camera moves clockwise seen from above). */
  step(dir) { if (this.mode !== 'site') return; this.queue += dir; this._kick(); }

  /** Go straight to picture i. */
  _jump(i) { this.queue = 0; this.jump = i; this._kick(); }

  _kick() {
    if (this.turn) return;
    this.turn = (async () => {
      while (this.jump != null || this.queue) {
        const n = this.ring.n;
        if (this.jump != null) { const i = this.jump; this.jump = null; if (i !== this.idx) await this._show(i); continue; }
        const d = Math.sign(this.queue); this.queue -= d;
        this._turnFocus = this._focusWorld();
        await this._show((this.idx + d + n) % n);
        this._turnFocus = null;
      }
      this.turn = null;
    })();
  }

  // ------------------------------------------------------------------ geometry
  /** World point -> picture coordinates in 0..1 (u right, v down). */
  _uv(p, cam = this._cam(this.idx)) { const v = p.clone().project(cam); return [v.x * 0.5 + 0.5, 0.5 - v.y * 0.5, v.z]; }

  /** Size of the picture on screen at zoom 1 (covers the viewport). */
  _fit() {
    const w = this.host.clientWidth || 1, h = this.host.clientHeight || 1, a = this.ring.aspect;
    const W = Math.max(w, h * a) * 1.03;
    return { w, h, W, H: W / a };
  }

  /** Where the picture sits on screen for a zoom/centre state. */
  _rect(s = this.cur) {
    const f = this._fit(), W = f.W * s.z, H = f.H * s.z;
    const fx = (f.w + this.inset.x) / 2 + (s.pull || 0), fy = (f.h - this.inset.y) / 2;
    const left = clamp(fx - s.u * W, f.w - W, 0), top = clamp(fy - s.v * H, f.h - H, 0);
    return { left, top, W, H, k: W / this.ring.w };
  }

  _place(layer) {
    const r = this._rect(), f = this._fit();
    layer.el.style.width = `${f.W.toFixed(1)}px`; layer.el.style.height = `${f.H.toFixed(1)}px`;
    layer.el.style.transform = `translate3d(${r.left.toFixed(2)}px, ${r.top.toFixed(2)}px, 0) scale(${this.cur.z.toFixed(4)})`;
  }

  /** World point on the ground plane under the middle of the free area. */
  _focusWorld() {
    const r = this._rect(), f = this._fit();
    const fx = (f.w + this.inset.x) / 2, fy = (f.h - this.inset.y) / 2;
    const ray = this._ray(fx, fy, r), o = ray.origin, d = ray.direction;
    const y = this.view.type === 'overview' ? 12 : this.cur.focusY || 20;
    if (d.y > -0.01) return null;
    const k = (y - o.y) / d.y;
    return new THREE.Vector3(o.x + d.x * k, y, o.z + d.z * k);
  }

  _ray(px, py, r = this._rect()) {
    const ndc = new THREE.Vector2(((px - r.left) / r.W) * 2 - 1, -(((py - r.top) / r.H) * 2 - 1));
    const rc = this._rc || (this._rc = new THREE.Raycaster());
    rc.setFromCamera(ndc, this._cam(this.idx));
    return rc.ray;
  }

  /** How much of a selection can be seen from picture i: visible area in picture units. */
  _score(sel, i, whole) {
    const cam = this._cam(i), t = sel.tower, b = selBox(sel, whole), o = cam.position;
    let total = 0;
    for (const f of boxFaces(t, b)) {
      const c = f.q[0].clone().add(f.q[2]).multiplyScalar(0.5);
      if (f.n.dot(o.clone().sub(c)) <= 0) continue;
      const p = f.q.map((q) => this._uv(q, cam));
      let area = 0; for (let k = 0; k < 4; k++) { const a = p[k], n = p[(k + 1) % 4]; area += a[0] * n[1] - n[0] * a[1]; }
      area = Math.abs(area) / 2;
      let seen = 0, all = 0;
      for (let a = 0.125; a < 1; a += 0.25) for (let bb = 0.25; bb < 1; bb += 0.5) {
        const pt = f.q[0].clone().lerp(f.q[1], a).lerp(f.q[3].clone().lerp(f.q[2], a), bb);
        const d = pt.clone().sub(o), len = d.length(); d.normalize();
        let hid = false;
        for (const other of TOWERS) { if (other === t) continue; const k = rayTower(other, o, d, 0.6); if (k !== null && k < len - 1) { hid = true; break; } }
        all++; if (!hid) seen++;
      }
      total += area * (seen / all) * (f.w || 1);
    }
    return total;
  }

  _bestIndex(sel, whole) {
    const n = this.ring.n; let best = this.idx, bs = -1;
    const sc = []; for (let i = 0; i < n; i++) { sc[i] = this._score(sel, i, whole); if (sc[i] > bs) { bs = sc[i]; best = i; } }
    return sc[this.idx] >= bs * 0.86 ? this.idx : best;
  }

  /** Zoom and centre that frame the current view in picture i. Writes the goal. */
  _frame(instant) {
    const g = this.goal, f = this._fit(), view = this.view;
    if (view.type === 'overview') {
      if (this._turnFocus && g.z > 1.05) { const [u, v] = this._uv(this._turnFocus); g.u = clamp(u, 0.05, 0.95); g.v = clamp(v, 0.05, 0.95); } else if (g.z <= 1.05 || !this._userZoom) { g.z = 1; g.u = 0.5; g.v = this.ringName === 'tall' ? 0.56 : 0.5; }
    } else {
      const t = view.tower, cam = this._cam(this.idx);
      const pts = boxCorners(t, selBox(view, true)).map((p) => this._uv(p, cam));
      const us = pts.map((p) => p[0]), vs = pts.map((p) => p[1]);
      const u0 = Math.min(...us), u1 = Math.max(...us), v0 = Math.min(...vs), v1 = Math.max(...vs);
      const fw = f.w - Math.abs(this.inset.x), fh = f.h - this.inset.y;
      let z = Math.min((0.7 * fh) / ((v1 - v0) * f.H), (0.78 * fw) / ((u1 - u0) * f.W));
      let cu = (u0 + u1) / 2, cv = (v0 + v1) / 2;
      if (view.slot) {
        const c = boxCorners(t, selBox(view)).map((p) => this._uv(p, cam));
        const mu = c.reduce((s, p) => s + p[0], 0) / 8, mv = c.reduce((s, p) => s + p[1], 0) / 8;
        z *= 1.12; cu = cu * 0.5 + mu * 0.5; cv = cv * 0.6 + mv * 0.4;
      } else if (view.floor) {
        const c = boxCorners(t, selBox({ tower: t, floor: view.floor })).map((p) => this._uv(p, cam));
        const mv = c.reduce((s, p) => s + p[1], 0) / 8;
        cv = cv * 0.75 + mv * 0.25;
      }
      if (!this._userZoom) g.z = clamp(z, 1, this.ringName === 'tall' ? 2.1 : 1.95);
      g.u = cu; g.v = cv;
      this.cur.focusY = floorY(view.floor || Math.ceil(t.floors / 2));
    }
    if (instant) { this.cur.z = g.z; this.cur.u = g.u; this.cur.v = g.v; }
    this.dirty = true;
  }

  // ---------------------------------------------------------------- highlights
  _polys(sel, cam, dashedIfHidden) {
    const t = sel.tower, b = selBox(sel), o = cam.position, W = this.ring.w, H = this.ring.h;
    const px = (p) => { const q = this._uv(p, cam); return [q[0] * W, q[1] * H]; };
    const faces = [];
    for (const f of boxFaces(t, b)) {
      const c = f.q[0].clone().add(f.q[2]).multiplyScalar(0.5);
      if (f.n.dot(o.clone().sub(c)) > 0) faces.push(f.q.map(px));
    }
    return { faces, outline: hull(boxCorners(t, b).map(px)) };
  }

  /** Silhouettes of the towers standing in front of tower t in this picture. */
  _occluders(t, cam) {
    const o = cam.position, W = this.ring.w, H = this.ring.h, out = [];
    const dist = (x) => Math.hypot(x.x - o.x, x.z - o.z);
    for (const other of TOWERS) {
      if (other === t || dist(other) >= dist(t)) continue;
      const b = { x0: -HW - 0.9, x1: HW + 0.9, y0: 0, y1: other.height + 1.2, z0: -HD - 0.2, z1: HD + 0.2 };
      out.push(hull(boxCorners(other, b).map((p) => { const q = this._uv(p, cam); return [q[0] * W, q[1] * H]; })));
    }
    return out;
  }

  _drawOver(layer = this.layers[this.front]) {
    if (layer.idx < 0) return;
    const cam = this._cam(layer.idx, layer.ring), W = this.ring.w, H = this.ring.h;
    let html = '', defs = '';
    const draw = (sel, cls, id) => {
      if (!sel) return;
      const { faces, outline } = this._polys(sel, cam);
      const seen = this._score(sel, layer.idx) > 1e-6 && faces.length;
      if (!seen) { html += `<polygon class="hi ${cls} is-hidden" points="${str(outline)}"/>`; return; }
      const occ = this._occluders(sel.tower, cam);
      let mask = '';
      if (occ.length) {
        defs += `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${occ.map((p) => `<polygon points="${str(p)}" fill="#000"/>`).join('')}</mask>`;
        mask = ` mask="url(#${id})"`;
      }
      html += `<g class="hi ${cls}"${mask}>${faces.map((p) => `<polygon points="${str(p)}"/>`).join('')}</g>`;
    };
    const li = this.layers.indexOf(layer);
    draw(this.hov, 'hi-hov', `mh${li}`);
    draw(this.sel, 'hi-sel', `ms${li}`);
    layer.svg.innerHTML = (defs ? `<defs>${defs}</defs>` : '') + html;
  }

  setSelection(sel) { this.sel = sel; this._drawOver(); }
  setHover(h) {
    const same = (a, b) => (!a && !b) || (a && b && a.tower === b.tower && a.floor === b.floor && a.slot === b.slot);
    if (same(h, this.hov)) return;
    this.hov = h; this._drawOver();
  }

  // ------------------------------------------------------------------- markers
  _buildMarkers() {
    this.markers = TOWERS.map((t) => {
      const el = document.createElement('button');
      el.className = 'marker'; el.type = 'button';
      el.innerHTML = `<span class="marker-id">${t.id}</span><span class="marker-name">${t.name}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`;
      el.setAttribute('aria-label', `${t.name}, ${t.id} Kulesi, ${t.floors} kat`);
      el.addEventListener('click', () => this.on.marker && this.on.marker(t));
      this.markerHost.appendChild(el);
      return { el, t, p: new THREE.Vector3(t.x, t.height + 5, t.z) };
    });
  }

  _layoutMarkers() {
    const r = this._rect(), show = this.mode === 'site', f = this._fit(), o = this._cam(this.idx).position;
    const compact = this.view.type !== 'overview', bw = compact ? 30 : 0, bh = compact ? 30 : 34;
    const placed = [];
    const order = this.markers.slice().sort((a, b) => Math.hypot(a.t.x - o.x, a.t.z - o.z) - Math.hypot(b.t.x - o.x, b.t.z - o.z));
    for (const m of order) {
      const [u, v] = this._uv(m.p);
      const x = r.left + u * r.W; let y = r.top + v * r.H;
      const ok = show && x > -40 && x < f.w + 40 && y > 20 && y < f.h + 20;
      m.el.style.display = ok ? '' : 'none';
      if (!ok) continue;
      m.el.classList.toggle('is-current', compact && this.view.tower === m.t);
      m.el.classList.toggle('is-compact', compact);
      const w = bw || m.w || (m.w = m.el.offsetWidth || 120);
      // labels of towers further back step up until they are clear of the ones in front
      let lift = 0;
      for (let pass = 0; pass < 6; pass++) {
        const hit = placed.find((q) => Math.abs(q.x - x) < (q.w + w) / 2 + 4 && y - lift > q.y - q.h - 4 && y - lift - bh < q.y + 4);
        if (!hit) break;
        lift = y - (hit.y - hit.h - 5);
      }
      placed.push({ x, y: y - lift, w, h: bh });
      m.el.style.setProperty('--lift', `${lift.toFixed(1)}px`);
      m.el.classList.toggle('is-lifted', lift > 1);
      m.el.style.transform = `translate(${x.toFixed(1)}px, ${(y - lift).toFixed(1)}px) translate(-50%, -100%)`;
    }
  }

  // --------------------------------------------------------------------- views
  setView(view, instant = false) {
    this.view = view; this._userZoom = false;
    if (view.type !== 'overview') {
      const best = this._bestIndex(view, !view.slot);
      if (best !== this.idx) { if (instant) this._show(best, true); else this._jump(best); return; }
    }
    this._frame(instant);
    this._layoutMarkers();
  }

  setInset(x, y) { this.inset = { x, y }; if (this.mode === 'site') this._frame(false); }

  zoomBy(f, at) {
    if (this.mode === 'tour') { this.pano && this.pano.zoomBy(f); return; }
    const g = this.goal, z = clamp(g.z / f, 1, 3.2);
    if (at) {
      // keep the point under the cursor still
      const r = this._rect(g), fit = this._fit();
      const u = (at.x - r.left) / r.W, v = (at.y - r.top) / r.H;
      const fx = (fit.w + this.inset.x) / 2, fy = (fit.h - this.inset.y) / 2;
      g.u = u + (fx - at.x) / (fit.W * z); g.v = v + (fy - at.y) / (fit.H * z);
    }
    g.z = z; this._userZoom = true; this._clampGoal(); this.dirty = true;
  }

  _clampGoal() {
    // keep the centre inside what the picture can actually show
    const g = this.goal, f = this._fit(), W = f.W * g.z, H = f.H * g.z;
    const fx = (f.w + this.inset.x) / 2, fy = (f.h - this.inset.y) / 2;
    g.u = clamp(g.u, fx / W, 1 - (f.w - fx) / W); g.v = clamp(g.v, fy / H, 1 - (f.h - fy) / H);
  }

  _pan(dx, dy) {
    const g = this.goal, f = this._fit();
    g.u -= dx / (f.W * g.z); g.v -= dy / (f.H * g.z); this._clampGoal(); this.dirty = true;
  }

  reset() { if (this.mode === 'tour') { this.pano && this.pano.reset(); return; } this._userZoom = false; this.goal.z = 1; this.setView(this.view); }
  setMotion() {}
  rotateBy(a) { if (this.mode === 'tour') { this.pano && this.pano.rotateBy(a); return; } this.step(a > 0 ? 1 : -1); }
  faceNorth() {
    if (this.mode === 'tour') { this.pano && this.pano.faceNorth(); return; }
    const n = this.ring.n; let best = 0, bd = 9;
    for (let i = 0; i < n; i++) { const d = Math.abs(wrap(this._cam(i).userData.az)); if (d < bd) { bd = d; best = i; } }
    if (best !== this.idx) this._jump(best);
  }

  // ------------------------------------------------------------------- picking
  pick(clientX, clientY) {
    if (this.mode !== 'site') return null;
    const b = this.host.getBoundingClientRect(), ray = this._ray(clientX - b.left, clientY - b.top), o = ray.origin, d = ray.direction;
    let best = null;
    for (const t of TOWERS) { const hit = rayTower(t, o, d, 0); if (hit !== null && (!best || hit < best.k)) best = { k: hit, t }; }
    if (!best) return null;
    const k = best.k + 0.08, t = best.t;
    const [lx, lz] = worldToTower(t, o.x + d.x * k, o.z + d.z * k);
    const floor = clamp(Math.floor((o.y + d.y * k - GROUND_H) / FLOOR_H) + 1, 1, t.floors);
    return { tower: t, floor, slot: slotAt(lx, lz) };
  }

  // --------------------------------------------------------------------- input
  _bind() {
    const c = this.host, P = new Map();
    let drag = null, pinch = null;
    const stepPx = () => (matchMedia('(pointer: coarse)').matches ? 58 : 84);
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('pointerdown', (e) => {
      if (this.mode !== 'site') return;
      c.setPointerCapture(e.pointerId);
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size === 1) drag = { x: e.clientX, y: e.clientY, moved: 0, acc: 0, pan: e.button === 2 || e.shiftKey, t: e.timeStamp };
      else if (P.size === 2) { const [a, b] = [...P.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; if (drag) drag.moved = 99; }
      this.setHover(null);
    });
    c.addEventListener('pointermove', (e) => {
      if (this.mode !== 'site') return;
      if (!P.has(e.pointerId)) { if (e.pointerType === 'mouse') this._hoverAt = { x: e.clientX, y: e.clientY }; return; }
      const prev = P.get(e.pointerId), dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size === 2 && pinch) {
        const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        const box = c.getBoundingClientRect();
        this.zoomBy(pinch.d / Math.max(1, d), { x: mx - box.left, y: my - box.top });
        this._pan(mx - pinch.mx, my - pinch.my);
        pinch = { d, mx, my };
        return;
      }
      if (!drag) return;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      if (drag.pan) { this._pan(dx, dy); return; }
      drag.acc += dx;
      if (this.goal.z > 1.04 && Math.abs(dy) > 0) this._pan(0, dy);
      const s = stepPx();
      while (Math.abs(drag.acc) >= s) { const d = Math.sign(drag.acc); drag.acc -= d * s; this.step(-d); }
      this.goal.pull = clamp(drag.acc * 0.22, -18, 18);
      if (drag.moved > 6) this.on.interact && this.on.interact();
      this.dirty = true;
    });
    const up = (e) => {
      if (!P.has(e.pointerId)) return;
      P.delete(e.pointerId);
      if (P.size < 2) pinch = null;
      if (P.size === 0 && drag) {
        const click = drag.moved < 7 && e.timeStamp - drag.t < 600;
        this.goal.pull = 0; this.dirty = true;
        if (click && this.mode === 'site') this.on.pick && this.on.pick(this.pick(e.clientX, e.clientY));
        drag = null;
      }
    };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('pointerleave', () => { this._hoverAt = null; this.setHover(null); this.on.hover && this.on.hover(null); });
    let wheelAcc = 0;
    c.addEventListener('wheel', (e) => {
      if (this.mode !== 'site') return;
      e.preventDefault();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { wheelAcc += e.deltaX; if (Math.abs(wheelAcc) > 90) { this.step(Math.sign(wheelAcc)); wheelAcc = 0; } return; }
      const box = c.getBoundingClientRect();
      this.zoomBy(Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0014)), { x: e.clientX - box.left, y: e.clientY - box.top });
      this.on.interact && this.on.interact();
    }, { passive: false });
  }

  // ---------------------------------------------------------------------- tour
  _panoView() {
    if (this.pano === null) {
      this.pano = new PanoView({ canvas: this.canvas, chips: this.chipHost, base: this.base, on: { waypoint: (to) => this.on.waypoint && this.on.waypoint(to), interact: () => this.on.interact && this.on.interact(), camera: (yaw) => this.on.camera && this.on.camera(-(this.tour ? this.tour.north : 0) - yaw) } });
    }
    return this.pano;
  }

  enterTour(unit, roomId) {
    const tpl = unit.tpl, rooms = photoTour(tpl);
    if (!rooms.includes(roomId)) roomId = rooms[0];
    const id = panoFor(tpl, roomId), spec = PANOS.find((p) => p.id === id), info = WAYS[id] || { ways: [] };
    // which way the middle of the picture faces in this residence, for the compass
    const src = roomOf(TEMPLATES[info.tpl || tpl.key], spec.room) || {};
    const d = roomId === 'balcony' ? [-0.55, -1] : src.look || { living: [-0.75, -1], kitchen: [0.12, 1], bed: [0.35, -1], bath: [0, 1] }[src.kind] || [0.15, -1];
    const s = unit.slot, [wx, wz] = towerToWorld({ x: 0, z: 0, rot: unit.tower.rot }, -s.sx * d[1], -s.sz * d[0]);
    const first = !this.tour || this.tour.unit !== unit;
    this.tour = { unit, room: roomId, north: Math.atan2(wx, -wz) };
    this.mode = 'tour'; this.host.classList.add('is-tour'); this.setHover(null);
    for (const m of this.markers) m.el.style.display = 'none';
    const seen = new Set();
    const ways = [];
    for (const w of info.ways) {
      let to = w.to;
      if (to === 'hall') to = roomId === 'living' || roomId === 'kitchen' ? 'bed1' : 'living';
      if (to === roomId || seen.has(to) || !rooms.includes(to)) continue;
      seen.add(to); ways.push({ to, name: roomOf(tpl, to).name, yaw: w.yaw, pitch: clamp(w.pitch, -0.3, 0.1) });
    }
    this._panoView().show(`${this.base}pano/${id}.webp`, { ways, instant: first, pitch: roomId === 'balcony' ? -0.12 : -0.04 });
  }

  exitTour() {
    if (this.mode !== 'tour') return;
    this.mode = 'site'; this.tour = null; this.host.classList.remove('is-tour');
    this.pano && this.pano.hide();
    this.dirty = true; this._layoutMarkers();
    this.on.camera && this.on.camera(this._cam(this.idx).userData.az);
  }

  planImage(tpl) { return `${this.base}plan/plan-${tpl.key}.webp`; }
  roomThumbs(tpl) { const out = {}; for (const id of photoTour(tpl)) out[id] = `${this.base}pano/${panoFor(tpl, id)}-s.webp`; return out; }

  // ---------------------------------------------------------------------- loop
  resize() {
    const name = this._ringFor();
    if (name !== this.ringName) {
      // keep facing the same way when the screen turns
      const az = this._cam(this.idx).userData.az;
      this.ringName = name; this.ring = RINGS[name];
      let best = 0, bd = 9; for (let i = 0; i < this.ring.n; i++) { const d = Math.abs(wrap(this._cam(i).userData.az - az)); if (d < bd) { bd = d; best = i; } }
      this.idx = best; this._show(best, true).then(() => this._preload());
    }
    if (this.mode === 'site') this._frame(true);
    this.pano && this.pano.resize();
    this.dirty = true;
  }

  _tick(now) {
    requestAnimationFrame(this._tick);
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now;
    if (document.hidden) return;
    if (this.mode === 'tour') { this.pano && this.pano.tick(dt); return; }
    const c = this.cur, g = this.goal, k = 1 - Math.exp(-dt * 8);
    let moved = 0;
    for (const key of ['z', 'u', 'v', 'pull']) { const d = (g[key] - c[key]) * k; c[key] += d; moved += Math.abs(d) * (key === 'pull' ? 0.01 : 1); }
    if (this._hoverAt) { const h = this._hoverAt; this._hoverAt = null; this.on.hover && this.on.hover(this.pick(h.x, h.y)); }
    if (moved > 0.00002 || this.dirty) {
      this.dirty = false;
      this._place(this.layers[this.front]);
      this._layoutMarkers();
    }
  }
}
