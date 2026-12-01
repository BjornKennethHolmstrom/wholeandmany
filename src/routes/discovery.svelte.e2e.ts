import { expect, test } from './e2e-utils';

test('changing boundaries leaves all nine points unchanged', async ({ page }) => {
	await page.goto('/');
	const moment = page.locator('#discovery');
	const coordinates = () =>
		moment
			.locator('[data-discovery-point]')
			.evaluateAll((points) =>
				points.map((point) => [point.getAttribute('cx'), point.getAttribute('cy')])
			);
	const original = await coordinates();
	expect(original).toHaveLength(9);
	await expect(moment.getByRole('button', { name: 'No drawn boundaries' })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	for (const [label, count] of [
		['One whole', 1],
		['Nine individuals', 9],
		['Three rows', 3],
		['Three columns', 3],
		['Overlapping groups', 2],
		['No drawn boundaries', 0]
	] as const) {
		await moment.getByRole('button', { name: label, exact: true }).click();
		await expect(moment.getByRole('button', { name: label, exact: true })).toHaveAttribute(
			'aria-pressed',
			'true'
		);
		await expect(moment.locator('.boundary')).toHaveCount(count);
		expect(await coordinates()).toEqual(original);
	}
	await expect(
		moment.getByRole('heading', { name: 'None of the points moved. What changed?' })
	).toBeVisible();
});

test('language and theme changes preserve grouping', async ({ page }) => {
	await page.goto('/');
	const moment = page.locator('#discovery');
	await moment.getByRole('button', { name: 'Overlapping groups' }).click();
	await page.getByRole('button', { name: 'SV', exact: true }).click();
	await expect(moment.getByRole('heading', { name: 'Hur många saker finns här?' })).toBeVisible();
	await expect(moment.getByRole('button', { name: 'Överlappande grupper' })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await page.getByLabel('Tema', { exact: true }).selectOption('dark');
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await expect(moment.getByRole('button', { name: 'Överlappande grupper' })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await moment.getByRole('link', { name: 'Utforska delar och helheter' }).click();
	await expect(page).toHaveURL(/\/distinction\/parts\/?$/);
});

test('discovery works at a narrow viewport', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 800 });
	await page.goto('/');
	const moment = page.locator('#discovery');
	await moment.getByRole('button', { name: 'Three columns' }).click();
	await expect(
		moment.getByRole('heading', { name: 'None of the points moved. What changed?' })
	).toBeVisible();
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
		true
	);
});
