// Hero: a slowly turning globe with lit continents. Field lines arc from a DNS query to the
// clusters that answer it, as many lines to each cluster as its share of the answers. A plain
// 2D canvas, so it draws in every browser, WebGL or not. The clusters are real buttons over it.
import { CLUSTERS, shares, answer, hintFor, regionForTimeZone } from './strategy.js';
import {
  alloc, decodeLand, unproject, shade, vec, slerp, rotate, isVisible, spinToFace, project, arcPoints, REGION_AT, CALLERS,
  callerRegion, callerFor, TILT, OPENING_SPIN,
} from './globe-geo.js';
import { layoutLabels, placeLabel, turnToward } from './label-place.js';
import * as LAND from './globe-land.js';

const LINES = 12;
const TURN_MS = 72000;          // one full turn of the globe
const CALLER_MS = 7000;         // how long the query stays in one place
const TEX_MAX = 560;            // the globe texture is drawn at most this many px across, then scaled
const MARK = 16;                // px from the middle of a cluster's dot to the edge of its halo
const TAU = Math.PI * 2;
const inOut = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const norm = v => { const m = Math.hypot(...v); return v.map(x => x / m); };

// Light from the upper left, a little in front; the half-vector gives the sea its sheen.
const LIGHT = norm([-0.5, 0.55, 0.68]);
const HALF = norm([LIGHT[0], LIGHT[1], LIGHT[2] + 1]);
// Colours as [r, g, b]: warm sand land over clay, a pale warm sea, lighter towards the poles.
const LAND_LIT = [234, 190, 146], LAND_DIM = [176, 124, 92];
const SEA_LIT = [247, 242, 233], SEA_DIM = [214, 203, 188];
const ICE = [240, 235, 227];

function visitorRegion() {
  try { return regionForTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone); } catch { return 'eu-west-1'; }
}

const mix = (a, b, t) => a + (b - a) * t;
const smooth = (lo, hi, x) => { const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo))); return t * t * (3 - 2 * t); };

// Everything about each texture pixel that does not change as the globe turns: the two mask rows
// it blends and how far between them it sits, its column before turning, and its land and sea
// colours under the fixed light.
function bakeTexture(size) {
  const n = size * size, pix = [], c0 = [], row0 = [], row1 = [], fy = [], landRGB = [], seaRGB = [];
  for (let k = 0; k < n; k++) {
    const x = ((k % size) + 0.5) / size * 2 - 1, y = 1 - (Math.floor(k / size) + 0.5) / size * 2;
    const at = unproject(x, y, TILT);
    if (!at) continue;
    const [lon0, lat] = at, z = Math.sqrt(Math.max(0, 1 - x * x - y * y)), nrm = [x, y, z];
    const lit = shade(nrm, LIGHT, 0.34), ice = smooth(58, 76, Math.abs(lat));
    const sheen = Math.pow(Math.max(0, nrm[0] * HALF[0] + nrm[1] * HALF[1] + nrm[2] * HALF[2]), 48);
    const fr = ((90 - lat) / 180) * LAND.H - 0.5, r = Math.floor(fr), clampRow = v => Math.min(LAND.H - 1, Math.max(0, v));
    pix.push(k);
    c0.push(((lon0 + 180) / 360) * LAND.W - 0.5);   // measured from cell centres, for blending
    row0.push(clampRow(r) * LAND.W); row1.push(clampRow(r + 1) * LAND.W); fy.push(fr - r);
    for (let ch = 0; ch < 3; ch++) {
      const land = mix(mix(LAND_DIM[ch], LAND_LIT[ch], lit), ICE[ch] * (0.78 + 0.22 * lit), ice);
      const sea = mix(SEA_DIM[ch], SEA_LIT[ch], lit) + sheen * 20;
      landRGB.push(land + sheen * 10); seaRGB.push(sea);
    }
  }
  return {
    size, pix: Int32Array.from(pix), c0: Float32Array.from(c0),
    row0: Int32Array.from(row0), row1: Int32Array.from(row1), fy: Float32Array.from(fy),
    landRGB: Uint8ClampedArray.from(landRGB), seaRGB: Uint8ClampedArray.from(seaRGB),
  };
}

