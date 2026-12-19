// 360° room pictures. Each picture is equirectangular with the room's main
// view in the middle; yaw 0 looks at the middle, positive yaw turns right.
import * as THREE from 'three/webgpu';
import { WebGLRenderer } from 'three'; // the picture viewer stays on plain WebGL
import { clamp } from './util.js';

const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

export class PanoView {
  constructor({ canvas, chips, on = {} }) {
    this.canvas = canvas; this.chipHost = chips; this.on = on;
    this.flat = false;
    try {
      const r = this.renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
      r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NoToneMapping;
      this.scene = new THREE.Scene();
      this.cam = new THREE.PerspectiveCamera(72, 1, 0.1, 200);
      const geo = new THREE.SphereGeometry(50, 96, 48); geo.scale(-1, 1, 1);
      this.balls = [0, 1].map((i) => {
        const m = new THREE.Mesh(geo, new THREE.MeshBasicNodeMaterial({ transparent: true, opacity: i ? 0 : 1, depthTest: false, depthWrite: false }));
        m.rotation.y = -Math.PI / 2; m.renderOrder = i; m.visible = false; this.scene.add(m); return m;
      });
    } catch (err) {
      // no WebGL: show the picture as a strip that slides sideways
      this.flat = true;
      this.strip = document.createElement('div'); this.strip.className = 'pano-flat';
      canvas.parentNode.insertBefore(this.strip, canvas.nextSibling);
    }
    this.loader = new THREE.TextureLoader();
    this.tex = {};
    this.yaw = 0; this.pitch = 0; this.fov = 72; this.yawGoal = 0; this.pitchGoal = 0; this.fovGoal = 72;
    this.fade = null; this.active = false; this.chips = []; this.url = null; this.home = { pitch: -0.04 };
    this.dirty = true;
    this._bind();
    this.resize();
  }

