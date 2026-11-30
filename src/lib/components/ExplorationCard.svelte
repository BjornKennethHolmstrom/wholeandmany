<script lang="ts">
  import { resolve } from '$app/paths';
  type Lab = { id: string; title: string; question: string; desc: string; wings: string[] };
  let { lab, visit }: { lab: Lab; visit: string } = $props();
  let href = $derived(lab.id === 'perspective' ? resolve('/perspective') : lab.id === 'paradox' ? resolve('/paradox') : lab.id === 'garden' ? resolve('/garden') : resolve('/distinction'));
</script>
<article class={`wm-card wm-${lab.id}`}>
  <div class="wm-card-mark" aria-hidden="true">
    <svg viewBox="0 0 120 78" fill="none">
      {#if lab.id === 'perspective'}
        <path d="M9 39 Q60 -4 111 39 Q60 82 9 39Z" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="39" r="20" stroke="currentColor" stroke-width="1.5"/><circle cx="60" cy="39" r="6" fill="currentColor"/>
      {:else if lab.id === 'paradox'}
        <path d="M60 39 C20 -12 0 35 25 57 C42 72 60 39 60 39 C100 -12 120 35 95 57 C78 72 60 39 60 39Z" stroke="currentColor" stroke-width="1.5"/><path d="M60 39 C20 90 0 43 25 21 C42 6 60 39 60 39 C100 90 120 43 95 21 C78 6 60 39 60 39Z" stroke="currentColor" opacity=".6" stroke-width="1.5"/>
      {:else if lab.id === 'garden'}
        <circle cx="60" cy="39" r="34" stroke="currentColor" stroke-opacity=".35"/>
        {#each [0, 72, 144, 216, 288] as angle (angle)}
          <ellipse cx="60" cy="39" rx="12" ry="32" transform={`rotate(${angle} 60 39)`} stroke="currentColor" stroke-width="1.3" fill="currentColor" fill-opacity=".04"/>
        {/each}
        <circle cx="60" cy="39" r="3" fill="currentColor"/>
      {:else}
        <circle cx="60" cy="39" r="35" stroke="currentColor" stroke-width="1.5"/><circle cx="44" cy="39" r="22" stroke="currentColor"/><circle cx="76" cy="39" r="22" stroke="currentColor"/><path d="M60 4 V74" stroke="currentColor" stroke-dasharray="3 4"/>
      {/if}
    </svg>
  </div>
  <h3>{lab.title}</h3><p class="wm-question">{lab.question}</p><p>{lab.desc}</p>
  <ul class="wm-wings">{#each lab.wings as wing (wing)}<li>{wing}</li>{/each}</ul>
  <a class="wm-card-link" href={href}>{visit}<span class="wm-visually-hidden"> {lab.title}</span><span aria-hidden="true">↗</span></a>
</article>

<style>
  .wm-garden { --wm-accent: var(--wm-contemplation); --wm-tint: var(--wm-closing); }
</style>
