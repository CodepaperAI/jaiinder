import type { Metadata, Viewport } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import './globals.css';
import { site } from '@/data/site';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageTransition } from '@/components/layout/PageTransition';

// Self-hosted via next/font — no render-blocking external requests.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Fraunces: refined high-contrast serif for editorial display headings.
const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  axes: ['opsz', 'SOFT'],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} — ${site.tagline}`,
    template: `%s · ${site.shortName}`,
  },
  description: site.heroSub,
  keywords: [
    'smart home',
    'home security',
    'home automation',
    'AI security cameras',
    'Control4',
    'Lutron',
    'Crestron',
    'Brampton',
    'GTA',
    'video doorbell',
    'Wi-Fi optimization',
  ],
  authors: [{ name: site.legalName }],
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: site.url,
    siteName: site.name,
    title: `${site.shortName} — ${site.tagline}`,
    description: site.heroSub,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.shortName} — ${site.tagline}`,
    description: site.heroSub,
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: '/smartaura-logo.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/smartaura-logo.svg' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#F4F7F9',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-bone"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Navbar />
          <div id="main">
            <PageTransition>{children}</PageTransition>
          </div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
