// Scene-building helpers. A scene is a flat list of details in
// panel space (612×548); builders compose them with these helpers so
// every painting is dense, layered and reproducible from its seed.
export const PANEL_W = 612;
export const PANEL_H = 548;

let nextId = 1;
export function detail(kind, x, y, size, opts = {}) {
  return {
    id: nextId++, k: kind, x, y, s: size,
    c: opts.c || '#e0453a', c2: opts.c2 || null,
    rot: opts.rot || 0, flip: !!opts.flip,
    label: opts.label || null, z: opts.z ?? 2,
  };
}

// n details of one kind scattered in a band, sizes jittered.
export function scatter(rng, list, kind, n, band, opts = {}) {
  for (let i = 0; i < n; i++) {
    list.push(detail(kind,
      rng.range(band.x0, band.x1), rng.range(band.y0, band.y1),
      rng.range(opts.s0 ?? 14, opts.s1 ?? 26),
      {
        c: opts.colors ? rng.pick(opts.colors) : opts.c,
        c2: opts.colors2 ? rng.pick(opts.colors2) : opts.c2,
        flip: rng.chance(0.5), z: opts.z,
        label: opts.labels ? rng.pick(opts.labels) : undefined,
      }));
  }
  return list;
}

// A row of evenly spaced details (fence posts, lamps, windows…).
export function row(list, kind, x0, x1, y, n, size, opts = {}) {
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0.5 : i / (n - 1);
    list.push(detail(kind, x0 + (x1 - x0) * t, y + (opts.jitter ? (i % 2 ? opts.jitter : -opts.jitter) : 0),
      size, { c: opts.c, c2: opts.c2, z: opts.z, label: opts.label }));
  }
  return list;
}

// Sort for painting: backdrop z first, then by y so nearer things
// overlap farther ones.
export function paintOrder(details) {
  return details.slice().sort((a, b) => (a.z - b.z) || (a.y - b.y));
}
