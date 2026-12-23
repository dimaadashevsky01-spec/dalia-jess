import { useState } from 'react';
import type { ImageAsset } from '../data/galerie';

interface ResponsiveImageProps {
  asset: ImageAsset;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fit?: 'cover' | 'contain';
}

export function ResponsiveImage({
  asset,
  sizes,
  className = '',
  imgClassName = '',
  priority = false,
  fit = 'cover',
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    <picture className={className}>
      {asset.webpSrcSet && (
        <source type="image/webp" srcSet={asset.webpSrcSet} sizes={sizes} />
      )}
      <img
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onError={() => setFailed(true)}
        className={`${fit === 'cover' ? 'object-cover' : 'object-contain'} ${imgClassName}`}
        style={{
          objectPosition: asset.objectPosition,
        }}
      />
    </picture>
  );
}

interface OptionalImageProps {
  src: string;
  alt: string;
  enabled: boolean;
  className?: string;
  fallback: React.ReactNode;
}

/**
 * Affiche un emplacement photo optionnel (ex. pedicure.jpg, massage.jpg, logo.png)
 * uniquement si le fichier existe dans public/images/. Sinon affiche la composition botanique prévue.
 */
export function OptionalImage({
  src,
  alt,
  enabled,
  className = '',
  fallback,
}: OptionalImageProps) {
  const [missing, setMissing] = useState(false);

  if (!enabled || missing) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setMissing(true)}
      className={className}
    />
  );
}
