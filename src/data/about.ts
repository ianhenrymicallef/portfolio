/*
  Homepage About section. Paragraphs are from Ian's LinkedIn About; the
  headline and principles are drafts for Ian to rewrite in his own words.
*/
export const about = {
  kicker: 'About Ian',
  headline: 'I design products millions of people use everyday,',
  headlineEm: 'from first sketch to shipped code.',
  now: { pre: 'Currently at', co: 'Wells Fargo', post: 'and based in New York City.' },
  principles: [
    { t: 'AI is a multiplier, not an OKR', d: 'AI can dramatically speed up and elevate the work, but only with well-tested strategy maintained behind it. Measuring success by value, not how many features ship.' },
    { t: 'Keep the thread', d: 'The faster we ship, the more it matters that every design consistently traces back to research, data and a clear goal. Great visual craft, grounded in even greater UX.' },
    { t: 'Stay curious, but discerning', d: "Product design tools and workflows are evolving more rapidly than ever. The skill now is being able to separate what's genuinely useful and relevant from all the noise." },
    { t: 'Humanity matters more than ever', d: 'AI makes solo sprints easier than ever, with the pace making it even easier to lose ourselves. Be the partner teams want back on every project. Memories last longer than launches.' },
  ],
  // From LinkedIn: the first paragraph split in two, so it reads as a lead plus two short notes.
  bio: [
    "Constant curiosity has carried me through small studios, global agencies and Fortune 500 brands, across nearly every kind of digital product and industry. Along the way, I've made a point to best partner and deepen my understanding of neighboring disciplines, from engineering to research to product strategy. With AI, I find that breadth now matters more than ever; it's what lets me drive teams and ideas from concept to launch with speed and confidence.",
    "I've led from both sides, as a Director and IC, guiding cross-disciplinary teams and partnering with executives to shape product direction and measurable growth.",
    "My process today is end-to-end. I use AI – through coded, polished prototypes – to validate business goals and product strategy faster. Testing, iterating and launching features with real users and real results in days instead of months.",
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
