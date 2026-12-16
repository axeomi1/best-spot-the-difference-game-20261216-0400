// Deterministic screenshot states (?shot=cover|hint|levels|results).
// Fixed seeds, pre-found differences and a frozen clock make every
// render reproducible — the four dossier screenshots are real
// frames of the game in these states.
export function shotParams() {
  const q = new URLSearchParams(location.search);
  return { shot: q.get('shot') || '', seed: Number(q.get('seed') || '7') };
}

export function applyShotToHunt(hunt, shot, nowMs) {
  const find = (n) => {
    const d = hunt.diffs[n];
    if (d && !d.found) { d.found = true; hunt.foundCount += 1; }
  };
  hunt.frozen = true;
  if (shot === 'cover') {
    [0, 1, 2].forEach(find);
    hunt.combo = 3; hunt.bestCombo = 3; hunt.score = 475;
    hunt.elapsed = 83; hunt.clicks = 4; hunt.lastFindAt = nowMs;
    hunt.message = `${hunt.diffs[2].text} ${hunt.diffs.length - hunt.foundCount} to go.`;
    hunt.messageKind = 'good';
  } else if (shot === 'hint') {
    [0, 1, 2, 3].forEach(find);
    hunt.combo = 4; hunt.bestCombo = 4; hunt.score = 720;
    hunt.elapsed = 64; hunt.clicks = 5; hunt.misses = 1; hunt.lastFindAt = nowMs;
    let open = hunt.diffs.findIndex((d) => !d.found && d.ly > 260);
    if (open < 0) open = hunt.diffs.findIndex((d) => !d.found);
    hunt.hintIdx = open; hunt.hintUntil = nowMs + 600000;
    hunt.hintsLeft = Math.max(0, hunt.hintsLeft - 1);
    hunt.hintsUsed = 1;
    hunt.message = 'Pip left a golden clue…';
  }
  return hunt;
}

export const SHOT_SCENES = { cover: 0, hint: 8 };
