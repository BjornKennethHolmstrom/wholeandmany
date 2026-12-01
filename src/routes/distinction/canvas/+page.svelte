<script lang="ts">
	import { untrack } from 'svelte';
	import { language, type Language } from '../../../lib/stores/language';
	import Seo from '../../../lib/components/Seo.svelte';
	import { pages } from '../../../lib/routes';
	import LabNav from '../../../lib/components/LabNav.svelte';
	import data from '../../../lib/data/distinction-lab.json';
	import {
		makeCanvas,
		translateCanvas,
		reconsider,
		compareCanvases,
		region,
		regions,
		judgments,
		type Canvas,
		type Example,
		type Judgment
	} from '../../../lib/data/canvas-model';

	let nextId = 0;
	const newId = () => ++nextId;
	const blank = (): Example => ({ id: newId(), text: '', a: '?', b: '?', preset: null });
	let preset = $state('work');
	let canvas = $state(untrack(() => makeCanvas('work', $language, newId)));
	let saved = $state<Canvas | null>(null);
	let note = $state('');
	let shownLanguage: Language = untrack(() => $language);

	// Switching language re-renders unmodified preset text only; user-written text,
	// judgments and the saved baseline's contents are kept (the baseline is translated the same way).
	$effect(() => {
		const lang = $language;
		if (lang === shownLanguage) return;
		untrack(() => {
			canvas = translateCanvas(canvas, preset, shownLanguage, lang);
			if (saved) saved = translateCanvas(saved, preset, shownLanguage, lang);
		});
		shownLanguage = lang;
	});

	function start(id: string) {
		preset = id;
		canvas = makeCanvas(id, $language, newId);
		saved = null;
		note = '';
	}
	function update(id: number, patch: Partial<Example>) {
		canvas = {
			...canvas,
			examples: canvas.examples.map((e) => (e.id === id ? { ...e, ...patch } : e))
		};
	}
	function add() {
		if (canvas.examples.length < 12)
			canvas = { ...canvas, examples: [...canvas.examples, blank()] };
	}
	function remove(id: number) {
		canvas = { ...canvas, examples: canvas.examples.filter((e) => e.id !== id) };
	}
	function snapshot() {
		saved = JSON.parse(JSON.stringify(canvas)) as Canvas;
	}
	let t = $derived(data[$language]);
	let names = $derived([canvas.a.trim() || 'A', canvas.b.trim() || 'B']);
	let groups = $derived(
		Object.fromEntries(
			regions.map((r) => [r, canvas.examples.filter((e) => e.text.trim() && region(e) === r)])
		) as Record<(typeof regions)[number], Example[]>
	);
	let complete = $derived(
		groups.onlyA.length + groups.onlyB.length + groups.both.length + groups.neither.length
	);
	let diff = $derived(saved ? compareCanvases(saved, canvas) : null);
	let compared = $derived(diff?.compared ?? []);
	let changed = $derived(diff?.changed ?? []);
	let added = $derived(diff?.added ?? []);
	let removed = $derived(diff?.removed ?? []);
	function describe(c: Canvas, lang: Language) {
		const l = data[lang];
		const j = (v: Judgment) => (v === 'y' ? l.yes : v === 'n' ? l.no : l.unknown);
		return [
			`A: ${c.a} — ${c.ca}`,
			`B: ${c.b} — ${c.cb}`,
			...c.examples
				.filter((e) => e.text.trim())
				.map((e) => `${e.text}: A ${j(e.a)}, B ${j(e.b)} (${l[region(e)]})`)
		].join('\n');
	}
	let reflection = $derived(
		[
			t.title,
			t.current,
			describe(canvas, $language),
			...(saved ? [t.baseline, describe(saved, $language)] : []),
			t.note,
			note
		].join('\n\n')
	);
</script>

<Seo
	title={`${t.title} | ${pages.distinction.label[$language]} | Whole & Many`}
	description={t.intro}
