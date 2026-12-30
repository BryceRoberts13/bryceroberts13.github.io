/**
 * What gets carved on the home page, in order. Each one links to the project
 * whose `command` matches `project`.
 * `block` is half the size of the uncut wood, `deep` how much waste surrounds the shape.
 */
export type Carving = { shape: string; what: string; project: string; block: [number, number, number]; deep: number; yaw?: number };

export const hero: Carving[] = [
  { shape: 'cage', what: 'ball in a cage', project: 'woodworking', block: [0.5, 1.15, 0.5], deep: 0.42 },
  { shape: 'airpods', what: 'first version, with the clip', project: 'airpods', block: [1.28, 0.76, 0.42], deep: 0.42 },
  { shape: 'whale', what: 'the whale from Moby Dick', project: 'films', block: [1.3, 0.62, 0.8], deep: 0.75, yaw: 0.2 },
  { shape: 'lobbying', what: 'who influences whom', project: 'lobbying', block: [1, 1.02, 0.72], deep: 0.6 },
  { shape: 'chain', what: 'wooden chain', project: 'woodworking', block: [0.38, 1.32, 0.38], deep: 0.4 },
  { shape: 'belts', what: 'coiled strap', project: 'belts', block: [1.05, 0.36, 0.95], deep: 0.3 },
  { shape: 'rice', what: 'a few keys', project: 'rice', block: [1.02, 0.32, 0.75], deep: 0.3 },
  { shape: 'wallets', what: 'bifold, wave pockets', project: 'wallets', block: [0.98, 0.54, 0.64], deep: 0.6, yaw: 0.3 },
  { shape: 'song', what: 'film reel', project: 'song', block: [0.97, 0.97, 0.12], deep: 0.26, yaw: 0.4 },
  { shape: 'tools', what: 'a gear', project: 'tools', block: [0.92, 0.92, 0.2], deep: 0.3, yaw: 0.4 },
];
