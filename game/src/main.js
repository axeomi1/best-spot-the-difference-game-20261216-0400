// Second Glance — boot, session orchestration and the render loop.
// Modes supply rounds; this file owns the hunt lifecycle: clicks,
// scoring, banners, mode clocks/lives and the results hand-off.
import { difficultyById } from './data/difficulties.js';
import { checkAchievements } from './data/achievements.js';
import { FOUND_LINES, MISS_LINES } from './data/tips.js';
import { loadSave, storeSave, saveSummary } from './sim/save.js';
import { createHunt, clickAt, useHint, tick, remaining } from './sim/state.js';
import { findPoints, starsFor, timeBonus } from './sim/scoring.js';
import { hashSeed } from './sim/rng.js';
import { MODES, modeById } from './modes/modes.js';
import { campaignSeed, isUnlocked, nextCampaignScene, recordCampaign } from './modes/campaign.js';
import { BLITZ_CLEAR_BONUS, BLITZ_FIND_BONUS, BLITZ_HINT_COST, BLITZ_MISS_COST, BLITZ_SECONDS, blitzOrder, blitzSeed } from './modes/blitz.js';
import { seededPlan } from './modes/seeded.js';
import { ENDLESS_LIVES, endlessDifficulty, endlessOrder, endlessSeed } from './modes/endless.js';
import { renderHunt } from './render/twin.js';
import { Particles } from './fx/particles.js';
import { isMuted, setMuted, sfx } from './fx/audio.js';
import { setSceneHead, showBanner, showHud, showToast, updateHud } from './ui/hud.js';
import { renderMenu } from './ui/menu.js';
import { renderResults } from './ui/results.js';
import { bindKeyboard } from './ui/keyboard.js';
import { SHOT_SCENES, applyShotToHunt, shotParams } from './shots.js';

const $ = (id) => document.getElementById(id);
const canvases = { left: $('panel-left'), right: $('panel-right') };
const save = loadSave();
setMuted(save.muted);
$('btn-sound').textContent = save.muted ? '🔇' : '🔊';

let session = null;   // { mode, round, totalScore, ... }
let hunt = null;
let particles = new Particles();
let screen = 'menu';

function showScreen(name) {
  screen = name;
  for (const s of ['menu', 'play', 'results']) {
    $(`screen-${s}`).classList.toggle('hidden', s !== name);
  }
  showHud(name === 'play');
}

function difficulty() { return difficultyById(save.difficulty); }

function newSession(mode) {
  const runSeed = (Math.random() * 0xffffffff) >>> 0;
  return {
    mode, runSeed, round: 0, totalScore: 0,
    scenesCleared: 0, foundTotal: 0, misses: 0, hintsUsed: 0,
    clicks: 0, bestCombo: 0, seconds: 0,
    timeLeft: BLITZ_SECONDS, lives: ENDLESS_LIVES,
    order: mode === 'blitz' ? blitzOrder(runSeed)
      : mode === 'endless' ? endlessOrder(runSeed) : null,
    plan: mode === 'seeded' ? seededPlan(promptSeed()) : null,
    roundLabel: '',
  };
}

function promptSeed() {
  const code = window.prompt('Seed code (blank = today\u2019s hunt):', '');
  return code && code.trim() ? code.trim() : null;
}

function startMode(mode, sceneIndex = 0) {
  sfx.click();
  session = newSession(mode);
  if (mode === 'campaign') session.round = sceneIndex;
  startRound();
}

function roundSetup() {
  const s = session;
  if (s.mode === 'campaign') {
    s.roundLabel = `Painting ${s.round + 1}/16`;
    return { sceneIndex: s.round, seed: campaignSeed(s.round), difficulty: difficulty() };
  }
  if (s.mode === 'blitz') {
    s.roundLabel = `Blitz · Painting ${s.scenesCleared + 1}`;
    return {
      sceneIndex: s.order[s.round % s.order.length],
      seed: blitzSeed(s.runSeed, s.round), difficulty: difficulty(),
    };
  }
  if (s.mode === 'seeded') {
    const step = s.plan.rounds[s.round];
    s.roundLabel = `Seeded ${s.plan.code} · ${s.round + 1}/${s.plan.rounds.length}`;
    return { sceneIndex: step.sceneIndex, seed: step.seed, difficulty: difficulty() };
  }
  s.roundLabel = `Endless · Round ${s.round + 1}`;
  return {
    sceneIndex: s.order[s.round % s.order.length],
    seed: endlessSeed(s.runSeed, s.round),
    difficulty: endlessDifficulty(difficulty(), s.round),
  };
}

function startRound() {
  const setup = roundSetup();
  hunt = createHunt({ ...setup, mode: session.mode });
  particles = new Particles();
  setSceneHead(hunt, session);
  showScreen('play');
}

