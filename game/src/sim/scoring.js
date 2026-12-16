// Scoring: combo chains, hint/miss costs, star thresholds and the
// inspector grade shown on the results screen.
export const COMBO_WINDOW_MS = 8000;

export function findPoints(combo, difficulty) {
  const base = 100 + Math.min(combo - 1, 9) * 25;
  return Math.round(base * difficulty.scoreMul);
}

export function timeBonus(seconds, difficulty) {
  const par = 150;
  return Math.max(0, Math.round((par - seconds) * 2 * difficulty.scoreMul));
}

export function starsFor(run) {
  if (!run.cleared) return 0;
  let stars = 1;
  const accuracy = run.clicks ? (run.clicks - run.misses) / run.clicks : 1;
  if (accuracy >= 0.75 && run.hintsUsed <= 1) stars = 2;
  if (accuracy >= 0.92 && run.hintsUsed === 0 && run.seconds <= 150) stars = 3;
  return stars;
}

export function gradeFor(run) {
  if (!run.cleared) return { letter: '—', word: 'Unfinished' };
  const acc = run.clicks ? (run.clicks - run.misses) / run.clicks : 1;
  const speed = Math.max(0, 1 - run.seconds / 300);
  const score = acc * 0.65 + speed * 0.35 - run.hintsUsed * 0.05;
  if (score >= 0.88) return { letter: 'S', word: 'Master Inspector' };
  if (score >= 0.74) return { letter: 'A', word: 'Sharp Eye' };
  if (score >= 0.58) return { letter: 'B', word: 'Careful Eye' };
  if (score >= 0.4) return { letter: 'C', word: 'Warming Up' };
  return { letter: 'D', word: 'Pip Wins This Round' };
}

export function fmtTime(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
