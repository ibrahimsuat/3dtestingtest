// Building data for the explorer. Everything the UI shows about towers,
// floors and residences is generated from the tables in this file.

export const BRAND = { name: 'Sinter', tag: 'Su bahçesindeki konutlar' };

export const FLOOR_H = 3.15;   // floor to floor, m
export const GROUND_H = 4.6;   // ground storey height, m
export const PLATE_W = 19;     // tower plate, across (garden side to city side), m
export const PLATE_D = 26;     // tower plate, along the garden, m
export const INSET = 0.25;     // facade build-up between plate edge and home
export const CEIL_H = 2.6;

// rot: rotation about Y. Tower local +X points to the garden, local Z runs along the plate.
// The two rows stand 84 m apart centre to centre, so the garden between them is 65 m wide; along a row the towers
// are 18 m apart, and the closing tower (D) stands 22 m beyond the last pair.
export const TOWERS = [
  { id: 'A', name: 'Portland', x: -42, z: 32, rot: 0, floors: 16 },
  { id: 'B', name: 'Purbeck', x: -42, z: -12, rot: 0, floors: 14 },
  { id: 'C', name: 'Ketton', x: -42, z: -56, rot: 0, floors: 13 },
  { id: 'D', name: 'Ancaster', x: 0, z: -100.5, rot: -Math.PI / 2, floors: 13 },
  { id: 'E', name: 'Clipsham', x: 42, z: -56, rot: Math.PI, floors: 13 },
  { id: 'F', name: 'Chilmark', x: 42, z: -12, rot: Math.PI, floors: 15 },
  { id: 'G', name: 'Hopton', x: 42, z: 32, rot: Math.PI, floors: 17 },
];

// The garden, the streets and the town round them were first laid out with the towers closer together (rows at
// x = ±32, towers at z = 32, -2, -36 and -70). They are still written in those first coordinates in site.js and are
// carried onto the plan above by these two maps. Across: the middle of the garden (|x| < 15) is drawn out to 25 m
// each side; everything further out moves 10 m outwards unchanged. Along: the gaps between towers are drawn out
// to the new widths; the towers themselves and everything beyond them only move.
const spread = (knots) => (v) => {
  if (v <= knots[0][0]) return v - knots[0][0] + knots[0][1];
  for (let i = 1; i < knots.length; i++) {
    const [a0, a1] = knots[i - 1], [b0, b1] = knots[i];
    if (v <= b0) return a1 + (v - a0) * (b1 - a1) / (b0 - a0);
  }
  const [l0, l1] = knots[knots.length - 1];
  return v - l0 + l1;
};
export const spreadX = spread([[-15, -25], [15, 25]]);
export const spreadZ = spread([[-60.5, -91], [-49, -69], [-23, -43], [-15, -25], [11, 1], [19, 19]]);
TOWERS.forEach((t) => { t.height = GROUND_H + t.floors * FLOOR_H; });
export const towerById = Object.fromEntries(TOWERS.map((t) => [t.id, t]));

// Four homes per floor, one per corner.
// sx: +1 garden side, -1 city side. sz: which end of the plate.
export const SLOTS = [
  { n: 1, tpl: '3', sx: 1, sz: 1 },
  { n: 2, tpl: '2', sx: 1, sz: -1 },
  { n: 3, tpl: '1', sx: -1, sz: -1 },
  { n: 4, tpl: '2', sx: -1, sz: 1 },
];

