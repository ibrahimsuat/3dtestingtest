import { roomAt } from './data.js';

/**
 * Turns a template's room rectangles and openings into wall runs.
 * Used by both the SVG drawing and the 3D interior so they always agree.
 *
 * walls:    { axis, at, a, b, ext, out, endA, endB }  (endX: true when that end stops at an opening)
 * openings: the template openings with A/B (rooms either side), ext and out added
 */
export function layout(tpl) {
  if (tpl._layout) return tpl._layout;
  const xs = new Set(), zs = new Set();
  for (const room of tpl.rooms) for (const r of room.rects) { xs.add(r[0]); xs.add(r[2]); zs.add(r[1]); zs.add(r[3]); }
  const X = [...xs].sort((a, b) => a - b), Z = [...zs].sort((a, b) => a - b);
  const raw = [];
  const push = (axis, at, a, b, A, B) => {
    const last = raw[raw.length - 1];
    if (last && last.axis === axis && last.at === at && Math.abs(last.b - a) < 1e-6 && last.A === A && last.B === B) last.b = b;
    else raw.push({ axis, at, a, b, A, B });
  };
  for (const x of X) for (let i = 0; i < Z.length - 1; i++) {
    const m = (Z[i] + Z[i + 1]) / 2, A = roomAt(tpl, x - 0.01, m), B = roomAt(tpl, x + 0.01, m);
    if (A !== B) push('x', x, Z[i], Z[i + 1], A, B);
  }
  for (const z of Z) for (let i = 0; i < X.length - 1; i++) {
    const m = (X[i] + X[i + 1]) / 2, A = roomAt(tpl, m, z - 0.01), B = roomAt(tpl, m, z + 0.01);
    if (A !== B) push('z', z, X[i], X[i + 1], A, B);
  }

  const walls = [];
  for (const seg of raw) {
    const ext = !seg.A || !seg.B, out = !seg.A ? -1 : !seg.B ? 1 : 0;
    const cuts = tpl.openings
      .filter((o) => o.axis === seg.axis && Math.abs(o.at - seg.at) < 1e-6 && o.b > seg.a + 1e-6 && o.a < seg.b - 1e-6)
      .sort((p, q) => p.a - q.a);
    let cur = seg.a, started = false;
    for (const o of cuts) {
      const oa = Math.max(o.a, seg.a), ob = Math.min(o.b, seg.b);
      if (oa > cur + 1e-6) walls.push({ axis: seg.axis, at: seg.at, a: cur, b: oa, ext, out, A: seg.A, B: seg.B, endA: started, endB: true });
      cur = ob; started = true;
    }
    if (cur < seg.b - 1e-6) walls.push({ axis: seg.axis, at: seg.at, a: cur, b: seg.b, ext, out, A: seg.A, B: seg.B, endA: started, endB: false });
  }

  const openings = tpl.openings.map((o) => {
    const m = (o.a + o.b) / 2 + 0.013;
    const A = o.axis === 'x' ? roomAt(tpl, o.at - 0.05, m) : roomAt(tpl, m, o.at - 0.05);
    const B = o.axis === 'x' ? roomAt(tpl, o.at + 0.05, m) : roomAt(tpl, m, o.at + 0.05);
    return { ...o, A, B, ext: !A || !B, out: !A ? -1 : !B ? 1 : 0 };
  });

  // room-to-room links for the walk-through
  const links = [];
  for (const o of openings) {
    if (o.kind === 'window' || o.kind === 'entrance') continue;
    const mid = (o.a + o.b) / 2;
    const pos = o.axis === 'x' ? [o.at, mid] : [mid, o.at];
    if (o.kind === 'slide') { const inside = o.A || o.B; links.push({ a: inside.id, b: 'balcony', pos }); continue; }
    if (o.A && o.B) links.push({ a: o.A.id, b: o.B.id, pos });
  }

  tpl._layout = { walls, openings, links };
  return tpl._layout;
}

/** Rotate a furniture-local footprint point by quarter turns: front (+z) turns towards +x. */
export function turn(r, x, z) {
  switch (((r || 0) % 4 + 4) % 4) {
    case 1: return [z, -x];
    case 2: return [-x, -z];
    case 3: return [-z, x];
    default: return [x, z];
  }
}

/** Footprint size of a furniture piece in its own frame: [width, depth]. */
export function furnDims(f) {
  switch (f.t) {
    case 'sofa': return [f.w, 0.95];
    case 'armchair': return [0.85, 0.85];
    case 'tv': return [f.w, 0.42];
    case 'lamp': return [0.36, 0.36];
    case 'plant': return [0.5, 0.5];
    case 'run': return [f.w, 0.62];
    case 'bed': return [f.w + 0.1, f.d || 2.1];
    case 'bedside': return [0.45, 0.45];
    case 'wardrobe': return [f.w, f.d || 0.6];
    case 'desk': return [f.w, 0.56];
    case 'tub': return [f.w, 0.75];
    case 'vanity': return [f.w, f.d || 0.5];
    case 'wc': return [0.38, 0.56];
    case 'console': return [f.w, 0.35];
    case 'utilrun': return [f.w, f.d || 0.6];
    case 'outdoor': return [1.7, 0.8];
    case 'art': return [f.w, 0];
    default: return [f.w, f.d];
  }
}

/** Axis-aligned footprint in plan coordinates: [x0, z0, x1, z1]. */
export function footprint(f) {
  const [w, d] = furnDims(f);
  const [a, b] = turn(f.r, -w / 2, -d / 2), [c, e] = turn(f.r, w / 2, d / 2);
  return [f.x + Math.min(a, c), f.z + Math.min(b, e), f.x + Math.max(a, c), f.z + Math.max(b, e)];
}

/** Plan extent used by both the drawing and the rendered plan, so pins line up: [x0, z0, x1, z1]. */
export function planBounds(tpl) {
  return [-0.8, tpl.balcony.rect[1] - 0.6, tpl.w + 0.8, tpl.d + 0.8];
}
