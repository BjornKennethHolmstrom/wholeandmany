<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import { resolve } from '$app/paths';
	import { pages, type PageKey } from '../routes';

	/**
	 * A link to a registered page, optionally with a query string (e.g. `?case=unity`).
	 * Pages read `?case=` on mount to open a specific experiment. The URL is always built from
	 * resolve(), so it respects the GitHub Pages base path; the page's `#hash` (if any) is kept.
	 */
	let {
		page,
		query,
		children,
		...rest
	}: {
		page: PageKey;
		query?: Record<string, string>;
		children: Snippet;
	} & Omit<HTMLAnchorAttributes, 'href' | 'children'> = $props();

	let href = $derived.by(() => {
		const info = pages[page];
		const search = query ? `?${new URLSearchParams(query).toString()}` : '';
		return `${resolve(info.route)}${search}${info.hash ?? ''}`;
	});
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- href is built from resolve() above -->
<a {href} {...rest}>{@render children()}</a>
