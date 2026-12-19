// Fixed viewpoints for the picture-based site view. The same numbers drive the
// offline renders (tools/bake.mjs) and the overlay drawn on top of the pictures,
// so highlights and markers line up with what the picture shows.

export const RINGS = {
  // landscape screens
  wide: { n: 12, az0: Math.PI / 12, home: 0, el: 0.42, dist: 200, fov: 50, aspect: 16 / 9, target: [0, 15, -14], aim: [0, 30, -14], w: 2752, h: 1536 },
  // portrait phones
  tall: { n: 8, az0: Math.PI / 8, home: 0, el: 0.46, dist: 250, fov: 72, aspect: 9 / 16, target: [0, 10, -14], aim: [0, 16, -14], w: 1536, h: 2752 },
};

/** Camera position and heading of picture i of a ring. */
export function ringPose(ring, i) {
  const az = ring.az0 + (i / ring.n) * Math.PI * 2, ce = Math.cos(ring.el), [tx, ty, tz] = ring.target;
  return {
    az,
    pos: [tx + Math.sin(az) * ce * ring.dist, ty + Math.sin(ring.el) * ring.dist, tz + Math.cos(az) * ce * ring.dist],
    aim: ring.aim,
  };
}

// Panoramas: one 360° picture per kind of room. Each is rendered in a real
// residence so the windows look onto the real site, then shared by every home
// with that room.
export const PANOS = [
  { id: 'living-3', unit: 'G-1101', room: 'living' },
  // two bed homes are handed the other way round; flipped so it matches the plan drawing
  { id: 'living-2', unit: 'G-1102', room: 'living', flip: true },
  { id: 'living-1', unit: 'A-1103', room: 'living' },
  { id: 'kitchen', unit: 'G-1101', room: 'kitchen' },
  { id: 'bed1', unit: 'G-1101', room: 'bed1' },
  { id: 'bed2', unit: 'G-1101', room: 'bed2' },
  { id: 'bath', unit: 'G-1101', room: 'bath' },
  { id: 'shower', unit: 'G-1101', room: 'ensuite' },
  { id: 'balcony', unit: 'G-1101', room: 'balcony' },
];

/** Which panorama shows a room of a residence, or null when the room has none. */
export function panoFor(tpl, roomId) {
  if (roomId === 'balcony') return 'balcony';
  const r = tpl.rooms.find((x) => x.id === roomId);
  if (!r) return null;
  if (roomId === 'living') return `living-${tpl.key}`;
  if (roomId === 'kitchen') return 'kitchen';
  if (roomId === 'bed1') return 'bed1';
  if (r.kind === 'bed') return 'bed2';
  if (roomId === 'ensuite') return 'shower';
  if (r.kind === 'bath') return 'bath';
  return null;
}

/** Rooms of a residence that can be visited in pictures. */
export const photoTour = (tpl) => tpl.tour.filter((id) => panoFor(tpl, id));
