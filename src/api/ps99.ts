import { MOCK_ITEMS } from '../data/mock';
import type { Category, DataResult, Item } from '../types';

/** Configuration comes from .env (see .env.example). Endpoint paths live only in this file. */
const BASE = (import.meta.env.VITE_PS99_API_BASE_URL as string | undefined)?.trim().replace(/\/$/, '');
const FORCE_MOCK = import.meta.env.VITE_USE_MOCK_DATA === 'true';
const RAP_PATH = '/rap'; // Big Games API RAP listing; confirm against the official docs

interface RapRow {
  category: string;
  configData: { id: string; pt?: number; sh?: boolean };
  value: number;
}

const CATEGORY: Record<string, Category> = { Pet: 'Pets', Egg: 'Eggs', Charm: 'Charms', Enchant: 'Enchants' };
const VARIANT = ['normal', 'golden', 'rainbow'] as const;

function mapRap(rows: RapRow[]): Item[] {
  const byId = new Map<string, Item>();
  for (const { category, configData: c, value } of rows) {
    const cat = CATEGORY[category];
    if (!cat || !c?.id || c.sh) continue; // skip unknown categories and shiny rows
    const id = `${cat}:${c.id}`;
    const item = byId.get(id) ?? { id, name: c.id, category: cat, values: { normal: 0, golden: 0, rainbow: 0 } };
    item.values[VARIANT[c.pt ?? 0] ?? 'normal'] = value;
    byId.set(id, item);
  }
  return [...byId.values()];
}

/** Resolves with live data, or with labeled mock data (plus an error message) if the API is unavailable. */
export async function fetchItems(signal?: AbortSignal): Promise<DataResult> {
  if (FORCE_MOCK || !BASE) return { items: MOCK_ITEMS, source: 'mock' };
  try {
    const res = await fetch(`${BASE}${RAP_PATH}`, { signal });
    if (!res.ok) throw new Error(`API responded with status ${res.status}`);
    const json = await res.json();
    if (!Array.isArray(json?.data)) throw new Error('Unexpected API response format');
    const items = mapRap(json.data as RapRow[]);
    if (!items.length) throw new Error('API returned no items');
    return { items, source: 'api' };
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e;
    return { items: MOCK_ITEMS, source: 'mock', error: (e as Error).message };
  }
}
