<script lang="ts">
	import { onMount } from 'svelte';
	import { language } from '../../../lib/stores/language';
	import Seo from '../../../lib/components/Seo.svelte';
	import LabNav from '../../../lib/components/LabNav.svelte';
	import data from '../../../lib/data/parts-wholes.json';

	let caseId = $state('tree'),
		frameId = $state('leaf'),
		compareId = $state('none'),
		custom = $state<string[]>([]),
		notes = $state<Record<string, string>>({});
	let t = $derived(data[$language]);
	let current = $derived(t.cases.find((c) => c.id === caseId) ?? t.cases[0]);
	let frame = $derived(current.frames.find((f) => f.id === frameId) ?? current.frames[0]);
	let members = $derived(frameId === 'custom' ? custom : frame.members);
	let comparison = $derived(current.frames.find((f) => f.id === compareId));
	let other = $derived(comparison?.members ?? []);
	let connections = $derived(
		current.edges.map((e) => ({
			...e,
			from: current.nodes.find((n) => n.id === e.a)!,
			to: current.nodes.find((n) => n.id === e.b)!,
			kind:
				members.includes(e.a) && members.includes(e.b)
					? 'inside'
					: members.includes(e.a) || members.includes(e.b)
						? 'cross'
						: 'outside'
		}))
	);
	const kinds = ['inside', 'cross', 'outside'] as const;
	const regions = ['both', 'onlyA', 'onlyB', 'neither'] as const;
	let groups = $derived(
		current.nodes.map((n) => ({
			...n,
			region: members.includes(n.id)
				? other.includes(n.id)
					? 'both'
					: 'onlyA'
				: other.includes(n.id)
					? 'onlyB'
					: 'neither'
		}))
	);
	let reflection = $derived(
		[
			current.title,
			`${t.selected}: ${frameId === 'custom' ? t.custom : frame.title}`,
			current.nodes
				.filter((n) => members.includes(n.id))
				.map((n) => n.label)
				.join(', '),
			`${t.compared}: ${comparison?.title ?? t.none}`,
			...kinds.map(
				(k) =>
					`${t[k]}: ${connections
						.filter((e) => e.kind === k)
						.map((e) => `${e.from.label} — ${e.to.label} (${e.label})`)
						.join('; ')}`
			),
			current.prompt,
			notes[caseId] ?? ''
		].join('\n\n')
	);
	function start(id: string) {
		const c = data.en.cases.find((c) => c.id === id);
		if (!c) return;
		caseId = id;
		frameId = c.frames[0].id;
		compareId = 'none';
		custom = [];
	}
	function chooseFrame(id: string) {
		if (id === 'custom' && frameId !== 'custom') custom = [...members];
		frameId = id;
	}
	function toggle(id: string) {
		custom = custom.includes(id) ? custom.filter((n) => n !== id) : [...custom, id];
	}
	onMount(() => {
		const id = new URLSearchParams(window.location.search).get('case');
		if (id) start(id);
	});
</script>