/>
<div class="wm-wrap wm-experiment wm-distinction">
	<div class="wm-experiment-body space-y-6">
		<header class="wm-panel wm-experiment-hero">
			<LabNav links={['distinction', 'experiments', 'parts', 'paradox', 'perspective', 'maps']} />
			<div class="mt-6 flex flex-wrap items-center gap-5">
				<svg class="w-32 shrink-0" viewBox="0 0 140 90" aria-hidden="true">
					<circle
						cx="50"
						cy="45"
						r="36"
						fill="var(--wm-perspective)"
						fill-opacity=".12"
						stroke="var(--wm-perspective)"
						stroke-width="2"
					/><circle
						cx="90"
						cy="45"
						r="36"
						fill="var(--wm-relationship)"
						fill-opacity=".12"
						stroke="var(--wm-relationship)"
						stroke-width="2"
					/><path
						d="M70 8 V82"
						stroke="var(--wm-distinction)"
						stroke-width="1.5"
						stroke-dasharray="4 4"
					/>
				</svg>
				<div class="min-w-0 flex-1">
					<h1 class="wm-accent text-4xl font-bold">{t.title}</h1>
					<p class="wm-muted mt-2 text-xl">{t.subtitle}</p>
				</div>
			</div>
			<p class="mt-4">{t.intro}</p>
		</header>
		<section class="wm-panel space-y-4">
			<h2 class="text-xl font-semibold">{t.preset}</h2>
			<p class="wm-muted text-sm">{t.privacy}</p>
			<div class="flex flex-wrap gap-2">
				{#each [...t.presets, { id: 'custom', label: t.custom }] as p (p.id)}<button
						class="wm-choice"
						class:active={preset === p.id}
						aria-pressed={preset === p.id}
						onclick={() => {
							if (preset !== p.id) start(p.id);
						}}
					>
						{p.label}
					</button>{/each}
			</div>
		</section>
		<section class="wm-panel space-y-4">
			<h2 class="text-2xl font-semibold">{t.define}</h2>
			<div class="grid gap-4 sm:grid-cols-2">
				{#each ['a', 'b'] as side, i (side)}<div
						class="wm-border space-y-3 rounded-xl border p-4"
						style:border-top={`4px solid ${i === 0 ? 'var(--wm-perspective)' : 'var(--wm-relationship)'}`}
					>
						<label class="block font-medium">
							{i === 0 ? 'A' : 'B'} · {t.name}<input
								class="wm-field mt-2"
								maxlength="80"
								value={i === 0 ? canvas.a : canvas.b}
								oninput={(e) =>
									(canvas =
										i === 0
											? { ...canvas, a: e.currentTarget.value }
											: { ...canvas, b: e.currentTarget.value })}
							/>
						</label><label class="block font-medium">
							{t.criterion}<textarea
								class="wm-field mt-2"
								rows="3"
								placeholder={t.criterionPlaceholder}
								value={i === 0 ? canvas.ca : canvas.cb}
								oninput={(e) =>
									(canvas =
										i === 0
											? { ...canvas, ca: e.currentTarget.value }
											: { ...canvas, cb: e.currentTarget.value })}></textarea>
						</label>
					</div>{/each}
			</div>
		</section>
		<section class="wm-panel space-y-4">
			<h2 class="text-2xl font-semibold">{t.cases}</h2>
			<p>{t.casehint}</p>
			{#each canvas.examples as e, i (e.id)}<article
					class="wm-border space-y-3 rounded-xl border p-4"
				>
					<label class="block font-medium">
						{t.example}
						{i + 1}<input
							class="wm-field mt-2"
							maxlength="250"
							placeholder={t.placeholder}
							value={e.text}
							oninput={(v) => update(e.id, { text: v.currentTarget.value })}
						/>
					</label>
					<div class="grid gap-3 sm:grid-cols-2">
						{#each ['a', 'b'] as side, j (side)}<fieldset class="min-w-0">
								<legend class="font-medium break-words">{j === 0 ? 'A' : 'B'} · {names[j]}</legend>
								<div class="mt-2 flex flex-wrap gap-1">
									{#each judgments as v, ix (ix)}<button
											class="wm-choice small"
											class:active={(j === 0 ? e.a : e.b) === v}
											aria-pressed={(j === 0 ? e.a : e.b) === v}
											onclick={() => update(e.id, j === 0 ? { a: v } : { b: v })}
										>
											{v === '?' ? t.unknown : v === 'y' ? t.yes : t.no}
										</button>{/each}
								</div>
							</fieldset>{/each}
					</div>
					<div class="flex items-center justify-between gap-2">
						<span class="wm-muted text-sm">{t[region(e)]}</span><span class="flex gap-2">
							<button
								type="button"
								class="wm-choice small"
								disabled={e.a === '?' && e.b === '?'}
								aria-label={`${t.reconsider}: ${t.example} ${i + 1}`}
								onclick={() => update(e.id, reconsider(e))}
							>
								{t.reconsider}
							</button><button type="button" class="wm-choice small" onclick={() => remove(e.id)}>
								{t.remove}
							</button>
						</span>
					</div>
				</article>{/each}<button
				class="wm-choice"
				disabled={canvas.examples.length >= 12}
				onclick={add}
			>
				+ {t.add}
			</button><span class="wm-muted ml-2 text-sm">{t.limit}</span>
		</section>
		<section class="wm-panel space-y-4">
			<h2 class="text-2xl font-semibold">{t.map}</h2>
			<p>{t.maphint}</p>
			<div class="grid gap-3 sm:grid-cols-2">
				{#each regions as r, ix (ix)}<div
						class="region"
						class:overlap={r === 'both'}
						class:outside={r === 'neither'}
						class:pending={r === 'pending'}
					>
						<h3 class="font-semibold">{t[r]} · {groups[r].length}</h3>
						{#if groups[r].length}<ul class="mt-2 list-disc space-y-1 pl-5">
								{#each groups[r] as e (e.id)}<li class="break-words">{e.text}</li>{/each}
							</ul>{:else}<p class="mt-2 text-sm">{t.empty}</p>{/if}
					</div>{/each}
			</div>
			<div class="wm-raised-bg rounded-xl p-4" aria-live="polite">
				<h3 class="font-semibold">{t.pattern}</h3>
				{#if complete}<p>{groups.both.length ? t.overlap : t.noOverlap}</p>
					<p>{groups.neither.length ? t.outside : t.covered}</p>{:else}<p>
						{t.noComplete}
					</p>{/if}{#if groups.pending.length}<p class="mt-2 text-sm">{t.unjudged}</p>{/if}
			</div>
		</section>
		<section class="wm-panel space-y-4">
			<h2 class="text-2xl font-semibold">{t.revision}</h2>
			<p>{t.compareHint}</p>
			<button class="wm-choice" onclick={snapshot}>
				{saved ? t.replace : t.snap}
			</button>{#if saved}<div class="grid gap-3 sm:grid-cols-2">
					{#each [saved, canvas] as frame, i (i)}<div
							class="wm-border rounded-xl border p-4 break-words"
						>
							<h3 class="font-semibold">{i === 0 ? t.baseline : t.current}</h3>
							<p class="mt-2"><strong>A · {frame.a}</strong><br />{frame.ca}</p>
							<p class="mt-2"><strong>B · {frame.b}</strong><br />{frame.cb}</p>
						</div>{/each}
				</div>
				<p class="font-medium">{t.changed}: {changed.length} / {compared.length}</p>
				{#each changed as e (e.id)}<p class="text-sm break-words">
						{e.text}: {t[region(saved.examples.find((s) => s.id === e.id) ?? e)]} → {t[region(e)]}
					</p>{/each}
				<p>{t.new}: {added.length} · {t.removed}: {removed.length}</p>
				<p class="wm-muted text-sm">{t.savedHint}</p>{:else}<p>{t.noSnapshot}</p>{/if}
		</section>
		<section class="wm-panel space-y-4">
			<h2 class="text-2xl font-semibold">{t.reflect}</h2>
			<p>{t.prompt}</p>
			<label class="block font-medium">
				{t.note}<textarea class="wm-field mt-2" rows="5" bind:value={note}></textarea>
			</label>
			<details>
				<summary class="wm-accent cursor-pointer font-semibold">{t.export}</summary><textarea
					class="wm-field mt-2"
					aria-label={t.export}
					readonly
					rows="12"
					value={reflection}></textarea>
			</details>
			<button class="wm-choice" onclick={() => start(preset)}>{t.reset}</button>
		</section>
	</div>
</div>
