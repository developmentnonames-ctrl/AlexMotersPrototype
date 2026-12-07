import type {
  ListResult,
  Product,
  ProductCategory,
  ProductCollection,
  ProductQuery,
} from './types';

/**
 * The only contract pages and components depend on.
 * Implementations: `providers/mock.ts` (sample data) and `providers/medusa.ts` (Medusa v2 Store API).
 */
export interface CommerceProvider {
  readonly name: 'mock' | 'medusa';

  listProducts(query?: ProductQuery): Promise<ListResult<Product>>;
  getProductByHandle(handle: string): Promise<Product | null>;

  /** All categories, or only the direct children of `parentHandle`. */
  listCategories(options?: { parentHandle?: string }): Promise<ProductCategory[]>;
  getCategoryByHandle(handle: string): Promise<ProductCategory | null>;

  listCollections(): Promise<ProductCollection[]>;
  getCollectionByHandle(handle: string): Promise<ProductCollection | null>;
}
