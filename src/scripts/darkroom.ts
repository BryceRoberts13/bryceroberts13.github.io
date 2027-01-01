/**
 * The way into the darkroom: the carving on the home page turns into a door,
 * and behind it is a desk with a lamp. That is as far as it goes for now.
 */
import { doorway, type Figure, type Way } from './door';
import { $, carving, isLight, still, touch } from './dom';

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, id: string, cls = '') => Object.assign(document.createElement(tag), { id, className: cls });
const root = document.documentElement, stage = $('#stage')!, form = $('#cmd-form')!, input = $<HTMLInputElement>('#cmd')!, sign = form.querySelector('label b')!;
/* the picture lies over the carving; the words and the choices go either side of the prompt */
const screen = make('div', 'screen'), log = make('div', 'log', 'g'), acts = make('div', 'acts', 'g');
const layers = ['n', 'r0', 'r1', 'r2'].map((c) => screen.appendChild(Object.assign(document.createElement('pre'), { className: c })));
log.setAttribute('role', 'log');

const OUTSIDE = (): Way => ({ morph: 0, open: 0, walk: 0, sit: 0, lamp: 1, frame: 0, bites: [] });
let figure: Figure, way = OUTSIDE(), anim: { from: Way; to: Partial<Way>; at: number; time: number; then: () => void } | null = null;
let open = false, outside = false, ajar = false, dirty = true, glare = 0, t = 0, last = 0, label = '', home = () => {};

function line(text: string, cls = '') {
  const p = document.createElement('p');
  p.textContent = text;
  p.className = cls;
  log.append(p);
  while (log.children.length > 14) log.firstElementChild!.remove();
}
/** Move through the scene, then do something. */
function move(to: Partial<Way>, time: number, then: () => void) {
  if (still) {
    Object.assign(way, to);
    dirty = true;
    return then();
  }
  anim = { from: { ...way }, to, at: 0, time, then };
  show();
}

/* ---- choices, under the prompt ---- */
type Act = { name: string; note: string; go: () => void };
const SIT: Act = {
  name: 'sit', note: 'down',
  go: () => move({ sit: 1 }, 2000, () => {
    line('you sit. behind you the door closes itself, politely.');
    move({ lamp: 0 }, 1100, () => {
      line('the lamp goes out. the rest of this isn’t carved yet.');
      show();
    });
  }),
};
const LEAVE: Act = { name: 'leave', note: 'it’ll all still be here', go: () => leave() };
const choices = () => (!anim && way.walk === 1 && !way.sit ? [SIT, LEAVE] : [LEAVE]);
function show() {
  const had = acts.contains(document.activeElement);
  const next = choices().map((a) => {
    const old = acts.querySelector<HTMLButtonElement>(`[data-id="${a.name}"]`);
    if (old) return old;
    const b = document.createElement('button'), name = document.createElement('span'), note = document.createElement('small');
    b.type = 'button';
    b.dataset.id = name.textContent = a.name;
    note.textContent = a.note;
    b.append(name, note);
    b.onclick = a.go;
    return b;
  });
  [...acts.children].forEach((b) => next.includes(b as HTMLButtonElement) || b.remove());
  next.forEach((b, i) => acts.children[i] !== b && acts.insertBefore(b, acts.children[i] ?? null));
  if (had && !acts.contains(document.activeElement)) next[0].focus({ preventScroll: true });
}

/* ---- what gets typed ---- */
const ASK: Record<string, string> = {
  help: 'type one of the words under the prompt, or click it. leave whenever you like.',
  ls: 'a desk, a stool, a lamp, a block of wood.',
  lights: 'there’s only the lamp.',
  sweep: 'you sweep. the floor doesn’t notice.',
  sudo: 'no.',
  whoami: 'hard to say in this light.',
};
function hear(text: string) {
  const [c, to = ''] = text.toLowerCase().split(/\s+/).map((w) => w.replace(/\W/g, '')).filter(Boolean);
  if (!c) return;
  if (['exit', 'quit', 'home', 'logout', 'bye'].includes(c) || (c === 'cd' && ['', 'home'].includes(to))) return leave();
  if (c === 'cd' && to !== 'darkroom') {
    const link = [...document.querySelectorAll<HTMLAnchorElement>('.hero .ls a')].find((a) => a.getAttribute('href') === '/' + to);
    if (link) return void (location.href = link.href);
  }
  line('$ ' + text.trim(), 'you');
  const act = choices().find((a) => a.name === c);
  if (act) act.go();
  else line(Object.hasOwn(ASK, c) ? ASK[c] : `you can’t ${c} in here.`);
}