// ---------------------------------------------------------------------------
// Apartment templates. Plan coordinates in metres: x runs along the main
// facade starting at the building corner, z runs from the facade into the plan.
// Rect = [x0, z0, x1, z1]. Furniture: centre x/z, r = quarter turns (front
// faces +z at r 0, +x at r 1, -z at r 2, -x at r 3).
// ---------------------------------------------------------------------------
const T3 = {
  key: '3', beds: 3, label: '3+1', w: 14.5, d: 8.5,
  rooms: [
    { id: 'living', name: 'Salon', kind: 'living', rects: [[0, 0, 5.2, 4.7]], view: [4.55, 4.35], look: [-0.86, -1], pin: [2.6, 2.4] },
    { id: 'kitchen', name: 'Mutfak ve yemek', kind: 'kitchen', rects: [[0, 4.7, 5.2, 8.5]], view: [2.55, 4.95], pin: [2.6, 6.6] },
    { id: 'bed1', name: 'Ebeveyn yatak odası', kind: 'bed', rects: [[11.0, 0, 14.5, 5.4]], view: [12.0, 4.4], pin: [12.2, 4.3] },
    { id: 'bed2', name: 'Yatak odası 2', kind: 'bed', rects: [[5.2, 0, 8.1, 4.0]], view: [7.5, 3.1], pin: [7.3, 3.0] },
    { id: 'bed3', name: 'Yatak odası 3', kind: 'bed', rects: [[8.1, 0, 11.0, 4.0]], view: [8.8, 3.1], pin: [8.9, 3.0] },
    { id: 'bath', name: 'Banyo', kind: 'bath', rects: [[5.2, 5.4, 8.2, 8.5]], view: [7.35, 5.95], look: [-0.62, 0.78], pin: [6.7, 6.9] },
    { id: 'ensuite', name: 'Ebeveyn banyosu', kind: 'bath', rects: [[12.0, 5.4, 14.5, 8.5]], view: [12.9, 5.95], look: [0.42, 0.9], pin: [13.2, 6.8] },
    { id: 'hall', name: 'Giriş holü', kind: 'hall', rects: [[5.2, 4.0, 11.0, 5.4], [8.2, 5.4, 9.8, 8.5]], view: [9.0, 5.4], pin: [9.0, 4.7] },
    { id: 'utility', name: 'Çamaşır ve kiler', kind: 'utility', rects: [[9.8, 5.4, 12.0, 8.5]], view: [10.6, 6.9], pin: [10.9, 7.0] },
  ],
  balcony: { rect: [0.3, -1.7, 5.0, 0], view: [2.6, -0.8], pin: [3.4, -0.85] },
  openings: [
    { kind: 'open', axis: 'z', at: 4.7, a: 0, b: 5.2 },
    { kind: 'open', axis: 'x', at: 5.2, a: 4.0, b: 5.4 },
    { kind: 'door', axis: 'z', at: 4.0, a: 6.9, b: 7.8, hinge: 'b', into: -1 },
    { kind: 'door', axis: 'z', at: 4.0, a: 8.5, b: 9.4, hinge: 'a', into: -1 },
    { kind: 'door', axis: 'x', at: 11.0, a: 4.3, b: 5.2, hinge: 'b', into: 1 },
    { kind: 'door', axis: 'z', at: 5.4, a: 6.3, b: 7.2, hinge: 'a', into: 1 },
    { kind: 'door', axis: 'x', at: 9.8, a: 6.3, b: 7.2, hinge: 'a', into: 1 },
    { kind: 'door', axis: 'z', at: 5.4, a: 12.8, b: 13.7, hinge: 'b', into: 1 },
    { kind: 'entrance', axis: 'z', at: 8.5, a: 8.5, b: 9.5, hinge: 'a', into: -1 },
    { kind: 'slide', axis: 'z', at: 0, a: 0.7, b: 4.5 },
    { kind: 'window', axis: 'z', at: 0, a: 5.9, b: 7.4 },
    { kind: 'window', axis: 'z', at: 0, a: 8.8, b: 10.3 },
    { kind: 'window', axis: 'z', at: 0, a: 11.8, b: 13.7 },
    { kind: 'window', axis: 'x', at: 0, a: 1.3, b: 3.5 },
    { kind: 'window', axis: 'x', at: 0, a: 5.6, b: 7.6 },
  ],
  furn: [
    { t: 'rug', x: 2.9, z: 2.35, w: 2.7, d: 3.1, c: 'sand' },
    { t: 'sofa', x: 1.55, z: 2.35, r: 1, w: 2.5 },
    { t: 'coffee', x: 3.05, z: 2.35, w: 0.7, d: 1.2 },
    { t: 'tv', x: 4.93, z: 2.1, r: 3, w: 2.0 },
    { t: 'armchair', x: 3.2, z: 4.0, r: 2 },
    { t: 'lamp', x: 0.55, z: 0.55 },
    { t: 'plant', x: 4.75, z: 0.5 },
    { t: 'run', x: 2.95, z: 8.18, r: 2, w: 4.3 },
    { t: 'island', x: 3.75, z: 6.75, r: 2, w: 1.8, d: 0.9 },
    { t: 'dining', x: 1.4, z: 6.3, w: 0.95, d: 1.8, n: 6 },
    { t: 'rug', x: 13.3, z: 2.3, w: 2.6, d: 2.8, c: 'iris' },
    { t: 'bed', x: 13.42, z: 2.3, r: 3, w: 1.8 },
    { t: 'bedside', x: 14.22, z: 1.08 },
    { t: 'bedside', x: 14.22, z: 3.52 },
    { t: 'wardrobe', x: 11.32, z: 2.2, r: 1, w: 2.6 },
    { t: 'art', x: 14.41, z: 2.3, r: 3, w: 1.5, c: 0 },
    { t: 'art', x: 5.28, z: 1.6, r: 1, w: 1.0, c: 1 },
    { t: 'art', x: 10.92, z: 1.6, r: 3, w: 1.0, c: 2 },
    { t: 'bed', x: 6.27, z: 1.6, r: 1, w: 1.5, d: 2.0 },
    { t: 'bedside', x: 5.45, z: 0.55 },
    { t: 'wardrobe', x: 5.5, z: 3.28, r: 1, w: 1.3 },
    { t: 'desk', x: 7.78, z: 1.0, r: 3, w: 1.2 },
    { t: 'bed', x: 9.98, z: 1.6, r: 3, w: 1.4, d: 2.0 },
    { t: 'bedside', x: 10.75, z: 0.55 },
    { t: 'wardrobe', x: 10.7, z: 3.28, r: 3, w: 1.3 },
    { t: 'desk', x: 8.42, z: 1.0, r: 1, w: 1.2 },
    { t: 'tub', x: 6.7, z: 8.1, r: 2, w: 1.7 },
    { t: 'vanity', x: 5.47, z: 6.7, r: 1, w: 1.2 },
    { t: 'wc', x: 7.9, z: 6.6, r: 3 },
    { t: 'shower', x: 13.25, z: 7.95, r: 2, w: 2.4, d: 1.0 },
    { t: 'vanity', x: 14.23, z: 6.5, r: 3, w: 1.1 },
    { t: 'wc', x: 12.3, z: 6.6, r: 1 },
    { t: 'console', x: 10.4, z: 5.21, r: 2, w: 1.0 },
    { t: 'rug', x: 9.0, z: 6.95, w: 0.95, d: 2.3, c: 'stone' },
    { t: 'utilrun', x: 11.7, z: 6.95, r: 3, w: 2.9 },
    { t: 'outdoor', x: 1.7, z: -0.85 },
    { t: 'planter', x: 4.45, z: -0.85, w: 0.5, d: 1.2 },
  ],
};

