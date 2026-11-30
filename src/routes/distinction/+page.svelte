<script lang="ts">
 import { resolve } from '$app/paths';
 import { language } from '../../lib/stores/language';
 import questions from '../../lib/data/paradox-question.json';
 import { mapsText } from '../../lib/data/maps-reality';
 import parts from '../../lib/data/parts-wholes.json';

 let sv = $derived($language==='sv');
 let cards = $derived(sv ? [
 {id:'experiments',icon:'?',title:'Experiment',desc:'Undersök gränser, logik och identitet med fem vägledda experiment.'},
 {id:'canvas',icon:'◉',title:'Duken',desc:'Formulera egna begrepp, pröva exempel och jämför olika tolkningar.'},
 {id:'parts',icon:'◎',title:'Delar och helheter',desc:'Flytta systemgränsen och undersök vad som hamnar inom, utanför eller mellan olika helheter.'},
 {id:'maps',icon:'◇',title:'Kartor och verklighet',desc:'Utforska vad olika representationer av samma värld visar och döljer.'}
 ] : [
 {id:'experiments',icon:'?',title:'Experiments',desc:'Investigate boundaries, logic and identity through five guided experiments.'},
 {id:'canvas',icon:'◉',title:'Canvas',desc:'Define your own concepts, test examples and compare alternative framings.'},
 {id:'parts',icon:'◎',title:'Parts & Wholes',desc:'Move the system boundary and investigate what lies within, outside or between different wholes.'},
 {id:'maps',icon:'◇',title:'Maps & Reality',desc:'Explore what different representations of the same world reveal and conceal.'}
 ]);
function wingPath(id:string){return id==='experiments'?resolve('/distinction/experiments'):id==='canvas'?resolve('/distinction/canvas'):id==='parts'?resolve('/distinction/parts'):resolve('/distinction/maps');}
</script>
<svelte:head><title>{sv?'Distinktionslabbet':'Distinction Lab'} | Whole &amp; Many</title></svelte:head>
<div class="wm-wrap wm-experiment wm-distinction">
 <div class="wm-experiment-body space-y-6">
  <header class="wm-panel wm-experiment-hero">
   <nav class="flex flex-wrap gap-4 text-sm font-medium wm-accent" aria-label={sv?'Relaterade sidor':'Related pages'}><a class="underline" href={resolve('/')}>Whole &amp; Many</a><a class="underline" href={resolve('/perspective')}>{sv?'Perspektivlabbet':'Perspective Lab'}</a><a class="underline" href={resolve('/paradox')}>{sv?'Paradoxverkstaden':'Paradox Playground'}</a></nav>
   <svg class="w-40 h-28 mx-auto mt-6" viewBox="0 0 160 110" aria-hidden="true"><circle cx="80" cy="55" r="49" fill="none" stroke="var(--wm-distinction)" stroke-width="1.5"/><circle cx="59" cy="55" r="29" fill="var(--wm-perspective)" fill-opacity=".12" stroke="var(--wm-perspective)"/><circle cx="101" cy="55" r="29" fill="var(--wm-relationship)" fill-opacity=".12" stroke="var(--wm-relationship)"/><path d="M80 6 V104" stroke="var(--wm-distinction)" stroke-dasharray="3 4"/></svg>
   <h1 class="text-center text-4xl font-bold wm-accent">{sv?'Distinktionslabbet':'Distinction Lab'}</h1><p class="text-center text-xl mt-3 wm-ink">{sv?'Hur blir ett till många? Hur blir många till ett?':'How does one become many? How do many become one?'}</p><p class="max-w-2xl mx-auto text-center mt-4">{sv?'Utforska hur vi drar gränser, skapar begrepp och förstår världen. Fyra sätt att undersöka, utan en given slutsats.':'Explore how we draw boundaries, form concepts and understand the world. Four ways to inquire, without a predetermined conclusion.'}</p>
  </header>
  {#each cards as card}
   <section class="rounded-2xl border wm-border wm-panel-bg p-5 sm:p-7">
    <div class="flex gap-4 items-start"><span class="rounded-xl wm-gold-bg wm-accent text-3xl w-12 h-12 grid place-items-center shrink-0" aria-hidden="true">{card.icon}</span><div><h2 class="text-2xl font-semibold wm-accent"><a class="underline" href={wingPath(card.id)}>{card.title} →</a></h2><p class="mt-2">{card.desc}</p></div></div>
    {#if card.id==='experiments' || card.id==='parts' || card.id==='maps'}<div class="grid sm:grid-cols-2 gap-2 mt-4">{#each (card.id==='experiments'?questions[$language].cases:card.id==='parts'?parts[$language].cases:mapsText[$language].cases) as item}<a class="rounded-lg wm-raised-bg border wm-border p-3 wm-accent underline" href={`${wingPath(card.id)}?case=${encodeURIComponent(item.id)}`}>{item.title}</a>{/each}</div>{/if}
   </section>
  {/each}
  <p class="text-center text-sm wm-muted">{sv?'En användbar gräns är inte nödvändigtvis den enda möjliga.':'A useful boundary is not necessarily the only possible one.'}</p>
 </div>
</div>