export function mountGlobe({ hero, canvas, polesEl, stageEl, fleet, reduced, drainMs, isPaused }) {
  const ctx = canvas.getContext('2d');
  const { state } = fleet;
  const css = getComputedStyle(hero);
  const token = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
  const INK = token('--ink', '#17140F'), RED = token('--red', '#DC0032');
  const PAPER = token('--paper-3', '#FBF9F5'), FONT = token('--data', 'ui-monospace, monospace');
  const land = decodeLand(LAND);
  const sites = CLUSTERS.map(c => vec(...REGION_AT[c.id]));
  const tex = document.createElement('canvas'), texCtx = tex.getContext('2d');
  let baked = null, img = null, texSpin = NaN;

  let W = 0, H = 0, dpr = 1, disc = { cx: 0, cy: 0, R: 1 }, narrow = false;
  let spin = OPENING_SPIN, spinTo = null, hover = false, focused = false, drag = null, visible = true;
  let caller = callerFor(visitorRegion()), cFrom = vec(...CALLERS[caller]), cNow = cFrom, cT = 1, callerClock = 0;
  let pulseTok = null, nextTok = 0;
  const lines = Array.from({ length: LINES }, (_, k) => ({ k, to: -1, from: -1, t: 1 }));
  const front = CLUSTERS.map(() => true), side = CLUSTERS.map(() => null);   // side: where each label is
  let tagSize = CLUSTERS.map(() => [0, 0]);
  const measureTags = () => { tagSize = poles.map(b => { const t = b.querySelector('.tag'); return [t.offsetWidth, t.offsetHeight]; }); };

  // cluster buttons over the globe
  const poles = CLUSTERS.map((c, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pole'; b.dataset.id = c.id;
    b.style.setProperty('--drain', `${drainMs}ms`);
    b.innerHTML = `<svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle class="track" cx="32" cy="32" r="28"/><circle class="ttl" cx="32" cy="32" r="28"/></svg>
      <span class="core" aria-hidden="true"></span><span class="tag"><span class="share" style="view-transition-name:share-${i}"></span><b>${c.id}</b><span class="pods"></span></span>`;
    b.addEventListener('click', () => fleet.toggle(c.id));
    // a cluster on the far side stays in the tab order; focusing it turns the globe to face it
    b.addEventListener('focus', () => { focused = true; if (!front[i]) faceCluster(i); kick(); });
    b.addEventListener('blur', () => { focused = false; kick(); });
    polesEl.append(b);
    return b;
  });

  function faceCluster(i) {
    const target = spin + wrap(spinToFace(REGION_AT[CLUSTERS[i].id][0]) - spin);
    if (reduced) { spin = target; spinTo = null; } else spinTo = target;
  }

  // share of the 12 lines per cluster: the strategy's split, or for GeoIP the clusters this caller gets
  function lineShares() {
    const ups = fleet.ups();
    if (state.mode !== 'geoip') return shares(state.mode, ups);
    const order = answer('geoip', ups, { caller: callerRegion(...CALLERS[caller]) });
    return ups.map((_, i) => (order.includes(i) ? 1 : 0));
  }

  // keep lines that still have a place, move the rest to clusters that need more
  function syncLines() {
    const quota = alloc(lineShares(), LINES);
    lines.forEach(l => { l.keep = l.to >= 0 && quota[l.to] > 0; if (l.keep) quota[l.to] -= 1; });
    lines.forEach(l => {
      if (l.keep) return;
      const j = quota.findIndex(q => q > 0);
      if (j >= 0) quota[j] -= 1;
      if (j !== l.to) { l.from = l.to; l.to = j; l.t = reduced ? 1 : 0; }
    });
  }

  function paint() {
    const s = shares(state.mode, fleet.ups());
    state.clusters.forEach((c, i) => {
      const b = poles[i];
      b.classList.toggle('down', !c.up);
      b.classList.toggle('draining', c.draining);
      b.setAttribute('aria-label', `${c.id}, ${c.draining ? 'draining' : c.up ? 'healthy' : 'failed'}. ${c.up && !c.draining ? 'Fail' : 'Restore'} it.`);
      b.querySelector('.share').textContent = s ? `${s[i]}%` : 'geo';
      b.querySelector('.pods').textContent = c.draining ? 'TTL draining' : c.up ? '3/3 pods ready' : 'out of DNS';
    });
    document.getElementById('hint').textContent = hintFor(state.mode, state.clusters);
    measureTags();
    syncLines();
    kick();
  }

  function moveCaller(next) {
    cFrom = cNow; caller = next; cT = reduced ? 1 : 0;
    if (state.mode === 'geoip') syncLines();
  }

  function pulse(b) {
    b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit');
  }

  // advance every animation by dt ms; true while something is still moving
  function step(dt, now) {
    let busy = !!drag;
    const paused = hover || focused || !!drag || isPaused();
    if (spinTo !== null) {
      spin += (spinTo - spin) * (1 - Math.exp(-dt / 160));
      if (Math.abs(spinTo - spin) < 1e-3) { spin = spinTo; spinTo = null; } else busy = true;
    } else if (!reduced && !paused) spin += (dt * TAU) / TURN_MS;
    if (!reduced && !paused && (callerClock += dt) >= CALLER_MS) { callerClock = 0; moveCaller((caller + 1) % CALLERS.length); }
    if (cT < 1) { cT = Math.min(1, cT + dt / 1400); busy = true; }
    cNow = slerp(cFrom, vec(...CALLERS[caller]), inOut(cT));
    lines.forEach(l => { if (l.t < 1) { l.t = Math.min(1, l.t + dt / 900); busy = true; } });
    if (!reduced && !isPaused() && !pulseTok && now > nextTok) {
      const settled = lines.filter(l => l.to >= 0 && l.t >= 1);
      if (settled.length) pulseTok = { k: settled[Math.floor(Math.random() * settled.length)].k, t: 0 };
    }
    if (pulseTok) {
      const l = lines[pulseTok.k];
      pulseTok.t += dt / 1300;
      if (l.to < 0 || l.t < 1) pulseTok = null;
      else if (pulseTok.t >= 1.35) { pulseTok = null; nextTok = now + 500; }
      else if (pulseTok.t >= 1 && !pulseTok.hit) { pulseTok.hit = true; pulse(poles[l.to]); }
    }
    return busy;
  }

  // the turned globe into the texture: each pixel blends the four mask cells round the place it
  // has turned to, then sharpens the blend so coasts are crisp but not stair-stepped
  function renderTexture() {
    if (!baked || spin === texSpin) return;
    texSpin = spin;
    const { pix, c0, row0, row1, fy, landRGB, seaRGB } = baked, data = img.data, w = land.w, cells = land.cells;
    const turn = ((spin * 180) / Math.PI / 360) * w;
    for (let j = 0; j < pix.length; j++) {
      const c = c0[j] - turn, ci = Math.floor(c), fx = c - ci;
      let a = ci % w;
      if (a < 0) a += w;
      const b = a + 1 === w ? 0 : a + 1, r0 = row0[j], r1 = row1[j], y = fy[j];
      const v = (cells[r0 + a] * (1 - fx) + cells[r0 + b] * fx) * (1 - y) + (cells[r1 + a] * (1 - fx) + cells[r1 + b] * fx) * y;
      const u = Math.min(1, Math.max(0, (v - 0.3) * 2.5)), t = u * u * (3 - 2 * u);
      const p = pix[j] * 4, s = j * 3;
      data[p] = seaRGB[s] + (landRGB[s] - seaRGB[s]) * t;
      data[p + 1] = seaRGB[s + 1] + (landRGB[s + 1] - seaRGB[s + 1]) * t;
      data[p + 2] = seaRGB[s + 2] + (landRGB[s + 2] - seaRGB[s + 2]) * t;
      data[p + 3] = 255;
    }
    texCtx.putImageData(img, 0, 0);
  }

  function strokeArc(P, from, to, end) {
    ctx.beginPath();
    let pen = false;
    for (let i = from; i < to; i++) {
      const q = P[i];
      if (!isVisible(q)) { pen = false; continue; }
      const [x, y] = project(q, disc);
      if (pen) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      pen = true;
    }
    if (end && pen) ctx.lineTo(end[0], end[1]);
    ctx.stroke();
  }

  function drawQuery(x, y, a) {
    ctx.globalAlpha = a * 0.4; ctx.strokeStyle = INK; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x, y, 8.5, 0, TAU); ctx.stroke();
    ctx.globalAlpha = a; ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(x, y, 3.5, 0, TAU); ctx.fill();
    ctx.font = `500 12px ${FONT}`;
    const w = ctx.measureText('query').width;
    ctx.globalAlpha = a * 0.92; ctx.fillStyle = PAPER;
    ctx.beginPath(); ctx.roundRect(x + 12, y - 9, w + 10, 18, 5); ctx.fill();
    ctx.globalAlpha = a * 0.85; ctx.fillStyle = INK; ctx.fillText('query', x + 17, y + 4);
  }

  function drawGlobe() {
    const { cx, cy, R } = disc;
    // a soft shadow on the paper and a faint red-to-amber glow round the rim
    ctx.save();
    ctx.translate(cx, cy + R * 1.02); ctx.scale(1, 0.12);
    let g = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.9);
    g.addColorStop(0, 'rgba(70, 40, 20, .22)'); g.addColorStop(1, 'rgba(70, 40, 20, 0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R * 0.9, 0, TAU); ctx.fill();
    ctx.restore();
    g = ctx.createRadialGradient(cx, cy, R * 0.97, cx, cy, R * 1.16);
    g.addColorStop(0, 'rgba(220, 0, 50, .16)'); g.addColorStop(0.35, 'rgba(240, 154, 42, .08)'); g.addColorStop(1, 'rgba(240, 154, 42, 0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.16, 0, TAU); ctx.fill();

    renderTexture();
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(tex, cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
    ctx.globalAlpha = 0.14; ctx.strokeStyle = INK; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    ctx.globalAlpha = 1;
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    drawGlobe();

    // field lines from the query, fanned per cluster
    const groups = CLUSTERS.map((_, i) => lines.filter(l => l.to === i));
    ctx.lineCap = 'round';
    for (const l of lines) {
      let b, frac = 1, fan = 0;
      if (l.to >= 0) {
        const g = groups[l.to];
        fan = g.indexOf(l) - (g.length - 1) / 2;
        b = sites[l.to];
        if (l.t < 1) { if (l.from >= 0) b = slerp(sites[l.from], b, inOut(l.t)); else frac = inOut(l.t); }
      } else if (l.from >= 0 && l.t < 1) { b = sites[l.from]; frac = 1 - inOut(l.t); } else continue;
      if (frac < 0.02) continue;
      const P = arcPoints(cNow, b, fan, frac).map(p => rotate(p, spin, TILT));
      // resting lines are quiet grey; only the line carrying an answer turns red
      ctx.globalAlpha = 0.26; ctx.strokeStyle = INK; ctx.lineWidth = 1;
      strokeArc(P, 0, P.length);
      if (pulseTok && pulseTok.k === l.k) {
        if (pulseTok.t < 1) {
          // the answer travels from the query to its cluster, turning the line red behind it
          const i = Math.max(1, Math.round(inOut(pulseTok.t) * (P.length - 1)));
          ctx.lineWidth = 1.8; ctx.strokeStyle = RED; ctx.globalAlpha = 0.9;
          strokeArc(P, 0, i + 1);
          const q = P[i];
          if (isVisible(q)) {
            const [x, y] = project(q, disc);
            ctx.globalAlpha = 1; ctx.fillStyle = RED; ctx.beginPath(); ctx.arc(x, y, 3.4, 0, TAU); ctx.fill();
          }
        } else { ctx.lineWidth = 1.8; ctx.strokeStyle = RED; ctx.globalAlpha = 0.9 * (1 - (pulseTok.t - 1) / 0.35); strokeArc(P, 0, P.length); }
      }
    }

    const q = rotate(cNow, spin, TILT);
    if (q[2] > 0) drawQuery(...project(q, disc), Math.min(1, q[2] * 4));
    ctx.globalAlpha = 1;
    placePoles();
  }

  // each mark sits on its region; its label goes to the right, or round to a side that is clear of
  // the other clusters and their labels (label-place.js picks it). Labels stay over the globe's
  // column, off the copy beside it.
  function placePoles() {
    const left = Math.max(0, disc.cx - disc.R * 1.3), top = disc.cy - disc.R * 1.15;
    const bounds = { w: Math.min(W, disc.cx + disc.R * 1.3) - left, h: disc.R * 2.3 }, gap = narrow ? 8 : 14;
    const nodes = [];
    sites.forEach((p, i) => {
      const q = rotate(p, spin, TILT), [x, y] = project(q, disc), b = poles[i];
      front[i] = q[2] > 0.06;
      b.classList.toggle('behind', !front[i]);
      b.style.left = `${x}px`; b.style.top = `${y}px`;
      if (front[i]) nodes.push({ i, at: [x - left, y - top], radius: MARK, size: tagSize[i], prev: side[i] ?? undefined, side: [1, 0] });
      else side[i] = null;
    });
    layoutLabels({ nodes, bounds, gap, linked: false }).forEach(({ dir }, k) => {
      const { i, at, size } = nodes[k];
      side[i] = side[i] && !reduced ? turnToward(side[i], dir, 0.2) : dir;
      const { x, y } = placeLabel({ at, dir: side[i], radius: MARK, size, bounds, gap });
      poles[i].style.setProperty('--dx', `${(x - at[0]).toFixed(1)}px`);
      poles[i].style.setProperty('--dy', `${(y - at[1]).toFixed(1)}px`);
    });
  }

  // the canvas covers the whole hero so arcs and labels can run past the globe's column;
  // the globe itself fills the stage square in that column
  function layout() {
    const r = hero.getBoundingClientRect(), s = stageEl.getBoundingClientRect();
    W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    disc = { cx: s.left - r.left + s.width / 2, cy: s.top - r.top + s.height / 2, R: Math.max(60, (Math.min(s.width, s.height) / 2) * 0.94) };
    narrow = matchMedia('(max-width: 760px)').matches;
    const size = Math.min(TEX_MAX, Math.round(disc.R * 2 * dpr));
    if (!baked || baked.size !== size) {
      baked = bakeTexture(size);
      tex.width = tex.height = size;
      img = texCtx.createImageData(size, size);
      texSpin = NaN;
    }
    measureTags();
    draw();
  }

  // drag to turn; hovering the globe holds it still
  const overGlobe = e => {
    const r = hero.getBoundingClientRect();
    return Math.hypot(e.clientX - r.left - disc.cx, e.clientY - r.top - disc.cy) < disc.R * 1.05;
  };
  canvas.addEventListener('pointerdown', e => {
    if (!overGlobe(e)) return;
    drag = { x: e.clientX, spin }; spinTo = null;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = 'grabbing';
    kick();
  });
  canvas.addEventListener('pointermove', e => {
    if (drag) { spin = drag.spin + (e.clientX - drag.x) / disc.R; return; }
    hover = overGlobe(e);
    canvas.style.cursor = hover ? 'grab' : '';
  });
  const release = () => { drag = null; canvas.style.cursor = hover ? 'grab' : ''; kick(); };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('pointerleave', () => { hover = false; });

  // one frame loop, running only while the hero is on screen and the tab is shown
  let running = false, last = 0;
  function frame(now) {
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    const busy = step(dt, now);
    draw();
    if (visible && !document.hidden && (busy || !reduced)) requestAnimationFrame(frame);
    else { running = false; last = 0; }
  }
  function kick() {
    if (running || !W) return;
    running = true;
    requestAnimationFrame(frame);
  }
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });

  fleet.subscribe(paint);
  layout();
  nextTok = performance.now() + 1400;  // let the lines draw in before the first pulse
  paint();
  new ResizeObserver(() => requestAnimationFrame(layout)).observe(hero);
  if (document.fonts) document.fonts.ready.then(layout);
  return { poles, layout };
}
