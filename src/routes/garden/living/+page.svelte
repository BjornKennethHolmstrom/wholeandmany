<script lang="ts">
  import { resolve } from '$app/paths';
  import { language } from '../../../lib/stores/language';
  import { gardenText, doorIds, questionIds, type DoorId, type QuestionId, type LinkId } from '../../../lib/data/garden';
  let t = $derived(gardenText[$language]);
  let selected = $state<QuestionId>('self');
  let selections = $state<Record<QuestionId, DoorId>>({self:'consider',knowing:'consider',freedom:'consider',understanding:'consider',meaning:'consider'});
  let notes = $state<Record<QuestionId, string>>({self:'',knowing:'',freedom:'',understanding:'',meaning:''});
  let door = $derived(selections[selected]);
  let inquiry = $derived(t.questions[selected]);
  let prompt = $derived(inquiry.doors[door]);
  function linkPath(id: LinkId) {
    switch(id) {
      case 'observer': return resolve('/perspective/observer');
      case 'canvas': return resolve('/distinction/canvas');
      case 'maps': return resolve('/distinction/maps');
      case 'navigate': return resolve('/paradox/navigate');
      case 'dilemmas': return resolve('/perspective/dilemmas');
      case 'interrelate': return resolve('/paradox/interrelate');
      case 'contemplate': return resolve('/paradox/contemplate');
      case 'parts': return resolve('/distinction/parts');
    }
  }
</script>

<svelte:head>
  <title>{t.living} — {t.name} | Whole &amp; Many</title>
  <meta name="description" content={t.livingIntro} />
</svelte:head>

<div class="wm-wrap garden-page">
  <nav class="garden-nav" aria-label={$language === 'sv' ? 'Relaterade sidor' : 'Related pages'}>
    <a href={`${resolve('/')}#explore`}>{t.all}</a>
    <a href={resolve('/garden')}>{t.gardenLink}</a>
    <a href={resolve('/garden/possibilities')}>{$language === 'sv' ? 'Möjligheter' : 'Possibilities'}</a>
  </nav>
  <header class="garden-hero garden-hero-small">
    <p class="wm-eyebrow">{t.name}</p>
    <h1>{t.living}</h1>
    <p class="garden-intro">{t.livingIntro}</p>
  </header>
  <section class="garden-panel" aria-labelledby="question-choice">
    <h2 id="question-choice" class="garden-small-heading">{t.choose}</h2>
    <div class="garden-choices" role="group" aria-labelledby="question-choice">
      {#each questionIds as id (id)}
        <button type="button" class="garden-choice" aria-pressed={selected === id} onclick={() => selected = id}>{t.questions[id].title}</button>
      {/each}
    </div>
  </section>
  <section class="garden-panel garden-inquiry" aria-labelledby="inquiry-title">
    <div class="garden-opening">
      <div>
        <h2 id="inquiry-title">{inquiry.title}</h2>
        <p>{inquiry.opening}</p>
      </div>
      <svg viewBox="0 0 180 180" class="garden-flower" aria-hidden="true">
        <circle cx="90" cy="90" r="75" fill="none" stroke="currentColor" stroke-opacity=".28"/>
        {#each doorIds as id, i (id)}
          <ellipse cx="90" cy="90" rx="22" ry="67" transform={`rotate(${i * 72} 90 90)`} stroke="currentColor" stroke-opacity={door === id ? 1 : .38} stroke-width={door === id ? 2 : 1} fill="currentColor" fill-opacity={door === id ? .13 : .025}/>
        {/each}
        <circle cx="90" cy="90" r="5" fill="currentColor"/>
      </svg>
    </div>
    <h3 id="door-choice" class="garden-small-heading">{t.doorLabel}</h3>
    <div class="garden-choices garden-doors" role="group" aria-labelledby="door-choice">
      {#each doorIds as id (id)}
        <button type="button" class="garden-choice" aria-pressed={door === id} onclick={() => selections[selected] = id}>{t.doorNames[id]}</button>
      {/each}
    </div>
    <div class="garden-prompt" aria-live="polite" aria-atomic="true" data-testid="garden-prompt">
      <p class="wm-eyebrow">{t.doorNames[door]}</p>
      <h3>{prompt.title}</h3>
      <p>{prompt.text}</p>
      <p class="garden-follow">{prompt.follow}</p>
    </div>
    <p class="garden-muted">{t.noAnswer}</p>
    <div class="garden-notes">
      <label for="garden-note">{t.note}</label>
      <textarea id="garden-note" rows="4" placeholder={t.placeholder} value={notes[selected]} oninput={(event) => notes[selected] = event.currentTarget.value} aria-describedby="garden-privacy"></textarea>
      <p id="garden-privacy" class="garden-muted">{t.privacy}</p>
    </div>
    <div class="garden-related">
      <h3 class="garden-small-heading">{t.related}</h3>
      <div class="garden-nav">
        {#each inquiry.related as id (id)}
          <a href={linkPath(id)}>{t.linkNames[id]} <span aria-hidden="true">→</span></a>
        {/each}
      </div>
    </div>
  </section>
  <p class="garden-rhythm">{t.rhythm}</p>
</div>
