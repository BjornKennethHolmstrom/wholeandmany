<script lang="ts">
	import DeepLink from './DeepLink.svelte';
	import { language } from '../stores/language';
	import { discoveryText } from '../data/discovery-text';
	import { aggregate } from '../data/maps-model';
	import {
		nodes,
		networks,
		componentCount,
		type Network,
		type FurtherMoment
	} from '../data/discovery-model';

	let { active }: { active: FurtherMoment | null } = $props();
	let t = $derived(discoveryText[$language]);
	let heat = $state<'average' | 'details'>('average');
	let heatExplored = $state(false);
	let figure = $state<'neutral' | 'vase' | 'faces'>('neutral');
	let figureExplored = $state(false);
	let network = $state<Network>('ring');
	let networkExplored = $state(false);
	let naming = $state<'none' | 'leaf' | 'flame' | 'wave'>('none');
	let namingExplored = $state(false);
	const heatOptions = ['average', 'details'] as const;
	const figureOptions = ['neutral', 'vase', 'faces'] as const;
	const networkOptions = ['ring', 'triangles'] as const;
	const nameOptions = ['none', 'leaf', 'flame', 'wave'] as const;
	let regions = $derived(aggregate(heat === 'average' ? 'whole' : 'cells'));
	const destinations = {
		heat: 'maps',
		figure: 'observer',
		network: 'parts',
		naming: 'contemplate'
	} as const;
	const silhouette =
		'M98 18 C110 37 112 57 107 75 L103 85 L127 105 Q129 110 116 113 L109 116 Q122 121 116 126 Q121 131 111 135 Q122 149 108 156 L98 159 Q92 174 104 183 L73 222 H247 L216 183 Q228 174 222 159 L212 156 Q198 149 209 135 Q199 131 204 126 Q198 121 211 116 L204 113 Q191 110 193 105 L217 85 L213 75 C208 57 210 37 222 18 Z';
	let reflectionVisible = $derived(
		active === 'heat'
			? heatExplored
			: active === 'figure'
				? figureExplored
				: active === 'network'
					? networkExplored
					: namingExplored
	);
</script>

