// Shared palettes. Every scene picks a sky/ground pair plus accent
// sets; details carry their own colours so a recolor difference is
// always a swap to a visibly different hue from the same family.
export const SKIES = {
  dawn: ['#ffd9a0', '#ff9e7d'], morning: ['#a8dcff', '#e8f7ff'],
  noon: ['#6fc3ff', '#cdeffd'], dusk: ['#7a5fa8', '#f2a65a'],
  night: ['#141a3d', '#2c3a6e'], storm: ['#5a6b84', '#93a5ba'],
  desert: ['#ffe3ae', '#ffd08a'], snow: ['#cfe6f7', '#f4faff'],
  lagoon: ['#8fe3d4', '#e6fff6'], ember: ['#3d2b4f', '#b85c38'],
};
export const ACCENTS = [
  '#e0453a', '#f2994a', '#f2c94c', '#37c978', '#2d9cdb', '#9b51e0',
  '#eb5fa2', '#56ccf2', '#f26d6d', '#6fcf97', '#bb6bd9', '#f2f2f2',
];
export const GREENS = ['#2e7d4f', '#3fa35f', '#57b96e', '#7cc47f', '#1f5c3a'];
export const WOODS = ['#8a5a33', '#a9713f', '#6e4525', '#c08a4e'];
export const ROOFS = ['#b03a2e', '#7a4a8c', '#2e6da4', '#c97b2d', '#4a7a5c'];
export const WALLS = ['#f6ecd7', '#f2d5a7', '#e8b4b8', '#b8d8e8', '#d9e8b8', '#f7e3c3'];
export const FURS = ['#e8a04c', '#8a8f98', '#f2f2f2', '#5c4a3a', '#d97b4f', '#3a3f4a'];

// A colour far enough from `c` that a recolor is fair to spot.
export function otherColor(rng, c) {
  const pool = ACCENTS.filter((x) => x !== c);
  return rng.pick(pool);
}
