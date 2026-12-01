<script lang="ts">
	import DeepLink from '../../../lib/components/DeepLink.svelte';
	import Seo from '../../../lib/components/Seo.svelte';
	import { tick } from 'svelte';
	import { resolve } from '$app/paths';
	import { language } from '../../../lib/stores/language';
	import {
		activityIds,
		sceneIds,
		assumptionIds,
		settingIds,
		patternIds,
		fieldIds,
		possibilitiesText,
		emptyDraft,
		getInspiration,
		exportExploration,
		type ActivityId,
		type SceneId,
		type AssumptionId,
		type SettingId,
		type PatternId,
		type Inspiration
	} from '../../../lib/data/possibilities';
	import './possibilities.css';

	let t = $derived(possibilitiesText[$language]);
	let activity = $state<ActivityId>('reframe');
	let scene = $state<SceneId>('gathering');
	let assumptions = $state<Record<SceneId, AssumptionId>>({ gathering: 'time', afternoon: 'time' });
	let setting = $state<SettingId>('learning');
	let pattern = $state<PatternId>('garden');
	let draft = $state(emptyDraft());
	let inspiration = $state<Inspiration | null>(null);

	let currentScene = $derived(t.scenes[scene]);
	let currentAssumption = $derived(currentScene.assumptions[assumptions[scene]]);
	let combination = $derived(t.combinations[setting][pattern]);
	let carried = $derived(inspiration ? getInspiration(t, inspiration) : null);
	let hasContent = $derived(
		inspiration !== null || fieldIds.some((id) => draft[id].trim().length > 0)
	);

	let activityHeading: HTMLHeadingElement | undefined = $state();

	async function carry(source: Inspiration) {
		inspiration = source;
		activity = 'grow';
		await tick();
		activityHeading?.focus();
	}

	function download() {
		if (!hasContent) return;
		const blob = new Blob([exportExploration(t, draft, inspiration)], {
			type: 'text/plain;charset=utf-8'
		});
		const url = URL.createObjectURL(blob);
		const anchor = document.createElement('a');
		anchor.href = url;
		anchor.download = $language === 'sv' ? 'mina-mojligheter.txt' : 'my-possibilities.txt';
		document.body.appendChild(anchor);
		anchor.click();
		anchor.remove();
		window.setTimeout(() => URL.revokeObjectURL(url), 1000);
	}
</script>

<Seo
	title={`${t.name} — ${$language === 'sv' ? 'Utforskandets trädgård' : 'Inquiry Garden'} | Whole & Many`}
	description={t.intro}
/>