const T2 = {
  key: '2', beds: 2, label: '2+1', w: 10.9, d: 8.5,
  rooms: [
    { id: 'living', name: 'Salon', kind: 'living', rects: [[0, 0, 4.8, 4.6]], view: [4.2, 4.25], look: [-0.86, -1], pin: [2.4, 2.3] },
    { id: 'kitchen', name: 'Mutfak ve yemek', kind: 'kitchen', rects: [[0, 4.6, 4.8, 8.5]], view: [2.45, 4.85], pin: [2.4, 6.5] },
    { id: 'bed1', name: 'Ebeveyn yatak odası', kind: 'bed', rects: [[7.6, 0, 10.9, 5.4]], view: [8.6, 4.4], pin: [8.7, 4.3] },
    { id: 'bed2', name: 'Yatak odası 2', kind: 'bed', rects: [[4.8, 0, 7.6, 4.0]], view: [7.0, 3.1], pin: [6.8, 3.0] },
    { id: 'bath', name: 'Banyo', kind: 'bath', rects: [[7.6, 5.4, 9.4, 8.5]], view: [8.15, 6.05], look: [0.3, 0.95], pin: [8.4, 6.9] },
    { id: 'ensuite', name: 'Ebeveyn banyosu', kind: 'bath', rects: [[9.4, 5.4, 10.9, 8.5]], view: [9.95, 5.95], look: [0.22, 0.97], pin: [10.15, 6.7] },
    { id: 'hall', name: 'Giriş holü', kind: 'hall', rects: [[4.8, 4.0, 7.6, 5.4], [6.0, 5.4, 7.6, 8.5]], view: [6.8, 5.4], pin: [6.6, 4.7] },
    { id: 'utility', name: 'Kiler', kind: 'utility', rects: [[4.8, 5.4, 6.0, 8.5]], view: [5.5, 6.9], pin: [5.4, 7.0] },
  ],
  balcony: { rect: [0.3, -1.6, 4.6, 0], view: [2.4, -0.75], pin: [3.2, -0.8] },
  openings: [
    { kind: 'open', axis: 'z', at: 4.6, a: 0, b: 4.8 },
    { kind: 'open', axis: 'x', at: 4.8, a: 4.0, b: 5.4 },
    { kind: 'door', axis: 'z', at: 4.0, a: 5.6, b: 6.5, hinge: 'a', into: -1 },
    { kind: 'door', axis: 'x', at: 7.6, a: 4.3, b: 5.2, hinge: 'b', into: 1 },
    { kind: 'door', axis: 'x', at: 7.6, a: 6.3, b: 7.2, hinge: 'a', into: 1 },
    { kind: 'door', axis: 'x', at: 6.0, a: 6.3, b: 7.2, hinge: 'a', into: -1 },
    { kind: 'door', axis: 'z', at: 5.4, a: 9.7, b: 10.6, hinge: 'b', into: 1 },
    { kind: 'entrance', axis: 'z', at: 8.5, a: 6.3, b: 7.3, hinge: 'a', into: -1 },
    { kind: 'slide', axis: 'z', at: 0, a: 0.6, b: 4.2 },
    { kind: 'window', axis: 'z', at: 0, a: 5.4, b: 6.9 },
    { kind: 'window', axis: 'z', at: 0, a: 8.3, b: 10.2 },
    { kind: 'window', axis: 'x', at: 0, a: 1.2, b: 3.4 },
    { kind: 'window', axis: 'x', at: 0, a: 5.5, b: 7.5 },
  ],
  furn: [
    { t: 'rug', x: 2.75, z: 2.3, w: 2.5, d: 2.9, c: 'sand' },
    { t: 'sofa', x: 1.5, z: 2.3, r: 1, w: 2.3 },
    { t: 'coffee', x: 2.95, z: 2.3, w: 0.65, d: 1.1 },
    { t: 'tv', x: 4.53, z: 2.0, r: 3, w: 1.8 },
    { t: 'armchair', x: 3.0, z: 3.9, r: 2 },
    { t: 'lamp', x: 0.55, z: 0.55 },
    { t: 'plant', x: 4.35, z: 0.5 },
    { t: 'run', x: 2.75, z: 8.18, r: 2, w: 3.9 },
    { t: 'island', x: 3.55, z: 6.7, r: 2, w: 1.6, d: 0.85 },
    { t: 'dining', x: 1.35, z: 6.1, w: 0.9, d: 1.6, n: 4 },
    { t: 'rug', x: 9.7, z: 2.3, w: 2.5, d: 2.7, c: 'iris' },
    { t: 'bed', x: 9.82, z: 2.3, r: 3, w: 1.8 },
    { t: 'bedside', x: 10.62, z: 1.08 },
    { t: 'bedside', x: 10.62, z: 3.52 },
    { t: 'wardrobe', x: 7.92, z: 2.1, r: 1, w: 2.4 },
    { t: 'art', x: 10.81, z: 2.3, r: 3, w: 1.5, c: 0 },
    { t: 'art', x: 4.88, z: 1.6, r: 1, w: 1.0, c: 1 },
    { t: 'bed', x: 5.87, z: 1.6, r: 1, w: 1.5, d: 2.0 },
    { t: 'bedside', x: 5.05, z: 0.55 },
    { t: 'wardrobe', x: 5.1, z: 3.28, r: 1, w: 1.2 },
    { t: 'desk', x: 7.28, z: 1.0, r: 3, w: 1.1 },
    { t: 'tub', x: 8.5, z: 8.1, r: 2, w: 1.7 },
    { t: 'vanity', x: 9.13, z: 6.95, r: 3, w: 0.9 },
    { t: 'wc', x: 9.1, z: 5.95, r: 3 },
    { t: 'shower', x: 10.15, z: 7.95, r: 2, w: 1.4, d: 1.0 },
    { t: 'vanity', x: 10.65, z: 6.65, r: 3, w: 0.8, d: 0.42 },
    { t: 'console', x: 5.4, z: 5.22, r: 2, w: 0.9 },
    { t: 'rug', x: 6.8, z: 6.95, w: 0.9, d: 2.3, c: 'stone' },
    { t: 'utilrun', x: 5.08, z: 6.95, r: 1, w: 2.9, d: 0.5 },
    { t: 'outdoor', x: 1.6, z: -0.8 },
    { t: 'planter', x: 4.1, z: -0.8, w: 0.5, d: 1.1 },
  ],
};

