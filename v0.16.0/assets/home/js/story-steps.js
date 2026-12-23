// The pinned story under the hero: three steps (their lines are in home-hero.html) and what each
// step does to the shared fleet. Pure, so the rules for failing and restoring are testable in Node.

export const STEP_COUNT = 3;

export const FAIL_AT = 2;               // "Lose one.", the last step; scrolling back up gives it back
export const STORY_FAILS = 'us-east-1';

// Entering step `step`. `held` says the story failed STORY_FAILS and still owns that failure;
// `up` says whether STORY_FAILS is up right now. Returns the fleet action ('fail', 'restore'
// or null) and the new `held`. The story only ever gives back a failure it made itself: if the
// visitor failed or restored that cluster on their own, it is theirs and the story leaves it.
export function enterStep(step, { held, up }) {
  if (step === FAIL_AT) return up && !held ? { action: 'fail', held: true } : { action: null, held: held && !up };
  if (held) return { action: up ? null : 'restore', held: false };
  return { action: null, held: false };
}

// Which step shows, from the viewport tops of the step markers (px) and the viewport height:
// the last marker whose top has passed the middle of the screen, or the first step before any has.
export function stepAt(tops, vh) {
  let step = 0;
  tops.forEach((top, i) => { if (top <= vh / 2) step = i; });
  return step;
}
