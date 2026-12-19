import * as THREE from 'three/webgpu';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { uv, vec4, texture, uniform, mix, neutralToneMapping, sRGBTransferOETF } from 'three/tsl';
import { buildSite, makeSky, envBackdrop, SUN_DIR, HAZE, ENVU, WETU, SKYU } from './site.js';
import { AIR, airPhase } from './air.js';
import { Post, overlayPatch } from './post.js';
import { BLANK, SUNU, eachMaterial } from './kit.js';
import { GI, giMaterial } from './gi.js';
import { surfaces } from './surfaces.js';
import { Interior } from './interior.js';
import { planBounds } from './layout.js';
import {
  TOWERS, PLATE_W, PLATE_D, FLOOR_H, GROUND_H, floorY, slotBox, slotAt, worldToTower, towerToWorld,
} from './data.js';
import { clamp, smooth } from './util.js';

const HW = PLATE_W / 2, HD = PLATE_D / 2;
const HOME = { az: 0.6, el: 0.4, dist: 232, tx: 0, ty: 14, tz: -24, fov: 46, lift: 0.055 };
const NEAR = { fov: 34, lift: 0 };
// how each mode is exposed and shaded in the final pass
const STEADY_AO = 0.7;   // the wide shading at rest: the same as while turning
const LOOK = {
  // dof is the lens opening as a share of the distance focused on; fog and shaft are the air (see post.js)
  site: {
    exposure: 0.8, agx: 0.25, contrast: 1.13, saturation: 1.02, vibrance: 0.14, vignette: 0.36, split: 0, cine: 1,
    ao: 1, aoRadius: 2.6, aoThickness: 6, ao2: 0.7, ao2Still: STEADY_AO, ao2Radius: 15,
    glow: 0.085, glowKnee: 1.15, sharpen: 0.3, grain: 0.016, neutral: 0, bounce: 0.62,
    dof: 0, fog: 0.00055, fogHeight: 90, fogStart: 0.9, shaft: 0.0007, shaftReach: 560,
  },
  tour: { exposure: 1.04, ao: 0.75, aoRadius: 0.45, aoThickness: 0.7, ao2: 0.4, ao2Radius: 1.8, glow: 0.03, sharpen: 0.2, grain: 0.008, neutral: 1 },
};
// samples that make up a settled still
const STILL = 72, STILL_PHONE = 20;
// how strong the sky's image-based light is
// The balance of the light. sun: the sun's strength at its height. env: the light from the whole sky, which is what
// reaches the shade (the ambient light). refl: how strongly glossy things (glass, metal, water) mirror the sky.
// moon: the full moon's strength, which is all the light the walls get at night besides the windows and lamps.
export const LIGHT = { sun: 6.4, env: 1.5, refl: 0.76, moon: 0.3 };
// The weather. cover and dark go to the sky; sun is how much of the sun gets through; amb and air are the colour of
// the air without and with the sun in it; the rest scale the exposure, the colour, the haze and the shafts of light.
const WEATHER = {
  sunny: { cover: 0, dark: 0, sun: 1, exposure: 1, sat: 1, fog: 1, shaft: 1, wet: 0, rain: 0, amb: [0.36, 0.46, 0.63], air: [0.47, 0.46, 0.42] },
  overcast: { cover: 1, dark: 0, sun: 0.05, exposure: 1.75, sat: 0.9, fog: 1.6, shaft: 0, wet: 0, rain: 0, amb: [0.62, 0.65, 0.69], air: [0.1, 0.1, 0.095] },
  rainy: { cover: 1, dark: 1, sun: 0.02, exposure: 1.72, sat: 0.82, fog: 3.6, shaft: 0, wet: 1, rain: 1, amb: [0.43, 0.46, 0.51], air: [0.05, 0.05, 0.05] },
};
// what gets wet: [material, how much darker, how much smoother]
const WET = [['asphalt', 0.45, 0.8], ['paving', 0.3, 0.68], ['setts', 0.35, 0.7], ['block', 0.3, 0.66], ['brick', 0.3, 0.6], ['ground', 0.3, 0.5], ['timber', 0.3, 0.55], ['line', 0.15, 0.6], ['gravel', 0.25, 0.3], ['stone', 0.1, 0.25]];
const LAT = 51.5 * Math.PI / 180, DECL = -3.5 * Math.PI / 180, NOON = 780;   // where and when: an early autumn day, the sun due south at one o'clock
/** How high the sun stands at a time of day (minutes after midnight): sine of its height, below 0 at night. */
export const sunUp = (m) => { const H = (m - NOON) / 60 * 15 * Math.PI / 180; return Math.sin(LAT) * Math.sin(DECL) + Math.cos(LAT) * Math.cos(DECL) * Math.cos(H); };
const sstep = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b);
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const IRIS = 0x7d68f2;

const _grey = new THREE.Color(0.9, 0.92, 0.95), _c1 = new THREE.Color();
const _v1 = new THREE.Vector3(), _v2 = new THREE.Vector3(), _plane = new THREE.Plane(), _q1 = new THREE.Vector4(), _q2 = new THREE.Vector4();
const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

/**
 * Makes the renderer and waits for the graphics card. WebGPU where the browser has it; otherwise three.js falls back
 * to WebGL 2 by itself and runs the same shaders there. ?gl in the address forces the fallback.
 */
export async function makeRenderer(canvas) {
  const q = new URLSearchParams(location.search), KEY = 'sinter-webgl';
  let gl = q.has('gl');
  try { gl = gl || sessionStorage.getItem(KEY) === '1'; } catch (e) { /* storage blocked */ }
  const r = new THREE.WebGPURenderer({ canvas, antialias: false, powerPreference: 'high-performance', forceWebGL: gl });
  // If the graphics card drops WebGPU (a driver reset, a crash), the page comes back once on WebGL 2 for the rest
  // of the visit instead of going blank. The address, and so the page the visitor was on, is kept.
  let gone = false;
  const fallBack = (why) => {
    if (gone) return; gone = true;
    console.warn('WebGPU lost, reloading on WebGL 2:', why);
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { return; }
    location.reload();
  };
  r.onDeviceLost = (info) => fallBack(info && info.message);
  await r.init();
  // when the browser's graphics process goes away, the device is not always reported lost; its calls fail instead
  if (r.backend.isWebGPUBackend) {
    addEventListener('unhandledrejection', (e) => { const m = String(e.reason && e.reason.message || e.reason || ''); if (/Instance dropped|Instance reference no longer exists/.test(m)) fallBack(m); });
  }
  return r;
}

