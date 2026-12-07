/**
 * Order placement.
 *
 * TEMPLATE IMPLEMENTATION: the order is created in the browser and kept in localStorage so the
 * confirmation page can show it. When Medusa is connected, replace `placeOrder` with the Medusa
 * checkout flow (create cart → add line items → set address & email → shipping method →
 * payment session with the manual / "system" provider for cash on delivery → complete cart),
 * and return the created order's fields below. The checkout page and confirmation page stay as is.
 */
import type { CartLine } from '@/lib/cart/store';

export interface OrderDetails {
  name: string;
  phone: string;
  district: string;
  city: string;
  address: string;
  delivery: 'cod' | 'pickup';
  note?: string;
}

export interface PlacedOrder {
  id: string;
  /** Customer-facing order number, e.g. "AM-482913". */
  display_id: string;
  created_at: string;
  items: CartLine[];
  subtotal: number;
  currency_code: string;
  payment: 'Cash on delivery' | 'Pay at pickup';
  details: OrderDetails;
}

const ORDERS_KEY = 'alex-motors:orders:v1';

function readOrders(): PlacedOrder[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(ORDERS_KEY) ?? '[]');
    return Array.isArray(parsed) ? (parsed as PlacedOrder[]) : [];
  } catch {
    return [];
  }
}

export async function placeOrder(items: CartLine[], details: OrderDetails): Promise<PlacedOrder> {
  if (items.length === 0) throw new Error('Your cart is empty.');
  const number = String(Date.now()).slice(-6);
  const order: PlacedOrder = {
    id: `order_${crypto.randomUUID()}`,
    display_id: `AM-${number}`,
    created_at: new Date().toISOString(),
    items,
    subtotal: items.reduce((n, l) => n + l.unit_price * l.quantity, 0),
    currency_code: items[0]?.currency_code ?? 'lkr',
    payment: details.delivery === 'pickup' ? 'Pay at pickup' : 'Cash on delivery',
    details,
  };
  localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...readOrders()].slice(0, 20)));
  return order;
}

export function getOrder(id: string): PlacedOrder | null {
  return readOrders().find((o) => o.id === id) ?? null;
}
