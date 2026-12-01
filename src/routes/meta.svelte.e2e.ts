import { expect, test } from './e2e-utils';

// playwright.config.ts builds the site with SITE_ORIGIN=https://example.test at the root path.
const origin = 'https://example.test';
const paths = [
	'/',
	'/about/',
	'/perspective/',
	'/perspective/dilemmas/',
	'/perspective/observer/',
	'/paradox/',
	'/paradox/navigate/',
	'/paradox/interrelate/',
	'/paradox/contemplate/',
	'/distinction/',
	'/distinction/experiments/',
	'/distinction/canvas/',
	'/distinction/parts/',
	'/distinction/maps/',
	'/garden/',
	'/garden/living/',
	'/garden/possibilities/'
];

test('every page has a unique title, description, canonical URL and social metadata', async ({
	page
}) => {
	const titles = new Set<string>();
	for (const path of paths) {
		await page.goto(path);
		const title = await page.title();
		expect(title.trim(), path).not.toBe('');
		expect(titles.has(title), `duplicate title on ${path}: ${title}`).toBe(false);
		titles.add(title);

		const meta = (selector: string) => page.locator(selector).getAttribute('content');
		const description = await meta('meta[name="description"]');
		expect(description?.trim().length ?? 0, path).toBeGreaterThan(20);
		await expect(page.locator('link[rel="canonical"]'), path).toHaveAttribute(
			'href',
			origin + path
		);
		expect(await meta('meta[property="og:title"]'), path).toBe(title);
		expect(await meta('meta[property="og:description"]'), path).toBe(description);
		expect(await meta('meta[property="og:url"]'), path).toBe(origin + path);
		expect(await meta('meta[property="og:image"]'), path).toBe(`${origin}/og-image.png`);
		expect(await meta('meta[name="twitter:card"]'), path).toBe('summary_large_image');
		expect(await meta('meta[name="twitter:title"]'), path).toBe(title);
		await expect(page.locator('meta[name="robots"]'), path).toHaveCount(0);
		await expect(page.locator('link[rel="icon"]'), `${path}: exactly one favicon`).toHaveCount(1);
	}
});

test('metadata follows the selected language on the client', async ({ page }) => {
	await page.goto('/distinction/canvas/');
	const english = await page.title();
	await page.getByRole('button', { name: 'SV', exact: true }).click();
	await expect.poll(() => page.title()).not.toBe(english);
	await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
		'content',
		await page.title()
	);
	await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'sv_SE');
});

test('unknown addresses show the custom 404 page, in both languages', async ({ page }) => {
	const response = await page.goto('/no/such/page/');
	expect(response?.status()).toBe(404);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page could not be found.');
	await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
	await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
	await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);
	await page.getByRole('button', { name: 'SV', exact: true }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sidan kunde inte hittas.');
	await page.getByRole('link', { name: 'Tillbaka till Whole & Many' }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Konsten att se mer av helheten.'
	);
});

test('the prerendered 404 page is available as /404', async ({ page }) => {
	await page.goto('/404');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page could not be found.');
});
