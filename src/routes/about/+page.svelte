<script lang="ts">
  import { resolve } from '$app/paths';
  import { language } from '../../lib/stores/language';
  import content from '../../lib/data/site.json';
  let t = $derived(content[$language]);
</script>
<svelte:head><title>{t.about} — Whole &amp; Many</title><meta name="description" content={t.aboutIntro}/></svelte:head>
<article class="wm-wrap wm-inner"><p class="wm-eyebrow">{t.about}</p><h1>{t.aboutTitle}</h1><p class="wm-lead">{t.aboutIntro}</p><h2>{t.principlesTitle}</h2><dl class="wm-principles">{#each t.principles as principle}<div><dt>{principle[0]}</dt><dd>{principle[1]}</dd></div>{/each}</dl><p>{t.aboutEnd}</p><a class="wm-text-link" href={`${resolve('/')}#explore`}>← {t.back}</a></article>
