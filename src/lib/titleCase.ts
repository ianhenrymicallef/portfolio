/* Title Case for short labels. Leaves words that already carry capitals or
   punctuation (".com", "S10", "IoT", "SUN") as they are; small words stay
   lowercase unless they start the label. Hyphenated parts are each capitalized. */
const SMALL = new Set(['a', 'an', 'the', 'and', 'or', 'nor', 'but', 'of', 'to', 'in', 'on', 'for', 'with', 'at', 'by', 'as', 'vs']);
const cap = (w: string) => (/^[a-z]/.test(w) ? w[0].toUpperCase() + w.slice(1) : w);
export const titleCase = (s: string) =>
  s.split(' ').map((w, i) => {
    if (i > 0 && SMALL.has(w)) return w;
    return w.split('-').map(cap).join('-');
  }).join(' ');
