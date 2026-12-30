/** Picks a view of Marin for this visit and wires up its buttons. */
import { view } from './view';

type V = { src: string; alt: string; place: string; by?: string; license?: string; page?: string; fog: number; low: number; pos: string };
const list: V[] = JSON.parse(document.querySelector('.views')!.textContent!);
const host = document.querySelector<HTMLElement>('.view')!;
const next = document.querySelector<HTMLButtonElement>('[data-view=next]');
const photo = document.querySelector<HTMLButtonElement>('[data-view=photo]')!;
const KEY = 'br-view';
let n = 0;
try {
  n = host.dataset.start ? +host.dataset.start : +(localStorage.getItem(KEY) ?? 0) % list.length;
} catch {}

const img = document.createElement('img');
host.classList.add('live');
host.append(img);
let api: ReturnType<typeof view> | undefined;

function show(i: number) {
  n = i % list.length;
  const v = list[n];
  host.dataset.fog = String(v.fog);
  host.dataset.low = String(v.low);
  host.style.setProperty('--pos', v.pos);
  img.alt = v.alt;
  img.src = v.src;
  const p = document.querySelector('.credit')!, b = document.createElement('b');
  b.textContent = v.place;
  if (v.by) {
    const a = document.createElement('a');
    a.textContent = v.by;
    a.href = v.page!;
    p.replaceChildren(b, ' Photo: ', a, `, ${v.license}`);
  } else p.replaceChildren(b, ' My photo.');
  try {
    if (next) localStorage.setItem(KEY, String((n + 1) % list.length));
  } catch {}
}
show(n);
api = view(host);
next?.addEventListener('click', () => show(n + 1));
photo.addEventListener('click', () => {
  const on = api!.toggle();
  photo.setAttribute('aria-pressed', String(on));
  photo.textContent = on ? 'back to text' : 'show the photo';
});
