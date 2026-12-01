<script lang="ts">
	import { language } from '../stores/language';
	import { pages, relatedLabel, type PageKey } from '../routes';
	import DeepLink from './DeepLink.svelte';

	type LinkSpec = PageKey | { page: PageKey; query?: Record<string, string> };

	let { links, label }: { links: LinkSpec[]; label?: string } = $props();

	let items = $derived(
		links.map((link) => (typeof link === 'string' ? { page: link, query: undefined } : link))
	);
</script>

<nav
	class="wm-accent flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium"
	aria-label={label ?? relatedLabel[$language]}
>
	{#each items as item (item.page)}
		<DeepLink page={item.page} query={item.query} class="underline">
			{pages[item.page].label[$language]}
		</DeepLink>
	{/each}
</nav>
