import { Hero } from '@/components/sections/Hero';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { FeatureRows, type FeatureRowData } from '@/components/sections/FeatureRows';
import { CareersBand } from '@/components/sections/CareersBand';
import { CTASection } from '@/components/sections/CTASection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';

// Alternating spotlight rows — the editorial heart of the page.
const spotlights: FeatureRowData[] = [
  {
    index: '01',
    kicker: 'Smart Security',
    title: 'Protection that thinks before it alerts.',
    body: 'AI-powered cameras, alarm systems, and video doorbells that tell people from passing cars — fewer false alarms, more genuine peace of mind. Every device on one app, professionally installed and tuned.',
    bullets: ['AI security cameras', 'Alarm systems', 'Video doorbells', 'Smart locks & access'],
    image: 'cameras',
    href: '/security-solutions',
    cta: 'Explore Security Solutions',
  },
  {
    index: '02',
    kicker: 'Smart Climate',
    title: 'A home that holds the perfect temperature.',
    body: 'Intelligent thermostats and zoned controls learn your routine and adjust quietly in the background — comfortable rooms, lower bills, and air-quality awareness throughout the home.',
    bullets: ['Smart thermostats', 'AC controllers', 'Air quality sensors', 'Radiator valves'],
    image: 'bedroomDusk',
    href: '/smart-home-automation',
    cta: 'Explore Automation',
  },
  {
    index: '03',
    kicker: 'Networking',
    title: 'The quiet backbone everything depends on.',
    body: 'Enterprise-grade mesh Wi-Fi and cell signal boosters that erase dead zones — so cameras, streaming, and every smart device simply work, everywhere, all the time.',
    bullets: ['Mesh Wi-Fi systems', 'Cell signal boosters', 'Network security', 'Signal extenders'],
    image: 'networkRack',
    href: '/security-solutions',
    cta: 'Explore Connectivity',
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />

      {/* Services */}
      <section className="container-px py-20 sm:py-28">
        <SectionHeading
          index="01"
          kicker="What We Do"
          title="Our Smart Home Solutions"
          description="Comprehensive technology integration designed to elevate your everyday living experience through innovation and simplicity."
        />
        <div className="mt-14">
          <ServicesGrid filter="featured" />
        </div>
        <div className="mt-10">
          <Button href="/smart-home-automation" variant="link" arrow>
            View all solutions
          </Button>
        </div>
      </section>

      {/* Spotlight feature rows */}
      <section className="border-t border-hairline bg-bone">
        <div className="container-px py-20 sm:py-28">
          <SectionHeading
            index="02"
            kicker="In Focus"
            title="Where integration becomes experience."
            description="A closer look at three of the systems we design most — each one part of a single, cohesive home."
            className="mb-16 sm:mb-20"
          />
          <FeatureRows rows={spotlights} />
        </div>
      </section>

      <WhyChooseUs />

      <CareersBand
        title="Join the SmartAura Team"
        body="We are always looking for talented installers, designers, and support specialists. Let's build the future together."
        ctaLabel="View Open Positions"
        ctaHref="/contact"
      />

      <CTASection
        title="Ready to design the future of your home?"
        body="Tell us about your space and goals. Our certified specialists will craft a tailored plan — no pressure, just expert guidance."
        ctaLabel="Get a Free Quote"
        ctaHref="/contact"
      />
    </>
  );
}
