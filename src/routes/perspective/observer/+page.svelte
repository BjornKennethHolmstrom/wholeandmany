<script lang="ts">
	import { onMount } from 'svelte';
	import { language } from '../../../lib/stores/language';
	import Seo from '../../../lib/components/Seo.svelte';
	import { pages } from '../../../lib/routes';
	import LabNav from '../../../lib/components/LabNav.svelte';
	import data from '../../../lib/data/observer-observed.json';
	import {
		cubes,
		intervals,
		counts,
		temperatures,
		observe
	} from '../../../lib/data/observer-model';

	let caseId = $state('viewpoint');
	let selections: Record<string, string[]> = $state({
		viewpoint: ['front', 'side'],
		sampling: ['early', 'late'],
		instrument: ['fine', 'unit']
	});
	let notes: Record<string, string> = $state({});
	let reveals: Record<string, boolean> = $state({});
	let t = $derived(data[$language]);
	let current = $derived(t.cases.find((c) => c.id === caseId) ?? t.cases[0]);
	let modes = $derived(selections[caseId]);
	let reports = $derived(modes.map((mode) => observe(caseId, mode)));
	let reference = $derived(!!reveals[caseId]);
	let locale = $derived($language === 'sv' ? 'sv-SE' : 'en-GB');
	let reflection = $derived(
		[
			current.title,
			...reports.map(
				(r, i) =>
					`${i === 0 ? t.first : t.second}: ${current.modes.find((m) => m.id === modes[i])?.label}\n${caseId === 'viewpoint' ? r.grid.map((v, j) => (j % 3 === 0 && j > 0 ? '\n' : '') + (v ? '■' : '□')).join('') + '\n' + t.occupied + ': ' + r.occupied : r.values.map((v, j) => `${caseId === 'sampling' ? intervals[j] : j + 1}: ${v === null ? t.notObserved : v}`).join('\n')}`
			),
			current.prompt,
			notes[caseId] ?? ''
		].join('\n\n')
	);
	function choose(i: number, mode: string) {
		selections = {
			...selections,
			[caseId]: selections[caseId].map((v, j) => (i === j ? mode : v))
		};
	}
	function reset() {
		selections = {
			...selections,
			[caseId]: data.en.cases
				.find((c) => c.id === caseId)!
				.modes.slice(0, 2)
				.map((m) => m.id)
		};
		notes = { ...notes, [caseId]: '' };
		reveals = { ...reveals, [caseId]: false };
	}
	onMount(() => {
		const id = new URLSearchParams(window.location.search).get('case');
		if (id && data.en.cases.some((c) => c.id === id)) caseId = id;
	});
</script>

<Seo
	title={`${t.title} | ${pages.perspective.label[$language]} | Whole & Many`}
	description={t.intro}