  _bind() {
    const c = this.flat ? this.strip : this.canvas, P = new Map();
    let pinch = null, moved = 0;
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('pointerdown', (e) => {
      if (!this.active) return;
      c.setPointerCapture(e.pointerId); P.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0;
      if (P.size === 2) { const [a, b] = [...P.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); }
    });
    c.addEventListener('pointermove', (e) => {
      if (!this.active || !P.has(e.pointerId)) return;
      const prev = P.get(e.pointerId), dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size === 2 && pinch) { const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y); this.zoomBy(pinch / Math.max(1, d)); pinch = d; return; }
      const k = 0.0042 * (this.fov / 72);
      this.yawGoal -= dx * k; this.pitchGoal = clamp(this.pitchGoal + dy * k, -1.2, 1.2);
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 6) this.on.interact && this.on.interact();
    });
    const up = (e) => { P.delete(e.pointerId); if (P.size < 2) pinch = null; };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('wheel', (e) => {
      if (!this.active) return;
      e.preventDefault();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { this.yawGoal += e.deltaX * 0.0022; return; }
      this.zoomBy(Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0014)));
    }, { passive: false });
  }

  _texture(url) {
    if (!this.tex[url]) {
      this.tex[url] = new Promise((res) => {
        this.loader.load(url, (t) => {
          t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter;
          t.anisotropy = this.renderer ? Math.min(8, this.renderer.capabilities.getMaxAnisotropy()) : 1;
          t.wrapS = THREE.RepeatWrapping;
          res(t);
        }, undefined, () => res(null));
      });
    }
    return this.tex[url];
  }

  /** Show a room. ways: [{ to, name, yaw, pitch }] */
  async show(url, { ways = [], instant = false, pitch = -0.04 } = {}) {
    this.active = true; this.url = url; this.home = { pitch };
    this.canvas.classList.add('is-pano');
    const turnTo = () => { this.yawGoal = this.yaw + wrap(0 - this.yaw); this.pitchGoal = pitch; this.fovGoal = 72; };
    this._chips([]);
    if (this.flat) {
      this.strip.hidden = false; this.strip.style.backgroundImage = `url("${url}")`;
      this.yaw = this.yawGoal = 0; this.pitch = this.pitchGoal = 0; this._chips(ways); this.dirty = true;
      return;
    }
    const tex = await this._texture(url);
    if (this.url !== url || !tex) return;
    const [a, b] = this.balls;
    if (instant || !a.visible) {
      a.material.map = tex; a.material.needsUpdate = true; a.visible = true; b.visible = false; this.fade = null;
      this.yaw = this.yawGoal = 0; this.pitch = this.pitchGoal = pitch; this.fov = this.fovGoal = 72;
    } else {
      // dissolve into the next room while turning to its main view
      b.material.map = tex; b.material.opacity = 0; b.material.needsUpdate = true; b.visible = true;
      this.fade = { t: 0 };
      this.yaw = wrap(this.yaw); this.yawGoal = this.yaw; turnTo();
    }
    this._chips(ways);
    this.dirty = true;
  }

  hide() {
    this.active = false; this.url = null; this._chips([]);
    this.canvas.classList.remove('is-pano');
    if (this.flat) this.strip.hidden = true;
  }

  _chips(ways) {
    this.chipHost.innerHTML = '';
    this.chips = ways.map((w) => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'chip-way';
      el.innerHTML = `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg><span>${w.name}</span>`;
      el.setAttribute('aria-label', `${w.name}: buraya geç`);
      el.addEventListener('click', () => this.on.waypoint && this.on.waypoint(w.to));
      this.chipHost.appendChild(el);
      const cp = Math.cos(w.pitch);
      return { el, w, dir: new THREE.Vector3(Math.sin(w.yaw) * cp, Math.sin(w.pitch), -Math.cos(w.yaw) * cp) };
    });
  }

  zoomBy(f) { this.fovGoal = clamp(this.fovGoal * f, 36, 92); }
  rotateBy(a) { this.yawGoal += a; }
  reset() { this.yawGoal = this.yaw + wrap(0 - this.yaw); this.pitchGoal = this.home.pitch; this.fovGoal = 72; }
  faceNorth() { this.reset(); }

  resize() {
    const w = this.canvas.clientWidth || this.canvas.parentNode.clientWidth || 1, h = this.canvas.clientHeight || this.canvas.parentNode.clientHeight || 1;
    this.w = w; this.h = h;
    if (this.renderer) {
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      this.renderer.setSize(w, h, false);
      this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    }
    this.dirty = true;
  }

  tick(dt) {
    if (!this.active) return;
    const k = 1 - Math.exp(-dt * 9);
    let moved = Math.abs(this.yawGoal - this.yaw) + Math.abs(this.pitchGoal - this.pitch) + Math.abs(this.fovGoal - this.fov) * 0.01;
    this.yaw += (this.yawGoal - this.yaw) * k; this.pitch += (this.pitchGoal - this.pitch) * k; this.fov += (this.fovGoal - this.fov) * k;
    if (this.fade) {
      const [a, b] = this.balls;
      this.fade.t = Math.min(1, this.fade.t + dt / 0.55);
      b.material.opacity = this.fade.t * this.fade.t * (3 - 2 * this.fade.t);
      if (this.fade.t >= 1) { a.material.map = b.material.map; a.material.needsUpdate = true; b.visible = false; b.material.opacity = 0; this.fade = null; }
      moved += 1;
    }
    if (moved < 0.0004 && !this.dirty) return;
    this.dirty = false;
    if (this.canvas.clientWidth !== this.w || this.canvas.clientHeight !== this.h) this.resize();
    if (this.flat) {
      // one full turn is one picture width; the strip repeats sideways
      const H = this.h * 1.5, W = H * 2;
      this.strip.style.backgroundSize = `${W}px ${H}px`;
      this.strip.style.backgroundPosition = `${(this.w / 2 - W / 2 - (this.yaw / (2 * Math.PI)) * W).toFixed(1)}px ${(this.h / 2 - H / 2 + (this.pitch / Math.PI) * H).toFixed(1)}px`;
      for (const c of this.chips) {
        const x = this.w / 2 + (wrap(c.w.yaw - this.yaw) / (2 * Math.PI)) * W, y = this.h / 2 - ((c.w.pitch - this.pitch) / Math.PI) * H;
        const ok = x > 40 && x < this.w - 40;
        c.el.style.opacity = ok ? 1 : 0; c.el.style.pointerEvents = ok ? '' : 'none';
        c.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
      }
    } else {
      const cp = Math.cos(this.pitch);
      this.cam.lookAt(Math.sin(this.yaw) * cp, Math.sin(this.pitch), -Math.cos(this.yaw) * cp);
      if (Math.abs(this.cam.fov - this.fov) > 0.01) { this.cam.fov = this.fov; this.cam.updateProjectionMatrix(); }
      this.renderer.render(this.scene, this.cam);
      const v = new THREE.Vector3();
      for (const c of this.chips) {
        v.copy(c.dir).multiplyScalar(10).project(this.cam);
        const ok = !this.fade && v.z < 1 && Math.abs(v.x) < 0.94 && Math.abs(v.y) < 0.8;
        c.el.style.opacity = ok ? 1 : 0; c.el.style.pointerEvents = ok ? '' : 'none';
        c.el.style.transform = `translate(${((v.x * 0.5 + 0.5) * this.w).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * this.h).toFixed(1)}px) translate(-50%, -50%)`;
      }
    }
    this.on.camera && this.on.camera(this.yaw);
  }
}
