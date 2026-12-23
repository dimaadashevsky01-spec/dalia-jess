import type { TarifItem } from '../data/tarifs';
import { FloralDivider } from './BotanicalMotifs';

interface PriceListProps {
  title?: string;
  items: TarifItem[];
  columns?: 1 | 2;
  className?: string;
}

/**
 * Présentation des tarifs en « carte de restaurant » :
 * nom, points de conduite fins, prix aligné à droite en chiffres tabulaires.
 * Sur mobile, le nom passe à la ligne sans que le prix ne se détache.
 */
export function PriceList({
  title,
  items,
  columns = 1,
  className = '',
}: PriceListProps) {
  return (
    <div className={className}>
      {title && (
        <div className="mb-3">
          <h3 className="text-[1.35rem] font-semibold tracking-tight text-[var(--brun)]">
            {title}
          </h3>
          <FloralDivider className="mt-1.5 w-full max-w-[240px] h-auto" />
        </div>
      )}

      <ul
        className={`list-none p-0 m-0 ${
          columns === 2
            ? 'grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-0.5'
            : 'space-y-0.5'
        }`}
      >
        {items.map((item) => (
          <li key={item.name} className="tarif-row">
            <span className="tarif-label">{item.name}</span>
            <span className="tarif-leader" aria-hidden="true" />
            <span className="tarif-price">{item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
