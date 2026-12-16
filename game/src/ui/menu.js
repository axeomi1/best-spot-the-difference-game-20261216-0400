// Menu screen: mode cards, difficulty picker, the sixteen-painting
// campaign grid and the inspector's lifetime footer.
import { SCENES } from '../data/scene-index.js';
import { DIFFICULTIES } from '../data/difficulties.js';
import { ACHIEVEMENTS } from '../data/achievements.js';
import { TIPS } from '../data/tips.js';
import { MODES } from '../modes/modes.js';
import { saveSummary } from '../sim/save.js';

const CARD_TINTS = [
  '#2e6da4', '#b85c38', '#2e7d4f', '#c98a3a', '#5c84b8', '#37a3a0',
  '#7a4a8c', '#5da34a', '#8a6ac9', '#5a6b84', '#c96f2e', '#3a9ad9',
  '#6e5578', '#4a9ab8', '#8c4a3a', '#c94a6e',
];

export function renderMenu(save, handlers) {
  const modeRow = document.getElementById('mode-row');
  modeRow.innerHTML = MODES.map((m) => `
    <button class="mode-card" data-mode="${m.id}">
      <div class="m-ico">${m.icon}</div>
      <div class="m-name">${m.name}</div>
      <div class="m-desc">${m.desc}</div>
      ${m.id !== 'campaign' && save.best[m.id]
        ? `<div class="m-best">Best score ${save.best[m.id].toLocaleString()}</div>` : ''}
      ${m.id === 'campaign'
        ? `<div class="m-best">${saveSummary(save).campaignCleared}/16 cleared · ★ ${saveSummary(save).totalStars}/48</div>` : ''}
    </button>`).join('');
  modeRow.querySelectorAll('[data-mode]').forEach((b) =>
    b.addEventListener('click', () => handlers.onMode(b.dataset.mode)));

  const diffRow = document.getElementById('diff-row');
  diffRow.innerHTML = '<span class="d-lab">DIFFICULTY</span>' + DIFFICULTIES.map((d) => `
    <button class="diff-btn ${save.difficulty === d.id ? 'on' : ''}" data-diff="${d.id}"
      title="${d.blurb}">${d.icon} ${d.name}</button>`).join('') +
    `<span class="d-lab" style="letter-spacing:0">${DIFFICULTIES.find((d) => d.id === save.difficulty)?.blurb || ''}</span>`;
  diffRow.querySelectorAll('[data-diff]').forEach((b) =>
    b.addEventListener('click', () => handlers.onDifficulty(b.dataset.diff)));

  const grid = document.getElementById('level-grid');
  grid.innerHTML = SCENES.map((s, i) => {
    const locked = i >= save.unlocked;
    const stars = save.stars[i] || 0;
    return `
    <button class="level-card ${locked ? 'locked' : ''}" data-level="${i}"
      style="background:linear-gradient(160deg, ${CARD_TINTS[i]}dd, ${CARD_TINTS[i]}77)">
      <div class="lv-no">PAINTING ${i + 1}${locked ? ' · 🔒' : ''}</div>
      <div class="lv-name">${s.name}</div>
      <div class="lv-meta">${locked ? 'Clear the previous painting' : s.sub}</div>
      <div class="lv-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    </button>`;
  }).join('');
  grid.querySelectorAll('[data-level]').forEach((b) =>
    b.addEventListener('click', () => handlers.onLevel(Number(b.dataset.level))));

  const { totalStars, campaignCleared } = saveSummary(save);
  const badges = ACHIEVEMENTS.filter((a) => save.badges.includes(a.id));
  const tip = TIPS[Math.floor(Date.now() / 86400000) % TIPS.length];
  document.getElementById('menu-foot').innerHTML = `
    <span>🖼️ <b>${campaignCleared}/16</b> paintings cleared</span>
    <span>⭐ <b>${totalStars}/48</b> stars</span>
    <span>🏅 <b>${badges.length}/${ACHIEVEMENTS.length}</b> badges${badges.length ? ': ' + badges.map((b) => b.icon).join(' ') : ''}</span>
    <span>📓 ${tip}</span>`;
  document.getElementById('foot-save').textContent =
    save.clears ? `${save.clears} hunts cleared · ${save.totalFound} differences caught` : '';
}
