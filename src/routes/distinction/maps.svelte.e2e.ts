import { expect, test } from '../e2e-utils';
import { mapsText } from '../../lib/data/maps-reality';
const t = mapsText.en;

test('Maps: deep link, change aggregation and export reflection', async ({ page }) => {
	await page.goto('/distinction/');
	await page.locator('a[href*="/distinction/maps"][href*="case=aggregate"]').click();
	await expect(page.getByRole('button', { name: t.cases[1].title, exact: true })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await page.getByLabel(t.aggregation.label).selectOption('whole');
	await expect(page.getByText('26°', { exact: true })).toBeVisible();
	await page.getByLabel(t.notes).fill('Averages conceal the local hotspot.');
	await page.getByText(t.export, { exact: true }).click();
	await expect(page.getByLabel(t.export)).toHaveValue(/Averages conceal the local hotspot/);
});

test('Maps: thematic selection and route criteria retain independent state', async ({ page }) => {
	await page.goto('/distinction/maps/');
	await page.getByLabel(t.layers.label).selectOption('water');
	await page.getByLabel(t.layers.reveal).check();
	await expect(page.getByText(t.layers.omittedLegend, { exact: true })).toBeVisible();
	await page.getByRole('button', { name: t.cases[2].title, exact: true }).click();
	await page.getByRole('button', { name: t.route.minutes, exact: true }).click();
	await expect(
		page.getByText(`${t.route.preferred}: ${t.route.paths.fast}`, { exact: true })
	).toBeVisible();
	await page.getByLabel(t.route.stepFree).check();
	await expect(
		page.getByText(`${t.route.preferred}: ${t.route.paths.level}`, { exact: true })
	).toBeVisible();
	await page.getByRole('button', { name: t.cases[0].title, exact: true }).click();
	await expect(page.getByLabel(t.layers.label)).toHaveValue('water');
});

test('Maps: theme inheritance at mobile width', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/distinction/maps/');
	for (const theme of ['dark', 'light']) {
		await page.getByLabel('Theme').selectOption(theme);
		for (const c of t.cases) {
			await page.getByRole('button', { name: c.title, exact: true }).click();
			await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
			expect(
				await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)
			).toBe(true);
		}
	}
});
