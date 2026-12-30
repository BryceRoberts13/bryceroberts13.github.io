/**
 * Draws a photo as text. Each character cell is sampled as a 2 by 3 grid and
 * matched to the character whose ink sits in the same places, so trunks,
 * cables and ridgelines keep their edges. Fog drifts across, and the photo
 * underneath shows through around the pointer.
 */
const { floor, min, max, hypot, sin, round } = Math;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FONT = '"IBM Plex Mono", ui-monospace, Menlo, monospace';
const GLYPHS = ' .\'`,-_:;"^~!|/\\()<>+=*irclvxzsoeanuJLTYIf17tjCUVXZOQ0#%&8BMW@';
const LEVELS = 9;

let shapes: Float32Array[] | null = null;
const memo = new Map<number, string>();

/** How much ink each character puts in each sixth of its cell. */
function measure() {
  const w = 24, h = 40, c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.font = `500 38px ${FONT}`;
  g.textBaseline = 'middle';
  g.textAlign = 'center';
  const top = new Float32Array(6);
  const all = [...GLYPHS].map((ch) => {
    g.clearRect(0, 0, w, h);
    g.fillText(ch, w / 2, h / 2 + 2);
    const d = g.getImageData(0, 0, w, h).data, v = new Float32Array(6);
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) v[floor((y * 3) / h) * 2 + floor((x * 2) / w)] += d[(y * w + x) * 4 + 3];
    v.forEach((n, i) => (top[i] = max(top[i], n)));
    return v;
  });
  const peak = max(...top);
  all.forEach((v) => v.forEach((n, i) => (v[i] = n / peak)));
  shapes = all;
}

function match(q: number[]) {
  let key = 0;
  for (const n of q) key = key * LEVELS + n;
  let ch = memo.get(key);
  if (ch) return ch;
  let best = 1e9;
  shapes!.forEach((s, i) => {
    let d = 0;
    for (let k = 0; k < 6; k++) {
      const e = s[k] - q[k] / (LEVELS - 1);
      d += e * e;
    }
    if (d < best) {
      best = d;
      ch = GLYPHS[i];
    }
  });
  memo.set(key, ch!);
  return ch!;
}

const hash = (x: number, y: number) => {
  const n = sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - floor(n);
};
const smooth = (x: number, y: number) => {
  const i = floor(x), j = floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b;
};
const cloud = (x: number, y: number) => smooth(x, y) * 0.55 + smooth(x * 2.1 + 9, y * 2.1) * 0.3 + smooth(x * 4.3, y * 4.3 + 5) * 0.15;

