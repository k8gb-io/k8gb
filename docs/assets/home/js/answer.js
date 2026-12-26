// The DNS answer in the story, two views of one resolver: in full on step 2, where the TTL runs
// down and the name is asked again when it reaches zero, and as a small card beside the mesh on
// step 3. The name is set in Recursive so the type itself moves as it resolves.
import { CLUSTERS, answer, regionForTimeZone } from './strategy.js';

const TTL_S = 30;                 // the TTL the card shows (k8gb's default)
const PERIOD_MS = 6000;           // one TTL, sped up five times
const NAME = 'shop.example.com';
const EASE = 'cubic-bezier(.16, 1, .3, 1)';

// the name, one span per letter; returns a ripple that morphs it to monospace and back
function spell(qname, reduced) {
  const letters = [...NAME].map(ch => {
    const s = document.createElement('span');
    s.textContent = ch; s.setAttribute('aria-hidden', 'true');
    qname.append(s);
    return s;
  });
  qname.setAttribute('aria-label', NAME);
  return () => {
    if (reduced) return;
    const t0 = performance.now();
    const step = now => {
      const t = (now - t0) / 1000;
      let busy = false;
      letters.forEach((el, i) => {
        const p = Math.min(Math.max((t - i * .04) / .7, 0), 1);
        const v = Math.sin(p * Math.PI);
        if (p < 1) busy = true;
        el.style.setProperty('--mono', v.toFixed(3));
        el.style.setProperty('--w', String(Math.round(700 - v * 220)));
      });
      if (busy) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
}

// one row per cluster, kept mounted so order and state changes can move
function rows(list, cls) {
  return CLUSTERS.map(c => {
    const li = document.createElement('li');
    li.className = cls;
    li.innerHTML = `<span class="ip">${c.ip}</span><span class="from">${c.id}</span>`;
    list.append(li);
    return li;
  });
}

export function mountAnswer({ full, compact, fleet, reduced, isStatic, isPaused }) {
  const { state } = fleet;
  const caller = regionForTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone || '');
  const autoplay = !reduced && !isStatic;
  const ripples = [full, compact].map(v => spell(v.querySelector('.qname'), reduced));
  const recsEl = full.querySelector('.recs'), chipsEl = compact.querySelector('.chips');
  const recs = rows(recsEl, 'rec'), chips = rows(chipsEl, 'chip');
  const bar = full.querySelector('.ttl-bar'), secs = full.querySelector('.ttl-s');

  let tick = 0, rand = isStatic ? .2 : Math.random(), order = [];
  const compute = () => { order = answer(state.mode, fleet.ups(), { tick, rand, caller }); };

  function paint(list, els) {
    els.forEach((li, i) => {
      const pos = order.indexOf(i), c = state.clusters[i];
      li.hidden = pos === -1;
      li.style.order = String(pos);
      li.classList.toggle('lead', pos === 0);
      li.classList.toggle('struck', c.draining || !c.up);
    });
    list.classList.toggle('nx', order.length === 0);
  }
  // the full list slides each record to its new place instead of jumping there
  function render() {
    const before = new Map(recs.filter(li => !li.hidden).map(li => [li, li.getBoundingClientRect().top]));
    paint(recsEl, recs); paint(chipsEl, chips);
    if (reduced) return;
    recs.forEach(li => {
      if (li.hidden || !before.has(li)) return;
      const dy = before.get(li) - li.getBoundingClientRect().top;
      if (Math.abs(dy) > 1) li.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 420, easing: EASE });
    });
  }

  let elapsed = isStatic || reduced ? PERIOD_MS * .4 : 0;
  function showTtl() {
    const p = Math.min(elapsed / PERIOD_MS, 1);
    bar.style.setProperty('--p', p.toFixed(3));
    secs.textContent = `${Math.ceil(TTL_S * (1 - p))}s`;
  }
  function ask() { tick += 1; rand = isStatic ? rand : Math.random(); compute(); ripples.forEach(r => r()); render(); }
  // a fresh TTL and a fresh answer, as the full view comes up
  function restart() { if (autoplay) elapsed = 0; showTtl(); ask(); }

  // a new strategy answers at once; health changes show now and settle at the next TTL
  fleet.subscribe((_s, change) => {
    if (change.type === 'mode' || !autoplay) { compute(); ripples.forEach(r => r()); }
    render();
  });

  let visible = false, last = performance.now();
  new IntersectionObserver(entries => { visible = entries.some(e => e.isIntersecting); }).observe(full);
  function loop(now) {
    const dt = now - last; last = now;
    if (visible && !document.hidden && !isPaused()) {
      elapsed += dt;
      if (elapsed >= PERIOD_MS) { elapsed = 0; ask(); }
      showTtl();
    }
    requestAnimationFrame(loop);
  }

  compute(); render(); showTtl();
  if (autoplay) requestAnimationFrame(loop);
  return { ask, restart };
}
