/*
  Homepage About section. Paragraphs are from Ian's LinkedIn About; the
  headline and principles are drafts for Ian to rewrite in his own words.
*/
export const about = {
  kicker: 'About Ian',
  headline: 'I design products millions of people use every day, from first sketch to shipped code.',
  now: { pre: 'Currently at', logo: { src: '/logos/wellsfargo-badge.webp', alt: 'Wells Fargo' }, post: 'and based in New York City.' },
  principles: [
    { t: 'Set a high bar, then build the team to meet it', d: 'Craft is a standard I hold myself to first, and one I mentor designers toward.' },
    { t: 'Bring clarity to ambiguity', d: 'Frame the problem, make the trade-offs visible and give teams a direction they can act on.' },
    { t: 'Speak every discipline’s language', d: 'Product, engineering, research and brand all shape the work. I bring them together around one plan.' },
    { t: 'Prototype in code to close the gap', d: 'AI-built prototypes let teams test real behavior early, so less is lost between concept and launch.' },
  ],
  // From LinkedIn: the first paragraph split in two, so it reads as a lead plus two short notes.
  bio: [
    "Versatility is the thread through my career. I've worked in small studios, global agencies and large enterprises, on products for dozens of Fortune 500 brands, moving between hands-on craft and leading teams.",
    "That range taught me to speak every discipline's language, across product, engineering, research and brand, and to bring people together around a clear direction.",
    "Today I'm focused on what's changing in design: prototyping in code with AI, deeper systems thinking and closing the gap between concept and shipped product.",
  ],
  // Brands designed for. a = logo width / height and s = optional boost for logos with fine detail, used to size every mark to a similar optical weight.
  brands: [
    { name: 'Marsh McLennan', src: '/logos/marshmclennan.svg', a: 3.28, s: 1.75 },
    { name: 'Samsung', src: '/logos/samsung.svg', a: 6.48 },
    { name: 'Netflix', src: '/logos/netflix.svg', a: 3.71 },
    { name: 'Google', src: '/logos/google.svg', a: 3.05 },
    { name: 'Verizon', src: '/logos/verizon.svg', a: 4.51 },
    { name: 'Marriott', s: 1.35, src: '/logos/marriott.svg', a: 1.27 },
    { name: 'HBO', src: '/logos/hbo.svg', a: 2.43 },
    { name: 'Cartier', src: '/logos/cartier.svg', a: 3.43 },
    { name: 'PlayStation', src: '/logos/playstation.svg', a: 1.28 },
    { name: 'Facebook', src: '/logos/facebook.svg', a: 1 },
    { name: 'Uber', src: '/logos/uber.svg', a: 2.98 },
    { name: 'Discovery Channel', src: '/logos/discovery.webp', a: 4.0 },
    { name: 'Condé Nast', s: 1.15, src: '/logos/condenast.svg', a: 6.51 },
    { name: 'Sony Music', s: 1.45, src: '/logos/sonymusic.webp', a: 1.07 },
    { name: 'Harvard', s: 1.4, src: '/logos/harvard.webp', a: 3.64 },
    { name: 'Sunrun', src: '/logos/sunrun.svg', a: 5.29 },
  ],
};
