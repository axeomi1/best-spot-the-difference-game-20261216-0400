// Scenes 1–4: harbor, market, pinewood camp, desert caravan.
// Each builder returns a dense detail list in panel space; the same
// seed always paints the same picture.
import { detail, row, scatter } from '../sim/build.js';
import { ACCENTS, FURS, GREENS, ROOFS, WALLS } from './palettes.js';
import { BOAT_NAMES, PLACE_SIGNS, SHOP_SIGNS } from './labels.js';

export const scenesA = [
  {
    id: 'harbor-dawn', name: 'Harbor Dawn', sub: 'Boats, gulls and one renamed hull.',
    sky: ['#ffd9a0', '#ffe9c9'], far: '#c98a6b', ground: ['#3d8fa8', '#256b84'],
    groundY: 330, ridge: [26, 44, 30, 52, 36, 48, 28, 40, 24],
    build(rng) {
      const L = [];
      L.push(detail('sun', 96, 84, 44, { c: '#f7b733', z: 0 }));
      scatter(rng, L, 'cloud', 5, { x0: 60, x1: 560, y0: 40, y1: 150 }, { s0: 22, s1: 36, c: '#fff4e0', z: 0 });
      scatter(rng, L, 'bird', 9, { x0: 60, x1: 570, y0: 60, y1: 210 }, { s0: 10, s1: 16, c: '#4a3a52', z: 1 });
      L.push(detail('lighthouse', 528, 268, 62, { c: '#e0453a', z: 1 }));
      L.push(detail('hill', 70, 322, 60, { c: '#7a9a6b', z: 1 }));
      L.push(detail('house', 120, 300, 34, { c: rng.pick(WALLS), c2: rng.pick(ROOFS), z: 1 }));
      L.push(detail('house', 196, 308, 28, { c: rng.pick(WALLS), c2: rng.pick(ROOFS), z: 1 }));
      L.push(detail('sign', 300, 318, 26, { c: '#2e6da4', label: rng.pick(PLACE_SIGNS), z: 2 }));
      scatter(rng, L, 'wave', 16, { x0: 30, x1: 590, y0: 360, y1: 525 }, { s0: 16, s1: 30, c: '#bfe8f2', z: 1 });
      L.push(detail('sailboat', 150, 420, 46, { c: '#b03a2e', c2: '#f2c94c', label: rng.pick(BOAT_NAMES), z: 3 }));
      L.push(detail('boat', 360, 452, 44, { c: '#2e6da4', label: rng.pick(BOAT_NAMES), z: 3 }));
      L.push(detail('boat', 492, 398, 32, { c: '#37a35f', label: rng.pick(BOAT_NAMES), z: 2 }));
      L.push(detail('sailboat', 262, 372, 28, { c: '#7a4a8c', c2: '#f6ecd7', z: 2 }));
      scatter(rng, L, 'buoy', 5, { x0: 60, x1: 570, y0: 385, y1: 510 }, { s0: 13, s1: 19, colors: ACCENTS, z: 3 });
      scatter(rng, L, 'fish', 6, { x0: 50, x1: 580, y0: 470, y1: 532 }, { s0: 13, s1: 20, colors: ACCENTS, colors2: ACCENTS, z: 2 });
      L.push(detail('duck', 448, 492, 24, { c: '#f2f2f2', c2: '#37a35f', z: 3 }));
      L.push(detail('cat', 66, 352, 22, { c: '#e8a04c', c2: '#8a5a33', z: 3 }));
      row(L, 'barrel', 404, 452, 340, 3, 17, { c: '#a9713f', z: 2 });
      L.push(detail('crate', 232, 342, 20, { c: '#c08a4e', c2: '#e0453a', z: 2 }));
      return L;
    },
  },
  {
    id: 'market-morning', name: 'Market Morning', sub: 'Every stall sign is a suspect.',
    sky: ['#a8dcff', '#e8f7ff'], far: '#9db8cc', ground: ['#d9b878', '#b8935a'],
    groundY: 400, ridge: [18, 30, 22, 36, 26, 32, 20, 28, 16], plaza: '#e8d0a0',
    build(rng) {
      const L = [];
      L.push(detail('sun', 540, 72, 38, { c: '#f7b733', z: 0 }));
      scatter(rng, L, 'cloud', 4, { x0: 60, x1: 500, y0: 36, y1: 120 }, { s0: 20, s1: 32, c: '#ffffff', z: 0 });
      scatter(rng, L, 'bird', 6, { x0: 80, x1: 540, y0: 60, y1: 170 }, { s0: 9, s1: 14, c: '#3a4266', z: 1 });
      const shops = rng.shuffle(SHOP_SIGNS);
      [88, 216, 344, 472].forEach((x, i) => {
        L.push(detail('house', x, 300, 52, { c: WALLS[i % WALLS.length], c2: ROOFS[i % ROOFS.length], label: shops[i], z: 1 }));
      });
      row(L, 'flag', 60, 552, 196, 9, 17, { c: '#e0453a', z: 2 });
      scatter(rng, L, 'lantern', 6, { x0: 70, x1: 550, y0: 218, y1: 246 }, { s0: 13, s1: 17, colors: ACCENTS, z: 2 });
      L.push(detail('cart', 140, 448, 42, { c: '#a9713f', z: 3 }));
      L.push(detail('cart', 452, 458, 38, { c: '#7a9a5c', z: 3 }));
      scatter(rng, L, 'crate', 7, { x0: 60, x1: 570, y0: 428, y1: 505 }, { s0: 17, s1: 25, c: '#c08a4e', colors2: ACCENTS, z: 3 });
      scatter(rng, L, 'barrel', 5, { x0: 70, x1: 560, y0: 440, y1: 512 }, { s0: 16, s1: 23, c: '#a9713f', z: 3 });
      scatter(rng, L, 'person', 7, { x0: 70, x1: 560, y0: 430, y1: 500 }, { s0: 24, s1: 32, colors: ACCENTS, colors2: FURS, z: 4 });
      L.push(detail('dog', 300, 492, 26, { c: '#d97b4f', c2: '#5c4a3a', z: 4 }));
      L.push(detail('cat', 520, 400, 20, { c: '#3a3f4a', z: 3 }));
      scatter(rng, L, 'flower', 8, { x0: 40, x1: 590, y0: 500, y1: 538 }, { s0: 11, s1: 16, colors: ACCENTS, z: 3 });
      L.push(detail('sign', 306, 410, 24, { c: '#b03a2e', label: rng.pick(PLACE_SIGNS), z: 3 }));
      return L;
    },
  },
  {
    id: 'pinewood-camp', name: 'Pinewood Camp', sub: 'Tents, owls and a deer that moved.',
    sky: ['#7a5fa8', '#f2a65a'], far: '#4a4a72', ground: ['#3d6b4a', '#274a33'],
    groundY: 368, ridge: [60, 88, 64, 96, 72, 90, 58, 80, 52],
    build(rng) {
      const L = [];
      L.push(detail('sun', 306, 150, 52, { c: '#f2994a', z: 0 }));
      scatter(rng, L, 'cloud', 4, { x0: 70, x1: 550, y0: 40, y1: 120 }, { s0: 20, s1: 30, c: '#e8c9e8', z: 0 });
      scatter(rng, L, 'bird', 7, { x0: 70, x1: 560, y0: 70, y1: 190 }, { s0: 10, s1: 15, c: '#2c2440', z: 1 });
      row(L, 'pine', 36, 576, 330, 9, 40, { c: '#24513a', z: 1 });
      scatter(rng, L, 'pine', 8, { x0: 40, x1: 580, y0: 340, y1: 430 }, { s0: 34, s1: 52, colors: GREENS, z: 2 });
      L.push(detail('tent', 150, 452, 48, { c: '#e07b39', c2: '#e0453a', z: 3 }));
      L.push(detail('tent', 420, 466, 42, { c: '#2d9cdb', c2: '#f2c94c', z: 3 }));
      L.push(detail('tent', 292, 428, 34, { c: '#37a35f', c2: '#f6ecd7', z: 3 }));
      scatter(rng, L, 'lantern', 5, { x0: 90, x1: 540, y0: 392, y1: 470 }, { s0: 14, s1: 19, colors: ['#f2994a', '#f2c94c', '#eb5fa2'], z: 4 });
      scatter(rng, L, 'mushroom', 8, { x0: 45, x1: 585, y0: 470, y1: 532 }, { s0: 12, s1: 20, colors: ['#e0453a', '#9b51e0', '#f2994a'], z: 3 });
      scatter(rng, L, 'bush', 6, { x0: 50, x1: 580, y0: 440, y1: 520 }, { s0: 20, s1: 30, colors: GREENS, colors2: ACCENTS, z: 3 });
      scatter(rng, L, 'grass', 10, { x0: 35, x1: 590, y0: 480, y1: 540 }, { s0: 12, s1: 19, colors: GREENS, z: 3 });
      L.push(detail('owl', 512, 356, 26, { c: '#8a5a33', c2: '#f6ecd7', z: 4 }));
      L.push(detail('deer', 84, 478, 34, { c: '#b07a45', c2: '#f6ecd7', z: 4 }));
      L.push(detail('rabbit', 540, 500, 24, { c: '#c9ccd4', z: 4 }));
      L.push(detail('fox', 238, 508, 27, { c: '#e07b39', z: 4 }));
      L.push(detail('person', 330, 478, 30, { c: '#e0453a', c2: '#3a2b1c', z: 4 }));
      row(L, 'rock', 60, 560, 532, 6, 16, { c: '#8a8f98', z: 3 });
      return L;
    },
  },
  {
    id: 'desert-caravan', name: 'Desert Caravan', sub: 'Cacti, crates and a very patient sun.',
    sky: ['#ffe3ae', '#ffd08a'], far: '#d9a05f', ground: ['#f0cd8e', '#dcae63'],
    groundY: 372, ridge: [22, 40, 28, 48, 34, 44, 26, 38, 20],
    build(rng) {
      const L = [];
      L.push(detail('sun', 110, 92, 50, { c: '#f2994a', z: 0 }));
      scatter(rng, L, 'cloud', 3, { x0: 240, x1: 560, y0: 44, y1: 110 }, { s0: 18, s1: 27, c: '#fff6e0', z: 0 });
      scatter(rng, L, 'bird', 5, { x0: 200, x1: 570, y0: 80, y1: 180 }, { s0: 10, s1: 14, c: '#7a4a2e', z: 1 });
      L.push(detail('hill', 130, 368, 66, { c: '#e8bc74', z: 1 }));
      L.push(detail('hill', 470, 362, 78, { c: '#e0ae5e', z: 1 }));
      scatter(rng, L, 'cactus', 9, { x0: 45, x1: 585, y0: 392, y1: 505 }, { s0: 26, s1: 44, colors: ['#3fa35f', '#2e7d4f', '#57b96e'], colors2: ['#eb5fa2', '#f2c94c'], z: 2 });
      L.push(detail('tent', 306, 430, 54, { c: '#c96f4a', c2: '#7a4a8c', z: 3 }));
      L.push(detail('tent', 118, 466, 38, { c: '#e8b4b8', c2: '#e0453a', z: 3 }));
      L.push(detail('cart', 470, 472, 44, { c: '#8a5a33', z: 3 }));
      scatter(rng, L, 'crate', 6, { x0: 70, x1: 570, y0: 452, y1: 520 }, { s0: 17, s1: 25, c: '#c08a4e', colors2: ACCENTS, z: 3 });
      scatter(rng, L, 'barrel', 5, { x0: 80, x1: 550, y0: 460, y1: 525 }, { s0: 16, s1: 23, c: '#a9713f', z: 3 });
      scatter(rng, L, 'person', 5, { x0: 90, x1: 540, y0: 448, y1: 505 }, { s0: 25, s1: 32, colors: ACCENTS, colors2: FURS, z: 4 });
      scatter(rng, L, 'rock', 8, { x0: 40, x1: 590, y0: 480, y1: 538 }, { s0: 12, s1: 22, colors: ['#c9a06b', '#b8935a', '#a87f4e'], z: 2 });
      scatter(rng, L, 'grass', 7, { x0: 45, x1: 585, y0: 495, y1: 540 }, { s0: 11, s1: 16, c: '#c9b458', z: 3 });
      L.push(detail('sign', 210, 452, 24, { c: '#8a5a33', label: rng.pick(PLACE_SIGNS), z: 3 }));
      L.push(detail('dog', 392, 505, 25, { c: '#e8d9b8', c2: '#8a5a33', z: 4 }));
      return L;
    },
  },
];
