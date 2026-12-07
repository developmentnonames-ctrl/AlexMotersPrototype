/**
 * Hero "showroom" slides: the three bikes Alex Motors specialises in.
 * Editorial content; the parts count on each slide is computed from the catalogue.
 */
import type { ImageMetadata } from 'astro';
import cd125 from '@/assets/bikes/cd125.webp';
import cd185 from '@/assets/bikes/cd185.webp';
import cd200 from '@/assets/bikes/cd200.webp';

export interface ShowroomBike {
  /** Matches the model category handle. */
  handle: 'cd125' | 'cd185' | 'cd200';
  name: string;
  /** Huge background word, split so the space can be styled. */
  display: [string, string];
  image: ImageMetadata;
  alt: string;
  leftCopy: string;
  rightCopy: string;
  /**
   * Ground under the bike in the hero, generated in SVG (no image).
   * frequency = grain size (higher = finer), surface = bumpiness, light = colour of the light on it.
   */
  floor: { name: string; frequency: number; octaves: number; surface: number; light: string; seed: number };
  /** Engine displacement in cc (confirm with client). */
  cc: number;
  accent: string;
  /** Hero carousel colour theme: a warm palette that complements the bike's paint. */
  theme: {
    /** main glow + light on the floor */
    glow: string;
    /** deeper secondary glow */
    glow2: string;
    /** top of the giant model-name gradient */
    highlight: string;
    /** stats, arc, slide marker, button */
    accent: string;
  };
}

/** Display order (left → right). The hero starts on `HERO_START`. */
export const showroom: ShowroomBike[] = [
  {
    handle: 'cd185',
    name: 'CD185',
    display: ['CD', '185'],
    image: cd185,
    alt: 'Blue Honda CD185 Benly',
    leftCopy: 'Shocks, rubbers and hardware to bring the Benly back to factory fresh.',
    rightCopy: 'Delivered island-wide, cash on delivery.',
    cc: 181,
    accent: '#2f6fd6',
    theme: { glow: '#ffae1f', glow2: '#e8650c', highlight: '#ffe3a3', accent: '#ffc24a' },
    floor: { name: 'asphalt', frequency: 0.16, octaves: 3, surface: 2.2, light: '#b9b4ad', seed: 4 },
  },
  {
    handle: 'cd200',
    name: 'CD200',
    display: ['CD', '200'],
    image: cd200,
    alt: 'Red and chrome Honda CD200 Roadmaster',
    leftCopy: 'Stainless guards, carriers and mudguards built to outlast the bike.',
    rightCopy: 'Twin-cylinder classic, kept on the road with parts in stock.',
    cc: 194,
    accent: '#e3141b',
    theme: { glow: '#ff6a1a', glow2: '#e3141b', highlight: '#ffb066', accent: '#ff8a3d' },
    floor: { name: 'red earth', frequency: 0.022, octaves: 5, surface: 9, light: '#ff8a4a', seed: 11 },
  },
  {
    handle: 'cd125',
    name: 'CD125',
    display: ['CD', '125'],
    image: cd125,
    alt: 'Black and white Honda CD125',
    leftCopy: 'Starter clutches, switches and lighting, made in Japan and Taiwan.',
    rightCopy: 'The everyday legend. Every nut and bolt, sorted.',
    cc: 124,
    accent: '#f2e8da',
    theme: { glow: '#f2c21b', glow2: '#9a6a00', highlight: '#fff6c2', accent: '#ffd23f' },
    floor: { name: 'gravel', frequency: 0.055, octaves: 4, surface: 6, light: '#e0bf7a', seed: 23 },
  },
];

/** Bike the hero carousel opens on (the red CD200, in the middle). */
export const HERO_START: ShowroomBike['handle'] = 'cd200';
