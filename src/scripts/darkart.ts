/** The block of wood on the desk in the darkroom. */
import { O } from './ascii';

const { abs, max, min, hypot } = Math;
const BLOCK = [1.3, 0.62, 0.8];

/** The whale, minus whatever was cut out of it. */
const whale = (bites: number[][]) => (x: number, y: number, z: number) => {
  let d = O.whale(x, y, z);
  for (const [a, b, c, r] of bites) d = max(d, r - hypot(x - a, y - b, z - c));
  return d;
};

const waste = (frame: number) => {
  const p = min(1, frame / 1340);
  return p >= 1 ? 0 : 0.75 * (1 - p) ** 2.1 + 0.004;
};
/** The block as it stands after so many frames, as one shape. */
export function carved(frame: number, bites: number[][]) {
  const w = whale(bites), k = waste(frame);
  return (x: number, y: number, z: number) => {
    const s = w(x, y, z);
    return k ? min(s, max(abs(x) - BLOCK[0], abs(y) - BLOCK[1], abs(z) - BLOCK[2], s - k)) : s;
  };
}
