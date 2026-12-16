// Endless rules: three lives, a fresh painting every round, and
// difficulty that climbs — more differences, fewer hints, and a
// shrinking par time as the rounds stack up.
import { SCENE_COUNT } from '../data/scene-index.js';
import { makeRng } from '../sim/rng.js';

export const ENDLESS_LIVES = 3;

export function endlessOrder(seed) {
  const rng = makeRng(seed);
  const order = [];
  let bag = [];
  for (let i = 0; i < 64; i++) {
    if (!bag.length) bag = rng.shuffle([...Array(SCENE_COUNT).keys()]);
    order.push(bag.pop());
  }
  return order;
}

// Difficulty for a round, derived from the player's chosen tier.
export function endlessDifficulty(base, round) {
  const extra = Math.min(3, Math.floor(round / 2));
  return {
    ...base,
    diffs: [
      Math.min(10, base.diffs[0] + extra),
      Math.min(10, base.diffs[1] + extra),
    ],
    hints: Math.max(1, base.hints - Math.floor(round / 3)),
  };
}

export function endlessSeed(runSeed, round) {
  return (runSeed ^ Math.imul(round + 31, 3266489917)) >>> 0;
}
