import type { Category, SortKey, Trend, Variant } from '../types';

export const CATEGORIES: { id: Category; icon: string }[] = [
  { id: 'Pets', icon: '🐾' },
  { id: 'Eggs', icon: '🥚' },
  { id: 'Charms', icon: '✨' },
  { id: 'Enchants', icon: '🔮' },
];
export const CATEGORY_ICON = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.icon])) as Record<Category, string>;

export const VARIANTS = [
  ['normal', 'Normal'],
  ['golden', 'Golden'],
  ['rainbow', 'Rainbow'],
] as const satisfies readonly (readonly [Variant, string])[];

export const TRENDS: readonly (readonly [Trend, string])[] = [
  ['stable', 'Stable'],
  ['rising', 'Rising'],
  ['falling', 'Falling'],
  ['volatile', 'Volatile'],
];
export const TREND_LABEL: Record<Trend, string> = {
  stable: '— Stable',
  rising: '↗ Rising',
  falling: '↘ Falling',
  volatile: '〰 Volatile',
};

export const SORTS: readonly (readonly [SortKey, string])[] = [
  ['value-desc', 'Value ↓'],
  ['value-asc', 'Value ↑'],
  ['name', 'Name A–Z'],
  ['demand', 'Demand'],
];