/>
<div class="wm-wrap wm-experiment wm-perspective">
	<div class="wm-experiment-body space-y-6">
		<header class="wm-panel wm-experiment-hero">
			<LabNav links={['perspective', 'dilemmas', 'distinction', 'paradox']} />
			<h1 class="wm-accent mt-6 text-4xl font-bold">{t.title}</h1>
			<p class="mt-3 text-xl">{t.subtitle}</p>
			<p class="mt-4">{t.intro}</p>
			<p class="wm-muted mt-4 text-sm">{t.notice}</p>
		</header>
		<section class="wm-panel space-y-4">
			<h2 class="text-xl font-semibold">{t.choose}</h2>
			<div class="flex flex-wrap gap-2">
				{#each t.cases as c (c.id)}<button
						type="button"
						class="wm-choice"
						aria-pressed={caseId === c.id}
						onclick={() => (caseId = c.id)}
					>
						{c.title}
					</button>{/each}
			</div>
			<p class="wm-accent text-sm font-semibold">{current.tag}</p>
			<h2 class="text-2xl font-bold">{current.title}</h2>
			<p>{current.intro}</p>
		</section>
		<section class="grid gap-4 sm:grid-cols-2" aria-label={t.report}>
			{#each reports as r, i (i)}
				<article class="wm-panel min-w-0 space-y-4">
					<label class="block font-semibold">
						{i === 0 ? t.first : t.second}<select
							class="wm-field mt-2"
							value={modes[i]}
							onchange={(e) => choose(i, e.currentTarget.value)}
						>
							{#each current.modes as m (m.id)}<option value={m.id}>{m.label}</option>{/each}
						</select>
					</label>
					<div aria-live="polite" class="space-y-3">
						{#if caseId === 'viewpoint'}
							<div
								class="mx-auto grid max-w-[12rem] grid-cols-3 gap-1"
								role="img"
								aria-label={`${t.occupied}: ${r.occupied}; ${r.grid.map((v, j) => (j % 3 === 0 && j > 0 ? '; ' : '') + (v ? '■' : '□')).join('')}`}
							>
								{#each r.grid as v, ix (ix)}<div
										class="aspect-square rounded border"
										style:background={v
											? i === 0
												? 'var(--wm-perspective)'
												: 'var(--wm-relationship)'
											: 'var(--wm-surface-raised)'}
										style:border-color={v
											? i === 0
												? 'var(--wm-perspective)'
												: 'var(--wm-relationship)'
											: 'var(--wm-control-line)'}
									></div>{/each}
							</div>
							<p class="text-center font-semibold">{t.occupied}: {r.occupied}</p>
							<p class="wm-muted text-sm">{t.projectionKey}</p>
						{:else}
							<table class="w-full text-sm">
								<thead>
									<tr class="wm-border border-b text-left">
										<th class="py-2">{caseId === 'sampling' ? t.interval : t.reading}</th><th
											class="py-2 text-right"
										>
											{t.report}
										</th>
									</tr>
								</thead><tbody>
									{#each r.values as v, j (j)}<tr class="wm-border border-b">
											<td class="py-2">{caseId === 'sampling' ? intervals[j] : j + 1}</td><td
												class="py-2 text-right"
												class:wm-threshold={caseId === 'instrument' && v !== null && v >= 20.5}
											>
												{v === null
													? '—'
													: v.toLocaleString(locale, { maximumFractionDigits: 1 })}{caseId ===
												'instrument'
													? ' °C'
													: ''}{#if v === null}<span class="sr-only">{t.notObserved}</span>{/if}
											</td>
										</tr>{/each}
								</tbody>
							</table>
							{#if caseId === 'sampling'}<p>{t.samples}: <strong>{r.samples}/8</strong></p>
								<p>
									{t.mean}:
									<strong>
										{r.mean === null
											? '—'
											: r.mean.toLocaleString(locale, { maximumFractionDigits: 1 })}
									</strong>
								</p>
								<p class="wm-muted text-sm">{t.sampleKey}</p>{:else}<p>
									{t.above}: <strong>{r.above}/{temperatures.length}</strong>
								</p>
								<p class="wm-muted text-sm">{t.instrumentKey}</p>{/if}
						{/if}
					</div>
				</article>
			{/each}
		</section>
		<section class="wm-panel space-y-4">
			<h2 class="text-xl font-semibold">{t.difference}</h2>
			<p>{current.insight}</p>
			<button
				type="button"
				class="wm-choice"
				aria-expanded={reference}
				onclick={() => (reveals = { ...reveals, [caseId]: !reference })}
			>
				{reference ? t.hideReference : t.reference}
			</button>
			{#if reference}<div class="wm-reference space-y-2">
					<h3 class="font-semibold">{t.known}</h3>
					{#if caseId === 'viewpoint'}<p>{t.cubeCount}: <strong>{cubes.length}</strong></p>
						<p>{t.coordinateKey}</p>
						<p class="font-mono text-sm break-words">
							{cubes.map((c) => `(${c.join(', ')})`).join(' · ')}
						</p>{:else if caseId === 'sampling'}<p>{t.referenceSample}</p>
						<ul class="grid gap-1 text-sm sm:grid-cols-2">
							{#each counts as n, j (j)}<li>{intervals[j]}: <strong>{n}</strong></li>{/each}
						</ul>
						<p>
							{t.mean}:
							<strong>
								{(counts.reduce((a, b) => a + b, 0) / counts.length).toLocaleString(locale, {
									maximumFractionDigits: 1
								})}
							</strong>
						</p>{:else}<p>{t.referenceMeasure}</p>
						<p>
							{temperatures
								.map((n) => n.toLocaleString(locale, { minimumFractionDigits: 1 }))
								.join(' · ')} °C
						</p>
						<p>
							{t.above}:
							<strong>{temperatures.filter((n) => n >= 20.5).length}/{temperatures.length}</strong>
						</p>{/if}
				</div>{/if}
		</section>
		<section class="wm-panel space-y-4">
			<h2 class="text-2xl font-semibold">{t.question}</h2>
			<p>{current.prompt}</p>
			<label class="block font-medium">
				{t.notes}<textarea
					class="wm-field mt-2"
					rows={4}
					value={notes[caseId] ?? ''}
					oninput={(e) => (notes = { ...notes, [caseId]: e.currentTarget.value })}></textarea>
			</label>
			<p class="wm-muted text-sm">{t.privacy}</p>
			<details>
				<summary class="wm-accent cursor-pointer font-semibold">{t.export}</summary><textarea
					readonly
					class="wm-field mt-2"
					rows={10}
					aria-label={t.export}
					value={reflection}></textarea>
			</details>
			<button type="button" class="wm-choice" onclick={reset}>{t.reset}</button>
		</section>
	</div>
</div>
