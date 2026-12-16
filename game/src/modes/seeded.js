// Seeded hunts: a code (today's date by default) deterministically
// picks five paintings and every difference inside them, so two
// inspectors with the same code face the exact same tricks.
import { SCENE_COUNT } from '../data/scene-index.js';
import { hashSeed, makeRng, todaySeed } from '../sim/rng.js';

export const SEEDED_SCENES = 5;

export function seededPlan(code) {
  const seed = code ? hashSeed(`second-glance-${code.trim().toLowerCase()}`) : todaySeed();
  const rng = makeRng(seed);
  const order = rng.shuffle([...Array(SCENE_COUNT).keys()]).slice(0, SEEDED_SCENES);
  return {
    code: code || 'today',
    rounds: order.map((sceneIndex, i) => ({
      sceneIndex,
      seed: (seed ^ Math.imul(i + 7, 2246822519)) >>> 0,
    })),
  };
}
