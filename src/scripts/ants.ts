/**
 * December 2026: sixteen ants on a circle.
 * Ants that bounce trace the same paths as ants that walk through each other,
 * only with the names swapped. So the paths are plain straight walks, and each
 * ant keeps its place in line. Time is in laps: 1 lap is 100 seconds.
 */
import { $, length, still } from './dom';

type Ant = [place: number, way: number];
const N = 16, COLS = 64, ROWS = 38, R = 16, TURN = 2 * Math.PI;
const ring = $('#ring')!, layers = [...ring.children] as HTMLElement[], walk = $('#walk')!, say = $('#antsay')!;
let ants: Ant[] = [], at = 0, walking = false, tries = 0, homes = 0;

const deal = (): Ant[] => Array.from({ length: N }, (): Ant => [Math.random(), Math.random() < 0.5 ? 1 : -1]).sort((a, b) => a[0] - b[0]);
function where(t: number, from = ants): Ant[] {
  const paths: Ant[] = [];
  for (let lap = -2; lap < 3; lap++) for (const [x, d] of from) paths.push([x + lap + d * t, d]);
  return paths.sort((a, b) => a[0] - b[0]).slice(2 * N, 3 * N);
}
/** How far the red ant ends up from its start, in laps. */
function miss(from = ants) {
  const d = Math.abs(where(1, from)[0][0] - from[0][0]) % 1;
  return Math.min(d, 1 - d);
}

function draw() {
  const w = ring.clientWidth;
  if (!w) return;
  ring.style.fontSize = Math.min(w, 520 * (length(ring, '--u') || 1)) / (COLS * 0.6) + 'px';
  const text = layers.map(() => Array.from({ length: ROWS }, () => Array<string>(COLS).fill(' ')));
  const put = (layer: number, p: number, r: number, c: string) => {
    const a = p * TURN, x = Math.round(COLS / 2 + (r * Math.sin(a)) / 0.6 - 0.5), y = Math.round(ROWS / 2 - r * Math.cos(a) - 0.5);
    if (x < 0 || x >= COLS || y < 0 || y >= ROWS) return;
    text.forEach((l) => (l[y][x] = ' '));
    text[layer][y][x] = c;
  };
  for (let i = 0; i < 220; i++) put(0, i / 220, R, '.');
  put(2, ants[0][0], R + 2.4, 'x');
  where(at).map((a, i) => ({ a, i })).reverse().forEach(({ a: [x, d], i }) => {
    const layer = i ? 1 : 2, step = Math.floor(at * 160 + i) % 2 ? 0.004 : 0;
    for (const o of [0.006, 0.014, 0.022]) for (const s of [-1, 1]) put(layer, x - d * (o + step), R + s * 1.2, s * d > 0 ? "'" : ',');
    for (let o = 0.026; o >= 0; o -= 0.004) put(layer, x - d * o, R, o > 0.016 ? '%' : o > 0.007 ? 'o' : '@');
  });
  [...(String(Math.round(at * 100)).padStart(3) + ' s')].forEach((c, i) => (text[0][ROWS / 2][COLS / 2 - 2 + i] = c));
  layers.forEach((e, l) => (e.textContent = text[l].map((r) => r.join('')).join('\n')));
}

const tally = () => `The red ant got back ${homes} of ${tries} ${tries === 1 ? 'time' : 'times'}.`;
function land() {
  walking = false;
  at = 1;
  draw();
  tries++;
  const d = miss(), home = d < 1e-6;
  if (home) homes++;
  say.textContent = (home ? 'It’s home. ' : `${Math.max(1, Math.round(d * 100))} cm off. `) + tally();
  walk.textContent = 'again';
}
let last = 0;
function tick(t: number) {
  if (!walking) return;
  requestAnimationFrame(tick);
  if (t - last < 60) return;
  at += Math.min(0.2, (t - last) / 1000) / 11;
  last = t;
  at >= 1 ? land() : draw();
}
walk.onclick = () => {
  if (at) ants = deal();
  at = 0;
  if (still) return land();
  say.textContent = 'x marks where the red ant started.';
  if (walking) return;
  walking = true;
  last = performance.now();
  requestAnimationFrame(tick);
};
$('#many')!.onclick = () => {
  for (let i = 0; i < 100; i++) {
    tries++;
    if (miss(deal()) < 1e-6) homes++;
  }
  say.textContent = tally();
};
ants = deal();
draw();
new ResizeObserver(draw).observe(ring);
