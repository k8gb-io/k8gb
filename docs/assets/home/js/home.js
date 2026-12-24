// k8gb docs homepage: the hero globe, the pinned story (mesh and DNS answer) and the bands under
// them, all views of one fleet. Loaded only on the homepage, from overrides/partials/home-hero.html.
// Everything draws on plain 2D canvases, so it works with or without WebGL.
import { createFleet, optionsFromUrl, DRAIN_MS } from './state.js';
import { mountAnswer } from './answer.js';
import { mountStory } from './story.js';

const home = document.querySelector('.k8-home');
const $ = sel => home.querySelector(sel);
const EASE = [.16, 1, .3, 1];
const MODE_LABEL = { roundRobin: 'RoundRobin', weighted: 'Weighted', failover: 'Failover', geoip: 'GeoIP' };

const opts = optionsFromUrl(location.search);
const PREFERS_REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const REDUCED = opts.isStatic || PREFERS_REDUCED;   // ?static draws settled frames, for screenshots
const fleet = createFleet({ mode: opts.mode, down: opts.down, drainMs: REDUCED ? 0 : DRAIN_MS });
const { state } = fleet;
const Motion = window.Motion;
home.classList.add('live');   // without this class the CSS hides what only works with JavaScript

// the story pins under the site header, so keep its height in a variable the CSS can use
function trackHeader() {
  const bars = [...document.querySelectorAll('.md-header, .md-tabs')].filter(el => getComputedStyle(el).position === 'sticky');
  const bottom = Math.max(0, ...bars.map(el => el.getBoundingClientRect().bottom));
  home.style.setProperty('--hdr', `${Math.round(bottom)}px`);
}
trackHeader();
addEventListener('resize', trackHeader, { passive: true });

// strategy control: labels and the answer change together
const segButtons = [...home.querySelectorAll('.seg button')];
function chooseMode(mode) {
  if (mode === state.mode) return;
  if (!REDUCED && document.startViewTransition) document.startViewTransition(() => fleet.setMode(mode));
  else fleet.setMode(mode);
}
segButtons.forEach(b => b.addEventListener('click', () => chooseMode(b.dataset.mode)));

function renderStatus(_s, change = {}) {
  const live = state.clusters.filter(c => c.up).length, total = state.clusters.length;
  segButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === state.mode)));
  const say = {
    down: `${change.id} failed. ${live} of ${total} clusters healthy.`,
    up: `${change.id} is back.`,
    mode: `Strategy: ${MODE_LABEL[state.mode]}.`,
  }[change.type];
  // only what the visitor did: the story fails a cluster just because the page scrolled
  if (say && change.by !== 'story') $('#k8-announce').textContent = say;
}
fleet.subscribe(renderStatus);
renderStatus();

// one button holds everything that moves by itself: the globe, the logos, the mesh and the TTL
let paused = false;
const isPaused = () => paused;
const pauseBtn = $('.pause');
pauseBtn.hidden = REDUCED;   // nothing moves by itself then
pauseBtn.addEventListener('click', () => {
  paused = !paused;
  home.classList.toggle('paused', paused);
  const label = paused ? 'Play animations' : 'Pause animations';
  pauseBtn.setAttribute('aria-label', label);
  pauseBtn.title = label;
});

// the story: the full answer starts a fresh TTL as step 2 comes up; the mesh loads once the band is near
const answerCard = mountAnswer({ full: $('#answer-full'), compact: $('#answer'), fleet, reduced: REDUCED, isStatic: opts.isStatic, isPaused });
mountStory({ root: $('#story'), fleet, reduced: PREFERS_REDUCED, onStep: step => { if (step === 1) answerCard.restart(); } });

let meshStarted = false;
new IntersectionObserver(async ([e]) => {
  if (!e.isIntersecting || meshStarted) return;
  meshStarted = true;
  try {
    const { mountMesh } = await import('./mesh2d.js');
    mountMesh({ stage: $('#mesh-stage'), canvas: $('#mesh-canvas'), labelsEl: $('#mesh-labels'), fleet, reduced: REDUCED, isPaused });
  } catch (err) {
    console.warn('k8gb: mesh unavailable', err);
  }
}, { rootMargin: '100% 0px' }).observe($('#story'));

// hero globe
try {
  const { mountGlobe } = await import('./globe.js');
  mountGlobe({
    hero: $('.hero'), canvas: $('#field'), polesEl: $('#poles'), stageEl: $('#stage'),
    fleet, reduced: REDUCED, drainMs: REDUCED ? 0 : DRAIN_MS, isPaused,
  });
} catch (err) {
  console.warn('k8gb: hero globe unavailable', err);
}

// adopters: the logos drift past. The set repeats until one half of the track is as wide as the
// column; an identical second half makes moving it by half a seamless loop. The copies are hidden
// from screen readers, which read the first set once.
function mountMarquee() {
  const band = $('.adopters'), strip = band.querySelector('.marquee'), track = band.querySelector('.track'), first = track.querySelector('.logos');
  let builtFor = 0;
  const build = () => {
    if (strip.clientWidth === builtFor) return;
    builtFor = strip.clientWidth;
    track.querySelectorAll('.logos[aria-hidden]').forEach(ul => ul.remove());
    band.classList.add('moving');
    const setW = first.getBoundingClientRect().width;
    if (!setW) return;
    const perHalf = Math.ceil(strip.clientWidth / setW);
    for (let i = 1; i < perHalf * 2; i++) {
      const copy = first.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('img').forEach(img => { img.alt = ''; });
      track.append(copy);
    }
    track.style.setProperty('--dur', `${((perHalf * setW) / 40).toFixed(1)}s`);   // about 40 px a second
  };
  (document.fonts?.ready ?? Promise.resolve()).then(build);
  let wait;
  addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(build, 200); }, { passive: true });
}
if (!REDUCED) mountMarquee();

// copy command
const copyBtn = $('.cmd button');
copyBtn.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(copyBtn.dataset.copy); } catch { return; }   // blocked: the command stays selectable
  const label = copyBtn.querySelector('span');
  label.textContent = 'Copied';
  setTimeout(() => { label.textContent = 'Copy'; }, 1600);
});

// one authored entrance for the hero; headings further down rise when they scroll in
if (!REDUCED && Motion) {
  const { animate, stagger, inView } = Motion;
  const all = sel => home.querySelectorAll(sel);
  animate(all('h1 .ln > span'), { transform: ['translateY(105%)', 'translateY(0)'] }, { duration: .9, delay: stagger(.09, { startDelay: .15 }), ease: EASE });
  animate(all('.lede, .run, .control'), { opacity: [0, 1], transform: ['translateY(14px)', 'translateY(0)'] }, { duration: .8, delay: stagger(.1, { startDelay: .45 }), ease: EASE });
  animate(all('.pole'), { opacity: [0, 1], transform: ['translate(-50%,-50%) scale(.9)', 'translate(-50%,-50%) scale(1)'] }, { duration: .7, delay: stagger(.08, { startDelay: .6 }), ease: EASE });
  const below = el => el.getBoundingClientRect().top > innerHeight;
  all('.lines').forEach(h => {
    const spans = h.querySelectorAll('.ln > span');
    if (!below(h)) return;
    spans.forEach(s => { s.style.transform = 'translateY(105%)'; });
    inView(h, () => { animate(spans, { transform: 'translateY(0)' }, { duration: .8, delay: stagger(.08), ease: EASE }); }, { amount: .6 });
  });
}
