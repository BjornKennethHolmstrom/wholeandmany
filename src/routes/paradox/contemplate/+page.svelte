<script lang="ts">
	import { onMount } from 'svelte';
	import { language } from '../../../lib/stores/language';
	import DeepLink from '../../../lib/components/DeepLink.svelte';
	import Seo from '../../../lib/components/Seo.svelte';
	import LabNav from '../../../lib/components/LabNav.svelte';
	import data from '../../../lib/data/paradox-explorations.json';
	let caseId = $state(data.en.contemplations[0].id);
	let steps: Record<string, number> = $state(
		Object.fromEntries(data.en.contemplations.map((c) => [c.id, 0]))
	);
	let notes: Record<string, string> = $state({});
	onMount(() => {
		const id = new URLSearchParams(window.location.search).get('case');
		if (id && data.en.contemplations.some((c) => c.id === id)) caseId = id;
	});
	let t = $derived(data[$language]);
	let current = $derived(t.contemplations.find((c) => c.id === caseId) ?? t.contemplations[0]);
	let step = $derived(steps[caseId]);
	let exportText = $derived(
		[
			current.title,
			...current.steps.map((text, i) => `${t.steps[i]}\n${text}`),
			t.reflection,
			notes[caseId] ?? ''
		].join('\n\n')
	);
	const related: Record<string, string> = {
		being: 'acceptance',
		self: 'unity',
		attachment: 'effort',
		love: 'belonging',
		finite: 'knowing',
		silence: 'order'
	};
	function go(n: number) {
		steps = { ...steps, [caseId]: Math.max(0, Math.min(5, n)) };
	}
	function updateNote(value: string) {
		notes = { ...notes, [caseId]: value };
	}
</script>

<Seo title={`${t.contemplate} | ${t.title} | Whole & Many`} description={t.conDesc} />
<div class="wm-wrap wm-experiment wm-paradox wm-contemplate">
	<div class="wm-experiment-body space-y-6">
		<header class="wm-panel wm-experiment-hero">
			<LabNav links={['paradox', 'navigate', 'interrelate', 'perspective', 'distinction']} />
			<h1 class="wm-accent mt-6 text-4xl font-bold tracking-tight">{t.contemplate}</h1>
			<p class="wm-accent mt-3 text-lg">{t.conDesc}</p>
			<p class="wm-muted mt-4 text-sm">{t.gentle}</p>
		</header>
		<section class="wm-panel">
			<h2 class="text-xl font-semibold">{t.choose}</h2>
			<div class="mt-4 grid gap-2 sm:grid-cols-2">
				{#each t.contemplations as item (item.id)}<button
						type="button"
						class="wm-choice"
						aria-pressed={caseId === item.id}
						onclick={() => (caseId = item.id)}
					>
						{item.title}
					</button>{/each}
			</div>
		</section>
		<section class="wm-panel text-center">
			<svg class="mx-auto h-28 w-48" viewBox="0 0 200 110" aria-hidden="true">
				{#each [0, 1, 2, 3, 4, 5] as i, ix (ix)}<ellipse
						cx="100"
						cy="55"
						rx="20"
						ry="48"
						transform={`rotate(${i * 30} 100 55)`}
						fill="none"
						stroke={i % 2 ? 'var(--wm-relationship)' : 'var(--wm-contemplation)'}
						stroke-width="1.3"
						opacity=".65"
					/>{/each}<circle cx="100" cy="55" r="5" fill="var(--wm-contemplation)" />
			</svg>
			<h2 class="wm-accent mt-2 text-3xl font-semibold">{current.title}</h2>
			<div class="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label={t.contemplate}>
				{#each t.steps as label, i (i)}<button
						type="button"
						class="wm-choice wm-step"
						aria-pressed={step === i}
						onclick={() => go(i)}
					>
						{label}
					</button>{/each}
			</div>
			<div class="flex min-h-[220px] flex-col justify-center py-8 sm:px-8" aria-live="polite">
				<p class="wm-accent text-xs font-semibold tracking-wider uppercase">
					{step + 1} / {t.steps.length} · {t.steps[step]}
				</p>
				<p class="paradox-ink mt-5 text-xl leading-relaxed">{current.steps[step]}</p>
			</div>
			<div class="wm-border flex items-center justify-between gap-3 border-t pt-4">
				<button type="button" class="wm-choice" disabled={step === 0} onclick={() => go(step - 1)}>
					← {t.back}
				</button>{#if step < 5}<button type="button" class="wm-choice" onclick={() => go(step + 1)}>
						{t.next} →
					</button>{:else}<p class="wm-accent text-sm italic">{t.complete}</p>{/if}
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
			<button type="button" class="wm-choice" onclick={() => updateNote('')}>{t.reset}</button>
		</section>
		<div class="text-center text-sm">
			<DeepLink page="interrelate" query={{ case: related[caseId] }} class="wm-accent underline">
				{t.bridge}: {t.interrelate} →
			</DeepLink>
			<p class="wm-muted mt-4">{t.notice}</p>
		</div>
	</div>
</div>
