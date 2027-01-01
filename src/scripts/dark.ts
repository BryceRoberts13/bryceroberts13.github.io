/** What the page remembers about the darkroom. Kept apart so the prompt can read it without loading the room. */
const KEY = 'br-dark';
/** Shavings to sweep up before the door shows. */
export const DOOR = 12;

export type Dark = { shavings: number; open: boolean; /** They have seen the door, so they know where cd goes. */ looked: boolean };

export function load(): Dark {
  const blank: Dark = { shavings: 0, open: false, looked: false };
  try {
    return { ...blank, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return blank;
  }
}
export function save(d: Dark) {
  try {
    localStorage.setItem(KEY, JSON.stringify(d));
  } catch {}
}
