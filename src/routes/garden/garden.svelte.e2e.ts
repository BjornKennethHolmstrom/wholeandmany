import { expect, test } from '../e2e-utils';

test('garden is linked from the home page and has five questions', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'Four ways to inquire' })).toBeVisible();
	await page.getByRole('link', { name: 'Explore Inquiry Garden', exact: true }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Inquiry Garden');
	await page.getByRole('link', { name: 'Explore Living Questions' }).click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Living Questions');
	const questions = page.getByRole('group', { name: 'Choose a question' });
	await expect(questions.getByRole('button')).toHaveCount(5);
	for (const name of [
		'What am I?',
		'What does it mean to know?',
		'What is freedom?',
		'What is understanding?',
		'What makes something meaningful?'
	]) {
		await questions.getByRole('button', { name, exact: true }).click();
		await expect(page.getByRole('heading', { name, exact: true })).toBeVisible();
		const doors = page.getByRole('group', { name: 'Ways into the question' });
		for (const door of ['Consider', 'Experience', 'Imagine', 'Question', 'Integrate']) {
			await doors.getByRole('button', { name: door, exact: true }).click();
			await expect(doors.getByRole('button', { name: door, exact: true })).toHaveAttribute(
				'aria-pressed',
				'true'
			);
			await expect(page.getByTestId('garden-prompt').getByRole('heading')).not.toBeEmpty();
		}
	}
});

test('doorway and notes survive switching question, language and theme', async ({ page }) => {
	await page.goto('/garden/living/');
	await page.getByRole('button', { name: 'Imagine', exact: true }).click();
	await page.getByLabel('Something to carry with you').fill('My own question');
	await page.getByRole('button', { name: 'What is freedom?', exact: true }).click();
	await expect(page.getByLabel('Something to carry with you')).toHaveValue('');
	await page.getByRole('button', { name: 'What am I?', exact: true }).click();
	await expect(page.getByRole('button', { name: 'Imagine', exact: true })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await page.getByRole('button', { name: 'SV', exact: true }).click();
	await expect(page.getByRole('button', { name: 'Föreställ dig', exact: true })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await expect(page.getByLabel('Något att ta med dig')).toHaveValue('My own question');
	await page.getByLabel('Tema', { exact: true }).selectOption('dark');
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await page.setViewportSize({ width: 360, height: 800 });
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
		true
	);
	await page.getByRole('link', { name: 'Observatör och observerat' }).click();
	await expect(page).toHaveURL(/\/perspective\/observer\/?$/);
});
