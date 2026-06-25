import type { LucideIcon } from 'lucide-react';
import {
  ShieldCheck,
  Lightbulb,
  Blinds,
  Car,
  Thermometer,
  Tv,
  Wifi,
  Cpu,
  Radar,
} from 'lucide-react';
import type { ImageKey } from './images';

export type ServiceCategory = 'security' | 'automation';

export interface Service {
  slug: string;
  title: string;
  blurb: string;
  bullets: string[];
  icon: LucideIcon;
  image: ImageKey;
  category: ServiceCategory;
  /** Featured on the home page services grid. */
  featured?: boolean;
}

/**
 * Single source of truth for all services. The grids on the home,
 * security and automation pages are driven from this typed array.
 */
export const services: Service[] = [
  {
    slug: 'smart-security',
    title: 'Smart Security',
    blurb: 'AI cameras, smart locks, and access control.',
    bullets: ['Video Doorbells', 'Smart Locks', 'Indoor/Outdoor Cameras', 'Window Sensors'],
    icon: ShieldCheck,
    image: 'cameras',
    category: 'security',
    featured: true,
  },
  {
    slug: 'smart-sensors',
    title: 'Smart Sensors',
    blurb: 'Advanced detection for motion, temperature, and environmental changes.',
    bullets: ['Motion Sensors', 'Presence Detection', 'Humidity Sensors', 'Glass Break Detection'],
    icon: Radar,
    image: 'smartLock',
    category: 'security',
    featured: true,
  },
  {
    slug: 'garage-entry',
    title: 'Garage & Entry',
    blurb: 'Secure and convenient access control for your garage doors and gates.',
    bullets: ['Smart Garage Hub', 'Gate Control', 'Vehicle Sensors', 'Remote Entry'],
    icon: Car,
    image: 'homeExterior',
    category: 'security',
  },
  {
    slug: 'networking',
    title: 'Networking',
    blurb: 'Reliable, high-performance connectivity with Wi-Fi & cell signal optimization.',
    bullets: ['Mesh Systems', 'Smart Routers', 'Network Security', 'Signal Extenders'],
    icon: Wifi,
    image: 'networkRack',
    category: 'security',
    featured: true,
  },
  {
    slug: 'smart-lighting',
    title: 'Smart Lighting',
    blurb: 'Elegant, automated lighting for comfort and ambiance.',
    bullets: ['Smart Bulbs', 'Smart Dimmers', 'Motion Lighting', 'LED Strips'],
    icon: Lightbulb,
    image: 'kitchenPendants',
    category: 'automation',
    featured: true,
  },
  {
    slug: 'shades-blinds',
    title: 'Shades & Blinds',
    blurb: 'Motorized window treatments that respond to sunlight and your daily schedule.',
    bullets: ['Motorized Blinds', 'Smart Curtains', 'Sun-Tracking', 'Shade Schedules'],
    icon: Blinds,
    image: 'livingCurtains',
    category: 'automation',
  },
  {
    slug: 'smart-climate',
    title: 'Smart Climate',
    blurb: 'Intelligent heating and cooling automation.',
    bullets: ['Smart Thermostats', 'AC Controllers', 'Air Quality Sensors', 'Radiator Valves'],
    icon: Thermometer,
    image: 'thermostat',
    category: 'automation',
  },
  {
    slug: 'audio-video',
    title: 'Audio & Video',
    blurb: 'Whole-home and commercial AV systems.',
    bullets: ['Smart TVs', 'Multi-room Audio', 'Streaming Setup', 'Smart Remotes'],
    icon: Tv,
    image: 'smartTv',
    category: 'automation',
    featured: true,
  },
  {
    slug: 'whole-space-automation',
    title: 'Whole-Space Automation',
    blurb: 'Seamless control from one platform.',
    bullets: ['Voice Assistants', 'Smart Hubs', 'Control Displays', 'Matter Integration'],
    icon: Cpu,
    image: 'smartHub',
    category: 'automation',
    featured: true,
  },
];

export const securityServices = services.filter((s) => s.category === 'security');
export const automationServices = services.filter((s) => s.category === 'automation');
export const featuredServices = services.filter((s) => s.featured);

/** Used for the contact form "Service of interest" dropdown. */
export const serviceOptions = services.map((s) => s.title);
