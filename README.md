# Alex Motors storefront

E-commerce storefront for **Alex Motors**, a supplier of aftermarket spare parts for Honda CD125, CD185 and CD200 motorcycles in Sri Lanka. Orders are cash on delivery island-wide.

Built with **Astro 7**, **Tailwind CSS 4** and **pnpm**. Linting uses **oxlint**, and pre-commit hooks use **Husky** with lint-staged.
The catalogue is read through a provider interface. It runs on hardcoded sample data today and is ready to switch to a **Medusa v2** backend.

## Commands

| Command          | What it does                                     |
| ---------------- | ------------------------------------------------ |
| `pnpm install`   | Install dependencies (also installs git hooks)   |
| `pnpm dev`       | Dev server at http://localhost:4321              |
| `pnpm build`     | Type-check (`astro check`), then build to `dist/` |
| `pnpm preview`   | Serve the production build                       |
| `pnpm lint`      | Run oxlint (`pnpm lint:fix` to auto-fix)         |
| `pnpm check`     | Astro + TypeScript diagnostics                   |

On every commit, the pre-commit hook runs oxlint on staged files and fails the commit on any warning.

## Project structure

```
src/
  lib/commerce/          ← the ONLY data API pages use
    types.ts             Medusa-v2-shaped types (Product, ProductVariant, ProductCategory…)
    provider.ts          CommerceProvider interface
    providers/mock.ts    reads src/data/mock (template / client preview)
    providers/medusa.ts  Medusa v2 Store API via fetch
    index.ts             getCommerce() picks the provider from COMMERCE_PROVIDER
  data/mock/             ← ALL hardcoded sample data lives here (delete once on Medusa)
    products.ts  categories.ts  collections.ts
  config/                site-wide content that stays: phone, WhatsApp, showroom hero bikes, districts
  lib/cart/store.ts      client cart (localStorage), keyed by variant_id like Medusa line items
  lib/order/place-order.ts  places the order (template: saved in the browser; swap for Medusa checkout)
  components/  layouts/  pages/  scripts/  styles/
scripts/prepare-images.py  turns the raw photos in /bikes and /fb into web images
```

### Catalogue model (mirror this in Medusa admin)

- **Categories**
  - `parts` → `electrical`, `engine`, `controls`, `suspension`, `exhaust`, `drive`, `body`, `rubber-hardware`
  - `models` → `cd125`, `cd185`, `cd200`. Fitment works by adding a product to every model category it fits.
  - `stainless-304`, a top-level featured range
  - Category `metadata`: `image` (tile image URL) and `tone` (`ember` or `ink`)
- **Collections:** `best-sellers`, `price-drop`
- **Product `metadata`:** `origin` ("Japan" / "Taiwan"), `material`, `warranty`
- **Prices** are in LKR major units, as Medusa v2 stores them.

### Routes

`/`, `/shop` (filters for model, part, search and sort, all shareable in the URL), `/shop/[handle]` (any category or collection), `/products/[handle]`, `/cart`, `/checkout`, `/order-confirmed`, `/about`, `/contact`.

## Switching to Medusa

1. Create the categories, collections and products above in Medusa. Use the same handles.
2. Copy `.env.example` to `.env` and set:
   ```
   COMMERCE_PROVIDER=medusa
   MEDUSA_BACKEND_URL=https://your-medusa.example
   MEDUSA_PUBLISHABLE_KEY=pk_...
   MEDUSA_REGION_ID=reg_...   # the Sri Lanka / LKR region
   ```
3. Run `pnpm build`. Pages are generated from Medusa data at build time. To pick up price and stock changes without rebuilding, add an SSR adapter and turn off prerendering on the product and shop routes.
4. Replace the localStorage cart in `src/lib/cart/store.ts` with the Medusa Cart API (create cart, add line items). The UI hooks (`data-add-to-cart`, `data-cart-*`) stay the same.
5. Replace `placeOrder` in `src/lib/order/place-order.ts` with Medusa checkout: shipping address, shipping option, then a payment session. Use the manual or "system" provider for cash on delivery, then complete the cart and return the order. The checkout and `/order-confirmed` pages stay the same.

`providers/medusa.ts` follows the Medusa v2 Store API reference, but it hasn't been run against a live backend yet. Test it when the client's instance is up.

## Before launch: confirm with the client

- `acceptedPayments` in `src/config/site.ts`: confirm the client accepts **KOKO** (only Visa, Mastercard and cash on delivery are confirmed on his Facebook page). Remove it if he does not offer it.
- `src/config/reviews.ts`: paste real **English** reviews from the Facebook Reviews tab (it needs a login, so they could not be fetched automatically). It currently holds 3 **concept reviews** (`sample: true`; every build prints a warning while they remain) for the client preview: replace them with real ones before launch. Never publish written or translated reviews.
- `src/config/faq.ts`: add the client's returns / exchange policy. Also confirm the "about 2 days" delivery time, which is used in the FAQ, the hero dial and "How ordering works".
- "New arrivals" and the "New" badge use each product's `created_at`; the sample dates are set in `src/data/mock/products.ts` (`addedDaysAgo`).

- Every product marked `priceSource: 'sample'` in `src/data/mock/products.ts` has a placeholder price. Prices marked `'facebook'` were copied from the client's posts.
- Fitment of the sample products, and the hero's engine-cc figures in `src/config/showroom.ts`.
- `site` in `astro.config.mjs` should be set to the real domain, for canonical URLs and social cards.

## Images

The raw client photos in `bikes/` and `fb/` are git-ignored. Processed copies are committed:

- `src/assets/bikes/*.webp` holds the transparent hero bikes, optimised by `astro:assets`.
- `src/assets/gallery/*.webp` holds the garage photo wall and the About page photos.
- `public/images/products/*.webp` holds the square product shots that the sample data refers to.

To re-run the pipeline: `uv run --with pillow python scripts/prepare-images.py`. If Pillow is already installed, `python scripts/prepare-images.py` also works.
