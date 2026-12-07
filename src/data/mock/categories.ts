/**
 * SAMPLE DATA — replaced by Medusa product categories once the backend is connected.
 *
 * Category tree (mirrors how it should be set up in Medusa admin):
 *   parts/          part type      (engine, electrical, …)
 *   models/         bike fitment   (CD125, CD185, CD200) — a product belongs to every model it fits
 *   stainless-304   featured range (top level)
 */
import type { ProductCategory } from '@/lib/commerce/types';

const img = (handle: string) => `/images/products/${handle}.webp`;

const cat = (
  handle: string,
  name: string,
  description: string,
  parent: string | null,
  rank: number,
  metadata: ProductCategory['metadata'] = null,
): ProductCategory => ({
  id: `pcat_${handle}`,
  handle,
  name,
  description,
  parent_category_id: parent ? `pcat_${parent}` : null,
  rank,
  metadata,
});

export const categories: ProductCategory[] = [
  // ── roots ────────────────────────────────────────────────────────────
  cat('parts', 'Parts', 'Shop by part type', null, 0),
  cat('models', 'Models', 'Shop by bike model', null, 1),
  cat(
    'stainless-304',
    '304 Stainless',
    'Mirror-polished 304 stainless steel parts that will not rust, backed by a lifetime warranty.',
    null,
    2,
    { image: img('stainless-front-mudguard'), tone: 'ink' },
  ),

  // ── part types (rank = tile order; tones alternate like a checkerboard) ──
  cat('electrical', 'Electrical & Lighting', 'Switches, lamps, signals, horns and gauges.', 'parts', 0, {
    image: img('tail-light-assembly'),
    tone: 'ember',
  }),
  cat('engine', 'Engine & Starting', 'Starter clutch, carburettor and starting parts.', 'parts', 1, {
    image: img('starter-motor'),
    tone: 'ink',
  }),
  cat('controls', 'Controls & Pedals', 'Pedals, footrests, handlebars and mirrors.', 'parts', 2, {
    image: img('gear-pedal'),
    tone: 'ember',
  }),
  cat('suspension', 'Suspension', 'Rear shocks and front fork dress-up.', 'parts', 3, {
    image: img('fork-cover-reflector-set'),
    tone: 'ink',
  }),
  cat('exhaust', 'Exhaust', 'Header pipes and classic peashooter silencers.', 'parts', 4, {
    image: img('chrome-silencer-pair'),
    tone: 'ink',
  }),
  cat('drive', 'Chain & Drive', 'Chain and sprocket kits and chain adjusters.', 'parts', 5, {
    image: img('chain-sprocket-kit-japan'),
    tone: 'ember',
  }),
  cat('body', 'Chrome & Body', 'Mudguards, carriers, guards, seats and badges.', 'parts', 6, {
    image: img('stainless-rear-carrier'),
    tone: 'ink',
  }),
  cat('rubber-hardware', 'Rubbers & Hardware', 'Rubber kits, nuts, bolts and washers.', 'parts', 7, {
    image: img('cable-dust-cover-rubber'),
    tone: 'ember',
  }),

  // ── bike models (fitment) ───────────────────────────────────────────
  cat('cd125', 'CD125', 'Parts that fit the Honda CD125 / Benly.', 'models', 0),
  cat('cd185', 'CD185', 'Parts that fit the Honda CD185 Benly.', 'models', 1),
  cat('cd200', 'CD200', 'Parts that fit the Honda CD200 Roadmaster.', 'models', 2),
];
