// Geometry for the hero globe. Pure functions, no DOM, so it is testable in Node.
// Points on the globe are unit vectors: x east at lon 90, y north, z towards the viewer at lon 0.

const rad = d => (d * Math.PI) / 180;
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export function vec(lon, lat) {
  const a = rad(lat), b = rad(lon);
  return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
}

// The land mask from globe-land.js ({ W, H, ROWS }) as one byte per cell, 1 for land.
// Row 0 is the northernmost; column 0 starts at lon -180.
export function decodeLand({ W, H, ROWS }) {
  const cells = new Uint8Array(W * H);
  ROWS.forEach((runs, r) => {
    for (let i = 0; i < runs.length; i += 2) cells.fill(1, r * W + runs[i], r * W + runs[i] + runs[i + 1]);
  });
  return { w: W, h: H, cells };
}

// The place under a point (x, y) of the unit disc, for a globe leaned by `tilt` and not yet
// turned: [lon, lat] in degrees, or null off the disc. Turning the globe by `spin` radians
// moves every place east by that much, so the place shown there is lon - spin.
export function unproject(x, y, tilt) {
  const r2 = x * x + y * y;
  if (r2 > 1) return null;
  const Z = Math.sqrt(1 - r2), ct = Math.cos(tilt), st = Math.sin(tilt);
  const y1 = y * ct + Z * st, z1 = -y * st + Z * ct;
  return [(Math.atan2(x, z1) * 180) / Math.PI, (Math.asin(Math.max(-1, Math.min(1, y1))) * 180) / Math.PI];
}

// How lit a surface with unit normal `n` is under a light from unit direction `light`, 0..1:
// Lambert above an ambient floor, softened towards the rim so the disc reads as a sphere.
export function shade(n, light, ambient = 0.3) {
  const lambert = Math.max(0, dot(n, light));
  const limb = 0.78 + 0.22 * Math.max(0, n[2]);
  return Math.min(1, (ambient + (1 - ambient) * lambert) * limb);
}

// Turn the globe by `spin` radians about its axis, then lean it by `tilt` radians so a
// positive tilt brings the north pole towards the viewer.
export function rotate(p, spin, tilt) {
  const cs = Math.cos(spin), ss = Math.sin(spin), ct = Math.cos(tilt), st = Math.sin(tilt);
  const x = p[0] * cs + p[2] * ss, z = -p[0] * ss + p[2] * cs;
  return [x, p[1] * ct - z * st, p[1] * st + z * ct];
}

// The spin that puts longitude `lon` in the middle of the front face.
export const spinToFace = lon => -rad(lon);

// On the front face, or lifted far enough above the surface to show past its edge.
export const isVisible = q => q[2] > 0 || q[0] * q[0] + q[1] * q[1] > 1;

// Screen position of a rotated point on a globe drawn at (cx, cy) with radius R.
export const project = (q, { cx, cy, R }) => [cx + R * q[0], cy - R * q[1]];

const norm = v => { const m = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / m, v[1] / m, v[2] / m]; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// Spherical interpolation between unit vectors a and b.
export function slerp(a, b, t) {
  const w = Math.acos(Math.max(-1, Math.min(1, dot(a, b))));
  if (w < 1e-4) return a.slice();
  const s = Math.sin(w), p = Math.sin((1 - t) * w) / s, q = Math.sin(t * w) / s;
  return [a[0] * p + b[0] * q, a[1] * p + b[1] * q, a[2] * p + b[2] * q];
}

// A field line from a to b as steps + 1 points, lifted off the surface in the middle so it
// reads as an arc. `fan` pushes sibling lines to the same cluster apart sideways (0 is the
// centre line); `frac` below 1 draws only that much of the way, for lines growing in.
export function arcPoints(a, b, fan, frac, steps = 40) {
  const w = Math.acos(Math.max(-1, Math.min(1, dot(a, b)))), L = w / Math.PI;
  const c = cross(a, b), side = Math.hypot(...c) < 1e-6 ? [0, 1, 0] : norm(c);
  const out = [];
  for (let k = 0; k <= steps; k++) {
    const t = (frac * k) / steps, bump = Math.sin(Math.PI * t), push = fan * (0.03 + 0.1 * L) * bump;
    const p = slerp(a, b, t), q = norm([p[0] + side[0] * push, p[1] + side[1] * push, p[2] + side[2] * push]);
    const h = 1 + bump * (0.03 + 0.16 * L + 0.025 * Math.abs(fan));
    out.push([q[0] * h, q[1] * h, q[2] * h]);
  }
  return out;
}

// How the hero holds the globe: leaned so the north, where the four regions are, faces the
// viewer, and opening on the Atlantic with all four regions in view.
export const TILT = 0.38;
export const OPENING_SPIN = spinToFace(-16);

// Where each cluster sits on the globe, [lon, lat], keyed by region id as in strategy.js.
export const REGION_AT = {
  'eu-west-1': [-6.3, 53.3], 'us-east-1': [-77.5, 39], 'ap-south-1': [73.6, 19.1], 'us-west-2': [-119.7, 45.8],
};

// Sample places a query comes from, [lon, lat]. The hero moves the query through them in turn,
// starting from the first one in the visitor's region, so each region's first place faces the
// viewer when the hero opens.
export const CALLERS = [[16, 48], [-47, -14], [24, -26], [-112, 34], [128, 35], [-73, 45], [136, -25]];

// The region whose cluster is nearest to the point, by angle on the globe.
export function callerRegion(lon, lat) {
  const p = vec(lon, lat);
  let best = null, bestDot = -2;
  for (const [id, at] of Object.entries(REGION_AT)) {
    const d = dot(p, vec(...at));
    if (d > bestDot) { bestDot = d; best = id; }
  }
  return best;
}

// Index of the first sample query that comes from `region`, so the hero can start near the visitor.
export const callerFor = region => Math.max(0, CALLERS.findIndex(c => callerRegion(...c) === region));

// Split n field lines across clusters in proportion to their shares (largest remainder,
// ties go to fleet order). A cluster with no share gets no line.
export function alloc(shares, n) {
  const sum = shares.reduce((a, b) => a + b, 0);
  if (!sum) return shares.map(() => 0);
  const exact = shares.map(s => (s / sum) * n);
  const out = exact.map(Math.floor);
  let left = n - out.reduce((a, b) => a + b, 0);
  const byRemainder = exact.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of byRemainder) { if (left-- <= 0) break; out[i] += 1; }
  return out;
}
