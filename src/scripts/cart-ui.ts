/**
 * Cart UI bindings. Any page can use these hooks:
 *   [data-add-to-cart]     button with data-variant-id, data-handle, data-title, data-subtitle,
 *                          data-thumbnail, data-price, data-currency, optional data-qty-input="#id"
 *   [data-cart-count]      badge showing number of items
 *   [data-cart-lines]      <ul> filled from #cart-line-template
 *   [data-cart-subtotal]   subtotal text
 *   [data-cart-empty]      shown only when empty   (uses the `hidden` attribute)
 *   [data-cart-has-items]  shown only when not empty
 */
import { formatPrice } from '@/lib/commerce/helpers';
import { addLine, getLines, onCartChange, removeLine, setQuantity, totals, type CartLine } from '@/lib/cart/store';
import { openDialog } from './ui';

const template = document.getElementById('cart-line-template') as HTMLTemplateElement | null;

function renderLine(line: CartLine): DocumentFragment | null {
  if (!template) return null;
  const node = template.content.cloneNode(true) as DocumentFragment;
  const li = node.querySelector('li');
  li?.setAttribute('data-variant-id', line.variant_id);
  for (const a of node.querySelectorAll<HTMLAnchorElement>('[data-line-link]')) {
    a.href = `/products/${line.product_handle}`;
  }
  const img = node.querySelector<HTMLImageElement>('[data-line-img]');
  if (img && line.thumbnail) img.src = line.thumbnail;
  const set = (sel: string, text: string) => {
    const el = node.querySelector(sel);
    if (el) el.textContent = text;
  };
  set('[data-line-title]', line.title);
  set('[data-line-subtitle]', line.subtitle ?? '');
  set('[data-line-qty]', String(line.quantity));
  set('[data-line-total]', formatPrice(line.unit_price * line.quantity, line.currency_code));
  set('[data-line-unit]', formatPrice(line.unit_price, line.currency_code));
  return node;
}

function render(lines: CartLine[] = getLines()) {
  const t = totals(lines);
  const empty = lines.length === 0;

  for (const el of document.querySelectorAll<HTMLElement>('[data-cart-count]')) {
    el.textContent = String(t.items);
    el.classList.toggle('hidden', t.items === 0);
  }
  for (const el of document.querySelectorAll<HTMLElement>('[data-cart-subtotal]')) {
    el.textContent = formatPrice(t.subtotal, t.currency);
  }
  for (const el of document.querySelectorAll<HTMLElement>('[data-cart-empty]')) el.hidden = !empty;
  for (const el of document.querySelectorAll<HTMLElement>('[data-cart-has-items]')) el.hidden = empty;

  for (const list of document.querySelectorAll<HTMLElement>('[data-cart-lines]')) {
    list.replaceChildren(...lines.map(renderLine).filter((n): n is DocumentFragment => n !== null));
  }
}

// line actions (+ / − / remove) in any cart list
document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  const li = target.closest<HTMLElement>('[data-variant-id]');
  const id = li?.dataset.variantId;
  if (!id || !li.closest('[data-cart-lines]')) return;
  const line = getLines().find((l) => l.variant_id === id);
  if (!line) return;
  if (target.closest('[data-line-inc]')) setQuantity(id, line.quantity + 1);
  else if (target.closest('[data-line-dec]')) setQuantity(id, line.quantity - 1);
  else if (target.closest('[data-line-remove]')) removeLine(id);
});

// add to cart
document.addEventListener('click', (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-add-to-cart]');
  if (!btn) return;
  e.preventDefault();
  const d = btn.dataset;
  if (!d.variantId || !d.handle || !d.title || !d.price) return;

  let quantity = 1;
  if (d.qtyInput) {
    const input = document.querySelector<HTMLInputElement>(d.qtyInput);
    quantity = Math.max(1, Number.parseInt(input?.value ?? '1', 10) || 1);
  }

  addLine(
    {
      variant_id: d.variantId,
      product_handle: d.handle,
      title: d.title,
      subtitle: d.subtitle || null,
      thumbnail: d.thumbnail || null,
      unit_price: Number(d.price),
      currency_code: d.currency ?? 'lkr',
    },
    quantity,
  );

  btn.dataset.added = 'true';
  window.setTimeout(() => delete btn.dataset.added, 1600);
  if (d.openCart !== 'false') openDialog('cart-drawer');
});

onCartChange(render);
render();
