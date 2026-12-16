// The four ways to inspect. Campaign is the sixteen paintings in
// order; the other three remix them under time, seed or lives.
export const MODES = [
  {
    id: 'campaign', icon: '🖼️', name: 'Campaign',
    desc: 'Sixteen paintings, three stars each. Clear one to unlock the next.',
  },
  {
    id: 'blitz', icon: '⏱️', name: 'Blitz',
    desc: '90 seconds, painting after painting. Finds add time, misses steal it.',
  },
  {
    id: 'seeded', icon: '🌱', name: 'Seeded Hunt',
    desc: 'Today\u2019s seed — or type your own code and challenge a friend.',
  },
  {
    id: 'endless', icon: '♾️', name: 'Endless',
    desc: 'Three lives. Every painting is harder than the last. How far can you get?',
  },
];

export function modeById(id) {
  return MODES.find((m) => m.id === id) || MODES[0];
}