<div class="wm-wrap garden-page possibilities-page">
	<nav class="garden-nav" aria-label={$language === 'sv' ? 'Relaterade sidor' : 'Related pages'}>
		<DeepLink page="explore">{t.all}</DeepLink>
		<DeepLink page="garden">{t.garden}</DeepLink>
		<DeepLink page="living">{t.living}</DeepLink>
	</nav>

	<header class="garden-hero garden-hero-small">
		<svg viewBox="0 0 180 130" class="possibility-mark" aria-hidden="true">
			<path
				d="M90 119 V79 M90 79 Q49 68 35 33 M90 79 Q131 68 145 33 M90 79 V15 M90 98 Q49 100 19 77 M90 98 Q131 100 161 77"
				fill="none"
				stroke="currentColor"
				stroke-width="1.5"
				stroke-linecap="round"
			/>
			{#each [[90, 15], [35, 33], [145, 33], [19, 77], [161, 77]] as point, i (i)}
				<circle
					cx={point[0]}
					cy={point[1]}
					r="10"
					fill="currentColor"
					fill-opacity=".08"
					stroke="currentColor"
					stroke-width="1.2"
				/>
			{/each}
			<circle cx="90" cy="119" r="3" fill="currentColor" />
		</svg>
		<p class="wm-eyebrow">{$language === 'sv' ? 'Utforskandets trädgård' : 'Inquiry Garden'}</p>
		<h1>{t.name}</h1>
		<p class="garden-intro">{t.intro}</p>
	</header>

	<section class="garden-panel" aria-labelledby="activity-choice">
		<h2 id="activity-choice" class="garden-small-heading">{t.activityLabel}</h2>
		<div
			class="garden-choices possibility-activities"
			role="group"
			aria-labelledby="activity-choice"
		>
			{#each activityIds as id (id)}
				<button
					type="button"
					class="garden-choice"
					aria-pressed={activity === id}
					onclick={() => (activity = id)}
				>
					{t.activities[id].title}
				</button>
			{/each}
		</div>
	</section>

	<section class="garden-panel possibility-workspace" aria-labelledby="activity-title">
		<h2 id="activity-title" tabindex="-1" bind:this={activityHeading}>
			{t.activities[activity].title}
		</h2>
		<p class="possibility-intro">{t.activities[activity].intro}</p>

		{#if activity === 'reframe'}
			<h3 id="scene-choice" class="garden-small-heading">{t.sceneLabel}</h3>
			<div class="garden-choices" role="group" aria-labelledby="scene-choice">
				{#each sceneIds as id (id)}
					<button
						type="button"
						class="garden-choice"
						aria-pressed={scene === id}
						onclick={() => (scene = id)}
					>
						{t.scenes[id].title}
					</button>
				{/each}
			</div>
			<p class="possibility-context">{currentScene.context}</p>
			<h3 id="premise-choice" class="garden-small-heading">{t.premiseLabel}</h3>
			<div
				class="garden-choices possibility-premises"
				role="group"
				aria-labelledby="premise-choice"
			>
				{#each assumptionIds as id (id)}
					<button
						type="button"
						class="garden-choice"
						aria-pressed={assumptions[scene] === id}
						onclick={() => (assumptions[scene] = id)}
					>
						{currentScene.assumptions[id].premise}
					</button>
				{/each}
			</div>
			<div
				class="possibility-result"
				data-testid="reframe-result"
				aria-live="polite"
				aria-atomic="true"
			>
				<div class="possibility-contrast">
					<div class="possibility-premise">
						<p class="wm-eyebrow">{t.premise}</p>
						<p>{currentAssumption.premise}</p>
					</div>
					<svg class="possibility-arrow" viewBox="0 0 44 44" aria-hidden="true">
						<path
							d="M4 22 H39 M30 13 L39 22 L30 31"
							fill="none"
							stroke="currentColor"
							stroke-width="1.5"
							stroke-linecap="round"
						/>
					</svg>
					<div class="possibility-alternative">
						<p class="wm-eyebrow">{t.alternative}</p>
						<p>{currentAssumption.alternative}</p>
					</div>
				</div>
				<div class="garden-prompt possibility-spark">
					<p class="wm-eyebrow">{t.exampleLabel}</p>
					<h3>{currentAssumption.title}</h3>
					<p>{currentAssumption.idea}</p>
					<p class="garden-follow">{currentAssumption.question}</p>
				</div>
			</div>
			<button
				class="garden-choice possibility-carry"
				type="button"
				onclick={() => carry({ kind: 'reframe', scene, assumption: assumptions[scene] })}
			>
				{t.carry} <span aria-hidden="true">→</span>
			</button>
		{:else if activity === 'combine'}
			<div class="possibility-combine-grid">
				<div>
					<h3 id="setting-choice" class="garden-small-heading">{t.settingLabel}</h3>
					<div
						class="garden-choices possibility-column"
						role="group"
						aria-labelledby="setting-choice"
					>
						{#each settingIds as id (id)}
							<button
								type="button"
								class="garden-choice"
								aria-pressed={setting === id}
								onclick={() => (setting = id)}
							>
								{t.settings[id].title}
							</button>
						{/each}
					</div>
					<p class="possibility-context">{t.settings[setting].context}</p>
				</div>
				<div>
					<h3 id="pattern-choice" class="garden-small-heading">{t.patternLabel}</h3>
					<div
						class="garden-choices possibility-column"
						role="group"
						aria-labelledby="pattern-choice"
					>
						{#each patternIds as id (id)}
							<button
								type="button"
								class="garden-choice"
								aria-pressed={pattern === id}
								onclick={() => (pattern = id)}
							>
								{t.patterns[id].title}
							</button>
						{/each}
					</div>
					<p class="possibility-context">{t.patterns[pattern].principle}</p>
				</div>
			</div>
			<svg class="possibility-merge" viewBox="0 0 260 100" aria-hidden="true">
				<circle
					cx="38"
					cy="24"
					r="18"
					fill="var(--wm-perspective-tint)"
					stroke="var(--wm-perspective)"
				/>
				<circle
					cx="222"
					cy="24"
					r="18"
					fill="var(--wm-relationship-tint)"
					stroke="var(--wm-relationship)"
				/>
				<path
					d="M38 43 Q38 74 111 74 M222 43 Q222 74 149 74"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-dasharray="3 4"
				/>
				<circle cx="130" cy="74" r="18" fill="var(--wm-closing)" stroke="currentColor" />
				<circle cx="130" cy="74" r="4" fill="currentColor" />
			</svg>
			<div
				class="garden-prompt possibility-spark"
				data-testid="combination-result"
				aria-live="polite"
				aria-atomic="true"
			>
				<p class="wm-eyebrow">{t.exampleLabel}</p>
				<h3>{combination.title}</h3>
				<p>{combination.idea}</p>
				<p class="garden-follow">{combination.question}</p>
			</div>
			<button
				class="garden-choice possibility-carry"
				type="button"
				onclick={() => carry({ kind: 'combine', setting, pattern })}
			>
				{t.carry} <span aria-hidden="true">→</span>
			</button>
		{:else}
			{#if carried}
				<div class="garden-prompt possibility-inspiration" data-testid="carried-idea">
					<p class="wm-eyebrow">{t.inspiration}</p>
					<h3>{carried.title}</h3>
					<p>{carried.idea}</p>
					<p class="garden-follow">{carried.question}</p>
					<button
						type="button"
						class="garden-choice possibility-carry"
						onclick={() => (inspiration = null)}
					>
						{t.removeInspiration}
					</button>
				</div>
			{/if}
			<div class="possibility-fields">
				{#each fieldIds as id (id)}
					<div class="possibility-field">
						<label for={`possibility-${id}`}>{t.fields[id].title}</label>
						<p id={`possibility-hint-${id}`}>{t.fields[id].prompt}</p>
						<textarea
							id={`possibility-${id}`}
							aria-describedby={`possibility-hint-${id} possibility-privacy`}
							rows="3"
							placeholder={t.fields[id].placeholder}
							bind:value={draft[id]}></textarea>
					</div>
				{/each}
			</div>
			<p id="possibility-privacy" class="garden-muted">{t.privacy}</p>
			<button
				type="button"
				class="garden-choice possibility-carry"
				disabled={!hasContent}
				onclick={download}
			>
				{t.download} <span aria-hidden="true">↓</span>
			</button>
		{/if}
	</section>

	<section class="garden-panel" aria-labelledby="possibility-related">
		<h2 id="possibility-related" class="garden-small-heading">{t.related}</h2>
		<div class="garden-nav">
			<DeepLink page="living">{t.living}</DeepLink>
			<a href={resolve('/distinction/maps')}>{t.maps}</a>
			<a href={resolve('/distinction/parts')}>{t.parts}</a>
		</div>
	</section>
	<p class="garden-rhythm">{t.rhythm}</p>
</div>
