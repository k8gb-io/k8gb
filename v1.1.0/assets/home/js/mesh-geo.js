// Geometry and physics for the story mesh: four clusters on the corners of a tetrahedron, every
// pair tied together, nothing in the middle. Pure functions on plain arrays, no DOM, so it is
// testable in Node; mesh2d.js draws it on a 2D canvas, so it needs no WebGL.
import { CLUSTERS } from './strategy.js';
import { seeded } from './rand.js';

export const FLOOR = -2.3;                 // where a failed cluster comes to rest
export const RADIUS = 1.55;                // how far each cluster sits from the middle
export const PITCH = [-0.05, 0.85];        // how far the camera may tilt, in radians
export const TOKEN_R = 0.38;               // a cluster token's radius: its heptagon's corners
export const COIN_DEPTH = 0.15;            // how thick a token is
export const REST = COIN_DEPTH / 2;        // a fallen token lies flat, its middle this far above the floor
const SIDES = 7;                           // k8gb's heptagon
const CORNERS = { 'eu-west-1': [1, 1, 1], 'us-east-1': [-1, 1, -1], 'ap-south-1': [1, -1, -1], 'us-west-2': [-1, -1, 1] };

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const scale = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const norm = a => scale(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

// A camera orbiting `look` at `dist`: yaw 0 puts it on +z, pitch above 0 looks down from above.
export function makeCamera({ yaw, pitch, dist, look, fov = (30 * Math.PI) / 180 }) {
  const pos = [
    look[0] + dist * Math.sin(yaw) * Math.cos(pitch),
    look[1] + dist * Math.sin(pitch),
    look[2] + dist * Math.cos(yaw) * Math.cos(pitch),
  ];
  const f = norm(sub(look, pos)), r = norm(cross(f, [0, 1, 0])), u = cross(r, f);
  return { yaw, pitch, dist, look, fov, pos, f, r, u };
}

// Screen position of a world point on a stage `w` x `h` px, how many px one world unit spans
// there (`scale`), and how far in front of the camera it is (`depth`).
export function project(p, cam, { w, h }) {
  const d = sub(p, cam.pos), depth = Math.max(dot(d, cam.f), 1e-3);
  const fpx = h / 2 / Math.tan(cam.fov / 2);
  return { x: w / 2 + (dot(d, cam.r) / depth) * fpx, y: h / 2 - (dot(d, cam.u) / depth) * fpx, scale: fpx / depth, depth };
}

// Dragging by (dx, dy) px: sideways turns the mesh with the pointer, up and down tilts it.
export function orbit(cam, dx, dy, speed = 0.006) {
  const pitch = Math.min(PITCH[1], Math.max(PITCH[0], cam.pitch + dy * speed));
  return makeCamera({ ...cam, yaw: cam.yaw - dx * speed, pitch });
}

// Indexes of `points` from the farthest to the nearest, the order to paint them in.
export function depthOrder(points, cam) {
  const depth = points.map(p => dot(sub(p, cam.pos), cam.f));
  return points.map((_, i) => i).sort((a, b) => depth[b] - depth[a] || a - b);
}

export function createNodes(rand = seeded(42)) {
  return CLUSTERS.map((c, i) => ({
    id: c.id, i, p: scale(norm(CORNERS[c.id]), RADIUS), v: [0, 0, 0], up: true, seed: rand() * 10,
  }));
}

// Every pair of clusters, with the length its thread rests at and a health check travelling along it.
export function createEdges(nodes, rand = seeded(7)) {
  return nodes.flatMap((a, i) => nodes.slice(i + 1).map(b => ({
    a: i, b: b.i, rest: Math.hypot(...sub(a.p, b.p)), t: rand(), speed: 0.22 + rand() * 0.2, life: 1,
  })));
}

// One physics step of `dt` seconds: springs on live threads, light repulsion, a pull that keeps
// the survivors centred, and gravity for the fallen. `time` drives the idle wobble.
export function stepMesh(nodes, edges, dt, { wobble = true, time = 0, held = null } = {}) {
  const live = nodes.filter(n => n.up);
  const force = nodes.map(() => [0, 0, 0]);
  const add = (i, v, k = 1) => { force[i][0] += v[0] * k; force[i][1] += v[1] * k; force[i][2] += v[2] * k; };
  for (const e of edges) {
    if (!nodes[e.a].up || !nodes[e.b].up) continue;
    const d = sub(nodes[e.b].p, nodes[e.a].p), L = Math.hypot(...d) || 1e-4, f = scale(d, (5.5 * (L - e.rest)) / L);
    add(e.a, f); add(e.b, f, -1);
  }
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
    if (!nodes[i].up || !nodes[j].up) continue;
    const d = sub(nodes[i].p, nodes[j].p), L = Math.max(Math.hypot(...d), 0.3), f = scale(d, 2 / (L * L * L));
    add(i, f); add(j, f, -1);
  }
  if (live.length) {
    const c = live.reduce((s, n) => [s[0] + n.p[0] / live.length, s[1] + n.p[1] / live.length, s[2] + n.p[2] / live.length], [0, 0, 0]);
    const pull = scale(sub([0, live.length < 4 ? 0.25 : 0, 0], c), 1.4);
    live.forEach(n => add(n.i, pull));
  }
  for (const n of nodes) {
    if (n === held) { n.v = [0, 0, 0]; continue; }
    if (n.up) {
      if (wobble) add(n.i, [Math.sin(time * 0.7 + n.seed) * 0.3, Math.cos(time * 0.9 + n.seed) * 0.3, Math.sin(time * 0.5 + n.seed * 2) * 0.22]);
      const damp = Math.pow(0.18, dt);
      n.v = n.v.map((v, k) => (v + force[n.i][k] * dt) * damp);
    } else {
      n.v[1] -= 6.9 * dt;
      n.v[0] *= Math.pow(0.3, dt); n.v[2] *= Math.pow(0.3, dt);
    }
    n.p = n.p.map((p, k) => p + n.v[k] * dt);
    // a fallen token bounces a little and comes to rest touching the floor
    if (!n.up && n.p[1] < FLOOR + REST) { n.p[1] = FLOOR + REST; n.v[1] *= -0.28; if (Math.abs(n.v[1]) < 0.2) n.v[1] = 0; }
  }
}

