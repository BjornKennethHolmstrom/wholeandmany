import { expect, test } from './e2e-utils';

test('landing page and bilingual navigation', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('The art of seeing more fully.');
	await page.getByRole('button', { name: 'SV', exact: true }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Konsten att se mer av helheten.'
	);
	await expect(page.locator('html')).toHaveAttribute('lang', 'sv');
	await page.getByRole('navigation').getByRole('link', { name: 'Om', exact: true }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'En plats för frågor, erfarenhet och upptäckter.'
	);
	await page.reload();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'En plats för frågor, erfarenhet och upptäckter.'
	);
});

test('all four environment landing routes are accessible', async ({ page }) => {
	await page.goto('/');
	for (const [label, heading] of [
		['Explore Perspective Lab', 'Perspective Lab'],
		['Explore Paradox Playground', 'Paradox Playground'],
		['Explore Distinction Lab', 'Distinction Lab'],
		['Explore Inquiry Garden', 'Inquiry Garden']
	]) {
		await page.getByRole('link', { name: label, exact: true }).click();
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
		await page
			.getByRole('navigation', { name: 'Main navigation' })
			.getByRole('link', { name: 'Explore', exact: true })
			.click();
	}
});
