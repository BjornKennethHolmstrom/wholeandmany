<script lang="ts">
	import { onMount } from 'svelte';
	import { language } from '../../../lib/stores/language';
	import DeepLink from '../../../lib/components/DeepLink.svelte';
	import Seo from '../../../lib/components/Seo.svelte';
	import { pages } from '../../../lib/routes';
	import LabNav from '../../../lib/components/LabNav.svelte';
	import data from '../../../lib/data/paradox-playground.json';
	type Draft = {
		context: number;
		first: number;
		second: number;
		response: string;
		residual: string;
		evidence: string;
	};
	const initial = (): Draft => ({
		context: 0,
		first: 0,
		second: 1,
		response: '',
		residual: '',
		evidence: ''
	});
	let drafts: Record<string, Draft> = $state(
		Object.fromEntries(data.en.cases.map((c) => [c.id, initial()]))
	);
	let caseId = $state(data.en.cases[0].id);
	onMount(() => {
		const requested = new URLSearchParams(window.location.search).get('case');
		if (requested && Object.prototype.hasOwnProperty.call(drafts, requested)) caseId = requested;
	});
	let t = $derived(data[$language]);
	let current = $derived(t.cases.find((c) => c.id === caseId) ?? t.cases[0]);
	let draft = $derived(drafts[caseId]);
	let context = $derived(current.contexts[draft.context]);
	let compared = $derived([current.approaches[draft.first], current.approaches[draft.second]]);
	let reflection = $derived(
		[
			t.title,
			current.title,
			current.situation,
			`${t.context}: ${context.title}\n${context.description}`,
			...compared.map(
				(a, i) =>
					`${i === 0 ? t.approachA : t.approachB}: ${a.name}\n${t.gain}: ${a.outcomes[draft.context].gain}\n${t.cost}: ${a.outcomes[draft.context].cost}\n${t.test}: ${a.outcomes[draft.context].test}`
			),
			`${t.response}\n${draft.response}`,
			`${t.residual}\n${draft.residual}`,
			`${t.evidence}\n${draft.evidence}`
		].join('\n\n')
	);
	function update(patch: Partial<Draft>) {
		drafts = { ...drafts, [caseId]: { ...drafts[caseId], ...patch } };
	}
</script>

<Seo
	title={`${pages.navigate.label[$language]} | ${t.title} | Whole & Many`}
	description={t.intro}
