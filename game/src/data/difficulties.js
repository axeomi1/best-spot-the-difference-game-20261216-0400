// Difficulty tiers: how many differences Pip hides, how many hints
// the inspector carries, and how the score is weighted.
export const DIFFICULTIES = [
  {
    id: 'casual', name: 'Casual Eye', icon: '👀',
    diffs: [5, 6], hints: 4, scoreMul: 1, missCost: 25,
    blurb: '5–6 differences, 4 hints. A gentle inspection.',
  },
  {
    id: 'sharp', name: 'Sharp Eye', icon: '🔍',
    diffs: [7, 8], hints: 3, scoreMul: 1.5, missCost: 40,
    blurb: '7–8 differences, 3 hints. The atelier standard.',
  },
  {
    id: 'eagle', name: 'Eagle Eye', icon: '🦅',
    diffs: [9, 10], hints: 2, scoreMul: 2.2, missCost: 60,
    blurb: '9–10 differences, 2 hints. Pip is showing off.',
  },
];

export function difficultyById(id) {
  return DIFFICULTIES.find((d) => d.id === id) || DIFFICULTIES[1];
}
