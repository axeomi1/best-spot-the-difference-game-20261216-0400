// One hunt's live state. Modes create hunts; the play screen and
// the twin renderer read from here. Time is driven by the render
// loop calling tick() so screenshot states can freeze the clock.
import { buildScene } from '../data/scene-index.js';
import { makeDifferences } from './diffs.js';
import { makeRng } from './rng.js';
import { COMBO_WINDOW_MS } from './scoring.js';

export function createHunt({ sceneIndex, seed, difficulty, mode }) {
  const { def, details } = buildScene(sceneIndex, seed);
  const rng = makeRng(seed ^ 0x9e3779b9);
  const count = rng.int(difficulty.diffs[0], difficulty.diffs[1]);
  const { right, diffs } = makeDifferences(rng, details, count);
  return {
    mode, sceneIndex, seed, difficulty,
    scene: def, left: details, right, diffs,
    foundCount: 0, score: 0, combo: 0, bestCombo: 0,
    clicks: 0, misses: 0, hintsLeft: difficulty.hints, hintsUsed: 0,
    elapsed: 0, lastFindAt: -Infinity, startedAt: performance.now(),
    message: 'Find every difference. Click either picture.',
    messageKind: '', banner: '', bannerUntil: 0,
    hintIdx: -1, hintUntil: 0, missMark: null,
    cleared: false, over: false, frozen: false,
  };
}

export function remaining(hunt) {
  return hunt.diffs.length - hunt.foundCount;
}

// Returns 'found' | 'miss' | 'already'. Panel coords, either side.
export function clickAt(hunt, x, y, side, nowMs) {
  if (hunt.over || hunt.cleared) return 'already';
  hunt.clicks += 1;
  let best = null, bestDist = Infinity;
  for (const d of hunt.diffs) {
    const cx = side === 'left' ? d.lx : d.rx;
    const cy = side === 'left' ? d.ly : d.ry;
    const dist = Math.hypot(x - cx, y - cy);
    if (dist < bestDist) { bestDist = dist; best = d; }
  }
  if (best && bestDist <= best.r) {
    if (best.found) { hunt.clicks -= 1; return 'already'; }
    best.found = true;
    hunt.foundCount += 1;
    hunt.combo = nowMs - hunt.lastFindAt <= COMBO_WINDOW_MS ? hunt.combo + 1 : 1;
    hunt.bestCombo = Math.max(hunt.bestCombo, hunt.combo);
    hunt.lastFindAt = nowMs;
    if (hunt.hintIdx === best.idx) hunt.hintIdx = -1;
    hunt.message = `${best.text} ${remaining(hunt)} to go.`;
    hunt.messageKind = 'good';
    if (remaining(hunt) === 0) hunt.cleared = true;
    return 'found';
  }
  hunt.misses += 1;
  hunt.combo = 0;
  hunt.missMark = { x, y, side, at: nowMs };
  hunt.messageKind = 'bad';
  return 'miss';
}

export function useHint(hunt, nowMs) {
  if (hunt.hintsLeft <= 0 || hunt.cleared || hunt.over) return false;
  const open = hunt.diffs.filter((d) => !d.found);
  if (!open.length) return false;
  // Hint the difference the player is least likely to have scanned:
  // the lowest one still hiding.
  const target = open.reduce((a, b) => (b.ly > a.ly ? b : a));
  hunt.hintIdx = target.idx;
  hunt.hintUntil = nowMs + 5200;
  hunt.hintsLeft -= 1;
  hunt.hintsUsed += 1;
  hunt.message = 'Pip left a golden clue…';
  hunt.messageKind = '';
  return true;
}

export function tick(hunt, nowMs) {
  if (hunt.frozen || hunt.over) return;
  hunt.elapsed = (nowMs - hunt.startedAt) / 1000;
  if (hunt.combo > 0 && nowMs - hunt.lastFindAt > COMBO_WINDOW_MS) hunt.combo = 0;
  if (hunt.hintIdx >= 0 && nowMs > hunt.hintUntil) hunt.hintIdx = -1;
}
