<script lang="ts">
  import { resolve } from '$app/paths';
  import Logo from '../lib/components/Logo.svelte';
  import ExplorationCard from '../lib/components/ExplorationCard.svelte';
  import DiscoveryMoment from '../lib/components/DiscoveryMoment.svelte';
  import { language } from '../lib/stores/language';
  import content from '../lib/data/site.json';

  let t = $derived(content[$language]);
</script>

<svelte:head>
  <title>Whole &amp; Many — {t.headline}</title>
  <meta name="description" content={t.intro} />
</svelte:head>

<section class="wm-hero wm-wrap">
  <div class="wm-hero-copy">
    <p class="wm-eyebrow">{t.tag}</p>
    <h1>{t.headline}</h1>
    <p class="wm-lead">{t.intro}</p>
    <div class="wm-actions">
      <a class="wm-button" href="#discovery">
        {$language === 'sv' ? 'Gör en liten upptäckt' : 'Try a moment of discovery'}
        <span aria-hidden="true">↓</span>
      </a>
      <a class="wm-text-link" href="#explore">{t.start}</a>
      <a class="wm-text-link" href={resolve('/about')}>{t.aboutLink}</a>
    </div>
  </div>
  <div class="wm-hero-art"><Logo /></div>
</section>

<DiscoveryMoment />

<section id="explore" class="wm-explore wm-wrap" aria-labelledby="explore-title">
  <h2 id="explore-title">{t.four}</h2>
  <p class="wm-section-intro">{t.fourDesc}</p>
  <div class="wm-grid wm-home-grid">
    {#each t.labs as lab (lab.id)}
      <ExplorationCard {lab} visit={t.visit} />
    {/each}
  </div>
</section>

<section class="wm-closing wm-wrap">
  <div class="wm-closing-inner">
    <span class="wm-small-mark"><Logo /></span>
    <h2>{t.curiosity}</h2>
    <p>{t.curiosityBody}</p>
    <p class="wm-motto">{t.motto}</p>
  </div>
</section>

<style>
  .wm-home-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 720px) { .wm-home-grid { grid-template-columns: 1fr; } }
</style>
