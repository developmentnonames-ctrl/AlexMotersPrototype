import { categories } from '@/data/mock/categories';
import { collections } from '@/data/mock/collections';
import { products } from '@/data/mock/products';
import type { CommerceProvider } from '../provider';
import type { Product, ProductQuery } from '../types';

function matchesQuery(p: Product, q: string): boolean {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return [p.title, p.subtitle, p.description, ...p.categories.map((c) => c.name)]
    .filter(Boolean)
    .some((s) => s!.toLowerCase().includes(needle));
}

/** Serves the hardcoded sample catalogue from src/data/mock. */
export const mockProvider: CommerceProvider = {
  name: 'mock',

  async listProducts(query: ProductQuery = {}) {
    let items = products;
    if (query.categoryHandle) {
      items = items.filter((p) => p.categories.some((c) => c.handle === query.categoryHandle));
    }
    if (query.collectionHandle) {
      items = items.filter((p) => p.collection?.handle === query.collectionHandle);
    }
    if (query.q) {
      const q = query.q;
      items = items.filter((p) => matchesQuery(p, q));
    }
    if (query.order === 'newest') {
      items = items.toSorted((a, b) => b.created_at.localeCompare(a.created_at));
    }
    const count = items.length;
    const offset = query.offset ?? 0;
    const limit = query.limit ?? count;
    return { items: items.slice(offset, offset + limit), count };
  },

  async getProductByHandle(handle) {
    return products.find((p) => p.handle === handle) ?? null;
  },

  async listCategories(options = {}) {
    const sorted = categories.toSorted((a, b) => a.rank - b.rank);
    if (!options.parentHandle) return sorted;
    const parent = categories.find((c) => c.handle === options.parentHandle);
    return parent ? sorted.filter((c) => c.parent_category_id === parent.id) : [];
  },

  async getCategoryByHandle(handle) {
    return categories.find((c) => c.handle === handle) ?? null;
  },

  async listCollections() {
    return collections;
  },

  async getCollectionByHandle(handle) {
    return collections.find((c) => c.handle === handle) ?? null;
  },
};
