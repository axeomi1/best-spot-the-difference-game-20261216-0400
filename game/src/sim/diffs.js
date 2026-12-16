// Difference generation: Pip's eight tricks. Chosen details are
// mutated in the right-hand copy; each difference remembers where
// to ring on both panels and how to describe itself when found.
import { detail, PANEL_W, PANEL_H } from './build.js';
import { otherColor } from '../data/palettes.js';
import { BANNERS, BOAT_NAMES, BOOK_TITLES, PLACE_SIGNS, SHOP_SIGNS, otherWord } from '../data/labels.js';

export const CHANGE_KINDS = ['vanish', 'appear', 'recolor', 'move', 'resize', 'rotate', 'flip', 'relabel'];

const WORD_POOLS = [BOAT_NAMES, SHOP_SIGNS, PLACE_SIGNS, BANNERS, BOOK_TITLES, ['ORCHARD', 'HARVEST', 'PARADE', 'REGATTA', 'HOLLOW', 'PIER 9']];
const FLIPPABLE = new Set(['cat', 'dog', 'rabbit', 'fox', 'deer', 'sheep', 'cow', 'chicken', 'duck', 'fish', 'boat', 'sailboat', 'person', 'kite', 'plane', 'bird', 'owl', 'cart']);
const ROTATABLE = new Set(['star', 'flower', 'kite', 'balloon', 'umbrella', 'book', 'gift', 'clock', 'pumpkin', 'mushroom', 'lantern', 'sign']);
const APPEAR_BANDS = {
  bird: [60, 210], star: [40, 200], kite: [90, 260], lantern: [180, 420],
  flower: [430, 525], mushroom: [440, 525], gift: [450, 525],
  cat: [420, 515], duck: [360, 500],
};

function describe(kind, d) {
  const name = d.k.replace(/([a-z])([A-Z])/g, '$1 $2');
  switch (kind) {
    case 'vanish': return `The ${name} vanished!`;
    case 'appear': return `A ${name} appeared from nowhere!`;
    case 'recolor': return `The ${name} changed colour!`;
    case 'move': return `The ${name} wandered off!`;
    case 'resize': return `The ${name} changed size!`;
    case 'rotate': return `The ${name} tilted!`;
    case 'flip': return `The ${name} turned around!`;
    case 'relabel': return `The ${name} changed its words!`;
    default: return 'Found one!';
  }
}

function clone(d) { return { ...d }; }

// Build the mutated copy. Returns { right, diffs } where each diff
// has lx/ly (ring centre on the original), rx/ry (on the copy),
// radius, kind, label text and found flag.
export function makeDifferences(rng, details, count) {
  const right = details.map(clone);
  const byId = new Map(right.map((d) => [d.id, d]));

  // Candidates: big enough to see, not backdrop giants, spread out.
  const pool = rng.shuffle(details.filter((d) => d.s >= 13 && d.s <= 66 && d.z >= 1));
  const chosen = [];
  for (const d of pool) {
    if (chosen.length >= count) break;
    if (chosen.some((c) => Math.hypot(c.x - d.x, c.y - d.y) < 105)) continue;
    chosen.push(d);
  }
  for (const d of pool) { // top up if spacing was too strict
    if (chosen.length >= count) break;
    if (!chosen.includes(d)) chosen.push(d);
  }

  const diffs = [];
  const kinds = rng.shuffle(CHANGE_KINDS);
  chosen.forEach((orig, i) => {
    let kind = kinds[i % kinds.length];
    const target = byId.get(orig.id);
    if (kind === 'relabel' && !orig.label) kind = 'recolor';
    if (kind === 'flip' && !FLIPPABLE.has(orig.k)) kind = 'recolor';
    if (kind === 'rotate' && !ROTATABLE.has(orig.k)) kind = 'move';
    if (kind === 'appear') kind = 'vanish'; // appear handled below

    const diff = {
      idx: diffs.length, kind, detailId: orig.id,
      lx: orig.x, ly: orig.y, rx: orig.x, ry: orig.y,
      r: Math.max(30, orig.s * 1.05), found: false,
      text: describe(kind, orig),
    };
    if (kind === 'vanish') {
      target.gone = true;
    } else if (kind === 'recolor') {
      target.c = otherColor(rng, orig.c);
      if (orig.c2 && rng.chance(0.5)) target.c2 = otherColor(rng, orig.c2);
    } else if (kind === 'move') {
      const dx = rng.range(46, 78) * (rng.chance(0.5) ? -1 : 1);
      const dy = rng.range(-26, 26);
      target.x = Math.max(36, Math.min(PANEL_W - 36, orig.x + dx));
      target.y = Math.max(40, Math.min(PANEL_H - 30, orig.y + dy));
      diff.rx = target.x; diff.ry = target.y;
      diff.r = Math.max(34, orig.s * 1.1);
    } else if (kind === 'resize') {
      target.s = orig.s * (rng.chance(0.5) ? 1.45 : 0.62);
      diff.r = Math.max(34, Math.max(orig.s, target.s) * 1.05);
    } else if (kind === 'rotate') {
      target.rot = (orig.rot || 0) + rng.range(0.5, 0.9) * (rng.chance(0.5) ? -1 : 1);
    } else if (kind === 'flip') {
      target.flip = !orig.flip;
    } else if (kind === 'relabel') {
      const poolFor = WORD_POOLS.find((p) => p.includes(orig.label)) || WORD_POOLS[0];
      target.label = otherWord(rng, poolFor, orig.label);
    }
    diffs.push(diff);
  });

  // One "appear" difference: a brand-new detail only in the copy,
  // placed away from the others. Replaces the last vanish if the
  // rotation asked for it, otherwise swaps in when count allows.
  if (count >= 5) {
    const kind = rng.pick(Object.keys(APPEAR_BANDS));
    const [y0, y1] = APPEAR_BANDS[kind];
    let x = 0, y = 0, tries = 0;
    do {
      x = rng.range(60, PANEL_W - 60);
      y = rng.range(y0, y1);
      tries++;
    } while (tries < 40 && diffs.some((d) => Math.hypot(d.lx - x, d.ly - y) < 110));
    const added = detail(kind, x, y, rng.range(20, 30), { c: otherColor(rng, '#000000'), z: 4 });
    right.push(added);
    const diff = {
      idx: diffs.length, kind: 'appear', detailId: added.id,
      lx: x, ly: y, rx: x, ry: y, r: 36, found: false,
      text: describe('appear', added),
    };
    diffs[diffs.length - 1] = diff;
    // undo the mutation the replaced diff had applied
    const replaced = chosen[chosen.length - 1];
    const t = byId.get(replaced.id);
    Object.assign(t, clone(replaced));
  }

  diffs.forEach((d, i) => { d.idx = i; });
  return { right: right.filter((d) => !d.gone), diffs };
}
