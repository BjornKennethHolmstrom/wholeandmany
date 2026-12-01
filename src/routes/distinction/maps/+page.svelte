<script lang="ts">
	import { onMount } from 'svelte';
	import { language } from '../../../lib/stores/language';
	import Seo from '../../../lib/components/Seo.svelte';
	import LabNav from '../../../lib/components/LabNav.svelte';
	import { mapsText } from '../../../lib/data/maps-reality';
	import {
		townFeatures,
		visibleFeatures,
		temperatures,
		aggregate,
		routes,
		rankRoutes,
		type Layer,
		type Partition,
		type Metric
	} from '../../../lib/data/maps-model';
	type Case = 'layers' | 'aggregate' | 'routes';
	const cases: Case[] = ['layers', 'aggregate', 'routes'];
	const layerIds: Layer[] = ['daily', 'water', 'access'];
	const partitionIds: Partition[] = ['cells', 'quadrants', 'rows', 'columns', 'whole'];
	const metrics: Metric[] = ['distance', 'minutes'];
	let caseId = $state<Case>('layers'),
		layer = $state<Layer>('daily'),
		reveal = $state(false),
		partition = $state<Partition>('cells'),
		individual = $state(false),
		metric = $state<Metric>('distance'),
		stepFree = $state(false);
	let notes = $state<Record<Case, string>>({ layers: '', aggregate: '', routes: '' });
	let t = $derived(mapsText[$language]);
	let active = $derived(t.cases.find((c) => c.id === caseId)!);
	let selected = $derived(visibleFeatures(layer, false));
	let omitted = $derived(townFeatures.filter((f) => !selected.some((s) => s.id === f.id)));
	let displayed = $derived(visibleFeatures(layer, reveal));
	let groups = $derived(aggregate(partition));
	let flagged = $derived(groups.filter((g) => g.mean >= 30));
	let hot = $derived(temperatures.filter((v) => v >= 30).length);
	let missed = $derived(hot - flagged.reduce((s, g) => s + g.hot, 0));
	let covered = $derived(flagged.reduce((s, g) => s + g.count, 0));
	let ranked = $derived(rankRoutes(metric, stepFree));
	let best = $derived(ranked[0]);
	let prompt = $derived(
		caseId === 'layers'
			? t.layers.prompt
			: caseId === 'aggregate'
				? t.aggregation.prompt
				: t.route.prompt
	);
	function format(n: number) {
		return new Intl.NumberFormat($language === 'sv' ? 'sv-SE' : 'en-GB', {
			maximumFractionDigits: 2
		}).format(n);
	}
	let reflection = $derived(
		[
			t.title,
			active.title,
			caseId === 'layers'
				? [
						t.layers.options[layer],
						`${t.layers.shown}: ${selected.map((f) => t.features[f.id]).join(', ')}`,
						`${t.layers.hidden}: ${omitted.map((f) => t.features[f.id]).join(', ')}`
					].join('\n')
				: caseId === 'aggregate'
					? [
							t.aggregation.options[partition],
							`${t.aggregation.hot}: ${hot}`,
							`${t.aggregation.flagged}: ${flagged.length}`,
							`${t.aggregation.covered}: ${covered}`,
							`${t.aggregation.missed}: ${missed}`
						].join('\n')
					: [
							t.route[metric],
							`${t.route.stepFree}: ${stepFree ? ($language === 'sv' ? 'Ja' : 'Yes') : $language === 'sv' ? 'Nej' : 'No'}`,
							`${t.route.preferred}: ${t.route.paths[best.id]}`
						].join('\n'),
			prompt,
			notes[caseId]
		].join('\n\n')
	);
	function reset() {
		if (caseId === 'layers') {
			layer = 'daily';
			reveal = false;
		} else if (caseId === 'aggregate') {
			partition = 'cells';
			individual = false;
		} else {
			metric = 'distance';
			stepFree = false;
		}
		notes[caseId] = '';
	}
	onMount(() => {
		const id = new URLSearchParams(location.search).get('case');
		if (cases.includes(id as Case)) caseId = id as Case;
	});
</script>

