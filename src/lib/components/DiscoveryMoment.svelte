<script lang="ts">
  import { resolve } from '$app/paths';
  import { language } from '../stores/language';

  const groupings = ['whole', 'individual', 'rows', 'columns', 'overlap', 'none'] as const;
  type Grouping = (typeof groupings)[number];

  const copy = {
    en: {
      eyebrow: 'A moment of discovery',
      title: 'How many things are here?',
      duration: '30–60 seconds',
      intro: 'Look at the arrangement for a moment. Then try drawing different boundaries around what you see.',
      choose: 'Try a way of seeing',
      labels: {
        whole: 'One whole', individual: 'Nine individuals', rows: 'Three rows',
        columns: 'Three columns', overlap: 'Overlapping groups', none: 'No drawn boundaries'
      },
      descriptions: {
        whole: 'One arrangement containing nine points.',
        individual: 'Nine individual points, each with its own boundary.',
        rows: 'Three horizontal groups of three points.',
        columns: 'Three vertical groups of three points.',
        overlap: 'Two groups share one point. Four other points lie outside both groups.',
        none: 'Nine points in a square arrangement, without any drawn boundaries.'
      },
      diagram: 'Nine fixed points arranged in a three-by-three square.',
      question: 'None of the points moved. What changed?',
      reflection: 'Did you discover a relationship, create a distinction, or both?',
      next: 'Explore Parts & Wholes',
      browse: 'Browse the labs'
    },
    sv: {
      eyebrow: 'En liten upptäckt',
      title: 'Hur många saker finns här?',
      duration: '30–60 sekunder',
      intro: 'Betrakta mönstret en stund. Prova sedan att dra olika gränser kring det du ser.',
      choose: 'Prova olika sätt att se',
      labels: {
        whole: 'En helhet', individual: 'Nio enskilda punkter', rows: 'Tre rader',
        columns: 'Tre kolumner', overlap: 'Överlappande grupper', none: 'Inga ritade gränser'
      },
      descriptions: {
        whole: 'Ett mönster som rymmer nio punkter.',
        individual: 'Nio enskilda punkter, var och en med sin egen gräns.',
        rows: 'Tre vågräta grupper med tre punkter i varje.',
        columns: 'Tre lodräta grupper med tre punkter i varje.',
        overlap: 'Två grupper delar en punkt. Fyra andra punkter ligger utanför båda grupperna.',
        none: 'Nio punkter i ett kvadratiskt mönster, utan ritade gränser.'
      },
      diagram: 'Nio fasta punkter i ett kvadratiskt mönster med tre rader och tre kolumner.',
      question: 'Ingen av punkterna flyttades. Vad förändrades?',
      reflection: 'Upptäckte du ett samband, skapade du en åtskillnad, eller både och?',
      next: 'Utforska delar och helheter',
      browse: 'Utforska labben'
    }
  } satisfies Record<'en' | 'sv', {
    eyebrow: string; title: string; duration: string; intro: string; choose: string;
    labels: Record<Grouping, string>; descriptions: Record<Grouping, string>;
    diagram: string; question: string; reflection: string; next: string; browse: string;
  }>;

  const points = Array.from({ length: 9 }, (_, i) => ({
    id: i, x: 90 + (i % 3) * 70, y: 55 + Math.floor(i / 3) * 70
  }));
  const indices = [0, 1, 2];
  const accents = ['var(--wm-perspective)', 'var(--wm-relationship)', 'var(--wm-distinction)'];
  let grouping = $state<Grouping>('none');
  let hasExplored = $state(false);
  let t = $derived(copy[$language]);

  function choose(value: Grouping) {
    grouping = value;
    if (value !== 'none') hasExplored = true;
  }
</script>

