import { thumb } from './ascii';

export const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s);
export const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
/** A finger, not a mouse: no hover and usually no keyboard. */
export const touch = matchMedia('(hover: none)').matches;
/** `print` is on the page while it prints, see print.ts */
export const isLight = () => document.documentElement.matches('.light, .print');

/** A length set in wide.css, or 0 on smaller screens. */
export const length = (e: HTMLElement, name: string) => parseFloat(getComputedStyle(e).getPropertyValue(name)) || 0;

export function store(key: string, value?: string): string | null {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch {}
  return null;
}

/** Redraw a small object. */
export function paint(e: HTMLElement, yaw?: number) {
  const out = thumb(e.dataset.o!, +e.dataset.c!, yaw, isLight());
  [...e.children].forEach((p, i) => (p.textContent = out[i]));
}

export type Project = { name: string; url: string; title: string; text: string; topic: string; label: string; shape: string };
export const projects: Project[] = JSON.parse($('#projects-data')!.textContent!);

/** Lets the prompt drive the carving on the home page. */
export const carving: { pick?: (i: number) => void } = {};
export const say = (id: string, text: string) => ($(id)!.textContent = text);
