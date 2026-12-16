import { CATEGORIES } from '../data/options';
import type { Category } from '../types';

interface Props {
  query: string;
  category: Category | 'All';
  onQuery: (value: string) => void;
  onCategory: (value: Category | 'All') => void;
}

export function SearchBar({ query, category, onQuery, onCategory }: Props) {
  return (
    <div className="search" role="search">
      <span aria-hidden="true">🔍</span>
      <label className="sr-only" htmlFor="search-input">Search items by name or category</label>
      <input
        id="search-input"
        type="search"
        value={query}
        placeholder="Search pets, eggs, charms…"
        autoComplete="off"
        onChange={(e) => onQuery(e.target.value)}
      />
      <label className="sr-only" htmlFor="category-select">Category</label>
      <select id="category-select" className="select" value={category} onChange={(e) => onCategory(e.target.value as Category | 'All')}>
        <option value="All">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c.id} value={c.id}>{c.icon} {c.id}</option>
        ))}
      </select>
    </div>
  );
}
