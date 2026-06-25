import Image from 'next/image';
import { images, getImageUrl, blurDataURL, type ImageKey } from '@/data/images';
import { cn } from '@/lib/utils';

interface PhotoProps {
  /** Key into the curated image library. */
  src: ImageKey;
  /** Override alt text (defaults to the library's descriptive alt). */
  alt?: string;
  className?: string;
  /** Wrapper aspect ratio utility, e.g. 'aspect-[4/5]'. Ignored when `fill` is false and you size the wrapper yourself. */
  aspect?: string;
  /** Responsive sizes hint for next/image. */
  sizes?: string;
  /** LCP priority (use on the hero image only). */
  priority?: boolean;
  /** Requested source width for the Unsplash delivery URL. */
  width?: number;
}

/**
 * Consistent photographic element: a `.photo` wrapper (subtle warm treatment)
 * around a filled next/image with blur placeholder. The wrapper is positioned,
 * so size it via `aspect` or by constraining its container.
 */
export function Photo({
  src,
  alt,
  className,
  aspect,
  sizes = '100vw',
  priority = false,
  width = 1600,
}: PhotoProps) {
  const img = images[src];
  return (
    <div className={cn('photo', aspect, className)}>
      <Image
        src={getImageUrl(img, width)}
        alt={alt ?? img.alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={blurDataURL}
        className="object-cover"
      />
    </div>
  );
}
