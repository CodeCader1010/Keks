import { CATEGORY_ICON, TREND_LABEL } from '../data/options';
import type { Item, Variant } from '../types';
import { formatValue, timeAgo } from '../utils/format';
import { DemandDots } from './DemandDots';

interface Props {
  item: Item;
  variant: Variant;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function ItemCard({ item, variant, favorite, onToggleFavorite }: Props) {
  const ratio = item.want && item.have ? item.want / item.have : 1;
  const tone = ratio > 1.2 ? 'hot' : ratio < 0.6 ? 'glut' : '';
  return (
    <li>
      <article className="card" aria-label={item.name}>
        <div className="thumb">
          <button
            type="button"
            className="fav"
            aria-pressed={favorite}
            aria-label={favorite ? `Remove ${item.name} from favorites` : `Add ${item.name} to favorites`}
            onClick={() => onToggleFavorite(item.id)}
          >
            {favorite ? '♥' : '♡'}
          </button>
          <span aria-hidden="true">{CATEGORY_ICON[item.category]}</span>
          {item.trend && <span className={`badge ${item.trend}`}>{TREND_LABEL[item.trend]}</span>}
        </div>
        <div className="card-body">
          <h3 className="name">{item.name}</h3>
          <p className="updated">{item.category}{item.rarity ? ` · ${item.rarity}` : ''}</p>
          <p className="value"><span className="gem" aria-hidden="true">◆</span>{formatValue(item.values[variant])}</p>
          {item.demand !== undefined && <DemandDots value={item.demand} />}
          {item.updatedDaysAgo !== undefined && <p className="updated">{timeAgo(item.updatedDaysAgo)}</p>}
        </div>
        {item.want !== undefined && item.have !== undefined && (
          <div className={`foot ${tone}`}>
            <span>{item.want.toLocaleString()} want</span>
            <span>{item.have.toLocaleString()} have</span>
          </div>
        )}
      </article>
    </li>
  );
}
