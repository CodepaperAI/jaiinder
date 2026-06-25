'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/data/services';
import { images, getImageUrl, blurDataURL } from '@/data/images';
import Image from 'next/image';
import { RevealItem } from './Reveal';

/**
 * Editorial service card: photo on top, a small index + kicker, title, a
 * one-line blurb, a tight bullet list, and a quiet "Explore →" link.
 * Hover gently scales the image and nudges the arrow. Hairline border.
 */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
  const img = images[service.image];
  const href = service.category === 'security' ? '/security-solutions' : '/smart-home-automation';
  const num = String(index + 1).padStart(2, '0');

  return (
    <RevealItem className="h-full">
      <Link
        href={href}
        className="group flex h-full flex-col bg-bone transition-colors duration-300 hover:bg-greige/50"
      >
        <div className="photo aspect-[16/11] w-full">
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={getImageUrl(img, 800)}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL={blurDataURL}
              className="object-cover"
            />
          </motion.div>
        </div>

        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-muted">
            <span className="section-index text-accent">{num}</span>
            <span className="h-px w-4 bg-hairline" aria-hidden />
            <span>{service.category === 'security' ? 'Security' : 'Automation'}</span>
          </div>

          <h3 className="font-display text-xl font-medium tracking-tight text-ink">
            {service.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted">{service.blurb}</p>

          <ul className="mt-1 flex flex-col gap-1.5">
            {service.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5 text-sm text-ink/75">
                <span className="h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                {b}
              </li>
            ))}
          </ul>

          <span className="link-underline mt-auto pt-3 text-sm font-medium group-hover:[&::after]:w-full">
            Explore
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 ease-editorial group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </div>
      </Link>
    </RevealItem>
  );
}