const T1 = {
  key: '1', beds: 1, label: '1+1', w: 7.2, d: 8.5,
  rooms: [
    { id: 'living', name: 'Salon', kind: 'living', rects: [[0, 0, 4.0, 4.4]], view: [3.5, 4.05], look: [-0.8, -1], pin: [2.0, 2.2] },
    { id: 'kitchen', name: 'Mutfak ve yemek', kind: 'kitchen', rects: [[0, 4.4, 4.0, 8.5]], view: [2.7, 4.7], look: [-0.3, 1], pin: [2.6, 6.3] },
    { id: 'bed1', name: 'Yatak odası', kind: 'bed', rects: [[4.0, 0, 7.2, 4.6]], view: [4.9, 3.8], pin: [5.0, 3.9] },
    { id: 'bath', name: 'Banyo', kind: 'bath', rects: [[5.6, 4.6, 7.2, 8.5]], view: [6.15, 5.35], look: [0.2, 0.98], pin: [6.4, 6.3] },
    { id: 'hall', name: 'Giriş holü', kind: 'hall', rects: [[4.0, 4.6, 5.6, 8.5]], view: [4.8, 6.0], pin: [4.8, 5.6] },
  ],
  balcony: { rect: [0.3, -1.5, 3.8, 0], view: [2.0, -0.7], pin: [2.7, -0.75] },
  openings: [
    { kind: 'open', axis: 'z', at: 4.4, a: 0, b: 4.0 },
    { kind: 'open', axis: 'x', at: 4.0, a: 4.9, b: 6.3 },
    { kind: 'door', axis: 'z', at: 4.6, a: 4.35, b: 5.25, hinge: 'a', into: -1 },
    { kind: 'door', axis: 'x', at: 5.6, a: 5.6, b: 6.5, hinge: 'a', into: 1 },
    { kind: 'entrance', axis: 'z', at: 8.5, a: 4.3, b: 5.3, hinge: 'a', into: -1 },
    { kind: 'slide', axis: 'z', at: 0, a: 0.5, b: 3.5 },
    { kind: 'window', axis: 'z', at: 0, a: 4.8, b: 6.5 },
    { kind: 'window', axis: 'x', at: 0, a: 1.1, b: 3.2 },
    { kind: 'window', axis: 'x', at: 0, a: 5.3, b: 7.2 },
  ],
  furn: [
    { t: 'rug', x: 2.45, z: 2.2, w: 2.2, d: 2.7, c: 'sand' },
    { t: 'sofa', x: 1.45, z: 2.2, r: 1, w: 2.1 },
    { t: 'coffee', x: 2.75, z: 2.2, w: 0.6, d: 1.0 },
    { t: 'tv', x: 3.75, z: 2.0, r: 3, w: 1.6 },
    { t: 'lamp', x: 0.55, z: 0.55 },
    { t: 'plant', x: 3.6, z: 0.5 },
    { t: 'run', x: 2.15, z: 8.18, r: 2, w: 3.5 },
    { t: 'dining', x: 1.4, z: 5.9, w: 0.9, d: 1.5, n: 4 },
    { t: 'rug', x: 6.0, z: 2.3, w: 2.3, d: 2.5, c: 'iris' },
    { t: 'bed', x: 6.12, z: 2.3, r: 3, w: 1.6 },
    { t: 'bedside', x: 6.92, z: 1.18 },
    { t: 'bedside', x: 6.92, z: 3.42 },
    { t: 'wardrobe', x: 4.32, z: 1.75, r: 1, w: 2.2 },
    { t: 'art', x: 7.11, z: 2.3, r: 3, w: 1.4, c: 0 },
    { t: 'shower', x: 6.4, z: 7.95, r: 2, w: 1.5, d: 1.0 },
    { t: 'vanity', x: 6.93, z: 6.55, r: 3, w: 0.9 },
    { t: 'wc', x: 6.88, z: 5.2, r: 3 },
    { t: 'wardrobe', x: 4.3, z: 7.4, r: 1, w: 1.6, d: 0.55 },
    { t: 'outdoor', x: 1.5, z: -0.75 },
    { t: 'planter', x: 3.4, z: -0.75, w: 0.45, d: 1.0 },
  ],
};

