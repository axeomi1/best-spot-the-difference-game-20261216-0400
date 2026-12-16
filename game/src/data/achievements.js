// Inspector badges. Checked after every hunt against the run stats
// and the lifetime save; newly earned ones are announced on the
// results screen and kept in the menu footer.
export const ACHIEVEMENTS = [
  { id: 'first-clear', icon: '🖼️', name: 'First Inspection', desc: 'Clear any painting.', test: (r, s) => s.clears >= 1 },
  { id: 'no-hints', icon: '🧭', name: 'Unaided', desc: 'Clear a painting without a hint.', test: (r) => r.cleared && r.hintsUsed === 0 },
  { id: 'flawless', icon: '💎', name: 'Flawless Eye', desc: 'Clear with no wrong clicks.', test: (r) => r.cleared && r.misses === 0 },
  { id: 'combo-5', icon: '🔥', name: 'Hot Streak', desc: 'Reach a ×5 combo.', test: (r) => r.bestCombo >= 5 },
  { id: 'combo-8', icon: '🌋', name: 'Pip Panics', desc: 'Reach a ×8 combo.', test: (r) => r.bestCombo >= 8 },
  { id: 'speedster', icon: '⚡', name: 'Speedster', desc: 'Clear in under 45 seconds.', test: (r) => r.cleared && r.seconds <= 45 },
  { id: 'eagle-clear', icon: '🦅', name: 'Eagle Certified', desc: 'Clear on Eagle Eye.', test: (r) => r.cleared && r.difficulty === 'eagle' },
  { id: 'half-gallery', icon: '🏛️', name: 'Half the Gallery', desc: 'Clear 8 campaign paintings.', test: (r, s) => s.campaignCleared >= 8 },
  { id: 'full-gallery', icon: '👑', name: 'Master Inspector', desc: 'Clear all 16 campaign paintings.', test: (r, s) => s.campaignCleared >= 16 },
  { id: 'star-hoard', icon: '⭐', name: 'Star Hoard', desc: 'Hold 30 campaign stars.', test: (r, s) => s.totalStars >= 30 },
  { id: 'blitz-5', icon: '⏱️', name: 'Blitz Runner', desc: 'Clear 5 paintings in one Blitz.', test: (r) => r.mode === 'blitz' && r.scenesCleared >= 5 },
  { id: 'endless-6', icon: '♾️', name: 'Still Standing', desc: 'Survive 6 Endless paintings.', test: (r) => r.mode === 'endless' && r.scenesCleared >= 6 },
];

export function checkAchievements(run, save) {
  const fresh = [];
  for (const a of ACHIEVEMENTS) {
    if (!save.badges.includes(a.id) && a.test(run, save)) {
      save.badges.push(a.id);
      fresh.push(a);
    }
  }
  return fresh;
}
