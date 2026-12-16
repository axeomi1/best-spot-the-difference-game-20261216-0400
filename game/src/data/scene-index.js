// The sixteen paintings, in campaign order. Detail counts are
// measured from the builders at a fixed seed so the spec line in
// the README and on the title screen is a real number.
import { makeRng } from '../sim/rng.js';
import { scenesA } from './scenes-01.js';
import { scenesB } from './scenes-02.js';
import { scenesC } from './scenes-03.js';
import { scenesD } from './scenes-04.js';

export const SCENES = [...scenesA, ...scenesB, ...scenesC, ...scenesD];

export function buildScene(index, seed) {
  const def = SCENES[index % SCENES.length];
  const rng = makeRng(seed);
  const details = def.build(rng);
  return { def, details };
}

export function totalDetails() {
  return SCENES.reduce((sum, def, i) => sum + def.build(makeRng(1000 + i)).length, 0);
}

export const SCENE_COUNT = SCENES.length;
