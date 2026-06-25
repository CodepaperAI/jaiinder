import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { ContactForm } from '@/components/sections/ContactForm';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get a free quote from SmartAura Network Solutions. Visit us in Brampton, call +1 (647) 247-8864, or send a message — serving the entire GTA.',
};

const details = [
  { icon: MapPin, label: 'Address', value: site.address },
  { icon: Phone, label: 'Phone', value: site.phone, href: site.phoneHref },
  { icon: Mail, label: 'Email', value: site.email, href: site.emailHref },
  { icon: Clock, label: 'Support Hours', value: site.supportHours },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Get a Quote"
        index="00"
        title="Let's design your smart home."
        description="Tell us about your space and goals. A certified specialist will reach out within one business day to schedule your free consultation."
      />

      <section className="border-t border-hairline">
        <div className="container-px grid gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <h2 className="mb-8 font-display text-2xl font-medium tracking-tight text-ink">
              Send us a message
            </h2>
            <ContactForm />
          </Reveal>

          {/* Details + map */}
          <Reveal delay={0.1} className="flex flex-col gap-8 lg:col-span-5">
            <div>
              <h2 className="mb-6 font-display text-2xl font-medium tracking-tight text-ink">
                Get in touch
              </h2>
              <ul className="flex flex-col border-t border-hairline">
                {details.map((d) => {
                  const Icon = d.icon;
                  return (
                    <li key={d.label} className="flex items-start gap-4 border-b border-hairline py-4">
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden />
                      <div className="flex flex-col">
                        <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                          {d.label}
                        </span>
                        {d.href ? (
                          <a href={d.href} className="mt-0.5 text-ink transition-colors hover:text-accent-ink">
                            {d.value}
                          </a>
                        ) : (
                          <span className="mt-0.5 text-ink">{d.value}</span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Google Maps embed */}
            <div className="overflow-hidden rounded border border-hairline">
              <iframe
                title={`Map showing SmartAura at ${site.address}`}
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[4/3] w-full border-0 grayscale-[0.2]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
