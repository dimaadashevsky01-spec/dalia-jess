import type { ImageAsset } from '../data/galerie';
import { ResponsiveImage } from './ResponsiveImage';

interface ComparisonPairProps {
  title: string;
  before: ImageAsset;
  after: ImageAsset;
  onOpenBefore: () => void;
  onOpenAfter: () => void;
}

/**
 * Composant unique Avant / Après : les deux photographies d'une même transformation
 * restent obligatoirement regroupées côte à côte dans le même bloc HTML (.comparison),
 * avec exactement la même hauteur, la même largeur, le même ratio et le même arrondi.
 */
export function ComparisonPair({
  title,
  before,
  after,
  onOpenBefore,
  onOpenAfter,
}: ComparisonPairProps) {
  const sharedRatio = `${before.width} / ${before.height}`;

  return (
    <div className="comparison" role="group" aria-label={`Comparaison avant et après : ${title}`}>
      <div className="comparison-image">
        <button
          type="button"
          onClick={onOpenBefore}
          className="comparison-frame photo-zoom-trigger"
          style={{ aspectRatio: sharedRatio }}
          aria-label={`Agrandir : ${title} — Avant`}
        >
          <ResponsiveImage
            asset={before}
            sizes="(max-width: 639px) 44vw, (max-width: 1023px) 40vw, 225px"
            className="block w-full h-full"
            imgClassName="w-full h-full photo-zoom"
          />
        </button>
        <span className="comparison-label">Avant</span>
      </div>

      <div className="comparison-image">
        <button
          type="button"
          onClick={onOpenAfter}
          className="comparison-frame photo-zoom-trigger"
          style={{ aspectRatio: sharedRatio }}
          aria-label={`Agrandir : ${title} — Après`}
        >
          <ResponsiveImage
            asset={after}
            sizes="(max-width: 639px) 44vw, (max-width: 1023px) 40vw, 225px"
            className="block w-full h-full"
            imgClassName="w-full h-full photo-zoom"
          />
        </button>
        <span className="comparison-label">Après</span>
      </div>
    </div>
  );
}
