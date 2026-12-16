// Scenes 13–16: library corner, mountain lake, pumpkin dusk,
// grand parade.
import { detail, row, scatter } from '../sim/build.js';
import { ACCENTS, FURS, GREENS, ROOFS, WALLS } from './palettes.js';
import { BANNERS, BOOK_TITLES, BOAT_NAMES } from './labels.js';

export const scenesD = [
  {
    id: 'library-corner', name: 'Library Corner', sub: 'Book spines and a cat among them.',
    sky: ['#4a3a5e', '#6e5578'], far: '#3a2c4a', ground: ['#8a6a4a', '#6e5238'],
    groundY: 448, ridge: [0, 0, 0, 0, 0, 0, 0, 0, 0], plaza: '#9a7a55',
    build(rng) {
      const L = [];
      // shelves of books along the back wall
      const titles = rng.shuffle(BOOK_TITLES);
      for (let shelf = 0; shelf < 3; shelf++) {
        const y = 120 + shelf * 104;
        row(L, 'book', 62, 550, y, 11, 34, { c: ACCENTS[shelf % ACCENTS.length], z: 1 });
        scatter(rng, L, 'book', 4, { x0: 70, x1: 545, y0: y - 6, y1: y + 6 },
          { s0: 30, s1: 38, colors: ACCENTS, labels: titles, z: 1 });
      }
      L.push(detail('clock', 306, 64, 34, { c: '#8a5a33', z: 2 }));
      L.push(detail('lamp', 76, 452, 44, { c: '#ffe9a8', z: 3 }));
      L.push(detail('lamp', 536, 452, 44, { c: '#ffe9a8', z: 3 }));
      L.push(detail('cat', 306, 500, 30, { c: '#e8a04c', c2: '#8a5a33', z: 4 }));
      L.push(detail('teapot', 168, 492, 34, { c: '#2d9cdb', c2: '#f6ecd7', z: 3 }));
      L.push(detail('teapot', 452, 498, 28, { c: '#eb5fa2', c2: '#f6ecd7', z: 3 }));
      scatter(rng, L, 'gift', 5, { x0: 90, x1: 540, y0: 492, y1: 532 }, { s0: 17, s1: 25, colors: ACCENTS, colors2: ['#f2c94c'], z: 3 });
      scatter(rng, L, 'book', 6, { x0: 80, x1: 550, y0: 498, y1: 530 }, { s0: 22, s1: 30, colors: ACCENTS, labels: titles, z: 3 });
      L.push(detail('owl', 478, 120, 26, { c: '#8a5a33', c2: '#f6ecd7', z: 3 }));
      L.push(detail('person', 222, 492, 32, { c: '#7a4a8c', c2: '#2b2b3a', z: 4 }));
      scatter(rng, L, 'star', 8, { x0: 50, x1: 580, y0: 30, y1: 90 }, { s0: 6, s1: 10, c: '#ffe9a8', z: 0 });
      return L;
    },
  },
  {
    id: 'mountain-lake', name: 'Mountain Lake', sub: 'Peaks, pines and one extra rainbow.',
    sky: ['#a8dcff', '#e8f7ff'], far: '#7a9ab8', ground: ['#4a9ab8', '#2e7292'],
    groundY: 368, ridge: [70, 110, 84, 128, 96, 118, 76, 104, 62],
    build(rng) {
      const L = [];
      L.push(detail('sun', 96, 80, 40, { c: '#f7b733', z: 0 }));
      L.push(detail('rainbow', 452, 210, 74, { z: 0 }));
      scatter(rng, L, 'cloud', 5, { x0: 150, x1: 570, y0: 42, y1: 140 }, { s0: 20, s1: 32, c: '#ffffff', z: 0 });
      L.push(detail('mountain', 150, 300, 92, { c: '#6b84a8', z: 1 }));
      L.push(detail('mountain', 392, 286, 108, { c: '#5c769c', z: 1 }));
      L.push(detail('mountain', 552, 318, 66, { c: '#7a94b8', z: 1 }));
      scatter(rng, L, 'pine', 10, { x0: 40, x1: 590, y0: 330, y1: 410 }, { s0: 28, s1: 46, colors: GREENS, z: 2 });
      scatter(rng, L, 'wave', 14, { x0: 35, x1: 590, y0: 412, y1: 528 }, { s0: 15, s1: 27, c: '#bfe8f2', z: 1 });
      L.push(detail('sailboat', 190, 452, 42, { c: '#b03a2e', c2: '#f6ecd7', label: rng.pick(BOAT_NAMES), z: 3 }));
      L.push(detail('boat', 428, 478, 38, { c: '#37a35f', label: rng.pick(BOAT_NAMES), z: 3 }));
      scatter(rng, L, 'fish', 6, { x0: 55, x1: 580, y0: 486, y1: 534 }, { s0: 13, s1: 20, colors: ACCENTS, colors2: ACCENTS, z: 2 });
      L.push(detail('duck', 322, 428, 22, { c: '#f2f2f2', c2: '#37a35f', z: 3 }));
      L.push(detail('deer', 84, 392, 32, { c: '#b07a45', c2: '#f6ecd7', z: 3 }));
      scatter(rng, L, 'rock', 7, { x0: 45, x1: 590, y0: 392, y1: 440 }, { s0: 13, s1: 22, colors: ['#8a8f98', '#7a7f8c'], z: 2 });
      scatter(rng, L, 'bird', 7, { x0: 90, x1: 560, y0: 80, y1: 210 }, { s0: 10, s1: 15, c: '#3a4266', z: 1 });
      L.push(detail('sign', 540, 404, 22, { c: '#2e6da4', label: 'PIER 9', z: 3 }));
      return L;
    },
  },
  {
    id: 'pumpkin-dusk', name: 'Pumpkin Dusk', sub: 'Grinning pumpkins, one grin too many.',
    sky: ['#3d2b4f', '#b85c38'], far: '#4a3040', ground: ['#5c4030', '#3e2a20'],
    groundY: 398, ridge: [24, 42, 30, 50, 36, 46, 28, 40, 22],
    build(rng) {
      const L = [];
      L.push(detail('moon', 98, 88, 46, { c2: '#4a3040', z: 0 }));
      scatter(rng, L, 'star', 20, { x0: 170, x1: 595, y0: 30, y1: 220 }, { s0: 6, s1: 11, colors: ['#ffe9a8', '#ffffff'], z: 0 });
      scatter(rng, L, 'cloud', 3, { x0: 220, x1: 560, y0: 50, y1: 120 }, { s0: 20, s1: 28, c: '#5c4060', z: 0 });
      L.push(detail('barn', 452, 322, 60, { c: '#7a3b2e', c2: '#4a2c20', z: 1 }));
      L.push(detail('house', 140, 342, 40, { c: '#e8d9c9', c2: '#4a3040', z: 1 }));
      row(L, 'fence', 46, 566, 438, 7, 30, { c: '#8a6a4a', z: 2 });
      scatter(rng, L, 'pumpkin', 13, { x0: 50, x1: 585, y0: 448, y1: 532 },
        { s0: 18, s1: 32, c: '#e07b39', colors2: ['#2c1a08'], z: 3 });
      scatter(rng, L, 'lantern', 6, { x0: 70, x1: 560, y0: 420, y1: 500 },
        { s0: 14, s1: 20, colors: ['#f2994a', '#f2c94c'], z: 4 });
      L.push(detail('owl', 306, 352, 27, { c: '#6e5a4a', c2: '#f6ecd7', z: 3 }));
      L.push(detail('cat', 222, 512, 24, { c: '#2b2b3a', z: 4 }));
      L.push(detail('fox', 512, 516, 26, { c: '#d96f2e', z: 4 }));
      scatter(rng, L, 'grass', 9, { x0: 40, x1: 590, y0: 490, y1: 540 }, { s0: 11, s1: 17, c: '#7a5a34', z: 2 });
      scatter(rng, L, 'pine', 5, { x0: 50, x1: 580, y0: 352, y1: 420 }, { s0: 32, s1: 46, c: '#2c3a34', z: 1 });
      L.push(detail('sign', 330, 452, 23, { c: '#4a3040', label: 'HARVEST', z: 3 }));
      return L;
    },
  },
  {
    id: 'grand-parade', name: 'Grand Parade', sub: 'The finale: banners, crowds, chaos.',
    sky: ['#6fc3ff', '#cdeffd'], far: '#9db8cc', ground: ['#d9b878', '#b8935a'],
    groundY: 406, ridge: [18, 30, 22, 36, 26, 32, 20, 28, 16], plaza: '#e8d0a0',
    build(rng) {
      const L = [];
      L.push(detail('sun', 540, 72, 40, { c: '#f7b733', z: 0 }));
      scatter(rng, L, 'cloud', 4, { x0: 60, x1: 470, y0: 38, y1: 120 }, { s0: 20, s1: 31, c: '#ffffff', z: 0 });
      scatter(rng, L, 'balloon', 4, { x0: 90, x1: 540, y0: 110, y1: 210 },
        { s0: 26, s1: 38, colors: ACCENTS, colors2: ['#f6ecd7'], z: 1 });
      const banners = rng.shuffle(BANNERS);
      [92, 224, 356, 488].forEach((x, i) => {
        L.push(detail('house', x, 312, 52, { c: WALLS[(i + 3) % WALLS.length], c2: ROOFS[(i + 2) % ROOFS.length], label: banners[i], z: 1 }));
      });
      row(L, 'flag', 52, 560, 202, 11, 18, { c: '#e0453a', z: 2 });
      scatter(rng, L, 'lantern', 7, { x0: 65, x1: 560, y0: 228, y1: 262 },
        { s0: 13, s1: 18, colors: ACCENTS, z: 2 });
      L.push(detail('cart', 170, 468, 46, { c: '#7a4a8c', z: 3 }));
      L.push(detail('cart', 448, 476, 42, { c: '#b03a2e', z: 3 }));
      scatter(rng, L, 'person', 10, { x0: 60, x1: 575, y0: 452, y1: 522 },
        { s0: 24, s1: 32, colors: ACCENTS, colors2: FURS, z: 4 });
      scatter(rng, L, 'gift', 5, { x0: 80, x1: 550, y0: 492, y1: 532 },
        { s0: 16, s1: 23, colors: ACCENTS, colors2: ['#f2c94c'], z: 3 });
      L.push(detail('dog', 306, 516, 26, { c: '#f2f2f2', c2: '#e0453a', z: 4 }));
      L.push(detail('cat', 84, 404, 20, { c: '#e8a04c', c2: '#8a5a33', z: 3 }));
      scatter(rng, L, 'flower', 9, { x0: 40, x1: 590, y0: 504, y1: 540 }, { s0: 11, s1: 16, colors: ACCENTS, z: 3 });
      L.push(detail('sign', 306, 432, 25, { c: '#b03a2e', label: 'PARADE', z: 3 }));
      scatter(rng, L, 'bird', 6, { x0: 80, x1: 540, y0: 70, y1: 180 }, { s0: 10, s1: 14, c: '#3a4266', z: 1 });
      return L;
    },
  },
];
