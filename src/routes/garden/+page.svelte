<script lang="ts">
  import DeepLink from '../../lib/components/DeepLink.svelte';
  import Seo from '../../lib/components/Seo.svelte';
  import { resolve } from '$app/paths';
  import { language } from '../../lib/stores/language';
  import { gardenText, questionIds } from '../../lib/data/garden';
  import { possibilitiesText, activityIds } from '../../lib/data/possibilities';
  let t = $derived(gardenText[$language]);
  let possibilities = $derived(possibilitiesText[$language]);
</script>

<Seo title={`${t.name} — Whole & Many`} description={t.intro} />

<div class="wm-wrap garden-page">
  <nav class="garden-nav" aria-label={$language === 'sv' ? 'Relaterade sidor' : 'Related pages'}>
    <DeepLink page="explore">{t.all}</DeepLink>
  </nav>
  <header class="garden-hero">
    <svg viewBox="0 0 200 160" class="garden-flower" aria-hidden="true">
      <circle cx="100" cy="80" r="72" fill="none" stroke="currentColor" stroke-opacity=".35"/>
      {#each [0,72,144,216,288] as angle (angle)}
        <ellipse cx="100" cy="80" rx="25" ry="65" transform={`rotate(${angle} 100 80)`} fill="currentColor" fill-opacity=".035" stroke="currentColor" stroke-width="1.3"/>
      {/each}
      <circle cx="100" cy="80" r="5" fill="currentColor"/>
    </svg>
    <h1>{t.name}</h1>
    <p class="garden-tagline">{t.tagline}</p>
    <p class="garden-intro">{t.intro}</p>
  </header>
  <section class="garden-panel" aria-labelledby="living-title">
    <h2 id="living-title">{t.living}</h2>
    <p>{t.livingIntro}</p>
    <ul class="garden-question-list">
      {#each questionIds as id (id)}
        <li>{t.questions[id].title}</li>
      {/each}
    </ul>
    <a class="wm-button" href={resolve('/garden/living')}>{t.enter} <span aria-hidden="true">→</span></a>
  </section>
  <section class="garden-panel" aria-labelledby="possibilities-title">
    <h2 id="possibilities-title">{possibilities.name}</h2>
    <p>{possibilities.gardenIntro}</p>
    <ul class="garden-question-list">
      {#each activityIds as id (id)}
        <li>{possibilities.activities[id].title}</li>
      {/each}
    </ul>
    <a class="wm-button" href={resolve('/garden/possibilities')}>{possibilities.enter} <span aria-hidden="true">→</span></a>
  </section>
  <p class="garden-rhythm">{t.rhythm}</p>
</div>
