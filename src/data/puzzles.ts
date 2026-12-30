/**
 * 2026 Monthly Mindbenders: Peter Winkler’s puzzles, indexed by MoMath,
 * with 3Blue1Brown shorts. Titles are the public YouTube titles,
 * except where noted.
 * Solution links are only the ones MoMath actually publishes
 * (January and February). Later solution buttons on that page repeat
 * January’s video inside HTML comments.
 * October’s short is commented out there, so that entry is a PDF only.
 * July’s short and PDF are different puzzles; MoMath says so on the page.
 */
export type OfficialPuzzle = {
  id: string;
  month: string;
  title: string;
  /** The question in one line */
  asks: string;
  /** ASCII object from src/scripts/ascii.ts */
  shape: string;
  video?: string;
  pdf: string;
  solution?: string;
};

const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export const puzzleSeries = {
  year: 2026,
  mindbenders: 'https://momath.org/mindbenders/',
  note: 'https://3blue1brown.substack.com/p/on-monthly-puzzles',
} as const;

export const puzzles: readonly OfficialPuzzle[] = [
  {
    id: '2026-12',
    month: 'December',
    asks: 'Does the red ant end up exactly where it began?',
    shape: 'p12',
    title: '16 ants on a circle',
    video: watch('FRxrnyYaNuc'),
    pdf: 'https://momath.org/wp-content/uploads/2026/12/12.-Monthly-Mindbenders-December-2026.pdf',
  },
  {
    id: '2026-11',
    month: 'November',
    asks: 'A hundred baskets of fruit, and room for 51. Can you always take at least half of every kind?',
    shape: 'p11',
    title: 'The three fruits puzzle',
    video: watch('jDa0PE8k-5o'),
    pdf: 'https://momath.org/wp-content/uploads/2026/11/11.-Monthly-Mindbenders-November-2026.pdf',
  },
  {
    id: '2026-10',
    month: 'October',
    /** Untitled at MoMath, so this name is mine. */
    title: 'Two overlapping balls',
    asks: 'Drop one ball at random so that it overlaps another. How much do they share, on average?',
    shape: 'p10',
    pdf: 'https://momath.org/wp-content/uploads/2026/10/10.-Monthly-Mindbenders-October-2026.pdf',
  },
  {
    id: '2026-09',
    month: 'September',
    asks: 'Show that a phone number ending in 1, 3, 7 or 9 always has a multiple made only of 1s.',
    shape: 'p09',
    title: 'The Phone Number puzzle',
    video: watch('ausLKMojXaY'),
    pdf: 'https://momath.org/wp-content/uploads/2026/09/9.-Monthly-Mindbenders-September-2026.pdf',
  },
  {
    id: '2026-08',
    month: 'August',
    asks: 'Pegs on three corners of a square can jump over each other. Can one ever land on the fourth?',
    shape: 'p08',
    title: 'The jumping pegs puzzle',
    video: watch('rYyJm1tD3d0'),
    pdf: 'https://momath.org/wp-content/uploads/2026/08/8.-Monthly-Mindbenders-August-2026.pdf',
  },
  {
    id: '2026-07',
    month: 'July',
    asks: 'The short is about sugar cubes. The pdf is a different puzzle, about rolling six dice.',
    shape: 'p07',
    title: 'The 64 sugar cubes puzzle',
    video: watch('6XPlmCDNLNc'),
    pdf: 'https://momath.org/wp-content/uploads/2026/07/7.-Monthly-Mindbenders-July-2026.pdf',
  },
  {
    id: '2026-06',
    month: 'June',
    asks: 'Draw 100 random lines across a circle and count where they cross.',
    shape: 'p06',
    title: '100 random chords, how many intersections?',
    video: watch('wGffBCfrAsE'),
    pdf: 'https://momath.org/wp-content/uploads/2026/06/6.-Monthly-Mindbenders-June-2026.pdf',
  },
  {
    id: '2026-05',
    month: 'May',
    asks: 'Fifty strings, tied end to end at random until nothing is loose.',
    shape: 'p05',
    title: 'Tie random ends: How many loops?',
    video: watch('ZHXt0-_gSj4'),
    pdf: 'https://momath.org/wp-content/uploads/2026/05/5.-Monthly-Mindbenders-May-2026.pdf',
  },
  {
    id: '2026-04',
    month: 'April',
    asks: 'Someone else picks the points. Can you always cover them with equal disks that don’t overlap?',
    shape: 'p04',
    title: 'Covering 10 points',
    video: watch('QLu_ZsRc_G0'),
    pdf: 'https://momath.org/wp-content/uploads/2026/04/4.-Monthly-Mindbenders-April-2026.pdf',
  },
  {
    id: '2026-03',
    month: 'March',
    asks: 'Ten numbers from 1 to 100. Can you always find two groups with the same sum?',
    shape: 'p03',
    title: 'The subset sum puzzle',
    video: watch('4h5BEALuh44'),
    pdf: 'https://momath.org/wp-content/uploads/2026/03/3.-Monthly-Mindbenders-March-2026.pdf',
  },
  {
    id: '2026-02',
    month: 'February',
    asks: 'Each one splits up and to the right, if there’s room. How long until the corner is clear?',
    shape: 'p02',
    title: 'The lattice bacteria puzzle',
    video: watch('d0ai33oqqDE'),
    pdf: 'https://momath.org/wp-content/uploads/2026/02/2.-Monthly-Mindbenders-February-2026.pdf',
    solution: watch('Qoes9bTJtn0'),
  },
  {
    id: '2026-01',
    month: 'January',
    asks: 'She wanders around a clock at random. What are the odds that 6 is the last number she reaches?',
    shape: 'p01',
    title: 'The ladybug clock puzzle',
    video: watch('t3jZ2xGOvYg'),
    pdf: 'https://momath.org/wp-content/uploads/2026/01/Monthly-Mindbenders-January-2026.pdf',
    solution: watch('7gG91SZwBoE'),
  },
];
