import type { Product, ProductCategory } from './types';

/** Category handles that group the bike models (fitment). */
export const MODELS_PARENT_HANDLE = 'models';
/** Category handles that group part types. */
export const PARTS_PARENT_HANDLE = 'parts';

export function formatPrice(amount: number, currency = 'lkr'): string {
  if (currency.toLowerCase() === 'lkr') {
    return `Rs. ${Math.round(amount).toLocaleString('en-US')}`;
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency.toUpperCase() }).format(
    amount,
  );
}

/** The variant shown on cards / added by "Add to cart" (parts here have one variant). */
export function defaultVariant(product: Product) {
  return product.variants[0] ?? null;
}

export function productPrice(product: Product) {
  const price = defaultVariant(product)?.calculated_price;
  if (!price) return null;
  return {
    amount: price.calculated_amount,
    original: price.original_amount,
    currency: price.currency_code,
    onSale: price.original_amount > price.calculated_amount,
  };
}

export function inStock(product: Product): boolean {
  const v = defaultVariant(product);
  if (!v) return false;
  if (!v.manage_inventory || v.inventory_quantity === null) return true;
  return v.inventory_quantity > 0;
}

/** Bike models this part fits, e.g. ["CD125", "CD200"], derived from model categories. */
export function fitment(product: Product, modelCategories: ProductCategory[]): string[] {
  const modelIds = new Set(modelCategories.map((c) => c.id));
  return product.categories.filter((c) => modelIds.has(c.id)).map((c) => c.name);
}
