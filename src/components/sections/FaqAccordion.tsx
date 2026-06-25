'use client';

import { Accordion } from '@/components/ui/Accordion';
import { Reveal } from '@/components/ui/Reveal';
import { faqs } from '@/data/faqs';

/**
 * Client boundary for the FAQ list. Keeping the Accordion import inside a
 * client component (rather than passing it as children from the server page)
 * avoids an RSC bundler manifest issue during static prerendering.
 */
export function FaqAccordion() {
  return (
    <Reveal className="max-w-3xl">
      <Accordion items={faqs} />
    </Reveal>
  );
}
