<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { language } from '../stores/language';
	import { OG_IMAGE, SITE_NAME, absoluteUrl, siteOrigin } from '../seo';

	let {
		title,
		description,
		noindex = false
	}: { title: string; description?: string; noindex?: boolean } = $props();

	// Pages that must not be indexed (the 404 page) get no canonical / og:url.
	let canonical = $derived(noindex ? undefined : absoluteUrl(siteOrigin, page.url.pathname));
	let image = $derived(absoluteUrl(siteOrigin, `${resolve('/')}${OG_IMAGE.path}`));
	let locale = $derived($language === 'sv' ? 'sv_SE' : 'en_US');
</script>

<svelte:head>
	<title>{title}</title>
	{#if description}<meta name="description" content={description} />{/if}
	{#if noindex}<meta name="robots" content="noindex" />{/if}
	{#if canonical}<link rel="canonical" href={canonical} />{/if}
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content={locale} />
	<meta property="og:title" content={title} />
	{#if description}<meta property="og:description" content={description} />{/if}
	{#if canonical}<meta property="og:url" content={canonical} />{/if}
	{#if image}
		<meta property="og:image" content={image} />
		<meta property="og:image:width" content={String(OG_IMAGE.width)} />
		<meta property="og:image:height" content={String(OG_IMAGE.height)} />
		<meta property="og:image:alt" content={SITE_NAME} />
		<meta name="twitter:image" content={image} />
	{/if}
	<meta name="twitter:card" content={image ? 'summary_large_image' : 'summary'} />
	<meta name="twitter:title" content={title} />
	{#if description}<meta name="twitter:description" content={description} />{/if}
</svelte:head>
