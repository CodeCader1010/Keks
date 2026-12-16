import type { Filters, Item } from '../types';

export const DEFAULT_FILTERS: Filters = {
  query: '', category: 'All', variant: 'normal', trend: 'all', rarity: 'All', sort: 'value-desc',
};

/** Filters by name/category text, dropdowns and variant, then sorts. `onlyIds` limits results (favorites). */
export function applyFilters(items: Item[], f: Filters, onlyIds?: string[]): Item[] {
  const words = f.query.toLowerCase().split(/\s+/).filter(Boolean);
  const val = (i: Item) => i.values[f.variant];
  const out = items.filter((i) => {
    const hay = `${i.name} ${i.category} ${i.rarity ?? ''}`.toLowerCase();
    return (
      val(i) > 0 &&
      (!onlyIds || onlyIds.includes(i.id)) &&
      (f.category === 'All' || i.category === f.category) &&
      (f.rarity === 'All' || i.rarity === f.rarity) &&
      (f.trend === 'all' || i.trend === f.trend) &&
      words.every((w) => hay.includes(w))
    );
  });
  const sorters = {
    'value-desc': (a: Item, b: Item) => val(b) - val(a),
    'value-asc': (a: Item, b: Item) => val(a) - val(b),
    name: (a: Item, b: Item) => a.name.localeCompare(b.name),
    demand: (a: Item, b: Item) => (b.demand ?? 0) - (a.demand ?? 0),
  };
  return out.sort(sorters[f.sort]);
}
