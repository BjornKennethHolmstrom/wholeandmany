<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import { language } from '../../../lib/stores/language';
  import data from '../../../lib/data/paradox-explorations.json';
  type Mode = 'enable' | 'undermine' | 'emerge';
  let caseId = $state(data.en.relations[0].id);
  let modes: Record<string,Mode> = $state(Object.fromEntries(data.en.relations.map(c=>[c.id,'enable' as Mode])));
  let notes: Record<string,string> = $state({});
  onMount(()=>{ const id=new URLSearchParams(window.location.search).get('case'); if(id && data.en.relations.some(c=>c.id===id)) caseId=id; });
  let t = $derived(data[$language]);
  let current = $derived(t.relations.find(c=>c.id===caseId) ?? t.relations[0]);
  let mode = $derived(modes[caseId]);
  let modesList = $derived([{id:'enable' as Mode,label:t.enable},{id:'undermine' as Mode,label:t.undermine},{id:'emerge' as Mode,label:t.emerge}]);
  let exportText = $derived([current.title,t.enable,current.ab,current.ba,t.undermine,current.lossA,current.lossB,t.emerge,current.emergence,t.limit,current.limitText,t.question,current.prompt,t.reflection,notes[caseId] ?? ''].join('\n\n'));
  const contemplationLinks: Record<string,string>={belonging:'self',acceptance:'being',unity:'self',knowing:'finite',effort:'attachment',order:'silence'};
  function updateNote(value:string){notes={...notes,[caseId]:value};}
</script>
<svelte:head><title>{t.interrelate} | {t.title} | Whole &amp; Many</title></svelte:head>
<div class="wm-wrap wm-experiment wm-paradox">
 <div class="wm-experiment-body space-y-6">
  <header class="wm-panel wm-experiment-hero">
   <nav class="flex flex-wrap gap-4 text-sm font-medium wm-accent" aria-label={t.bridge}><a class="underline" href={resolve('/paradox')}>{t.title}</a><a class="underline" href={`${resolve('/paradox/navigate')}?case=${encodeURIComponent(caseId)}`}>{t.navigate}</a><a class="underline" href={resolve('/paradox/contemplate')}>{t.contemplate}</a><a class="underline" href={resolve('/perspective')}>{t.lab}</a><a class="underline" href={resolve('/distinction')}>{$language === 'sv' ? 'Distinktionslabbet' : 'Distinction Lab'}</a>
      </nav>
   <h1 class="text-4xl font-bold tracking-tight wm-accent mt-6">{t.interrelate}</h1><p class="mt-3 text-lg wm-accent">{t.relDesc}</p><p class="text-sm mt-4 wm-muted">{t.notice}</p>
  </header>
  <section class="wm-panel">
   <h2 class="text-xl font-semibold">{t.choose}</h2>
   <div class="grid sm:grid-cols-2 gap-2 mt-4">{#each t.relations as item (item.id)}<button type="button" class="wm-choice" aria-pressed={item.id===caseId} onclick={()=>caseId=item.id}>{item.title}</button>{/each}</div>
  </section>
  <section class="wm-panel" aria-label={current.title}>
   <h2 class="text-2xl font-semibold wm-accent">{current.title}</h2>
   <div class="flex flex-wrap gap-2 mt-4" role="group" aria-label={t.mode}>{#each modesList as item}<button type="button" class="wm-choice" aria-pressed={mode===item.id} onclick={()=>modes={...modes,[caseId]:item.id}}>{item.label}</button>{/each}</div>
   <svg class="mx-auto w-full max-w-lg mt-4" viewBox="0 0 360 190" aria-hidden="true">
     <circle cx="91" cy="89" r="61" fill="var(--wm-perspective-tint)" stroke="var(--wm-perspective)" stroke-width="1.7"/><circle cx="269" cy="89" r="61" fill="var(--wm-relationship-tint)" stroke="var(--wm-relationship)" stroke-width="1.7"/>
     {#if mode==='enable'}<path d="M127 39 Q180 -1 233 39 M221 36 L233 39 L229 27" stroke="var(--wm-perspective)" stroke-width="2.5" fill="none"/><path d="M233 139 Q180 179 127 139 M139 142 L127 139 L131 151" stroke="var(--wm-relationship)" stroke-width="2.5" fill="none"/>
     {:else if mode==='undermine'}<path d="M154 75 L166 86 L176 72 L186 106 L195 91 L206 102" stroke="var(--wm-distinction)" stroke-width="2.5" fill="none"/><path d="M154 116 H206" stroke="var(--wm-distinction)" stroke-dasharray="3 4" stroke-width="1.5"/>
     {:else}<path d="M91 150 Q91 176 164 174 M269 150 Q269 176 196 174" fill="none" stroke="var(--wm-contemplation)" stroke-width="1.5"/><circle cx="180" cy="174" r="13" fill="var(--wm-closing)" stroke="var(--wm-contemplation)" stroke-width="2"/><circle cx="180" cy="174" r="4" fill="var(--wm-contemplation)"/>{/if}
     <text x="91" y="94" text-anchor="middle" font-size="11" font-weight="600" fill="var(--wm-perspective)">{current.poles[0]}</text><text x="269" y="94" text-anchor="middle" font-size="11" font-weight="600" fill="var(--wm-relationship)">{current.poles[1]}</text>
   </svg>
   <div class="space-y-3 mt-4" aria-live="polite">
    {#if mode==='enable' || mode==='undermine'}
     <div class="rounded-xl paradox-tint-blue border wm-border p-4"><h3 class="font-semibold wm-accent">{current.poles[0]} → {current.poles[1]}</h3><p class="paradox-ink mt-1">{mode==='enable'?current.ab:current.lossA}</p></div>
     <div class="rounded-xl paradox-tint-green border wm-border p-4"><h3 class="font-semibold wm-accent">{current.poles[1]} → {current.poles[0]}</h3><p class="paradox-ink mt-1">{mode==='enable'?current.ba:current.lossB}</p></div>
    {:else}<div class="rounded-xl paradox-tint-violet border wm-border p-4"><h3 class="font-semibold wm-accent">{t.emerge}</h3><p class="paradox-ink mt-1">{current.emergence}</p></div>{/if}
   </div>
   <div class="rounded-xl paradox-tint-gold border wm-border p-4 mt-4"><h3 class="font-semibold wm-accent">{t.limit}</h3><p class="wm-accent mt-1">{current.limitText}</p></div>
   <p class="mt-5 text-sm font-medium wm-accent">{t.question}</p><p class="text-xl paradox-ink mt-1 italic">{current.prompt}</p>
   <div class="flex flex-wrap gap-4 mt-5 text-sm wm-accent"><a class="underline" href={`${resolve('/paradox/navigate')}?case=${encodeURIComponent(caseId)}`}>{t.practical} →</a>{#if contemplationLinks[caseId]}<a class="underline" href={`${resolve('/paradox/contemplate')}?case=${encodeURIComponent(contemplationLinks[caseId])}`}>{t.contemplate} →</a>{/if}</div>
  </section>
  <section class="wm-panel space-y-4"><label class="block font-medium">{t.reflection}<textarea class="wm-field mt-2" rows="4" value={notes[caseId]??''} oninput={e=>updateNote(e.currentTarget.value)}></textarea></label><details><summary class="font-medium wm-accent cursor-pointer">{t.export}</summary><textarea class="wm-field mt-2" readonly aria-label={t.export} rows="12" value={exportText}></textarea></details><p class="text-sm wm-muted">{t.privacy}</p><button class="wm-choice" type="button" onclick={()=>updateNote('')}>{t.reset}</button></section>
 </div>
</div>