function finishRun(cleared) {
  const s = session;
  const run = {
    mode: s.mode, modeLabel: modeById(s.mode).name,
    difficulty: save.difficulty, difficultyName: difficulty().name,
    cleared, scenesCleared: s.scenesCleared, foundTotal: s.foundTotal,
    misses: s.misses, hintsUsed: s.hintsUsed, clicks: s.clicks,
    bestCombo: s.bestCombo, seconds: Math.round(s.seconds),
    totalScore: s.totalScore, sceneName: hunt.scene.name,
    stars: s.mode === 'campaign' && cleared ? starsFor({
      cleared: true, clicks: hunt.clicks, misses: hunt.misses,
      hintsUsed: hunt.hintsUsed, seconds: hunt.elapsed,
    }) : (cleared ? 3 : 0),
  };
  if (s.mode === 'campaign' && cleared) {
    recordCampaign(save, s.round, run.stars);
  }
  if (s.mode !== 'campaign' && s.totalScore > (save.best[s.mode] || 0)) {
    save.best[s.mode] = s.totalScore;
  }
  save.clears += s.scenesCleared;
  save.totalFound += s.foundTotal;
  const summary = saveSummary(save);
  const fresh = checkAchievements(
    { ...run, cleared: run.scenesCleared > 0 },
    { ...save, ...summary },
  );
  // checkAchievements pushed into the summary copy; merge badges back.
  for (const b of fresh) if (!save.badges.includes(b.id)) save.badges.push(b.id);
  storeSave(save);

  const actions = [];
  if (s.mode === 'campaign' && cleared && nextCampaignScene(s.round) >= 0) {
    actions.push({ id: 'next', label: 'Next Painting →', run: () => startMode('campaign', s.round + 1) });
  }
  actions.push({ id: 'again', label: s.mode === 'campaign' ? 'Replay Painting' : 'Play Again',
    run: () => startMode(s.mode, s.mode === 'campaign' ? s.round : 0) });
  actions.push({ id: 'menu', label: '☰ Menu', run: goMenu });
  renderResults(run, fresh, actions);
  showScreen('results');
  if (cleared) { sfx.fanfare(); particles.confetti(612, 548); }
}

function goMenu() {
  session = null; hunt = null;
  renderMenu(save, menuHandlers);
  showScreen('menu');
}

function onHuntCleared() {
  const s = session;
  const bonus = timeBonus(hunt.elapsed, hunt.difficulty);
  hunt.score += bonus;
  s.totalScore += hunt.score;
  s.scenesCleared += 1;
  s.foundTotal += hunt.foundCount;
  s.misses += hunt.misses; s.hintsUsed += hunt.hintsUsed;
  s.clicks += hunt.clicks; s.bestCombo = Math.max(s.bestCombo, hunt.bestCombo);
  s.seconds += hunt.elapsed;
  sfx.clear();
  particles.confetti(612, 548);
  showBanner('CERTIFIED! ✓', 1500);

  setTimeout(() => {
    if (!session) return;
    if (s.mode === 'campaign') return finishRun(true);
    if (s.mode === 'seeded' && s.round + 1 >= s.plan.rounds.length) return finishRun(true);
    if (s.mode === 'blitz') s.timeLeft += BLITZ_CLEAR_BONUS;
    s.round += 1;
    startRound();
  }, 1600);
}

function onClick(side, event) {
  if (!hunt || screen !== 'play' || hunt.cleared) return;
  const rect = canvases[side].getBoundingClientRect();
  const x = (event.clientX - rect.left) * (612 / rect.width);
  const y = (event.clientY - rect.top) * (548 / rect.height);
  const now = performance.now();
  const result = clickAt(hunt, x, y, side, now);
  if (result === 'found') {
    const pts = findPoints(hunt.combo, hunt.difficulty);
    hunt.score += pts;
    sfx.find(hunt.combo);
    particles.burst(x, y, ['#37c978', '#f2c94c', '#ffffff'], 24, 1);
    if (hunt.combo >= 3) showBanner(`COMBO ×${hunt.combo}  +${pts}`, 900);
    else hunt.message = `${FOUND_LINES[Math.floor(Math.random() * FOUND_LINES.length)]} +${pts} · ${remaining(hunt)} to go.`;
    if (session.mode === 'blitz') session.timeLeft += BLITZ_FIND_BONUS;
    if (hunt.cleared) onHuntCleared();
  } else if (result === 'miss') {
    const cost = hunt.difficulty.missCost;
    hunt.score = Math.max(0, hunt.score - cost);
    sfx.miss();
    hunt.message = MISS_LINES[Math.floor(Math.random() * MISS_LINES.length)].replace('{cost}', cost);
    $('panels').classList.remove('shake');
    void $('panels').offsetWidth;
    $('panels').classList.add('shake');
    if (session.mode === 'blitz') session.timeLeft -= BLITZ_MISS_COST;
    if (session.mode === 'endless') {
      session.lives -= 1;
      if (session.lives <= 0) {
        hunt.over = true;
        session.totalScore += hunt.score;
        session.foundTotal += hunt.foundCount;
        session.misses += hunt.misses; session.hintsUsed += hunt.hintsUsed;
        session.clicks += hunt.clicks;
        session.bestCombo = Math.max(session.bestCombo, hunt.bestCombo);
        session.seconds += hunt.elapsed;
        sfx.gameover();
        setTimeout(() => session && finishRun(false), 900);
      } else {
        showToast(`Wrong! ${session.lives} ${session.lives === 1 ? 'life' : 'lives'} left.`);
      }
    }
  }
}

