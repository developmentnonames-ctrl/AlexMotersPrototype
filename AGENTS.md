## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project conventions

- Pages/components get catalogue data only through `getCommerce()` from `@/lib/commerce` — never import `src/data/mock` directly.
- Hardcoded sample data belongs in `src/data/mock/` only; business facts/content in `src/config/`.
- Commerce types mirror Medusa v2 Store API field names (snake_case); keep it that way.
- Run `pnpm lint` and `pnpm check` before committing (the pre-commit hook enforces oxlint).
