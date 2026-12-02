import manifest from '../content/image-manifest.json';

type ManifestEntry = { w: number; h: number; widths: number[] };
const manifestMap = manifest as Record<string, ManifestEntry>;

interface ResponsiveImageProps {
  base: string;
  alt: string;
  sizes: string;
  focal?: string;
  priority?: boolean;
  className?: string;
}

export function ResponsiveImage({
  base,
  alt,
  sizes,
  focal = '50% 50%',
  priority = false,
  className = '',
}: ResponsiveImageProps) {
  const entry = manifestMap[base];
  if (!entry) return null;

  const webpSrcSet = entry.widths.map((w) => `${base.replace(/^\//, '')}-${w}.webp ${w}w`).join(', ');
  const jpgSrcSet = entry.widths.map((w) => `${base.replace(/^\//, '')}-${w}.jpg ${w}w`).join(', ');
  const maxW = entry.widths[entry.widths.length - 1];

  return (
    <picture className={`block h-full w-full ${className}`}>
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={`${base.replace(/^\//, '')}-${maxW}.jpg`}
        srcSet={jpgSrcSet}
        sizes={sizes}
        alt={alt}
        width={entry.w}
        height={entry.h}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        style={{ objectPosition: focal }}
        className="h-full w-full object-cover"
      />
    </picture>
  );
}
