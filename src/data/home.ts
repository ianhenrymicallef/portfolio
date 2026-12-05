/*
  Homepage case-study tiles, in display order.
  media: a video in public/media (with a .jpg poster of the same name),
  or null for a grey placeholder box.
*/
export interface Tile {
  slug: string;
  title: string;
  blurb: string;
  tags: string[];
  media: { name: string; width: number; height: number } | null;
  image?: string;  /* a still image instead of a video (shown 16:9) */
  locked?: boolean; /* password-protected: the tile shows a password field beside its button */
}

export const tiles: Tile[] = [
  {
    slug: 'wells-fargo',
    locked: true,
    title: 'Wells Fargo',
    blurb:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    tags: ['AI Prototyping', 'Design Systems', 'Native & .com'],
    media: null,
  },
  {
    slug: 'sunrun',
    title: 'Sunrun',
    blurb:
      'Directed the next generation of product design and B2B sales app for the largest solar panel company in the country.',
    tags: ['Design Leadership', 'Concepting', 'B2B/B2C'],
    media: { name: 'sunrun', width: 1280, height: 720 },
  },
  {
    slug: 'verizon',
    title: 'Verizon',
    blurb:
      "Drove digital solutions and business growth across Verizon's Loyalty, Visa Card, and Fios programs.",
    tags: ['Gamification', 'Loyalty', 'Motion'],
    media: { name: 'verizon', width: 2400, height: 1356 },
  },
  {
    slug: 'samsung',
    title: 'Samsung',
    blurb:
      "Led the redesign of Samsung's Global Homepage, Disney/Star Wars collaboration, Galaxy S10 5G Launch, and many other .COM projects.",
    tags: ['E-commerce', '.COM', 'B2B/B2C'],
    media: { name: 'samsung', width: 1000, height: 600 },
  },
  {
    slug: 'marriott',
    title: 'Marriott',
    blurb:
      'Built a comprehensive digital ecosystem to support 30 Marriott brands along with booking flows, third-party sites, a mobile application, and more.',
    tags: ['Design System', 'Component Library', 'Brand'],
    media: { name: 'marriott', width: 1280, height: 712 },
  },
];

/* Earlier work: hidden behind "Load more work" under the last tile. */
export const moreTiles: Tile[] = [
  {
    slug: 'bbh',
    title: 'BBH Global',
    blurb: 'Built a global website and visual design system for the ad agency Bartle Bogle Hegarty.',
    tags: ['.COM', 'Motion', 'Interaction'],
    media: null,
    image: '/cs/bbh/00-bbh.webp',
  },
  {
    slug: 'trestique',
    title: 'TrèStiQue',
    blurb: "A comprehensive redesign of a beauty brand's online platform and visual branding.",
    tags: ['E-commerce', 'Marketplace', 'UX/UI'],
    media: null,
    image: '/cs/trestique/00-artboardtres.webp',
  },
];

/* Rotating hero words. Starts and rests on the first one. */
export const heroWords = [
  'product design leader',
  'AI prototyper',
  'design systems architect',
  'motion expert',
  'team builder',
  'research-led designer',
];
