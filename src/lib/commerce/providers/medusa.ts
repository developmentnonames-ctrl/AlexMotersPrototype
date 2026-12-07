/**
 * Medusa v2 Store API provider.
 *
 * Uses plain `fetch` against the documented Store API routes so no SDK is required yet.
 * It can be swapped for `@medusajs/js-sdk` later without touching any page or component.
 *
 * NOTE: written against the Medusa v2 Store API reference but not yet run against a
 * live backend. Test it once the client's Medusa instance exists.
 */
import { MEDUSA_BACKEND_URL, MEDUSA_PUBLISHABLE_KEY, MEDUSA_REGION_ID } from 'astro:env/server';
import type { CommerceProvider } from '../provider';
import type { Product, ProductCategory, ProductCollection, ProductQuery } from '../types';

const PRODUCT_FIELDS = [
  '*variants.calculated_price',
  '+variants.inventory_quantity',
  '*categories',
  '*collection',
  '*tags',
  '*images',
  '+metadata',
  '+created_at',
].join(',');

export function createMedusaProvider(): CommerceProvider {
  if (!MEDUSA_BACKEND_URL || !MEDUSA_PUBLISHABLE_KEY || !MEDUSA_REGION_ID) {
    throw new Error(
      'COMMERCE_PROVIDER=medusa requires MEDUSA_BACKEND_URL, MEDUSA_PUBLISHABLE_KEY and MEDUSA_REGION_ID',
    );
  }
  const base = MEDUSA_BACKEND_URL.replace(/\/$/, '');

  async function get<T>(path: string, params: Record<string, string | number | undefined> = {}) {
    const url = new URL(base + path);
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== '') url.searchParams.set(k, String(v));
    }
    const res = await fetch(url, {
      headers: { 'x-publishable-api-key': MEDUSA_PUBLISHABLE_KEY! },
    });
    if (!res.ok) throw new Error(`Medusa ${res.status} on ${url.pathname}: ${await res.text()}`);
    return (await res.json()) as T;
  }

  async function categoryId(handle: string) {
    return (await provider.getCategoryByHandle(handle))?.id;
  }

  async function collectionId(handle: string) {
    return (await provider.getCollectionByHandle(handle))?.id;
  }

  const provider: CommerceProvider = {
    name: 'medusa',

    async listProducts(query: ProductQuery = {}) {
      const params: Record<string, string | number | undefined> = {
        region_id: MEDUSA_REGION_ID,
        fields: PRODUCT_FIELDS,
        q: query.q,
        order: query.order === 'newest' ? '-created_at' : undefined,
        limit: query.limit ?? 100,
        offset: query.offset ?? 0,
      };
      if (query.categoryHandle) {
        const id = await categoryId(query.categoryHandle);
        if (!id) return { items: [], count: 0 };
        params['category_id[]'] = id;
      }
      if (query.collectionHandle) {
        const id = await collectionId(query.collectionHandle);
        if (!id) return { items: [], count: 0 };
        params['collection_id[]'] = id;
      }
      const data = await get<{ products: Product[]; count: number }>('/store/products', params);
      return { items: data.products, count: data.count };
    },

    async getProductByHandle(handle) {
      const data = await get<{ products: Product[] }>('/store/products', {
        handle,
        region_id: MEDUSA_REGION_ID,
        fields: PRODUCT_FIELDS,
        limit: 1,
      });
      return data.products[0] ?? null;
    },

    async listCategories(options = {}) {
      const params: Record<string, string | number | undefined> = {
        limit: 200,
        fields: '+metadata,+rank,+parent_category_id',
      };
      if (options.parentHandle) {
        const id = await categoryId(options.parentHandle);
        if (!id) return [];
        params.parent_category_id = id;
      }
      const data = await get<{ product_categories: ProductCategory[] }>(
        '/store/product-categories',
        params,
      );
      return data.product_categories.toSorted((a, b) => a.rank - b.rank);
    },

    async getCategoryByHandle(handle) {
      const data = await get<{ product_categories: ProductCategory[] }>('/store/product-categories', {
        handle,
        limit: 1,
        fields: '+metadata,+rank,+parent_category_id',
      });
      return data.product_categories[0] ?? null;
    },

    async listCollections() {
      const data = await get<{ collections: ProductCollection[] }>('/store/collections', { limit: 100 });
      return data.collections;
    },

    async getCollectionByHandle(handle) {
      const data = await get<{ collections: ProductCollection[] }>('/store/collections', {
        handle,
        limit: 1,
      });
      return data.collections[0] ?? null;
    },
  };

  return provider;
}
