/**
 * Helpers for page metadata.
 *
 * Canonical and Open Graph URLs need an absolute origin. The site is hosted on
 * GitHub Pages and may or may not have a custom domain, so nothing is assumed:
 * the origin comes from the SITE_ORIGIN build variable (see vite.config.ts and the
 * deploy workflow, which takes it from actions/configure-pages and therefore follows
 * a custom domain automatically once one is configured in GitHub). When it is not
 * set, absolute URLs are simply left out.
 */
export const SITE_NAME = 'Whole & Many';
export const OG_IMAGE = { path: 'og-image.png', width: 1200, height: 630 } as const;

declare const __SITE_ORIGIN__: string;
export const siteOrigin: string | undefined = normalizeOrigin(
	typeof __SITE_ORIGIN__ === 'string' ? __SITE_ORIGIN__ : undefined
);

/** Returns a bare origin ("https://example.org") or undefined if the value is empty or invalid. */
export function normalizeOrigin(value: string | undefined | null): string | undefined {
	const trimmed = value?.trim();
	if (!trimmed) return undefined;
	try {
		const url = new URL(trimmed);
		if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined;
		return url.origin;
	} catch {
		return undefined;
	}
}

/** Joins an origin and a root-relative path (which already includes any base path). */
export function absoluteUrl(origin: string | undefined, path: string): string | undefined {
	if (!origin) return undefined;
	return new URL(path, `${origin}/`).href;
}
