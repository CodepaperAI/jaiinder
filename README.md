# SmartAura Network Solutions — Marketing Website

A premium, **editorial / architectural** marketing site for **SmartAura Network Solutions Inc.**,
a smart-home / home-security integrator serving the Greater Toronto Area. The design is
photography-led and image-driven — warm off-white canvas, charcoal type, one restrained teal
accent, a serif display face, and lots of intentional whitespace. Motion is deliberately subtle.

## Design System

- **Palette** — warm bone background `#F7F6F2`, greige alternating surface `#F0EFEA`, charcoal ink
  `#15171A`, muted `#5A5F66`, one deep-teal accent `#0F766E` (+ a brass `#9A7B4F` whisper),
  hairline rules `#E3E1DA`. Tokens live as CSS variables in
  [`src/app/globals.css`](src/app/globals.css) and map to Tailwind utilities in
  [`tailwind.config.ts`](tailwind.config.ts).
- **Type** — Fraunces (refined high-contrast serif) for display, Inter for body, both via
  `next/font`. Small uppercase letter-spaced **kicker** labels and editorial **section numbers**.
- **Layout** — asymmetric, left-aligned, hairline dividers, alternating image/text rows.
- **Motion** — gentle fade-up reveals, subtle image parallax, count-up stat, link arrow nudges.
  No glow, gradients, glassmorphism, or magnetic buttons. Respects `prefers-reduced-motion`.

## Tech Stack

| Concern        | Choice                                            |
| -------------- | ------------------------------------------------- |
| Framework      | Next.js 15 (App Router) + TypeScript              |
| Styling        | Tailwind CSS 3 with design tokens (CSS variables) |
| Animation      | Framer Motion (scroll reveals, parallax, transitions) |
| Smooth scroll  | Lenis                                             |
| Icons          | lucide-react (thin line icons)                    |
| Imagery        | next/image + curated Unsplash photography         |
| Fonts          | next/font (Fraunces display, Inter body)          |
| Lint / Format  | ESLint + Prettier (+ prettier-plugin-tailwindcss) |

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

### Other scripts

```bash
npm run build    # production build (type-check + lint + prerender)
npm run start    # serve the production build
npm run lint     # ESLint
npm run format   # Prettier write
```

Both `npm run build` and `npm run dev` pass cleanly.

## Project Structure

```
src/
├─ app/
│  ├─ layout.tsx            # Root layout: fonts (Fraunces+Inter), SmoothScroll, Navbar, Footer, page transitions, SEO metadata
│  ├─ globals.css           # Design tokens (CSS variables) + base/components/utilities layers
│  ├─ page.tsx              # Home
│  ├─ about/                # About
│  ├─ security-solutions/   # Security Solutions
│  ├─ smart-home-automation/# Smart Home Automation
│  ├─ faq/                  # FAQ (minimal accordion + FAQ JSON-LD)
│  ├─ contact/              # Contact (form + details + Google Maps embed)
│  ├─ careers/              # Careers
│  ├─ privacy/              # Privacy policy
│  ├─ not-found.tsx         # Custom 404
│  ├─ sitemap.ts / robots.ts
│  └─ api/contact/route.ts  # Stubbed contact endpoint (validates + returns success)
├─ components/
│  ├─ layout/   # Navbar, Footer, SmoothScroll (Lenis), PageTransition
│  ├─ ui/       # Button, Card, SectionHeading (kicker + index), Reveal, Accordion,
│  │            # Counter, Photo (next/image wrapper), ServiceCard, Logo
│  └─ sections/ # Hero (full-bleed), TrustStrip, ServicesGrid, FeatureRows (alternating
│  │            # image/text), WhyChooseUs, CareersBand, CTASection, ContactForm,
│  │            # PageHero, FaqAccordion
├─ data/        # services.ts, faqs.ts, site.ts, images.ts  (typed, single source of truth)
└─ lib/         # utils.ts (cn, easings), hooks.ts (reduced-motion, mounted)
```

## Design System

All theme values are centralized as CSS variables in [`src/app/globals.css`](src/app/globals.css)
and mapped to Tailwind utilities in [`tailwind.config.ts`](tailwind.config.ts):

- **Colors** — `bone`, `greige`, `ink`, `muted`, `hairline`, `accent` (deep teal), `accent-ink`
  (AA-safe teal for text), `brass`.
