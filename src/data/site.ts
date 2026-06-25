/** Centralized company / contact info used across the site. */
export const site = {
  name: 'SmartAura Network Solutions',
  shortName: 'SmartAura',
  legalName: 'SmartAura Network Solutions Inc.',
  tagline: 'Designing the Future of Living.',
  heroSub:
    'We provide professionally installed home security, home automation, AI-powered security cameras, alarm systems, video doorbells, Wi-Fi optimization, and cell signal booster solutions.',
  brandLine:
    'Elevating homes with cutting-edge automation, security, and entertainment solutions. Experience the future of living today.',
  url: 'https://smartaura.ca',
  address: '8 Nelson St W, Brampton, ON L6X 1B7',
  phone: '+1 (647) 247-8864',
  phoneHref: 'tel:+16472478864',
  email: 'jaiinder@smartaura.ca',
  emailHref: 'mailto:jaiinder@smartaura.ca',
  supportHours: '8 AM – 5 PM (Mon–Fri)',
  mapsEmbed:
    'https://www.google.com/maps?q=8+Nelson+St+W,+Brampton,+ON+L6X+1B7&output=embed',
} as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Security Solutions', href: '/security-solutions' },
  { label: 'Smart Home Automation', href: '/smart-home-automation' },
  { label: 'FAQ', href: '/faq' },
] as const;

export const certifications = ['Control4', 'Lutron', 'Crestron', 'Matter', 'Josh.ai', 'Sonos'];
