/**
 * Curated photography library.
 * Now partially updated to use custom local images.
 */

const blur =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPSc0JyBoZWlnaHQ9JzMnPjxyZWN0IHdpZHRoPSc0JyBoZWlnaHQ9JzMnIGZpbGw9JyNlOWU3ZTAnLz48L3N2Zz4=';

export const blurDataURL = blur;

export interface Img {
  id?: string;
  file?: string;
  alt: string;
}

/** Get the delivery URL for a given image. */
export function getImageUrl(img: Img, width = 1600, quality = 70): string {
  if (img.file) {
    return `/images/${img.file}`;
  }
  return `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export const images = {
  // Interiors
  heroLiving: {
    file: 'heroLiving.png',
    alt: 'Warm, light-filled modern living room featuring sleek smart home control panels on the wall and ambient smart lighting at dusk',
  },
  homeExterior: {
    file: 'homeExterior.png',
    alt: 'Contemporary timber-and-glass home glowing warmly at dusk, with visible smart security cameras and automated exterior lighting',
  },
  livingWarm: {
    file: 'livingWarm.png',
    alt: 'Minimalist living room with large windows, warm natural light, and an elegant smart thermostat on the wall',
  },
  livingGallery: {
    file: 'livingGallery.png',
    alt: 'Bright living room with a framed gallery wall and leather seating, featuring a voice-controlled smart speaker on a side table',
  },
  livingTeal: {
    file: 'livingTeal.png',
    alt: 'Living room with a deep teal accent wall and tan leather sofa, showing a wall-mounted smart home touchscreen interface',
  },
  livingNeutral: {
    file: 'livingNeutral.png',
    alt: 'Calm, neutral living room with soft textures, natural light, and automated smart blinds partially open',
  },
  livingSage: {
    file: 'livingSage.png',
    alt: 'Sage-toned living room with woven pendant lighting controlled by a modern smart dimmer switch',
  },
  bedroomDusk: {
    file: 'bedroomDusk.png',
    alt: 'Sophisticated bedroom at dusk with a city skyline beyond the windows, featuring a smart bedside lamp and automated curtains',
  },
  livingCurtains: {
    file: 'livingCurtains.png',
    alt: 'Cozy living room with floor-to-ceiling motorized smart curtains and soft daylight',
  },
  kitchenPendants: {
    file: 'kitchenPendants.png',
    alt: 'Modern kitchen with glass smart pendant lighting over a stone island and an integrated smart display fridge',
  },

  // Devices
  cameras: {
    file: 'cameras.png',
    alt: 'High-tech sleek smart security cameras mounted on a modern wall',
  },
  smartLock: {
    id: '1558002038-1055907df827',
    alt: 'Smart door lock being controlled from a smartphone app',
  },
  thermostat: {
    id: '1545259741-2ea3ebf61fa3',
    alt: 'Smart thermostat mounted on a wall displaying the temperature',
  },
  router: {
    id: '1606904825846-647eb07f5be2',
    alt: 'Wi-Fi router with a network cable connected',
  },
  networkRack: {
    id: '1544197150-b99a580bb7a8',
    alt: 'Network patch panel with neatly organized ethernet cabling',
  },
  smartHub: {
    id: '1558089687-f282ffcbc126',
    alt: 'Voice assistant speaker beside smart-home hub devices',
  },
  smartTv: {
    id: '1593359677879-a4bb92f829d1',
    alt: 'Smart television with ambient backlighting in a media room',
  },

  // People / work
  installer: {
    id: '1621905251189-08b45d6a269e',
    alt: 'Technician installing a wall panel during a home installation',
  },
  designer: {
    id: '1581092160562-40aa08e78837',
    alt: 'Systems designer reviewing technical drawings at a workbench',
  },
} as const satisfies Record<string, Img>;

export type ImageKey = keyof typeof images;
