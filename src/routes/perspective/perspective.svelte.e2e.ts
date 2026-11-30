import { expect, test } from '@playwright/test';
import dilemmas from '../../lib/data/perspective-lab.json';
import observer from '../../lib/data/observer-observed.json';

test('dilemma deep link, independent drafts and bilingual state', async ({ page }) => {
  await page.goto('/perspective/');
  await page.getByRole('link', { name: 'Homes or woodland?', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Homes or woodland?', exact: true })).toHaveAttribute('aria-pressed', 'true');
  const plan = page.getByLabel(dilemmas.en.plan, { exact: true });
  await plan.fill('Explore an alternative site.');
  await page.getByRole('checkbox', { name: dilemmas.en.select, exact: true }).first().check();
  await page.getByRole('button', { name: 'A town in a heatwave', exact: true }).click();
  await expect(plan).toHaveValue('');
  await page.getByRole('button', { name: 'Homes or woodland?', exact: true }).click();
  await expect(plan).toHaveValue('Explore an alternative site.');
  await expect(page.getByRole('checkbox', { name: dilemmas.en.select, exact: true }).first()).toBeChecked();
  await page.getByText(dilemmas.en.copy, { exact: true }).click();
  await expect(page.getByLabel(dilemmas.en.copy, { exact: true })).toHaveValue(/Explore an alternative site/);
  await page.getByRole('button', { name: 'SV', exact: true }).click();
  await expect(page.getByLabel(dilemmas.sv.plan, { exact: true })).toHaveValue('Explore an alternative site.');
  await page.getByRole('button', { name: dilemmas.sv.reset, exact: true }).click();
  await expect(page.getByLabel(dilemmas.sv.plan, { exact: true })).toHaveValue('');
});

test('observer deep link, comparison and reference reveal', async ({ page }) => {
  await page.goto('/perspective/');
  await page.getByRole('link', { name: 'One crossing, different hours', exact: true }).click();
  await expect(page.getByRole('button', { name: 'One crossing, different hours', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByLabel(observer.en.first, { exact: true })).toHaveValue('early');
  await expect(page.getByLabel(observer.en.second, { exact: true })).toHaveValue('late');
  await page.getByLabel(observer.en.first, { exact: true }).selectOption('all');
  await page.getByRole('button', { name: observer.en.reference, exact: true }).click();
  await expect(page.getByText(observer.en.referenceSample, { exact: true })).toBeVisible();
  await page.getByLabel(observer.en.notes, { exact: true }).fill('Sampling windows differ.');
  await page.getByRole('button', { name: observer.en.reset, exact: true }).click();
  await expect(page.getByLabel(observer.en.first, { exact: true })).toHaveValue('early');
  await expect(page.getByLabel(observer.en.notes, { exact: true })).toHaveValue('');
});

test('perspective wings inherit both themes at mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/perspective/');
  for (const theme of ['dark', 'light']) {
    await page.getByLabel('Theme', { exact: true }).selectOption(theme);
    for (const route of ['/perspective/', '/perspective/dilemmas/', '/perspective/observer/']) {
      await page.goto(route);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('.wm-panel').first()).toHaveCSS('background-color', theme === 'dark' ? 'rgb(37, 55, 70)' : 'rgb(237, 243, 247)');
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    }
  }
});
