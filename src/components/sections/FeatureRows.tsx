'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { images, getImageUrl, blurDataURL, type ImageKey } from '@/data/images';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

export interface FeatureRowData {
  index: string;
  kicker: string;
  title: string;
  body: string;
  bullets: string[];
  image: ImageKey;
  href?: string;
  cta?: string;
}

/** A single alternating image/text row with a subtle image parallax. */
function FeatureRow({ row, reverse }: { row: FeatureRowData; reverse: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const img = images[row.image];

  return (
    <div
      ref={ref}
      className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
    >
      {/* Image */}
      <div className={cn('relative', reverse && 'lg:order-2')}>
        <div className="photo aspect-[4/5] w-full sm:aspect-[3/2] lg:aspect-[4/5]">
          <motion.div style={{ y }} className="absolute inset-0 -top-[5%] h-[110%]">
            <Image
              src={getImageUrl(img, 1200)}
              alt={img.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL={blurDataURL}
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>

      {/* Text */}
      <Reveal className={cn(reverse && 'lg:order-1')}>
        <span className="kicker">
          <span className="section-index text-muted">{row.index}</span>
          <span className="h-px w-5 bg-accent/50" aria-hidden />
          {row.kicker}
        </span>
        <h3 className="mt-5 font-display text-[1.9rem] font-medium leading-[1.1] tracking-tight text-ink sm:text-[2.25rem]">
          {row.title}
        </h3>
        <p className="mt-4 max-w-prose text-pretty leading-relaxed text-muted">{row.body}</p>
        <ul className="mt-7 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {row.bullets.map((b) => (
            <li key={b} className="flex items-center gap-3 text-[0.95rem] text-ink/80">
              <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={2} aria-hidden />
              {b}
            </li>
          ))}
        </ul>
        {row.href && row.cta && (
          <Link href={row.href} className="link-underline mt-8 text-sm font-medium">
            {row.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        )}
      </Reveal>
    </div>
  );
}

/** Stack of alternating feature rows. */
export function FeatureRows({ rows }: { rows: FeatureRowData[] }) {
  return (
    <div className="flex flex-col gap-20 sm:gap-28">
      {rows.map((row, i) => (
        <FeatureRow key={row.title} row={row} reverse={i % 2 === 1} />
      ))}
    </div>
  );
}
