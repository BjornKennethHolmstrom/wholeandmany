import { expect, test } from '../e2e-utils';
import dilemmas from '../../lib/data/perspective-lab.json' with { type: 'json' };
import observer from '../../lib/data/observer-observed.json' with { type: 'json' };

test('dilemma deep link, independent drafts and bilingual state', async ({ page }) => {
	await page.goto('/perspective/');
	await page.getByRole('link', { name: 'Homes or woodland?', exact: true }).click();
	await expect(
		page.getByRole('button', { name: 'Homes or woodland?', exact: true })
	).toHaveAttribute('aria-pressed', 'true');
	const plan = page.getByLabel(dilemmas.en.plan);
	await plan.fill('Explore an alternative site.');
	await page.getByRole('checkbox', { name: dilemmas.en.select, exact: true }).first().check();
	await page.getByRole('button', { name: 'A town in a heatwave', exact: true }).click();
	await expect(plan).toHaveValue('');
	await page.getByRole('button', { name: 'Homes or woodland?', exact: true }).click();
	await expect(plan).toHaveValue('Explore an alternative site.');
	await expect(
		page.getByRole('checkbox', { name: dilemmas.en.select, exact: true }).first()
	).toBeChecked();
	await page.getByText(dilemmas.en.copy, { exact: true }).click();
	await expect(page.getByLabel(dilemmas.en.copy)).toHaveValue(/Explore an alternative site/);
	await page.getByRole('button', { name: 'SV', exact: true }).click();
	await expect(page.getByLabel(dilemmas.sv.plan)).toHaveValue('Explore an alternative site.');
	await page.getByRole('button', { name: dilemmas.sv.reset, exact: true }).click();
	await expect(page.getByLabel(dilemmas.sv.plan)).toHaveValue('');
});

test('observer deep link, comparison and reference reveal', async ({ page }) => {
	await page.goto('/perspective/');
	await page.getByRole('link', { name: 'One crossing, different hours', exact: true }).click();
	await expect(
		page.getByRole('button', { name: 'One crossing, different hours', exact: true })
	).toHaveAttribute('aria-pressed', 'true');
	await expect(page.getByLabel(observer.en.first)).toHaveValue('early');
	await expect(page.getByLabel(observer.en.second)).toHaveValue('late');
	await page.getByLabel(observer.en.first).selectOption('all');
	await page.getByRole('button', { name: observer.en.reference, exact: true }).click();
	await expect(page.getByText(observer.en.referenceSample, { exact: true })).toBeVisible();
	await page.getByLabel(observer.en.notes).fill('Sampling windows differ.');
	await page.getByRole('button', { name: observer.en.reset, exact: true }).click();
	await expect(page.getByLabel(observer.en.first)).toHaveValue('early');
	await expect(page.getByLabel(observer.en.notes)).toHaveValue('');
});

test('perspective wings inherit both themes at mobile width', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/perspective/');
	for (const theme of ['dark', 'light']) {
		await page.getByLabel('Theme').selectOption(theme);
		for (const route of ['/perspective/', '/perspective/dilemmas/', '/perspective/observer/']) {
			await page.goto(route);
			await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
			await expect(page.locator('.wm-panel').first()).toHaveCSS(
				'background-color',
				theme === 'dark' ? 'rgb(37, 55, 70)' : 'rgb(237, 243, 247)'
			);
			expect(
				await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)
			).toBe(true);
		}
	}
});
