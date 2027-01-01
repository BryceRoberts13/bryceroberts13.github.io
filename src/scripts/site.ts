/** Everything shared by all pages: spinning objects, link previews, lights, photo layouts and the prompt. */
import { $, $$, carving, isLight, length, paint, projects, still, store, touch, type Project } from './dom';
import { DOOR, load, save } from './dark';
import { hero } from './objects';

/* objects: rows spin on hover, page headers spin all the time */
let spinning: HTMLElement | null = null;
const tablet = matchMedia('(min-width: 641px) and (max-width: 1400px) and (min-height: 501px) and (pointer: coarse)');
const row = (e: Event) => {
  if (tablet.matches && (e as PointerEvent).pointerType === 'touch') return;
  spinning = (e.target as Element).closest?.('.row')?.querySelector<HTMLElement>('.th') ?? null;
};
/* nothing hovers on a tablet, so the row nearest the middle of the screen spins */
const inRows = $$('.row .th');
function middle() {
  let best = innerHeight * 0.4, found: HTMLElement | null = null;
  for (const e of inRows) {
    if (!e.isConnected) continue;
    const r = e.getBoundingClientRect(), off = Math.abs(r.top + r.height / 2 - innerHeight / 2);
    if (off < best) (best = off), (found = e);
  }
  return found;
}
document.addEventListener('pointerover', row);
document.addEventListener('focusin', row);
if (!still) {
  let last = 0, yaw = 0.62;
  const always = $$('[data-spin]');
  const tick = (t: number) => {
    requestAnimationFrame(tick);
    if (t - last < 66) return;
    const dt = Math.min(0.2, (t - last) / 1000);
    last = t;
    const now = spinning?.isConnected ? spinning : tablet.matches ? middle() : null;
    if (now) paint(now, (yaw += dt * 1.5));
    always.forEach((e) => {
      const r = e.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) paint(e, t / 2600);
    });
  };
  requestAnimationFrame(tick);
}

/* previews on links to projects */
const pop = $('#pop')!;
function preview(a: HTMLAnchorElement, p: Project) {
  const th = document.createElement('div'), b = document.createElement('b'), text = document.createElement('p');
  th.className = 'th';
  th.dataset.o = p.shape;
  th.dataset.c = '40';
  ['r0', 'r1', 'r2'].forEach((c) => (th.appendChild(document.createElement('pre')).className = c));
  b.textContent = p.title;
  text.textContent = p.text;
  pop.className = p.topic;
  pop.replaceChildren(th, b, text);
  pop.hidden = false;
  paint(th);
  const r = a.getBoundingClientRect(), h = pop.offsetHeight;
  pop.style.left = Math.max(12, Math.min(innerWidth - pop.offsetWidth - 16, r.left)) + scrollX + 'px';
  pop.style.top = (r.bottom + h + 14 > innerHeight ? r.top - h - 8 : r.bottom + 8) + scrollY + 'px';
  spinning = th;
}
const hide = () => {
  pop.hidden = true;
  spinning = null;
};
$$<HTMLAnchorElement>('main a[href^="/projects/"]').forEach((a) => {
  const p = projects.find((p) => p.url === a.getAttribute('href')?.replace(/\/$/, ''));
  if (!p || a.closest('.row, .more, #cap')) return;
  /* not on touch: it would cover the page the tap is opening, and iOS can spend the first tap on it */
  a.addEventListener('pointerenter', (e) => e.pointerType !== 'touch' && preview(a, p));
  a.addEventListener('focus', () => a.matches(':focus-visible') && preview(a, p));
  a.addEventListener('pointerleave', hide);
  a.addEventListener('blur', hide);
});

/* lights */
const button = $('#theme')!;
const label = () => {
  button.textContent = isLight() ? 'lights off' : 'lights on';
  /* colours the browser's own bars on phones */
  $<HTMLMetaElement>('meta[name=theme-color]')!.content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
};
function lights(on = !isLight()) {
  document.documentElement.classList.toggle('light', on);
  store('br-lights', on ? 'on' : 'off');
  label();
  $$('.th').forEach((e) => paint(e));
  dispatchEvent(new Event('lights'));
}
label();
button.onclick = () => lights();
if (isLight()) $$('.th').forEach((e) => paint(e));

