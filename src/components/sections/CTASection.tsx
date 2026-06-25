import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

interface CTASectionProps {
  kicker?: string;
  title: ReactNode;
  body: string;
  ctaLabel: string;
  ctaHref: string;
}

/**
 * Quiet editorial CTA: hairline-framed band on greige, left-aligned with the
 * heading and supporting copy on the left and the action on the right.
 */
export function CTASection({ kicker = 'Free Consultation', title, body, ctaLabel, ctaHref }: CTASectionProps) {
  return (
    <section className="container-px py-20 sm:py-28">
      <Reveal className="grid items-end gap-8 border-t border-hairline pt-12 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-8">
          <span className="kicker">{kicker}</span>
          <h2 className="mt-5 max-w-2xl font-display text-[2rem] font-medium leading-[1.1] tracking-tight text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 max-w-prose text-pretty leading-relaxed text-muted">{body}</p>
        </div>
        <div className="md:col-span-4 md:flex md:justify-end">
          <Button href={ctaHref} size="lg" arrow>
            {ctaLabel}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
