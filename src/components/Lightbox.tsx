import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ImageAsset } from '../data/galerie';

export interface LightboxSlide {
  id: string;
  title: string;
  asset: ImageAsset;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

/**
 * Visionneuse accessible : Échap, flèches clavier, balayage tactile.
 * Conçue pour que chaque diapositive tienne intégralement à l'écran sans débordement ni texte coupé.
 */
export function Lightbox({ slides, activeIndex, onClose, onSelect }: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const total = slides.length;

  const goPrev = () => {
    if (activeIndex === null || total < 2) return;
    onSelect((activeIndex - 1 + total) % total);
  };

  const goNext = () => {
    if (activeIndex === null || total < 2) return;
    onSelect((activeIndex + 1) % total);
  };

  useEffect(() => {
    if (!isOpen) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && activeIndex !== null && total > 1) {
        onSelect((activeIndex - 1 + total) % total);
      }
      if (e.key === 'ArrowRight' && activeIndex !== null && total > 1) {
        onSelect((activeIndex + 1) % total);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, total, onClose, onSelect]);

  if (!isOpen || activeIndex === null) return null;

  const slide = slides[activeIndex];

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45) {
      if (dx > 0) goPrev();
      else goNext();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.title}
      className="fixed inset-0 z-50 bg-[var(--brun)]/90 flex flex-col items-center justify-between p-3 sm:p-5 overflow-hidden fade-transition"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Barre supérieure compacte */}
      <div className="w-full max-w-[1040px] flex items-center justify-between gap-3 shrink-0 text-[var(--ivoire)]">
        <div className="min-w-0">
          <p
            className="text-[1.05rem] sm:text-[1.15rem] truncate"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {slide.title}
          </p>
          {total > 1 && (
            <p className="text-[0.78rem] text-[var(--beige)] tabular-nums">
              {activeIndex + 1} / {total}
            </p>
          )}
        </div>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer la visionneuse"
          className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[var(--ivoire)]/15 text-[var(--ivoire)] hover:bg-[var(--ivoire)]/25 transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Zone centrale strictement contenue dans la fenêtre */}
      <div className="relative flex items-center justify-center w-full max-w-[1100px] flex-1 min-h-0 min-w-0 py-2 overflow-hidden">
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Photo précédente"
            className="hidden sm:inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[var(--ivoire)]/15 text-[var(--ivoire)] hover:bg-[var(--ivoire)]/25 transition-colors mr-3 shrink-0 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div className="flex items-center justify-center w-full h-full min-h-0 min-w-0 overflow-hidden">
          <img
            src={slide.asset.src}
            alt={slide.asset.alt}
            width={slide.asset.width}
            height={slide.asset.height}
            className="block rounded-[10px] shadow-2xl object-contain bg-[var(--creme)] max-w-full max-h-full"
            style={{
              maxWidth: `min(${slide.asset.width}px, 100%)`,
              maxHeight: `min(${slide.asset.height}px, 100%)`,
              width: 'auto',
              height: 'auto',
            }}
          />
        </div>

        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Photo suivante"
            className="hidden sm:inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[var(--ivoire)]/15 text-[var(--ivoire)] hover:bg-[var(--ivoire)]/25 transition-colors ml-3 shrink-0 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Navigation mobile compacte */}
      {total > 1 ? (
        <div className="sm:hidden flex items-center justify-center gap-4 pt-1 shrink-0">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Photo précédente"
            className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[var(--ivoire)]/15 text-[var(--ivoire)] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Photo suivante"
            className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[var(--ivoire)]/15 text-[var(--ivoire)] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="h-1 shrink-0" aria-hidden="true" />
      )}
    </div>
  );
}