/* hidden themes: the colours are in styles/themes.css, and only "ls -a" gives them away */
const THEMES = ['catppuccin', 'walnut', 'gruvbox', 'everforest', 'rosepine', 'nord', 'dracula'];
function theme(name: string) {
  const root = document.documentElement;
  /* the start of a name is enough: nobody can spell catppuccin */
  const pick = name && THEMES.find((t) => t.startsWith(name));
  /* catppuccin is the default, so picking it is the same as turning themes off */
  if (pick === 'catppuccin' || ['off', 'none', 'default', 'reset'].includes(name)) {
    delete root.dataset.theme;
    store('br-theme', '');
    label();
    return pick ? 'theme: catppuccin' : 'theme: back to normal';
  }
  if (!pick) return `${THEMES.join(', ')}\ntheme walnut   to try one\ntheme off      to go back`;
  root.dataset.theme = pick;
  store('br-theme', pick);
  label();
  return `theme: ${pick}`;
}

/* photo layouts */
const OPT = { layout: ['justified', 'masonry', 'grid', 'contained'], spacing: ['balanced', 'compact', 'spacious'] };
type Key = keyof typeof OPT;
const G: Record<Key, string> = { layout: 'justified', spacing: 'balanced' };
try {
  const saved = JSON.parse(store('br-photos') || '{}');
  for (const k of Object.keys(OPT) as Key[]) if (OPT[k].includes(saved[k])) G[k] = saved[k];
} catch {}
const figures = new Map<HTMLElement, HTMLElement[]>();

function gallery(host: HTMLElement) {
  const box = host.querySelector<HTMLElement>('.gal')!, W = host.clientWidth;
  if (!figures.has(host)) figures.set(host, [...box.querySelectorAll<HTMLElement>('figure')]);
  const all = figures.get(host)!, n = all.length, ratio = (f: HTMLElement) => +f.dataset.r!;
  const small = W < 600, row = length(host, '--row'), k = length(host, '--u') || 1;
  const gap = { compact: 4, balanced: small ? 12 : 18, spacious: small ? 26 : 52 }[G.spacing]! * k;
  /* on big screens photos grow with the window, up to about the size of the originals */
  const most = row ? Math.min(900, row * 1.75) : small ? 300 : 430;
  const make = (cls: string, style: string, kids: HTMLElement[]) => {
    const d = document.createElement('div');
    d.className = cls;
    d.style.cssText = style;
    d.append(...kids);
    return d;
  };
  const cap = (c: number) => (row ? `max-width:${c * most}px` : '');
  host.dataset.w = String(W);
  host.querySelector('.p i')!.textContent = `--layout ${G.layout} --spacing ${G.spacing}`;
  box.className = `gal on ${G.layout} ${G.spacing}`;
  all.forEach((f) => (f.style.flex = ''));
  if (G.layout === 'justified') {
    const sum = all.reduce((s, f) => s + ratio(f), 0), count = Math.max(1, Math.round(sum / (W / (row || (small ? 170 : 270)))));
    const rows: HTMLElement[][] = Array.from({ length: count }, () => []);
    let s = 0;
    all.forEach((f) => {
      rows[Math.min(count - 1, Math.floor(((s + ratio(f) / 2) / sum) * count))].push(f);
      s += ratio(f);
      f.style.flex = `${ratio(f)} 1 0`;
    });
    box.replaceChildren(
      ...rows.filter((r) => r.length).map((r) => {
        const wide = Math.min(W, most * r.reduce((s, f) => s + ratio(f), 0));
        return make('just', `gap:${gap}px;margin-bottom:${gap}px;max-width:${wide}px`, r);
      }),
    );
  } else if (G.layout === 'masonry') {
    const cols = Array.from({ length: Math.min(n, small ? 2 : row ? Math.max(3, Math.round(W / (row * 1.1))) : 3) }, () => ({ h: 0, kids: [] as HTMLElement[] }));
    all.forEach((f) => {
      const c = cols.reduce((x, y) => (y.h < x.h - 0.01 ? y : x));
      c.h += 1 / ratio(f) + 0.12;
      c.kids.push(f);
    });
    box.replaceChildren(make('cols', `gap:${gap}px;${cap(cols.length)}`, cols.map((c) => make('', `display:grid;gap:${gap}px`, c.kids))));
  } else {
    const c = Math.min(n, small ? 2 : n < 4 ? 2 : n < 5 ? 3 : 4);
    box.replaceChildren(make('cell', `gap:${gap}px;grid-template-columns:repeat(${c},minmax(0,1fr));${cap(c)}`, all));
  }
}
const galleries = () => $$('[data-gal]').forEach(gallery);
galleries();
addEventListener('resize', () => $$('[data-gal]').forEach((h) => +h.dataset.w! !== h.clientWidth && gallery(h)));