export function view(host: HTMLElement) {
  const img = host.querySelector('img')!, canvas = document.createElement('canvas'), g = canvas.getContext('2d')!;
  canvas.setAttribute('aria-hidden', 'true');
  let cols = 0, rows = 0, cw = 0, ch = 0, lum = new Float32Array(0), tint: string[] = [], last: string[] = [], shown = 0;
  let px = -1, py = -1, reach = 0, want = 0, seen = true, before = 0, clock = Math.random() * 60;
  const light = () => document.documentElement.classList.contains('light');

  function sample() {
    const W = host.clientWidth, H = host.clientHeight;
    if (!W || !H || !img.naturalWidth) return;
    const dpr = min(2, devicePixelRatio || 1);
    ch = W < 560 ? 8 : 9;
    cw = ch * 0.6;
    cols = Math.ceil(W / cw);
    rows = Math.ceil(H / ch);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.font = `500 ${ch * 1.02}px ${FONT}`;
    g.textBaseline = 'middle';
    g.textAlign = 'center';
    /* same crop as object-fit: cover */
    const o = document.createElement('canvas'), w = cols * 2, h = rows * 3;
    o.width = w;
    o.height = h;
    const k = max((cols * cw) / img.naturalWidth, (rows * ch) / img.naturalHeight), sw = (cols * cw) / k, sh = (rows * ch) / k;
    const [fx, fy] = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
    const c = o.getContext('2d', { willReadFrequently: true })!;
    c.imageSmoothingQuality = 'high';
    c.drawImage(img, (img.naturalWidth - sw) * fx, (img.naturalHeight - sh) * fy, sw, sh, 0, 0, w, h);
    const d = c.getImageData(0, 0, w, h).data, n = w * h;
    lum = new Float32Array(n);
    for (let i = 0; i < n; i++) lum[i] = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255;
    const s = [...lum].sort((a, b) => a - b), a = s[floor(n * 0.03)], b = s[floor(n * 0.985)];
    for (let i = 0; i < n; i++) lum[i] = max(0, min(1, (lum[i] - a) / (b - a || 1)));
    /* expose for the middle tone, so a bright sky isn't a wall of one letter */
    const mid = max(0.02, min(0.98, (s[floor(n / 2)] - a) / (b - a || 1))), e = max(0.7, min(2.3, Math.log(light() ? 0.6 : 0.36) / Math.log(mid)));
    for (let i = 0; i < n; i++) lum[i] = lum[i] ** e * 0.92;
    /* lift local contrast so bark and needles read */
    const blur = lum.slice(), r = 5;
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        let t = 0, m = 0;
        for (let q = -r; q <= r; q += 2) {
          const xx = x + q, yy = y + q;
          if (xx >= 0 && xx < w) (t += lum[y * w + xx]), m++;
          if (yy >= 0 && yy < h) (t += lum[yy * w + x]), m++;
        }
        blur[y * w + x] = t / m;
      }
    for (let i = 0; i < n; i++) lum[i] = max(0, min(1, lum[i] + (lum[i] - blur[i]) * 0.9));
    const day = light();
    tint = [];
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const p = ((y * 3 + 1) * w + x * 2) * 4;
        let R = d[p], G = d[p + 1], B = d[p + 2];
        const L = max(12, R * 0.3 + G * 0.59 + B * 0.11), to = day ? 30 + L * 0.42 : 70 + L * 0.68, mix = 0.62;
        const q = (v: number) => round(max(0, min(255, (to + (v - L) * mix * (to / L > 2.2 ? 2.2 : to / L)) )) / 10) * 10;
        tint.push(`rgb(${q(R)},${q(G + (day ? 0 : 1))},${q(B - (day ? 6 : 4))})`);
      }
    last = Array(cols * rows).fill('');
    g.clearRect(0, 0, W, H);
    paint(true);
  }

  function paint(all = false) {
    if (!cols) return;
    const fog = +host.dataset.fog!, low = +host.dataset.low!;
    const day = light(), w = cols * 2, v = [0, 0, 0, 0, 0, 0], bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const i = y * cols + x, X = (x + 0.5) * cw, Y = (y + 0.5) * ch;
        let id = '', c = '';
        const open = reach > 0 && hypot(X - px, Y - py) < reach * (0.86 + 0.28 * hash(x, y));
        if (open) id = 'open';
        else {
          let f = 0;
          if (fog) {
            const up = min(1, max(0, (y / rows - low + 0.42) / 0.42)) * min(1, max(0, (1.12 - y / rows) / 0.3));
            f = fog * up * max(0, min(1, (cloud(x * 0.022 - clock * 0.05, y * 0.06 + clock * 0.012) - 0.36) * 2.6));
          }
          for (let k = 0; k < 6; k++) {
            let l = lum[(y * 3 + floor(k / 2)) * w + x * 2 + (k % 2)];
            l += (0.78 - l) * f;
            if (day) l = 1 - l;
            v[k] = round(max(0, min(1, l + (hash(x + k * 7, y) - 0.5) * 0.09)) * (LEVELS - 1));
          }
          c = match(v);
          id = c;
        }
        if (!all && last[i] === id) continue;
        last[i] = id;
        if (id === 'open') g.clearRect(x * cw, y * ch, cw + 0.5, ch + 0.5);
        else {
          g.fillStyle = bg;
          g.fillRect(x * cw, y * ch, cw + 0.5, ch + 0.5);
          if (c !== ' ') {
            g.fillStyle = tint[i];
            g.fillText(c, X, Y + 0.5);
          }
        }
      }
    if (!shown) {
      shown = 1;
      host.classList.add('drawn');
    }
  }

  function tick(t: number) {
    requestAnimationFrame(tick);
    if (!seen || t - before < 80) return;
    const dt = min(0.2, (t - before) / 1000);
    before = t;
    const moving = Math.abs(want - reach) > 1;
    reach = moving ? reach + (want - reach) * (still ? 1 : 0.42) : want;
    if (reach < 2) reach = 0;
    if (!still) clock += dt;
    if ((!still && +host.dataset.fog!) || moving || want) paint();
  }

  const start = async () => {
    try {
      await document.fonts.load(`500 20px ${FONT}`);
      await img.decode();
    } catch {
      if (!img.naturalWidth) return;
    }
    if (!shapes) measure();
    img.after(canvas);
    sample();
    new ResizeObserver(sample).observe(host);
    new IntersectionObserver((e) => (seen = e[0].isIntersecting)).observe(host);
    addEventListener('lights', sample);
    img.addEventListener('load', sample);
    requestAnimationFrame(tick);
  };
  const at = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    px = e.clientX - r.left;
    py = e.clientY - r.top;
  };
  let all = false;
  const size = () => (all ? hypot(host.clientWidth, host.clientHeight) * 1.2 : 0);
  host.addEventListener('pointermove', (e) => {
    if (all) return;
    at(e);
    want = min(120, host.clientWidth * 0.2);
  });
  host.addEventListener('pointerleave', () => (want = size()));
  start();
  return {
    /** Show the whole photo, or go back to text. */
    toggle(on = !all) {
      all = on;
      if (px < 0 || all) (px = host.clientWidth / 2), (py = host.clientHeight / 2);
      want = size();
      return all;
    },
  };
}
