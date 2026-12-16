import { useState } from 'react';
import { SORTS, TRENDS, VARIANTS } from '../data/options';
import type { Filters, SortKey, Trend } from '../types';
import { SearchBar } from './SearchBar';
import { SegmentedControl } from './SegmentedControl';

interface Props {
  filters: Filters;
  rarities: string[];
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
}

export function Toolbar({ filters, rarities, onChange, onReset }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <div className="toolbar">
      <SegmentedControl label="Variant" value={filters.variant} options={VARIANTS} onChange={(variant) => onChange({ variant })} />
      <SearchBar
        query={filters.query}
        category={filters.category}
        onQuery={(query) => onChange({ query })}
        onCategory={(category) => onChange({ category })}
      />
      <button type="button" className="btn" aria-expanded={open} aria-controls="filter-panel" onClick={() => setOpen((o) => !o)}>
        ⚙ Filters
      </button>
      <label className="sr-only" htmlFor="trend-select">Trend</label>
      <select id="trend-select" className="select" value={filters.trend} onChange={(e) => onChange({ trend: e.target.value as Trend | 'all' })}>
        <option value="all">Trend: any</option>
        {TRENDS.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>
      <label className="sr-only" htmlFor="sort-select">Sort</label>
      <select id="sort-select" className="select" value={filters.sort} onChange={(e) => onChange({ sort: e.target.value as SortKey })}>
        {SORTS.map(([id, label]) => <option key={id} value={id}>Sort: {label}</option>)}
      </select>
      {open && (
        <div id="filter-panel" className="panel">
          <label>
            Rarity{' '}
            <select className="select" value={filters.rarity} onChange={(e) => onChange({ rarity: e.target.value })}>
              <option value="All">All</option>
              {rarities.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </label>
          <button type="button" className="btn" onClick={onReset}>Reset all filters</button>
        </div>
      )}
    </div>
  );
}
