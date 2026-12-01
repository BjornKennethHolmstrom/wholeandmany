# Foundation v0.3 — merged integration candidate

## Scope and provenance

The supplied `whole-and-many-v0.3-src-from-claude.zip` was used as the consolidation baseline. It predates the revised About page, Discovery v0.1/v0.2, Inquiry Garden v0.1 and Possibilities v0.1. The latest known source was reconstructed by applying the earlier Whole & Many release archives in chronological order through Possibilities v0.1. The live repository was not accessed; local edits made outside those archives are not known.

This is an overlay archive, not a deletion or a complete checkout. It contains Claude's project files with the newer source merged in. It deliberately does not contain `.git`, `node_modules`, `build`, or the user-supplied logos. Do not remove the existing `static/spiralize-logo.svg`, `static/bkh-logo.svg`, other local assets, or repository settings.

## What the merge retains

- Claude's Canvas model, explicit reconsider action, preservation of judgments on edits, language-aware preset translation, snapshot comparison, and regression tests.
- Shared `Seo`, `LabNav`, `DeepLink`, route registry, custom 404, single favicon declaration, social preview image, cleaned website package/configuration, lockfile, and test/deploy workflow.
- Revised About page (authorship, origins, inquiry principles, links and both logos); all five Moments of Discovery; four home cards; Inquiry Garden, Living Questions and Possibilities.
- Original recent discovery, garden and possibilities data/model files byte-for-byte. Existing Contemplate stays as in Claude's consolidation.

## Reconciliation changes

- The home page preserves the newer discovery section and four-environment grid, with `Seo` instead of standalone head tags. About and all three Garden routes use the same SEO component. The metadata test now includes them.
- The route registry and data-driven lab card routing include Garden, Living Questions and Possibilities. Garden links and the further-discovery destinations use the shared `DeepLink` component, retaining custom labels. The Garden card keeps its geometric flower and violet theme. Registry/card tests cover the fourth environment.
- Merged `site.json` keeps the newer four-environment strings and About introduction along with Claude's 404 strings and card route keys; stale migration fields, source URLs and three-environment headings were removed.
- Newer end-to-end tests use Claude's hydration-aware `e2e-utils` helper. Build output checks include all three Garden routes.
- Claude's cleaned `package.json`, `package-lock.json`, Vite config, ESLint/Prettier configuration and GitHub workflow are included. Vite uses port 5180, the supplied base path and site origin, forced runes and the static adapter. mdsvex and the old library build/publishing scripts are no longer configured; reinstall mdsvex later if you actually need it.
- No separate language-specific routing, permanent journal or new content is introduced by this merge.

## Integrate locally

1. Save your current work in Git and create an integration branch. Check that the local logo assets are present. Unzip the candidate at the repository root. Inspect `git status` and `git diff` before proceeding; reconcile any local customizations, especially to `vite.config.ts`, package scripts, layouts or the GitHub workflow.
2. The overlay cannot delete old scaffold files. Inspect `src/lib/vitest-examples/`, if present, and remove it if it is only unused template code. Inspect any remaining scaffold package exports or example tests that reference removed dependencies. The old `static/favicon.svg` may be left in place; it is no longer referenced by `app.html`.
3. Use Node 24 (the workflow's version). Run `npm ci` to install the provided lockfile, `npm run format` to format the newer source and existing docs, then `npm run lint`, `npm run check`, `npm run test:unit`, and `npm run build`. Formatting is an explicit integration step because Prettier was unavailable here. Run `npx playwright install chromium` if necessary and `npm run test:e2e`. Do not merge to main until these checks pass. Claude's CI now gates deployment on lint and tests.
4. Check `BASE_PATH=/wholeandmany SITE_ORIGIN=https://example.test npm run build` (adjust the repository path if needed). Verify the three Garden HTML files, `build/404.html`, `build/og-image.png` and canonical/share metadata. Preview the build under the matching base path. Check About logos in both themes and the Canvas language/typing behavior. Do not publish a test-origin build; GitHub Actions uses its configured Pages origin instead.
5. Review the diff again, commit, and merge to main when the local checks pass. Keep the prior commit so the deployment can be rolled back if necessary.

## Verification actually performed

- Reconstructed the latest known tree from the original release archives and inspected the supplied Claude tree.
- Strict TypeScript 5.8.3 compilation of six pure data/model modules plus the SEO helper (a minimal Svelte store type declaration was needed for Canvas's type-only dependency; not a framework build).
- Executed Node assertions covering Canvas bilingual round trips, edited text, preserved judgments and reconsider; network connectedness, heat averages and hotspot count; five questions and five doorways per language; all 15 Possibilities example combinations per language and export preservation; SEO URL helpers and bilingual site shape.
- Verified all route registry entries resolve to source files, all 18 page source files contain shared SEO directly or use the shared NotFound component, relative Svelte import paths exist, exact selected data files match source archives, package-lock root devDependencies match package.json, and the workflow parses as YAML.
- Full framework compilation, lint, formatting, actual Vitest and Playwright runs, live Pages deployment and visual checks are NOT verified. `npm ci --offline` failed with ENOTCACHED and an online registry lookup failed with EAI_AGAIN. Local Node was v22.16.0, below the locked SvelteKit's stated minimum v22.17.0; use Node 24 as above.