function onHint() {
  if (!hunt || screen !== 'play') return;
  if (useHint(hunt, performance.now())) {
    hunt.score = Math.max(0, hunt.score - 75);
    if (session.mode === 'blitz') session.timeLeft -= BLITZ_HINT_COST;
    sfx.hint();
  } else {
    showToast('No hints left — trust your eyes.');
  }
}

const menuHandlers = {
  onMode(mode) {
    if (mode === 'campaign') {
      const first = Math.min(save.unlocked - 1, 15);
      startMode('campaign', Math.max(0, first));
    } else startMode(mode);
  },
  onLevel(i) {
    if (!isUnlocked(save, i)) { showToast('🔒 Clear the previous painting first.'); return; }
    startMode('campaign', i);
  },
  onDifficulty(id) {
    save.difficulty = id;
    storeSave(save);
    sfx.click();
    renderMenu(save, menuHandlers);
  },
};

canvases.left.addEventListener('click', (e) => onClick('left', e));
canvases.right.addEventListener('click', (e) => onClick('right', e));
$('btn-hint').addEventListener('click', onHint);
$('btn-menu').addEventListener('click', () => { sfx.click(); goMenu(); });
$('btn-sound').addEventListener('click', () => {
  setMuted(!isMuted());
  save.muted = isMuted();
  storeSave(save);
  $('btn-sound').textContent = save.muted ? '🔇' : '🔊';
  if (!save.muted) sfx.click();
});
bindKeyboard({
  onHint,
  onMute: () => $('btn-sound').click(),
  onMenu: () => { if (screen !== 'menu') goMenu(); },
  onModeKey: (i) => { if (screen === 'menu') menuHandlers.onMode(MODES[i].id); },
});

// ---- boot (with deterministic screenshot states) ----
const { shot, seed } = shotParams();
if (shot === 'levels') {
  save.unlocked = 16;
  save.stars = { 0: 3, 1: 3, 2: 2, 3: 3, 4: 2, 5: 3, 6: 2, 7: 3, 8: 2 };
  save.badges = ['first-clear', 'no-hints', 'combo-5', 'half-gallery'];
  save.best = { blitz: 2840, endless: 1975, seeded: 2310 };
  save.clears = 21; save.totalFound = 148;
  renderMenu(save, menuHandlers);
  showScreen('menu');
} else if (shot === 'results') {
  session = newSession('campaign');
  session.round = 8;
  hunt = createHunt({ sceneIndex: 8, seed: campaignSeed(8), difficulty: difficulty(), mode: 'campaign' });
  session.totalScore = 2485; session.scenesCleared = 1; session.foundTotal = 8;
  session.misses = 1; session.hintsUsed = 0; session.clicks = 9;
  session.bestCombo = 6; session.seconds = 96;
  hunt.clicks = 9; hunt.misses = 1; hunt.elapsed = 96;
  finishRun(true);
} else if (shot === 'cover' || shot === 'hint') {
  session = newSession('campaign');
  const sceneIndex = SHOT_SCENES[shot];
  session.round = sceneIndex;
  session.roundLabel = `Painting ${sceneIndex + 1}/16`;
  hunt = createHunt({
    sceneIndex, seed: hashSeed(`second-glance-shot-${shot}-${seed}`),
    difficulty: difficultyById('sharp'), mode: 'campaign',
  });
  applyShotToHunt(hunt, shot, performance.now());
  setSceneHead(hunt, session);
  showScreen('play');
  if (shot === 'hint') showBanner('COMBO ×4  +200', 600000);
} else {
  renderMenu(save, menuHandlers);
  showScreen('menu');
}

// ---- render loop ----
let lastMs = performance.now();
function frame(nowMs) {
  const dt = Math.min(100, nowMs - lastMs);
  lastMs = nowMs;
  if (screen === 'play' && hunt) {
    tick(hunt, nowMs);
    if (session.mode === 'blitz' && !hunt.cleared && !hunt.frozen) {
      session.timeLeft -= dt / 1000;
      if (session.timeLeft <= 10 && session.timeLeft > 0 &&
          Math.floor(session.timeLeft) !== Math.floor(session.timeLeft + dt / 1000)) sfx.tick();
      if (session.timeLeft <= 0) {
        session.timeLeft = 0;
        hunt.over = true;
        session.totalScore += hunt.score;
        session.foundTotal += hunt.foundCount;
        session.misses += hunt.misses; session.hintsUsed += hunt.hintsUsed;
        session.clicks += hunt.clicks;
        session.bestCombo = Math.max(session.bestCombo, hunt.bestCombo);
        session.seconds += hunt.elapsed;
        sfx.gameover();
        finishRun(session.scenesCleared > 0);
      }
    }
    particles.step(dt);
    renderHunt(canvases, hunt, nowMs, particles);
    updateHud(hunt, session);
  } else if (screen === 'results' && hunt) {
    particles.step(dt);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