/* ---- the picture ---- */
function paint() {
  const { cols, rows } = carving.figure!();
  Object.assign(figure, { cols, rows });
  stage.setAttribute('aria-label', way.walk ? 'A desk with a lamp and a block of wood on a turntable, drawn in text' : 'A door, drawn in text');
  doorway(way, figure, t, glare).forEach((x, i) => (layers[i].textContent = x));
}
function tick(ms: number) {
  if (!open) return;
  requestAnimationFrame(tick);
  if (ms - last < 66) return;
  const dt = Math.min(0.2, (ms - last) / 1000);
  last = ms;
  t += still ? 0 : dt;
  const to = isLight() && !root.classList.contains('dim') ? 1 : 0;
  if (glare !== to) (glare = still ? to : to ? Math.min(1, glare + dt) : Math.max(0, glare - dt)), (dirty = true);
  if (anim) {
    const a = anim, p = Math.min(1, (a.at += dt * 1000) / a.time);
    for (const k of Object.keys(a.to) as ('morph' | 'open' | 'walk' | 'sit' | 'lamp')[]) way[k] = a.from[k] + (a.to[k]! - a.from[k]) * p;
    dirty = true;
    if (p >= 1) {
      anim = null;
      a.then();
    }
  } else if (outside) {
    /* it gives a little when you reach for it, and the light under it isn't steady */
    if (!still && stage.getBoundingClientRect().bottom > 0) {
      way.open += ((ajar ? 0.13 : 0) - way.open) * Math.min(1, dt * 7);
      dirty = true;
    }
  } else dirty ||= !still && way.lamp > 0;
  if (dirty && open) {
    dirty = false;
    paint();
  }
}

/* ---- coming and going ---- */
/** Slide the picture to where the new layout puts it, instead of letting it jump. */
function shift(change: () => void) {
  const a = stage.getBoundingClientRect();
  change();
  const b = stage.getBoundingClientRect();
  if (!still && b.width) stage.animate([{ transformOrigin: '0 0', transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width})` }, { transformOrigin: '0 0', transform: 'none' }], { duration: 600, easing: 'ease' });
}
/** Put the scene over the carving. */
function appear() {
  open = true;
  label = stage.getAttribute('aria-label') ?? '';
  figure = carving.figure!();
  way = OUTSIDE();
  glare = +isLight();
  paint();
  carving.rest!(true);
  stage.append(screen);
  last = performance.now();
  requestAnimationFrame(tick);
}
/** And take it away again. */
function vanish() {
  open = outside = false;
  anim = null;
  screen.remove();
  root.classList.remove('dim', 'door');
  stage.setAttribute('aria-label', label);
  carving.rest!(false);
}
/** Just look: the carving turns into the door, and the rest of the page stays as it was. */
export function peek() {
  if (open) return;
  anim = null;
  appear();
  outside = true;
  ajar = false;
  root.classList.add('door');
  $('#fig')!.className = '';
  $('#what')!.textContent = 'A door';
  $<HTMLAnchorElement>('#what')!.href = '/#darkroom';
  $('#obj')!.textContent = 'behind the shavings';
  /* asking for another carving puts the new block where the door was */
  carving.drop = () => {
    carving.drop = undefined;
    outside = false;
    root.classList.remove('door');
    figure = carving.figure!();
    move({ morph: 0, open: 0 }, 900, vanish);
  };
  move({ morph: 1 }, 1500, () => {});
}
stage.addEventListener('pointerenter', (e) => (ajar = e.pointerType === 'mouse'));
stage.addEventListener('pointerleave', () => (ajar = false));
stage.addEventListener('click', () => outside && !anim && (location.hash = 'darkroom'));
['lights', 'resize'].forEach((n) => addEventListener(n, () => (dirty = true)));

/** Go through it: the page dims, the door opens, and you walk to the desk. */
export function enter(left: () => void) {
  if (open && !outside) return;
  home = left;
  carving.drop = undefined;
  anim = null;
  const seen = outside ? way.morph : 0;
  if (outside) root.classList.remove('door');
  else appear();
  outside = false;
  carving.game = hear;
  carving.leave = () => leave(false);
  scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  root.classList.add('dim');
  /* the browser's own bars, on phones */
  $<HTMLMetaElement>('meta[name=theme-color]')!.content = '#0e0c09';
  /* if the door is already up, only wait for the page to go dark */
  move({ morph: 1 }, seen < 1 ? 1500 * (1 - seen) : 900, () => {
    shift(() => {
      root.classList.add('game');
      form.classList.add('g');
      sign.textContent = '~/darkroom';
      input.placeholder = '';
      log.replaceChildren();
      form.before(log);
      form.after(acts);
      show();
    });
    if (!touch) input.focus({ preventScroll: true });
    line('it isn’t locked.');
    move({ open: 1 }, 1500, () => move({ walk: 1 }, 3000, () => {
      line('a desk, a stool, a lamp somebody left on. there’s a block of wood on a turntable.');
      show();
    }));
  });
}
function leave(slowly = true) {
  if (!open) return;
  const inside = root.classList.contains('game');
  const out = () => {
    vanish();
    dispatchEvent(new Event('lights'));
    $<HTMLMetaElement>('meta[name=theme-color]')!.content = getComputedStyle(root).getPropertyValue('--bg').trim();
    home();
  };
  carving.game = carving.leave = undefined;
  if (location.hash === '#darkroom') history.replaceState(null, '', location.pathname);
  way = { ...OUTSIDE(), morph: 1, open: 1 };
  anim = null;
  if (inside)
    shift(() => {
      root.classList.remove('game');
      form.classList.remove('g');
      sign.textContent = '~';
      input.placeholder = touch ? 'type help' : 'type help, or press / from anywhere';
      log.remove();
      acts.remove();
    });
  if (!slowly || still) return out();
  /* the door shuts, then turns back into whatever was being carved */
  move({ open: 0 }, 700, () => move({ morph: 0 }, 900, out));
}
