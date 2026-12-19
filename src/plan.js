import { layout, furnDims, planBounds } from './layout.js';

// Draws the measured plan of a template as SVG, from the same rectangles,
// openings and furniture list that build the 3D interior.

const INK = '#2a2523';
const n = (v) => +v.toFixed(3);
const rect = (x0, z0, x1, z1, attrs = '') => `<rect x="${n(Math.min(x0, x1))}" y="${n(Math.min(z0, z1))}" width="${n(Math.abs(x1 - x0))}" height="${n(Math.abs(z1 - z0))}" ${attrs}/>`;

const SYMBOL = {
  rug(f) {
    const c = { sand: '#e4d9c5', iris: '#d5cfea', stone: '#d9d3c9' }[f.c] || '#e4d9c5';
    return rect(-f.w / 2, -f.d / 2, f.w / 2, f.d / 2, `rx="0.04" fill="${c}" stroke="none"`) + rect(-f.w / 2 + 0.1, -f.d / 2 + 0.1, f.w / 2 - 0.1, f.d / 2 - 0.1, 'fill="none" stroke-opacity="0.25"');
  },
  sofa(f, w = f.w) {
    const h = w / 2, k = 0.475, cnt = Math.max(1, Math.round((w - 0.36) / 0.78)), cw = (w - 0.36) / cnt;
    let s = rect(-h, -k, h, k, 'rx="0.08"') + rect(-h, -k, h, -k + 0.22, 'rx="0.06"') + rect(-h, -k + 0.22, -h + 0.18, k, 'rx="0.05"') + rect(h - 0.18, -k + 0.22, h, k, 'rx="0.05"');
    for (let i = 1; i < cnt; i++) s += `<line x1="${n(-h + 0.18 + i * cw)}" y1="${n(-k + 0.22)}" x2="${n(-h + 0.18 + i * cw)}" y2="${k}"/>`;
    return s;
  },
  armchair() { return SYMBOL.sofa({}, 0.85); },
  coffee(f) { return rect(-f.w / 2, -f.d / 2, f.w / 2, f.d / 2, 'rx="0.06" fill="#e9dcc6"'); },
  tv(f) { return rect(-f.w / 2, -0.2, f.w / 2, 0.2, 'fill="#e9dcc6"') + `<line x1="-0.68" y1="-0.19" x2="0.68" y2="-0.19" stroke-width="0.07"/>`; },
  lamp() { return '<circle r="0.19"/><circle r="0.05" fill="#2a2523"/>'; },
  plant() { return '<circle r="0.24" fill="#cfdcc3"/><path d="M0-.2V.2M-.2 0H.2M-.14-.14l.28.28M.14-.14l-.28.28" stroke-opacity=".5"/>'; },
  run(f) {
    const h = f.w / 2, k = 0.31, tall = Math.min(1.25, f.w * 0.3), mid = (-h + tall + h) / 2;
    return rect(-h, -k, h, k, 'fill="#e6ded2"') + rect(-h, -k, -h + tall, k, 'fill="#cfc6b8"')
      + [[-0.48, -0.1], [-0.18, -0.1], [-0.48, 0.14], [-0.18, 0.14]].map(([x, z]) => `<circle cx="${n(mid + x)}" cy="${z}" r="0.085"/>`).join('')
      + rect(mid + 0.5, -0.2, mid + 1.0, 0.18, 'rx="0.05"') + `<circle cx="${n(mid + 0.75)}" cy="-0.01" r="0.035" fill="#2a2523"/>`;
  },
  island(f) {
    const h = f.w / 2, k = f.d / 2, cnt = f.w > 1.7 ? 3 : 2;
    let s = rect(-h - 0.03, -k - 0.03, h + 0.03, k + 0.03, 'fill="#e6ded2"');
    for (let i = 0; i < cnt; i++) s += `<circle cx="${n(-h + (i + 0.5) * f.w / cnt)}" cy="${n(k + 0.22)}" r="0.17"/>`;
    return s;
  },
  dining(f) {
    const h = f.w / 2, k = f.d / 2, per = f.n / 2;
    let s = '';
    for (let i = 0; i < per; i++) {
      const z = -k + (i + 0.5) * f.d / per;
      for (const sx of [-1, 1]) s += rect(sx * (h + 0.16) - 0.21, z - 0.21, sx * (h + 0.16) + 0.21, z + 0.21, 'rx="0.07"');
    }
    return s + rect(-h, -k, h, k, 'rx="0.05" fill="#e9dcc6"');
  },
  bed(f) {
    const w = f.w, d = f.d || 2.1, h = w / 2, k = d / 2, cnt = w > 1.3 ? 2 : 1, pw = w / cnt;
    let s = rect(-h - 0.05, -k, h + 0.05, k, 'rx="0.04"') + rect(-h - 0.05, -k, h + 0.05, -k + 0.08, 'fill="#cfc6b8"');
    s += rect(-h, k - 0.72, h, k - 0.22, `fill="${w > 1.7 ? '#cfc8e6' : '#d3dccb'}" stroke="none"`);
    s += `<line x1="${-h}" y1="${n(-k + 0.78)}" x2="${h}" y2="${n(-k + 0.78)}"/>`;
    for (let i = 0; i < cnt; i++) s += rect(-h + i * pw + 0.08, -k + 0.14, -h + (i + 1) * pw - 0.08, -k + 0.58, 'rx="0.08"');
    return s;
  },
  bedside() { return rect(-0.22, -0.22, 0.22, 0.22, 'fill="#e9dcc6"') + '<circle r="0.1"/>'; },
  wardrobe(f) {
    const h = f.w / 2, k = (f.d || 0.6) / 2, cnt = Math.max(2, Math.round(f.w / 0.55));
    let s = rect(-h, -k, h, k, 'fill="#ece6dc"');
    for (let i = 0; i < cnt; i++) { const a = -h + i * f.w / cnt, b = a + f.w / cnt; s += `<path d="M${n(a)} ${-k}L${n(b)} ${k}M${n(b)} ${-k}L${n(a)} ${k}" stroke-opacity=".35"/>`; }
    return s;
  },
  desk(f) { return rect(-0.2, 0.34, 0.2, 0.74, 'rx="0.07"') + rect(-f.w / 2, -0.28, f.w / 2, 0.28, 'fill="#e9dcc6"'); },
  tub(f) { const h = f.w / 2; return rect(-h, -0.375, h, 0.375) + rect(-h + 0.07, -0.3, h - 0.07, 0.3, 'rx="0.22"') + `<circle cx="${n(-h + 0.2)}" cy="0" r="0.035" fill="#2a2523"/>`; },
  shower(f) { const h = f.w / 2, k = f.d / 2; return rect(-h, -k, h, k) + `<path d="M${-h} ${-k}L${h} ${k}M${h} ${-k}L${-h} ${k}" stroke-opacity=".3"/><circle r="0.06"/>` + `<line x1="${-h}" y1="${k}" x2="${n(h - 0.72)}" y2="${k}" stroke-width="0.05" stroke="#7fa3a8"/>`; },
  vanity(f) { const h = f.w / 2, k = (f.d || 0.5) / 2; return rect(-h, -k, h, k, 'fill="#e9dcc6"') + '<ellipse rx="0.2" ry="0.15" cy="0.02"/>'; },
  wc() { return rect(-0.19, -0.28, 0.19, -0.14) + '<ellipse rx="0.18" ry="0.2" cy="0.06"/>'; },
  console(f) { return rect(-f.w / 2, -0.17, f.w / 2, 0.17, 'fill="#e9dcc6"'); },
  utilrun(f) { const h = f.w / 2, k = (f.d || 0.6) / 2; return rect(-h, -k, h, k, 'fill="#ece6dc"') + `<line x1="0" y1="${-k}" x2="0" y2="${k}"/><circle cx="${n(h / 2)}" cy="0" r="0.2"/>`; },
  outdoor() { return rect(-0.83, -0.2, -0.43, 0.2, 'rx="0.06"') + rect(0.43, -0.2, 0.83, 0.2, 'rx="0.06"') + '<circle r="0.32" fill="#ddd8ce"/>'; },
  planter(f) {
    const h = f.w / 2, k = f.d / 2, cnt = Math.max(2, Math.round(f.d / 0.4));
    let s = rect(-h, -k, h, k, 'fill="#d9d3c9"');
    for (let i = 0; i < cnt; i++) s += `<circle cx="0" cy="${n(-k + (i + 0.5) * f.d / cnt)}" r="0.2" fill="#c3d3b5"/>`;
    return s;
  },
};

