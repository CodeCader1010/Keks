export type Tab = 'all' | 'favorites';

interface Props {
  tab: Tab;
  onTab: (tab: Tab) => void;
  count: number;
  favoriteCount: number;
  source?: 'api' | 'mock';
}

export function Header({ tab, onTab, count, favoriteCount, source }: Props) {
  return (
    <header className="container">
      <div className="header">
        <div className="brand">PS99<span>Values</span></div>
        <p className="meta" role="status">
          {count} items{source ? ` · ${source === 'api' ? 'Live data' : 'Mock data'}` : ''}
        </p>
      </div>
      <div className="tabs" role="tablist" aria-label="Value list views">
        <button type="button" role="tab" className="tab" aria-selected={tab === 'all'} onClick={() => onTab('all')}>
          All values
        </button>
        <button type="button" role="tab" className="tab" aria-selected={tab === 'favorites'} onClick={() => onTab('favorites')}>
          Favorites ({favoriteCount})
        </button>
      </div>
    </header>
  );
}
