<script lang="ts">
	import { resolve } from '$app/paths';
	import { language } from '../../lib/stores/language';
	import DeepLink from '../../lib/components/DeepLink.svelte';
	import type { PageKey } from '../../lib/routes';
	import Seo from '../../lib/components/Seo.svelte';
	import LabNav from '../../lib/components/LabNav.svelte';
	import questions from '../../lib/data/paradox-question.json';
	import { mapsText } from '../../lib/data/maps-reality';
	import parts from '../../lib/data/parts-wholes.json';

	let sv = $derived($language === 'sv');
	let intro = $derived(
		sv
			? 'Utforska hur vi drar gränser, skapar begrepp och förstår världen. Fyra sätt att undersöka, utan en given slutsats.'
			: 'Explore how we draw boundaries, form concepts and understand the world. Four ways to inquire, without a predetermined conclusion.'
	);
	let cards = $derived(
		sv
			? [
					{
						id: 'experiments',
						icon: '?',
						title: 'Experiment',
						desc: 'Undersök gränser, logik och identitet med fem vägledda experiment.'
					},
					{
						id: 'canvas',
						icon: '◉',
						title: 'Duken',
						desc: 'Formulera egna begrepp, pröva exempel och jämför olika tolkningar.'
					},
					{
						id: 'parts',
						icon: '◎',
						title: 'Delar och helheter',
						desc: 'Flytta systemgränsen och undersök vad som hamnar inom, utanför eller mellan olika helheter.'
					},
					{
						id: 'maps',
						icon: '◇',
						title: 'Kartor och verklighet',
						desc: 'Utforska vad olika representationer av samma värld visar och döljer.'
					}
				]
			: [
					{
						id: 'experiments',
						icon: '?',
						title: 'Experiments',
						desc: 'Investigate boundaries, logic and identity through five guided experiments.'
					},
					{
						id: 'canvas',
						icon: '◉',
						title: 'Canvas',
						desc: 'Define your own concepts, test examples and compare alternative framings.'
					},
					{
						id: 'parts',
						icon: '◎',
						title: 'Parts & Wholes',
						desc: 'Move the system boundary and investigate what lies within, outside or between different wholes.'
					},
					{
						id: 'maps',
						icon: '◇',
						title: 'Maps & Reality',
						desc: 'Explore what different representations of the same world reveal and conceal.'
					}
				]
	);
	function wingPath(id: string) {
		return id === 'experiments'
			? resolve('/distinction/experiments')
			: id === 'canvas'
				? resolve('/distinction/canvas')
				: id === 'parts'
					? resolve('/distinction/parts')
					: resolve('/distinction/maps');
	}
</script>

<Seo
	title={`${sv ? 'Distinktionslabbet' : 'Distinction Lab'} | Whole & Many`}
	description={intro}
/>
<div class="wm-wrap wm-experiment wm-distinction">
	<div class="wm-experiment-body space-y-6">
		<header class="wm-panel wm-experiment-hero">
			<LabNav links={['home', 'perspective', 'paradox']} />
			<svg class="mx-auto mt-6 h-28 w-40" viewBox="0 0 160 110" aria-hidden="true">
				<circle
					cx="80"
					cy="55"
					r="49"
					fill="none"
					stroke="var(--wm-distinction)"
					stroke-width="1.5"
				/><circle
					cx="59"
					cy="55"
					r="29"
					fill="var(--wm-perspective)"
					fill-opacity=".12"
					stroke="var(--wm-perspective)"
				/><circle
					cx="101"
					cy="55"
					r="29"
					fill="var(--wm-relationship)"
					fill-opacity=".12"
					stroke="var(--wm-relationship)"
				/><path d="M80 6 V104" stroke="var(--wm-distinction)" stroke-dasharray="3 4" />
			</svg>
			<h1 class="wm-accent text-center text-4xl font-bold">
				{sv ? 'Distinktionslabbet' : 'Distinction Lab'}
			</h1>
			<p class="wm-ink mt-3 text-center text-xl">
				{sv
					? 'Hur blir ett till många? Hur blir många till ett?'
					: 'How does one become many? How do many become one?'}
			</p>
			<p class="mx-auto mt-4 max-w-2xl text-center">{intro}</p>
		</header>
		{#each cards as card (card.id)}
			<section class="wm-border wm-panel-bg rounded-2xl border p-5 sm:p-7">
				<div class="flex items-start gap-4">
					<span
						class="wm-gold-bg wm-accent grid h-12 w-12 shrink-0 place-items-center rounded-xl text-3xl"
						aria-hidden="true"
					>
						{card.icon}
					</span>
					<div>
						<h2 class="wm-accent text-2xl font-semibold">
							<a class="underline" href={wingPath(card.id)}>{card.title} →</a>
						</h2>
						<p class="mt-2">{card.desc}</p>
					</div>
				</div>
				{#if card.id === 'experiments' || card.id === 'parts' || card.id === 'maps'}<div
						class="mt-4 grid gap-2 sm:grid-cols-2"
					>
						{#each card.id === 'experiments' ? questions[$language].cases : card.id === 'parts' ? parts[$language].cases : mapsText[$language].cases as item (item.id)}<DeepLink
								page={card.id as PageKey}
								query={{ case: item.id }}
								class="wm-raised-bg wm-border wm-accent rounded-lg border p-3 underline"
							>
								{item.title}
							</DeepLink>{/each}
					</div>{/if}
			</section>
		{/each}
		<p class="wm-muted text-center text-sm">
			{sv
				? 'En användbar gräns är inte nödvändigtvis den enda möjliga.'
				: 'A useful boundary is not necessarily the only possible one.'}
		</p>
	</div>
</div>
