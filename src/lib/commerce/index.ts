import { COMMERCE_PROVIDER } from 'astro:env/server';
import type { CommerceProvider } from './provider';
import { mockProvider } from './providers/mock';
import { MODELS_PARENT_HANDLE } from './helpers';
import { createMedusaProvider } from './providers/medusa';

let instance: CommerceProvider | undefined;

/** Returns the configured commerce provider (set COMMERCE_PROVIDER=mock|medusa). */
export function getCommerce(): CommerceProvider {
  instance ??= COMMERCE_PROVIDER === 'medusa' ? createMedusaProvider() : mockProvider;
  return instance;
}

export type { CommerceProvider } from './provider';
export * from './types';
export * from './helpers';

let modelsPromise: ReturnType<CommerceProvider['listCategories']> | undefined;

/** Bike model categories (CD125 / CD185 / CD200), memoised for the build. */
export function getModelCategories() {
  modelsPromise ??= getCommerce().listCategories({ parentHandle: MODELS_PARENT_HANDLE });
  return modelsPromise;
}
