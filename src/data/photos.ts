import type { ImageMetadata } from 'astro';
import cage from '../assets/shop/cage.jpg';
import chain from '../assets/shop/chain.jpg';
import chip from '../assets/shop/chip.jpg';
import face from '../assets/shop/face.jpg';
import cage2 from '../assets/shop/cage2.jpg';
import chain2 from '../assets/shop/chain2.jpg';
import chip2 from '../assets/shop/chip2.jpg';
import spoon from '../assets/shop/spoon.jpg';
import glasses from '../assets/shop/glasses.jpg';
import roll from '../assets/shop/roll.jpg';
import wallet from '../assets/shop/wallet.jpg';
import wallet2 from '../assets/shop/wallet2.jpg';
import wallet3 from '../assets/shop/wallet3.jpg';
import wallet4 from '../assets/shop/wallet4.jpg';
import wallet5 from '../assets/shop/wallet5.jpg';
import belt from '../assets/shop/belt.jpg';
import belt2 from '../assets/shop/belt2.jpg';
import trail from '../assets/marin/trail.jpg';
import bridge from '../assets/marin/bridge.jpg';
import up from '../assets/marin/up.jpg';
import tunnel from '../assets/marin/tunnel.jpg';
import tam from '../assets/marin/tam.jpg';
import grove from '../assets/marin/grove.jpg';
import lighthouse from '../assets/marin/lighthouse.jpg';

/** Shop photos, by the name projects use in their `photos` list. */
export const shop: Record<string, { src: ImageMetadata; caption: string }> = {
  cage: { src: cage, caption: 'ball in a cage' },
  chain: { src: chain, caption: 'wooden chain' },
  chip: { src: chip, caption: 'chip carving' },
  face: { src: face, caption: 'carved face' },
  cage2: { src: cage2, caption: 'the cage, lying down' },
  chain2: { src: chain2, caption: 'wooden chain, laid flat' },
  chip2: { src: chip2, caption: 'chip carving, turned' },
  spoon: { src: spoon, caption: 'twisted spoon' },
  glasses: { src: glasses, caption: 'glasses case' },
  roll: { src: roll, caption: 'tool roll' },
  wallet: { src: wallet, caption: 'wallet, wave pockets' },
  wallet2: { src: wallet2, caption: 'two-tone wallet' },
  wallet3: { src: wallet3, caption: 'slim fold, outside' },
  wallet4: { src: wallet4, caption: 'pieces before stitching' },
  wallet5: { src: wallet5, caption: 'slim fold, open' },
  belt: { src: belt, caption: 'belt' },
  belt2: { src: belt2, caption: 'belt, coiled' },
};

export const bench = ['cage', 'glasses', 'chip', 'chain', 'roll', 'face', 'wallet', 'belt'];

/**
 * Views of Marin for the garden, all from Wikimedia Commons under free licences.
 * `fog` is how much drifts through, `low` how far down it settles (0 top, 1 bottom).
 */
export const views: { src: ImageMetadata; place: string; alt: string; fog: number; low: number; pos: string; by: string; license: string; page: string }[] = [
  {
    src: trail,
    place: 'Muir Woods.',
    alt: 'Redwoods beside the trail in Muir Woods',
    fog: 0.45,
    low: 0.75,
    pos: '50% 60%',
    by: 'Mike McBey',
    license: 'CC BY 2.0',
    page: "https://commons.wikimedia.org/wiki/File:Muir_Woods_(50177462493).jpg",
  },
  {
    src: bridge,
    place: 'The Golden Gate from Battery Spencer.',
    alt: 'The Golden Gate Bridge standing above the fog, seen from the Marin side',
    fog: 0.5,
    low: 0.95,
    pos: '50% 45%',
    by: 'Dongmin03',
    license: 'CC BY 4.0',
    page: "https://commons.wikimedia.org/wiki/File:Golden_Gate_Bridge_Above_the_Fog_from_Battery_Spencer.jpg",
  },
  {
    src: up,
    place: 'Muir Woods, looking up.',
    alt: 'Looking up at redwoods with the sun behind them',
    fog: 0.0,
    low: 0.7,
    pos: '50% 50%',
    by: 'Almondox',
    license: 'CC BY 3.0',
    page: "https://commons.wikimedia.org/wiki/File:Marin_County,_CA,_USA_-_panoramio_(60).jpg",
  },
  {
    src: tunnel,
    place: 'The cypress tunnel, Point Reyes.',
    alt: 'A road running through a tunnel of cypress trees',
    fog: 0.5,
    low: 0.8,
    pos: '50% 60%',
    by: 'John D.',
    license: 'CC BY 2.0',
    page: "https://commons.wikimedia.org/wiki/File:Cypress_tree_tunnel_-_Point_Rayes.jpg",
  },
  {
    src: tam,
    place: 'Mount Tamalpais.',
    alt: 'Runners in silhouette on a ridge of Mount Tamalpais at sunset',
    fog: 0.0,
    low: 0.8,
    pos: '50% 55%',
    by: 'Todd Diemer',
    license: 'CC0',
    page: "https://commons.wikimedia.org/wiki/File:Running_down_Mount_Tamalpais_in_gold_(Unsplash).jpg",
  },
  {
    src: grove,
    place: 'Muir Woods, burn scars.',
    alt: 'Three old redwood trunks, one scarred by fire',
    fog: 0.4,
    low: 0.85,
    pos: '50% 60%',
    by: 'Nagarjun',
    license: 'CC BY 2.0',
    page: "https://commons.wikimedia.org/wiki/File:Evidence_of_forest_fire.jpg",
  },
  {
    src: lighthouse,
    place: 'Point Reyes Lighthouse.',
    alt: 'The Point Reyes lighthouse on its cliff with fog behind it',
    fog: 0.55,
    low: 0.8,
    pos: '50% 55%',
    by: 'Emily Mathews',
    license: 'CC BY 2.0',
    page: "https://commons.wikimedia.org/wiki/File:Point_Reyes_Lighthouse_(22646510812).jpg",
  },
];
