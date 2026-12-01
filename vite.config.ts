import { defineConfig } from 'vitest/config';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({
	define: {
		// Absolute origin used for canonical / Open Graph URLs. Empty means "not configured":
		// those absolute URLs are then omitted rather than guessed. See src/lib/seo.ts.
		__SITE_ORIGIN__: JSON.stringify(process.env.SITE_ORIGIN ?? '')
	},
	server: {
		port: 5180,
		strictPort: true
	},
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			paths: {
				base: (process.env.BASE_PATH || '') as '' | `/${string}`,
				// Absolute asset URLs, so that 404.html still works when GitHub Pages serves it
				// for an unknown URL at any depth.
				relative: false
			},
			adapter: adapter()
		})
	],
	test: {
		expect: { requireAssertions: true },
		environment: 'node',
		include: ['src/**/*.{test,spec}.{js,ts}']
	}
});
