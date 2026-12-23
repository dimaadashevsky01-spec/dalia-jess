import { Phone } from 'lucide-react';
import { SITE_INFO } from '../data/site';

/**
 * Barre de contact discrète fixée en bas sur téléphone (< 1024px), respectant la safe-area.
 */
export function MobileCallBar() {
  return (
    <div
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[var(--ivoire)]/96 border-t border-[var(--beige)] px-4 pt-2"
      style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="grid grid-cols-2 divide-x divide-[var(--beige)]">
        <a
          href={SITE_INFO.phones.nailsAndThread.href}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] pr-2 text-[0.85rem] text-[var(--brun)] font-medium whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[var(--rose-fonce)] shrink-0" aria-hidden="true" />
          <span>{SITE_INFO.phones.nailsAndThread.shortLabel}</span>
        </a>
        <a
          href={SITE_INFO.phones.massageAndWax.href}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] pl-2 text-[0.85rem] text-[var(--brun)] font-medium whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[var(--rose-fonce)] shrink-0" aria-hidden="true" />
          <span>{SITE_INFO.phones.massageAndWax.shortLabel}</span>
        </a>
      </div>
    </div>
  );
}
