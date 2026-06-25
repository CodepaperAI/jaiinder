import { Award, MapPin, Layers } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RevealGroup, RevealItem } from '@/components/ui/Reveal';

const reasons = [
  {
    icon: Award,
    title: 'Certified Professionals',
    body: 'Technicians hold certifications from Control4, Lutron, and Crestron.',
  },
  {
    icon: Layers,
    title: 'Design-Led Integration',
    body: 'We design cohesive ecosystems where security, automation, and entertainment work as one — not one-off gadget installs.',
  },
  {
    icon: MapPin,
    title: 'Local Presence',
    body: 'Based in Brampton, serving the entire GTA with fast response times.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-t border-hairline bg-greige">
      <div className="container-px py-20 sm:py-28">
        <SectionHeading
          index="04"
          kicker="Why SmartAura"
          title="A design-led integrator, not a camera installer."
          description="We don't just install gadgets — we design integrated ecosystems backed by certified expertise and VIP support."
        />

        <RevealGroup className="mt-16 grid grid-cols-1 gap-px overflow-hidden border-y border-hairline bg-hairline md:grid-cols-3">
          {reasons.map((r) => {
            const Icon = r.icon;
            return (
              <RevealItem key={r.title} className="bg-greige">
                <div className="flex h-full flex-col gap-4 px-2 py-10 sm:px-8">
                  <Icon className="h-7 w-7 text-accent" strokeWidth={1.25} aria-hidden />
                  <h3 className="font-display text-xl font-medium text-ink">{r.title}</h3>
                  <p className="max-w-prose text-pretty leading-relaxed text-muted">{r.body}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
