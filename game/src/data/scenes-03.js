// Scenes 9–12: castle gardens, rainy street, autumn orchard,
// balloon festival.
import { detail, row, scatter } from '../sim/build.js';
import { ACCENTS, FURS, GREENS, ROOFS, WALLS } from './palettes.js';
import { PLACE_SIGNS, SHOP_SIGNS } from './labels.js';

export const scenesC = [
  {
    id: 'castle-gardens', name: 'Castle Gardens', sub: 'Topiary, towers and a missing flag.',
    sky: ['#a8dcff', '#e8f7ff'], far: '#8aa8c4', ground: ['#7cc47f', '#4a9a5c'],
    groundY: 396, ridge: [28, 48, 34, 56, 40, 52, 30, 44, 24], plaza: '#e8dcc0',
    build(rng) {
      const L = [];
      L.push(detail('sun', 84, 76, 38, { c: '#f7b733', z: 0 }));
      scatter(rng, L, 'cloud', 4, { x0: 170, x1: 570, y0: 40, y1: 125 }, { s0: 20, s1: 30, c: '#ffffff', z: 0 });
      scatter(rng, L, 'bird', 7, { x0: 120, x1: 560, y0: 66, y1: 190 }, { s0: 10, s1: 14, c: '#3a4266', z: 1 });
      L.push(detail('tower', 306, 300, 66, { c: '#c9ccd4', c2: '#7a4a8c', z: 1 }));
      L.push(detail('tower', 128, 330, 44, { c: '#b8bcc9', c2: '#b03a2e', z: 1 }));
      L.push(detail('tower', 486, 330, 44, { c: '#b8bcc9', c2: '#2e6da4', z: 1 }));
      L.push(detail('flag', 306, 168, 30, { c: '#e0453a', c2: '#f2c94c', z: 2 }));
      L.push(detail('flag', 128, 238, 22, { c: '#2d9cdb', z: 2 }));
      L.push(detail('flag', 486, 238, 22, { c: '#37a35f', z: 2 }));
      scatter(rng, L, 'oak', 6, { x0: 50, x1: 580, y0: 400, y1: 472 }, { s0: 36, s1: 52, colors: GREENS, z: 2 });
      scatter(rng, L, 'bush', 8, { x0: 45, x1: 585, y0: 452, y1: 522 }, { s0: 20, s1: 30, colors: GREENS, colors2: ACCENTS, z: 3 });
      scatter(rng, L, 'flower', 14, { x0: 40, x1: 590, y0: 478, y1: 540 }, { s0: 11, s1: 17, colors: ACCENTS, z: 3 });
      L.push(detail('well', 306, 472, 40, { c: '#7a4a8c', z: 3 }));
      L.push(detail('bench', 150, 502, 30, { c: '#8a5a33', z: 3 }));
      L.push(detail('bench', 462, 502, 30, { c: '#8a5a33', z: 3 }));
      row(L, 'lamp', 84, 528, 462, 5, 28, { c: '#ffe9a8', z: 3 });
      L.push(detail('rabbit', 222, 516, 23, { c: '#e8d9c9', z: 4 }));
      L.push(detail('cat', 396, 520, 21, { c: '#8a8f98', c2: '#3a3f4a', z: 4 }));
      L.push(detail('person', 306, 520, 27, { c: '#7a4a8c', c2: '#2b2b3a', z: 4 }));
      return L;
    },
  },
  {
    id: 'rainy-street', name: 'Rainy Street', sub: 'Umbrellas up; Pip is still at it.',
    sky: ['#5a6b84', '#93a5ba'], far: '#4a5a72', ground: ['#5a6478', '#3e4658'],
    groundY: 408, ridge: [16, 26, 18, 30, 22, 28, 16, 24, 14], plaza: '#6b7690',
    build(rng) {
      const L = [];
      scatter(rng, L, 'cloud', 6, { x0: 55, x1: 570, y0: 36, y1: 120 }, { s0: 24, s1: 38, c: '#6b7a94', z: 0 });
      const shops = rng.shuffle(SHOP_SIGNS);
      [92, 224, 356, 488].forEach((x, i) => {
        L.push(detail('house', x, 314, 54, { c: WALLS[(i + 1) % WALLS.length], c2: ROOFS[(i + 3) % ROOFS.length], label: shops[i], z: 1 }));
      });
      row(L, 'lamp', 66, 546, 446, 5, 32, { c: '#ffe9a8', z: 3 });
      scatter(rng, L, 'umbrella', 7, { x0: 65, x1: 565, y0: 452, y1: 505 }, { s0: 30, s1: 40, colors: ACCENTS, colors2: ['#f6ecd7', '#2c3550'], z: 3 });
      scatter(rng, L, 'person', 7, { x0: 75, x1: 560, y0: 466, y1: 518 }, { s0: 24, s1: 31, colors: ACCENTS, colors2: FURS, z: 4 });
      scatter(rng, L, 'wave', 10, { x0: 40, x1: 590, y0: 498, y1: 540 }, { s0: 16, s1: 28, c: '#a8c4dc', z: 2 });
      L.push(detail('cat', 300, 516, 21, { c: '#3a3f4a', z: 4 }));
      L.push(detail('dog', 492, 520, 24, { c: '#8a5a33', c2: '#3a2b1c', z: 4 }));
      L.push(detail('sign', 160, 438, 24, { c: '#2c3550', label: rng.pick(PLACE_SIGNS), z: 3 }));
      L.push(detail('bench', 420, 492, 28, { c: '#4a5a72', z: 3 }));
      scatter(rng, L, 'crate', 4, { x0: 70, x1: 560, y0: 470, y1: 522 }, { s0: 16, s1: 22, c: '#7a6a55', z: 3 });
      scatter(rng, L, 'bird', 4, { x0: 90, x1: 540, y0: 90, y1: 180 }, { s0: 9, s1: 13, c: '#2c3550', z: 1 });
      return L;
    },
  },
  {
    id: 'autumn-orchard', name: 'Autumn Orchard', sub: 'Apples everywhere; some are missing.',
    sky: ['#ffd9a0', '#ff9e7d'], far: '#b87a52', ground: ['#c98a4a', '#a86a34'],
    groundY: 390, ridge: [26, 44, 32, 52, 38, 48, 28, 42, 22],
    build(rng) {
      const L = [];
      L.push(detail('sun', 522, 88, 44, { c: '#f2994a', z: 0 }));
      scatter(rng, L, 'cloud', 4, { x0: 60, x1: 460, y0: 42, y1: 125 }, { s0: 20, s1: 30, c: '#ffe9d9', z: 0 });
      scatter(rng, L, 'bird', 8, { x0: 70, x1: 540, y0: 70, y1: 200 }, { s0: 10, s1: 15, c: '#5c3a2e', z: 1 });
      scatter(rng, L, 'oak', 9, { x0: 55, x1: 580, y0: 352, y1: 462 }, {
        s0: 38, s1: 56, colors: ['#d97b2e', '#c95a2e', '#e8a04c', '#b84a2e'],
        colors2: ['#e0453a'], z: 2,
      });
      scatter(rng, L, 'crate', 7, { x0: 60, x1: 575, y0: 462, y1: 525 }, { s0: 18, s1: 26, c: '#c08a4e', c2: '#e0453a', z: 3 });
      scatter(rng, L, 'pumpkin', 7, { x0: 55, x1: 580, y0: 485, y1: 536 }, { s0: 16, s1: 25, c: '#e07b39', z: 3 });
      L.push(detail('cart', 306, 478, 42, { c: '#8a5a33', z: 3 }));
      scatter(rng, L, 'person', 4, { x0: 90, x1: 530, y0: 462, y1: 512 }, { s0: 24, s1: 31, colors: ACCENTS, colors2: FURS, z: 4 });
      L.push(detail('fox', 128, 512, 27, { c: '#e07b39', z: 4 }));
      L.push(detail('rabbit', 492, 518, 22, { c: '#c9a06b', z: 4 }));
      scatter(rng, L, 'grass', 9, { x0: 40, x1: 590, y0: 492, y1: 540 }, { s0: 11, s1: 17, c: '#d9a441', z: 2 });
      scatter(rng, L, 'bush', 5, { x0: 50, x1: 585, y0: 452, y1: 518 }, { s0: 20, s1: 29, colors: ['#c97b2d', '#a85a2e'], colors2: ['#e0453a'], z: 3 });
      L.push(detail('sign', 430, 448, 23, { c: '#8a5a33', label: 'ORCHARD', z: 3 }));
      return L;
    },
  },
  {
    id: 'balloon-festival', name: 'Balloon Festival', sub: 'Everything floats; so do the tricks.',
    sky: ['#6fc3ff', '#cdeffd'], far: '#7ab87a', ground: ['#8fce6e', '#5da34a'],
    groundY: 430, ridge: [20, 36, 26, 44, 32, 40, 24, 34, 18],
    build(rng) {
      const L = [];
      L.push(detail('sun', 86, 76, 40, { c: '#f7b733', z: 0 }));
      scatter(rng, L, 'cloud', 6, { x0: 60, x1: 570, y0: 40, y1: 170 }, { s0: 19, s1: 30, c: '#ffffff', z: 0 });
      scatter(rng, L, 'balloon', 7, { x0: 80, x1: 560, y0: 110, y1: 300 }, {
        s0: 30, s1: 48, colors: ACCENTS, colors2: ['#f6ecd7', '#f2c94c'], z: 2,
      });
      scatter(rng, L, 'kite', 5, { x0: 70, x1: 570, y0: 150, y1: 320 }, { s0: 18, s1: 27, colors: ACCENTS, colors2: ['#f6ecd7'], z: 2 });
      scatter(rng, L, 'bird', 9, { x0: 60, x1: 575, y0: 70, y1: 240 }, { s0: 10, s1: 15, c: '#3a4266', z: 1 });
      L.push(detail('hill', 120, 432, 62, { c: '#6fbf5e', z: 1 }));
      L.push(detail('hill', 500, 428, 70, { c: '#64b254', z: 1 }));
      L.push(detail('tent', 150, 472, 42, { c: '#eb5fa2', c2: '#f6ecd7', z: 3 }));
      L.push(detail('tent', 462, 478, 38, { c: '#2d9cdb', c2: '#f2c94c', z: 3 }));
      row(L, 'flag', 70, 542, 420, 9, 17, { c: '#e0453a', z: 3 });
      scatter(rng, L, 'person', 8, { x0: 65, x1: 565, y0: 468, y1: 520 }, { s0: 23, s1: 30, colors: ACCENTS, colors2: FURS, z: 4 });
      scatter(rng, L, 'flower', 11, { x0: 40, x1: 590, y0: 500, y1: 540 }, { s0: 11, s1: 16, colors: ACCENTS, z: 3 });
      L.push(detail('dog', 306, 516, 25, { c: '#d97b4f', c2: '#5c4a3a', z: 4 }));
      L.push(detail('sign', 306, 448, 24, { c: '#b03a2e', label: 'REGATTA', z: 3 }));
      return L;
    },
  },
];
