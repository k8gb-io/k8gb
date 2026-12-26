// Where a cluster's label goes, in screen pixels, for the mesh and the globe. Every thread in the
// mesh runs between two clusters, so the side of a cluster that faces away from the rest of the
// fleet is the side with no threads. Pure maths with no DOM.

export function centroidOf(points) {
  const n = points.length || 1;
  return points.reduce(([sx, sy], [x, y]) => [sx + x / n, sy + y / n], [0, 0]);
}

// Unit vector from the centroid through the node; `fallback` when the node sits on the centroid.
export function awayFrom([x, y], [cx, cy], fallback = [0, 1]) {
  const dx = x - cx, dy = y - cy, len = Math.hypot(dx, dy);
  return len < 1e-6 ? fallback : [dx / len, dy / len];
}

// Centre of a label box `size` [w, h], pushed out from a node of `radius` along `dir` until the
// whole box clears the node, then kept `pad` px inside the stage `bounds` { w, h }.
export function placeLabel({ at: [x, y], dir: [dx, dy], radius, size: [w, h], bounds, gap = 8, pad = 4 }) {
  // how far the box reaches back towards the node along dir (support of an axis-aligned box)
  const reach = radius + gap + Math.abs(dx) * w / 2 + Math.abs(dy) * h / 2;
  const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), Math.max(lo, hi));
  return {
    x: clamp(x + dx * reach, w / 2 + pad, bounds.w - w / 2 - pad),
    y: clamp(y + dy * reach, h / 2 + pad, bounds.h - h / 2 - pad),
  };
}

// Every label at once. `nodes` is [{ at: [x, y], radius, size: [w, h], prev?: [dx, dy], side?: [dx, dy] }]
// in stage pixels. `side` is where the label would like to be; without it, away from the group.
// `linked` says a thread runs between every pair of nodes. Returns [{ x, y, dir }] in node order.
//
// "Away from the centroid" is clear for a cluster on the outside of the group, but when the mesh
// turns, one cluster can project inside the triangle of the other three and that rule points it
// at a neighbour. So each label tries a ring of sides and takes the cheapest: covering a cluster
// or an earlier label is ruled out, sitting on a thread or nearer to another cluster than to its
// own costs a lot, leaving the side it already has costs a fixed amount (so a clear side is kept
// and labels don't creep), and facing away from its preferred side costs a little.
const SIDES = 24;
const COST = { cover: 1000, thread: 60, astray: 40, move: 3, turn: 2, inward: 2 };

export function layoutLabels({ nodes, bounds, gap = 8, pad = 4, linked = true }) {
  const centre = centroidOf(nodes.map(n => n.at));
  const threads = !linked ? [] : nodes.flatMap((a, i) => nodes.slice(i + 1).map(b => [a.at, b.at]));
  const placed = [];
  for (const n of nodes) {
    const away = n.side ?? awayFrom(n.at, centre, n.prev);
    const ring = Array.from({ length: SIDES }, (_, k) => [Math.cos((k / SIDES) * 2 * Math.PI), Math.sin((k / SIDES) * 2 * Math.PI)]);
    let best = null;
    for (const dir of [away, ...(n.prev ? [n.prev] : []), ...ring]) {
      const p = placeLabel({ at: n.at, dir, radius: n.radius, size: n.size, bounds, gap, pad });
      const box = boxAround(p, n.size, 3);
      const reach = nodes.map(m => distToBox(m.at, box) - m.radius), own = reach[nodes.indexOf(n)];
      const covers = reach.filter(d => d <= 0).length + placed.filter(q => overlaps(box, q.box)).length;
      const astray = reach.filter(d => d < own).length;
      const crossings = threads.filter(([a, b]) => segmentHitsBox(a, b, box)).length;
      const cost = COST.cover * covers + COST.thread * crossings + COST.astray * astray
        + (n.prev && dot(dir, n.prev) < .999 ? COST.move + COST.turn * (1 - dot(dir, n.prev)) : 0)
        + COST.inward * (1 - dot(dir, away));
      if (!best || cost < best.cost) best = { cost, dir, p, box };
    }
    placed.push(best);
  }
  return placed.map(({ p, dir }) => ({ x: p.x, y: p.y, dir }));
}

// Turn a unit direction `from` a fraction `k` of the angle towards `to`, the short way round.
// (Blending the two vectors instead stalls when they point opposite ways.)
export function turnToward(from, to, k) {
  const a = Math.atan2(from[1], from[0]);
  let d = Math.atan2(to[1], to[0]) - a;
  d = Math.atan2(Math.sin(d), Math.cos(d));
  if (Math.abs(Math.abs(d) - Math.PI) < 1e-9) d = Math.PI;   // exactly opposite: pick one way, every time
  return [Math.cos(a + d * k), Math.sin(a + d * k)];
}

const dot = ([a, b], [c, d]) => a * c + b * d;
const boxAround = ({ x, y }, [w, h], margin = 0) => ({ l: x - w / 2 - margin, r: x + w / 2 + margin, t: y - h / 2 - margin, b: y + h / 2 + margin });
const overlaps = (a, b) => a.l < b.r && b.l < a.r && a.t < b.b && b.t < a.b;
const distToBox = ([px, py], b) => Math.hypot(Math.max(b.l - px, 0, px - b.r), Math.max(b.t - py, 0, py - b.b));

// Does the segment p-q pass through box b? (Liang-Barsky clipping)
function segmentHitsBox([x1, y1], [x2, y2], b) {
  const dx = x2 - x1, dy = y2 - y1;
  let t0 = 0, t1 = 1;
  for (const [p, q] of [[-dx, x1 - b.l], [dx, b.r - x1], [-dy, y1 - b.t], [dy, b.b - y1]]) {
    if (p === 0) { if (q < 0) return false; continue; }
    const t = q / p;
    if (p < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
    if (t0 > t1) return false;
  }
  return true;
}