function wallRects(L) {
  let s = '';
  for (const w of L.walls) {
    const ga = w.endA ? 0 : (w.ext ? 0.3 : 0.05), gb = w.endB ? 0 : (w.ext ? 0.3 : 0.05);
    const t = w.ext ? (w.out < 0 ? [-0.3, 0.06] : [-0.06, 0.3]) : [-0.05, 0.05];
    s += w.axis === 'x' ? rect(w.at + t[0], w.a - ga, w.at + t[1], w.b + gb) : rect(w.a - ga, w.at + t[0], w.b + gb, w.at + t[1]);
  }
  return s;
}

function openingMarks(L) {
  let s = '';
  for (const o of L.openings) {
    if (o.kind === 'open') continue;
    if (o.kind === 'window' || o.kind === 'slide') {
      const t = o.out < 0 ? [-0.3, 0.06] : [-0.06, 0.3], m = (t[0] + t[1]) / 2;
      const frame = 'fill="#fbfaf7" stroke="#2a2523" stroke-width="0.03"';
      if (o.axis === 'x') s += rect(o.at + t[0], o.a, o.at + t[1], o.b, frame) + `<line x1="${n(o.at + m)}" y1="${o.a}" x2="${n(o.at + m)}" y2="${o.b}" stroke="#7fa3a8" stroke-width="0.05"/>`;
      else s += rect(o.a, o.at + t[0], o.b, o.at + t[1], frame) + `<line x1="${o.a}" y1="${n(o.at + m)}" x2="${o.b}" y2="${n(o.at + m)}" stroke="#7fa3a8" stroke-width="0.05"/>`;
      continue;
    }
    // hinged door: leaf and swing
    const r = 0.84, hinge = o.hinge === 'a' ? o.a + 0.03 : o.b - 0.03, dir = o.hinge === 'a' ? 1 : -1;
    if (o.axis === 'z') {
      const sweep = o.into * dir > 0 ? 0 : 1;
      s += `<path d="M${n(hinge)} ${o.at}L${n(hinge)} ${n(o.at + o.into * r)}A${r} ${r} 0 0 ${sweep} ${n(hinge + dir * r)} ${o.at}" fill="rgba(42,37,35,0.04)" stroke="#2a2523" stroke-width="0.025"/>`;
    } else {
      const sweep = o.into * dir > 0 ? 1 : 0;
      s += `<path d="M${o.at} ${n(hinge)}L${n(o.at + o.into * r)} ${n(hinge)}A${r} ${r} 0 0 ${sweep} ${o.at} ${n(hinge + dir * r)}" fill="rgba(42,37,35,0.04)" stroke="#2a2523" stroke-width="0.025"/>`;
    }
    if (o.kind === 'entrance') {
      const mid = (o.a + o.b) / 2, y = o.at + 0.52;
      s += `<path d="M${n(mid)} ${n(y - 0.2)}l0.17 0.3h-0.34z" fill="#2a2523"/>`;
    }
  }
  return s;
}

