// Results screen: grade, stars, run statistics, fresh badges and
// the next-step actions for whichever mode just finished.
import { fmtTime, gradeFor } from '../sim/scoring.js';
import { CLEAR_LINES } from '../data/tips.js';

export function renderResults(run, freshBadges, actions) {
  const grade = gradeFor(run);
  const stars = run.stars ?? 0;
  const accuracy = run.clicks ? Math.round(((run.clicks - run.misses) / run.clicks) * 100) : 100;
  const headline = run.cleared
    ? (run.mode === 'campaign' ? `${run.sceneName} — Certified!` : 'Hunt Complete!')
    : (run.mode === 'blitz' ? 'Time! Pencils Down.' : 'Pip Escapes…');
  const sub = run.cleared
    ? CLEAR_LINES[run.scenesCleared % CLEAR_LINES.length]
    : `You found ${run.foundTotal} differences across ${run.scenesCleared} painting${run.scenesCleared === 1 ? '' : 's'}.`;

  const el = document.getElementById('screen-results');
  el.innerHTML = `
  <div class="results-card">
    <div class="r-kicker">${run.modeLabel.toUpperCase()} · ${run.difficultyName.toUpperCase()}</div>
    <h2>${headline}</h2>
    <div class="r-sub">${sub}</div>
    <div class="r-stars">${'★'.repeat(stars)}<span class="off">${'★'.repeat(3 - stars)}</span></div>
    <span class="r-grade">Grade ${grade.letter} — ${grade.word}</span>
    <div class="r-stats">
      <div class="r-stat"><div class="v">${run.totalScore.toLocaleString()}</div><div class="k">SCORE</div></div>
      <div class="r-stat"><div class="v">${fmtTime(run.seconds)}</div><div class="k">TIME</div></div>
      <div class="r-stat"><div class="v">${accuracy}%</div><div class="k">ACCURACY</div></div>
      <div class="r-stat"><div class="v">×${run.bestCombo}</div><div class="k">BEST COMBO</div></div>
      <div class="r-stat"><div class="v">${run.foundTotal}</div><div class="k">DIFFERENCES</div></div>
      <div class="r-stat"><div class="v">${run.scenesCleared}</div><div class="k">PAINTINGS</div></div>
      <div class="r-stat"><div class="v">${run.misses}</div><div class="k">WRONG CLICKS</div></div>
      <div class="r-stat"><div class="v">${run.hintsUsed}</div><div class="k">HINTS USED</div></div>
    </div>
    <div class="r-badges">
      ${freshBadges.map((b) => `<span class="r-badge">${b.icon} ${b.name} — new badge!</span>`).join('')}
    </div>
    <div class="r-actions">
      ${actions.map((a, i) => `<button class="btn ${i === 0 ? 'primary' : ''}" data-action="${a.id}">${a.label}</button>`).join('')}
    </div>
  </div>`;
  el.querySelectorAll('[data-action]').forEach((b) =>
    b.addEventListener('click', () => {
      const action = actions.find((a) => a.id === b.dataset.action);
      if (action) action.run();
    }));
}
