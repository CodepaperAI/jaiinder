import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/CTASection';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { faqs } from '@/data/faqs';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers about service areas, certified brands, AI cameras, Wi-Fi & cell signal boosting, VIP support, and getting a free quote from SmartAura.',
};

export default function FaqPage() {
  // JSON-LD structured data for rich results.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        kicker="FAQ"
        index="00"
        title="Questions, answered."
        description="Everything you need to know about working with SmartAura. Can't find your answer? Reach out — we're happy to help."
      />

      <section className="container-px py-8 sm:py-12">
        <FaqAccordion />
      </section>

      <CTASection
        kicker="Still curious?"
        title="Let's talk about your home."
        body="Book a free consultation and get tailored answers from a certified SmartAura specialist."
        ctaLabel="Get a Free Quote"
        ctaHref="/contact"
      />
    </>
  );
}