export class Viewer {
  constructor({ canvas, markers, chips, renderer, on = {} }) {
    this.canvas = canvas; this.markerHost = markers; this.chipHost = chips; this.on = on;
    this.mobile = matchMedia('(max-width: 720px), (pointer: coarse)').matches;
    this.reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const r = this.renderer = renderer;
    this.webgpu = !!r.backend.isWebGPUBackend;
    // the picture is tone mapped and turned into screen colours once, in the final pass (see post.js)
    r.outputColorSpace = THREE.LinearSRGBColorSpace;
    r.toneMapping = THREE.NoToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    this.post = new Post(r, { ao: !this.mobile, samples: 4 });
    this.still = this.mobile ? STILL_PHONE : STILL; this.refine = 0;
    this.look = { site: { ...LOOK.site }, tour: LOOK.tour };
    this.minutes = 730; this.weather = 'sunny';

    // the surface textures are drawn on the graphics card, once, before anything is built
    const SF = surfaces(r, { low: this.mobile });
    this.site = buildSite({ lowDetail: this.mobile, surfaces: SF });
    const scene = this.site.scene;
    this.sky = makeSky(); scene.add(this.sky);

    // image based light from the sky, plus the sun. The two pictures of the surroundings are each kept in one
    // texture that is drawn over when the hour or the weather changes, so no material has to be rebuilt for it.
    const pm = this.pm = new THREE.PMREMGenerator(r);
    const envScene = new THREE.Scene();
    this.envSky = makeSky(true); this.envScene = envScene;
    envScene.add(this.envSky);
    const bounce = new THREE.Mesh(new THREE.CircleGeometry(2000, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicNodeMaterial({ color: 0x8a8682 }));
    bounce.position.y = -3; envScene.add(bounce, envBackdrop());
    // the ground and the town in that picture are flat colours: they are dimmed with the daylight (see _env), or
    // at night they would go on lighting the walls as if it were day
    this.envFlat = [];
    envScene.traverse((o) => { if (o.isMesh && o !== this.envSky) { o.material.userData.c0 = o.material.color.clone(); this.envFlat.push(o.material); } });
    this.envRT = pm.fromScene(envScene, 0, 1, 5000);
    scene.environment = this.envRT.texture;
    scene.environmentIntensity = LIGHT.env;
    const roomEnv = pm.fromScene(new RoomEnvironment(), 0.03).texture;

    const sun = this.sun = new THREE.DirectionalLight(0xffffff, 9.5); sun.color.setRGB(1, 0.95, 0.88);
    sun.position.copy(SUN_DIR).multiplyScalar(430).add(new THREE.Vector3(0, 0, -8));
    sun.target.position.set(0, 0, -8);
    sun.castShadow = true;
    // one map for the estate and the streets round it, so the neighbours throw shadows too
    const reach = this.mobile ? 210 : 275;
    sun.shadow.mapSize.setScalar(this.mobile ? 2048 : 4096);
    const sc = sun.shadow.camera; sc.left = -reach; sc.right = reach; sc.top = reach; sc.bottom = -reach; sc.near = 90; sc.far = 800; sc.updateProjectionMatrix();
    sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.3; sun.shadow.radius = 1.7;
    sun.layers.enableAll();
    this.lightDir = SUN_DIR.clone();
    this.sunU = new THREE.Vector3(0, 1, 0).cross(SUN_DIR).normalize(); this.sunV = SUN_DIR.clone().cross(this.sunU).normalize();
    // the leaves look the sun's shadow up for themselves, for the light that comes through them (see the leaf material)
    const leafU = this.site.materials.leafCard.userData.uniforms;
    leafU.uSunCol.value.copy(sun.color).multiplyScalar(sun.intensity);
    // what the sunlit ground throws back up: warms the shaded sides and the undersides of the balconies
    const fill = this.fill = new THREE.DirectionalLight(0xffe9d0, 0.16);
    fill.position.set(0.45, -0.52, -0.6).multiplyScalar(300); fill.layers.enableAll();
    scene.add(fill);
    // the ground's share of the light: what the lit paving and lawns throw back up
    const ground = this.groundL = new THREE.HemisphereLight(0x000000, 0x8b8a94, Math.PI * LIGHT.env * LOOK.site.bounce); ground.layers.enableAll();
    scene.add(ground);
    scene.add(sun, sun.target);
    // the shadow map is only redrawn when the sun moves or a tower is hidden
    sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true;

    this.interior = new Interior(SUN_DIR, SF);
    this.interior.setEnvironment(roomEnv);

    this.cam = new THREE.PerspectiveCamera(HOME.fov, 1, 3, 6000);
    this.tcam = new THREE.PerspectiveCamera(72, 1, 0.05, 120);
    this.xcam = new THREE.PerspectiveCamera(72, 1, 1.2, 6000);
    this.cur = { ...HOME }; this.goal = { ...HOME };
    this.vaz = 0; this.inset = { x: 0, y: 0 }; this.insetGoal = { x: 0, y: 0 };
    this.mode = 'site'; this.view = { type: 'overview' };
    this.motion = !this.reduced; this.time = 0; this.dirty = true; this.last = performance.now(); this.acc = 0;
    this.sel = null; this.hov = null;
    this.ray = new THREE.Raycaster();
    this.tour = null;
    this.cache = { plan: {}, thumb: {} };

    this.hiSel = this._makeBox(0x7a62ff, 0.5, 1);
    this.hiHov = this._makeBox(0xcfc6ff, 0.2, 0.7);
    // the still world is layer 0; what moves or lights up is layer 1 and is drawn over the settled picture
    for (const o of this.site.overlay.objects) o.traverse((c) => c.layers.set(1));
    for (const m of this.site.overlay.materials) overlayPatch(m);
    this.cam.layers.set(0);
    // baked light: how much sky each spot sees, and the sunlight the ground and walls throw back (see gi.js)
    this.sky.userData.sky = true;
    this.gi = null;
    const giQ = new URLSearchParams(location.search).get('gi');
    if (giQ !== 'off') {
      try {
        this.gi = new GI(r, { tier: giQ === 'phone' || giQ === 'desktop' ? giQ : this.mobile ? 'phone' : 'desktop' });
        for (const m of Object.values(this.site.materials)) giMaterial(m);
        eachMaterial(scene, (m) => giMaterial(m));
        this.gi.refresh(); this.gi.start(this);
      } catch (e) { console.warn('baked lighting is off:', e); this.gi = null; }
    }
    this._bakeSurroundings();
    // the photographed sky comes in when it has loaded; the painted one stands in until then (and with ?sky=off)
    if (new URLSearchParams(location.search).get('sky') !== 'off') {
      new THREE.TextureLoader().load(this.mobile ? 'sky/sky-2k.webp' : 'sky/sky-4k.webp', (t) => {
        t.colorSpace = THREE.NoColorSpace; t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping;
        t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.flipY = false; t.needsUpdate = true;
        SKYU.tSky.value = t; SKYU.on.value = 1;
        this._envBake();
        this.on.sky && this.on.sky();
      }, undefined, () => console.warn('the photographed sky did not load; the painted sky stays'));
    }
    this._buildMarkers();
    this._bind();
    this.resize();
    this._tick = this._tick.bind(this);
    requestAnimationFrame(this._tick);
  }

  // ---------------------------------------------------------------- highlights
  _makeBox(color, fill, line) {
    const g = new THREE.BoxGeometry(1, 1, 1);
    const m = new THREE.Mesh(g, new THREE.MeshBasicNodeMaterial({ color, transparent: true, opacity: fill, depthWrite: false, fog: false }));
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicNodeMaterial({ color, transparent: true, opacity: line, depthTest: false, fog: false }));
    m.add(e); m.renderOrder = 6; e.renderOrder = 7; m.visible = false;
    overlayPatch(m.material); overlayPatch(e.material, false); m.layers.set(1); e.layers.set(1);
    return m;
  }

