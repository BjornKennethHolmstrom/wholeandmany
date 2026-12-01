import { defineConfig } from '@playwright/test';

export default defineConfig({
	testMatch: '**/*.e2e.{ts,js}',
	forbidOnly: !!process.env.CI,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
	use: {
		// Optional: point at an already-installed Chromium (e.g. in offline sandboxes).
		launchOptions: { executablePath: process.env.PW_CHROMIUM_EXECUTABLE || undefined }
	},
	webServer: {
		command: 'npm run build && npm run preview',
		port: 4173,
		reuseExistingServer: !process.env.CI,
		// Built at the site root, with a canonical origin so the metadata tests can check it.
		env: { BASE_PATH: '', SITE_ORIGIN: 'https://example.test' }
	}
});
