/**
 * Storefront commerce types.
 *
 * These deliberately mirror the field names of the Medusa v2 Store API
 * (`StoreProduct`, `StoreProductVariant`, `StoreProductCategory`, `StoreCollection`)
 * so the UI never has to change when the mock provider is swapped for Medusa.
 *
 * Like Medusa v2, all money amounts are in MAJOR units (LKR rupees, not cents).
 */

export interface ProductImage {
  id: string;
  url: string;
}

export interface CalculatedPrice {
  /** What the customer pays now. */
  calculated_amount: number;
  /** Price before a sale / price list. Equal to calculated_amount when not discounted. */
  original_amount: number;
  currency_code: string;
}

export interface ProductVariant {
  id: string;
  title: string;
  sku: string | null;
  manage_inventory: boolean;
  /** null when inventory is not tracked or not requested. */
  inventory_quantity: number | null;
  calculated_price: CalculatedPrice | null;
}

export interface ProductCategory {
  id: string;
  name: string;
  handle: string;
  description: string;
  parent_category_id: string | null;
  rank: number;
  metadata: CategoryMetadata | null;
}

export interface ProductCollection {
  id: string;
  title: string;
  handle: string;
  metadata: Record<string, unknown> | null;
}

export interface ProductTag {
  id: string;
  value: string;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  subtitle: string | null;
  description: string | null;
  thumbnail: string | null;
  images: ProductImage[];
  variants: ProductVariant[];
  categories: ProductCategory[];
  collection: ProductCollection | null;
  tags: ProductTag[];
  metadata: ProductMetadata | null;
  /** ISO date the product was added (Medusa `created_at`). */
  created_at: string;
}

/**
 * Free-form product metadata (Medusa `metadata` JSON column).
 * Store-specific facts that Medusa has no first-class field for.
 */
export interface ProductMetadata extends Record<string, unknown> {
  /** Country of manufacture shown as a badge, e.g. "Japan", "Taiwan". */
  origin?: string;
  /** e.g. "304 Stainless steel" */
  material?: string;
  /** e.g. "Lifetime warranty" */
  warranty?: string;
  /** Short highlight bullets on the product page. */
  highlights?: string[];
}

export interface CategoryMetadata extends Record<string, unknown> {
  /** Image used on category tiles. */
  image?: string;
  /** Tile accent: "ember" (orange/red) or "ink" (dark). */
  tone?: 'ember' | 'ink';
}

export interface ListResult<T> {
  items: T[];
  count: number;
}

export interface ProductQuery {
  categoryHandle?: string;
  collectionHandle?: string;
  /** Free text search over title / subtitle / description. */
  q?: string;
  /** "newest" = most recently added first (Medusa `order=-created_at`). */
  order?: 'newest';
  limit?: number;
  offset?: number;
}
