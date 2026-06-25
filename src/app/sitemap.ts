import type { MetadataRoute } from 'next';
import { site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/security-solutions',
    '/smart-home-automation',
    '/faq',
    '/contact',
    '/careers',
    '/privacy',
  ];
  // Note: build-time constant date to keep output deterministic.
  const lastModified = new Date('2026-06-24');
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: route === '' ? 1 : 0.7,
  }));
}