  _placeBox(mesh, h) {
    if (!h) { mesh.visible = false; if (mesh.parent) mesh.parent.remove(mesh); return; }
    const fy = floorY(h.floor);
    let x0 = -(HW + 1.75), x1 = HW + 1.75, z0 = -(HD + 0.15), z1 = HD + 0.15;
    if (h.slot) {
      const b = slotBox(h.slot);
      x0 = h.slot.sx > 0 ? 0 : -(HW + 1.75); x1 = h.slot.sx > 0 ? HW + 1.75 : 0;
      z0 = b[1] - (h.slot.sz < 0 ? 0.15 : 0); z1 = b[3] + (h.slot.sz > 0 ? 0.15 : 0);
    }
    mesh.position.set((x0 + x1) / 2, fy + FLOOR_H / 2 - 0.2, (z0 + z1) / 2);
    mesh.scale.set(x1 - x0, FLOOR_H - 0.04, z1 - z0);
    this.site.towerGroups[h.tower.id].add(mesh);
    mesh.visible = true;
  }

  setSelection(sel) { this.sel = sel; this._placeBox(this.hiSel, sel); this.redraw = true; }
  setHover(h) {
    const same = (a, b) => (!a && !b) || (a && b && a.tower === b.tower && a.floor === b.floor && a.slot === b.slot);
    if (same(h, this.hov)) return;
    this.hov = h; this._placeBox(this.hiHov, h); this.redraw = true;
  }

  // ------------------------------------------------------------------- markers
  _buildMarkers() {
    this.markers = TOWERS.map((t) => {
      const el = document.createElement('button');
      el.className = 'marker';
      el.type = 'button';
      el.innerHTML = `<span class="marker-id">${t.id}</span><span class="marker-name">${t.name}</span><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`;
      el.setAttribute('aria-label', `${t.name}, ${t.id} Kulesi, ${t.floors} kat`);
      el.addEventListener('click', () => this.on.marker && this.on.marker(t));
      this.markerHost.appendChild(el);
      return { el, t, p: new THREE.Vector3(t.x, t.height + 7, t.z) };
    });
  }

