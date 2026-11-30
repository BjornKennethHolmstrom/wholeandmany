import { expect, test } from '@playwright/test';

test('five discoveries can be selected without losing state', async ({ page }) => {
  await page.goto('/');
  const moment = page.locator('#discovery');
  const select = moment.getByLabel('Choose a discovery');
  await expect(select.locator('option')).toHaveCount(5);
  await moment.getByRole('button', { name: 'Overlapping groups' }).click();
  await moment.getByRole('button', { name: 'Another discovery' }).click();
  await expect(select).toHaveValue('heat');
  await expect(moment.locator('[data-heat-region]')).toHaveCount(1);
  await moment.getByRole('button', { name: 'Individual readings' }).click();
  await expect(moment.locator('[data-heat-region]')).toHaveCount(16);
  await expect(moment.getByRole('heading', { name: 'Where did the hotspot go?' })).toBeVisible();
  await select.selectOption('figure');
  const outline = moment.locator('[data-figure-outline]');
  const d = await outline.getAttribute('d');
  await moment.getByRole('button', { name: 'Highlight the faces' }).click();
  await expect(outline).toHaveAttribute('d', d!);
  await select.selectOption('network');
  const coordinates = () => moment.locator('[data-network-point]').evaluateAll(points => points.map(p => [p.getAttribute('cx'), p.getAttribute('cy')]));
  const initial = await coordinates();
  await expect(moment.locator('[data-network-edge]')).toHaveCount(6);
  await expect(moment.locator('[data-component-count]')).toHaveText('1');
  await moment.getByRole('button', { name: 'Two separate triangles' }).click();
  expect(await coordinates()).toEqual(initial);
  await expect(moment.locator('[data-network-edge]')).toHaveCount(6);
  await expect(moment.locator('[data-component-count]')).toHaveText('2');
  await select.selectOption('naming');
  const shape = moment.locator('[data-naming-shape]');
  const original = await shape.getAttribute('d');
  await moment.getByRole('button', { name: 'Flame', exact: true }).click();
  await expect(shape).toHaveAttribute('d', original!);
  await moment.getByRole('button', { name: 'Another discovery' }).click();
  await expect(select).toHaveValue('points');
  await expect(moment.getByRole('button', { name: 'Overlapping groups' })).toHaveAttribute('aria-pressed', 'true');
  await select.selectOption('heat');
  await expect(moment.getByRole('button', { name: 'Individual readings' })).toHaveAttribute('aria-pressed', 'true');
  await select.selectOption('network');
  await expect(moment.locator('[data-component-count]')).toHaveText('2');
});

test('all discoveries fit mobile and inherit language and theme', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  const moment = page.locator('#discovery');
  await moment.getByLabel('Choose a discovery').selectOption('network');
  await moment.getByRole('button', { name: 'Two separate triangles' }).click();
  await page.getByRole('button', { name: 'SV', exact: true }).click();
  await page.getByLabel('Tema', { exact: true }).selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(moment.getByRole('button', { name: 'Två separata trianglar' })).toHaveAttribute('aria-pressed', 'true');
  for (const [id, title] of [
    ['points', 'Hur många saker finns här?'], ['heat', 'Kan något försvinna utan att förändras?'],
    ['figure', 'Vad ser du?'], ['network', 'Kan något uppstå som ingen enskild del rymmer?'],
    ['naming', 'Vad finns kvar när vi slutar sätta ord på saker?']
  ] as const) {
    await moment.getByLabel('Välj en upptäckt').selectOption(id);
    await expect(moment.getByRole('heading', { name: title, exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  }
  await moment.getByRole('link', { name: 'Utforska kontemplation' }).click();
  await expect(page).toHaveURL(/\/paradox\/contemplate\/?$/);
});
