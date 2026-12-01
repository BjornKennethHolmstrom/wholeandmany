import { expect, test } from '../e2e-utils';
import canvas from '../../lib/data/distinction-lab.json' with { type: 'json' };
import experiments from '../../lib/data/paradox-question.json' with { type: 'json' };
import parts from '../../lib/data/parts-wholes.json' with { type: 'json' };

test('Experiments: deep link, independent dimensions and reflection', async ({ page }) => {
	const t = experiments.en;
	await page.goto('/distinction/');
	await page.locator('a[href*="/distinction/experiments"][href*="case=dichotomy"]').click();
	await expect(page.getByRole('button', { name: new RegExp(t.cases[1].title) })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await page.getByRole('button', { name: t.two, exact: true }).click();
	await expect(page.getByText(t.twoInfo, { exact: true })).toBeVisible();
	await page.getByLabel(t.reflection).fill('Both dimensions matter.');
	await page.getByText(t.copy, { exact: true }).click();
	await expect(page.getByLabel(t.copy)).toHaveValue(/Both dimensions matter/);
});

test('Canvas: add a baseline and compare judgments', async ({ page }) => {
	const t = canvas.en;
	await page.goto('/distinction/canvas/');
	const first = page.locator('article').first();
	await first.getByRole('button', { name: t.yes, exact: true }).first().click();
	await first.getByRole('button', { name: t.yes, exact: true }).last().click();
	await page.getByRole('button', { name: t.snap, exact: true }).click();
	await first.getByRole('button', { name: t.no, exact: true }).first().click();
	await expect(page.getByText(`${t.changed}: 1 /`)).toBeVisible();
});

test('Parts & Wholes: deep link and custom boundary', async ({ page }) => {
	const t = parts.en;
	await page.goto('/distinction/parts/?case=water');
	await expect(page.getByRole('button', { name: t.cases[2].title, exact: true })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await page.getByLabel(t.frame).selectOption('custom');
	const check = page.getByRole('checkbox').first();
	const before = await check.isChecked();
	await check.setChecked(!before);
	expect(await check.isChecked()).toBe(!before);
	await page.getByLabel(t.compare).selectOption(t.cases[2].frames[0].id);
	await expect(page.getByText(t.compareHint, { exact: true })).toBeVisible();
});

test('Distinction pages use both shared themes at mobile width', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/distinction/');
	for (const theme of ['dark', 'light']) {
		await page.getByLabel('Theme').selectOption(theme);
		for (const suffix of ['', 'experiments/', 'canvas/', 'parts/']) {
			await page.goto(`/distinction/${suffix}`);
			await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
			await expect(page.locator('.wm-experiment-hero')).toHaveCSS(
				'background-color',
				theme === 'dark' ? 'rgb(59, 52, 38)' : 'rgb(245, 239, 225)'
			);
			expect(
				await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)
			).toBe(true);
		}
	}
});
