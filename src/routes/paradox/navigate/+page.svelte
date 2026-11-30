<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import { language } from '../../../lib/stores/language';
  import data from '../../../lib/data/paradox-playground.json';
  type Draft = { context: number; first: number; second: number; response: string; residual: string; evidence: string };
  const initial = (): Draft => ({ context: 0, first: 0, second: 1, response: '', residual: '', evidence: '' });
  let drafts: Record<string, Draft> = $state(Object.fromEntries(data.en.cases.map(c => [c.id, initial()])));
  let caseId = $state(data.en.cases[0].id);
  onMount(() => { const requested = new URLSearchParams(window.location.search).get('case'); if (requested && Object.prototype.hasOwnProperty.call(drafts, requested)) caseId = requested; });
  let t = $derived(data[$language]);
  let current = $derived(t.cases.find(c => c.id === caseId) ?? t.cases[0]);
  let draft = $derived(drafts[caseId]);
  let context = $derived(current.contexts[draft.context]);
  let compared = $derived([current.approaches[draft.first], current.approaches[draft.second]]);
  let reflection = $derived([t.title, current.title, current.situation, `${t.context}: ${context.title}\n${context.description}`,
    ...compared.map((a, i) => `${i === 0 ? t.approachA : t.approachB}: ${a.name}\n${t.gain}: ${a.outcomes[draft.context].gain}\n${t.cost}: ${a.outcomes[draft.context].cost}\n${t.test}: ${a.outcomes[draft.context].test}`),
    `${t.response}\n${draft.response}`, `${t.residual}\n${draft.residual}`, `${t.evidence}\n${draft.evidence}`].join('\n\n'));
  function update(patch: Partial<Draft>) {
    drafts = { ...drafts, [caseId]: { ...drafts[caseId], ...patch } };
  }
</script>