{#if active !== null}
	<div class="discovery-card" data-moment={active}>
		<div class="discovery-header">
			<p class="wm-eyebrow">{t.themes[active]}</p>
			<span class="discovery-time">{t.duration}</span>
		</div>
		<h2>{t.titles[active]}</h2>
		<p class="discovery-intro">{t[active].intro}</p>

		<div class="discovery-grid">
			<figure class="discovery-figure">
				{#if active === 'heat'}
					<svg viewBox="0 0 320 250" role="img" aria-labelledby="moment-visual-title">
						<title id="moment-visual-title">
							{heat === 'average' ? t.heat.averageDescription : t.heat.detailsDescription}
						</title>
						{#each regions as region (`${region.row}-${region.col}`)}
							<rect
								data-heat-region
								x={48 + region.col * 56 + 2}
								y={13 + region.row * 56 + 2}
								width={region.width * 56 - 4}
								height={region.height * 56 - 4}
								rx="5"
								fill={region.mean >= 30
									? 'var(--wm-distinction-tint)'
									: 'var(--wm-perspective-tint)'}
								stroke={region.mean >= 30 ? 'var(--wm-distinction)' : 'var(--wm-perspective)'}
								stroke-width={region.mean >= 30 ? 2.5 : 1}
							/>
							<text
								x={48 + (region.col + region.width / 2) * 56}
								y={13 + (region.row + region.height / 2) * 56}
								dominant-baseline="central"
								text-anchor="middle"
								fill="var(--wm-ink)"
								font-size={heat === 'average' ? 42 : 16}
							>
								{region.mean}°
							</text>
						{/each}
					</svg>
					<figcaption aria-live="polite">
						{heat === 'average' ? t.heat.averageDescription : t.heat.detailsDescription}
					</figcaption>
				{:else if active === 'figure'}
					<svg viewBox="0 0 320 250" role="img" aria-labelledby="moment-visual-title">
						<title id="moment-visual-title">{t.figure[`${figure}Description`]}</title>
						<rect
							x="12"
							y="18"
							width="296"
							height="204"
							rx="0"
							fill={figure === 'faces' ? 'var(--wm-perspective)' : 'var(--wm-paper)'}
							stroke="var(--wm-line)"
						/>
						<path
							data-figure-outline
							d={silhouette}
							fill={figure === 'faces'
								? 'var(--wm-paper)'
								: figure === 'vase'
									? 'var(--wm-distinction)'
									: 'var(--wm-ink)'}
							stroke="var(--wm-ink)"
							stroke-width="1"
						/>
					</svg>
					<figcaption aria-live="polite">{t.figure[`${figure}Description`]}</figcaption>
				{:else if active === 'network'}
					<svg viewBox="0 0 320 250" role="img" aria-labelledby="moment-visual-title">
						<title id="moment-visual-title">{t.network[`${network}Description`]}</title>
						{#each networks[network] as [a, b] (`${a}-${b}`)}
							<line
								data-network-edge
								x1={nodes[a].x}
								y1={nodes[a].y}
								x2={nodes[b].x}
								y2={nodes[b].y}
								stroke="var(--wm-relationship)"
								stroke-width="3"
								stroke-linecap="round"
							/>
						{/each}
						{#each nodes as node (node.id)}
							<circle
								data-network-point={node.id}
								cx={node.x}
								cy={node.y}
								r="9"
								fill="var(--wm-ink)"
							/>
						{/each}
					</svg>
					<div class="network-stats" aria-live="polite">
						<span><strong>{nodes.length}</strong>{t.network.points}</span>
						<span><strong>{networks[network].length}</strong>{t.network.links}</span>
						<span>
							<strong data-component-count>{componentCount(network)}</strong>{t.network.components}
						</span>
					</div>
					<figcaption aria-live="polite">{t.network[`${network}Description`]}</figcaption>
				{:else}
					<svg viewBox="0 0 320 250" role="img" aria-labelledby="moment-visual-title">
						<title id="moment-visual-title">{t.naming.description}</title>
						<path
							data-naming-shape
							d="M91 202 C34 119 144 121 203 32 C236 102 245 156 190 185 C153 204 111 192 91 202 Z"
							fill="var(--wm-relationship-tint)"
							stroke="var(--wm-relationship)"
							stroke-width="2"
						/>
						<path
							d="M91 202 C132 157 179 143 203 32"
							fill="none"
							stroke="var(--wm-relationship)"
							stroke-width="1.5"
						/>
						{#if naming !== 'none'}
							<text x="160" y="233" text-anchor="middle" fill="var(--wm-ink)" font-size="17">
								{t.naming[naming]}
							</text>
						{/if}
					</svg>
					<figcaption aria-live="polite">
						{naming === 'none'
							? t.naming.description
							: `${t.naming.description} ${t.naming[naming]}.`}
					</figcaption>
				{/if}
			</figure>
			<div class="discovery-controls">
				<p id="further-choices" class="discovery-label">{t[active].choose}</p>
				<div class="discovery-options" role="group" aria-labelledby="further-choices">
					{#if active === 'heat'}
						{#each heatOptions as option (option)}
							<button
								type="button"
								aria-pressed={heat === option}
								onclick={() => {
									heat = option;
									heatExplored = true;
								}}
							>
								{t.heat[option]}
							</button>
						{/each}
					{:else if active === 'figure'}
						{#each figureOptions as option (option)}
							<button
								type="button"
								aria-pressed={figure === option}
								onclick={() => {
									figure = option;
									figureExplored = true;
								}}
							>
								{t.figure[option]}
							</button>
						{/each}
					{:else if active === 'network'}
						{#each networkOptions as option (option)}
							<button
								type="button"
								aria-pressed={network === option}
								onclick={() => {
									network = option;
									networkExplored = true;
								}}
							>
								{t.network[option]}
							</button>
						{/each}
					{:else}
						{#each nameOptions as option (option)}
							<button
								type="button"
								aria-pressed={naming === option}
								onclick={() => {
									naming = option;
									namingExplored = true;
								}}
							>
								{t.naming[option]}
							</button>
						{/each}
					{/if}
				</div>
				<div class="discovery-reflection" aria-live="polite" aria-atomic="true">
					{#if reflectionVisible}
						<h3>{t[active].question}</h3>
						<p>{t[active].reflection}</p>
					{/if}
				</div>
				{#if active === 'heat' || active === 'figure' || active === 'naming'}
					<p class="discovery-caveat">{t[active].caveat}</p>
				{/if}
			</div>
		</div>
		<div class="discovery-footer">
			<DeepLink page={destinations[active]} class="wm-text-link">
				{t[active].link} <span aria-hidden="true">↗</span>
			</DeepLink>
			<a class="wm-text-link" href="#explore">{t.browse} <span aria-hidden="true">↓</span></a>
		</div>
	</div>
{/if}

<style>
	.discovery-card {
		background: var(--wm-surface);
		border: 1px solid var(--wm-closing-line);
		border-radius: 24px;
		padding: clamp(22px, 4vw, 44px);
	}
	.discovery-header {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 8px 18px;
	}
	.discovery-header .wm-eyebrow {
		margin-bottom: 12px;
	}
	.discovery-time {
		color: var(--wm-muted);
		font-size: 13px;
	}
	.discovery-intro {
		color: var(--wm-muted);
		max-width: 62ch;
		margin: 0 0 24px;
	}
	.discovery-grid {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		align-items: center;
		gap: clamp(20px, 4vw, 48px);
	}
	.discovery-figure {
		margin: 0;
		min-width: 0;
		padding: 16px;
		background: var(--wm-paper);
		border: 1px solid var(--wm-line);
		border-radius: 16px;
		text-align: center;
	}
	svg {
		display: block;
		width: 100%;
		max-width: 350px;
		height: auto;
		margin: 0 auto;
	}
	figcaption {
		color: var(--wm-muted);
		font-size: 14px;
		min-height: 3.4em;
		display: grid;
		place-items: center;
	}
	.discovery-controls {
		min-width: 0;
	}
	.discovery-label {
		margin: 0 0 10px;
		font-size: 14px;
		font-weight: 650;
		color: var(--wm-ink);
	}
	.discovery-options {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 8px;
	}
	button {
		border: 1px solid var(--wm-control-line);
		background: var(--wm-surface);
		color: var(--wm-ink);
		border-radius: 9px;
		font: inherit;
		font-size: 14px;
		line-height: 1.35;
		min-height: 48px;
		padding: 10px 8px;
		cursor: pointer;
		overflow-wrap: anywhere;
	}
	button:hover {
		background: var(--wm-surface-raised);
	}
	button[aria-pressed='true'] {
		background: var(--wm-button-bg);
		color: var(--wm-button-fg);
		border-color: var(--wm-button-bg);
	}
	.discovery-reflection {
		min-height: 116px;
		padding-top: 20px;
	}
	.discovery-reflection h3 {
		font-size: clamp(22px, 2.5vw, 27px);
		margin: 0 0 8px;
	}
	.discovery-reflection p,
	.discovery-caveat {
		color: var(--wm-muted);
		font-size: 15px;
		margin: 0;
	}
	.discovery-caveat {
		font-size: 13px;
		margin-top: 12px;
	}
	.network-stats {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 6px;
		margin-bottom: 12px;
	}
	.network-stats span {
		display: grid;
		gap: 2px;
		color: var(--wm-muted);
		font-size: 12px;
		overflow-wrap: anywhere;
	}
	.network-stats strong {
		color: var(--wm-ink);
		font-size: 22px;
	}
	.discovery-footer {
		border-top: 1px solid var(--wm-line);
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 14px 20px;
		padding-top: 20px;
		margin-top: 24px;
	}
	@media (max-width: 760px) {
		.discovery-grid {
			grid-template-columns: minmax(0, 1fr);
			gap: 20px;
		}
		.discovery-figure svg {
			max-width: 260px;
		}
		.discovery-reflection {
			min-height: 104px;
		}
	}
</style>
