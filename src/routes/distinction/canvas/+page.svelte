<script lang="ts">
  import { untrack } from 'svelte';
  import { resolve } from '$app/paths';
  import { language } from '../../../lib/stores/language';
  import data from '../../../lib/data/distinction-lab.json';
 
  type Judgment = '?' | 'y' | 'n';
  type Example = { id:number; text:string; a:Judgment; b:Judgment };
  type Canvas = { a:string; b:string; ca:string; cb:string; examples:Example[] };
  type Region = 'onlyA'|'onlyB'|'both'|'neither'|'pending';
  let nextId = 0;
  const example = (text=''):Example => ({id:++nextId,text,a:'?',b:'?'});
  const make = (id:string, lang:'en'|'sv'):Canvas => {
    const p = data[lang].presets.find(p=>p.id===id);
    return p ? {a:p.a,b:p.b,ca:p.ca,cb:p.cb,examples:p.examples.map(example)} : {a:'',b:'',ca:'',cb:'',examples:[example()]};
  };
  let preset=$state('work');
  let canvas=$state(untrack(() => make('work', $language)));
  let saved=$state<Canvas|null>(null);
  let note=$state('');
  const region = (e:Example):Region => e.a==='?'||e.b==='?'?'pending':e.a==='y'?(e.b==='y'?'both':'onlyA'):(e.b==='y'?'onlyB':'neither');
  const regions:Region[]=['onlyA','both','onlyB','neither','pending'];
  const judgments:Judgment[]=['?','y','n'];
  function start(id:string){preset=id; canvas=make(id,$language);saved=null;note='';}
  function update(id:number, patch:Partial<Example>){canvas={...canvas,examples:canvas.examples.map(e=>e.id===id?{...e,...patch}:e)};}
  function add(){if(canvas.examples.length<12)canvas={...canvas,examples:[...canvas.examples,example()]};}
  function remove(id:number){canvas={...canvas,examples:canvas.examples.filter(e=>e.id!==id)};}
  function snapshot(){saved=JSON.parse(JSON.stringify(canvas)) as Canvas;}
  let t = $derived(data[$language]);
  let names = $derived([canvas.a.trim()||'A',canvas.b.trim()||'B']);
  let groups = $derived(Object.fromEntries(regions.map(r=>[r,canvas.examples.filter(e=>e.text.trim()&&region(e)===r)])) as Record<Region,Example[]>);
  let complete = $derived(groups.onlyA.length+groups.onlyB.length+groups.both.length+groups.neither.length);
  let compared = $derived(saved?canvas.examples.filter(e=>e.text.trim()&&saved?.examples.some(s=>s.id===e.id&&s.text===e.text)):[]);
  let changed = $derived(compared.filter(e=>saved?.examples.some(s=>s.id===e.id&&(s.a!==e.a||s.b!==e.b))));
  let added = $derived(canvas.examples.filter(e=>e.text.trim()&&!saved?.examples.some(s=>s.id===e.id&&s.text===e.text)));
  let removed = $derived(saved?.examples.filter(e=>e.text.trim()&&!canvas.examples.some(s=>s.id===e.id&&s.text===e.text))??[]);
  function describe(c:Canvas, lang:'en'|'sv') {const l=data[lang];const j=(v:Judgment)=>v==='y'?l.yes:v==='n'?l.no:l.unknown;return [`A: ${c.a} — ${c.ca}`,`B: ${c.b} — ${c.cb}`,...c.examples.filter(e=>e.text.trim()).map(e=>`${e.text}: A ${j(e.a)}, B ${j(e.b)} (${l[region(e)]})`)].join('\n');}
  let reflection = $derived([t.title,t.current,describe(canvas,$language),...(saved?[t.baseline,describe(saved,$language)]:[]),t.note,note].join('\n\n'));