<section id="discovery" class="wm-wrap discovery" aria-labelledby="discovery-title">
  <div class="discovery-card">
    <div class="discovery-header">
      <p class="wm-eyebrow">{t.eyebrow}</p>
      <span class="discovery-time">{t.duration}</span>
    </div>
    <h2 id="discovery-title">{t.title}</h2>
    <p class="discovery-intro">{t.intro}</p>

    <div class="discovery-grid">
      <figure class="discovery-figure">
        <svg viewBox="0 0 320 250" role="img" aria-labelledby="discovery-svg-title discovery-svg-desc">
          <title id="discovery-svg-title">{t.diagram}</title>
          <desc id="discovery-svg-desc">{t.descriptions[grouping]}</desc>
          <g class="boundaries" aria-hidden="true">
            {#if grouping === 'whole'}
              <rect class="boundary" x="55" y="20" width="210" height="210" rx="56" stroke="var(--wm-contemplation)" fill="var(--wm-contemplation)" />
            {:else if grouping === 'individual'}
              {#each points as p (p.id)}
                <circle class="boundary" cx={p.x} cy={p.y} r="24" stroke="var(--wm-contemplation)" fill="var(--wm-contemplation)" />
              {/each}
            {:else if grouping === 'rows'}
              {#each indices as i (i)}
                <rect class="boundary" x="62" y={30 + i * 70} width="196" height="50" rx="25" stroke={accents[i]} fill={accents[i]} />
              {/each}
            {:else if grouping === 'columns'}
              {#each indices as i (i)}
                <rect class="boundary" x={65 + i * 70} y="27" width="50" height="196" rx="25" stroke={accents[i]} fill={accents[i]} />
              {/each}
            {:else if grouping === 'overlap'}
              <rect class="boundary" x="62" y="100" width="196" height="50" rx="25" stroke="var(--wm-relationship)" fill="var(--wm-relationship)" />
              <rect class="boundary" x="135" y="27" width="50" height="196" rx="25" stroke="var(--wm-perspective)" fill="var(--wm-perspective)" stroke-dasharray="5 3" />
            {/if}
          </g>
          <g aria-hidden="true">
            {#each points as p (p.id)}
              <circle data-discovery-point={p.id} cx={p.x} cy={p.y} r="8" fill="var(--wm-ink)" />
            {/each}
          </g>
        </svg>
        <figcaption aria-live="polite" aria-atomic="true">{t.descriptions[grouping]}</figcaption>
      </figure>
      <div class="discovery-controls">
        <p id="discovery-choices" class="discovery-label">{t.choose}</p>
        <div class="discovery-options" role="group" aria-labelledby="discovery-choices">
          {#each groupings as option (option)}
            <button type="button" aria-pressed={grouping === option} onclick={() => choose(option)}>
              {t.labels[option]}
            </button>
          {/each}
        </div>
        <div class="discovery-reflection" aria-live="polite" aria-atomic="true">
          {#if hasExplored}
            <h3>{t.question}</h3>
            <p>{t.reflection}</p>
          {/if}
        </div>
      </div>
    </div>
    <div class="discovery-footer">
      <a class="wm-text-link" href={resolve('/distinction/parts')}>{t.next} <span aria-hidden="true">↗</span></a>
      <a class="wm-text-link" href="#explore">{t.browse} <span aria-hidden="true">↓</span></a>
    </div>
  </div>
</section>

<style>
  .discovery { padding-block: 0 48px; scroll-margin-top: 20px; }
  .discovery-card {
    background: var(--wm-surface);
    border: 1px solid var(--wm-closing-line);
    border-radius: 24px;
    padding: clamp(22px, 4vw, 44px);
  }
  .discovery-header { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px 18px; }
  .discovery-header .wm-eyebrow { margin-bottom: 12px; }
  .discovery-time { color: var(--wm-muted); font-size: 13px; }
  .discovery-intro { color: var(--wm-muted); max-width: 62ch; margin: 0 0 24px; }
  .discovery-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); align-items: center; gap: clamp(20px, 4vw, 48px); }
  .discovery-figure { margin: 0; min-width: 0; padding: 16px; background: var(--wm-paper); border: 1px solid var(--wm-line); border-radius: 16px; text-align: center; }
  svg { display: block; width: 100%; max-width: 350px; height: auto; margin: 0 auto; }
  .boundary { stroke-width: 1.65; fill-opacity: .09; }
  figcaption { color: var(--wm-muted); font-size: 14px; min-height: 3.4em; display: grid; place-items: center; }
  .discovery-controls { min-width: 0; }
  .discovery-label { margin: 0 0 10px; font-size: 14px; font-weight: 650; color: var(--wm-ink); }
  .discovery-options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  button { border: 1px solid var(--wm-control-line); background: var(--wm-surface); color: var(--wm-ink); border-radius: 9px; font: inherit; font-size: 14px; line-height: 1.35; min-height: 48px; padding: 10px 8px; cursor: pointer; overflow-wrap: anywhere; }
  button:hover { background: var(--wm-surface-raised); }
  button[aria-pressed='true'] { background: var(--wm-button-bg); color: var(--wm-button-fg); border-color: var(--wm-button-bg); }
  .discovery-reflection { min-height: 116px; padding-top: 20px; }
  .discovery-reflection h3 { font-size: clamp(22px, 2.5vw, 27px); margin: 0 0 8px; }
  .discovery-reflection p { color: var(--wm-muted); font-size: 15px; margin: 0; }
  .discovery-footer { border-top: 1px solid var(--wm-line); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px 20px; padding-top: 20px; margin-top: 24px; }
  @media (max-width: 760px) {
    .discovery-grid { grid-template-columns: minmax(0, 1fr); gap: 20px; }
    .discovery-figure svg { max-width: 260px; }
    .discovery-reflection { min-height: 104px; }
  }
</style>