export const TEMPLATES = { 1: T1, 2: T2, 3: T3 };

const area = (r) => (r[2] - r[0]) * (r[3] - r[1]);
for (const t of Object.values(TEMPLATES)) {
  for (const room of t.rooms) room.area = room.rects.reduce((s, r) => s + area(r), 0);
  t.interior = t.rooms.reduce((s, r) => s + r.area, 0);
  t.balcony.area = area(t.balcony.rect);
  t.balcony.id = 'balcony';
  t.balcony.name = 'Balkon';
  t.tour = [...t.rooms.filter((r) => r.kind !== 'utility').map((r) => r.id), 'balcony'];
}

/** Turkish style: decimal comma, 92,7 m² */
export const fmtArea = (a) => `${a.toFixed(1).replace('.', ',')} m²`;

/** Turkish room count: 3 bedrooms plus the living room = 3+1 */
export const roomsLabel = (beds) => `${beds}+1`;

/** Garden or City side, in words */
export const ASPECT_NAME = { Garden: 'Bahçe', City: 'Şehir' };
export const sideOf = (u) => `${ASPECT_NAME[u.aspect]} cephesi`;

export function roomOf(tpl, id) {
  return id === 'balcony' ? tpl.balcony : tpl.rooms.find((r) => r.id === id);
}