- **Helpers** — `.kicker` (eyebrow label), `.photo` (consistent warm image treatment), `.rule`
  (hairline), `.link-underline` (animated underline), `.container-px` (page gutters).
- **Motion** — shared easings in `src/lib/utils.ts`. All non-essential animation is disabled when
  the user requests `prefers-reduced-motion` (Lenis is skipped, transitions collapsed).

> Note: the previous dark theme + light/dark toggle was removed in favour of a single, committed
> off-white editorial palette.

## Accessibility & SEO

- Semantic landmarks, skip-to-content link, keyboard focus-visible rings, ARIA on the navbar
  drawer, accordions, and form fields.
- Per-page `metadata` (title template, description, Open Graph, Twitter), `sitemap.xml`,
  `robots.txt`, and FAQ JSON-LD structured data.
- Color contrast targets AA; tap targets are ≥44px on touch.

## Where to swap real content

| What                     | Where                                                                 |
| ------------------------ | --------------------------------------------------------------------- |
| Services / bullets       | [`src/data/services.ts`](src/data/services.ts)                        |
| FAQ Q&As                 | [`src/data/faqs.ts`](src/data/faqs.ts)                                |
| Company / contact info   | [`src/data/site.ts`](src/data/site.ts)                                |
| Photography (Unsplash → real photos) | [`src/data/images.ts`](src/data/images.ts)                |
| Real job listings        | [`src/app/careers/page.tsx`](src/app/careers/page.tsx) (see TODO)     |
| Privacy policy copy      | [`src/app/privacy/page.tsx`](src/app/privacy/page.tsx) (legal review) |

### Imagery

The site is photography-led. All images come from **Unsplash**, served via `next/image` with the
`images.unsplash.com` remote pattern configured in [`next.config.mjs`](next.config.mjs) (AVIF/WebP,
blur placeholders, a consistent subtle warm treatment via the `.photo` wrapper). The curated set
lives in [`src/data/images.ts`](src/data/images.ts) as photo IDs + descriptive alt text; usage is
mapped per service in [`src/data/services.ts`](src/data/services.ts).

Image library (Unsplash photo IDs):

| Usage | Photo ID |
| --- | --- |
| Hero — warm living room at dusk | `1600566753086-00f18fb6b3ea` |
| Home exterior at dusk | `1600585154340-be6161a56a0c` |
| Living rooms (warm / gallery / teal / neutral / sage) | `1618221195710-dd6b41faaea6`, `1600210492486-724fe5c67fb0`, `1615873968403-89e068629265`, `1631679706909-1844bbd07221`, `1615529182904-14819c35db37` |
| Bedroom at dusk | `1616594039964-ae9021a400a0` |
| Living room with curtains | `1583847268964-b28dc8f51f92` |
| Kitchen pendant lighting | `1565538810643-b5bdb714032a` |
| Security cameras | `1557597774-9d273605dfa9` |
| Smart lock + app | `1558002038-1055907df827` |
| Smart thermostat | `1545259741-2ea3ebf61fa3` |
| Wi-Fi router | `1606904825846-647eb07f5be2` |
| Network patch panel | `1544197150-b99a580bb7a8` |
| Smart hub / voice assistant | `1558089687-f282ffcbc126` |
| Smart TV (ambient) | `1593359677879-a4bb92f829d1` |
| Installer at work | `1621905251189-08b45d6a269e` |
| Systems designer | `1581092160562-40aa08e78837` |

**TODO (strongly recommended for launch authenticity):** replace these Unsplash placeholders with
the client's own installation photography (self-host under `/public/images`, then swap the keys in
`src/data/images.ts` and tighten/remove the `remotePatterns` allowlist).

### Contact email backend (TODO)

[`src/app/api/contact/route.ts`](src/app/api/contact/route.ts) currently **validates** the payload
and returns success without sending anything. To go live:

1. Integrate an email/CRM provider (e.g. Resend, SendGrid, Nodemailer, or a CRM webhook).
2. Send a notification to the SmartAura inbox + an auto-reply to the customer.
3. Add spam protection (rate limiting / hCaptcha) and store submissions if desired.

## Outstanding TODOs

- [ ] Replace placeholder imagery with real, self-hosted photos.
- [ ] Wire `/api/contact` to a real email/CRM provider (currently a validating stub).
- [ ] Replace the sample Careers roles with real job listings.
- [ ] Have the placeholder Privacy Policy reviewed by legal counsel.

---

© 2026 SmartAura Network Solutions. All rights reserved.
