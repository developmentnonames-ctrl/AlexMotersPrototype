/**
 * SAMPLE DATA — the hardcoded catalogue used for the client preview.
 * Once Medusa is connected (COMMERCE_PROVIDER=medusa) this file is no longer read.
 *
 * `priceSource` documents where each price came from:
 *   "facebook" → copied from an Alex Motors Facebook post
 *   "sample"   → placeholder for the template; confirm with the client before launch
 */
import type { Product, ProductMetadata } from '@/lib/commerce/types';
import { categories } from './categories';
import { collections } from './collections';

type ModelHandle = 'cd125' | 'cd185' | 'cd200';
type PartHandle =
  | 'engine'
  | 'electrical'
  | 'suspension'
  | 'exhaust'
  | 'controls'
  | 'drive'
  | 'body'
  | 'rubber-hardware';

interface SampleProduct {
  handle: string;
  title: string;
  subtitle?: string;
  description: string;
  price: number;
  /** Only set when there is a real "was" price. */
  compareAt?: number;
  priceSource: 'facebook' | 'sample';
  part: PartHandle;
  fits: ModelHandle[];
  stainless?: boolean;
  collection?: 'best-sellers' | 'price-drop';
  tags?: string[];
  metadata?: ProductMetadata;
  /** Days since the product was added (sample "new arrivals"; others default to older dates). */
  addedDaysAgo?: number;
}

const ALL: ModelHandle[] = ['cd125', 'cd185', 'cd200'];
const STAINLESS: ProductMetadata = { material: '304 Stainless steel', warranty: 'Lifetime warranty' };

