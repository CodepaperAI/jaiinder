import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';
import { Photo } from '@/components/ui/Photo';
import type { ImageKey } from '@/data/images';

interface PageHeroProps {
  kicker?: string;
  index?: string;
  title: ReactNode;
  description?: ReactNode;
  image?: ImageKey;
  children?: ReactNode;
}

/**
 * Editorial split hero for inner pages: left column holds the kicker, heading,
 * copy and optional actions on bone; right column holds a tall photograph.
 * When no image is provided, the heading column spans full width.
 */
export function PageHero({ kicker, index, title, description, image, children }: PageHeroProps) {
  return (
    <section className="container-px pb-12 pt-28 sm:pt-36">
      <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={image ? 'lg:col-span-6' : 'lg:col-span-9'}>
          <Reveal>
            {(kicker || index) && (
              <span className="kicker">
                {index && (
                  <>
                    <span className="section-index text-muted">{index}</span>
                    <span className="h-px w-5 bg-accent/50" aria-hidden />
                  </>
                )}
                {kicker}
              </span>
            )}
            <h1 className="mt-5 font-display text-[2.5rem] font-medium leading-[1.05] tracking-tight text-balance text-ink sm:text-5xl md:text-[3.5rem]">
              {title}
            </h1>
            {description && (
              <p className="mt-6 max-w-prose text-pretty text-[1.05rem] leading-relaxed text-muted">
                {description}
              </p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </Reveal>
        </div>

        {image && (
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <Photo
                src={image}
                aspect="aspect-[4/3] lg:aspect-[5/4]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="rounded"
                priority
              />
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
