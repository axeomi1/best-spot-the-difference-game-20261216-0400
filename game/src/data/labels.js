// Words Pip can rewrite. Signs, boat names, shop boards and banners
// draw from these pools; a relabel difference swaps one word for
// another from the same pool, so it reads as a real change.
export const BOAT_NAMES = ['MORNING', 'PIP', 'SECOND', 'GLANCE', 'MIRROR', 'OTTER', 'LANTERN', 'WILLOW', 'COMET', 'BRINE'];
export const SHOP_SIGNS = ['BAKERY', 'BOOKS', 'TEA', 'TOYS', 'CLOCKS', 'FLOWERS', 'HATS', 'MAPS', 'CANDY', 'KITES'];
export const PLACE_SIGNS = ['PIER 9', 'NORTH', 'OLD MILL', 'MARKET', 'HARBOR', 'GARDENS', 'STATION', 'LIGHT', 'BRIDGE', 'HOLLOW'];
export const BANNERS = ['FEST', 'FAIR', 'OPEN', 'SALE', 'PARADE', 'MARKET DAY', 'REGATTA', 'HARVEST'];
export const BOOK_TITLES = ['ATLAS', 'POEMS', 'MAPS', 'STARS', 'TIDES', 'HERBS', 'CLOCKS', 'VOYAGES'];

export function otherWord(rng, pool, word) {
  const rest = pool.filter((w) => w !== word);
  return rng.pick(rest.length ? rest : pool);
}
