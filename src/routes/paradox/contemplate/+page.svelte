<script lang="ts">
 import { onMount } from 'svelte';
 import { resolve } from '$app/paths';
 import { language } from '../../../lib/stores/language';
 import data from '../../../lib/data/paradox-explorations.json';
 let caseId=$state(data.en.contemplations[0].id);
 let steps:Record<string,number>=$state(Object.fromEntries(data.en.contemplations.map(c=>[c.id,0])));
 let notes:Record<string,string>=$state({});
 onMount(()=>{const id=new URLSearchParams(window.location.search).get('case');if(id && data.en.contemplations.some(c=>c.id===id))caseId=id;});
 let t = $derived(data[$language]);
 let current = $derived(t.contemplations.find(c=>c.id===caseId)??t.contemplations[0]);
 let step = $derived(steps[caseId]);
 let exportText = $derived([current.title,...current.steps.map((text,i)=>`${t.steps[i]}\n${text}`),t.reflection,notes[caseId]??''].join('\n\n'));
 const related:Record<string,string>={being:'acceptance',self:'unity',attachment:'effort',love:'belonging',finite:'knowing',silence:'order'};
 function go(n:number){steps={...steps,[caseId]:Math.max(0,Math.min(5,n))};}
 function updateNote(value:string){notes={...notes,[caseId]:value};}
</script>
<svelte:head><title>{t.contemplate} | {t.title} | Whole &amp; Many</title></svelte:head>
<div class="wm-wrap wm-experiment wm-paradox wm-contemplate">
 <div class="wm-experiment-body space-y-6">
  <header class="wm-panel wm-experiment-hero">
   <nav class="flex flex-wrap gap-4 text-sm font-medium wm-accent" aria-label={t.bridge}><a class="underline" href={resolve('/paradox')}>{t.title}</a><a class="underline" href={resolve('/paradox/navigate')}>{t.navigate}</a><a class="underline" href={resolve('/paradox/interrelate')}>{t.interrelate}</a><a class="underline" href={resolve('/perspective')}>{t.lab}</a><a class="underline" href={resolve('/distinction')}>{$language === 'sv' ? 'Distinktionslabbet' : 'Distinction Lab'}</a>
      </nav>
   <h1 class="text-4xl font-bold wm-accent tracking-tight mt-6">{t.contemplate}</h1><p class="text-lg mt-3 wm-accent">{t.conDesc}</p><p class="text-sm wm-muted mt-4">{t.gentle}</p>
  </header>
  <section class="wm-panel"><h2 class="text-xl font-semibold">{t.choose}</h2><div class="grid sm:grid-cols-2 gap-2 mt-4">{#each t.contemplations as item (item.id)}<button type="button" class="wm-choice" aria-pressed={caseId===item.id} onclick={()=>caseId=item.id}>{item.title}</button>{/each}</div></section>
  <section class="wm-panel text-center">
   <svg class="w-48 h-28 mx-auto" viewBox="0 0 200 110" aria-hidden="true">{#each [0,1,2,3,4,5] as i}<ellipse cx="100" cy="55" rx="20" ry="48" transform={`rotate(${i*30} 100 55)`} fill="none" stroke={i%2?'var(--wm-relationship)':'var(--wm-contemplation)'} stroke-width="1.3" opacity=".65"/>{/each}<circle cx="100" cy="55" r="5" fill="var(--wm-contemplation)"/></svg>
   <h2 class="text-3xl font-semibold wm-accent mt-2">{current.title}</h2>
   <div class="flex flex-wrap justify-center gap-2 mt-6" role="group" aria-label={t.contemplate}>{#each t.steps as label,i}<button type="button" class="wm-choice wm-step" aria-pressed={step===i} onclick={()=>go(i)}>{label}</button>{/each}</div>
   <div class="py-8 sm:px-8 min-h-[220px] flex flex-col justify-center" aria-live="polite"><p class="text-xs uppercase tracking-wider font-semibold wm-accent">{step+1} / {t.steps.length} · {t.steps[step]}</p><p class="mt-5 text-xl leading-relaxed paradox-ink">{current.steps[step]}</p></div>
   <div class="flex items-center justify-between gap-3 border-t wm-border pt-4"><button type="button" class="wm-choice" disabled={step===0} onclick={()=>go(step-1)}>← {t.back}</button>{#if step<5}<button type="button" class="wm-choice" onclick={()=>go(step+1)}>{t.next} →</button>{:else}<p class="text-sm italic wm-accent">{t.complete}</p>{/if}</div>
  </section>
  <section class="wm-panel space-y-4"><label class="block font-medium">{t.reflection}<textarea class="wm-field mt-2" rows="4" value={notes[caseId]??''} oninput={e=>updateNote(e.currentTarget.value)}></textarea></label><details><summary class="font-medium wm-accent cursor-pointer">{t.export}</summary><textarea class="wm-field mt-2" readonly aria-label={t.export} rows="12" value={exportText}></textarea></details><p class="text-sm wm-muted">{t.privacy}</p><button type="button" class="wm-choice" onclick={()=>updateNote('')}>{t.reset}</button></section>
  <div class="text-center text-sm"><a class="underline wm-accent" href={`${resolve('/paradox/interrelate')}?case=${encodeURIComponent(related[caseId])}`}>{t.bridge}: {t.interrelate} →</a><p class="mt-4 wm-muted">{t.notice}</p></div>
 </div>
</div>
