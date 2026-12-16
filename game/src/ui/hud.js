// HUD + scene header + message bar updates. Called every frame
// with cheap text writes only when values change.
import { fmtTime } from '../sim/scoring.js';
import { remaining } from '../sim/state.js';

const el = (id) => document.getElementById(id);
const cache = {};
function set(id, value) {
  if (cache[id] !== value) { cache[id] = value; el(id).textContent = value; }
}

export function showHud(on) {
  el('hud').classList.toggle('hidden', !on);
  el('btn-hint').classList.toggle('hidden', !on);
  el('btn-menu').classList.toggle('hidden', !on);
}

export function updateHud(hunt, session) {
  set('hud-left-num', String(remaining(hunt)));
  set('hud-score', String(session.totalScore + hunt.score));
  set('hud-combo', hunt.combo > 1 ? `×${hunt.combo}` : '×1');
  if (session.mode === 'blitz') {
    set('hud-time', fmtTime(Math.max(0, session.timeLeft)));
    set('hud-time-lab', 'BLITZ CLOCK');
  } else if (session.mode === 'endless') {
    set('hud-time', '♥'.repeat(Math.max(0, session.lives)) || '—');
    set('hud-time-lab', 'LIVES');
  } else {
    set('hud-time', fmtTime(hunt.elapsed));
    set('hud-time-lab', 'TIME');
  }
  const found = hunt.foundCount, total = hunt.diffs.length;
  set('hud-stars', '★'.repeat(Math.round((found / total) * 3)).padEnd(3, '☆'));
  set('hint-count', `(${hunt.hintsLeft})`);
  el('btn-hint').disabled = hunt.hintsLeft <= 0;

  const dots = el('progress-dots');
  const sig = `${found}/${total}`;
  if (cache.dots !== sig) {
    cache.dots = sig;
    dots.innerHTML = hunt.diffs.map((d) => `<i class="${d.found ? 'found' : ''}"></i>`).join('');
  }
  const bar = el('message-bar');
  set('message', hunt.message);
  const kind = hunt.messageKind || '';
  if (cache.barKind !== kind) {
    cache.barKind = kind;
    bar.className = kind;
  }
}

export function setSceneHead(hunt, session) {
  el('scene-title').textContent =
    `${session.roundLabel} · ${hunt.scene.name}`;
  el('scene-sub').textContent =
    `${hunt.scene.sub}  ${hunt.diffs.length} differences · ${hunt.difficulty.name}`;
  cache.dots = '';
}

let bannerTimer = 0;
export function showBanner(text, ms = 1400) {
  const b = el('banner');
  b.textContent = text;
  b.classList.remove('hidden');
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => b.classList.add('hidden'), ms);
}

let toastTimer = 0;
export function showToast(text, ms = 2600) {
  const t = el('toast');
  t.textContent = text;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), ms);
}
