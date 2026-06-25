import Link from 'next/link';
import Image from 'next/image';
import { site, navLinks } from '@/data/site';

/** Deep charcoal, structured editorial footer. Bone text for AA contrast. */
export function Footer() {
  return (
    <footer className="bg-ink text-bone/80">
      <div className="container-px grid gap-12 py-16 md:grid-cols-12 md:py-20">
        {/* Brand */}
        <div className="flex flex-col gap-5 md:col-span-5">
          <Link
            href="/"
            aria-label="SmartAura — home"
            className="inline-flex items-center gap-2.5 text-bone"
          >
            <Image
              src="/smartaura-logo.svg"
              alt=""
              width={40}
              height={40}
              unoptimized
              className="h-10 w-10 rounded-md"
            />
            <span className="font-display text-[1.15rem] font-medium tracking-tight">SmartAura</span>
          </Link>
          <p className="max-w-sm text-pretty text-sm leading-relaxed text-bone/60">
            {site.brandLine}
          </p>
        </div>

        {/* Company */}
        <nav aria-label="Company" className="md:col-span-3">
          <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-bone/45">
            Company
          </h2>
          <ul className="flex flex-col gap-3 text-sm">
            {[
              { label: 'About Us', href: '/about' },
              { label: 'Careers', href: '/careers' },
              { label: 'FAQ', href: '/faq' },
              ...navLinks.filter(
                (l) => l.href.includes('solutions') || l.href.includes('automation'),
              ),
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-bone/70 transition-colors hover:text-bone">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="md:col-span-4">
          <h2 className="mb-5 text-xs font-medium uppercase tracking-[0.18em] text-bone/45">
            Contact
          </h2>
          <ul className="flex flex-col gap-3 text-sm text-bone/70">
            <li>{site.address}</li>
            <li>
              <a href={site.phoneHref} className="transition-colors hover:text-bone">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="transition-colors hover:text-bone">
                {site.email}
              </a>
            </li>
            <li className="text-bone/55">Support Hours: {site.supportHours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-bone/10">
        <div className="container-px flex flex-col items-start justify-between gap-3 py-6 text-xs text-bone/45 sm:flex-row sm:items-center">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <Link href="/privacy" className="transition-colors hover:text-bone">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