/** The measured drawing. */
export function planSVG(tpl) {
  const L = layout(tpl), [x0, z0, x1, z1] = planBounds(tpl), b = tpl.balcony.rect;
  let floors = '';
  for (const room of tpl.rooms) {
    const fill = room.kind === 'bath' ? 'url(#p-tile)' : 'url(#p-oak)';
    for (const r of room.rects) floors += rect(r[0], r[1], r[2], r[3], `fill="${fill}"`);
  }
  let furn = '';
  for (const f of tpl.furn) {
    const [w, d] = furnDims(f); if (!w || !d) continue;
    furn += `<g transform="translate(${f.x} ${f.z}) rotate(${-90 * (f.r || 0)})">${SYMBOL[f.t](f)}</g>`;
  }
  return `<svg class="plan-svg" viewBox="${x0} ${z0} ${n(x1 - x0)} ${n(z1 - z0)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${tpl.label} kat planı çizimi">
<defs>
<pattern id="p-oak" width="0.36" height="1.2" patternUnits="userSpaceOnUse"><rect width="0.36" height="1.2" fill="#f1e8d8"/><path d="M0 0V1.2M.18 0V1.2M0 .5H.18M.18 1H.36" stroke="#d9c9ac" stroke-width="0.012"/></pattern>
<pattern id="p-tile" width="0.6" height="0.6" patternUnits="userSpaceOnUse"><rect width="0.6" height="0.6" fill="#e6eaea"/><path d="M0 0H.6M0 0V.6" stroke="#c5cfd0" stroke-width="0.015"/></pattern>
<pattern id="p-deck" width="0.3" height="0.3" patternUnits="userSpaceOnUse"><rect width="0.3" height="0.3" fill="#e3ded5"/><path d="M0 0H.3" stroke="#c9c2b6" stroke-width="0.015"/></pattern>
</defs>
<g>${floors}${rect(b[0], b[1], b[2], b[3], 'fill="url(#p-deck)"')}</g>
<g fill="#fbf9f5" stroke="${INK}" stroke-width="0.022" stroke-linejoin="round">${furn}</g>
<path d="M${b[0]} ${b[3] - 0.3}V${b[1]}H${b[2]}V${b[3] - 0.3}" fill="none" stroke="#7fa3a8" stroke-width="0.06"/>
<g fill="${INK}">${wallRects(L)}</g>
${openingMarks(L)}
</svg>`;
}

/** Transparent room shapes laid over either plan mode, for hover highlights. */
export function planOverlay(tpl) {
  const [x0, z0, x1, z1] = planBounds(tpl), b = tpl.balcony.rect;
  let s = '';
  for (const room of tpl.rooms) s += `<g class="room" data-room="${room.id}">${room.rects.map((r) => rect(r[0], r[1], r[2], r[3])).join('')}</g>`;
  s += `<g class="room" data-room="balcony">${rect(b[0], b[1], b[2], b[3])}</g>`;
  return `<svg class="plan-overlay" viewBox="${x0} ${z0} ${n(x1 - x0)} ${n(z1 - z0)}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${s}</svg>`;
}

/** Numbered rooms with pin positions as percentages of the plan frame. */
export function planRooms(tpl) {
  const [x0, z0, x1, z1] = planBounds(tpl);
  return [...tpl.rooms, tpl.balcony].map((r, i) => ({
    n: i + 1, id: r.id, name: r.name, area: r.area,
    left: ((r.pin[0] - x0) / (x1 - x0)) * 100, top: ((r.pin[1] - z0) / (z1 - z0)) * 100,
  }));
}

export function planAspect(tpl) {
  const [x0, z0, x1, z1] = planBounds(tpl);
  return (x1 - x0) / (z1 - z0);
}
