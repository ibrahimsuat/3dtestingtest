// Offline renders for the picture-based viewer. Opened by tools/bake.mjs in a
// headless browser; never shipped. Every function returns a data URL.
import * as THREE from 'three/webgpu';
import { Viewer } from './viewer.js';
import { RINGS, ringPose, PANOS } from './views.js';
import { TEMPLATES, unitById, roomOf } from './data.js';

const canvas = document.getElementById('scene');
const v = new Viewer({ canvas, markers: document.createElement('div'), chips: document.createElement('div') });
v.setMotion(false);
const r = v.renderer;

function shoot(w, h, draw, type = 'image/jpeg', q = 0.95) {
  const size = r.getSize(new THREE.Vector2()), pr = r.getPixelRatio();
  r.setPixelRatio(1); r.setSize(w, h, false);
  for (const t of Object.values(v.site.towerGroups)) t.visible = true;
  v.hiSel.visible = false; v.hiHov.visible = false;
  draw();
  const url = canvas.toDataURL(type, q);
  r.setPixelRatio(pr); r.setSize(size.x, size.y, false);
  return url;
}

function view(ringName, i, scale = 1) {
  const ring = RINGS[ringName], p = ringPose(ring, i);
  const cam = new THREE.PerspectiveCamera(ring.fov, ring.aspect, 3, 6000);
  cam.position.set(...p.pos); cam.lookAt(...p.aim);
  return shoot(Math.round(ring.w * scale), Math.round(ring.h * scale), () => r.render(v.site.scene, cam));
}

// cube faces: forward, up
const FACES = [
  [[1, 0, 0], [0, 1, 0]], [[-1, 0, 0], [0, 1, 0]],
  [[0, 1, 0], [0, 0, 1]], [[0, -1, 0], [0, 0, -1]],
  [[0, 0, 1], [0, 1, 0]], [[0, 0, -1], [0, 1, 0]],
].map(([f, u]) => { const F = new THREE.Vector3(...f), U = new THREE.Vector3(...u); return { f: F, u: U, r: new THREE.Vector3().crossVectors(F, U) }; });

function panoPose(spec) {
  const unit = unitById[spec.unit];
  v.interior.place(unit);
  const eye = v.interior.eye(spec.room), d = v.interior.look(spec.room);
  if (spec.room === 'balcony') {
    // stand at the inner corner and look along the balcony and out
    const b = unit.tpl.balcony.rect;
    eye.copy(new THREE.Vector3((b[0] + b[2]) / 2 + 0.7, 1.55, (b[1] + b[3]) / 2 + 0.3).applyMatrix4(v.interior.holder.matrix));
    d.copy(new THREE.Vector3(-0.55, 0, -1).transformDirection(v.interior.holder.matrix));
  }
  return { unit, eye, yaw0: Math.atan2(d.x, -d.z) };
}

/** 360° picture, equirectangular. The middle of the picture is the room's main view. */
function pano(id, W = 4096, N = 1536) {
  const spec = PANOS.find((p) => p.id === id), { unit, eye, yaw0 } = panoPose(spec);
  const H = W / 2, sgn = spec.flip ? -1 : 1;
  const tcam = new THREE.PerspectiveCamera(90, 1, 0.05, 120), xcam = new THREE.PerspectiveCamera(90, 1, 1.2, 6000);
  const tmp = document.createElement('canvas'); tmp.width = N; tmp.height = N;
  const tx = tmp.getContext('2d', { willReadFrequently: true });
  const faces = [];
  const size = r.getSize(new THREE.Vector2()), pr = r.getPixelRatio();
  r.setPixelRatio(1); r.setSize(N, N, false);
  for (const t of Object.values(v.site.towerGroups)) t.visible = true;
  v.site.towerGroups[unit.tower.id].visible = false;
  v.hiSel.visible = false; v.hiHov.visible = false;
  for (const F of FACES) {
    for (const c of [tcam, xcam]) { c.position.copy(eye); c.up.copy(F.u); c.lookAt(eye.clone().add(F.f)); }
    r.render(v.site.scene, xcam);
    r.autoClear = false; r.clearDepth();
    r.render(v.interior.scene, tcam);
    r.autoClear = true;
    tx.drawImage(canvas, 0, 0);
    faces.push(tx.getImageData(0, 0, N, N).data);
  }
  v.site.towerGroups[unit.tower.id].visible = true;
  r.setPixelRatio(pr); r.setSize(size.x, size.y, false);

  const out = document.createElement('canvas'); out.width = W; out.height = H;
  const ox = out.getContext('2d'), img = ox.createImageData(W, H), o = img.data;
  const sample = (face, x, y, k) => {
    // bilinear
    x = Math.min(N - 1.001, Math.max(0, x - 0.5)); y = Math.min(N - 1.001, Math.max(0, y - 0.5));
    const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, i = (y0 * N + x0) * 4, j = i + N * 4;
    for (let c = 0; c < 3; c++) o[k + c] = (face[i + c] * (1 - fx) + face[i + 4 + c] * fx) * (1 - fy) + (face[j + c] * (1 - fx) + face[j + 4 + c] * fx) * fy;
    o[k + 3] = 255;
  };
  for (let py = 0; py < H; py++) {
    const th = (0.5 - (py + 0.5) / H) * Math.PI, ct = Math.cos(th), st = Math.sin(th);
    for (let px = 0; px < W; px++) {
      const ps = yaw0 + sgn * ((px + 0.5) / W - 0.5) * 2 * Math.PI;
      const dx = Math.sin(ps) * ct, dy = st, dz = -Math.cos(ps) * ct;
      let best = 0, bd = -2;
      for (let f = 0; f < 6; f++) { const F = FACES[f].f, dd = dx * F.x + dy * F.y + dz * F.z; if (dd > bd) { bd = dd; best = f; } }
      const F = FACES[best];
      const a = (dx * F.r.x + dy * F.r.y + dz * F.r.z) / bd, b = (dx * F.u.x + dy * F.u.y + dz * F.u.z) / bd;
      sample(faces[best], (a * 0.5 + 0.5) * N, (0.5 - b * 0.5) * N, (py * W + px) * 4);
    }
  }
  ox.putImageData(img, 0, 0);
  return out.toDataURL('image/jpeg', 0.95);
}

/** Bearings of the doorways seen from a panorama, relative to the middle of the picture. */
function panoInfo(id) {
  const spec = PANOS.find((p) => p.id === id), { unit, eye, yaw0 } = panoPose(spec);
  const ways = v.interior.current.links
    .filter((l) => l.a === spec.room || l.b === spec.room)
    .map((l) => {
      const p = new THREE.Vector3(l.pos[0], 1.05, l.pos[1]).applyMatrix4(v.interior.holder.matrix).sub(eye);
      let yaw = Math.atan2(p.x, -p.z) - yaw0; while (yaw > Math.PI) yaw -= 2 * Math.PI; while (yaw < -Math.PI) yaw += 2 * Math.PI;
      return { to: l.a === spec.room ? l.b : l.a, yaw: +((spec.flip ? -1 : 1) * yaw).toFixed(4), pitch: +Math.atan2(p.y, Math.hypot(p.x, p.z)).toFixed(4), dist: +p.length().toFixed(2) };
    });
  return { id, room: spec.room, tpl: unit.tpl.key, ways };
}

function plan(key) { v.cache.plan = {}; return v.planImage(TEMPLATES[key]); }

window.bake = { view, pano, panoInfo, plan, RINGS, PANOS, ready: true };
