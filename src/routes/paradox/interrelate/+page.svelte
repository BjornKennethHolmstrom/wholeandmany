<script lang="ts">
	import { onMount } from 'svelte';
	import { language } from '../../../lib/stores/language';
	import DeepLink from '../../../lib/components/DeepLink.svelte';
	import Seo from '../../../lib/components/Seo.svelte';
	import LabNav from '../../../lib/components/LabNav.svelte';
	import data from '../../../lib/data/paradox-explorations.json';
	type Mode = 'enable' | 'undermine' | 'emerge';
	let caseId = $state(data.en.relations[0].id);
	let modes: Record<string, Mode> = $state(
		Object.fromEntries(data.en.relations.map((c) => [c.id, 'enable']))
	);
	let notes: Record<string, string> = $state({});
	onMount(() => {
		const id = new URLSearchParams(window.location.search).get('case');
		if (id && data.en.relations.some((c) => c.id === id)) caseId = id;
	});
	let t = $derived(data[$language]);
	let current = $derived(t.relations.find((c) => c.id === caseId) ?? t.relations[0]);
	let mode = $derived(modes[caseId]);
	let modesList = $derived([
		{ id: 'enable' as Mode, label: t.enable },
		{ id: 'undermine' as Mode, label: t.undermine },
		{ id: 'emerge' as Mode, label: t.emerge }
	]);
	let exportText = $derived(
		[
			current.title,
			t.enable,
			current.ab,
			current.ba,
			t.undermine,
			current.lossA,
			current.lossB,
			t.emerge,
			current.emergence,
			t.limit,
			current.limitText,
			t.question,
			current.prompt,
			t.reflection,
			notes[caseId] ?? ''
		].join('\n\n')
	);
	const contemplationLinks: Record<string, string> = {
		belonging: 'self',
		acceptance: 'being',
		unity: 'self',
		knowing: 'finite',
		effort: 'attachment',
		order: 'silence'
	};
	function updateNote(value: string) {
		notes = { ...notes, [caseId]: value };
	}
</script>

