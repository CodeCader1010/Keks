import { useMemo, useState } from 'react';
import { Header, type Tab } from '../components/Header';
import { ItemCard } from '../components/ItemCard';
import { SkeletonCard } from '../components/SkeletonCard';
import { StatusBanner } from '../components/StatusBanner';
import { Toolbar } from '../components/Toolbar';
import { useFavorites } from '../hooks/useFavorites';
import { useItems } from '../hooks/useItems';
import type { Filters } from '../types';
import { applyFilters, DEFAULT_FILTERS } from '../utils/filter';

export function ValuesPage() {
  const { data, loading, reload } = useItems();
  const favorites = useFavorites();
  const [tab, setTab] = useState<Tab>('all');
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);

  const items = data?.items ?? [];
  const rarities = useMemo(() => [...new Set(items.map((i) => i.rarity).filter((r): r is string => !!r))], [items]);
  const results = useMemo(
    () => applyFilters(items, filters, tab === 'favorites' ? favorites.ids : undefined),
    [items, filters, tab, favorites.ids],
  );
  const patch = (p: Partial<Filters>) => setFilters((f) => ({ ...f, ...p }));
  const reset = () => setFilters(DEFAULT_FILTERS);

  return (
    <>
      <Header tab={tab} onTab={setTab} count={results.length} favoriteCount={favorites.ids.length} source={data?.source} />
      <main className="container" id="main">
        <Toolbar filters={filters} rarities={rarities} onChange={patch} onReset={reset} />
        {data && <StatusBanner source={data.source} error={data.error} onRetry={reload} />}
        <ul className="grid" aria-label="Items" aria-busy={loading}>
          {loading
            ? Array.from({ length: 10 }, (_, i) => <SkeletonCard key={i} />)
            : results.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  variant={filters.variant}
                  favorite={favorites.ids.includes(item.id)}
                  onToggleFavorite={favorites.toggle}
                />
              ))}
        </ul>
        {!loading && results.length === 0 && (
          <p className="empty" role="status">
            {tab === 'favorites' && favorites.ids.length === 0
              ? 'No favorites yet. Tap the heart on any item to save it here.'
              : 'No items match your search. '}
            {(tab === 'all' || favorites.ids.length > 0) && (
              <button type="button" className="btn" onClick={reset}>Reset filters</button>
            )}
          </p>
        )}
      </main>
    </>
  );
}
