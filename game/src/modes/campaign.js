// Campaign rules: fixed order, per-scene seeds (stable paintings),
// star records and unlocking.
import { SCENE_COUNT } from '../data/scene-index.js';
import { hashSeed } from '../sim/rng.js';

export function campaignSeed(sceneIndex) {
  return hashSeed(`second-glance-campaign-${sceneIndex}`);
}

export function isUnlocked(save, sceneIndex) {
  return sceneIndex < save.unlocked;
}

export function recordCampaign(save, sceneIndex, stars) {
  const prev = save.stars[sceneIndex] || 0;
  if (stars > prev) save.stars[sceneIndex] = stars;
  if (sceneIndex + 1 < SCENE_COUNT) {
    save.unlocked = Math.max(save.unlocked, sceneIndex + 2);
  }
  return stars > prev;
}

export function nextCampaignScene(sceneIndex) {
  return sceneIndex + 1 < SCENE_COUNT ? sceneIndex + 1 : -1;
}
