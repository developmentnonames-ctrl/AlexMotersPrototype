/**
 * Client-side cart persisted in localStorage.
 *
 * Line items are keyed by `variant_id` and carry the same fields a Medusa line item needs
 * (`variant_id`, `quantity`), so moving to the Medusa Cart API later means replacing the
 * functions in this file (create cart → add line items) and keeping the UI as is.
 */
export interface CartLine {
  variant_id: string;
  product_handle: string;
  title: string;
  subtitle: string | null;
  thumbnail: string | null;
  unit_price: number;
  currency_code: string;
  quantity: number;
}

const STORAGE_KEY = 'alex-motors:cart:v1';
export const CART_EVENT = 'cart:change';
const MAX_QTY = 99;

function read(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as CartLine[]) : [];
  } catch {
    return [];
  }
}

function write(lines: CartLine[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  window.dispatchEvent(new CustomEvent(CART_EVENT, { detail: lines }));
}

export function getLines(): CartLine[] {
  return read();
}

export function addLine(line: Omit<CartLine, 'quantity'>, quantity = 1) {
  const lines = read();
  const existing = lines.find((l) => l.variant_id === line.variant_id);
  if (existing) existing.quantity = Math.min(MAX_QTY, existing.quantity + quantity);
  else lines.push({ ...line, quantity: Math.min(MAX_QTY, quantity) });
  write(lines);
}

export function setQuantity(variantId: string, quantity: number) {
  const lines = read();
  const next =
    quantity <= 0
      ? lines.filter((l) => l.variant_id !== variantId)
      : lines.map((l) => (l.variant_id === variantId ? { ...l, quantity: Math.min(MAX_QTY, quantity) } : l));
  write(next);
}

export function removeLine(variantId: string) {
  setQuantity(variantId, 0);
}

export function clearCart() {
  write([]);
}

export function totals(lines: CartLine[] = read()) {
  return {
    items: lines.reduce((n, l) => n + l.quantity, 0),
    subtotal: lines.reduce((n, l) => n + l.unit_price * l.quantity, 0),
    currency: lines[0]?.currency_code ?? 'lkr',
  };
}

export function onCartChange(cb: (lines: CartLine[]) => void) {
  const handler = () => cb(read());
  window.addEventListener(CART_EVENT, handler);
  // keep multiple tabs in sync
  window.addEventListener('storage', (e) => e.key === STORAGE_KEY && handler());
  return () => window.removeEventListener(CART_EVENT, handler);
}