<svelte:head><title>{t.title} | Whole &amp; Many</title></svelte:head>
<div class="wm-wrap wm-experiment wm-paradox">
  <div class="wm-experiment-body space-y-8">
    <header class="wm-panel wm-experiment-hero">
      <nav aria-label="Whole &amp; Many" class="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium wm-accent">
        <a href={resolve('/paradox')} class="underline">{t.title}</a>
        
        <a href={resolve('/perspective')} class="underline">{t.lab}</a>
      <a class="underline" href={`${resolve('/paradox/interrelate')}?case=${encodeURIComponent(caseId)}`}>{$language === 'sv' ? 'Samspel' : 'Interrelate'}</a><a class="underline" href={resolve('/paradox/contemplate')}>{$language === 'sv' ? 'Kontemplera' : 'Contemplate'}</a><a class="underline" href={resolve('/distinction')}>{$language === 'sv' ? 'Distinktionslabbet' : 'Distinction Lab'}</a>
      </nav>
      <div class="flex flex-col-reverse sm:flex-row sm:items-center gap-6 mt-6">
        <div class="flex-1">
          <h1 class="text-4xl sm:text-5xl font-bold tracking-tight wm-accent">{$language === 'sv' ? 'Navigera' : 'Navigate'}</h1>
          <p class="text-xl wm-accent mt-3">{t.subtitle}</p>
          <p class="max-w-2xl leading-relaxed mt-5 wm-muted">{t.intro}</p>
        </div>
        <svg class="w-32 sm:w-44 shrink-0 self-center" viewBox="0 0 180 160" aria-hidden="true">
          <defs><linearGradient id="weave-gradient" x1="0" x2="1"><stop offset="0%" stop-color="var(--wm-perspective)"/><stop offset="100%" stop-color="var(--wm-relationship)"/></linearGradient></defs>
          <circle cx="63" cy="80" r="48" fill="var(--wm-perspective-tint)" fill-opacity=".65" stroke="var(--wm-perspective)" stroke-width="1.5"/>
          <circle cx="117" cy="80" r="48" fill="var(--wm-relationship-tint)" fill-opacity=".58" stroke="var(--wm-relationship)" stroke-width="1.5"/>
          <path d="M15 80 C15 18 62 24 90 80 S165 142 165 80 C165 18 118 24 90 80 S15 142 15 80" fill="none" stroke="url(#weave-gradient)" stroke-width="3" stroke-linecap="round"/>
          <circle cx="90" cy="80" r="5" fill="var(--wm-ink)"/>
        </svg>
      </div>
      <p class="mt-6 text-sm wm-muted border-t wm-border pt-4">{t.notice}</p>
    </header>
    <section class="wm-panel" aria-labelledby="choose-title">
      <h2 id="choose-title">{t.choose}</h2>
      <div class="grid gap-2 sm:grid-cols-2 mt-4">
        {#each t.cases as item (item.id)}
          <button type="button" class="wm-choice text-left" aria-pressed={caseId === item.id} onclick={() => caseId = item.id}>{item.title}</button>
        {/each}
      </div>
      <div class="mt-6 rounded-xl paradox-raised p-4 sm:p-5">
        <p class="eyebrow">{t.situation}</p>
        <h3 class="text-xl font-semibold paradox-ink mt-1">{current.title}</h3>
        <p class="mt-2 wm-muted leading-relaxed">{current.situation}</p>
        <a class="inline-block mt-3 underline font-medium wm-accent" href={`${resolve('/paradox/interrelate')}?case=${encodeURIComponent(current.id)}`}>{$language === 'sv' ? 'Utforska samspelet mellan polerna' : 'Explore the relationship between the poles'} →</a>
      </div>
    </section>
    <section aria-labelledby="poles-title">
      <h2 id="poles-title" class="text-2xl font-semibold paradox-ink">{t.two}</h2>
      <div class="grid gap-4 md:grid-cols-2 mt-4">
        {#each current.poles as pole, i}
          <article class="pole rounded-2xl border p-5 sm:p-6" class:second={i === 1}>
            <h3 class="text-2xl font-bold">{pole[0]}</h3>
            <p class="eyebrow mt-4">{t.protect}</p><p class="mt-1 paradox-ink">{pole[1]}</p>
            <p class="eyebrow mt-4">{t.shadow}</p><p class="mt-1 paradox-ink">{pole[2]}</p>
          </article>
        {/each}
      </div>
    </section>
    <section class="wm-panel" aria-labelledby="context-title">
      <h2 id="context-title">{t.turn}</h2>
      <p class="mt-2 wm-muted">{t.turnHint}</p>
      <div class="grid gap-2 sm:grid-cols-2 mt-4">
        {#each current.contexts as item, i (item.id)}
          <button type="button" class="wm-choice text-left" aria-pressed={draft.context === i} onclick={() => update({ context: i })}>{item.title}</button>
        {/each}
      </div>
      <div class="mt-4 paradox-tint-gold border wm-border wm-accent rounded-xl p-4" aria-live="polite">
        <p class="font-semibold">{context.title}</p><p class="mt-1">{context.description}</p>
      </div>
    </section>
    <section class="wm-panel" aria-labelledby="compare-title">
      <h2 id="compare-title">{t.compare}</h2>
      <p class="mt-2 wm-muted">{t.compareHint}</p>
      <div class="grid gap-4 md:grid-cols-2 mt-5">
        {#each compared as approach, i}
          <article class="rounded-2xl border wm-border paradox-surface p-4 sm:p-5 space-y-4">
            <label class="block font-semibold paradox-ink">
              {i === 0 ? t.approachA : t.approachB}
              <select class="wm-field mt-2" value={i === 0 ? draft.first : draft.second} onchange={(e) => update(i === 0 ? { first: Number(e.currentTarget.value) } : { second: Number(e.currentTarget.value) })}>
                {#each current.approaches as item, j (item.id)}<option value={j}>{item.name}</option>{/each}
              </select>
            </label>
            <h3 class="font-semibold text-lg paradox-ink">{approach.name}</h3>
            <p class="inline-block rounded-full paradox-tint-blue border wm-border wm-accent px-3 py-1 text-xs font-medium">{approach.move}</p>
            <div aria-live="polite" class="space-y-3">
              <div class="paradox-tint-green rounded-xl p-3 border wm-border"><p class="font-semibold wm-accent text-sm">{t.gain}</p><p class="mt-1 paradox-ink">{approach.outcomes[draft.context].gain}</p></div>
              <div class="paradox-tint-gold rounded-xl p-3 border wm-border"><p class="font-semibold wm-accent text-sm">{t.cost}</p><p class="mt-1 paradox-ink">{approach.outcomes[draft.context].cost}</p></div>
              <div class="paradox-raised rounded-xl p-3"><p class="font-semibold paradox-ink text-sm">{t.test}</p><p class="mt-1 paradox-ink">{approach.outcomes[draft.context].test}</p></div>
            </div>
          </article>
        {/each}
      </div>
      {#if draft.first === draft.second}<p class="mt-3 text-sm wm-muted" role="status">{t.same}</p>{/if}
    </section>
    <section class="wm-panel" aria-labelledby="moves-title">
      <h2 id="moves-title">{t.moves}</h2><p class="mt-2 wm-muted">{t.movesHint}</p>
      <div class="grid gap-3 sm:grid-cols-2 mt-4">
        {#each t.movesList as move}
          <article class="paradox-surface border wm-border rounded-xl p-4"><h3 class="font-semibold wm-accent">{move[0]}</h3><p class="wm-muted mt-1">{move[1]}</p></article>
        {/each}
      </div>
    </section>
    <section class="wm-panel space-y-4" aria-labelledby="notes-title">
      <h2 id="notes-title">{t.reflection}</h2><p class="wm-muted">{t.notesHint}</p>
      <label class="block font-medium">{t.response}<textarea class="wm-field mt-2" rows="4" value={draft.response} oninput={(e) => update({ response: e.currentTarget.value })}></textarea></label>
      <label class="block font-medium">{t.residual}<textarea class="wm-field mt-2" rows="3" value={draft.residual} oninput={(e) => update({ residual: e.currentTarget.value })}></textarea></label>
      <label class="block font-medium">{t.evidence}<textarea class="wm-field mt-2" rows="3" value={draft.evidence} oninput={(e) => update({ evidence: e.currentTarget.value })}></textarea></label>
      <details><summary class="cursor-pointer wm-accent font-semibold">{t.export}</summary><textarea readonly aria-label={t.export} class="wm-field mt-3 text-sm" rows="12" value={reflection}></textarea></details>
      <p class="text-sm wm-muted">{$language === 'sv' ? 'Anteckningar bevaras när du byter paradox eller språk på den här sidan. Om du lämnar eller laddar om sidan försvinner de. Kopiera det du vill spara.' : 'Notes remain while switching paradoxes or languages on this page. Leaving or reloading clears them. Copy anything you wish to keep.'}</p>
      <button type="button" class="wm-choice" onclick={() => update({ response: '', residual: '', evidence: '' })}>{t.reset}</button>
    </section>
    <p class="text-center wm-accent italic px-4 pb-4">{t.footer}</p>
  </div>
</div>
