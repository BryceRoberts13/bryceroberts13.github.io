/**
 * The way into the darkroom: the carving on the home page turns into a door,
 * and behind it is a desk with a lamp. Drawn with the same distance functions
 * as the carvings, but seen through a camera that can walk.
 */
import { O } from './ascii';
import { carved } from './darkart';

const { abs, max, min, hypot, sin, cos, round, PI } = Math;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => t * t * (3 - 2 * t);
const box = (x: number, y: number, z: number, a: number, b: number, c: number) => {
  const p = abs(x) - a, q = abs(y) - b, s = abs(z) - c;
  return hypot(max(p, 0), max(q, 0), max(s, 0)) + min(max(p, q, s), 0);
};
/** What the home page was carving when the door was called for. */
export type Figure = { shape: string; block: number[]; k: number; yaw: number; tilt: number; zoom: number; cols: number; rows: number };
export type Way = { /** 0 is the carving, 1 the door. */ morph: number; open: number; walk: number; sit: number; lamp: number; frame: number; bites: number[][] };

const VOID = 0, WOOD = 1, KNOB = 2, ROOM = 3, DESK = 4, SHADE = 5, BULB = 6, BLOCK = 7, FRAME = 8, SUNK = 9;
const TALL = 1.1, WIDE = 0.55, DZ = 3;
const LAMP = [0.36, 0.5, DZ - 0.42];

