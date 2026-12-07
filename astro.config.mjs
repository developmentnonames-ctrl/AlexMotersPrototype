// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Set this to the production domain before launch (used for canonical URLs / social cards).
  // site: 'https://example.lk',
  vite: {
    plugins: [tailwindcss()],
  },
  env: {
    schema: {
      // "mock"   -> hardcoded sample data in src/data/mock (template / client preview)
      // "medusa" -> live data from a Medusa v2 backend (see README → "Switching to Medusa")
      COMMERCE_PROVIDER: envField.enum({
        context: 'server',
        access: 'public',
        values: ['mock', 'medusa'],
        default: 'mock',
      }),
      MEDUSA_BACKEND_URL: envField.string({ context: 'server', access: 'public', optional: true }),
      MEDUSA_PUBLISHABLE_KEY: envField.string({ context: 'server', access: 'public', optional: true }),
      MEDUSA_REGION_ID: envField.string({ context: 'server', access: 'public', optional: true }),
    },
  },
});