/>
<div class="wm-wrap wm-experiment wm-paradox">
	<div class="wm-experiment-body space-y-8">
		<header class="wm-panel wm-experiment-hero">
			<LabNav
				links={[
					'paradox',
					'perspective',
					{ page: 'interrelate', query: { case: caseId } },
					'contemplate',
					'distinction'
				]}
			/>
			<div class="mt-6 flex flex-col-reverse gap-6 sm:flex-row sm:items-center">
				<div class="flex-1">
					<h1 class="wm-accent text-4xl font-bold tracking-tight sm:text-5xl">
						{$language === 'sv' ? 'Navigera' : 'Navigate'}
					</h1>
					<p class="wm-accent mt-3 text-xl">{t.subtitle}</p>
					<p class="wm-muted mt-5 max-w-2xl leading-relaxed">{t.intro}</p>
				</div>
				<svg class="w-32 shrink-0 self-center sm:w-44" viewBox="0 0 180 160" aria-hidden="true">
					<defs>
						<linearGradient id="weave-gradient" x1="0" x2="1">
							<stop offset="0%" stop-color="var(--wm-perspective)" /><stop
								offset="100%"
								stop-color="var(--wm-relationship)"
							/>
						</linearGradient>
					</defs>
					<circle
						cx="63"
						cy="80"
						r="48"
						fill="var(--wm-perspective-tint)"
						fill-opacity=".65"
						stroke="var(--wm-perspective)"
						stroke-width="1.5"
					/>
					<circle
						cx="117"
						cy="80"
						r="48"
						fill="var(--wm-relationship-tint)"
						fill-opacity=".58"
						stroke="var(--wm-relationship)"
						stroke-width="1.5"
					/>
					<path
						d="M15 80 C15 18 62 24 90 80 S165 142 165 80 C165 18 118 24 90 80 S15 142 15 80"
						fill="none"
						stroke="url(#weave-gradient)"
						stroke-width="3"
						stroke-linecap="round"
					/>
					<circle cx="90" cy="80" r="5" fill="var(--wm-ink)" />
				</svg>
			</div>
			<p class="wm-muted wm-border mt-6 border-t pt-4 text-sm">{t.notice}</p>
		</header>
		<section class="wm-panel" aria-labelledby="choose-title">
			<h2 id="choose-title">{t.choose}</h2>
			<div class="mt-4 grid gap-2 sm:grid-cols-2">
				{#each t.cases as item (item.id)}
					<button
						type="button"
						class="wm-choice text-left"
						aria-pressed={caseId === item.id}
						onclick={() => (caseId = item.id)}
					>
						{item.title}
					</button>
				{/each}
			</div>
			<div class="paradox-raised mt-6 rounded-xl p-4 sm:p-5">
				<p class="eyebrow">{t.situation}</p>
				<h3 class="paradox-ink mt-1 text-xl font-semibold">{current.title}</h3>
				<p class="wm-muted mt-2 leading-relaxed">{current.situation}</p>
				<DeepLink
					page="interrelate"
					query={{ case: current.id }}
					class="wm-accent mt-3 inline-block font-medium underline"
				>
					{$language === 'sv'
						? 'Utforska samspelet mellan polerna'
						: 'Explore the relationship between the poles'} →
				</DeepLink>
			</div>
		</section>
		<section aria-labelledby="poles-title">
			<h2 id="poles-title" class="paradox-ink text-2xl font-semibold">{t.two}</h2>
			<div class="mt-4 grid gap-4 md:grid-cols-2">
				{#each current.poles as pole, i (i)}
					<article class="pole rounded-2xl border p-5 sm:p-6" class:second={i === 1}>
						<h3 class="text-2xl font-bold">{pole[0]}</h3>
						<p class="eyebrow mt-4">{t.protect}</p>
						<p class="paradox-ink mt-1">{pole[1]}</p>
						<p class="eyebrow mt-4">{t.shadow}</p>
						<p class="paradox-ink mt-1">{pole[2]}</p>
					</article>
				{/each}
			</div>
		</section>
		<section class="wm-panel" aria-labelledby="context-title">
			<h2 id="context-title">{t.turn}</h2>
			<p class="wm-muted mt-2">{t.turnHint}</p>
			<div class="mt-4 grid gap-2 sm:grid-cols-2">
				{#each current.contexts as item, i (item.id)}
					<button
						type="button"
						class="wm-choice text-left"
						aria-pressed={draft.context === i}
						onclick={() => update({ context: i })}
					>
						{item.title}
					</button>
				{/each}
			</div>
			<div
				class="paradox-tint-gold wm-border wm-accent mt-4 rounded-xl border p-4"
				aria-live="polite"
			>
				<p class="font-semibold">{context.title}</p>
				<p class="mt-1">{context.description}</p>
			</div>
		</section>
		<section class="wm-panel" aria-labelledby="compare-title">
			<h2 id="compare-title">{t.compare}</h2>
			<p class="wm-muted mt-2">{t.compareHint}</p>
			<div class="mt-5 grid gap-4 md:grid-cols-2">
				{#each compared as approach, i (i)}
					<article class="wm-border paradox-surface space-y-4 rounded-2xl border p-4 sm:p-5">
						<label class="paradox-ink block font-semibold">
							{i === 0 ? t.approachA : t.approachB}
							<select
								class="wm-field mt-2"
								value={i === 0 ? draft.first : draft.second}
								onchange={(e) =>
									update(
										i === 0
											? { first: Number(e.currentTarget.value) }
											: { second: Number(e.currentTarget.value) }
									)}
							>
								{#each current.approaches as item, j (item.id)}<option value={j}>
										{item.name}
									</option>{/each}
							</select>
						</label>
						<h3 class="paradox-ink text-lg font-semibold">{approach.name}</h3>
						<p
							class="paradox-tint-blue wm-border wm-accent inline-block rounded-full border px-3 py-1 text-xs font-medium"
						>
							{approach.move}
						</p>
						<div aria-live="polite" class="space-y-3">
							<div class="paradox-tint-green wm-border rounded-xl border p-3">
								<p class="wm-accent text-sm font-semibold">{t.gain}</p>
								<p class="paradox-ink mt-1">{approach.outcomes[draft.context].gain}</p>
							</div>
							<div class="paradox-tint-gold wm-border rounded-xl border p-3">
								<p class="wm-accent text-sm font-semibold">{t.cost}</p>
								<p class="paradox-ink mt-1">{approach.outcomes[draft.context].cost}</p>
							</div>
							<div class="paradox-raised rounded-xl p-3">
								<p class="paradox-ink text-sm font-semibold">{t.test}</p>
								<p class="paradox-ink mt-1">{approach.outcomes[draft.context].test}</p>
							</div>
						</div>
					</article>
				{/each}
			</div>
			{#if draft.first === draft.second}<p class="wm-muted mt-3 text-sm" role="status">
					{t.same}
				</p>{/if}
		</section>
		<section class="wm-panel" aria-labelledby="moves-title">
			<h2 id="moves-title">{t.moves}</h2>
			<p class="wm-muted mt-2">{t.movesHint}</p>
			<div class="mt-4 grid gap-3 sm:grid-cols-2">
				{#each t.movesList as move, ix (ix)}
					<article class="paradox-surface wm-border rounded-xl border p-4">
						<h3 class="wm-accent font-semibold">{move[0]}</h3>
						<p class="wm-muted mt-1">{move[1]}</p>
					</article>
				{/each}
			</div>
		</section>
		<section class="wm-panel space-y-4" aria-labelledby="notes-title">
			<h2 id="notes-title">{t.reflection}</h2>
			<p class="wm-muted">{t.notesHint}</p>
			<label class="block font-medium">
				{t.response}<textarea
					class="wm-field mt-2"
					rows="4"
					value={draft.response}
					oninput={(e) => update({ response: e.currentTarget.value })}></textarea>
			</label>
			<label class="block font-medium">
				{t.residual}<textarea
					class="wm-field mt-2"
					rows="3"
					value={draft.residual}
					oninput={(e) => update({ residual: e.currentTarget.value })}></textarea>
			</label>
			<label class="block font-medium">
				{t.evidence}<textarea
					class="wm-field mt-2"
					rows="3"
					value={draft.evidence}
					oninput={(e) => update({ evidence: e.currentTarget.value })}></textarea>
			</label>
			<details>
				<summary class="wm-accent cursor-pointer font-semibold">{t.export}</summary><textarea
					readonly
					aria-label={t.export}
					class="wm-field mt-3 text-sm"
					rows="12"
					value={reflection}></textarea>
			</details>
			<p class="wm-muted text-sm">
				{$language === 'sv'
					? 'Anteckningar bevaras när du byter paradox eller språk på den här sidan. Om du lämnar eller laddar om sidan försvinner de. Kopiera det du vill spara.'
					: 'Notes remain while switching paradoxes or languages on this page. Leaving or reloading clears them. Copy anything you wish to keep.'}
			</p>
			<button
				type="button"
				class="wm-choice"
				onclick={() => update({ response: '', residual: '', evidence: '' })}
			>
				{t.reset}
			</button>
		</section>
		<p class="wm-accent px-4 pb-4 text-center italic">{t.footer}</p>
	</div>
</div>
