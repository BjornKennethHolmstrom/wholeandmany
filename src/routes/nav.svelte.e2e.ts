import { expect, test } from './e2e-utils';

test('related-pages navigation is shared, labelled and bilingual', async ({ page }) => {
	await page.goto('/distinction/canvas/');
	const nav = page.getByRole('navigation', { name: 'Related pages' });
	await expect(nav.getByRole('link')).toHaveText([
		'Distinction Lab',
		'Experiments',
		'Parts & Wholes',
		'Paradox Playground',
		'Perspective Lab',
		'Maps & Reality'
	]);
	await page.getByRole('button', { name: 'SV', exact: true }).click();
	await expect(
		page.getByRole('navigation', { name: 'Relaterade sidor' }).getByRole('link').first()
	).toHaveText('Distinktionslabbet');
});

test('Navigate and Interrelate links carry the selected case', async ({ page }) => {
	await page.goto('/paradox/navigate/?case=unity');
	const nav = page.getByRole('navigation', { name: 'Related pages' });
	await expect(nav.getByRole('link', { name: 'Interrelate', exact: true })).toHaveAttribute(
		'href',
		/\/paradox\/interrelate\/?\?case=unity$/
	);
	await nav.getByRole('link', { name: 'Interrelate', exact: true }).click();
	await expect(
		page
			.getByRole('navigation', { name: 'Related pages' })
			.getByRole('link', { name: 'Navigate', exact: true })
	).toHaveAttribute('href', /\/paradox\/navigate\/?\?case=unity$/);
});

test('lab cards on the landing page link to their lab pages', async ({ page }) => {
	await page.goto('/');
	for (const [name, path] of [
		['Explore Perspective Lab', '/perspective'],
		['Explore Paradox Playground', '/paradox'],
		['Explore Distinction Lab', '/distinction'],
		['Explore Inquiry Garden', '/garden']
	]) {
		await expect(page.getByRole('link', { name, exact: true })).toHaveAttribute('href', path);
	}
});

test('the Perspective Lab landing page links back to all environments', async ({ page }) => {
	await page.goto('/perspective/');
	await expect(page.getByRole('link', { name: '← All environments' })).toHaveAttribute(
		'href',
		'/#explore'
	);
});
