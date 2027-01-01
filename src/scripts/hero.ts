/** The block on the home page. It carves itself into one project after another, a new one each visit. */
import { draw, O, TILT } from './ascii';
import { $, carving, isLight, length, projects, still, store } from './dom';
import { hero } from './objects';

const END = 1400, KEY = 'br-hero';
const stage = $('#stage')!, layers = [...stage.children] as HTMLElement[], scrub = $<HTMLInputElement>('#scrub')!, link = $<HTMLAnchorElement>('#what')!;
let i = (Math.floor(+(store(KEY) ?? 0)) || 0) % hero.length;
let frame = still ? END : 380, hold = 0, yaw = hero[i].yaw ?? 0.6, cols = 88, rows = 50, manual = false, seen = true;
let drag: { x: number; yaw: number } | null = null;
let resting = false;
let chips: { x: number; y: number; v: number; h: number; c: string }[] = [];

function size() {
  const w = stage.clientWidth;
  if (!w) return;
  const cell = length(stage, '--cell');
  [cols, rows] = w < 460 ? [58, 36] : [88, 50];
  /* a bigger stage gets more characters, not just bigger ones */
  if (cell) (cols = Math.max(88, Math.min(160, Math.round(w / (cell * 0.6))))), (rows = Math.round((cols * 50) / 88));
  stage.style.fontSize = w / (cols * 0.6) + 'px';
}
/* zoom so the uncut block always fits while it turns */
const fit = ([a, b, c]: number[]) => Math.max(Math.hypot(a, c) / 1.02, b * 0.95 + Math.hypot(a, c) * 0.36) * 1.03;

function carve() {
  if (resting) return;
  const h = hero[i], p = Math.min(1, frame / END), paper = document.documentElement.matches('.print'), done = paper || frame >= END, at = new Map<number, string>();
  if (!paper) chips.forEach((c) => at.set(Math.floor(c.y) * cols + Math.floor(c.x), c.c));
  const out = draw(O[h.shape], cols, rows, yaw, TILT[h.shape] ?? 0.36, fit(h.block), isLight(), done ? 0 : h.deep * (1 - p) ** 2.1 + 0.004, done ? null : h.block, at);
  layers.forEach((e, k) => (e.textContent = out[k]));
  $('#fr')!.textContent = `frame ${String(Math.floor(frame)).padStart(4, '0')} of ${END}`;
  if (document.activeElement !== scrub) scrub.value = String(frame);
}
function caption() {
  const h = hero[i], p = projects.find((p) => p.name === h.project)!;
  $('#fig')!.className = p.topic;
  link.textContent = p.title;
  link.href = p.url;
  $('#obj')!.textContent = h.what;
  store(KEY, String((i + 1) % hero.length));
}
function pick(n: number) {
  i = n % hero.length;
  yaw = hero[i].yaw ?? 0.6;
  frame = still ? END : 0;
  hold = 0;
  manual = false;
  chips = [];
  caption();
  carve();
  carving.drop?.();
}
carving.pick = pick;
const down = () => chips.filter((c) => c.y >= rows - 1.2).length;
carving.take = () => {
  /* nothing falls when motion is off, or while typing on a phone has scrolled the carving away, so there is always a little to find */
  if (still || !seen) return 3;
  const n = Math.min(4, down());
  chips = chips.filter((c) => c.y < rows - 1.2);
  return n;
};
carving.rest = (on) => {
  resting = on;
  drag = null;
  if (on) layers.forEach((e) => (e.textContent = ''));
  else {
    caption();
    carve();
  }
};
carving.figure = () => {
  const h = hero[i], p = Math.min(1, frame / END);
  return { shape: h.shape, block: h.block, k: p >= 1 ? 0 : h.deep * (1 - p) ** 2.1 + 0.004, yaw, tilt: TILT[h.shape] ?? 0.36, zoom: fit(h.block), cols, rows };
};

scrub.oninput = () => {
  manual = true;
  frame = +scrub.value;
  carve();
};
scrub.onchange = () => {
  manual = false;
  hold = 0;
  scrub.blur();
};
$('#next')!.onclick = () => pick(i + 1);
stage.onpointerdown = (e) => {
  if (e.button || resting) return;
  drag = { x: e.clientX, yaw };
  stage.setPointerCapture(e.pointerId);
};
stage.onpointermove = (e) => {
  if (!drag) return;
  yaw = drag.yaw + (e.clientX - drag.x) * 0.01;
  if (still) carve();
};
stage.onpointerup = (e) => {
  if (drag && Math.abs(e.clientX - drag.x) < 5) {
    /* a click on the pile sweeps it; anywhere else opens the project */
    const r = stage.getBoundingClientRect();
    if ((e.clientY - r.top) / r.height > 0.92 && down()) carving.sweep?.();
    else location.href = link.href;
  }
  drag = null;
};
stage.onpointercancel = () => (drag = null);

let last = 0;
function tick(t: number) {
  requestAnimationFrame(tick);
  if (t - last < 66) return;
  const dt = Math.min(0.2, (t - last) / 1000);
  last = t;
  if (!seen || resting) return;
  if (!drag) yaw += dt * 0.45;
  if (!manual) {
    if (frame < END) {
      frame = Math.min(END, frame + dt * 95);
      if (Math.random() < 0.75)
        chips.push({ x: cols * (0.3 + Math.random() * 0.4), y: rows * (0.35 + Math.random() * 0.3), v: 0, h: (Math.random() - 0.5) * 0.18 * cols, c: ',\'~`-'[Math.floor(Math.random() * 5)] });
    } else if ((hold += dt) > 7) return pick(i + 1);
  }
  chips.forEach((c) => {
    if (c.y >= rows - 1.2) return;
    c.v += dt * 0.92 * rows;
    c.y = Math.min(rows - 1, c.y + c.v * dt);
    c.x += c.h * dt;
  });
  chips = chips.filter((c) => c.x > 0 && c.x < cols).slice(-110);
  carve();
}
size();
caption();
carve();
new IntersectionObserver((e) => (seen = e[0].isIntersecting)).observe(stage);
new ResizeObserver(() => {
  size();
  carve();
}).observe($('#fig')!);
addEventListener('lights', carve);
if (!still) requestAnimationFrame(tick);
