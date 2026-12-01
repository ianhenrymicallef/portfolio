/*
  About content for the homepage About section (about-options branch).
  Facts are from the resume and LinkedIn. Statement lines and principles are
  drafts drawn from Ian's LinkedIn About; "Lorem" marks words still needed.
*/
export const about = {
  location: 'Brooklyn, NY',
  now: 'Senior Lead Product Designer at Wells Fargo',
  open: 'Open to conversations',
  statement: 'I design products millions of people use, and lead the teams who make them.',
  intro:
    "I'm a hands-on product design leader with 14 years across top global brands, from agency creative leadership to in-house, enterprise-scale experience design. I set visual and UX direction across teams and turn bold ideas and hard data into measurable growth.",
  today:
    "Today I'm focused on what's changing in design: prototyping in code with AI, deeper systems thinking and closing the gap between concept and shipped product.",
  stats: [
    { value: 14, suffix: '', label: 'years designing products' },
    { value: 9, suffix: '', label: 'designers directed on one account' },
    { value: 30, suffix: '', label: 'brands on one system I helped build' },
    { value: 20.5, prefix: '+', suffix: '%', decimals: 1, label: 'conversion from one homepage redesign' },
  ],
  principles: [
    { t: 'Set a high bar, then build the team to meet it', d: 'Craft is a standard I hold myself to first, and one I mentor designers toward.' },
    { t: 'Bring clarity to ambiguity', d: 'Frame the problem, make the trade-offs visible and give teams a direction they can act on.' },
    { t: 'Speak every discipline’s language', d: 'Product, engineering, research and brand all shape the work. I bring them together around one plan.' },
    { t: 'Prototype in code to close the gap', d: 'AI-built prototypes let teams test real behavior early, so less is lost between concept and launch.' },
  ],
  career: [
    { co: 'Wells Fargo', role: 'Senior Lead Product Designer', from: 2023, to: 2026, yrs: '2023 – now', logo: 'wellsfargo' },
    { co: 'AKQA', role: 'Creative Director, XD · Associate Design Director', from: 2021.5, to: 2023.5, yrs: '2021 – 2023', note: 'Sunrun, Verizon' },
    { co: 'Razorfish', role: 'Senior Art Director', from: 2019.3, to: 2021.5, yrs: '2019 – 2021', note: 'Samsung' },
    { co: 'BBH', role: 'Senior Interactive Designer', from: 2017.4, to: 2019.3, yrs: '2017 – 2019', note: 'Marriott, Netflix, Google' },
    { co: 'The Charles', role: 'Visual Designer', from: 2016.4, to: 2017.4, yrs: '2016 – 2017' },
    { co: 'Marsh McLennan', role: 'Digital Designer', from: 2013.7, to: 2016.4, yrs: '2013 – 2016' },
  ],
  // Brands designed for. Keys with a logo in logos.ts render as marks, others as names.
  brands: ['wellsfargo', 'Sunrun', 'verizon', 'samsung', 'marriott', 'netflix', 'google', 'facebook', 'playstation', 'uber', 'Condé Nast', 'Harvard'],
  building: 'This site: designed in Figma, built in code with Claude Code.',
  tools: ['Figma + Figma Make', 'Claude Code', 'Cursor', 'React / HTML / CSS', 'After Effects'],
  giving: [
    { t: 'Judge, CSSDA', yrs: '2017 – 2020' },
    { t: 'UX Instructor, Miami Ad School', yrs: '2018 – 2019' },
  ],
  education: 'B.S. Electronic Media, Arts + Communication, RPI',
  offClock: 'Lorem ipsum: one or two real things you do or make outside work.',
};
