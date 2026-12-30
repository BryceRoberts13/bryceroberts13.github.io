/** Filter and group the project list. The page is already grouped by year without this. */
import { $, $$ } from './dom';
const list = $('#list')!, rows = $$('#list .row');
let topic = 'all', group: 'year' | 'topic' = 'year';
function show() {
  const names: Record<string, string> = JSON.parse(list.dataset.topics!);
  const keep = rows.filter((r) => topic === 'all' || r.dataset.topic === topic);
  const keys = [...new Set(keep.map((r) => r.dataset[group]!))];
  list.replaceChildren(
    ...keys.flatMap((k) => {
      const h = document.createElement('h2');
      h.className = 'grp';
      h.textContent = names[k] ?? k;
      return [h, ...keep.filter((r) => r.dataset[group] === k)];
    }),
  );
  $$('#tags button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.t === topic)));
  $$('#views button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === group)));
}
$$('#tags button').forEach((b) => (b.onclick = () => ((topic = b.dataset.t!), show())));
$$('#views button').forEach((b) => (b.onclick = () => ((group = b.dataset.g as typeof group), show())));
