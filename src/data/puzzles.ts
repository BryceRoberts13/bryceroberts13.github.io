/**
 * 2026 Monthly Mindbenders: Peter Winkler’s puzzles, indexed by MoMath,
 * with 3Blue1Brown shorts. Titles are the public YouTube titles.
 * Solution links are only the ones MoMath actually publishes
 * (January and February). Later solution buttons on that page repeat
 * January’s video inside HTML comments.
 * October’s short is commented out there, so that entry is a PDF only.
 * July’s short and PDF are different puzzles; MoMath says so on the page.
 */
export type OfficialPuzzle = {
  id: string;
  month: string;
  title?: string;
  video?: string;
  pdf: string;
  solution?: string;
  note?: string;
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
    title: '16 ants on a circle',
    video: watch('FRxrnyYaNuc'),
    pdf: 'https://momath.org/wp-content/uploads/2026/12/12.-Monthly-Mindbenders-December-2026.pdf',
  },
  {
    id: '2026-11',
    month: 'November',
    title: 'The three fruits puzzle',
    video: watch('jDa0PE8k-5o'),
    pdf: 'https://momath.org/wp-content/uploads/2026/11/11.-Monthly-Mindbenders-November-2026.pdf',
  },
  {
    id: '2026-10',
    month: 'October',
    pdf: 'https://momath.org/wp-content/uploads/2026/10/10.-Monthly-Mindbenders-October-2026.pdf',
    note: 'MoMath has the written puzzle. A short is not posted on their index.',
  },
  {
    id: '2026-09',
    month: 'September',
    title: 'The Phone Number puzzle',
    video: watch('ausLKMojXaY'),
    pdf: 'https://momath.org/wp-content/uploads/2026/09/9.-Monthly-Mindbenders-September-2026.pdf',
  },
  {
    id: '2026-08',
    month: 'August',
    title: 'The jumping pegs puzzle',
    video: watch('rYyJm1tD3d0'),
    pdf: 'https://momath.org/wp-content/uploads/2026/08/8.-Monthly-Mindbenders-August-2026.pdf',
  },
  {
    id: '2026-07',
    month: 'July',
    title: 'The 64 sugar cubes puzzle',
    video: watch('6XPlmCDNLNc'),
    pdf: 'https://momath.org/wp-content/uploads/2026/07/7.-Monthly-Mindbenders-July-2026.pdf',
    note: 'The short is the sugar-cube puzzle. MoMath says the PDF is a different dice puzzle.',
  },
  {
    id: '2026-06',
    month: 'June',
    title: '100 random chords, how many intersections?',
    video: watch('wGffBCfrAsE'),
    pdf: 'https://momath.org/wp-content/uploads/2026/06/6.-Monthly-Mindbenders-June-2026.pdf',
  },
  {
    id: '2026-05',
    month: 'May',
    title: 'Tie random ends: How many loops?',
    video: watch('ZHXt0-_gSj4'),
    pdf: 'https://momath.org/wp-content/uploads/2026/05/5.-Monthly-Mindbenders-May-2026.pdf',
  },
  {
    id: '2026-04',
    month: 'April',
    title: 'Covering 10 points, a surprisingly tricky puzzle.',
    video: watch('QLu_ZsRc_G0'),
    pdf: 'https://momath.org/wp-content/uploads/2026/04/4.-Monthly-Mindbenders-April-2026.pdf',
  },
  {
    id: '2026-03',
    month: 'March',
    title: 'The subset sum puzzle',
    video: watch('4h5BEALuh44'),
    pdf: 'https://momath.org/wp-content/uploads/2026/03/3.-Monthly-Mindbenders-March-2026.pdf',
  },
  {
    id: '2026-02',
    month: 'February',
    title: 'The lattice bacteria puzzle',
    video: watch('d0ai33oqqDE'),
    pdf: 'https://momath.org/wp-content/uploads/2026/02/2.-Monthly-Mindbenders-February-2026.pdf',
    solution: watch('Qoes9bTJtn0'),
  },
  {
    id: '2026-01',
    month: 'January',
    title: 'The ladybug clock puzzle',
    video: watch('t3jZ2xGOvYg'),
    pdf: 'https://momath.org/wp-content/uploads/2026/01/Monthly-Mindbenders-January-2026.pdf',
    solution: watch('7gG91SZwBoE'),
  },
];
