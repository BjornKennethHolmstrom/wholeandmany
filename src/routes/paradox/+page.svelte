<script lang="ts">
	import { resolve } from '$app/paths';
	import { language } from '../../lib/stores/language';
	import DeepLink from '../../lib/components/DeepLink.svelte';
	import type { PageKey } from '../../lib/routes';
	import Seo from '../../lib/components/Seo.svelte';
	import LabNav from '../../lib/components/LabNav.svelte';
	import data from '../../lib/data/paradox-explorations.json';
	let t = $derived(data[$language]);
	function wingPath(id: string) {
		return id === 'navigate'
			? resolve('/paradox/navigate')
			: id === 'interrelate'
				? resolve('/paradox/interrelate')
				: resolve('/paradox/contemplate');
	}
</script>

<Seo title={`${t.title} | Whole & Many`} description={t.intro} />
<div class="wm-wrap wm-experiment wm-paradox">
	<div class="wm-experiment-body space-y-6">
		<header class="wm-panel wm-experiment-hero">
			<LabNav links={['home', 'perspective', 'distinction']} />
			<div class="mt-8 text-center">
				<svg class="mx-auto h-28 w-56 max-w-full" viewBox="0 0 280 110" aria-hidden="true">
					<path
						d="M140 55 C75 -30 5 45 63 86 C100 111 140 55 140 55 C205 -30 275 45 217 86 C180 111 140 55 140 55Z"
						stroke="var(--wm-perspective)"
						stroke-width="2.5"
						fill="none"
					/>
					<path
						d="M140 55 C75 140 5 65 63 24 C100 -1 140 55 140 55 C205 140 275 65 217 24 C180 -1 140 55 140 55Z"
						stroke="var(--wm-relationship)"
						stroke-width="2.5"
						fill="none"
					/><circle cx="140" cy="55" r="6" fill="var(--wm-contemplation)" />
				</svg>
				<h1 class="wm-accent mt-3 text-4xl font-bold tracking-tight sm:text-5xl">{t.title}</h1>
				<p class="wm-accent mt-3 text-xl">{t.subtitle}</p>
				<p class="wm-muted mx-auto mt-4 max-w-2xl leading-relaxed">{t.intro}</p>
			</div>
		</header>
		{#each [{ id: 'navigate', title: t.navigate, description: t.navDesc, symbol: '↔', items: t.relations }, { id: 'interrelate', title: t.interrelate, description: t.relDesc, symbol: '⟳', items: t.relations }, { id: 'contemplate', title: t.contemplate, description: t.conDesc, symbol: '∞', items: t.contemplations }] as wing, ix (ix)}
			<section class="wing paradox-surface wm-border rounded-2xl border p-5 sm:p-7">
				<div class="flex items-start gap-4">
					<span aria-hidden="true" class="paradox-symbol">{wing.symbol}</span>
					<div class="min-w-0 flex-1">
						<h2 class="wm-accent text-2xl font-semibold">
							<a class="underline underline-offset-4" href={wingPath(wing.id)}>{wing.title} →</a>
						</h2>
						<p class="wm-muted mt-1">{wing.description}</p>
					</div>
				</div>
				<div class="mt-5 grid gap-2 sm:grid-cols-2">
					{#each wing.items as item (item.id)}<DeepLink
							page={wing.id as PageKey}
							query={{ case: item.id }}
							class="wm-case-link"
						>
							{item.title}
						</DeepLink>{/each}
				</div>
			</section>
		{/each}
		<section class="paradox-tint-gold wm-border rounded-2xl border p-5">
			<h2 class="wm-accent font-semibold">
				{$language === 'sv'
					? 'Undersök själva distinktionen'
					: 'Investigate the distinction itself'}
			</h2>
			<p class="paradox-ink mt-2">
				{$language === 'sv'
					? 'Utforska gränser, kategorier och begrepp i Distinktionslabbet.'
					: 'Explore boundaries, categories and concepts in the Distinction Lab.'}
			</p>
			<a class="wm-accent mt-3 inline-block underline" href={resolve('/distinction')}>
				{$language === 'sv' ? 'Till Distinktionslabbet' : 'Explore the Distinction Lab'} →
			</a>
		</section>
		<p class="wm-muted mx-auto max-w-3xl text-center text-sm leading-relaxed">{t.notice}</p>
	</div>
</div>
