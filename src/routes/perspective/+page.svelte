<script lang="ts">
	import { resolve } from '$app/paths';
	import { language } from '../../lib/stores/language';
	import DeepLink from '../../lib/components/DeepLink.svelte';
	import Seo from '../../lib/components/Seo.svelte';
	import LabNav from '../../lib/components/LabNav.svelte';
	import content from '../../lib/data/site.json';
	import dilemmas from '../../lib/data/perspective-lab.json';
	import observer from '../../lib/data/observer-observed.json';
	let t = $derived(content[$language]);
	let lab = $derived(t.labs[0]);
	let sv = $derived($language === 'sv');
</script>

<Seo title={`${lab.title} — Whole & Many`} description={lab.desc} />
<section class="wm-wrap wm-experiment wm-perspective">
	<div class="wm-experiment-body space-y-6">
		<header class="wm-panel wm-experiment-hero">
			<LabNav links={['explore', 'paradox', 'distinction']} />
			<svg
				class="wm-accent mx-auto mt-6 h-28 w-40"
				viewBox="0 0 160 110"
				aria-hidden="true"
				fill="none"
			>
				<path d="M8 55 Q80 -18 152 55 Q80 128 8 55Z" stroke="currentColor" stroke-width="1.6" />
				<circle cx="80" cy="55" r="29" stroke="currentColor" stroke-width="1.5" /><circle
					cx="80"
					cy="55"
					r="11"
					fill="currentColor"
				/>
				<path
					d="M23 18 L57 43 M137 18 L103 43 M23 92 L57 67 M137 92 L103 67"
					stroke="var(--wm-relationship)"
					stroke-width="1.6"
					stroke-dasharray="4 4"
				/>
			</svg>
			<h1 class="mt-4 text-center">{lab.title}</h1>
			<p class="wm-question mt-3 text-center">
				{sv
					? 'Vad blir synligt när vi byter perspektiv?'
					: 'What becomes visible when we change perspective?'}
			</p>
			<p class="wm-muted mx-auto max-w-2xl text-center">
				{sv
					? 'Utforska både vad vi lägger märke till och vad vi värdesätter. Två sätt att undersöka världen, utan att förutsätta att alla perspektiv är lika välgrundade.'
					: 'Explore both what we notice and what we value. Two ways of investigating the world, without assuming that all perspectives are equally well grounded.'}
			</p>
		</header>
		<div class="wm-wing-grid">
			<article class="wm-panel flex flex-col gap-3">
				<div class="wm-card-mark" aria-hidden="true">
					<svg viewBox="0 0 120 78" fill="none">
						<path d="M60 7 L96 39 L60 71 L24 39Z" stroke="currentColor" stroke-width="1.6" /><path
							d="M60 7 V71 M24 39 H96"
							stroke="currentColor"
							stroke-width="1.2"
						/><circle cx="60" cy="39" r="7" fill="currentColor" />
					</svg>
				</div>
				<h2>{sv ? 'Dilemman' : 'Dilemmas'}</h2>
				<p class="wm-muted">
					{sv
						? 'Utforska en situation genom olika värden och behov. Formulera ett eget svar och undersök vad det kan missa.'
						: 'Explore a situation through different values and needs. Formulate your own response and consider what it might miss.'}
				</p>
				{#each dilemmas[$language].scenarios as item (item.id)}<DeepLink
						page="dilemmas"
						query={{ case: item.id }}
						class="wm-case-link"
					>
						{item.name}
					</DeepLink>{/each}
				<a class="wm-card-link" href={resolve('/perspective/dilemmas')}>
					{t.visit}
					{sv ? 'Dilemman' : 'Dilemmas'} <span aria-hidden="true">↗</span>
				</a>
			</article>
			<article class="wm-panel flex flex-col gap-3">
				<div class="wm-card-mark" aria-hidden="true">
					<svg viewBox="0 0 120 78" fill="none">
						<path
							d="M10 39 Q60 -4 110 39 Q60 82 10 39Z"
							stroke="currentColor"
							stroke-width="1.6"
						/><circle cx="60" cy="39" r="21" stroke="currentColor" /><circle
							cx="60"
							cy="39"
							r="7"
							fill="currentColor"
						/>
					</svg>
				</div>
				<h2>{observer[$language].title}</h2>
				<p class="wm-muted">
					{sv
						? 'Jämför observationer av samma system från olika positioner, tidpunkter och instrument.'
						: 'Compare observations of the same system from different positions, times and instruments.'}
				</p>
				{#each observer[$language].cases as item (item.id)}<DeepLink
						page="observer"
						query={{ case: item.id }}
						class="wm-case-link"
					>
						{item.title}
					</DeepLink>{/each}
				<a class="wm-card-link" href={resolve('/perspective/observer')}>
					{t.visit}
					{observer[$language].title} <span aria-hidden="true">↗</span>
				</a>
			</article>
		</div>
		<p class="wm-muted text-center">
			{sv
				? 'Ett perspektiv kan visa något verkligt utan att visa allt.'
				: 'A perspective can reveal something real without revealing everything.'}
		</p>
	</div>
</section>
