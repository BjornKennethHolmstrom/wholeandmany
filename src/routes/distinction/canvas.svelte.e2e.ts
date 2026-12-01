import { expect, test } from '../e2e-utils';
import canvas from '../../lib/data/distinction-lab.json' with { type: 'json' };

const en = canvas.en;
const sv = canvas.sv;

test('Canvas: editing an example keeps its judgments; Reconsider clears them', async ({ page }) => {
	await page.goto('/distinction/canvas/');
	const first = page.locator('article').first();
	const reconsider = first.getByRole('button', { name: new RegExp(`^${en.reconsider}`) });
	await expect(reconsider).toBeDisabled();

	await first.getByRole('button', { name: en.yes, exact: true }).first().click();
	await first.getByRole('button', { name: en.no, exact: true }).last().click();
	await expect(first.getByText(en.onlyA, { exact: true })).toBeVisible();

	const text = first.getByRole('textbox').first();
	await text.fill(`${en.presets[0].examples[0]}, edited`);
	await expect(text).toHaveValue(`${en.presets[0].examples[0]}, edited`);
	await expect(first.getByRole('button', { name: en.yes, exact: true }).first()).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await expect(first.getByText(en.onlyA, { exact: true })).toBeVisible();

	await expect(reconsider).toBeEnabled();
	await reconsider.click();
	await expect(first.locator('span.wm-muted').filter({ hasText: en.pending })).toBeVisible();
	await expect(text).toHaveValue(`${en.presets[0].examples[0]}, edited`);
	await expect(reconsider).toBeDisabled();
});

test('Canvas: rewording an example is not counted as removing and adding it', async ({ page }) => {
	await page.goto('/distinction/canvas/');
	const first = page.locator('article').first();
	await first.getByRole('button', { name: en.yes, exact: true }).first().click();
	await first.getByRole('button', { name: en.yes, exact: true }).last().click();
	await page.getByRole('button', { name: en.snap, exact: true }).click();
	await first.getByRole('textbox').first().fill('A reworded example');
	await expect(page.getByText(`${en.changed}: 0 / 5`)).toBeVisible();
	await expect(page.getByText(`${en.new}: 0 · ${en.removed}: 0`)).toBeVisible();
});

test('Canvas: switching language translates untouched preset text only', async ({ page }) => {
	await page.goto('/distinction/canvas/');
	const first = page.locator('article').first();
	await first.getByRole('button', { name: en.yes, exact: true }).first().click();
	await first.getByRole('button', { name: en.no, exact: true }).last().click();
	// user-authored changes: category A name, example 2 and a brand-new example
	await page.getByLabel(new RegExp(`^A · ${en.name}`)).fill('Labour');
	await page.locator('article').nth(1).getByRole('textbox').first().fill('My own wording');
	await page.getByRole('button', { name: `+ ${en.add}` }).click();
	await page.locator('article').nth(5).getByRole('textbox').first().fill('Added by me');

	await page.getByRole('button', { name: 'SV', exact: true }).click();

	await expect(page.getByLabel(new RegExp(`^A · ${sv.name}`))).toHaveValue('Labour');
	await expect(page.getByLabel(new RegExp(`^B · ${sv.name}`))).toHaveValue(sv.presets[0].b);
	await expect(page.locator('article').first().getByRole('textbox').first()).toHaveValue(
		sv.presets[0].examples[0]
	);
	await expect(page.locator('article').nth(1).getByRole('textbox').first()).toHaveValue(
		'My own wording'
	);
	await expect(page.locator('article').nth(2).getByRole('textbox').first()).toHaveValue(
		sv.presets[0].examples[2]
	);
	await expect(page.locator('article').nth(5).getByRole('textbox').first()).toHaveValue(
		'Added by me'
	);
	// judgments survive the switch
	const firstSv = page.locator('article').first();
	await expect(firstSv.getByRole('button', { name: sv.yes, exact: true }).first()).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await expect(firstSv.getByRole('button', { name: sv.no, exact: true }).last()).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	// and back again
	await page.getByRole('button', { name: 'EN', exact: true }).click();
	await expect(page.locator('article').first().getByRole('textbox').first()).toHaveValue(
		en.presets[0].examples[0]
	);
	await expect(page.getByLabel(new RegExp(`^A · ${en.name}`))).toHaveValue('Labour');
});

test('Canvas: a saved Swedish preference shows the Swedish preset after a reload', async ({
	page
}) => {
	await page.goto('/distinction/canvas/');
	await page.getByRole('button', { name: 'SV', exact: true }).click();
	await page.reload();
	await expect(page.locator('article').first().getByRole('textbox').first()).toHaveValue(
		sv.presets[0].examples[0]
	);
});

test('Canvas: the saved baseline is translated together with the canvas', async ({ page }) => {
	await page.goto('/distinction/canvas/');
	await page.getByRole('button', { name: en.snap, exact: true }).click();
	await page.getByRole('button', { name: 'SV', exact: true }).click();
	await expect(page.getByText(sv.presets[0].ca).first()).toBeVisible();
	await expect(page.getByText(en.presets[0].ca)).toHaveCount(0);
});