// A token is a k8gb heptagon: a seven-sided coin centred on `c`, its faces along `normal`, turned
// `roll` radians in its own plane (0 puts a corner at the top). Returns both caps' corners.
function coinBasis(normal) {
  const n = norm(normal);
  let up = sub([0, 1, 0], scale(n, n[1]));
  if (Math.hypot(...up) < 1e-6) up = sub([0, 0, -1], scale(n, -n[2]));   // lying flat: "up" points away
  const u = norm(up);
  return { n, u, r: cross(u, n) };
}
const along = ({ u, r }, a, len) => [u[0] * Math.cos(a) * len + r[0] * Math.sin(a) * len, u[1] * Math.cos(a) * len + r[1] * Math.sin(a) * len, u[2] * Math.cos(a) * len + r[2] * Math.sin(a) * len];
const add3 = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export function coinCorners(c, normal, roll) {
  const basis = coinBasis(normal), half = scale(basis.n, COIN_DEPTH / 2);
  const ring = Array.from({ length: SIDES }, (_, k) => along(basis, roll + (k * 2 * Math.PI) / SIDES, TOKEN_R));
  return { front: ring.map(o => add3(add3(c, half), o)), back: ring.map(o => add3(sub(c, half), o)) };
}

// The faces of that coin the camera can see, each with its outward normal for shading: one cap,
// plus the sides turned towards the camera. The coin is convex, so these never overlap on screen
// and can be painted in any order.
export function coinFaces(c, normal, roll, cam) {
  const basis = coinBasis(normal), { front, back } = coinCorners(c, normal, roll);
  const seen = (nrm, p) => dot(nrm, sub(cam.pos, p)) > 0;
  const fc = add3(c, scale(basis.n, COIN_DEPTH / 2));
  const faces = [seen(basis.n, fc) ? { pts: front, normal: basis.n, cap: true } : { pts: back, normal: scale(basis.n, -1), cap: true }];
  for (let k = 0; k < SIDES; k++) {
    const j = (k + 1) % SIDES, nrm = along(basis, roll + ((k + 0.5) * 2 * Math.PI) / SIDES, 1);
    const pts = [front[k], front[j], back[j], back[k]];
    const m = scale(add3(add3(pts[0], pts[1]), add3(pts[2], pts[3])), 0.25);
    if (seen(nrm, m)) faces.push({ pts, normal: nrm, cap: false });
  }
  return faces;
}