<Seo title={`${t.title} | ${t.lab} | Whole & Many`} description={t.intro} />
<div class="wm-wrap wm-experiment wm-distinction">
	<div class="wm-experiment-body space-y-6">
		<header class="wm-panel wm-experiment-hero">
			<LabNav links={['distinction', 'experiments', 'canvas', 'parts', 'perspective', 'paradox']} />
			<h1 class="wm-accent mt-6 font-bold">{t.title}</h1>
			<p class="mt-3 text-xl">{t.subtitle}</p>
			<p class="mt-4">{t.intro}</p>
			<p class="wm-muted mt-3 text-sm">{t.model}</p>
		</header>
		<section class="wm-panel space-y-4">
			<h2>{t.choose}</h2>
			<div class="flex flex-wrap gap-2">
				{#each t.cases as c (c.id)}<button
						class="wm-choice"
						aria-pressed={caseId === c.id}
						onclick={() => (caseId = c.id)}
					>
						{c.title}
					</button>{/each}
			</div>
		</section>
		<section class="wm-panel space-y-5">
			<h2>{active.title}</h2>
			{#if caseId === 'layers'}
				<p>{t.layers.intro}</p>
				<label class="block font-medium">
					{t.layers.label}<select
						class="wm-field mt-2"
						value={layer}
						onchange={(e) => (layer = e.currentTarget.value as Layer)}
					>
						{#each layerIds as id, ix (ix)}<option value={id} selected={id === layer}>
								{t.layers.options[id]}
							</option>{/each}
					</select>
				</label>
				<p>{t.layers.descriptions[layer]}</p>
				<label class="flex items-center gap-2">
					<input type="checkbox" bind:checked={reveal} />{t.layers.reveal}
				</label>
				<svg viewBox="0 0 350 245" class="map-figure" role="img" aria-label={active.title}>
					<rect
						x="5"
						y="5"
						width="340"
						height="235"
						rx="12"
						fill="var(--wm-surface-raised)"
						stroke="var(--wm-line)"
					/>
					<path
						d="M5 130 C70 102 110 167 177 143 S275 105 345 160"
						fill="none"
						stroke="var(--wm-perspective)"
						stroke-width="15"
						opacity=".55"
					/>
					<path
						d="M78 15 V230 M177 15 V230 M275 15 V230 M15 65 H335 M15 192 H335"
						fill="none"
						stroke="var(--wm-control-line)"
						stroke-width="3"
						opacity=".55"
					/>
					{#each displayed as f (f.id)}
						<g opacity={selected.some((s) => s.id === f.id) ? 1 : 0.75}>
							<circle
								cx={f.x}
								cy={f.y}
								r="9"
								fill={selected.some((s) => s.id === f.id)
									? 'var(--wm-distinction-tint)'
									: 'var(--wm-surface)'}
								stroke="var(--wm-distinction)"
								stroke-width="2"
								stroke-dasharray={selected.some((s) => s.id === f.id) ? 'none' : '3 2'}
							/><text
								x={f.x}
								y={f.y + 22}
								text-anchor="middle"
								font-size="11"
								fill="var(--wm-ink)"
								paint-order="stroke"
								stroke="var(--wm-surface-raised)"
								stroke-width="3"
							>
								{t.features[f.id]}
							</text>
						</g>
					{/each}
				</svg>
				{#if reveal}<p class="wm-muted text-sm">{t.layers.omittedLegend}</p>{/if}
				<div class="grid gap-3 sm:grid-cols-2" aria-live="polite">
					<div class="map-summary">
						<h3>{t.layers.shown} · {selected.length}</h3>
						<p>{selected.map((f) => t.features[f.id]).join(', ')}</p>
					</div>
					<div class="map-summary">
						<h3>{t.layers.hidden} · {omitted.length}</h3>
						{#if reveal}<p>{omitted.map((f) => t.features[f.id]).join(', ')}</p>{:else}<p
								class="wm-muted"
							>
								—
							</p>{/if}
					</div>
				</div>
				<p class="wm-muted text-sm">{t.layers.caveat}</p>
			{:else if caseId === 'aggregate'}
				<p>{t.aggregation.intro}</p>
				<label class="block font-medium">
					{t.aggregation.label}<select
						class="wm-field mt-2"
						value={partition}
						onchange={(e) => (partition = e.currentTarget.value as Partition)}
					>
						{#each partitionIds as id, ix (ix)}<option value={id} selected={id === partition}>
								{t.aggregation.options[id]}
							</option>{/each}
					</select>
				</label>
				<label class="flex items-center gap-2">
					<input type="checkbox" bind:checked={individual} />{t.aggregation.individual}
				</label>
				<div class="map-grids">
					<div>
						<h3 class="text-center">{t.aggregation.avg}</h3>
						<div class="heat-grid" role="group" aria-label={t.aggregation.avg}>
							{#each groups as g, ix (ix)}<div
									class="heat-cell"
									class:hot={g.mean >= 30}
									style:grid-row={`${g.row + 1} / span ${g.height}`}
									style:grid-column={`${g.col + 1} / span ${g.width}`}
								>
									{format(g.mean)}°
								</div>{/each}
						</div>
					</div>
					{#if individual}<div>
							<h3 class="text-center">{t.aggregation.options.cells}</h3>
							<div class="heat-grid" role="group" aria-label={t.aggregation.options.cells}>
								{#each temperatures as v, ix (ix)}<div class="heat-cell" class:hot={v >= 30}>
										{v}°
									</div>{/each}
							</div>
						</div>{/if}
				</div>
				<p class="wm-muted text-sm">{t.aggregation.threshold}. {t.aggregation.legend}</p>
				<div class="grid grid-cols-2 gap-3" aria-live="polite">
					{#each [{ label: t.aggregation.hot, value: hot }, { label: t.aggregation.flagged, value: flagged.length }, { label: t.aggregation.covered, value: covered }, { label: t.aggregation.missed, value: missed }] as stat, ix (ix)}<div
							class="map-summary"
						>
							<strong class="block text-3xl">{stat.value}</strong><span class="text-sm">
								{stat.label}
							</span>
						</div>{/each}
				</div>
				<p class="wm-muted text-sm">{t.aggregation.caveat}</p>
			{:else}
				<p>{t.route.intro}</p>
				<fieldset>
					<legend class="mb-2 font-medium">{t.route.metric}</legend>
					<div class="flex flex-wrap gap-2">
						{#each metrics as m, ix (ix)}<button
								class="wm-choice"
								aria-pressed={metric === m}
								onclick={() => (metric = m)}
							>
								{t.route[m]}
							</button>{/each}
					</div>
				</fieldset>
				<label class="flex items-center gap-2">
					<input type="checkbox" bind:checked={stepFree} />{t.route.stepFree}
				</label>
				<svg viewBox="0 0 360 265" class="map-figure" role="img" aria-label={active.title}>
					{#each routes as r (r.id)}<polyline
							points={r.points}
							fill="none"
							stroke={r.id === best.id ? 'var(--wm-relationship)' : 'var(--wm-control-line)'}
							stroke-width={r.id === best.id ? 5 : 2.5}
							stroke-dasharray={stepFree && !r.stepFree ? '5 5' : 'none'}
							stroke-linecap="round"
							stroke-linejoin="round"
						/>{/each}
					{#each routes as r, i (r.id)}<text
							x="180"
							y={[53, 13, 232][i]}
							text-anchor="middle"
							font-size="12"
							font-weight={best.id === r.id ? '700' : '400'}
							fill="var(--wm-ink)"
						>
							{t.route.paths[r.id]}
						</text>{/each}
					<circle
						cx="28"
						cy="126"
						r="8"
						fill="var(--wm-surface)"
						stroke="var(--wm-ink)"
						stroke-width="2"
					/><circle
						cx="332"
						cy="126"
						r="8"
						fill="var(--wm-surface)"
						stroke="var(--wm-ink)"
						stroke-width="2"
					/>
					<text x="8" y="148" text-anchor="start" font-size="11" fill="var(--wm-ink)">
						{t.route.home}
					</text><text x="352" y="148" text-anchor="end" font-size="11" fill="var(--wm-ink)">
						{t.route.library}
					</text>
				</svg>
				<div class="wm-reference" aria-live="polite">
					<strong>{t.route.preferred}: {t.route.paths[best.id]}</strong>
					<p>{format(best.distance)} km · {best.minutes} min</p>
				</div>
				<div class="grid gap-2">
					{#each routes as r (r.id)}<div class="map-summary">
							<strong>{t.route.paths[r.id]}</strong>
							<p>
								{format(r.distance)} km · {r.minutes} min · {r.stepFree
									? t.route.noSteps
									: $language === 'sv'
										? 'Trappor'
										: 'Steps'}
							</p>
							<p class="wm-muted text-sm">
								{stepFree && !r.stepFree ? t.route.excluded : t.route.eligible}
							</p>
						</div>{/each}
				</div>
				<p class="wm-muted text-sm">{t.route.caveat}</p>
			{/if}
		</section>
		<section class="wm-panel space-y-4">
			<h2>{t.question}</h2>
			<p>{prompt}</p>
			<label class="block font-medium">
				{t.notes}<textarea class="wm-field mt-2" rows="4" bind:value={notes[caseId]}></textarea>
			</label>
			<p class="wm-muted text-sm">{t.privacy}</p>
			<details>
				<summary class="wm-accent cursor-pointer font-semibold">{t.export}</summary><textarea
					readonly
					class="wm-field mt-2"
					rows="10"
					aria-label={t.export}
					value={reflection}></textarea>
			</details>
			<button class="wm-choice" onclick={reset}>{t.reset}</button>
		</section>
	</div>
</div>

<style>
	.map-figure {
		display: block;
		width: 100%;
		max-width: 620px;
		margin-inline: auto;
	}
	.map-summary {
		background: var(--wm-surface-raised);
		border: 1px solid var(--wm-line);
		border-radius: 12px;
		padding: 14px;
		min-width: 0;
	}
	.map-summary h3 {
		font-size: 1rem;
		margin-bottom: 0.3rem;
	}
	.map-grids {
		display: flex;
		flex-wrap: wrap;
		gap: 24px;
		justify-content: center;
	}
	.map-grids > div {
		flex: 1 1 235px;
		max-width: 360px;
		min-width: 0;
	}
	.heat-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		grid-template-rows: repeat(4, minmax(0, 1fr));
		aspect-ratio: 1;
		gap: 4px;
	}
	.heat-cell {
		display: grid;
		place-items: center;
		min-width: 0;
		background: var(--wm-perspective-tint);
		color: var(--wm-ink);
		border: 1px solid var(--wm-control-line);
		border-radius: 5px;
		font-weight: 600;
	}
	.heat-cell.hot {
		background: var(--wm-distinction-tint);
		border: 3px solid var(--wm-distinction);
	}
</style>
