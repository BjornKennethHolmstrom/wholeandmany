<script lang="ts">
	import { resolve } from '$app/paths';
	import { language } from '../stores/language';
	import content from '../data/site.json';
	import Seo from './Seo.svelte';

	let t = $derived(content[$language]);
</script>

<Seo title="404 — Whole & Many" description={t.notFoundTitle} noindex />
<article class="wm-wrap wm-inner">
	<p class="wm-eyebrow">404</p>
	<h1>{t.notFoundTitle}</h1>
	<p class="wm-lead">{t.notFoundBody}</p>
	<div class="wm-actions">
		<a class="wm-button" href={resolve('/')}>{t.notFoundHome}</a>
	</div>
</article>