/* the shavings on the home page, and what is behind them */
function door() {
  const ls = $('.hero .ls'), { open, looked } = load();
  $('#door')?.remove();
  if (!ls || !open) return;
  const li = document.createElement('li'), a = document.createElement('a'), name = document.createElement('span'), text = document.createElement('span');
  li.id = 'door';
  a.href = looked ? '/#darkroom' : '/#look';
  name.className = 'm';
  name.textContent = 'darkroom/';
  text.textContent = looked ? 'a door, with a light under it' : 'was that always there?';
  a.append(name, text);
  li.append(a);
  ls.append(li);
}
door();
carving.sweep = () => {
  if (!carving.take) return 'nothing to sweep in here.';
  const n = carving.take(), dark = load(), was = dark.open;
  if (!n) return 'the floor’s clean. give it a second.';
  dark.shavings += n;
  dark.open ||= dark.shavings >= DOOR;
  save(dark);
  door();
  const text = `shavings: ${dark.shavings}` + (dark.open && !was ? '\nthere’s a door behind the pile. try ls' : '');
  const tally = $('#swept')!;
  tally.hidden = false;
  tally.textContent = text.replace('\n', '. ');
  return text;
};

/* the prompt */
const PAGES: Record<string, string> = { home: '/', projects: '/projects', garden: '/garden', puzzles: '/puzzles', resume: '/resume' };
const go = (url: string) => void (location.href = url);
const near = (e: HTMLElement) => {
  /* put the on-screen keyboard away so the result is visible */
  if (touch) (document.activeElement as HTMLElement | null)?.blur();
  const r = e.getBoundingClientRect();
  if (r.top < 0 || r.top > innerHeight - 160) e.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
};
/* "layout grid", "spacing compact", "layout grid compact" and "--layout grid" all work */
function photos(words: string[]) {
  const host = $('[data-gal]');
  if (!host) return 'no photos on this page.';
  let hit = false;
  for (const k of Object.keys(OPT) as Key[])
    for (const w of words) if (OPT[k].includes(w)) (G[k] = w), (hit = true);
  if (!hit) return `layout   ${OPT.layout.join(', ')}\nspacing  ${OPT.spacing.join(', ')}`;
  store('br-photos', JSON.stringify(G));
  galleries();
  near(host);
  return `photos: ${G.layout}, ${G.spacing}`;
}
const SAY: Record<string, () => string> = {
  help: () =>
    'ls              what’s here\ncd projects     go there\ncarve whale     or airpods, belts, chain\nlayout grid     or masonry, contained, justified\nspacing compact or balanced, spacious\nlights          on or off',
  ls: () => 'projects/  garden/  puzzles/  resume' + (load().open ? '  darkroom/' : ''),
  sweep: () => carving.sweep!(),
  whoami: () => 'you tell me',
  knock: () => (document.documentElement.classList.contains('door') ? 'nobody answers. the light under it flickers.' : 'on what?'),
  play: () => (load().open ? (load().looked ? 'cd darkroom' : 'ls darkroom') : 'nothing here yet. the floor could use a sweep, though.'),
  sudo: () => 'no.',
  vim: () => 'you’d never leave.',
  clear: () => '',
};
function run(words: string[]): string | void {
  const [c, d = ''] = words;
  if (d === 'darkroom' && load().open) {
    if (['ls', 'cat'].includes(c)) return look();
    if (['cd', 'open'].includes(c)) return load().looked ? go('/#darkroom') : 'too dark to tell what you’d be walking into.\ntry ls darkroom first';
  }
  if (c === 'theme' || c === 'themes') return theme(words.slice(1).join(''));
  if (d === 'themes' && ['ls', 'cd', 'cat', 'open'].includes(c)) return theme('');
  if (c === 'ls' && ['a', 'la', 'al'].includes(d)) return `.themes/  ${SAY.ls()}`;
  if (['cd', 'open', 'cat'].includes(c)) {
    const to = Object.hasOwn(PAGES, d) ? PAGES[d] : projects.find((p) => p.name === d)?.url;
    if (to) return go(to);
    if (c === 'cd') return d ? `${d}: no such place. try ls` : go('/');
  }
  if (c === 'lights') {
    lights(d === 'on' ? true : d === 'off' ? false : undefined);
    return isLight() ? 'on' : 'off';
  }
  if (c === 'carve') {
    const i = hero.findIndex((h) => h.shape === d);
    if (i < 0) return 'carve ' + hero.map((h) => h.shape).join(', ');
    if (!carving.pick) {
      store('br-hero', String(i));
      return go('/');
    }
    carving.pick(i);
    near($('#fig')!);
    return 'carving: ' + hero[i].what;
  }
  if (['layout', 'spacing', 'photos', 'open'].includes(c)) return photos(words);
  return Object.hasOwn(SAY, c) ? SAY[c]() : `${c}: not found. try help`;
}
document.addEventListener('submit', (e) => {
  const form = e.target as HTMLFormElement;
  if (!form.matches('.sh')) return;
  e.preventDefault();
  const input = form.querySelector('input')!;
  if (carving.game) {
    const text = input.value;
    input.value = '';
    return carving.game(text);
  }
  const words = input.value.toLowerCase().split(/[\s=]+/).map((w) => w.replace(/\W/g, '')).filter(Boolean);
  input.value = '';
  if (!words.length) return;
  /* put an on-screen keyboard away first, it covers the answer and the photos */
  const screen = visualViewport;
  if (screen && screen.height * screen.scale < document.documentElement.clientHeight - 150) input.blur();
  const out = form.nextElementSibling!, text = run(words) ?? '';
  out.textContent = text;
  /* tables of commands shrink to fit a phone instead of wrapping */
  out.classList.toggle('long', text.split('\n').some((l) => l.length > 38) && text.includes('\n'));
});
addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.metaKey || e.ctrlKey || /INPUT|TEXTAREA/.test((e.target as Element).tagName)) return;
  e.preventDefault();
  const off = (x: Element) => Math.abs(x.getBoundingClientRect().top - innerHeight / 2);
  const input = $$('.sh input').sort((a, b) => off(a) - off(b))[0];
  if (input) input.focus();
  else go('/#cmd');
});
/* no / key to mention on a touch screen */
if (touch) $('#cmd')?.setAttribute('placeholder', 'type help');
if (location.hash === '#cmd') $('#cmd')?.focus();

