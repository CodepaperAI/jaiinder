'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { site } from '@/data/site';
import { images, getImageUrl, blurDataURL } from '@/data/images';
import { easeOut } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

/**
 * Full-bleed photographic hero (Option A). A warm interior fills the frame; a
 * gradient scrim at the bottom-left carries a left-aligned kicker, headline,
 * sub-copy, one primary button and one quiet text link. Subtle image parallax.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  // Subtle parallax — the image drifts slower than the page.
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const img = images.heroLiving;

  return (
    <section ref={ref} className="relative h-[86svh] min-h-[560px] w-full overflow-hidden">
      <motion.div style={{ y: imageY }} className="absolute inset-0 -top-[6%] h-[112%]">
        <div className="photo h-full w-full">
          <Image
            src={getImageUrl(img, 2000, 72)}
            alt={img.alt}
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            blurDataURL={blurDataURL}
            className="object-cover"
          />
        </div>
      </motion.div>

      {/* Scrim: darker bottom-left for legibility, fading up and right */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-tr from-ink/80 via-ink/35 to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent"
      />

      <div className="container-px relative flex h-full flex-col justify-end pb-14 sm:pb-20">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-bone/85"
          >
            <span className="h-px w-7 bg-bone/50" aria-hidden />
            Smart Home & Security Integration
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.8, ease: easeOut }}
            className="mt-5 max-w-xl font-display text-[2.6rem] font-medium leading-[1.04] tracking-tight text-bone sm:text-6xl"
          >
            {site.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18, duration: 0.7, ease: easeOut }}
            className="mt-5 max-w-xl text-pretty text-[1.02rem] leading-relaxed text-bone/80"
          >
            {site.heroSub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.7, ease: easeOut }}
            className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <Button href="/contact" size="lg" arrow>
              Get a Free Quote
            </Button>
            <Link className="text-sm font-medium text-bone link-underline" href="/security-solutions">
              Explore Solutions
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
