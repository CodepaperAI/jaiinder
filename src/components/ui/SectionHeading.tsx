import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  kicker?: string;
  /** Editorial index, e.g. "01". Rendered before the kicker as "01 —". */
  index?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  as?: 'h1' | 'h2';
}

/**
 * Editorial section heading: small letter-spaced kicker (optionally prefixed
 * with a section number), a confident left-aligned serif title, and muted
 * supporting copy. Solid color — no gradient headlines.
 */
export function SectionHeading({
  kicker,
  index,
  title,
  description,
  align = 'left',
  className,
  as = 'h2',
}: SectionHeadingProps) {
  const Tag = as;
  return (
    <Reveal
      className={cn(
        'flex max-w-2xl flex-col gap-5',
        align === 'center' && 'mx-auto items-center text-center',
        className,
      )}
    >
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
      <Tag className="font-display text-[2rem] font-medium leading-[1.08] tracking-tight text-balance text-ink sm:text-4xl md:text-[2.85rem]">
        {title}
      </Tag>
      {description && (
        <p className="max-w-prose text-pretty text-[1.05rem] leading-relaxed text-muted">
          {description}
        </p>
      )}
    </Reveal>
  );
}
