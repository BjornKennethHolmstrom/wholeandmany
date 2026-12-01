# Whole & Many

A small, bilingual (English / Swedish) site of interactive experiments about distinctions, perspectives, paradox and open-ended inquiry. It is a static SvelteKit site (Svelte 5, Tailwind 4) published to GitHub Pages.

## Develop

```sh
npm ci
npm run dev        # http://localhost:5180
```

## Checks

| Command             | What it does                                                          |
| ------------------- | --------------------------------------------------------------------- |
| `npm run lint`      | Prettier (check) and ESLint                                           |
| `npm run format`    | Prettier (write)                                                      |
| `npm run check`     | `svelte-check` / TypeScript                                           |
| `npm run test:unit` | Vitest: data contracts, models, route registry, SEO helpers           |
| `npm run test:e2e`  | Playwright (Chromium): builds the site, serves it, drives the browser |
| `npm test`          | Unit tests, then end-to-end tests                                     |

The first end-to-end run needs a browser: `npx playwright install chromium`. If Chromium is already
installed elsewhere, set `PW_CHROMIUM_EXECUTABLE` to its path.

CI (`.github/workflows/deploy.yml`) runs lint, type check, unit tests and end-to-end tests on every push
and pull request; only pushes to `main` build and deploy.

## Build and deploy

```sh
BASE_PATH=/repo-name SITE_ORIGIN=https://user.github.io npm run build
```

- `BASE_PATH` – the path the site is served under (empty for a root or custom domain). The deploy
  workflow takes it from `actions/configure-pages`.
- `SITE_ORIGIN` – the public origin, used **only** for absolute URLs in the page metadata (canonical
  link, `og:url`, `og:image`). The workflow takes it from `actions/configure-pages`, so it follows a
  custom domain automatically once one is configured in the repository's Pages settings. If it is not
  set, those absolute URLs are simply omitted; nothing assumes a domain.

The build is fully static (`build/`). Unknown URLs are served `404.html`, which uses absolute asset
paths so it renders correctly at any depth.

## Project layout

```
src/lib/components/   Shared UI: LabNav, DeepLink, ExplorationCard, Seo, NotFound, Logo
src/lib/routes.ts     Route registry: page keys, routes and short navigation labels (EN/SV)
src/lib/seo.ts        Origin handling for canonical / Open Graph URLs
src/lib/data/         Bilingual content (JSON and TypeScript) and pure models with unit tests
src/lib/stores/       Language store
src/routes/           Pages; *.e2e.ts are Playwright tests
static/               Logo, social preview image
scripts/              Optional helper to regenerate static/og-image.png
```

### Conventions

- **Content** lives in `src/lib/data/` (`en` / `sv` with identical structure; unit tests enforce
  this for the site and Canvas content). Interactive state stays in the browser; nothing is submitted.
- **Navigation**: add a page to `src/lib/routes.ts`, then list its key in a page's
  `<LabNav links={[…]} />` or use `<DeepLink>` for custom link labels. Links that carry a `?case=` deep link use `<DeepLink>`. A lab's
  landing-page card points at its page through the `page` field in `site.json`.
- **Metadata**: every page renders `<Seo title description />`.
- **Language** is chosen on the client (saved in `localStorage`); the prerendered HTML is English.
  Language-specific routes are a deliberate future decision.

## Consolidation integration

See [MERGE-NOTES.md](MERGE-NOTES.md) for the merged v0.3 candidate, installation steps and outstanding
verification. The About page expects `static/spiralize-logo.svg` and `static/bkh-logo.svg` from the
existing site. The overlay intentionally does not replace those assets.
