<script lang="ts">
  import { resolve } from '$app/paths';
  import { language } from '../../lib/stores/language';
  import content from '../../lib/data/site.json';
  let t = $derived(content[$language]);
  let lab = $derived(t.labs[2]);
</script>
<svelte:head><title>{lab.title} — Whole &amp; Many</title><meta name="description" content={lab.desc}/></svelte:head>
<section class="wm-wrap wm-inner wm-distinction"><a class="wm-text-link" href={`${resolve('/')}#explore`}>← {t.back}</a><h1>{lab.title}</h1><p class="wm-question">{lab.question}</p><p class="wm-lead">{lab.desc}</p><ul class="wm-wings">{#each lab.wings as wing}<li>{wing}</li>{/each}</ul><div class="wm-migration"><h2>{t.status}</h2><p>{t.statusBody}</p><a class="wm-button" href={lab.source}>{t.original} <span aria-hidden="true">↗</span></a></div></section>
