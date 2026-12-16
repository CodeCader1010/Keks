import type { Category, Item, Trend } from '../types';

// MOCK DATA: illustrative sample values only. These are NOT real market prices.
const m = (
  name: string, category: Category, rarity: string, v: [number, number, number],
  demand: number, trend: Trend, days: number, want: number, have: number,
): Item => ({
  id: `${category}:${name}`, name, category, rarity,
  values: { normal: v[0], golden: v[1], rainbow: v[2] },
  demand, trend, updatedDaysAgo: days, want, have,
});

export const MOCK_ITEMS: Item[] = [
  m('Huge Cat', 'Pets', 'Huge', [2.88e9, 5.7e9, 1.1e10], 8, 'stable', 21, 2989, 3031),
  m('Huge Dog', 'Pets', 'Huge', [2.4e9, 4.6e9, 9.2e9], 8, 'stable', 21, 2931, 2029),
  m('Titanic Bear', 'Pets', 'Titanic', [4.8e8, 9.4e8, 0], 8, 'falling', 24, 8169, 9947),
  m('Huge Dragon', 'Pets', 'Huge', [9e7, 1.7e8, 3.6e8], 7, 'stable', 31, 4175, 11409),
  m('Titanic Fox', 'Pets', 'Titanic', [3.4e8, 6.5e8, 1.3e9], 8, 'rising', 5, 6206, 6037),
  m('Huge Unicorn', 'Pets', 'Huge', [7e7, 1.4e8, 0], 6, 'falling', 31, 1800, 2600),
  m('Exclusive Panda', 'Pets', 'Exclusive', [6e7, 0, 0], 10, 'rising', 33, 5200, 1900),
  m('Huge Owl', 'Pets', 'Huge', [2e7, 4.1e7, 8e7], 6, 'stable', 31, 3100, 3300),
  m('Event Egg', 'Eggs', 'Event', [1e8, 0, 0], 7, 'volatile', 15, 2200, 2100),
  m('Speed Charm', 'Charms', 'Exclusive', [5.5e7, 0, 0], 7, 'stable', 12, 1500, 1400),
  m('Lucky Charm', 'Charms', 'Exclusive', [1.2e8, 0, 0], 9, 'rising', 8, 2600, 1100),
  m('Coins Enchant', 'Enchants', 'Common', [3e6, 0, 0], 5, 'stable', 40, 900, 2100),
];
