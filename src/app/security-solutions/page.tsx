import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { FeatureRows, type FeatureRowData } from '@/components/sections/FeatureRows';
import { CTASection } from '@/components/sections/CTASection';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Security Solutions',
  description:
    'AI-powered security cameras, alarm systems, video doorbells, smart locks, sensors, and Wi-Fi & cell signal optimization — professionally installed across the GTA.',
};

const rows: FeatureRowData[] = [
  {
    index: '01',
    kicker: 'AI Cameras & Alarms',
    title: 'Security that thinks ahead.',
    body: 'AI-powered cameras distinguish people, vehicles, and packages from harmless motion, while professionally monitored alarm systems and video doorbells keep you connected from anywhere — all controlled from a single app.',
    bullets: ['AI security cameras', 'Alarm systems', 'Video doorbells', 'Two-way audio'],
    image: 'cameras',
  },
  {
    index: '02',
    kicker: 'Connectivity',
    title: 'Coverage you never think about.',
    body: 'Enterprise-grade mesh Wi-Fi and cell signal booster solutions eliminate dead zones, so every camera, sensor, and stream performs flawlessly throughout your home and property.',
    bullets: ['Mesh Wi-Fi', 'Cell signal boosters', 'Network security', 'Signal extenders'],
    image: 'router',
  },
];

const offerings = [
  'AI-powered security cameras',
  'Alarm systems',
  'Video doorbells',
  'Wi-Fi optimization',
  'Cell signal boosters',
];

export default function SecuritySolutionsPage() {
  return (
    <>
      <PageHero
        kicker="Security Solutions"
        index="00"
        title="Intelligent protection, beautifully integrated."
        description="From AI cameras and alarm systems to video doorbells, smart locks, and rock-solid connectivity — we secure your home as one cohesive ecosystem."
        image="smartLock"
      />

      {/* Spotlight rows */}
      <section className="border-t border-hairline bg-bone">
        <div className="container-px py-20 sm:py-28">
          <FeatureRows rows={rows} />
        </div>
      </section>

      {/* Offerings list */}
      <section className="border-t border-hairline bg-greige">
        <div className="container-px py-16 sm:py-20">
          <Reveal>
            <span className="kicker">Also Offered</span>
            <ul className="mt-8 flex flex-col border-t border-hairline">
              {offerings.map((o, i) => (
                <li
                  key={o}
                  className="flex items-baseline gap-5 border-b border-hairline py-5 font-display text-xl font-medium tracking-tight text-ink sm:text-2xl"
                >
                  <span className="section-index text-sm font-sans text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Full security service grid */}
      <section className="border-t border-hairline">
        <div className="container-px py-20 sm:py-28">
          <SectionHeading
            index="03"
            kicker="Our Security Services"
            title="Comprehensive security integration"
            description="Every layer of protection, designed to work together and controlled from a single platform."
          />
          <div className="mt-14">
            <ServicesGrid filter="security" />
          </div>
        </div>
      </section>

      <CTASection
        title="Secure your home the smart way."
        body="Book a free assessment and we'll design a layered security ecosystem tailored to your property."
        ctaLabel="Get a Free Quote"
        ctaHref="/contact"
      />
    </>
  );
}