export function doorway(w: Way, fig: Figure, t: number, /** 1 on a light page, where more ink means darker. */ glare = 0): string[] {
  const { cols: C, rows: R } = fig, m = ease(w.morph), swing = -1.75 * ease(w.open), ca = cos(swing), sa = sin(swing);
  const wood = carved(w.frame, w.bites);
  /* turn the short way round to face front */
  const turn = mix(fig.yaw - round(fig.yaw / (2 * PI)) * 2 * PI, 0, m), tip = mix(fig.tilt, 0, m);
  const cy = cos(turn), sy = sin(turn), cp = cos(tip), sp = sin(tip);
  let mat = VOID;

  const old = (x: number, y: number, z: number) => {
    const a = cy * x - sy * sp * y - sy * cp * z, b = cp * y - sp * z, c = -sy * x - cy * sp * y - cy * cp * z;
    const s = O[fig.shape](a, b, c);
    return fig.k > 0 ? min(s, max(box(a, b, c, fig.block[0], fig.block[1], fig.block[2]), s - fig.k)) : s;
  };
  const door = (x: number, y: number, z: number) => {
    const f = max(box(x, y, z, WIDE + 0.1, TALL + 0.1, 0.09), -max(abs(x) - WIDE, abs(y + 0.05) - TALL - 0.05));
    const u = x + WIDE, a = ca * u - sa * z - WIDE, c = sa * u + ca * z;
    let p = box(a, y, c, WIDE - 0.015, TALL - 0.015, 0.035);
    /* two sunken panels on each face */
    p = max(p, -box(a, y - 0.52, abs(c) - 0.035, 0.36, 0.4, 0.016), -box(a, y + 0.55, abs(c) - 0.035, 0.36, 0.36, 0.016));
    const k = hypot(a - 0.45, y + 0.06, abs(c) - 0.08) - 0.05;
    const inset = abs(a) < 0.35 && (abs(y - 0.52) < 0.39 || abs(y + 0.55) < 0.35);
    mat = k < p && k < f ? KNOB : f < p ? FRAME : inset ? SUNK : WOOD;
    return min(f, p, k);
  };
  const map = (x: number, y: number, z: number) => {
    if (m < 1) {
      const a = old(x, y, z), b = door(x, y, z);
      return mix(a, b, m) * 0.9;
    }
    let d = z < 0.9 ? door(x, y, z) : 9, k = mat;
    const put = (n: number, kind: number) => {
      if (n < d) (d = n), (k = kind);
    };
    put(max(abs(z) - 0.05, -max(abs(x) - WIDE, abs(y) - TALL)), VOID);
    put(y + TALL, ROOM);
    if (z > 0) put(min(2.1 - abs(x), 1.5 - y, 4.3 - z), ROOM);
    /* skip the furniture until the ray is near it */
    const near = box(x, y + 0.2, z - 2.75, 1.1, 1, 0.85);
    if (near > 0.25) put(near, k);
    else {
      const q = z - DZ;
      put(min(box(x, y + 0.32, q, 1.05, 0.035, 0.42), box(abs(x) - 0.95, y + 0.72, abs(q) - 0.34, 0.04, 0.38, 0.04), box(x, y + 0.42, q - 0.1, 0.9, 0.07, 0.3)), DESK);
      put(max(hypot(x, q) - 0.4, abs(y + 0.265) - 0.02), DESK);
      const s = 0.23, b = box(x, y + 0.09, q, 0.34, 0.17, 0.34);
      put(b > 0.1 ? b : wood(x / s, (y + 0.1) / s, -q / s) * s, BLOCK);
      const r = hypot(x - LAMP[0], z - LAMP[2]), h = y - LAMP[1];
      put(min(max(hypot(x - 0.75, q - 0.1) - 0.13, abs(y + 0.27) - 0.02), hypot(x - 0.75, max(abs(y - 0.16) - 0.44, 0), q - 0.1) - 0.018, hypot(max(abs(x - 0.555) - 0.195, 0), y - 0.6, q - 0.1 + (0.75 - x) * 1.33) * 0.6 - 0.012), DESK);
      put(max(abs(r - (0.1 + max(0, 0.12 - h) * 0.6)) - 0.012, abs(h - 0.02) - 0.1) * 0.8, SHADE);
      put(hypot(r, h) - 0.055, BULB);
      put(min(max(hypot(x + 0.12, z - 2.12) - 0.24, abs(y + 0.62) - 0.03), hypot(abs(x + 0.12) - 0.15, max(abs(y + 0.86) - 0.24, 0), abs(z - 2.12) - 0.15) - 0.022), DESK);
    }
    mat = k;
    return d;
  };

  /* start far off with a long lens, which matches the flat view of the carvings */
  const a = ease(w.walk), b = ease(w.sit), far = mix(14, 3.4, m), step = w.walk > 0 && w.walk < 1 ? abs(sin(w.walk * PI * 4)) * 0.035 : 0;
  const ex = 0, ey = mix(mix(0, 0.28, a), 0.3, b) + step, ez = mix(mix(-far, 0.75, a), 1.95, b);
  const lens = m < 1 ? mix(fig.zoom, 1.43, m) / far : mix(mix(1.43 / 3.4, 0.62, a), 0.5, b);
  const pitch = mix(mix(0, 0.1, a), 0.33, b), pc = cos(pitch), ps = sin(pitch);
  const glow = w.lamp * (0.94 + 0.06 * sin(t * 9) * sin(t * 5.3)), out = ['', '', '', ''], ramp = ' .:-=+*#%@';
  for (let j = 0; j < R; j++) {
    const v = (-(j + 0.5 - R / 2) / (R / 2)) * lens;
    for (let i = 0; i < C; i++) {
      const h = (((i + 0.5 - C / 2) * 0.6) / (R / 2)) * lens, n = 1 / hypot(h, v, 1);
      const dx = h * n, dy = (v * pc - ps) * n, dz = (v * ps + pc) * n;
      let s = m < 1 ? far - 2.2 : 0.02, hit = false, x = 0, y = 0, z = 0;
      for (let k = 0; k < 70 && s < far + 5; k++) {
        x = ex + dx * s, y = ey + dy * s, z = ez + dz * s;
        const q = map(x, y, z);
        if (q < 0.006) {
          hit = true;
          break;
        }
        s += max(q * 0.9, 0.007);
      }
      const kind = mat;
      let ch = ' ', l = 0;
      if (hit && !(m >= 1 && kind === VOID)) {
        const e = 0.012, A = map(x + e, y - e, z - e), B = map(x - e, y - e, z + e), D = map(x - e, y + e, z - e), G = map(x + e, y + e, z + e);
        const nx = A - B - D + G, ny = -A - B + D + G, nz = -A + B - D + G, u = hypot(nx, ny, nz) || 1;
        let lit = 0;
        if (m < 1 || (z < 0.12 && kind !== ROOM)) {
          lit = 0.16 + 0.8 * max(0, (nx * -0.5 + ny * 0.58 + nz * -0.64) / u);
          const face = kind === KNOB || kind === FRAME || kind === SUNK || kind === WOOD ? ease(m) : 0;
          lit += kind === SUNK ? -0.4 * face : kind === WOOD ? -0.12 * face : kind === KNOB ? 0.35 * face : 0;
          /* grain, running up the boards */
          lit += 0.035 * sin(x * 21 + sin(y * 2.2) * 1.4);
          l = m < 1 ? 1 : kind === KNOB ? 3 : kind === FRAME ? 2 : 1;
        }
        if (m >= 1 && kind === ROOM && z < 0) lit = abs(x) < WIDE + -z * 0.25 ? (w.open * glow * 0.5) / (1 + z * z) + glow * 0.75 * Math.exp(z * 5) : 0;
        else if (m >= 1 && (z >= 0.12 || kind === ROOM)) {
          const lx = LAMP[0] - x, ly = LAMP[1] - 0.08 - y, lz = LAMP[2] - z, r = hypot(lx, ly, lz);
          /* the shade keeps the light off the ceiling */
          const cone = max(0.12, min(1, (ly / r + 0.25) * 1.6));
          lit = 0.05 + (glow * 1.5 * cone * max(0.04, (nx * lx + ny * ly + nz * lz) / (u * r))) / (1 + r * r * 0.8);
          if (kind === ROOM) lit *= y < 0.01 - TALL ? (abs((((x + 9) / 0.34) % 1) - 0.5) > 0.44 ? 0.25 : 1) : 0.5;
          if (kind === BULB) lit = glow;
          if (kind === SHADE) lit = 0.15 + glow * 0.45;
          l = kind === BULB || kind === SHADE ? (glow > 0.15 ? 3 : 0) : lit < 0.16 ? 0 : lit < 0.5 ? 1 : 2;
        }
        const spill = kind === ROOM && z < 0;
        ch = ramp[max(glare > 0.5 && !spill ? 1 : 0, min(9, round((spill ? lit : mix(lit, 1.12 - lit, glare)) * 9)))];
      }
      for (let q = 0; q < 4; q++) out[q] += q === l ? ch : ' ';
    }
    for (let q = 0; q < 4; q++) out[q] += '\n';
  }
  return out;
}
