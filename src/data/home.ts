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
}

export const tiles: Tile[] = [
  {
    slug: 'wells-fargo',
    title: 'Wells Fargo',
    blurb:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    tags: ['Lorem', 'Ipsum', 'Dolor'],
    media: null,
  },
  {
    slug: 'sunrun',
    title: 'Sunrun',
    blurb:
      'Directed the next generation of product design for the largest solar panel company in the country.',
    tags: ['Product Design', 'Concepting', 'Motion'],
    media: { name: 'sunrun', width: 1280, height: 720 },
  },
  {
    slug: 'verizon',
    title: 'Verizon',
    blurb:
      "Drove digital solutions and business growth across Verizon's Loyalty, Visa Card, and Fios programs.",
    tags: ['Product Design', 'UX', 'Animation'],
    media: { name: 'verizon', width: 1280, height: 732 },
  },
  {
    slug: 'samsung',
    title: 'Samsung',
    blurb:
      "Led the redesign of Samsung's Global Homepage, Disney/Star Wars collaboration, Galaxy S10 5G Launch, and many other .COM projects.",
    tags: ['Product Design', 'Motion', 'Web'],
    media: { name: 'samsung', width: 1000, height: 600 },
  },
  {
    slug: 'marriott',
    title: 'Marriott',
    blurb:
      'Built a comprehensive digital ecosystem to support 30 Marriott brands along with booking flows, third-party sites, a mobile application, and more.',
    tags: ['Mobile App', 'User Interface', 'Branding'],
    media: { name: 'marriott', width: 1280, height: 712 },
  },
];

/* Rotating hero words. Starts and rests on the first one. */
export const heroWords = [
  'product design leader',
  'AI prototyper',
  'conversion lifter',
  'design systems architect',
  'team builder',
  'visual craft lead',
  'motion expert',
  'evidence-led designer',
  'dev-fluent partner',
];
