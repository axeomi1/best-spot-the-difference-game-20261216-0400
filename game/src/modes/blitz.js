// Blitz rules: a 90-second clock across as many paintings as the
// inspector can clear. Finds bank time; misses and hints spend it.
import { SCENE_COUNT } from '../data/scene-index.js';
import { makeRng } from '../sim/rng.js';

export const BLITZ_SECONDS = 90;
export const BLITZ_FIND_BONUS = 3;
export const BLITZ_CLEAR_BONUS = 12;
export const BLITZ_MISS_COST = 4;
export const BLITZ_HINT_COST = 6;

export function blitzOrder(seed) {
  const rng = makeRng(seed);
  return rng.shuffle([...Array(SCENE_COUNT).keys()]);
}

export function blitzSeed(runSeed, round) {
  return (runSeed ^ Math.imul(round + 1, 2654435761)) >>> 0;
}
