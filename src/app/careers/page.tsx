import type { Metadata } from 'next';
import { Wrench, PenTool, Headset, Heart, GraduationCap, Sparkles } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { CareersBand } from '@/components/sections/CareersBand';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Join the SmartAura team. We are always looking for talented installers, designers, and support specialists across the GTA.',
};

const roles = [
  {
    icon: Wrench,
    title: 'Smart Home Installer',
    body: 'Deliver flawless, discreet installations of security and automation systems across the GTA.',
  },
  {
    icon: PenTool,
    title: 'Systems Designer',
    body: 'Design cohesive smart-home ecosystems that balance performance, reliability, and beauty.',
  },
  {
    icon: Headset,
    title: 'Support Specialist',
    body: 'Be the friendly expert behind our VIP support — keeping every client system optimized.',
  },
];

const perks = [
  { icon: GraduationCap, title: 'Certifications', body: 'Sponsored training with Control4, Lutron, and Crestron.' },
  { icon: Heart, title: 'VIP Culture', body: 'A craft-obsessed team that treats colleagues like clients.' },
  { icon: Sparkles, title: 'Cutting-Edge Work', body: 'Hands-on with the latest in AI, Matter, and automation tech.' },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        kicker="Careers"
        index="00"
        title="Join the SmartAura team."
        description="We are always looking for talented installers, designers, and support specialists. Let's build the future together."
        image="installer"
      />

      {/* Open roles */}
      <section className="border-t border-hairline">
        <div className="container-px py-20 sm:py-28">
          <SectionHeading
            index="01"
            kicker="Open Positions"
            title="Roles we're hiring for"
            description="Don't see a perfect fit? We'd still love to hear from you — reach out and tell us what you do best."
          />
          <RevealGroup className="mt-14 grid grid-cols-1 gap-px overflow-hidden border-y border-hairline bg-hairline md:grid-cols-3">
            {roles.map((r) => {
              const Icon = r.icon;
              return (
                <RevealItem key={r.title} className="bg-bone">
                  <div className="flex h-full flex-col gap-4 px-2 py-10 sm:px-8">
                    <Icon className="h-7 w-7 text-accent" strokeWidth={1.25} aria-hidden />
                    <h3 className="font-display text-xl font-medium text-ink">{r.title}</h3>
                    <p className="max-w-prose text-pretty leading-relaxed text-muted">{r.body}</p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>

          {/* Perks */}
          <RevealGroup className="mt-px grid grid-cols-1 gap-px overflow-hidden border-b border-hairline bg-hairline sm:grid-cols-3">
            {perks.map((p) => {
              const Icon = p.icon;
              return (
                <RevealItem key={p.title} className="bg-greige">
                  <div className="flex items-start gap-4 px-2 py-8 sm:px-8">
                    <Icon className="h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
                    <div>
                      <h3 className="font-display font-medium text-ink">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{p.body}</p>
                    </div>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      <CareersBand
        kicker="We're Hiring"
        title="Ready to build the future with us?"
        body="Send us your details and tell us about your experience. We review every application personally."
        ctaLabel="View Open Positions"
        ctaHref="/contact"
        image="designer"
      />

      {/* TODO: Replace static roles above with real job listings when available. */}
    </>
  );
}
