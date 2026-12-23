// The story mesh: four clusters on the corners of a tetrahedron, every pair tied together, nothing
// in the middle. Each cluster is a glossy k8gb heptagon. Drawn in perspective on a plain 2D canvas,
// so it is 3D in every browser, WebGL or not. Drag to turn it; click a cluster to fail or restore
// it. Health comes from the shared fleet.
import { makeCamera, project, orbit, depthOrder, createNodes, createEdges, stepMesh, coinFaces, FLOOR, TOKEN_R } from './mesh-geo.js';
import { layoutLabels, placeLabel, turnToward } from './label-place.js';

const LOOK = [0, -0.35, 0];
const TAU = Math.PI * 2;
const RED = [220, 0, 50], CLAY = [207, 198, 186];
const ease = t => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
const rgb = (c, k = 1) => `rgb(${c.map(v => Math.round(Math.min(255, v * k))).join(',')})`;
const lerp3 = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

export function mountMesh({ stage, canvas, labelsEl, fleet, reduced, isPaused }) {
  const ctx = canvas.getContext('2d');
  const nodes = createNodes(), edges = createEdges(nodes);
  nodes.forEach(n => { n.glaze = 1; n.draining = false; n.dir = [0, 1]; n.size = [0, 0]; n.face = null; n.roll = 0; });
  // opens on the view where no two tokens cover each other (worked out from mesh-geo.js)
  let cam = makeCamera({ yaw: -0.18, pitch: 0.24, dist: 9.6, look: LOOK });
  let W = 0, H = 0, dpr = 1, simTime = 0, appear = reduced ? 1 : 0, started = reduced;

  // a real button per cluster, laid over the canvas
  nodes.forEach(n => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mlab';
    b.addEventListener('click', () => fleet.toggle(n.id));
    labelsEl.append(b);
    n.label = b;
  });
  const measure = n => { n.size = [n.label.offsetWidth, n.label.offsetHeight]; };
  document.fonts?.ready.then(() => nodes.forEach(measure));

  function sync() {
    fleet.state.clusters.forEach((c, i) => {
      const n = nodes[i];
      if (c.up && !n.up) n.v = [0, 6.5, 0];   // back on its feet
      n.up = c.up; n.draining = c.draining;
      n.label.classList.toggle('down', !c.up);
      n.label.innerHTML = `<b>${c.id}</b><span>${c.draining ? 'draining' : c.up ? 'ready' : 'out of DNS'}</span>`;
      n.label.setAttribute('aria-label', `${c.id}, ${c.draining ? 'draining' : c.up ? 'healthy' : 'failed'}. ${c.up && !c.draining ? 'Fail' : 'Restore'} it.`);
      measure(n);
    });
    if (reduced) for (let k = 0; k < 900; k++) stepMesh(nodes, edges, 1 / 120, { wobble: false });
    kick();
  }
  fleet.subscribe(sync);

  // drag anywhere to turn the mesh; a press that barely moves is a click on whatever is under it
  let drag = null;
  const local = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function pick([x, y]) {
    let best = null, bestD = Infinity;
    for (const n of nodes) {
      const s = project(n.p, cam, { w: W, h: H }), d = Math.hypot(s.x - x, s.y - y);
      if (d < TOKEN_R * s.scale * 1.15 && s.depth < bestD) { best = n; bestD = s.depth; }
    }
    return best;
  }
  canvas.addEventListener('pointerdown', e => {
    drag = { x: e.clientX, y: e.clientY, last: [e.clientX, e.clientY], moved: 0 };
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag) { canvas.style.cursor = pick(local(e)) ? 'pointer' : 'grab'; return; }
    const dx = e.clientX - drag.last[0], dy = e.clientY - drag.last[1];
    drag.last = [e.clientX, e.clientY];
    drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
    cam = orbit(cam, dx, dy);
    kick();
  });
  const release = e => {
    if (!drag) return;
    const click = drag.moved < 6;
    drag = null;
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    canvas.style.cursor = 'grab';
    if (click && e.type === 'pointerup') { const n = pick(local(e)); if (n) fleet.toggle(n.id); }
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  function layout() {
    const r = stage.getBoundingClientRect();
    W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    cam = makeCamera({ ...cam, dist: W < 560 ? 11 : 9.6 });
    nodes.forEach(measure);
    draw(0);
  }

  // a soft floor shadow under each token
  function drawShadow(n, a) {
    const f = project([n.p[0], FLOOR, n.p[2]], cam, { w: W, h: H });
    const h = Math.max(n.p[1] - FLOOR, 0), r = TOKEN_R * f.scale * (1.1 + h * 0.18);
    ctx.save();
    ctx.translate(f.x, f.y); ctx.scale(1, Math.max(0.18, Math.sin(cam.pitch + 0.12)));
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, `rgba(70, 40, 20, ${(Math.max(0.08, 0.34 - h * 0.06) * a).toFixed(3)})`);
    g.addColorStop(1, 'rgba(70, 40, 20, 0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.restore();
  }
  // Which way each heptagon faces. A live one mostly faces the camera, each at its own slight
  // angle with a slow sway, and lags a little behind a drag, so turning the mesh shows its edge.
  // A fallen one eases down to lie flat on the floor.
  function turnTokens(dt) {
    const k = reduced ? 1 : 1 - Math.exp(-dt * 2.5);
    for (const n of nodes) {
      let target, roll = 0;
      if (n.up) {
        const yaw = cam.yaw + Math.sin(n.seed * 3) * 0.32 + Math.sin(simTime * 0.4 + n.seed) * 0.2;
        const pitch = Math.cos(n.seed * 5) * 0.16 + Math.cos(simTime * 0.3 + n.seed) * 0.1;
        target = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)];
      } else { target = [0, 1, 0]; roll = n.seed; }
      n.face = n.face ? unit(lerp3(n.face, target, k)) : target;
      n.roll += (roll - n.roll) * k;
    }
  }
  // A glossy heptagon: the sides it shows shaded by the light, then the cap with a sheen from the
  // upper left and a light bevel line round its edge. The light stays with the camera.
  function drawToken(n, s, a) {
    const base = lerp3(CLAY, RED, n.glaze), grow = 0.6 + 0.4 * a;
    const light = unit([-cam.r[0] * 0.5 + cam.u[0] * 0.75 - cam.f[0] * 0.6, -cam.r[1] * 0.5 + cam.u[1] * 0.75 - cam.f[1] * 0.6, -cam.r[2] * 0.5 + cam.u[2] * 0.75 - cam.f[2] * 0.6]);
    const toScreen = pts => pts.map(p => { const q = project(p, cam, { w: W, h: H }); return [s.x + (q.x - s.x) * grow, s.y + (q.y - s.y) * grow]; });
    const path = pts => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); };
    ctx.globalAlpha = a; ctx.lineJoin = 'round';
    const faces = coinFaces(n.p, n.face, n.roll, cam);
    for (const f of faces.filter(f => !f.cap)) {
      const shade = rgb(base, 0.42 + 0.4 * Math.max(0, dot3(f.normal, light)));
      path(toScreen(f.pts)); ctx.fillStyle = shade; ctx.fill();
      ctx.lineWidth = 0.8; ctx.strokeStyle = shade; ctx.stroke();   // closes the hairline seams between sides
    }
    const cap = faces.find(f => f.cap), pts = toScreen(cap.pts);
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const lit = 0.78 + 0.3 * Math.max(0, dot3(cap.normal, light));
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, rgb(lerp3(base, [255, 255, 255], 0.3), lit));
    g.addColorStop(0.45, rgb(base, lit));
    g.addColorStop(1, rgb(base, lit * 0.7));
    path(pts); ctx.fillStyle = g; ctx.fill();
    // the sheen: a soft highlight in the upper left of the cap, kept inside it
    ctx.save(); ctx.clip();
    const r = Math.max(x1 - x0, y1 - y0) / 2, hx = x0 + (x1 - x0) * 0.32, hy = y0 + (y1 - y0) * 0.28;
    const h = ctx.createRadialGradient(hx, hy, 0, hx, hy, r * 0.9);
    h.addColorStop(0, `rgba(255, 255, 255, ${(0.42 * n.glaze + 0.12).toFixed(2)})`);
    h.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = h; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    ctx.restore();
    path(pts); ctx.lineWidth = 1.1; ctx.strokeStyle = `rgba(255, 255, 255, ${(0.32 * n.glaze + 0.18).toFixed(2)})`; ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // a thread runs between the two tokens' outlines, never across a token's face
  function drawEdge(e, A, B, t) {
    const pa = project(A.p, cam, { w: W, h: H }), pb = project(B.p, cam, { w: W, h: H });
    const L = Math.hypot(pb.x - pa.x, pb.y - pa.y) || 1, ux = (pb.x - pa.x) / L, uy = (pb.y - pa.y) / L;
    const a0 = Math.min(L / 2, TOKEN_R * pa.scale), b0 = Math.max(a0, L - TOKEN_R * pb.scale);
    const end = a0 + (b0 - a0) * t;
    if (end <= a0) return;
    ctx.globalAlpha = e.life * 0.6; ctx.strokeStyle = '#2A241F'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(pa.x + ux * a0, pa.y + uy * a0); ctx.lineTo(pa.x + ux * end, pa.y + uy * end); ctx.stroke();
    if (!reduced && t >= 1 && e.life > 0.5) {   // a health check travelling along the thread
      const k = e.t, scale = pa.scale + (pb.scale - pa.scale) * k;
      ctx.globalAlpha = e.life; ctx.fillStyle = rgb(RED);
      ctx.beginPath(); ctx.arc(pa.x + (pb.x - pa.x) * k, pa.y + (pb.y - pa.y) * k, Math.max(2, scale * 0.045), 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // labels sit just outside their token on whichever side is clear (label-place.js picks it)
  function placeLabels(dt, shown) {
    nodes.forEach(n => { if (!n.size[0]) measure(n); });
    const bounds = { w: W, h: H };
    const boxes = nodes.map((n, i) => ({ at: [shown[i].x, shown[i].y], radius: TOKEN_R * shown[i].scale, size: n.size, prev: n.dir }));
    const targets = layoutLabels({ nodes: boxes, bounds });
    const k = reduced ? 1 : 1 - Math.exp(-dt * 6);
    nodes.forEach((n, i) => {
      n.dir = turnToward(n.dir, targets[i].dir, k);
      const { x, y } = placeLabel({ at: boxes[i].at, dir: n.dir, radius: boxes[i].radius, size: n.size, bounds });
      n.label.style.left = `${x}px`; n.label.style.top = `${y}px`;
      n.label.style.opacity = String(ease((appear - 0.5) * 2));
    });
  }

  function draw(dt) {
    if (!W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const n of nodes) {
      const target = n.up ? (n.draining ? 0.55 + Math.sin(simTime * 9) * 0.12 : 1) : 0;
      n.glaze += (target - n.glaze) * (reduced ? 1 : 1 - Math.exp(-dt * 3));
    }
    turnTokens(dt);
    const shown = nodes.map(n => project(n.p, cam, { w: W, h: H }));
    const show = i => ease(appear * 1.6 - i * 0.15);    // tokens pop in one after another
    nodes.forEach((n, i) => drawShadow(n, show(i)));
    for (const e of edges) {
      const alive = nodes[e.a].up && nodes[e.b].up;
      e.life += ((alive ? 1 : 0) - e.life) * (reduced ? 1 : 1 - Math.exp(-dt * (alive ? 2 : 6)));
    }
    // far to near: each thread by its middle, each token by its centre
    const items = [
      ...edges.map(e => ({ kind: 'edge', e, p: nodes[e.a].p.map((v, k) => (v + nodes[e.b].p[k]) / 2) })),
      ...nodes.map((n, i) => ({ kind: 'node', n, i, p: n.p })),
    ];
    for (const j of depthOrder(items.map(it => it.p), cam)) {
      const it = items[j];
      if (it.kind === 'edge') {
        const t = ease(appear * 1.6 - 0.5);
        if (it.e.life > 0.02 && t > 0) drawEdge(it.e, nodes[it.e.a], nodes[it.e.b], t);
      } else drawToken(it.n, shown[it.i], show(it.i));
    }
    placeLabels(dt, shown);
  }

  // one frame loop, only while the band is on screen; the mesh turns slowly on its own. Paused, it
  // holds still but a cluster the visitor fails still falls.
  let visible = false, running = false, last = 0, acc = 0;
  function frame(now) {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
    last = now;
    if (started && appear < 1) appear = Math.min(1, appear + dt / 1.4);
    if (!reduced) {
      const paused = isPaused();
      acc += dt;
      while (acc > 1 / 120) { stepMesh(nodes, edges, 1 / 120, { time: simTime, wobble: !paused }); acc -= 1 / 120; }
      if (!paused) {
        simTime += dt;
        edges.forEach(e => { e.t = (e.t + dt * e.speed) % 1; });
        if (!drag) cam = makeCamera({ ...cam, yaw: cam.yaw + dt * 0.12 });
      }
    }
    draw(dt);
    if (visible && !document.hidden && !reduced) requestAnimationFrame(frame);
    else { running = false; last = 0; }
  }
  function kick() {
    if (running || !W) return;
    if (reduced) { draw(1); return; }
    running = true;
    requestAnimationFrame(frame);
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { started = true; kick(); }
  }).observe(stage);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });

  sync();
  for (let k = 0; k < 900; k++) stepMesh(nodes, edges, 1 / 120, { wobble: false });
  layout();
  new ResizeObserver(() => requestAnimationFrame(layout)).observe(stage);
  return { layout };
}
