import * as THREE from 'three/webgpu';
import { rng } from './util.js';

// Small and interior textures, drawn in code on canvases. The main surfaces (stone, paving, brick, grass, timber,
// roads) are drawn on the graphics card instead, see surfaces.js. There are no image assets to download for the 3D scene.

// The canvases are drawn at twice the size the drawing code thinks in, so edges and lines come out crisp.
function make(w, h, draw, { srgb = true, aniso = 16, scale = 2 } = {}) {
  const c = document.createElement('canvas');
  c.width = w * scale; c.height = h * scale;
  const g = c.getContext('2d');
  g.scale(scale, scale);
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const shade = (r, g, b, k) => `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;

function speckle(g, w, h, n, R, alpha = 0.06, size = 2) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = R() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    const s = 1 + R() * size;
    g.fillRect(R() * w, R() * h, s, s);
  }
}

/** Limestone cladding. One tile = 4.2 m x 3.15 m (one storey), four courses. */
export const STONE_TILE = [4.2, 3.15];
export function stone() {
  const R = rng(11);
  return make(1024, 768, (g, w, h) => {
    const rows = 4, cols = 3, ph = h / rows, pw = w / cols;
    for (let r = 0; r < rows; r++) {
      const off = r % 2 ? -pw / 2 : 0;
      for (let c = 0; c <= cols; c++) {
        const k = 0.972 + R() * 0.05;
        const warm = R() * 4 - 2;
        g.fillStyle = `rgb(${Math.round((221 + warm) * k)},${Math.round(210 * k)},${Math.round((192 - warm) * k)})`;
        g.fillRect(off + c * pw, r * ph, pw, ph);
        const gr = g.createLinearGradient(off + c * pw, 0, off + (c + 1) * pw, ph);
        gr.addColorStop(0, `rgba(255,252,245,${R() * 0.05})`);
        gr.addColorStop(1, `rgba(130,112,92,${R() * 0.04})`);
        g.fillStyle = gr; g.fillRect(off + c * pw, r * ph, pw, ph);
      }
    }
    speckle(g, w, h, 9000, R, 0.022, 2);
    g.fillStyle = 'rgba(120,106,90,0.34)';
    for (let r = 0; r < rows; r++) {
      g.fillRect(0, r * ph, w, 1.5);
      const off = r % 2 ? -pw / 2 : 0;
      for (let c = 0; c <= cols; c++) g.fillRect(off + c * pw, r * ph, 1.5, ph);
    }
  });
}

/** Pale stone paving, 2.4 m tile. */
export function paving() {
  const R = rng(21);
  return make(512, 512, (g, w, h) => {
    const rows = 6, ph = h / rows;
    for (let r = 0; r < rows; r++) {
      let x = -R() * 60;
      while (x < w) {
        const pw = 100 + R() * 110;
        const k = 0.93 + R() * 0.1;
        g.fillStyle = shade(214, 205, 190, k);
        g.fillRect(x, r * ph, pw, ph);
        g.fillStyle = 'rgba(120,110,98,0.45)';
        g.fillRect(x, r * ph, 1.5, ph);
        x += pw;
      }
      g.fillStyle = 'rgba(120,110,98,0.45)';
      g.fillRect(0, r * ph, w, 1.5);
    }
    speckle(g, w, h, 3000, R, 0.04);
  });
}

/** Granite setts for the forecourt, 3.2 m tile. */
export function setts() {
  const R = rng(31);
  return make(512, 512, (g, w, h) => {
    g.fillStyle = '#8f867d'; g.fillRect(0, 0, w, h);
    const rows = 24, ph = h / rows;
    for (let r = 0; r < rows; r++) {
      let x = r % 2 ? -12 : 0;
      while (x < w) {
        const pw = 22 + R() * 14;
        const k = 0.86 + R() * 0.24;
        const pink = R() * 14;
        g.fillStyle = `rgb(${Math.round((176 + pink) * k)},${Math.round(165 * k)},${Math.round(156 * k)})`;
        g.fillRect(x + 1, r * ph + 1, pw - 2, ph - 2);
        x += pw;
      }
    }
  });
}

/** Mown lawn, 4.8 m tile with 1.2 m stripes. */
export function lawn() {
  const R = rng(41);
  return make(512, 512, (g, w, h) => {
    for (let i = 0; i < 4; i++) {
      g.fillStyle = i % 2 ? '#638a40' : '#6f9648';
      g.fillRect(i * w / 4, 0, w / 4, h);
    }
    for (let i = 0; i < 14000; i++) {
      g.fillStyle = R() > 0.5 ? 'rgba(170,205,95,0.10)' : 'rgba(25,60,20,0.10)';
      g.fillRect(R() * w, R() * h, 1.5, 2 + R() * 3);
    }
  });
}

/** Planted ground under the shrubs. */
export function soil() {
  const R = rng(51);
  return make(256, 256, (g, w, h) => {
    g.fillStyle = '#48582f'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const k = R();
      g.fillStyle = k > 0.66 ? 'rgba(96,120,58,0.5)' : k > 0.33 ? 'rgba(52,70,36,0.5)' : 'rgba(84,72,50,0.35)';
      const s = 3 + R() * 9;
      g.beginPath(); g.arc(R() * w, R() * h, s, 0, 7); g.fill();
    }
  });
}

/** Clay paver patios, 1.6 m tile. */
export function brick() {
  const R = rng(61);
  return make(256, 256, (g, w, h) => {
    g.fillStyle = '#8a5a44'; g.fillRect(0, 0, w, h);
    const bw = 32, bh = 16;
    for (let r = 0; r < h / bh; r++) {
      for (let c = -1; c < w / bw + 1; c++) {
        const k = 0.86 + R() * 0.26;
        g.fillStyle = shade(176, 112, 84, k);
        g.fillRect(c * bw + (r % 2 ? bw / 2 : 0) + 1, r * bh + 1, bw - 2, bh - 2);
      }
    }
  });
}

export function flat(base, seed, n = 5000, alpha = 0.07, size = 2) {
  const R = rng(seed);
  return make(256, 256, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    speckle(g, w, h, n, R, alpha, size);
  });
}

/** Timber slats / decking, 1.2 m tile, boards run along U. */
export function timber(seed = 71, base = [164, 116, 76]) {
  const R = rng(seed);
  return make(256, 256, (g, w, h) => {
    const n = 8, bh = h / n;
    for (let i = 0; i < n; i++) {
      const k = 0.85 + R() * 0.28;
      g.fillStyle = shade(base[0], base[1], base[2], k);
      g.fillRect(0, i * bh, w, bh);
      for (let j = 0; j < 14; j++) {
        g.fillStyle = `rgba(60,36,18,${0.04 + R() * 0.07})`;
        g.fillRect(0, i * bh + R() * bh, w, 1);
      }
      g.fillStyle = 'rgba(40,24,12,0.7)';
      g.fillRect(0, i * bh, w, 2);
    }
  });
}

/** Oak floor for interiors, 2.4 m tile. */
export function oak() {
  const R = rng(81);
  return make(512, 512, (g, w, h) => {
    const n = 12, bh = h / n;
    for (let i = 0; i < n; i++) {
      let x = -R() * 200;
      while (x < w) {
        const len = 180 + R() * 200;
        const k = 0.9 + R() * 0.18;
        g.fillStyle = shade(206, 184, 152, k);
        g.fillRect(x, i * bh, len, bh);
        for (let j = 0; j < 6; j++) {
          g.fillStyle = `rgba(120,90,56,${0.04 + R() * 0.06})`;
          g.fillRect(x, i * bh + R() * bh, len, 1);
        }
        g.fillStyle = 'rgba(92,68,44,0.32)';
        g.fillRect(x, i * bh, 1.5, bh);
        x += len;
      }
      g.fillStyle = 'rgba(92,68,44,0.3)';
      g.fillRect(0, i * bh, w, 1.5);
    }
  });
}

/** Large format tile for bathrooms and balconies, 1.2 m tile (two by two). */
export function tile(base = [206, 202, 194], seed = 91, grout = 'rgba(110,104,96,0.6)') {
  const R = rng(seed);
  return make(256, 256, (g, w, h) => {
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      g.fillStyle = shade(base[0], base[1], base[2], 0.96 + R() * 0.07);
      g.fillRect(c * w / 2, r * h / 2, w / 2, h / 2);
    }
    speckle(g, w, h, 1500, R, 0.03);
    g.fillStyle = grout;
    g.fillRect(0, 0, w, 2); g.fillRect(0, h / 2, w, 2); g.fillRect(0, 0, 2, h); g.fillRect(w / 2, 0, 2, h);
  });
}

/** Woven rug. */
export function weave(base, seed) {
  const R = rng(seed);
  return make(128, 128, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
      g.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)';
      g.fillRect(x, y, 2, 2);
    }
  });
}

/** Tileable ripple normal map for the canal. */
export function ripples() {
  const R = rng(101);
  const N = 256;
  const waves = [];
  for (let i = 0; i < 14; i++) waves.push({ fx: Math.round(R() * 9 - 4.5), fz: Math.round(R() * 12 - 6), ph: R() * 6.28, a: 0.4 + R() * 0.6 });
  const H = (x, z) => waves.reduce((s, wv) => s + wv.a * Math.sin(6.2832 * (wv.fx * x + wv.fz * z) / N + wv.ph), 0);
  return make(N, N, (g, w, h) => {
    const img = g.createImageData(w, h);
    for (let z = 0; z < h; z++) for (let x = 0; x < w; x++) {
      const dx = H(x + 1, z) - H(x - 1, z), dz = H(x, z + 1) - H(x, z - 1);
      const nx = -dx * 0.9, ny = -dz * 0.9, nz = 1;
      const l = Math.hypot(nx, ny, nz), i = (z * w + x) * 4;
      img.data[i] = (nx / l * 0.5 + 0.5) * 255; img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255; img.data[i + 2] = (nz / l * 0.5 + 0.5) * 255; img.data[i + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  }, { srgb: false, scale: 1 });
}

/** The pool of light a lamp throws on the ground: brightest under it, gone at the rim. */
export function glow() {
  const t = make(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.6, 'rgba(255,255,255,0.14)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.clearRect(0, 0, w, h); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, { scale: 1 });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** Soft round shadow used under furniture and street objects. */
export function blob() {
  const t = make(128, 128, (g, w, h) => {
    const gr = g.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    gr.addColorStop(0, 'rgba(0,0,0,0.55)'); gr.addColorStop(0.55, 'rgba(0,0,0,0.28)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  }, { scale: 1 });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** Soft square shadow for box-shaped furniture. */
export function softRect() {
  const t = make(128, 128, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.filter = 'blur(10px)';
    g.fillStyle = 'rgba(0,0,0,0.6)';
    g.fillRect(22, 22, w - 44, h - 44);
  }, { scale: 1 });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/** Faint veined quartz for worktops. */
export function quartz() {
  const R = rng(121);
  return make(256, 256, (g, w, h) => {
    g.fillStyle = '#ece8e1'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(150,140,128,0.25)'; g.lineWidth = 1;
    for (let i = 0; i < 9; i++) {
      g.beginPath(); let x = R() * w, y = R() * h; g.moveTo(x, y);
      for (let j = 0; j < 6; j++) { x += R() * 70 - 20; y += R() * 60 - 30; g.lineTo(x, y); }
      g.stroke();
    }
  });
}

/** Top-down city fabric for the ground far from the scheme: gardens, sheds, hedges. 150 m tile. */
export function urban() {
  const R = rng(141);
  return make(1024, 1024, (g, w, h) => {
    g.fillStyle = '#7f8873'; g.fillRect(0, 0, w, h);
    const wrapRect = (x, y, rw, rh) => { for (const ox of [0, -w]) for (const oy of [0, -h]) g.fillRect(x + ox, y + oy, rw, rh); };
    for (let i = 0; i < 900; i++) {
      const k = R();
      g.fillStyle = k > 0.6 ? `rgba(98,124,74,${0.35 + R() * 0.3})` : k > 0.3 ? `rgba(140,146,120,${0.3 + R() * 0.3})` : `rgba(116,108,92,${0.25 + R() * 0.25})`;
      wrapRect(R() * w, R() * h, 12 + R() * 46, 12 + R() * 46);
    }
    for (let i = 0; i < 260; i++) {
      g.fillStyle = ['#8e8a84', '#7b6f66', '#9a9388', '#6d6f73', '#8a7566'][Math.floor(R() * 5)];
      wrapRect(R() * w, R() * h, 8 + R() * 22, 6 + R() * 14);
    }
    for (let i = 0; i < 1500; i++) {
      g.fillStyle = `rgba(${52 + R() * 30},${84 + R() * 34},${44 + R() * 20},0.75)`;
      const x = R() * w, y = R() * h, r = 3 + R() * 7;
      for (const ox of [0, -w, w]) for (const oy of [0, -h, h]) { g.beginPath(); g.arc(x + ox, y + oy, r, 0, 7); g.fill(); }
    }
    speckle(g, w, h, 12000, R, 0.05, 2);
  });
}

/** Three abstract canvases side by side (one third of the texture each). */
export function art() {
  const R = rng(203);
  const sets = [['#e9e2d4', '#8f80c9', '#2f2a28', '#c9b48f'], ['#e6e9e2', '#a7b39c', '#4a5a48', '#d8c9a8'], ['#ece4da', '#c98f72', '#3a3432', '#9aa9b8']];
  const t = make(768, 256, (g, w, h) => {
    sets.forEach((c, i) => {
      const x0 = i * 256;
      g.fillStyle = c[0]; g.fillRect(x0, 0, 256, h);
      for (let k = 0; k < 5; k++) {
        g.fillStyle = c[1 + (k % 3)]; g.globalAlpha = 0.55 + R() * 0.4;
        g.beginPath();
        if (k % 2) g.ellipse(x0 + 60 + R() * 136, 60 + R() * 136, 30 + R() * 50, 26 + R() * 44, R() * 3, 0, 7);
        else g.rect(x0 + 24 + R() * 120, 24 + R() * 120, 50 + R() * 70, 40 + R() * 80);
        g.fill();
      }
      g.globalAlpha = 1;
    });
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

/**
 * Leaves for the trees: four sprays on one sheet (three broadleaf, one of needles), with air between the leaves.
 * Drawn in greys, light at the front and dark at the back, so each tree's own colour tints it.
 */
export function leafAtlas() {
  const S = 512, c = document.createElement('canvas');
  c.width = c.height = S * 2;
  const g = c.getContext('2d');
  const R = rng(4242);
  const leaf = (x, y, a, len, wid, v, warm) => {
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = `rgb(${Math.min(255, Math.round(v * (1 + warm * 0.06)))},${Math.round(v)},${Math.round(v * (0.9 - warm * 0.1))})`;
    g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(len * 0.2, -wid * 1.25, len * 0.75, -wid * 1.1, len, 0); g.bezierCurveTo(len * 0.75, wid * 1.1, len * 0.2, wid * 1.25, 0, 0); g.fill();
    g.fillStyle = 'rgba(0,0,0,0.13)';                                   // the half that turns from the light
    g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(len * 0.2, wid * 1.25, len * 0.75, wid * 1.1, len, 0); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.2)'; g.lineWidth = 1.2;          // midrib
    g.beginPath(); g.moveTo(len * 0.06, 0); g.lineTo(len * 0.94, 0); g.stroke();
    g.restore();
  };
  for (let cell = 0; cell < 4; cell++) {
    const ox = (cell % 2) * S, oy = Math.floor(cell / 2) * S, cx = ox + S / 2, cy = oy + S / 2, reach = S / 2 - 26;
    g.save(); g.beginPath(); g.rect(ox + 4, oy + 4, S - 8, S - 8); g.clip();
    for (let layer = 0; layer < 3; layer++) {
      const v0 = [96, 158, 222][layer];
      const twigs = cell < 3 ? 5 + layer + (cell === 1 ? 1 : 0) : 7 + layer;
      for (let t = 0; t < twigs; t++) {
        let a = (t / twigs) * 6.2832 + R() * 0.9 + layer * 0.7;
        const L = reach * (0.62 + R() * 0.38), bend = (R() - 0.5) * 0.9;
        let x = cx + (R() - 0.5) * 40, y = cy + (R() - 0.5) * 40;
        const step = cell < 3 ? 15 + R() * 6 : 5;
        const pts = [];
        for (let d = 0; d < L; d += step) { a += bend * step / L; x += Math.cos(a) * step; y += Math.sin(a) * step; pts.push([x, y, a, d / L]); }
        g.strokeStyle = `rgb(${Math.round(v0 * 0.62)},${Math.round(v0 * 0.56)},${Math.round(v0 * 0.46)})`; g.lineWidth = cell < 3 ? 2.6 : 2.2;
        g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts) g.lineTo(p[0], p[1]); g.stroke();
        for (const [px, py, pa, k] of pts) {
          if (cell < 3) {
            // a leaf to each side, smaller towards the tip
            for (const side of [-1, 1]) {
              if (R() < 0.16) continue;
              const len = (cell === 2 ? 26 : 31) * (1 - k * 0.25) * (0.8 + R() * 0.5);
              leaf(px, py, pa + side * (0.7 + R() * 1.1), len, len * (cell === 2 ? 0.3 : 0.36), v0 * (0.84 + R() * 0.3), R() * 2 - 1);
            }
          } else {
            g.strokeStyle = `rgb(${Math.round(v0 * (0.8 + R() * 0.3))},${Math.round(v0 * (0.86 + R() * 0.28))},${Math.round(v0 * 0.8)})`; g.lineWidth = 1.7;
            for (const side of [-1, 1]) { const len = 20 * (1 - k * 0.4) * (0.8 + R() * 0.4), na = pa + side * (0.75 + R() * 0.3); g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(na) * len, py + Math.sin(na) * len); g.stroke(); }
          }
        }
        if (cell < 3) leaf(x, y, a, 30, 11, v0, 0);
      }
      // a few loose leaves to fill the gaps
      if (cell < 3) for (let i = 0; i < 34 + cell * 6; i++) {
        const a = R() * 6.2832, rr = Math.sqrt(R()) * reach * 0.9, len = 22 + R() * 14;
        leaf(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, R() * 6.2832, len, len * 0.36, v0 * (0.84 + R() * 0.3), R() * 2 - 1);
      }
    }
    g.restore();
  }
  // Colour is carried out into the gaps, so the filtered edges of a leaf stay leaf coloured instead of going dark.
  const img = g.getImageData(0, 0, c.width, c.height), d = new Uint8Array(img.data.buffer);
  let sr = 0, sg = 0, sb = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { sr += d[i]; sg += d[i + 1]; sb += d[i + 2]; n++; }
  const ar = sr / n, ag = sg / n, ab = sb / n;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 48) { d[i] = ar; d[i + 1] = ag; d[i + 2] = ab; }
  const t = new THREE.DataTexture(d, c.width, c.height, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.anisotropy = 8; t.needsUpdate = true;
  t.userData.cover = n / (d.length / 4);
  return t;
}