/* "ls darkroom" shows the door where the carving was. Going through it is a separate thing. */
function look() {
  if (!$('#stage')) return go('/#look');
  const dark = load();
  dark.looked = true;
  save(dark);
  door();
  room().then(({ peek }) => {
    peek();
    near($('#fig')!);
  });
  return `a door. shut, not locked. there’s a light on under it.\n${touch ? 'tap it' : 'cd darkroom'} to go in`;
}
/* the room only loads when somebody finds it */
async function room() {
  const [it] = await Promise.all([import('./darkroom'), carving.figure || new Promise((done) => addEventListener('load', done, { once: true }))]);
  return it;
}
async function knock() {
  if (location.hash === '#look') {
    history.replaceState(null, '', location.pathname);
    if (carving.game || !load().open || !$('#stage')) return;
    $('#cmd-say')!.textContent = look() ?? '';
    return;
  }
  if (location.hash !== '#darkroom') return carving.leave?.();
  if (carving.game || !$('#stage') || !load().open) return;
  /* a link straight to the room still stops at the door the first time */
  if (!load().looked) return void (location.hash = 'look');
  const { enter } = await room();
  if (carving.game) return;
  hide();
  $('#cmd-say')!.textContent = '';
  enter(() => {
    door();
    $('#cmd-say')!.textContent = 'it’ll keep. cd darkroom to go back.';
  });
}
addEventListener('hashchange', knock);
knock();
