<script lang="ts">
  import { resolve } from '$app/paths';
  import { language } from '../../lib/stores/language';
  import data from '../../lib/data/paradox-explorations.json';
  let t = $derived(data[$language]);
  function wingPath(id: string) {
    return id === 'navigate' ? resolve('/paradox/navigate') : id === 'interrelate' ? resolve('/paradox/interrelate') : resolve('/paradox/contemplate');
  }
</script>
<svelte:head><title>{t.title} | Whole &amp; Many</title></svelte:head>
<div class="wm-wrap wm-experiment wm-paradox">
  <div class="wm-experiment-body space-y-6">
    <header class="wm-panel wm-experiment-hero">
      <nav class="flex flex-wrap gap-4 text-sm wm-accent font-medium" aria-label={$language === 'sv' ? 'Relaterade sidor' : 'Related pages'}>
        <a href={resolve('/')} class="underline">Whole &amp; Many</a><a href={resolve('/perspective')} class="underline">{t.lab}</a>
        <a href={resolve('/distinction')} class="underline">{$language==='sv'?'Distinktionslabbet':'Distinction Lab'}</a>
      </nav>
      <div class="text-center mt-8">
        <svg class="w-56 max-w-full mx-auto h-28" viewBox="0 0 280 110" aria-hidden="true">
          <path d="M140 55 C75 -30 5 45 63 86 C100 111 140 55 140 55 C205 -30 275 45 217 86 C180 111 140 55 140 55Z" stroke="var(--wm-perspective)" stroke-width="2.5" fill="none"/>
          <path d="M140 55 C75 140 5 65 63 24 C100 -1 140 55 140 55 C205 140 275 65 217 24 C180 -1 140 55 140 55Z" stroke="var(--wm-relationship)" stroke-width="2.5" fill="none"/><circle cx="140" cy="55" r="6" fill="var(--wm-contemplation)"/>
        </svg>
        <h1 class="text-4xl sm:text-5xl font-bold tracking-tight wm-accent mt-3">{t.title}</h1>
        <p class="text-xl wm-accent mt-3">{t.subtitle}</p><p class="max-w-2xl mx-auto mt-4 wm-muted leading-relaxed">{t.intro}</p>
      </div>
    </header>
    {#each [{id:'navigate',title:t.navigate,description:t.navDesc,symbol:'↔',items:t.relations},{id:'interrelate',title:t.interrelate,description:t.relDesc,symbol:'⟳',items:t.relations},{id:'contemplate',title:t.contemplate,description:t.conDesc,symbol:'∞',items:t.contemplations}] as wing}
      <section class="wing paradox-surface border wm-border rounded-2xl p-5 sm:p-7">
        <div class="flex items-start gap-4">
          <span aria-hidden="true" class="paradox-symbol">{wing.symbol}</span>
          <div class="flex-1 min-w-0"><h2 class="text-2xl font-semibold wm-accent"><a class="underline underline-offset-4" href={wingPath(wing.id)}>{wing.title} →</a></h2><p class="wm-muted mt-1">{wing.description}</p></div>
        </div>
        <div class="grid sm:grid-cols-2 gap-2 mt-5">
          {#each wing.items as item (item.id)}<a class="wm-case-link" href={`${wingPath(wing.id)}?case=${encodeURIComponent(item.id)}`}>{item.title}</a>{/each}
        </div>
      </section>
    {/each}
    <section class="rounded-2xl paradox-tint-gold border wm-border p-5"><h2 class="font-semibold wm-accent">{$language==='sv'?'Undersök själva distinktionen':'Investigate the distinction itself'}</h2><p class="mt-2 paradox-ink">{$language==='sv'?'Utforska gränser, kategorier och begrepp i Distinktionslabbet.':'Explore boundaries, categories and concepts in the Distinction Lab.'}</p><a class="inline-block mt-3 underline wm-accent" href={resolve('/distinction')}>{$language==='sv'?'Till Distinktionslabbet':'Explore the Distinction Lab'} →</a></section>
    <p class="wm-muted text-sm text-center max-w-3xl mx-auto leading-relaxed">{t.notice}</p>
  </div>
</div>