/** Which room contains a plan point (null outside the home). */
export function roomAt(tpl, x, z) {
  for (const room of tpl.rooms) {
    for (const r of room.rects) if (x > r[0] && x < r[2] && z > r[1] && z < r[3]) return room;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Geometry helpers shared by the 3D scene, picking and labels.
// ---------------------------------------------------------------------------
const HW = PLATE_W / 2;
const HD = PLATE_D / 2;

/** Plan point of a home -> tower local [x, z]. */
export function planToTower(slot, x, z) {
  return [slot.sx * (HW - INSET - z), slot.sz * (HD - INSET - x)];
}

/** Tower local -> world [x, z]. */
export function towerToWorld(t, lx, lz) {
  const c = Math.cos(t.rot), s = Math.sin(t.rot);
  return [t.x + lx * c + lz * s, t.z - lx * s + lz * c];
}

export function worldToTower(t, wx, wz) {
  const c = Math.cos(t.rot), s = Math.sin(t.rot);
  const dx = wx - t.x, dz = wz - t.z;
  return [dx * c - dz * s, dx * s + dz * c];
}

export const floorY = (n) => GROUND_H + (n - 1) * FLOOR_H;

/** Extent of a home inside the tower plate, tower local: [x0, z0, x1, z1]. */
export function slotBox(slot) {
  const w = TEMPLATES[slot.tpl].w;
  const zEdge = slot.sz * HD;
  const zIn = slot.sz * (HD - INSET - w - 0.05);
  return [Math.min(0, slot.sx * HW), Math.min(zEdge, zIn), Math.max(0, slot.sx * HW), Math.max(zEdge, zIn)];
}

/** Which slot a tower-local point belongs to. */
export function slotAt(lx, lz) {
  let best = SLOTS[0], bd = Infinity;
  for (const s of SLOTS) {
    if (Math.sign(lx || 1) !== s.sx) continue;
    const b = slotBox(s);
    const dz = lz < b[1] ? b[1] - lz : lz > b[3] ? lz - b[3] : 0;
    if (dz < bd) { bd = dz; best = s; }
  }
  return best;
}

const COMPASS = ['Kuzey', 'Doğu', 'Güney', 'Batı'];
function facingOf(t, slot) {
  // outward direction of the home's main facade in world space
  const [wx, wz] = towerToWorld({ x: 0, z: 0, rot: t.rot }, slot.sx, 0);
  const bearing = (Math.atan2(wx, -wz) * 180 / Math.PI + 360) % 360;
  return COMPASS[Math.round(bearing / 90) % 4];
}

// ---------------------------------------------------------------------------
// Residences
// ---------------------------------------------------------------------------
const pad = (n) => String(n).padStart(2, '0');

export const UNITS = [];
export const unitById = {};
for (const t of TOWERS) {
  for (let f = 1; f <= t.floors; f++) {
    for (const s of SLOTS) {
      const tpl = TEMPLATES[s.tpl];
      const u = {
        id: `${t.id}-${pad(f)}${pad(s.n)}`,
        tower: t, floor: f, slot: s, tpl,
        beds: tpl.beds,
        interior: tpl.interior,
        balcony: tpl.balcony.area,
        aspect: s.sx > 0 ? 'Garden' : 'City',
        facing: facingOf(t, s),
      };
      UNITS.push(u);
      unitById[u.id] = u;
    }
  }
}

export const unitsOnFloor = (towerId, floor) => UNITS.filter((u) => u.tower.id === towerId && u.floor === floor);

export function unitMeta(u) {
  return `${roomsLabel(u.beds)} · ${fmtArea(u.interior)} · ${u.facing} yönlü, ${sideOf(u).toLocaleLowerCase('tr')}`;
}

// Gallery: the six reference photographs of the scheme.
export const GALLERY = [
  { id: 'water-garden', title: 'Su bahçesi', file: 'gallery/water-garden.webp' },
  { id: 'garden-axis', title: 'Yedi kule, tek bahçe', file: 'gallery/garden-axis.webp' },
  { id: 'from-above', title: 'Yukarıdan', file: 'gallery/from-above.webp' },
  { id: 'evening-walk', title: 'Akşam yürüyüşü', file: 'gallery/evening-walk.webp' },
  { id: 'gatehouse', title: 'Giriş binası', file: 'gallery/gatehouse.webp' },
  { id: 'stone-bronze', title: 'Kireçtaşı ve bronz', file: 'gallery/stone-bronze.webp' },
];
