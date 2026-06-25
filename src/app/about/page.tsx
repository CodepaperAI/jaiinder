import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { CareersBand } from '@/components/sections/CareersBand';
import { FeatureRows, type FeatureRowData } from '@/components/sections/FeatureRows';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Photo } from '@/components/ui/Photo';
import { Reveal, RevealGroup, RevealItem } from '@/components/ui/Reveal';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'SmartAura Network Solutions transforms houses into intelligent homes through seamless, design-led technology integration across the GTA.',
};

const pillars = [
  {
    title: 'Our Mission',
    body: 'To simplify modern living through seamless technology integration, enhancing comfort and efficiency.',
  },
  {
    title: 'Our Team',
    body: 'A collective of certified engineers and designers passionate about the cutting edge of smart home tech.',
  },
  {
    title: 'Our Promise',
    body: "We don't just install gadgets; we design ecosystems. We stand by our work with VIP support.",
  },
  {
    title: 'Our Philosophy',
    body: 'Technology should be invisible, intuitive, and indispensable — quietly elevating how you live.',
  },
];

const story: FeatureRowData[] = [
  {
    index: '01',
    kicker: 'Design-led',
    title: 'We design ecosystems, not installs.',
    body: 'Most installers bolt on a few cameras. We start with how you live, then design a cohesive system where security, automation, and entertainment work as one — discreet, reliable, and beautiful.',
    bullets: ['Site assessment', 'System design', 'Discreet installation', 'Lifelong support'],
    image: 'designer',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Us"
        index="00"
        title="Transforming houses into intelligent homes."
        description="At SmartAura Network Solutions, we believe technology should be invisible, intuitive, and indispensable. We are dedicated to transforming houses into intelligent homes."
        image="livingWarm"
      />

      {/* Pillars */}
      <section className="border-t border-hairline">
        <div className="container-px py-20 sm:py-28">
          <SectionHeading
            index="01"
            kicker="What Drives Us"
            title="A studio built around craft and trust."
          />
          <RevealGroup className="mt-14 grid grid-cols-1 gap-px overflow-hidden border-y border-hairline bg-hairline sm:grid-cols-2">
            {pillars.map((p) => (
              <RevealItem key={p.title} className="bg-bone">
                <div className="flex h-full flex-col gap-3 px-2 py-10 sm:px-10">
                  <h2 className="font-display text-xl font-medium text-ink">{p.title}</h2>
                  <p className="max-w-prose text-pretty leading-relaxed text-muted">{p.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Story row */}
      <section className="border-t border-hairline bg-bone">
        <div className="container-px py-20 sm:py-28">
          <FeatureRows rows={story} />
        </div>
      </section>

      {/* Vision band */}
      <section className="border-t border-hairline bg-greige">
        <div className="container-px grid items-center gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <Photo src="homeExterior" aspect="aspect-[4/3]" sizes="(max-width: 1024px) 100vw, 42vw" className="rounded" />
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHeading
              index="02"
              kicker="Our Vision"
              title="Experience the future of living today."
              description={site.brandLine}
            />
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <CareersBand
        title="Join the SmartAura Team"
        body="We are always looking for talented installers, designers, and support specialists. Let's build the future together."
        ctaLabel="View Open Positions"
        ctaHref="/contact"
      />
    </>
  );
}
