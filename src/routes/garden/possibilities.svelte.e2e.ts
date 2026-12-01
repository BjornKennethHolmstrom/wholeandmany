import { expect, test } from '@playwright/test';

test('discover possibilities from the garden and switch between premises', async ({ page }) => {
  await page.goto('/garden/');
  await page.getByRole('link', { name: 'Explore Possibilities' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Possibilities');
  await expect(page.getByTestId('reframe-result')).toContainText('A gathering with several rhythms');
  await page.getByRole('button', { name: 'Taking part means talking.', exact: true }).click();
  await expect(page.getByTestId('reframe-result')).toContainText('A gathering with more than one voice');
  await page.getByRole('button', { name: 'An unplanned afternoon', exact: true }).click();
  await expect(page.getByTestId('reframe-result')).toContainText('An afternoon that unfolds');
  await page.getByRole('button', { name: 'A gathering', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Taking part means talking.', exact: true })).toHaveAttribute('aria-pressed', 'true');
});

test('combine ideas, carry inspiration and preserve own text across language and activities', async ({ page }) => {
  await page.goto('/garden/possibilities/');
  await page.getByRole('button', { name: 'Grow your own possibility', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Download your exploration' })).toBeDisabled();
  await page.getByLabel('A seed', { exact: true }).fill('My own seed');
  await page.getByRole('button', { name: 'Combine ideas', exact: true }).click();
  await page.getByRole('button', { name: 'A public square', exact: true }).click();
  await page.getByRole('button', { name: 'A musical ensemble', exact: true }).click();
  await expect(page.getByTestId('combination-result')).toContainText('A square with many rhythms');
  await page.getByRole('button', { name: 'Carry this idea into your own exploration' }).click();
  await expect(page.getByTestId('carried-idea')).toContainText('A square with many rhythms');
  await expect(page.getByLabel('A seed', { exact: true })).toHaveValue('My own seed');
  await page.getByRole('button', { name: 'SV', exact: true }).click();
  await expect(page.getByTestId('carried-idea')).toContainText('Ett torg med många rytmer');
  await expect(page.getByLabel('Ett frö', { exact: true })).toHaveValue('My own seed');
  await page.getByLabel('Tema', { exact: true }).selectOption('dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.setViewportSize({ width: 360, height: 800 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Ladda ner ditt utforskande' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('mina-mojligheter.txt');
  await page.getByRole('button', { name: 'Ta bort inspirationen' }).click();
  await expect(page.getByTestId('carried-idea')).toHaveCount(0);
  await expect(page.getByLabel('Ett frö', { exact: true })).toHaveValue('My own seed');
  await page.getByRole('link', { name: 'Levande frågor', exact: true }).first().click();
  await expect(page).toHaveURL(/\/garden\/living\/?$/);
});
