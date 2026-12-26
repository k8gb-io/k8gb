// The story: three steps, one line each, beside the mesh and the DNS answer. The band pins and
// scrolling moves the step markers past the middle of the screen; the step rules live in
// story-steps.js. With reduced motion, or on a screen too short to show the whole answer, there is
// no pin: the three lines show as a list (.flat, also what shows without JavaScript) and nothing
// fails on its own.
import { STORY_FAILS, enterStep, stepAt } from './story-steps.js';

const TOOLBAR = 120;   // a phone's browser bars change the height by less than this as you scroll

export function mountStory({ root, fleet, reduced, onStep }) {
  const lines = [...root.querySelectorAll('.steps li')];
  const markers = [...root.querySelectorAll('.markers i')];
  const stage = root.querySelector('.story-stage'), card = root.querySelector('.answer-full');
  let step = -1, held = false, flat = true, size = [0, 0];
  if (reduced) return;

  // once the visitor brings the story's cluster back themselves, that failure is no longer the story's
  fleet.subscribe((_s, change) => {
    if (change.by === 'visitor' && change.type === 'up' && change.id === STORY_FAILS) held = false;
  });

  function show(next) {
    if (next === step) return;
    step = next;
    root.dataset.step = String(step);
    lines.forEach((li, i) => li.classList.toggle('on', i === step));
    const c = fleet.state.clusters.find(x => x.id === STORY_FAILS);
    const { action, held: nextHeld } = enterStep(step, { held, up: c.up && !c.draining });
    held = nextHeld;
    if (action === 'fail') fleet.fail(STORY_FAILS, 'story');
    if (action === 'restore') fleet.restore(STORY_FAILS, 'story');
    onStep?.(step);
  }

  const update = () => show(flat ? 0 : stepAt(markers.map(m => m.getBoundingClientRect().top), innerHeight));
  // pin only where the full answer, the tallest thing on the stage, fits
  function layout() {
    size = [innerWidth, innerHeight];
    root.classList.remove('flat');
    flat = card.offsetHeight > stage.clientHeight;
    root.classList.toggle('flat', flat);
    update();
  }

  // Checked once per frame while the page scrolls, not only when a marker crosses the middle line:
  // a jump (Page Down, a scrollbar drag, a reload part-way down) can carry a marker past that line
  // between two frames, and the step would stay behind.
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => {
    if (innerWidth !== size[0] || Math.abs(innerHeight - size[1]) >= TOOLBAR) layout(); else onScroll();
  });
  layout();
  document.fonts?.ready.then(layout);
}
