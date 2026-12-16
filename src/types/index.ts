export type Category = 'Pets' | 'Eggs' | 'Charms' | 'Enchants';
export type Variant = 'normal' | 'golden' | 'rainbow';
export type Trend = 'stable' | 'rising' | 'falling' | 'volatile';
export type SortKey = 'value-desc' | 'value-asc' | 'name' | 'demand';

export interface Item {
  id: string;
  name: string;
  category: Category;
  rarity?: string;
  /** Value per variant; 0 means "no data for this variant". */
  values: Record<Variant, number>;
  demand?: number; // 0-10
  trend?: Trend;
  updatedDaysAgo?: number;
  want?: number;
  have?: number;
}

export interface DataResult {
  items: Item[];
  source: 'api' | 'mock';
  error?: string;
}

export interface Filters {
  query: string;
  category: Category | 'All';
  variant: Variant;
  trend: Trend | 'all';
  rarity: string;
  sort: SortKey;
}
