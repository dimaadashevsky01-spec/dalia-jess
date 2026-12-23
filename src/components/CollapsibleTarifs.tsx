import { useId, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface CollapsibleTarifsProps {
  children: React.ReactNode;
  openLabel?: string;
  closeLabel?: string;
  defaultOpen?: boolean;
  className?: string;
}

/**
 * Affiche les tarifs à la demande pour garder chaque section épurée et compacte,
 * tout en conservant 100 % des tarifs officiels accessibles en un clic.
 */
export function CollapsibleTarifs({
  children,
  openLabel = 'Voir les tarifs',
  closeLabel = 'Masquer les tarifs',
  defaultOpen = false,
  className = '',
}: CollapsibleTarifsProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className={`min-w-0 ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        data-open-label={openLabel}
        data-close-label={closeLabel}
        className="link-editorial cursor-pointer"
      >
        <span>{open ? closeLabel : openLabel}</span>
        {open ? (
          <ChevronUp className="w-4 h-4 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
        )}
      </button>

      <div
        id={panelId}
        aria-hidden={!open}
        className={open ? 'mt-4 pt-4 border-t border-[var(--beige)] fade-transition min-w-0' : 'sr-panel-hidden'}
      >
        {children}
      </div>
    </div>
  );
}