  _layoutMarkers() {
    const W = this.canvas.clientWidth, H = this.canvas.clientHeight, v = new THREE.Vector3(), o = this.cam.position;
    const show = this.mode === 'site', compact = this.view.type !== 'overview', bw = compact ? 30 : 0, bh = compact ? 30 : 34;
    const placed = [];
    const order = this.markers.slice().sort((a, b) => Math.hypot(a.t.x - o.x, a.t.z - o.z) - Math.hypot(b.t.x - o.x, b.t.z - o.z));
    for (const m of order) {
      v.copy(m.p).project(this.cam);
      const ok = show && v.z < 1 && this.site.towerGroups[m.t.id].visible;
      m.el.style.display = ok ? '' : 'none';
      if (!ok) continue;
      const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
      m.el.classList.toggle('is-current', compact && this.view.tower === m.t);
      m.el.classList.toggle('is-compact', compact);
      const w = bw || m.w || (m.w = m.el.offsetWidth || 120);
      // labels of towers further back step up until they are clear of the ones in front
      let lift = 0;
      for (let pass = 0; pass < 7; pass++) {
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
    this.view = view;
    const g = this.goal;
    if (view.type === 'overview') {
      Object.assign(g, { el: HOME.el, dist: HOME.dist * this._fit(), tx: HOME.tx, ty: HOME.ty, tz: HOME.tz, fov: HOME.fov, lift: HOME.lift * clamp(this.canvas.clientWidth / Math.max(1, this.canvas.clientHeight), 0.4, 1) });
      g.az = this.cur.az + wrap(HOME.az - this.cur.az);
    } else {
      const t = view.tower, fy = floorY(view.floor || Math.ceil(t.floors / 2));
      let lx = 0, lz = 0, dist = 140, dir;
      if (view.slot) {
        const b = slotBox(view.slot); lx = (b[0] + b[2]) / 2 * 0.6; lz = (b[1] + b[3]) / 2 * 0.6; dist = 108;
        dir = towerToWorld({ x: 0, z: 0, rot: t.rot }, view.slot.sx * 0.72, view.slot.sz * 0.7);
      } else {
        // look at the garden front, from whichever diagonal is further from the neighbours
        const a = towerToWorld({ x: 0, z: 0, rot: t.rot }, 0.74, 0.67), b = towerToWorld({ x: 0, z: 0, rot: t.rot }, 0.74, -0.67);
        const far = (d) => Math.hypot(t.x + d[0] * 120, t.z + 8 + d[1] * 120);
        dir = far(a) > far(b) ? a : b;
      }
      const [wx, wz] = towerToWorld(t, lx, lz);
      const az = Math.atan2(dir[0], dir[1]);
      // keep the current angle when it already shows this face well
      const keep = this._prevTower === t && Math.cos(az - this.cur.az) > 0.45;
      const ty = view.slot ? fy * 0.8 + t.height * 0.1 : fy * 0.5 + t.height * 0.25;
      Object.assign(g, { tx: wx, ty, tz: wz, dist: dist * Math.max(1, this._fit() * 0.82), el: view.slot ? 0.4 : 0.42, fov: NEAR.fov, lift: NEAR.lift });
      g.az = keep ? this.goal.az : this.cur.az + wrap(az - this.cur.az);
      this._prevTower = t;
    }
    if (view.type === 'overview') this._prevTower = null;
    this.vaz = 0;
    if (instant) Object.assign(this.cur, this.goal);
    this.dirty = true;
  }

  _fit() { const a = this.canvas.clientWidth / Math.max(1, this.canvas.clientHeight); return Math.max(1, 1.02 / a); }

  /** Pixels of the viewport covered by panels (left side on desktop, bottom sheet on phones). */
  setInset(x, y) { this.insetGoal = { x, y }; this.dirty = true; }

  zoomBy(f) {
    if (this.mode === 'tour') { this.tour.fovGoal = clamp(this.tour.fovGoal * f, 34, 88); return; }
    const lim = this.view.type === 'overview' ? [80, 380 * this._fit()] : [40, 230];
    this.goal.dist = clamp(this.goal.dist * f, lim[0], lim[1]); this.dirty = true;
  }

  reset() {
    if (this.mode === 'tour') { const d = this.interior.look(this.tour.room); this.tour.yawGoal = this.tour.yaw + wrap(Math.atan2(d.x, -d.z) - this.tour.yaw); this.tour.pitchGoal = this.interior.tilt(this.tour.room); this.tour.fovGoal = 72; return; }
    this.setView(this.view);
  }

  setMotion(on) { this.motion = on; this.dirty = true; }

  /** The time of day, in minutes after midnight. */
  setTime(minutes) { this.minutes = THREE.MathUtils.clamp(+minutes || 0, 0, 1440); this._env(); }

  /** 'sunny', 'overcast' or 'rainy'. */
  setWeather(name) { this.weather = WEATHER[name] ? name : 'sunny'; this._env(); }

  /**
   * Sets the sun, the sky, the air and the grade for the hour and the weather. The lamps and colours change at once;
   * the two pictures of the surroundings that light and mirror the scene are redrawn a moment after the last change.
   */
  _env() {
    const W = WEATHER[this.weather], scene = this.site.scene, base = LOOK.site, L = this.look.site;
    // where the sun is: east is +x, south +z
    const H = (this.minutes - NOON) / 60 * 15 * Math.PI / 180;
    const up = Math.sin(LAT) * Math.sin(DECL) + Math.cos(LAT) * Math.cos(DECL) * Math.cos(H);
    SUN_DIR.set(-Math.cos(DECL) * Math.sin(H), up, -(Math.cos(LAT) * Math.sin(DECL) - Math.sin(LAT) * Math.cos(DECL) * Math.cos(H))).normalize();
    const day = sstep(-0.09, 0.1, up), gold = (1 - sstep(0.06, 0.38, up)) * sstep(-0.16, -0.03, up) * (1 - W.cover), power = sstep(-0.02, 0.22, up), dusk = 1 - sstep(-0.02, 0.16, up);
    // Night. A full moon stands opposite the sun: it rises as the sun sets and is highest at midnight. Once the sun
    // is down and its lamp is out, the same lamp becomes the moon: dim, cool, and it still throws shadows.
    const night = sstep(0.03, 0.2, -up), moonUp = up < -0.025, moonP = night * (1 - 0.92 * W.cover);
    const moon = (this.moonDir || (this.moonDir = new THREE.Vector3())).copy(SUN_DIR).negate();
    // the small hours, when most windows have gone dark: from about eleven until five
    const hh = this.minutes / 60 + (this.minutes < 720 ? 24 : 0);
    ENVU.uLate.value = sstep(22.5, 25, hh) * (1 - sstep(28.5, 30, hh));
    // the lamp never goes quite down to the horizon, so shadows stay shadows
    this.lightDir.copy(moonUp ? moon : SUN_DIR); this.lightDir.y = Math.max(this.lightDir.y, 0.075); this.lightDir.normalize();
    this.sunU.set(0, 1, 0).cross(this.lightDir).normalize(); this.sunV.copy(this.lightDir).cross(this.sunU).normalize();
    this._sunIdx = -1;
    // white through the day; it only warms in the last hour or so above the horizon
    const warm = sstep(0.0, 0.26, up);
    if (moonUp) this.sun.color.setRGB(0.6, 0.74, 1); else this.sun.color.setRGB(1, 0.62 + 0.33 * warm, 0.36 + 0.52 * warm).lerp(_grey, W.cover * 0.85);
    this.sun.intensity = moonUp ? LIGHT.moon * moonP : LIGHT.sun * power * W.sun;
    this.fill.intensity = 0.16 * power * W.sun;
    const leafU = this.site.materials.leafCard.userData.uniforms;
    leafU.uSunCol.value.copy(this.sun.color).multiplyScalar(this.sun.intensity); leafU.uSunDirW.value.copy(this.lightDir);
    // the air and the sky
    // (at night the sky gives almost nothing: the moon, the lit windows and the street lamps do the work)
    const k = 0.03 + 0.97 * day - 0.012 * night;
    leafU.uLeafSky.value = k * (1 - 0.3 * W.cover);
    AIR.amb.setRGB(W.amb[0] * k, W.amb[1] * k, W.amb[2] * k).lerp(_c1.setRGB(0.5 * k, 0.42 * k, 0.5 * k), gold * 0.35);
    AIR.sun.setRGB(W.air[0], W.air[1], W.air[2]).lerp(_c1.setRGB(0.8, 0.46, 0.26), gold * 0.7).multiplyScalar(k);
    HAZE.copy(AIR.sun).multiplyScalar(airPhase(0)).add(AIR.amb);
    { const f = k * (0.45 + 0.55 * power); for (const m of this.envFlat || []) m.color.copy(m.userData.c0).multiplyScalar(f); }
    for (const sk of [this.sky, this.envSky]) { const u = sk.material.uniforms; u.sun.value.copy(SUN_DIR); u.wx.value.set(W.cover, W.dark); u.tod.value.set(k, gold); u.nt.value.set(moon.x, moon.y, moon.z, night * (1 - W.cover)); }
    ENVU.uDusk.value = Math.max(dusk, W.dark * 0.35);
    // the grade follows: the eye opens up as the light goes, colour drains under cloud, the haze thickens in rain
    // (at dusk only: once it is night the eye stays dark, so night looks like night and the lights stand out)
    L.exposure = base.exposure * Math.min(W.exposure * (1 + 1.5 * (1 - sstep(0.0, 0.32, up)) * (1 - 0.7 * night)), 3.9);
    L.saturation = base.saturation * W.sat; L.vibrance = base.vibrance * W.sat;
    L.fog = base.fog * W.fog; L.shaft = base.shaft * W.shaft * (1 + 1.2 * gold) * (1 - night); L.rain = W.rain;
    L.glow = base.glow * (1 + 0.8 * dusk);
    // what the lit ground throws back up goes with the light that reaches it
    L.bounce = base.bounce * k * (0.3 + 0.7 * power * (W.cover ? 0.35 : 1));
    this._bounce0 = L.bounce; this._giLook();
    // wet ground is darker and shines
    if (!this._dry) this._dry = WET.map(([n, dk, sm]) => { const m = this.site.materials[n]; return m ? { m, c: m.color.clone(), r: m.roughness, dk, sm } : null; }).filter(Boolean);
    for (const d of this._dry) { d.m.color.copy(d.c).multiplyScalar(1 - d.dk * W.wet); d.m.roughness = d.r * (1 - d.sm * W.wet); }
    this.site.water.uniforms.uRainW.value = W.rain;
    // the lamps' light on the ground comes up with the dusk
    const lp = this.site.lampPools; if (lp) { lp.material.opacity = dusk; lp.visible = dusk > 0.01; }
    this._shadowDirty(); this.dirty = true;
    clearTimeout(this._envT);
    this._envT = setTimeout(() => this._envBake(), 260);
  }

  /**
   * With the baked light in, the two stand-ins for it are turned down: the flat lift from below that passed for
   * bounced sunlight, and the wide screen-space shading that passed for the shade between the buildings.
   */
  _giLook() {
    const on = !!this.gi && this.gi.ready && !this.gi.failed, base = LOOK.site, L = this.look.site;
    L.bounce = (this._bounce0 ?? base.bounce) * (on ? 0.5 : 1);
    L.ao2 = base.ao2 * (on ? 0.5 : 1); L.ao2Still = base.ao2Still * (on ? 0.5 : 1);
  }

  /** The sun's shadows are drawn again with the next picture. */
  _shadowDirty() { this.sun.shadow.needsUpdate = true; }

  /** A new frame for the things three.js does once a frame (shadow maps among them). */
  _frame() { const nf = this.renderer._nodes && this.renderer._nodes.nodeFrame; if (nf) nf.update(); }

  /** Redraws the light the sky gives and what the shiny things mirror, after the hour or the weather has changed. */
  _envBake() {
    if (!this.renderer || !this.envScene) return;
    this._frame();
    this.pm.fromScene(this.envScene, 0, 1, 5000, { renderTarget: this.envRT });
    this._bakeSurroundings();
    if (this.gi) this.gi.refresh();
    this._sunIdx = -1; this._shadowDirty(); this.dirty = true;
  }

  // ------------------------------------------------------------------- picking
  pick(clientX, clientY) {
    if (this.mode !== 'site') return null;
    const rect = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    this.ray.setFromCamera(ndc, this.cam);
    const o = this.ray.ray.origin, d = this.ray.ray.direction;
    let best = null;
    for (const t of TOWERS) {
      if (!this.site.towerGroups[t.id].visible) continue;
      const hit = this._rayTower(t, o, d, 0);
      if (hit !== null && (!best || hit < best.k)) best = { k: hit, t };
    }
    if (!best) return null;
    const k = best.k + 0.08, t = best.t;
    const [lx, lz] = worldToTower(t, o.x + d.x * k, o.z + d.z * k);
    const y = o.y + d.y * k;
    const floor = clamp(Math.floor((y - GROUND_H) / FLOOR_H) + 1, 1, t.floors);
    return { tower: t, floor, slot: slotAt(lx, lz) };
  }

  /**
   * What the lens focuses on: the tower in the middle of the picture where there is one, so the building looked at
   * is sharp and the city behind it falls soft; otherwise the point the camera turns about.
   */
  _focus() {
    const cam = this.cam, c = this.cur;
    let F = cam.position.distanceTo(_v1.set(c.tx, c.ty + c.lift * c.dist, c.tz));
    const o = cam.position;
    for (const [x, y] of [[0, 0], [-0.22, 0], [0.22, 0], [0, 0.22], [0, -0.22]]) {
      const d = _v2.set(x, y, 0.5).unproject(cam).sub(o).normalize();
      for (const t of TOWERS) {
        if (!this.site.towerGroups[t.id].visible) continue;
        const hit = this._rayTower(t, o, d, 0);
        if (hit !== null && hit > 4 && hit < F) F = hit;
      }
    }
    return F;
  }

  /** Distance along a world ray to a tower's volume, or null. */
  _rayTower(t, o, d, grow) {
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

  _ghost() {
    this._ghostSet();
    // a tower that is hidden throws no shadow either, so the shadows are redrawn when the set changes
    let key = ''; for (const t of TOWERS) key += this.site.towerGroups[t.id].visible ? '1' : '0';
    if (key !== this._ghostKey) { this._ghostKey = key; this._shadowDirty(); }
  }

  _ghostSet() {
    // hide neighbours that stand between the camera and the tower being studied
    const groups = this.site.towerGroups;
    if (this.mode === 'tour') { for (const t of TOWERS) groups[t.id].visible = t !== this.tour.unit.tower; return; }
    if (this.view.type === 'overview') { for (const t of TOWERS) groups[t.id].visible = true; return; }
    const o = this.cam.position, target = new THREE.Vector3(this.cur.tx, this.cur.ty, this.cur.tz);
    const d = target.clone().sub(o), len = d.length(); d.normalize();
    for (const t of TOWERS) {
      if (t === this.view.tower) { groups[t.id].visible = true; continue; }
      const k = this._rayTower(t, o, d, 3);
      groups[t.id].visible = !(k !== null && k < len - 8);
    }
  }

  // --------------------------------------------------------------------- input
  _bind() {
    const c = this.canvas, P = new Map();
    let drag = null, pinch = null;
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    c.addEventListener('pointerdown', (e) => {
      c.setPointerCapture(e.pointerId);
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size === 1) drag = { x: e.clientX, y: e.clientY, moved: 0, pan: e.button === 2 || e.shiftKey, t: e.timeStamp };
      else if (P.size === 2) { const [a, b] = [...P.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; if (drag) drag.moved = 99; }
      this.vaz = 0; this.setHover(null);
    });
    c.addEventListener('pointermove', (e) => {
      if (!P.has(e.pointerId)) { if (e.pointerType === 'mouse') this._hoverAt = { x: e.clientX, y: e.clientY }; return; }
      const prev = P.get(e.pointerId), dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      P.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (P.size === 2 && pinch) {
        const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        this.zoomBy(pinch.d / Math.max(1, d));
        if (this.mode === 'site') this._pan(mx - pinch.mx, my - pinch.my);
        pinch = { d, mx, my };
        return;
      }
      if (!drag) return;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      if (this.mode === 'tour') {
        const k = 0.0042 * (this.tour.fov / 72);
        this.tour.yawGoal -= dx * k; this.tour.pitchGoal = clamp(this.tour.pitchGoal + dy * k, -1.35, 1.35);
        if (drag.moved > 6) this.on.interact && this.on.interact();
        return;
      }
      if (drag.pan) { this._pan(dx, dy); return; }
      const daz = -dx * 0.0052;
      this.goal.az += daz; this.vaz = daz / 0.016;
      this.goal.el = clamp(this.goal.el + dy * 0.0032, -0.5, 1.2);
      if (drag.moved > 6) this.on.interact && this.on.interact();
      this.dirty = true;
    });
    const up = (e) => {
      if (!P.has(e.pointerId)) return;
      P.delete(e.pointerId);
      if (P.size < 2) pinch = null;
      if (P.size === 0 && drag) {
        const click = drag.moved < 7 && e.timeStamp - drag.t < 600;
        if (click) { this.vaz = 0; if (this.mode === 'site') this.on.pick && this.on.pick(this.pick(e.clientX, e.clientY)); } else if (Math.abs(this.vaz) < 0.25) this.vaz = 0;
        drag = null;
      }
    };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('pointerleave', () => { this._hoverAt = null; this.setHover(null); this.on.hover && this.on.hover(null); });
    c.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && this.mode === 'site') { this.goal.az += e.deltaX * 0.0022; this.dirty = true; return; }
      this.zoomBy(Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0014)));
      this.on.interact && this.on.interact();
    }, { passive: false });
  }

  _pan(dx, dy) {
    const k = this.cur.dist * 0.0011, az = this.cur.az;
    // screen right is (cos az, -sin az) on the ground; screen up points away from the camera
    this.goal.tx = clamp(this.goal.tx - (Math.cos(az) * dx - Math.sin(az) * dy * 1.6) * k, -80, 80);
    this.goal.tz = clamp(this.goal.tz - (-Math.sin(az) * dx - Math.cos(az) * dy * 1.6) * k, -140, 90);
    this.dirty = true;
  }

  faceNorth() {
    if (this.mode === 'tour') { this.tour.yawGoal = this.tour.yaw + wrap(-this.tour.yaw); return; }
    this.goal.az = this.cur.az + wrap(-this.cur.az); this.vaz = 0; this.dirty = true;
  }

  rotateBy(a) { if (this.mode === 'tour') this.tour.yawGoal += a; else { this.goal.az += a; this.dirty = true; } }

  // ---------------------------------------------------------------------- tour
  enterTour(unit, roomId) {
    const first = !this.tour || this.tour.unit !== unit;
    if (first) {
      this.interior.place(unit);
      const d = this.interior.look(roomId);
      const yaw = Math.atan2(d.x, -d.z);
      const tilt = this.interior.tilt(roomId);
      this.tour = { unit, room: roomId, pos: this.interior.eye(roomId), yaw, yawGoal: yaw, pitch: tilt, pitchGoal: tilt, fov: 72, fovGoal: 72, path: null };
      this.mode = 'tour';
      this.setHover(null);
    } else if (this.tour.room !== roomId) this._walk(roomId);
    this._buildChips();
    this.dirty = true;
  }

  exitTour() {
    if (this.mode !== 'tour') return;
    this.mode = 'site'; this.tour = null; this.chipHost.innerHTML = ''; this.chips = [];
    this.dirty = true;
  }

  _walk(roomId) {
    const T = this.tour, links = this.interior.current.links;
    // breadth-first search through doorways
    const prev = { [T.room]: null }, queue = [T.room];
    while (queue.length) {
      const r = queue.shift();
      if (r === roomId) break;
      for (const l of links) { const n = l.a === r ? l.b : l.b === r ? l.a : null; if (n && !(n in prev)) { prev[n] = r; queue.push(n); } }
    }
    const rooms = []; for (let r = roomId; r; r = prev[r]) rooms.unshift(r);
    const pts = [T.pos.clone()];
    if (rooms[0] === T.room) for (let i = 0; i < rooms.length - 1; i++) { const d = this.interior.doorBetween(rooms[i], rooms[i + 1]); if (d) pts.push(d); }
    pts.push(this.interior.eye(roomId));
    let len = 0; const cum = [0];
    for (let i = 1; i < pts.length; i++) { len += pts[i].distanceTo(pts[i - 1]); cum.push(len); }
    T.path = { pts, cum, len, t: 0, dur: clamp(len / 3.4, 0.7, 2.6) };
    T.room = roomId;
    const d = this.interior.look(roomId);
    T.yawGoal = T.yaw + wrap(Math.atan2(d.x, -d.z) - T.yaw); T.pitchGoal = this.interior.tilt(roomId);
  }

  _buildChips() {
    this.chipHost.innerHTML = '';
    this.chips = this.interior.waypoints(this.tour.room).map((w) => {
      const el = document.createElement('button');
      el.type = 'button'; el.className = 'chip-way';
      el.innerHTML = `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5m-6 6 6-6 6 6"/></svg><span>${w.name}</span>`;
      el.setAttribute('aria-label', `${w.name}: buraya geç`);
      el.addEventListener('click', () => this.on.waypoint && this.on.waypoint(w.to));
      this.chipHost.appendChild(el);
      return { el, w };
    });
  }

  _layoutChips() {
    if (!this.chips) return;
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight, v = new THREE.Vector3();
    const moving = !!this.tour.path;
    for (const c of this.chips) {
      v.copy(c.w.pos).project(this.tcam);
      const ok = !moving && v.z < 1 && Math.abs(v.x) < 0.94 && Math.abs(v.y) < 0.8;
      c.el.style.opacity = ok ? 1 : 0; c.el.style.pointerEvents = ok ? '' : 'none';
      c.el.style.transform = `translate(${((v.x * 0.5 + 0.5) * w).toFixed(1)}px, ${((-v.y * 0.5 + 0.5) * h).toFixed(1)}px) translate(-50%, -50%)`;
    }
  }

  // ---------------------------------------------------------------- snapshots
  /**
   * A small picture of the interior, as a data URL. It is drawn at once, into a target of its own, and read back from
   * the graphics card a moment later, so the answer comes as a promise. Pictures are made one after the other.
   */
  _snapshot(w, h, bg, set, cam) {
    const job = async () => {
      const r = this.renderer;
      if (!this.snap) {
        const S = this.snap = { hdr: new THREE.RenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }), out: new THREE.RenderTarget(1, 1), bg: uniform(new THREE.Color()), quad: new THREE.QuadMesh() };
        const t = texture(S.hdr.texture).sample(uv());
        const m = new THREE.NodeMaterial(); m.depthTest = false; m.depthWrite = false;
        // the room is tone mapped; the paper behind it is left exactly the colour asked for
        m.fragmentNode = vec4(mix(S.bg, sRGBTransferOETF(neutralToneMapping(t.rgb.div(t.a.max(0.001)), 1.04)), t.a), 1.0);
        S.quad.material = m;
      }
      const S = this.snap, col = r.getClearColor(new THREE.Color()), al = r.getClearAlpha();
      S.hdr.setSize(w, h); S.out.setSize(w, h); S.bg.value.set(bg).convertLinearToSRGB();
      this._frame();
      set();
      r.setClearColor(0x000000, 0);
      r.setRenderTarget(S.hdr); r.render(this.interior.scene, cam);
      r.setClearColor(col, al);
      r.setRenderTarget(S.out); S.quad.render(r); r.setRenderTarget(null);
      if (this.tour) this.interior.place(this.tour.unit);
      this.dirty = true;
      const px = await r.readRenderTargetPixelsAsync(S.out, 0, 0, w, h);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'), im = g.createImageData(w, h), flip = !this.webgpu;
      for (let y = 0; y < h; y++) { const sy = flip ? h - 1 - y : y; im.data.set(px.subarray(sy * w * 4, (sy + 1) * w * 4), y * w * 4); }
      g.putImageData(im, 0, 0);
      let url = c.toDataURL('image/webp', 0.9);
      if (!url.startsWith('data:image/webp')) url = c.toDataURL('image/jpeg', 0.9);
      return url;
    };
    const p = (this._snapQ || Promise.resolve()).then(job);
    this._snapQ = p.catch(() => null);
    return p;
  }

  /** Furnished plan: the 3D apartment seen from straight above. Null until it has been drawn; on.snapshot says when. */
  planImage(tpl) {
    const C = this.cache.plan;
    if (tpl.key in C) return C[tpl.key];
    C[tpl.key] = null;
    const [x0, z0, x1, z1] = planBounds(tpl), W = x1 - x0, H = z1 - z0, k = Math.min(118, 1900 / W);
    const cam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 0.1, 60);
    cam.position.set((x0 + x1) / 2, 25, (z0 + z1) / 2); cam.up.set(0, 0, -1); cam.lookAt((x0 + x1) / 2, 0, (z0 + z1) / 2);
    this._snapshot(Math.round(W * k), Math.round(H * k), 0xf4f2ee, () => {
      this.interior.placeNeutral(tpl, 'plan');
      this.interior.sun.intensity = 2.1;
      // (the light is put back once this picture is drawn; see the next job or the tour)
      queueMicrotask(() => { this.interior.sun.intensity = 3.6; });
    }, cam).then((url) => { C[tpl.key] = url; this.on.snapshot && this.on.snapshot(); }).catch((e) => console.warn('plan picture', e));
    return null;
  }

  /** Small preview of each room for the tour strip. Null until they have been drawn; on.snapshot says when. */
  roomThumbs(tpl) {
    const C = this.cache.thumb;
    if (tpl.key in C) return C[tpl.key];
    C[tpl.key] = null;
    const out = {};
    Promise.all(tpl.tour.map((id) => {
      const cam = new THREE.PerspectiveCamera(78, 168 / 120, 0.05, 80);
      return this._snapshot(336, 240, 0xb7d0e6, () => {
        this.interior.placeNeutral(tpl, 'tour');
        const eye = this.interior.eye(id), d = this.interior.look(id);
        if (id === 'balcony') { const b = tpl.balcony.rect; eye.set(b[2] - 0.3, 1.5, (b[1] + b[3]) / 2 - 0.15); d.set(-1, 0, 0.1).normalize(); }
        cam.position.copy(eye); cam.lookAt(eye.clone().add(d).add(new THREE.Vector3(0, -0.12, 0)));
      }, cam).then((url) => { out[id] = url; });
    })).then(() => { C[tpl.key] = out; this.on.snapshot && this.on.snapshot(); }).catch((e) => console.warn('room pictures', e));
    return null;
  }

  // ---------------------------------------------------------------------- loop
  resize() {
    const w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1;
    // the canvas is kept near the screen's own pixels; the world is drawn larger than that and scaled down
    // (a canvas smaller than the screen's pixels gets stretched by the browser, which shows as soft, stepped edges,
    // so on a computer it is allowed the screen's full resolution up to 4K)
    const pr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt((this.mobile ? 2.0e6 : 8.4e6) / (w * h)));
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    const buf = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    // the world is never drawn smaller than the canvas, even on a machine that is struggling
    const k = this.scaleDown || 1, budget = (this.mobile ? 2.4e6 : 9.5e6) * k;
    this.post.setSize(buf.x, buf.y, clamp(Math.sqrt(budget / (buf.x * buf.y)), 1, 2));
    for (const c of [this.cam, this.tcam, this.xcam]) { c.aspect = w / h; c.updateProjectionMatrix(); }
    if (this.view.type === 'overview') this.goal.dist = clamp(this.goal.dist, 80, 380 * this._fit());
    if (this.view.type === 'overview' && Math.abs(this.goal.dist - HOME.dist * (this._lastFit || 1)) < 1) this.goal.dist = HOME.dist * this._fit();
    this._lastFit = this._fit();
    this.dirty = true;
  }

  _updateRig(dt) {
    const c = this.cur, g = this.goal, k = 1 - Math.exp(-dt * 7);
    if (Math.abs(this.vaz) > 0.002 && !this._dragging) { g.az += this.vaz * dt; this.vaz *= Math.exp(-dt * 3.2); } else this.vaz = 0;
    let moved = 0;
    for (const key of ['az', 'el', 'dist', 'tx', 'ty', 'tz', 'fov', 'lift']) { const d = (g[key] - c[key]) * k; c[key] += d; moved += Math.abs(d) * (key === 'az' || key === 'el' || key === 'lift' ? 200 : 1); }
    for (const key of ['x', 'y']) { const d = (this.insetGoal[key] - this.inset[key]) * k; this.inset[key] += d; moved += Math.abs(d); }
    // Dragging down past the lowest camera position tilts the view up instead, so the sky and the sun can be seen.
    const el = Math.max(c.el, 0.07), up = Math.max(0, 0.07 - c.el), ce = Math.cos(el);
    this.cam.position.set(c.tx + Math.sin(c.az) * ce * c.dist, c.ty + Math.sin(el) * c.dist, c.tz + Math.cos(c.az) * ce * c.dist);
    this.cam.lookAt(c.tx, c.ty + (c.lift + up * 1.15) * c.dist, c.tz);
    if (Math.abs(this.cam.fov - c.fov) > 0.01) { this.cam.fov = c.fov; this.cam.updateProjectionMatrix(); }
    this._shift(this.cam, 0, 0, true);
    return moved > 0.004 || Math.abs(this.vaz) > 0.002;
  }

  _updateTour(dt) {
    const T = this.tour, k = 1 - Math.exp(-dt * 9);
    let moved = Math.abs(T.yawGoal - T.yaw) + Math.abs(T.pitchGoal - T.pitch) + Math.abs(T.fovGoal - T.fov) * 0.01;
    T.yaw += (T.yawGoal - T.yaw) * k; T.pitch += (T.pitchGoal - T.pitch) * k; T.fov += (T.fovGoal - T.fov) * k;
    if (T.path) {
      const p = T.path; p.t = Math.min(1, p.t + (this.realDt || dt) / p.dur);
      const d = smooth(p.t) * p.len;
      let i = 1; while (i < p.cum.length - 1 && p.cum[i] < d) i++;
      const f = (d - p.cum[i - 1]) / (p.cum[i] - p.cum[i - 1] || 1);
      T.pos.lerpVectors(p.pts[i - 1], p.pts[i], f);
      if (p.t >= 1) T.path = null;
      moved += 1;
    }
    const cp = Math.cos(T.pitch);
    const dir = new THREE.Vector3(Math.sin(T.yaw) * cp, Math.sin(T.pitch), -Math.cos(T.yaw) * cp);
    for (const c of [this.tcam, this.xcam]) { c.position.copy(T.pos); c.lookAt(T.pos.clone().add(dir)); if (Math.abs(c.fov - T.fov) > 0.01) { c.fov = T.fov; c.updateProjectionMatrix(); } }
    return moved > 0.0004;
  }

  /**
   * Light for sample i of the still picture. It is the same for every sample: the sun stays at one point and the
   * sky's light is the plain image-based light, so the picture has the same light and shadows while the view turns
   * as it has once it has settled.
   */
  _sun(i) {
    this.site.scene.environmentIntensity = LIGHT.env;
    // light off the sunlit ground: a lift that is always there, on top of the baked bounce
    this.groundL.intensity = Math.PI * LIGHT.env * this.look.site.bounce;
    if (this._sunIdx !== undefined && this._sunIdx >= 0) return;
    this._sunIdx = i;
    this.sun.position.copy(this.lightDir).multiplyScalar(430).add(this.sun.target.position);
    this._shadowDirty();
  }

  /**
   * The world as the water sees it: drawn from the camera's mirror image below the surface, once for each still.
   * The water's shader looks the picture up by where each point of the surface falls in it.
   */
  _mirror(on) {
    const W = this.site.water, cam = this.cam;
    if (!W || !W.mesh) return;
    cam.updateMatrixWorld();
    this._wet = 0;
    if (!on || this.mobile || cam.position.y <= W.y + 0.1) { W.uniforms.uReflOn.value = 0; return; }
    // in rain the mirror is laid on the ground, a hand's breadth above the pool, and the wet paving uses it too
    const wet = this.wetMirror === false ? 0 : WEATHER[this.weather].wet || 0, Y = wet > 0 ? 0 : W.y;
    const m = this.mcam || (this.mcam = new THREE.PerspectiveCamera());
    const p = cam.position, d = _v1.set(0, 0, -1).transformDirection(cam.matrixWorld), u = _v2.set(0, 1, 0).transformDirection(cam.matrixWorld);
    m.position.set(p.x, 2 * Y - p.y, p.z);
    m.up.set(u.x, -u.y, u.z);
    m.lookAt(p.x + d.x, 2 * Y - (p.y + d.y), p.z + d.z);
    m.updateMatrixWorld();
    m.coordinateSystem = cam.coordinateSystem; m.projectionMatrix.copy(cam.projectionMatrix);
    // (a picture's v runs down from the top)
    W.uniforms.uReflM.value.set(0.5, 0, 0, 0.5, 0, -0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
    // the near plane is tilted to lie on the water, so nothing below the surface gets into the picture
    const pl = _plane.set(_v1.set(0, 1, 0), -Y).applyMatrix4(m.matrixWorldInverse);
    const cp = _q1.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), q = _q2, e = m.projectionMatrix.elements;
    q.set((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    if (m.coordinateSystem === THREE.WebGPUCoordinateSystem) {
      // depth runs from 0 to 1 here: the near plane is the third row itself
      cp.multiplyScalar(1 / cp.dot(q));
      e[2] = cp.x; e[6] = cp.y; e[10] = cp.z - 0.0015; e[14] = cp.w;
    } else {
      cp.multiplyScalar(2 / cp.dot(q));
      e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1 - 0.003; e[14] = cp.w;
    }
    m.projectionMatrixInverse.copy(m.projectionMatrix).invert();
    m.layers.set(0);
    // (nothing may read the mirror's picture while it is being drawn)
    W.mesh.visible = false; WETU.uWet.value = 0; WETU.tWet.value = BLANK; W.uniforms.tRefl.value = BLANK;
    this.post.reflect(() => this.renderer.render(this.site.scene, m));
    W.mesh.visible = true;
    W.uniforms.tRefl.value = this.post.mirror.texture; W.uniforms.uReflOn.value = 1;
    WETU.tWet.value = this.post.mirror.texture; WETU.uWetM.value.copy(W.uniforms.uReflM.value); WETU.uWetT.value = this.time % 600; this._wet = wet;
  }

  /** Shifts a camera by a fraction of a pixel (jx, jy in CSS pixels), on top of the panel inset if it has one. */
  _shift(c, jx, jy, inset) {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    const ox = inset ? -this.inset.x / 2 : 0, oy = inset ? this.inset.y / 2 : 0;
    if (Math.abs(ox) > 0.5 || Math.abs(oy) > 0.5 || jx || jy) c.setViewOffset(w, h, ox + jx, oy + jy, w, h); else if (c.view) c.clearViewOffset();
  }

  _render() {
    const r = this.renderer, post = this.post, tour = this.mode === 'tour';
    const look = tour ? this.look.tour : this.look.site;
    this._ghost();
    this.hiSel.visible = !tour && !!this.sel; this.hiHov.visible = !tour && !!this.hov;
    const world = tour
      ? () => { r.render(this.site.scene, this.xcam); r.autoClear = false; r.clearDepth(); r.render(this.interior.scene, this.tcam); r.autoClear = true; }
      : () => r.render(this.site.scene, this.cam);
    if (this.refine < this.still) {
      // one more sample of the still world, at a new sub-pixel position
      const i = this.refine, px = this.canvas.clientWidth / post.w;
      // While the view is turning (i is 0 on every frame then) the frames are shifted round a short cycle of
      // sub-pixel positions and joined by temporal anti-aliasing; see post.js.
      const taaOn = !tour && look.taa !== 0 && this.taa !== false, tk = 1 + ((this._taaK = ((this._taaK || 0) + 1) % 8));
      const jx = i ? (halton(i, 2) - 0.5) * px : taaOn ? (halton(tk, 2) - 0.5) * px : 0, jy = i ? (halton(i, 3) - 0.5) * px : taaOn ? (halton(tk, 3) - 0.5) * px : 0;
      let taa = null;
      this._sun(i);
      // a new still: the water moves on to where it is now, and is shown the world it mirrors
      if (i === 0 && !tour) {
        this._shift(this.cam, 0, 0, true);
        if (taaOn) { this.cam.updateMatrixWorld(); taa = { vp: (this._vp || (this._vp = new THREE.Matrix4())).multiplyMatrices(this.cam.projectionMatrix, this.cam.matrixWorldInverse) }; }
      }
      if (i === 0) { this.site.water.setTime(this.time); this._mirror(!tour); }
      if (tour) { this._shift(this.tcam, jx, jy); this._shift(this.xcam, jx, jy); } else this._shift(this.cam, jx, jy, true);
      const air = tour ? null : { sunDir: SUN_DIR, start: this.cur.dist * (look.fogStart ?? 0.55), steps: this.mobile ? 8 : i ? 14 : 24 };
      // (the wet ground's mirror belongs to this view only, so it is off for every other picture of the scene)
      WETU.uWet.value = tour ? 0 : this._wet || 0;
      post.sample(world, tour ? this.tcam : this.cam, look, i, air, taa);
      WETU.uWet.value = 0;
      // the leaves and the air look the sun's shadows up for themselves: they are given the map once it exists
      const sh = this.sun.shadow;
      if (sh.map && sh.map.depthTexture && SUNU.tShadow.value !== sh.map.depthTexture) { SUNU.tShadow.value = sh.map.depthTexture; this.dirty = true; }
      SUNU.uSunM.value.copy(sh.matrix);
      if (tour) { this._shift(this.tcam, 0, 0); this._shift(this.xcam, 0, 0); } else this._shift(this.cam, 0, 0, true);
      this.refine++;
    }
    if (tour) post.overlay(null);
    else { this.cam.layers.set(1); post.overlay(() => r.render(this.site.scene, this.cam)); this.cam.layers.set(0); }
    post.present(look, this.debugTarget || null);
    if (tour) { this._layoutChips(); this.on.camera && this.on.camera(-this.tour.yaw); } else this.on.camera && this.on.camera(this.cur.az);
    this._layoutMarkers();
  }

  /**
   * What shiny things mirror. The light every surface gets comes from a plain picture of the sky; glass, car paint
   * and metal get a sharper one for their reflections: the estate, the town and the clouded sky as they really are,
   * drawn once from just above the roofs.
   */
  _bakeSurroundings() {
    const scene = this.site.scene, soft = this.sky.material.uniforms.soft, first = !this.surroundRT;
    soft.value = 1; this._frame(); this._shadowDirty();
    const opt = { size: this.mobile ? 256 : 512, position: new THREE.Vector3(0, 66, -8) };
    if (!first) opt.renderTarget = this.surroundRT;
    // (a generator of its own, because this picture is larger than the sky's and each generator keeps targets of one size)
    const pm = this.pm2 || (this.pm2 = new THREE.PMREMGenerator(this.renderer));
    try { this.surroundRT = pm.fromScene(scene, 0, 2, 5000, opt); } catch (e) { console.warn('surroundings', e); }
    soft.value = 0; this._shadowDirty();
    if (!first || !this.surroundRT) return;
    // shiny things keep the whole image-based light for their reflections, and take it from the sharper picture
    const tex = this.surroundRT.texture;
    eachMaterial(scene, (m) => {
      if (m.isMeshStandardNodeMaterial && !m.envMap && (m.roughness < 0.45 || m.metalness > 0.3)) { m.envMap = tex; m.envMapIntensity = LIGHT.refl * Math.min(m.envMapIntensity, 1.8); m.needsUpdate = true; }
    });
  }

  _tick(now) {
    requestAnimationFrame(this._tick);
    const real = Math.min(0.4, (now - this.last) / 1000), dt = Math.min(0.05, real); this.last = now; this.realDt = real;
    if (document.hidden || this.paused) return;
    const moved = this.mode === 'tour' ? this._updateTour(dt) : this._updateRig(dt);
    if (this._hoverAt && this.mode === 'site') { const h = this._hoverAt; this._hoverAt = null; this.on.hover && this.on.hover(this.pick(h.x, h.y)); }
    let ambient = false;
    if (this.motion) {
      // ambient life runs at half rate on phones
      this.acc += dt;
      if (!this.mobile || this.acc >= 1 / 31) { this.time += this.acc; this.acc = 0; this.site.update(this.time); ambient = true; }
    }
    // the baked light is worked out a little at a time; the picture starts again when a part of it lands
    if (this.gi && this.gi.step(this)) { this._giLook(); this.dirty = true; }
    // anything that changes the still world starts the picture settling again
    if (moved || this.dirty) this.refine = 0;
    const settling = this.refine < this.still;
    if (moved || this.dirty || this.redraw || ambient || settling) {
      this.dirty = false; this.redraw = false; this._render();
      // a machine that cannot keep up while the view is turning gets a smaller picture; the light and shading stay as they are
      if (moved && this._ran && !this.lockQuality) {
        this.ft = this.ft === undefined ? real : this.ft * 0.9 + real * 0.1;
        this.slow = this.ft > 0.11 ? (this.slow || 0) + 1 : 0;
        if (this.slow > 24) {
          this.slow = 0; this.ft = undefined; this.step = (this.step || 0) + 1;
          if (this.step === 1) { this.scaleDown = 0.5; this.resize(); }
          else if (this.step === 2) { this.scaleDown = 0.2; this.resize(); }
        }
      }
      this._ran = moved;
    } else this._ran = false;
  }
}
