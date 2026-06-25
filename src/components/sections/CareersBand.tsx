'use client';

import Image from 'next/image';
import { images, getImageUrl, blurDataURL, type ImageKey } from '@/data/images';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

interface CareersBandProps {
  kicker?: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  image?: ImageKey;
}

/** Full-width photo band with a dark scrim and left-aligned white content. */
export function CareersBand({
  kicker = 'Careers',
  title,
  body,
  ctaLabel,
  ctaHref,
  image = 'installer',
}: CareersBandProps) {
  const img = images[image];
  return (
    <section className="relative overflow-hidden">
      <div className="photo absolute inset-0">
        <Image
          src={getImageUrl(img, 2000, 70)}
          alt={img.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={blurDataURL}
          className="object-cover"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/65 to-ink/30"
      />
      <div className="container-px relative py-24 sm:py-32">
        <Reveal className="max-w-xl">
          <span className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-bone/80">
            <span className="h-px w-7 bg-bone/50" aria-hidden />
            {kicker}
          </span>
          <h2 className="mt-5 font-display text-[2.1rem] font-medium leading-[1.08] tracking-tight text-bone sm:text-[2.75rem]">
            {title}
          </h2>
          <p className="mt-5 max-w-lg text-pretty leading-relaxed text-bone/80">{body}</p>
          <div className="mt-9">
            <Button href={ctaHref} variant="accent" size="lg" arrow>
              {ctaLabel}
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