</script>
<svelte:head><title>{t.title} | Whole &amp; Many</title></svelte:head>
<div class="wm-wrap wm-experiment wm-distinction">
 <div class="wm-experiment-body space-y-6">
  <header class="wm-panel wm-experiment-hero">
   <nav aria-label={$language==='sv'?'Relaterade sidor':'Related pages'} class="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium wm-accent"><a class="underline" href={resolve('/distinction')}>{$language==='sv'?'Distinktionslabbet':'Distinction Lab'}</a><a class="underline" href={resolve('/distinction/experiments')}>{$language==='sv'?'Experiment':'Experiments'}</a><a class="underline" href={resolve('/distinction/parts')}>{$language==='sv'?'Delar och helheter':'Parts & Wholes'}</a><a class="underline" href={resolve('/paradox')}>{$language==='sv'?'Paradoxverkstaden':'Paradox Playground'}</a><a class="underline" href={resolve('/perspective')}>{$language==='sv'?'Perspektivlabbet':'Perspective Lab'}</a><a class="underline" href={resolve('/distinction/maps')}>{$language==='sv'?'Kartor och verklighet':'Maps & Reality'}</a></nav>
   <div class="flex flex-wrap items-center gap-5 mt-6"><svg class="w-32 shrink-0" viewBox="0 0 140 90" aria-hidden="true"><circle cx="50" cy="45" r="36" fill="var(--wm-perspective)" fill-opacity=".12" stroke="var(--wm-perspective)" stroke-width="2"/><circle cx="90" cy="45" r="36" fill="var(--wm-relationship)" fill-opacity=".12" stroke="var(--wm-relationship)" stroke-width="2"/><path d="M70 8 V82" stroke="var(--wm-distinction)" stroke-width="1.5" stroke-dasharray="4 4"/></svg><div class="flex-1 min-w-0"><h1 class="text-4xl font-bold wm-accent">{t.title}</h1><p class="text-xl mt-2 wm-muted">{t.subtitle}</p></div></div><p class="mt-4">{t.intro}</p>
  </header>
  <section class="wm-panel space-y-4"><h2 class="text-xl font-semibold">{t.preset}</h2><p class="text-sm wm-muted">{t.privacy}</p><div class="flex flex-wrap gap-2">{#each [...t.presets,{id:'custom',label:t.custom}] as p}<button class="wm-choice" class:active={preset===p.id} aria-pressed={preset===p.id} onclick={()=>{if(preset!==p.id)start(p.id)}}>{p.label}</button>{/each}</div></section>
  <section class="wm-panel space-y-4"><h2 class="text-2xl font-semibold">{t.define}</h2><div class="grid sm:grid-cols-2 gap-4">{#each ['a','b'] as side,i}<div class="rounded-xl border wm-border p-4 space-y-3" style:border-top={`4px solid ${i===0?'var(--wm-perspective)':'var(--wm-relationship)'}`}><label class="block font-medium">{i===0?'A':'B'} · {t.name}<input class="wm-field mt-2" maxlength="80" value={i===0?canvas.a:canvas.b} oninput={e=>canvas=i===0?{...canvas,a:e.currentTarget.value}:{...canvas,b:e.currentTarget.value}} /></label><label class="block font-medium">{t.criterion}<textarea class="wm-field mt-2" rows="3" placeholder={t.criterionPlaceholder} value={i===0?canvas.ca:canvas.cb} oninput={e=>canvas=i===0?{...canvas,ca:e.currentTarget.value}:{...canvas,cb:e.currentTarget.value}}></textarea></label></div>{/each}</div></section>
  <section class="wm-panel space-y-4"><h2 class="text-2xl font-semibold">{t.cases}</h2><p>{t.casehint}</p>{#each canvas.examples as e,i (e.id)}<article class="rounded-xl border wm-border p-4 space-y-3"><label class="block font-medium">{t.example} {i+1}<input class="wm-field mt-2" maxlength="250" placeholder={t.placeholder} value={e.text} oninput={v=>update(e.id,{text:v.currentTarget.value,a:'?',b:'?'})}/></label><div class="grid sm:grid-cols-2 gap-3">{#each ['a','b'] as side,j}<fieldset class="min-w-0"><legend class="font-medium break-words">{j===0?'A':'B'} · {names[j]}</legend><div class="flex flex-wrap gap-1 mt-2">{#each judgments as v}<button class="wm-choice small" class:active={(j===0?e.a:e.b)===v} aria-pressed={(j===0?e.a:e.b)===v} onclick={()=>update(e.id,j===0?{a:v}:{b:v})}>{v==='?'?t.unknown:v==='y'?t.yes:t.no}</button>{/each}</div></fieldset>{/each}</div><div class="flex justify-between gap-2 items-center"><span class="text-sm wm-muted">{t[region(e)]}</span><button class="wm-choice small" onclick={()=>remove(e.id)}>{t.remove}</button></div></article>{/each}<button class="wm-choice" disabled={canvas.examples.length>=12} onclick={add}>+ {t.add}</button><span class="text-sm wm-muted ml-2">{t.limit}</span></section>
  <section class="wm-panel space-y-4"><h2 class="text-2xl font-semibold">{t.map}</h2><p>{t.maphint}</p><div class="grid sm:grid-cols-2 gap-3">{#each regions as r}<div class="region" class:overlap={r==='both'} class:outside={r==='neither'} class:pending={r==='pending'}><h3 class="font-semibold">{t[r]} · {groups[r].length}</h3>{#if groups[r].length}<ul class="list-disc pl-5 mt-2 space-y-1">{#each groups[r] as e}<li class="break-words">{e.text}</li>{/each}</ul>{:else}<p class="text-sm mt-2">{t.empty}</p>{/if}</div>{/each}</div><div class="rounded-xl wm-raised-bg p-4" aria-live="polite"><h3 class="font-semibold">{t.pattern}</h3>{#if complete}<p>{groups.both.length?t.overlap:t.noOverlap}</p><p>{groups.neither.length?t.outside:t.covered}</p>{:else}<p>{t.noComplete}</p>{/if}{#if groups.pending.length}<p class="text-sm mt-2">{t.unjudged}</p>{/if}</div></section>
  <section class="wm-panel space-y-4"><h2 class="text-2xl font-semibold">{t.revision}</h2><p>{t.compareHint}</p><button class="wm-choice" onclick={snapshot}>{saved?t.replace:t.snap}</button>{#if saved}<div class="grid sm:grid-cols-2 gap-3">{#each [saved,canvas] as frame,i}<div class="rounded-xl border wm-border p-4 break-words"><h3 class="font-semibold">{i===0?t.baseline:t.current}</h3><p class="mt-2"><strong>A · {frame.a}</strong><br />{frame.ca}</p><p class="mt-2"><strong>B · {frame.b}</strong><br />{frame.cb}</p></div>{/each}</div><p class="font-medium">{t.changed}: {changed.length} / {compared.length}</p>{#each changed as e}<p class="break-words text-sm">{e.text}: {t[region(saved.examples.find(s=>s.id===e.id) ?? e)]} → {t[region(e)]}</p>{/each}<p>{t.new}: {added.length} · {t.removed}: {removed.length}</p><p class="text-sm wm-muted">{t.savedHint}</p>{:else}<p>{t.noSnapshot}</p>{/if}</section>
  <section class="wm-panel space-y-4"><h2 class="text-2xl font-semibold">{t.reflect}</h2><p>{t.prompt}</p><label class="block font-medium">{t.note}<textarea class="wm-field mt-2" rows="5" bind:value={note}></textarea></label><details><summary class="cursor-pointer font-semibold wm-accent">{t.export}</summary><textarea class="wm-field mt-2" aria-label={t.export} readonly rows="12" value={reflection}></textarea></details><button class="wm-choice" onclick={()=>start(preset)}>{t.reset}</button></section>
 </div>
</div>

