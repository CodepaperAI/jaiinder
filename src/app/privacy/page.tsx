import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { Reveal } from '@/components/ui/Reveal';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How SmartAura Network Solutions collects, uses, and protects your personal information.',
};

const sections = [
  {
    heading: 'Information We Collect',
    body: 'We collect information you provide directly — such as your name, email, phone number, and project details — when you request a quote or contact us. We may also collect basic, anonymized analytics about how visitors use this website.',
  },
  {
    heading: 'How We Use Your Information',
    body: 'We use your information to respond to inquiries, schedule consultations, design and deliver your installation, and provide ongoing support. We do not sell your personal information.',
  },
  {
    heading: 'Data Security',
    body: 'We apply reasonable administrative, technical, and physical safeguards to protect your information. No method of transmission over the internet is fully secure, but we work to protect your data at every step.',
  },
  {
    heading: 'Cookies & Analytics',
    body: 'This site may use cookies and privacy-respecting analytics to understand traffic and improve the experience. You can control cookies through your browser settings.',
  },
  {
    heading: 'Your Choices',
    body: 'You may request access to, correction of, or deletion of your personal information at any time by contacting us using the details below.',
  },
  {
    heading: 'Contact Us',
    body: `Questions about this policy? Reach us at ${site.email} or ${site.phone}, or visit us at ${site.address}.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        kicker="Legal"
        index="00"
        title="Privacy Policy"
        description="Your privacy matters. This policy explains what we collect and how we use it."
      />

      <section className="border-t border-hairline">
        <div className="container-px py-12 sm:py-16">
          <Reveal className="max-w-3xl">
            <p className="mb-10 text-sm text-muted">Last updated: June 2026</p>
            <div className="flex flex-col gap-10">
              {sections.map((s) => (
                <div key={s.heading}>
                  <h2 className="mb-3 font-display text-xl font-medium text-ink">{s.heading}</h2>
                  <p className="max-w-prose text-pretty leading-relaxed text-muted">{s.body}</p>
                </div>
              ))}
            </div>
            {/* TODO: Have this placeholder policy reviewed by legal counsel before launch. */}
          </Reveal>
        </div>
      </section>
    </>
  );
}
