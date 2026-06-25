import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { FeatureRows, type FeatureRowData } from '@/components/sections/FeatureRows';
import { CTASection } from '@/components/sections/CTASection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Smart Home Automation',
  description:
    'Smart lighting, motorized shades, climate, whole-home audio/video, and Matter-based whole-space automation — designed and installed for the GTA.',
};

const steps = [
  {
    n: '01',
    title: 'Consult & Design',
    body: 'We learn how you live, audit your space, and design an ecosystem around your routines.',
  },
  {
    n: '02',
    title: 'Install & Integrate',
    body: 'Certified technicians install discreetly and integrate every device on one platform.',
  },
  {
    n: '03',
    title: 'Refine & Support',
    body: 'We fine-tune scenes and schedules, then back it all with dedicated VIP support.',
  },
];

const rows: FeatureRowData[] = [
  {
    index: '01',
    kicker: 'Smart Lighting',
    title: 'Light that follows the day.',
    body: 'Layered, automated lighting shifts with the hour and the moment — warm and low in the evening, bright and effortless when you need it. Set scenes once and let the home remember.',
    bullets: ['Smart bulbs', 'Smart dimmers', 'Motion lighting', 'LED accent strips'],
    image: 'kitchenPendants',
  },
  {
    index: '02',
    kicker: 'One Platform',
    title: 'Every system, one calm interface.',
    body: 'Lighting, shades, climate, audio, and video respond together from a single elegant control — built on open standards like Matter so your home keeps getting better over time.',
    bullets: ['Voice assistants', 'Smart hubs', 'Control displays', 'Matter integration'],
    image: 'smartHub',
  },
];

export default function SmartHomeAutomationPage() {
  return (
    <>
      <PageHero
        kicker="Smart Home Automation"
        index="00"
        title="One platform. Effortless living."
        description="Lighting, shades, climate, audio, and video — automated to respond to your day. Seamless control from a single, elegant interface."
        image="livingSage"
      />

      {/* Process */}
      <section className="border-t border-hairline">
        <div className="container-px py-20 sm:py-28">
          <SectionHeading
            index="01"
            kicker="How It Works"
            title="A design-led process"
            description="We design ecosystems, not one-off installs — a refined process from first conversation to lifelong support."
          />
          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border-y border-hairline bg-hairline md:grid-cols-3">
            {steps.map((s) => (
              <Reveal key={s.n} className="bg-bone">
                <div className="flex h-full flex-col px-2 py-10 sm:px-8">
                  <span className="font-display text-4xl font-medium text-accent/80">{s.n}</span>
                  <h3 className="mt-5 font-display text-xl font-medium text-ink">{s.title}</h3>
                  <p className="mt-2 max-w-prose text-pretty leading-relaxed text-muted">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Spotlight rows */}
      <section className="border-t border-hairline bg-bone">
        <div className="container-px py-20 sm:py-28">
          <FeatureRows rows={rows} />
        </div>
      </section>

      {/* Automation grid */}
      <section className="border-t border-hairline bg-greige">
        <div className="container-px py-20 sm:py-28">
          <SectionHeading
            index="02"
            kicker="Our Automation Services"
            title="Our Smart Home Solutions"
            description="Comprehensive technology integration designed to elevate your everyday living experience through innovation and simplicity."
          />
          <div className="mt-14">
            <ServicesGrid filter="automation" />
          </div>
        </div>
      </section>

      <CTASection
        title="Automate your everyday."
        body="Let's design a home that anticipates your needs. Book a free consultation with our specialists today."
        ctaLabel="Get a Free Quote"
        ctaHref="/contact"
      />
    </>
  );
}
