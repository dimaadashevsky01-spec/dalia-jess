import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import type { ImageAsset } from '../data/galerie';
import { ResponsiveImage } from './ResponsiveImage';

interface BeforeAfterSliderProps {
  before: ImageAsset;
  after: ImageAsset;
  title: string;
  sizes: string;
}

/**
 * Curseur avant/après accessible (clavier + tactile + souris).
 * Activé uniquement pour les paires marquées `aligned: true` dans src/data/galerie.ts.
 */
export function BeforeAfterSlider({
  before,
  after,
  title,
  sizes,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, raw));
    setPosition(Math.round(clamped * 10) / 10);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer already released
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative w-full min-w-0 overflow-hidden rounded-[14px] border border-[var(--beige)] select-none touch-none bg-[var(--creme)]"
      style={{
        aspectRatio: `${after.width} / ${after.height}`,
        maxWidth: `min(${after.maxDisplayWidth}px, 100%)`,
      }}
    >
      {/* Image Après (fond) */}
      <ResponsiveImage
        asset={after}
        sizes={sizes}
        className="absolute inset-0 block w-full h-full"
        imgClassName="w-full h-full"
      />

      {/* Image Avant (masquée selon position) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <ResponsiveImage
          asset={before}
          sizes={sizes}
          className="absolute inset-0 block w-full h-full"
          imgClassName="w-full h-full"
        />
      </div>

      {/* Ligne et poignée interactive */}
      <div
        className="absolute top-0 bottom-0 w-px bg-white/95 shadow-[0_0_8px_rgba(67,48,42,0.45)] pointer-events-none"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      />

      <div
        role="slider"
        tabIndex={0}
        aria-label={`Comparer avant et après : ${title}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44px] h-[44px] rounded-full bg-[var(--ivoire)] border border-[var(--cuivre)] shadow-[var(--ombre-carte)] flex items-center justify-center text-[var(--brun)] cursor-ew-resize"
        style={{ left: `${position}%` }}
      >
        <MoveHorizontal className="w-4 h-4" aria-hidden="true" />
      </div>
    </div>
  );
}
