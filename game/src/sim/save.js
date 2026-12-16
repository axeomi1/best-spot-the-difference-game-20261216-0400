// Lifetime save in localStorage: campaign stars/unlocks, best
// scores per mode, badges and the sound preference. Guarded so a
// blocked storage (file://, private mode) never breaks the game.
const KEY = 'second-glance-save-v1';

export function defaultSave() {
  return {
    stars: {}, unlocked: 1, badges: [], muted: false,
    difficulty: 'sharp',
    best: { blitz: 0, endless: 0, seeded: 0 },
    clears: 0, totalFound: 0,
  };
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultSave();
    return { ...defaultSave(), ...JSON.parse(raw) };
  } catch {
    return defaultSave();
  }
}

export function storeSave(save) {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* ignore */ }
}

export function saveSummary(save) {
  const totalStars = Object.values(save.stars).reduce((a, b) => a + b, 0);
  const campaignCleared = Object.keys(save.stars).length;
  return { totalStars, campaignCleared };
}