const sample: SampleProduct[] = [
  // ── Engine & starting ───────────────────────────────────────────────
  {
    handle: 'starter-clutch-hub-taiwan',
    title: 'Starter Clutch Roller Set with Hub',
    subtitle: 'CD125 / CD200 / CB / CM',
    description:
      'Complete starter clutch hub with rollers and backing plate. Cures a slipping or grinding electric start.',
    price: 2900,
    priceSource: 'facebook',
    part: 'engine',
    fits: ['cd125', 'cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'starter-clutch-roller-set-japan',
    title: 'Starter Clutch Roller Set',
    subtitle: 'Genuine-spec Japanese rollers, springs & caps',
    description: 'Japanese-made roller, spring and cap set to rebuild your existing starter clutch hub.',
    price: 2400,
    priceSource: 'facebook',
    part: 'engine',
    fits: ['cd125', 'cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Japan' },
  },
  {
    handle: 'carburetor-insulator',
    title: 'Carburettor Insulator',
    description: 'Heat insulator between carburettor and cylinder head. Replace when cracked to stop air leaks.',
    price: 800,
    priceSource: 'facebook',
    part: 'engine',
    fits: ['cd125', 'cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'starter-motor',
    title: 'Starter Motor',
    description: 'Replacement electric starter motor.',
    price: 14500,
    priceSource: 'sample',
    part: 'engine',
    fits: ['cd125', 'cd200'],
  },

  // ── Electrical & lighting ───────────────────────────────────────────
  {
    handle: 'handle-switch-assembly',
    title: 'Handle Switch Assembly',
    subtitle: 'With clutch lever bracket',
    description: 'Left-hand switch assembly with lever bracket and wiring.',
    price: 5800,
    priceSource: 'facebook',
    part: 'electrical',
    fits: ['cd125', 'cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'tail-light-assembly',
    title: 'Tail Light Full Set',
    subtitle: 'CD50 / CD90 / CD125 / CD200',
    description: 'Complete tail light: lens, housing, base and gasket.',
    price: 2300,
    priceSource: 'facebook',
    part: 'electrical',
    fits: ['cd125', 'cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'benly-signal-light-heavy',
    title: 'Benly Signal Light Set (Heavy)',
    subtitle: 'Set of 4',
    description: 'Heavy-body round amber indicators in the original Benly style.',
    price: 900,
    priceSource: 'facebook',
    part: 'electrical',
    fits: ['cd125'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'blue-halogen-headlight-bulb',
    title: 'Blue Halogen Headlight Bulb',
    subtitle: 'White colour output',
    description: 'Blue-glass halogen bulb that gives a whiter beam than a stock bulb.',
    price: 800,
    priceSource: 'facebook',
    part: 'electrical',
    fits: ['cd125'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'nikko-horn',
    title: 'Nikko Single Horn 12V',
    description: 'Japanese Nikko 12V horn with a chrome face.',
    price: 2000,
    priceSource: 'facebook',
    part: 'electrical',
    fits: ['cd125', 'cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Japan' },
    addedDaysAgo: 8,
  },

  // ── Suspension ──────────────────────────────────────────────────────
  {
    handle: 'takasago-rear-shocks',
    title: 'Takasago Rear Shock Absorbers',
    subtitle: 'Pair: chrome or black shroud',
    description: 'Takasago twin rear shocks for a firm, planted ride. Sold as a pair.',
    price: 8400,
    priceSource: 'facebook',
    part: 'suspension',
    fits: ALL,
    collection: 'best-sellers',
    tags: ['takasago'],
  },
  {
    handle: 'fork-cover-reflector-set',
    title: 'Fork Covers with Reflectors',
    description: 'Chrome front fork covers with amber side reflectors and lower sleeves.',
    price: 6800,
    priceSource: 'sample',
    part: 'suspension',
    fits: ALL,
    addedDaysAgo: 4,
  },

  // ── Exhaust ─────────────────────────────────────────────────────────
  {
    handle: 'stainless-exhaust-header-pipes',
    title: 'Stainless Exhaust Header Pipes',
    subtitle: 'Pair with joint collars',
    description: 'Mirror-polished 304 stainless header pipes. They will not rust or turn blue like chrome.',
    price: 13500,
    priceSource: 'facebook',
    part: 'exhaust',
    fits: ALL,
    stainless: true,
    collection: 'best-sellers',
    metadata: STAINLESS,
  },
  {
    handle: 'chrome-silencer-pair',
    title: 'Classic Peashooter Silencers',
    subtitle: 'Pair',
    description: 'Tapered peashooter-style silencers with a deep chrome finish.',
    price: 18500,
    priceSource: 'sample',
    part: 'exhaust',
    fits: ALL,
    collection: 'best-sellers',
  },

  // ── Controls & pedals ───────────────────────────────────────────────
  {
    handle: 'gear-pedal',
    title: 'Gear Pedal',
    description: 'Chrome heel-and-toe gear change pedal.',
    price: 2600,
    priceSource: 'facebook',
    part: 'controls',
    fits: ['cd125', 'cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'brake-pedal',
    title: 'Brake Pedal',
    description: 'Chrome rear brake pedal with rubber footpad.',
    price: 2800,
    priceSource: 'facebook',
    part: 'controls',
    fits: ['cd125', 'cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'rear-footrest-pair',
    title: 'Rear Footrest Pair',
    description: 'Pillion footrests with brackets and rubbers.',
    price: 750,
    priceSource: 'facebook',
    part: 'controls',
    fits: ['cd125', 'cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'front-footrest-pair-cd200',
    title: 'Front Footrest Pair',
    description: 'Rider footrests with ribbed rubbers for the CD200.',
    price: 1100,
    priceSource: 'facebook',
    part: 'controls',
    fits: ['cd200'],
    collection: 'price-drop',
    metadata: { origin: 'Taiwan' },
  },
  {
    handle: 'stainless-front-footrests',
    title: 'Stainless Footrest Set',
    description: 'Polished 304 stainless footrest brackets with ribbed rubbers.',
    price: 4800,
    priceSource: 'sample',
    part: 'controls',
    fits: ALL,
    stainless: true,
    metadata: STAINLESS,
    addedDaysAgo: 10,
  },
  {
    handle: 'chrome-mirror-pair',
    title: 'Round Chrome Mirror Pair',
    description: 'Round chrome mirrors on long stems.',
    price: 3200,
    priceSource: 'sample',
    part: 'controls',
    fits: ALL,
    collection: 'best-sellers',
  },

  // ── Chain & drive ───────────────────────────────────────────────────
  {
    handle: 'chain-sprocket-kit-japan',
    title: 'Japan Chain & Sprocket Kit',
    subtitle: 'DID chain + Fuji sprockets',
    description: 'Japanese chain and front/rear sprocket set. Alex Motors is an authorised DID reseller.',
    price: 9700,
    priceSource: 'facebook',
    part: 'drive',
    fits: ['cd125'],
    collection: 'price-drop',
    tags: ['did'],
    metadata: { origin: 'Japan' },
  },
  {
    handle: 'stainless-chain-adjusters',
    title: 'Stainless Chain Adjusters',
    subtitle: 'Pair',
    description: 'Polished stainless axle chain adjusters with bolts.',
    price: 2500,
    priceSource: 'sample',
    part: 'drive',
    fits: ALL,
    stainless: true,
    metadata: STAINLESS,
    addedDaysAgo: 2,
  },

  // ── Chrome & body ───────────────────────────────────────────────────
  {
    handle: 'stainless-front-mudguard',
    title: 'Stainless Front Mudguard',
    description: '304 stainless front mudguard, mirror polished.',
    price: 9500,
    priceSource: 'sample',
    part: 'body',
    fits: ALL,
    stainless: true,
    collection: 'best-sellers',
    metadata: STAINLESS,
  },
  {
    handle: 'stainless-rear-mudguard',
    title: 'Stainless Rear Mudguard',
    description: '304 stainless rear mudguard, mirror polished.',
    price: 11500,
    priceSource: 'sample',
    part: 'body',
    fits: ALL,
    stainless: true,
    metadata: STAINLESS,
  },
  {
    handle: 'stainless-rear-carrier',
    title: 'Stainless Rear Carrier',
    description: 'Heavy-gauge 304 stainless rear carrier rack.',
    price: 8900,
    priceSource: 'sample',
    part: 'body',
    fits: ALL,
    stainless: true,
    collection: 'best-sellers',
    metadata: STAINLESS,
  },
  {
    handle: 'stainless-crash-guard',
    title: 'Stainless Engine Crash Guard',
    description: '304 stainless engine guard that protects the engine and leg shields.',
    price: 9800,
    priceSource: 'sample',
    part: 'body',
    fits: ALL,
    stainless: true,
    metadata: STAINLESS,
    addedDaysAgo: 6,
  },
  {
    handle: 'classic-ribbed-seat',
    title: 'Classic Ribbed Seat',
    description: 'Ribbed vinyl seat with chrome trim strip in the original style.',
    price: 12500,
    priceSource: 'sample',
    part: 'body',
    fits: ['cd125', 'cd200'],
    collection: 'best-sellers',
  },
  {
    handle: 'cd200-roadmaster-emblem',
    title: 'CD200 Road Master Emblem',
    description: 'Chrome "Road Master CD200" side-panel emblem.',
    price: 2200,
    priceSource: 'sample',
    part: 'body',
    fits: ['cd200'],
    collection: 'best-sellers',
    addedDaysAgo: 12,
  },

  // ── Rubbers & hardware ──────────────────────────────────────────────
  {
    handle: 'stainless-nut-bolt-kit',
    title: 'Complete Nut & Bolt Kit',
    subtitle: '70+ pieces',
    description: 'Every visible nut, bolt and washer in 304 stainless, for a full rebuild.',
    price: 7500,
    priceSource: 'sample',
    part: 'rubber-hardware',
    fits: ALL,
    stainless: true,
    collection: 'best-sellers',
    metadata: STAINLESS,
  },
  {
    handle: 'headlight-nut-bolt-set',
    title: 'Headlight Nut & Bolt Set',
    description: 'Stainless bolts, nuts and washers for the headlight shell.',
    price: 950,
    priceSource: 'sample',
    part: 'rubber-hardware',
    fits: ALL,
    stainless: true,
    metadata: STAINLESS,
    addedDaysAgo: 14,
  },
  {
    handle: 'cable-dust-cover-rubber',
    title: 'Cable Dust Cover Rubbers',
    subtitle: 'Pair',
    description: 'Lever cable dust boots that keep water and grit out of the cables.',
    price: 600,
    priceSource: 'sample',
    part: 'rubber-hardware',
    fits: ALL,
    addedDaysAgo: 16,
  },
  {
    handle: 'mudguard-bush-set',
    title: 'Mudguard Bush Set',
    description: 'Rubber mounting bushes for the mudguards.',
    price: 450,
    priceSource: 'sample',
    part: 'rubber-hardware',
    fits: ALL,
  },
  {
    handle: 'battery-belt-rubber',
    title: 'Battery Belt Rubber',
    subtitle: 'Pair',
    description: 'Rubber battery hold-down straps with metal ends.',
    price: 500,
    priceSource: 'sample',
    part: 'rubber-hardware',
    fits: ALL,
  },
  {
    handle: 'side-cover-cup-rubber',
    title: 'Side Cover Cup Rubbers',
    subtitle: 'Set of 5',
    description: 'Grommets that hold the side covers on firmly without rattles.',
    price: 400,
    priceSource: 'sample',
    part: 'rubber-hardware',
    fits: ALL,
  },
  {
    handle: 'speedometer-rubber',
    title: 'Speedometer Rubber',
    description: 'Rubber surround for the speedometer cluster.',
    price: 650,
    priceSource: 'sample',
    part: 'rubber-hardware',
    fits: ALL,
  },

  // ── shown last: these only have green-screen photos for now (replace with clean photos) ──
  {
    handle: 'carburetor-cd125',
    title: 'Carburettor Assembly',
    subtitle: 'Direct fit for CD125',
    description: 'Complete replacement carburettor for the CD125.',
    price: 6500,
    priceSource: 'sample',
    part: 'engine',
    fits: ['cd125'],
    collection: 'best-sellers',
  },
  {
    handle: 'speedometer-cd125',
    title: 'Odometer / Speedometer Cluster',
    description: 'Replacement speedometer and odometer cluster for the CD125.',
    price: 7500,
    priceSource: 'sample',
    part: 'electrical',
    fits: ['cd125'],
    collection: 'best-sellers',
  },
  {
    handle: 'handlebar-taiwan',
    title: 'Classic Handlebar',
    description: 'Chrome handlebar in the original CD profile.',
    price: 3900,
    priceSource: 'sample',
    part: 'controls',
    fits: ALL,
    metadata: { origin: 'Taiwan' },
  },
];

// ── build Medusa-shaped records ─────────────────────────────────────────
const DAY = 86_400_000;
const SAMPLE_TODAY = Date.UTC(2026, 11, 1);
const categoryByHandle = new Map(categories.map((c) => [c.handle, c]));
const collectionByHandle = new Map(collections.map((c) => [c.handle, c]));

function toProduct(p: SampleProduct, index: number): Product {
  const url = `/images/products/${p.handle}.webp`;
  const categoryHandles = [p.part, ...p.fits, ...(p.stainless ? ['stainless-304'] : [])];
  return {
    id: `prod_${p.handle}`,
    handle: p.handle,
    title: p.title,
    subtitle: p.subtitle ?? null,
    description: p.description,
    thumbnail: url,
    images: [{ id: `img_${p.handle}`, url }],
    variants: [
      {
        id: `variant_${p.handle}`,
        title: 'Default',
        sku: `AM-${String(index + 1).padStart(4, '0')}`,
        manage_inventory: false,
        inventory_quantity: null,
        calculated_price: {
          calculated_amount: p.price,
          original_amount: p.compareAt ?? p.price,
          currency_code: 'lkr',
        },
      },
    ],
    categories: categoryHandles.map((h) => {
      const c = categoryByHandle.get(h);
      if (!c) throw new Error(`Unknown category "${h}" on ${p.handle}`);
      return c;
    }),
    collection: p.collection ? (collectionByHandle.get(p.collection) ?? null) : null,
    tags: (p.tags ?? []).map((value) => ({ id: `ptag_${value}`, value })),
    metadata: p.metadata ?? null,
    created_at: new Date(SAMPLE_TODAY - (p.addedDaysAgo ?? 60 + index) * DAY).toISOString(),
  };
}

export const products: Product[] = sample.map(toProduct);
