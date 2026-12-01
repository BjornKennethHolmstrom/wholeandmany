import { expect, test as base } from '@playwright/test';

/**
 * The pages are prerendered, so controls are visible (and clickable) before Svelte has
 * attached its handlers; an early click or `selectOption` is then silently lost. The root
 * layout sets `data-theme` on <html> as soon as it has mounted, so `page.goto` waits for that.
 */
export const test = base.extend({
	page: async ({ page }, use) => {
		const goto = page.goto.bind(page);
		page.goto = async (url, options) => {
			const response = await goto(url, options);
			await expect(page.locator('html')).toHaveAttribute('data-theme', /^(light|dark)$/);
			return response;
		};
		await use(page);
	}
});

export { expect };
