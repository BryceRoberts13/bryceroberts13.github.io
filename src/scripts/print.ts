/** Gets a page ready for paper. The look is in styles/print.css; this is what CSS can't reach. */
import { $, $$, paint } from './dom';

const root = document.documentElement;

/* photos: load the ones not scrolled to yet */
const load = () => $$<HTMLImageElement>('img[loading=lazy]').forEach((i) => (i.loading = 'eager'));

/* sculptures: shade them for white paper, and put them back after */
function paper(on: boolean) {
  if (root.classList.contains('print') === on) return;
  root.classList.toggle('print', on);
  if (on) load();
  $$('.th').forEach((e) => paint(e));
  dispatchEvent(new Event('lights'));
  /* the carving is sized to the screen, so tell print.css how many characters wide it is */
  const stage = $('#stage');
  stage?.style.setProperty('--cols', String(stage.textContent!.indexOf('\n')));
}
addEventListener('beforeprint', () => paper(true));
addEventListener('afterprint', () => paper(false));
matchMedia('print').addEventListener('change', (e) => paper(e.matches));

/* not every browser waits for photos before it prints, so computers fetch them once the rest of the page is in */
if (matchMedia('(hover: hover) and (pointer: fine)').matches) addEventListener('load', load);

/* films: a line with the address in place of the player */
$$<HTMLIFrameElement>('.video-embed iframe').forEach((f) => {
  const id = f.src.match(/embed\/([\w-]+)/)?.[1];
  if (!id) return;
  const p = document.createElement('p'), a = document.createElement('a');
  p.className = 'paper film-link m';
  p.hidden = true;
  a.href = `https://www.youtube.com/watch?v=${id}`;
  a.textContent = `youtube.com/watch?v=${id}`;
  p.append(`${f.title.replace(/ \(YouTube\)$/, '')}: `, a);
  f.after(p);
});
