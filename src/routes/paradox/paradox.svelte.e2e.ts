import { expect, test } from '@playwright/test';
import practical from '../../lib/data/paradox-playground.json';
import explorations from '../../lib/data/paradox-explorations.json';

test('Navigate: deep links, comparison, independent drafts and language switching', async ({ page }) => {
  const t = practical.en;
  const c = t.cases[2];
  await page.goto('/paradox/');
  await page.locator(`a[href*="/paradox/navigate"][href*="case=${c.id}"]`).click();
  await expect(page.getByRole('button', { name: c.title, exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByLabel(t.approachA, { exact: true }).selectOption({ label: c.approaches[2].name });
  await page.getByRole('button', { name: c.contexts[1].title, exact: true }).click();
  await expect(page.getByText(c.approaches[2].outcomes[1].gain, { exact: true })).toBeVisible();
  await page.getByLabel(t.response, { exact: true }).fill('Consider sharing access.');
  await page.getByRole('button', { name: t.cases[0].title, exact: true }).click();
  await expect(page.getByLabel(t.response, { exact: true })).toHaveValue('');
  await page.getByRole('button', { name: c.title, exact: true }).click();
  await expect(page.getByLabel(t.response, { exact: true })).toHaveValue('Consider sharing access.');
  await page.getByText(t.export, { exact: true }).click();
  await expect(page.getByLabel(t.export, { exact: true })).toHaveValue(/Consider sharing access/);
  await page.getByRole('button', { name: 'SV', exact: true }).click();
  await expect(page.getByLabel(practical.sv.response, { exact: true })).toHaveValue('Consider sharing access.');
  await page.getByRole('button', { name: practical.sv.reset, exact: true }).click();
  await expect(page.getByLabel(practical.sv.response, { exact: true })).toHaveValue('');
});

test('Interrelate: cross-wing navigation preserves the selected case, modes change content', async ({ page }) => {
  const t = explorations.en;
  const c = t.relations.find(c => c.id === 'unity')!;
  await page.goto('/paradox/navigate/?case=unity');
  await page.getByRole('link', { name: t.interrelate, exact: true }).click();
  await expect(page.getByRole('button', { name: c.title, exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText(c.ab, { exact: true })).toBeVisible();
  await page.getByRole('button', { name: t.undermine, exact: true }).click();
  await expect(page.getByText(c.lossA, { exact: true })).toBeVisible();
  await page.getByRole('button', { name: t.emerge, exact: true }).click();
  await expect(page.getByText(c.emergence, { exact: true })).toBeVisible();
  await expect(page.getByText(c.limitText, { exact: true })).toBeVisible();
  await page.locator('a[href*="/paradox/contemplate"][href*="case=self"]').click();
  await expect(page.getByRole('button', { name: t.contemplations.find(c => c.id === 'self')!.title, exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('Contemplate: steps and reflections remain independent per subject', async ({ page }) => {
  const t = explorations.en;
  const c = t.contemplations[0];
  await page.goto(`/paradox/contemplate/?case=${c.id}`);
  await expect(page.getByText(c.steps[0], { exact: true })).toBeVisible();
  await page.getByRole('button', { name: /Continue/ }).click();
  await expect(page.getByText(c.steps[1], { exact: true })).toBeVisible();
  await page.getByLabel(t.reflection, { exact: true }).fill('An open question.');
  await page.getByRole('button', { name: t.contemplations[1].title, exact: true }).click();
  await expect(page.getByLabel(t.reflection, { exact: true })).toHaveValue('');
  await page.getByRole('button', { name: c.title, exact: true }).click();
  await expect(page.getByText(c.steps[1], { exact: true })).toBeVisible();
  await expect(page.getByLabel(t.reflection, { exact: true })).toHaveValue('An open question.');
});

test('all Playground routes inherit both themes at mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/paradox/');
  for (const theme of ['dark', 'light']) {
    await page.getByLabel('Theme', { exact: true }).selectOption(theme);
    for (const suffix of ['', 'navigate/', 'interrelate/', 'contemplate/']) {
      await page.goto(`/paradox/${suffix}`);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('.wm-experiment-hero')).toHaveCSS('background-color', suffix === 'contemplate/' ? (theme === 'dark' ? 'rgb(41, 38, 50)' : 'rgb(239, 237, 243)') : (theme === 'dark' ? 'rgb(35, 60, 56)' : 'rgb(234, 243, 239)'));
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
    }
  }
});
