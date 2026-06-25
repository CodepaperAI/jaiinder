'use client';

import {
  services,
  featuredServices,
  securityServices,
  automationServices,
  type Service,
} from '@/data/services';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { RevealGroup } from '@/components/ui/Reveal';

type Filter = 'all' | 'featured' | 'security' | 'automation';

const sets: Record<Filter, Service[]> = {
  all: services,
  featured: featuredServices,
  security: securityServices,
  automation: automationServices,
};

/**
 * Editorial photo-led service grid. Takes a `filter` string so this client
 * component imports the data (incl. icon components) directly rather than
 * receiving function references across the server/client boundary.
 */
export function ServicesGrid({ filter = 'all' }: { filter?: Filter }) {
  return (
    <RevealGroup className="grid grid-cols-1 gap-px overflow-hidden border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
      {sets[filter].map((service, i) => (
        <ServiceCard key={service.slug} service={service} index={i} />
      ))}
    </RevealGroup>
  );
}
