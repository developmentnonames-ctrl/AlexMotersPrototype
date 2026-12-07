/** SAMPLE DATA — replaced by Medusa product collections once the backend is connected. */
import type { ProductCollection } from '@/lib/commerce/types';

const col = (handle: string, title: string): ProductCollection => ({
  id: `pcol_${handle}`,
  handle,
  title,
  metadata: null,
});

export const collections: ProductCollection[] = [
  col('best-sellers', 'Best Sellers'),
  col('price-drop', 'Price Drop'),
];
