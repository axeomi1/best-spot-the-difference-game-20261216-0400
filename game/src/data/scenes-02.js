// Scenes 5–8: snowy village, lagoon picnic, night fair, farmyard.
import { detail, row, scatter } from '../sim/build.js';
import { ACCENTS, FURS, GREENS, ROOFS, WALLS } from './palettes.js';
import { BANNERS, BOAT_NAMES } from './labels.js';

export const scenesB = [
  {
    id: 'snowy-village', name: 'Snowy Village', sub: 'Snowmen keep losing their hats.',
    sky: ['#cfe6f7', '#f4faff'], far: '#a8c4dc', ground: ['#ffffff', '#dceefb'],
    groundY: 392, ridge: [34, 58, 42, 66, 48, 60, 38, 52, 30],
    build(rng) {
      const L = [];
      L.push(detail('sun', 92, 78, 36, { c: '#f7d774', z: 0 }));
      scatter(rng, L, 'cloud', 5, { x0: 150, x1: 570, y0: 40, y1: 130 }, { s0: 20, s1: 32, c: '#ffffff', z: 0 });
      scatter(rng, L, 'star', 10, { x0: 40, x1: 590, y0: 36, y1: 240 }, { s0: 6, s1: 10, c: '#ffffff', z: 1 });
      [96, 238, 392, 516].forEach((x, i) => {
        L.push(detail('house', x, 322, 46 - (i % 2) * 7, { c: WALLS[(i + 2) % WALLS.length], c2: ROOFS[(i + 1) % ROOFS.length], z: 1 }));
      });
      scatter(rng, L, 'pine', 9, { x0: 40, x1: 585, y0: 352, y1: 452 }, { s0: 30, s1: 48, colors: ['#2e6b4f', '#24513a'], colors2: ['#e0453a', '#f2c94c'], z: 2 });
      L.push(detail('snowman', 168, 468, 40, { c: '#e0453a', z: 3 }));
      L.push(detail('snowman', 452, 482, 34, { c: '#2d9cdb', z: 3 }));
      L.push(detail('snowman', 306, 502, 27, { c: '#37a35f', z: 3 }));
      row(L, 'lamp', 70, 545, 452, 5, 30, { c: '#ffe9a8', z: 3 });
      scatter(rng, L, 'person', 5, { x0: 80, x1: 550, y0: 458, y1: 512 }, { s0: 24, s1: 31, colors: ACCENTS, colors2: FURS, z: 4 });
      L.push(detail('rabbit', 540, 512, 23, { c: '#ffffff', z: 4 }));
      L.push(detail('dog', 232, 512, 25, { c: '#8a5a33', c2: '#3a2b1c', z: 4 }));
      scatter(rng, L, 'rock', 6, { x0: 45, x1: 590, y0: 500, y1: 540 }, { s0: 11, s1: 18, c: '#c9d8e8', z: 2 });
      L.push(detail('sign', 372, 448, 23, { c: '#2e6da4', label: 'HOLLOW', z: 3 }));
      return L;
    },
  },
  {
    id: 'lagoon-picnic', name: 'Lagoon Picnic', sub: 'Umbrellas, ducks and drifting boats.',
    sky: ['#8fe3d4', '#e6fff6'], far: '#5cb8a4', ground: ['#f2dfae', '#e3c98e'],
    groundY: 402, ridge: [16, 28, 20, 34, 24, 30, 18, 26, 14], plaza: '#f7e8c3',
    build(rng) {
      const L = [];
      L.push(detail('sun', 532, 76, 42, { c: '#f7b733', z: 0 }));
      scatter(rng, L, 'cloud', 4, { x0: 60, x1: 470, y0: 40, y1: 125 }, { s0: 20, s1: 31, c: '#ffffff', z: 0 });
      scatter(rng, L, 'bird', 8, { x0: 60, x1: 560, y0: 70, y1: 200 }, { s0: 10, s1: 15, c: '#2c5a52', z: 1 });
      // lagoon band behind the beach
      scatter(rng, L, 'wave', 12, { x0: 35, x1: 590, y0: 318, y1: 398 }, { s0: 15, s1: 26, c: '#7fd4e8', z: 1 });
      L.push(detail('sailboat', 138, 352, 36, { c: '#e0453a', c2: '#f6ecd7', label: rng.pick(BOAT_NAMES), z: 2 }));
      L.push(detail('boat', 430, 366, 34, { c: '#2d9cdb', label: rng.pick(BOAT_NAMES), z: 2 }));
      scatter(rng, L, 'buoy', 4, { x0: 80, x1: 560, y0: 348, y1: 396 }, { s0: 12, s1: 17, colors: ACCENTS, z: 2 });
      scatter(rng, L, 'palm', 6, { x0: 55, x1: 575, y0: 420, y1: 478 }, { s0: 38, s1: 54, colors: GREENS, z: 2 });
      scatter(rng, L, 'umbrella', 6, { x0: 70, x1: 560, y0: 452, y1: 505 }, { s0: 30, s1: 40, colors: ACCENTS, colors2: ['#f6ecd7'], z: 3 });
      scatter(rng, L, 'person', 6, { x0: 80, x1: 550, y0: 462, y1: 515 }, { s0: 23, s1: 30, colors: ACCENTS, colors2: FURS, z: 4 });
      L.push(detail('duck', 300, 388, 22, { c: '#f2f2f2', c2: '#37a35f', z: 3 }));
      L.push(detail('duck', 512, 404, 19, { c: '#f2c94c', c2: '#f2994a', z: 3 }));
      scatter(rng, L, 'flower', 9, { x0: 40, x1: 590, y0: 502, y1: 540 }, { s0: 11, s1: 16, colors: ACCENTS, z: 3 });
      scatter(rng, L, 'grass', 8, { x0: 40, x1: 590, y0: 498, y1: 540 }, { s0: 11, s1: 17, colors: GREENS, z: 3 });
      L.push(detail('cat', 196, 512, 21, { c: '#f2f2f2', c2: '#e8a04c', z: 4 }));
      L.push(detail('kite', 356, 150, 26, { c: '#eb5fa2', c2: '#f6ecd7', z: 2 }));
      return L;
    },
  },
  {
    id: 'night-fair', name: 'Night Fair', sub: 'Lanterns hide a multitude of sins.',
    sky: ['#141a3d', '#2c3a6e'], far: '#232a52', ground: ['#3a3260', '#28224a'],
    groundY: 404, ridge: [20, 34, 24, 40, 28, 36, 22, 30, 18], plaza: '#4a4278',
    build(rng) {
      const L = [];
      L.push(detail('moon', 520, 84, 44, { c2: '#1c2450', z: 0 }));
      scatter(rng, L, 'star', 26, { x0: 30, x1: 595, y0: 28, y1: 250 }, { s0: 6, s1: 12, colors: ['#ffe9a8', '#ffffff', '#bfe8f2'], z: 0 });
      scatter(rng, L, 'cloud', 3, { x0: 80, x1: 440, y0: 50, y1: 120 }, { s0: 20, s1: 28, c: '#3a4478', z: 0 });
      L.push(detail('tent', 128, 356, 56, { c: '#9b51e0', c2: '#f2c94c', z: 1 }));
      L.push(detail('tent', 478, 362, 50, { c: '#e0453a', c2: '#f6ecd7', z: 1 }));
      L.push(detail('tent', 306, 340, 42, { c: '#2d9cdb', c2: '#eb5fa2', z: 1 }));
      row(L, 'lantern', 56, 556, 238, 11, 17, { c: '#f2994a', z: 2 });
      scatter(rng, L, 'lantern', 8, { x0: 60, x1: 565, y0: 262, y1: 300 }, { s0: 13, s1: 18, colors: ['#f2994a', '#eb5fa2', '#f2c94c', '#56ccf2'], z: 2 });
      L.push(detail('sign', 306, 428, 27, { c: '#7a4a8c', label: rng.pick(BANNERS), z: 3 }));
      scatter(rng, L, 'person', 8, { x0: 65, x1: 565, y0: 448, y1: 512 }, { s0: 24, s1: 32, colors: ACCENTS, colors2: FURS, z: 4 });
      scatter(rng, L, 'gift', 6, { x0: 70, x1: 560, y0: 478, y1: 528 }, { s0: 16, s1: 24, colors: ACCENTS, colors2: ['#f2c94c', '#f6ecd7'], z: 3 });
      scatter(rng, L, 'crate', 5, { x0: 60, x1: 575, y0: 462, y1: 522 }, { s0: 17, s1: 24, c: '#8a6a9e', colors2: ACCENTS, z: 3 });
      L.push(detail('owl', 84, 300, 24, { c: '#6e5a8c', c2: '#f6ecd7', z: 3 }));
      L.push(detail('cat', 528, 512, 22, { c: '#2b2b3a', z: 4 }));
      row(L, 'flag', 70, 542, 196, 9, 16, { c: '#eb5fa2', z: 2 });
      return L;
    },
  },
  {
    id: 'farmyard', name: 'Farmyard', sub: 'Count the chickens. Twice.',
    sky: ['#6fc3ff', '#cdeffd'], far: '#8ab87a', ground: ['#8fce6e', '#5da34a'],
    groundY: 386, ridge: [24, 42, 30, 50, 36, 46, 28, 40, 22],
    build(rng) {
      const L = [];
      L.push(detail('sun', 88, 80, 42, { c: '#f7b733', z: 0 }));
      scatter(rng, L, 'cloud', 5, { x0: 170, x1: 570, y0: 40, y1: 135 }, { s0: 20, s1: 32, c: '#ffffff', z: 0 });
      scatter(rng, L, 'bird', 6, { x0: 150, x1: 560, y0: 70, y1: 190 }, { s0: 10, s1: 14, c: '#3a4266', z: 1 });
      L.push(detail('barn', 168, 318, 66, { c: '#c0392b', c2: '#6e4525', z: 1 }));
      L.push(detail('windmill', 478, 300, 58, { c: '#f2e3c3', c2: '#8a5a33', z: 1 }));
      L.push(detail('house', 330, 336, 36, { c: '#f6ecd7', c2: '#4a7a5c', z: 1 }));
      row(L, 'fence', 46, 566, 428, 7, 30, { c: '#c9a06b', z: 2 });
      L.push(detail('cow', 130, 478, 40, { c: '#f6f2ea', c2: '#4a4038', z: 3 }));
      L.push(detail('cow', 392, 492, 34, { c: '#e8d9c9', c2: '#8a5a33', z: 3 }));
      scatter(rng, L, 'sheep', 5, { x0: 220, x1: 570, y0: 452, y1: 512 }, { s0: 24, s1: 33, c: '#ffffff', z: 3 });
      scatter(rng, L, 'chicken', 8, { x0: 55, x1: 580, y0: 462, y1: 530 }, { s0: 16, s1: 23, colors: ['#ffffff', '#f2d5a7', '#d97b4f'], z: 4 });
      scatter(rng, L, 'pumpkin', 6, { x0: 60, x1: 575, y0: 492, y1: 536 }, { s0: 16, s1: 24, c: '#e07b39', z: 3 });
      scatter(rng, L, 'grass', 10, { x0: 35, x1: 590, y0: 478, y1: 540 }, { s0: 12, s1: 18, colors: GREENS, z: 2 });
      scatter(rng, L, 'flower', 7, { x0: 45, x1: 585, y0: 498, y1: 538 }, { s0: 11, s1: 15, colors: ACCENTS, z: 3 });
      L.push(detail('dog', 286, 512, 26, { c: '#f2f2f2', c2: '#3a3f4a', z: 4 }));
      L.push(detail('cart', 522, 452, 36, { c: '#a9713f', z: 3 }));
      return L;
    },
  },
];
