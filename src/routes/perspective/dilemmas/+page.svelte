<script lang="ts">
  import { resolve } from '$app/paths';
  import { onMount } from 'svelte';
  import { language } from '../../../lib/stores/language';
  import content from '../../../lib/data/perspective-lab.json';

  type Draft = { selected: string[]; plan: string; tradeoff: string; evidence: string };
  const empty = (): Draft => ({ selected: [], plan: '', tradeoff: '', evidence: '' });
  let drafts: Record<string, Draft> = $state({ heat: empty(), wood: empty() });
  let scenarioId = $state('heat');
  let showStages = $state(false);
  let t = $derived(content[$language]);
  let title = $derived($language === 'sv' ? 'Dilemman' : 'Dilemmas');
  onMount(() => {
    const id = new URLSearchParams(window.location.search).get('case');
    if (id && content.en.scenarios.some(s => s.id === id)) scenarioId = id;
  });
  let scenario = $derived(t.scenarios.find((s) => s.id === scenarioId) ?? t.scenarios[0]);
  let draft = $derived(drafts[scenarioId]);
  let selectedNames = $derived(t.lenses.filter((l) => draft.selected.includes(l.id)).map((l) => l.name));
  let reflection = $derived([t.title, scenario.name, `${t.selected}: ${selectedNames.join(', ') || t.none}`,
    `${t.plan}\n${draft.plan}`, `${t.tradeoff}\n${draft.tradeoff}`, `${t.evidence}\n${draft.evidence}`].join('\n\n'));

  function update(patch: Partial<Draft>) {
    drafts = { ...drafts, [scenarioId]: { ...drafts[scenarioId], ...patch } };
  }
  function toggle(id: string) {
    const selected = drafts[scenarioId].selected;
    update({ selected: selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id] });
  }
</script>

<svelte:head><title>{title} | {t.title} | Whole &amp; Many</title></svelte:head>
<div class="wm-wrap wm-experiment wm-perspective">
  <div class="wm-experiment-body space-y-8">
    <header class="wm-panel wm-experiment-hero">
      <nav aria-label={$language === 'sv' ? 'Relaterade sidor' : 'Related pages'} class="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium wm-accent">
        <a href={resolve('/perspective')} class="underline ">{$language === 'sv' ? 'Perspektivlabbet' : 'Perspective Lab'}</a>
        <a href={resolve('/perspective/observer')} class="underline ">{$language === 'sv' ? 'Observatör och observerat' : 'Observer & Observed'}</a>
        <a href={resolve('/distinction')} class="underline ">{$language === 'sv' ? 'Distinktionslabbet' : 'Distinction Lab'}</a>
        <a href={resolve('/paradox')} class="underline ">{$language === 'sv' ? 'Paradoxverkstaden' : 'Paradox Playground'}</a>
      </nav>
      <h1 class="text-4xl font-bold mt-4">{title}</h1>
      <p class="text-xl wm-muted mt-3">{t.subtitle}</p>
      <p class="text-sm wm-muted mt-5 max-w-3xl">{t.notice}</p>
    </header>
    <section class="wm-panel space-y-4" aria-labelledby="choose-heading">
      <h2 id="choose-heading" class="text-2xl font-semibold">{t.choose}</h2>
      <div class="flex flex-wrap gap-2">
        {#each t.scenarios as item}
          <button type="button" aria-pressed={scenarioId === item.id} onclick={() => scenarioId = item.id}
            class="wm-choice">
            {item.name}
          </button>
        {/each}
      </div>
      <p class="wm-muted leading-relaxed">{scenario.description}</p>
    </section>
    <section aria-labelledby="voices-heading" class="space-y-4">
      <div class="flex flex-wrap justify-between items-center gap-3">
        <div><h2 id="voices-heading" class="text-2xl font-semibold">{t.voices}</h2><p class="wm-muted mt-1">{t.prompt}</p></div>
        <label class="flex items-center gap-2 text-sm"><input type="checkbox" bind:checked={showStages} class="rounded wm-accent" />{t.traditional}</label>
      </div>
      <div class="grid gap-4 md:grid-cols-2">
        {#each t.lenses as lens, i (lens.id)}
          <article class="wm-panel wm-lens flex flex-col gap-3" style:border-top={`5px solid ${lens.color}`}>
            <h3 class="font-semibold text-lg">{lens.name}{#if showStages}<span class="text-sm wm-muted font-normal"> · {lens.stage}</span>{/if}</h3>
            <div><p class="text-xs font-semibold uppercase tracking-wide wm-muted">{t.protect}</p><p class="mt-1">{scenario.voices[i][0]}</p></div>
            <div class="grow"><p class="text-xs font-semibold uppercase tracking-wide wm-muted">{t.blind}</p><p class="mt-1 wm-muted">{scenario.voices[i][1]}</p></div>
            <label class="flex gap-2 items-start text-sm pt-3 border-t wm-border"><input type="checkbox" class="mt-0.5 rounded wm-accent" checked={draft.selected.includes(lens.id)} onchange={() => toggle(lens.id)} />{t.select}</label>
          </article>
        {/each}
      </div>
    </section>
    <section class="wm-panel space-y-5" aria-labelledby="compose-heading">
      <h2 id="compose-heading" class="text-2xl font-semibold">{t.compose}</h2>
      <div aria-live="polite"><p class="font-medium">{t.selected}</p><p class="wm-muted mt-1">{selectedNames.join(' · ') || t.none}</p></div>
      <p class="text-sm wm-muted">{t.composeHint}</p>
      <label class="block font-medium">{t.plan}<textarea class="wm-field mt-2 font-normal" rows={4} value={draft.plan} oninput={(e) => update({ plan: e.currentTarget.value })}></textarea></label>
      <label class="block font-medium">{t.tradeoff}<textarea class="wm-field mt-2 font-normal" rows={4} value={draft.tradeoff} oninput={(e) => update({ tradeoff: e.currentTarget.value })}></textarea></label>
      <label class="block font-medium">{t.evidence}<textarea class="wm-field mt-2 font-normal" rows={3} value={draft.evidence} oninput={(e) => update({ evidence: e.currentTarget.value })}></textarea></label>
      <details><summary class="cursor-pointer font-medium wm-accent">{t.copy}</summary><textarea aria-label={t.copy} readonly rows={10} class="wm-field mt-3 text-sm" value={reflection}></textarea></details>
      <p class="text-sm wm-muted">{t.privacy}</p>
      <button type="button" class="wm-choice" onclick={() => drafts = { ...drafts, [scenarioId]: empty() }}>{t.reset}</button>
    </section>
  </div>
</div>