<Seo title={`${t.title} | Distinction Lab | Whole & Many`} description={t.intro} />
<div class="wm-wrap wm-experiment wm-distinction">
	<div class="wm-experiment-body space-y-6">
		<header class="wm-panel wm-experiment-hero">
			<LabNav links={['distinction', 'experiments', 'canvas', 'paradox', 'perspective', 'maps']} />
			<h1 class="wm-accent mt-6 text-4xl font-bold">{t.title}</h1>
			<p class="mt-3 text-xl">{t.subtitle}</p>
			<p class="mt-4">{t.intro}</p>
		</header>
		<section class="wm-panel space-y-4">
			<h2 class="text-xl font-semibold">{t.choose}</h2>
			<div class="flex flex-wrap gap-2">
				{#each t.cases as c (c.id)}<button
						class="wm-choice"
						class:active={caseId === c.id}
						aria-pressed={caseId === c.id}
						onclick={() => {
							if (caseId !== c.id) start(c.id);
						}}
					>
						{c.title}
					</button>{/each}
			</div>
			<h2 class="text-2xl font-bold">{current.title}</h2>
			<p>{current.intro}</p>
		</section>
		<section class="wm-panel space-y-4">
			<div class="grid gap-4 sm:grid-cols-2">
				<label class="font-medium">
					{t.frame}<select
						class="wm-field mt-2"
						value={frameId}
						onchange={(e) => chooseFrame(e.currentTarget.value)}
					>
						{#each current.frames as f (f.id)}<option value={f.id}>{f.title}</option>{/each}<option
							value="custom"
						>
							{t.custom}
						</option>
					</select>
				</label><label class="font-medium">
					{t.compare}<select class="wm-field mt-2" bind:value={compareId}>
						<option value="none">{t.none}</option>{#each current.frames as f (f.id)}<option
								value={f.id}
							>
								{f.title}
							</option>{/each}
					</select>
				</label>
			</div>
			{#if frameId === 'custom'}<p>{t.customHint}</p>
				<fieldset class="flex flex-wrap gap-3">
					<legend class="mb-2 font-semibold">
						{t.members}
					</legend>{#each current.nodes as n (n.id)}<label class="flex items-center gap-2">
							<input
								type="checkbox"
								checked={custom.includes(n.id)}
								onchange={() => toggle(n.id)}
							/>{n.label}
						</label>{/each}
				</fieldset>{:else}<p>{frame.desc}</p>{/if}
			{#if comparison}<p class="wm-accent text-sm">{comparison.desc}</p>{/if}
			<svg viewBox="0 0 350 230" class="mx-auto w-full max-w-2xl" role="img" aria-label={t.legend}>
				{#each connections as e, ix (ix)}<line
						x1={e.from.x}
						y1={e.from.y}
						x2={e.to.x}
						y2={e.to.y}
						stroke={e.kind === 'inside'
							? 'var(--wm-relationship)'
							: e.kind === 'cross'
								? 'var(--wm-distinction)'
								: 'var(--wm-control-line)'}
						stroke-width={e.kind === 'outside' ? 1.5 : 2.5}
						stroke-dasharray={e.kind === 'cross' ? '5 4' : 'none'}
					/>{/each}
				{#each current.nodes as n (n.id)}{#if comparison && other.includes(n.id)}<rect
							x={n.x - 40}
							y={n.y - 22}
							width="80"
							height="44"
							rx="10"
							stroke="var(--wm-distinction)"
							stroke-dasharray="4 3"
							stroke-width="1.7"
							fill="none"
						/>{/if}<rect
						x={n.x - 35}
						y={n.y - 17}
						width="70"
						height="34"
						rx="8"
						fill={members.includes(n.id)
							? 'var(--wm-relationship-tint)'
							: 'var(--wm-surface-raised)'}
						stroke={members.includes(n.id) ? 'var(--wm-relationship)' : 'var(--wm-control-line)'}
						stroke-width={members.includes(n.id) ? 2.2 : 1}
					/><text x={n.x} y={n.y + 3.5} text-anchor="middle" font-size="9.5" fill="var(--wm-ink)">
						{n.label}
					</text>{/each}
			</svg>
			<p class="wm-muted text-sm">{t.legend}</p>
			<p class="wm-muted text-sm">{t.fixed}</p>
			{#if comparison}<h3 class="font-semibold">{t.compareHint}</h3>
				<div class="grid gap-2 sm:grid-cols-2">
					{#each regions as r, ix (ix)}<div class="wm-raised-bg rounded-lg p-3">
							<strong>{t[r]}</strong>
							<p>
								{groups
									.filter((n) => n.region === r)
									.map((n) => n.label)
									.join(', ') || '—'}
							</p>
						</div>{/each}
				</div>{/if}
		</section>
		<section class="wm-panel space-y-3" aria-live="polite">
			<h2 class="text-2xl font-semibold">{t.connections}</h2>
			{#each kinds as k, ix (ix)}<div class="wm-border rounded-lg border p-4">
					<h3 class="font-semibold">{t[k]} · {connections.filter((e) => e.kind === k).length}</h3>
					{#each connections.filter((e) => e.kind === k) as e, ix (ix)}<p class="mt-1 text-sm">
							{e.from.label} — {e.to.label} · {e.label}
						</p>{:else}<p class="mt-1 text-sm">{t.empty}</p>{/each}
				</div>{/each}
		</section>
		<section class="wm-panel space-y-4">
			<h2 class="text-2xl font-semibold">{t.question}</h2>
			<p>{current.prompt}</p>
			<label class="block font-medium">
				{t.notes}<textarea
					class="wm-field mt-2"
					rows="4"
					value={notes[caseId] ?? ''}
					oninput={(e) => (notes = { ...notes, [caseId]: e.currentTarget.value })}></textarea>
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
			<button
				class="wm-choice"
				onclick={() => {
					start(caseId);
					notes = { ...notes, [caseId]: '' };
				}}
			>
				{t.reset}
			</button>
		</section>
	</div>
</div>