<Seo title={`${t.interrelate} | ${t.title} | Whole & Many`} description={t.relDesc} />
<div class="wm-wrap wm-experiment wm-paradox">
	<div class="wm-experiment-body space-y-6">
		<header class="wm-panel wm-experiment-hero">
			<LabNav
				links={[
					'paradox',
					{ page: 'navigate', query: { case: caseId } },
					'contemplate',
					'perspective',
					'distinction'
				]}
			/>
			<h1 class="wm-accent mt-6 text-4xl font-bold tracking-tight">{t.interrelate}</h1>
			<p class="wm-accent mt-3 text-lg">{t.relDesc}</p>
			<p class="wm-muted mt-4 text-sm">{t.notice}</p>
		</header>
		<section class="wm-panel">
			<h2 class="text-xl font-semibold">{t.choose}</h2>
			<div class="mt-4 grid gap-2 sm:grid-cols-2">
				{#each t.relations as item (item.id)}<button
						type="button"
						class="wm-choice"
						aria-pressed={item.id === caseId}
						onclick={() => (caseId = item.id)}
					>
						{item.title}
					</button>{/each}
			</div>
		</section>
		<section class="wm-panel" aria-label={current.title}>
			<h2 class="wm-accent text-2xl font-semibold">{current.title}</h2>
			<div class="mt-4 flex flex-wrap gap-2" role="group" aria-label={t.mode}>
				{#each modesList as item (item.id)}<button
						type="button"
						class="wm-choice"
						aria-pressed={mode === item.id}
						onclick={() => (modes = { ...modes, [caseId]: item.id })}
					>
						{item.label}
					</button>{/each}
			</div>
			<svg class="mx-auto mt-4 w-full max-w-lg" viewBox="0 0 360 190" aria-hidden="true">
				<circle
					cx="91"
					cy="89"
					r="61"
					fill="var(--wm-perspective-tint)"
					stroke="var(--wm-perspective)"
					stroke-width="1.7"
				/><circle
					cx="269"
					cy="89"
					r="61"
					fill="var(--wm-relationship-tint)"
					stroke="var(--wm-relationship)"
					stroke-width="1.7"
				/>
				{#if mode === 'enable'}<path
						d="M127 39 Q180 -1 233 39 M221 36 L233 39 L229 27"
						stroke="var(--wm-perspective)"
						stroke-width="2.5"
						fill="none"
					/><path
						d="M233 139 Q180 179 127 139 M139 142 L127 139 L131 151"
						stroke="var(--wm-relationship)"
						stroke-width="2.5"
						fill="none"
					/>
				{:else if mode === 'undermine'}<path
						d="M154 75 L166 86 L176 72 L186 106 L195 91 L206 102"
						stroke="var(--wm-distinction)"
						stroke-width="2.5"
						fill="none"
					/><path
						d="M154 116 H206"
						stroke="var(--wm-distinction)"
						stroke-dasharray="3 4"
						stroke-width="1.5"
					/>
				{:else}<path
						d="M91 150 Q91 176 164 174 M269 150 Q269 176 196 174"
						fill="none"
						stroke="var(--wm-contemplation)"
						stroke-width="1.5"
					/><circle
						cx="180"
						cy="174"
						r="13"
						fill="var(--wm-closing)"
						stroke="var(--wm-contemplation)"
						stroke-width="2"
					/><circle cx="180" cy="174" r="4" fill="var(--wm-contemplation)" />{/if}
				<text
					x="91"
					y="94"
					text-anchor="middle"
					font-size="11"
					font-weight="600"
					fill="var(--wm-perspective)"
				>
					{current.poles[0]}
				</text><text
					x="269"
					y="94"
					text-anchor="middle"
					font-size="11"
					font-weight="600"
					fill="var(--wm-relationship)"
				>
					{current.poles[1]}
				</text>
			</svg>
			<div class="mt-4 space-y-3" aria-live="polite">
				{#if mode === 'enable' || mode === 'undermine'}
					<div class="paradox-tint-blue wm-border rounded-xl border p-4">
						<h3 class="wm-accent font-semibold">{current.poles[0]} → {current.poles[1]}</h3>
						<p class="paradox-ink mt-1">{mode === 'enable' ? current.ab : current.lossA}</p>
					</div>
					<div class="paradox-tint-green wm-border rounded-xl border p-4">
						<h3 class="wm-accent font-semibold">{current.poles[1]} → {current.poles[0]}</h3>
						<p class="paradox-ink mt-1">{mode === 'enable' ? current.ba : current.lossB}</p>
					</div>
				{:else}<div class="paradox-tint-violet wm-border rounded-xl border p-4">
						<h3 class="wm-accent font-semibold">{t.emerge}</h3>
						<p class="paradox-ink mt-1">{current.emergence}</p>
					</div>{/if}
			</div>
			<div class="paradox-tint-gold wm-border mt-4 rounded-xl border p-4">
				<h3 class="wm-accent font-semibold">{t.limit}</h3>
				<p class="wm-accent mt-1">{current.limitText}</p>
			</div>
			<p class="wm-accent mt-5 text-sm font-medium">{t.question}</p>
			<p class="paradox-ink mt-1 text-xl italic">{current.prompt}</p>
			<div class="wm-accent mt-5 flex flex-wrap gap-4 text-sm">
				<DeepLink page="navigate" query={{ case: caseId }} class="underline">
					{t.practical} →
				</DeepLink>{#if contemplationLinks[caseId]}<DeepLink
						page="contemplate"
						query={{ case: contemplationLinks[caseId] }}
						class="underline"
					>
						{t.contemplate} →
					</DeepLink>{/if}
			</div>
		</section>
		<section class="wm-panel space-y-4">
			<label class="block font-medium">
				{t.reflection}<textarea
					class="wm-field mt-2"
					rows="4"
					value={notes[caseId] ?? ''}
					oninput={(e) => updateNote(e.currentTarget.value)}></textarea>
			</label>
			<details>
				<summary class="wm-accent cursor-pointer font-medium">{t.export}</summary><textarea
					class="wm-field mt-2"
					readonly
					aria-label={t.export}
					rows="12"
					value={exportText}></textarea>
			</details>
			<p class="wm-muted text-sm">{t.privacy}</p>
			<button class="wm-choice" type="button" onclick={() => updateNote('')}>{t.reset}</button>
		</section>
	</div>
</div>
