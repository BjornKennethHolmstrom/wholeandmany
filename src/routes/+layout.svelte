<script lang="ts">
	import './layout.css';
	import './whole.css';
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import type { Snippet } from 'svelte';
	import { language } from '../lib/stores/language';
	import DeepLink from '../lib/components/DeepLink.svelte';
	import content from '../lib/data/site.json';
	import Logo from '../lib/components/Logo.svelte';
	let { children }: { children: Snippet } = $props();
	let t = $derived(content[$language]);
	type ThemePreference = 'system' | 'light' | 'dark';
	const themeKey = 'wholeandmany-theme';
	let theme = $state<ThemePreference>('system');
	let systemDark = $state(false);
	function isTheme(value: string | null): value is ThemePreference {
		return value === 'system' || value === 'light' || value === 'dark';
	}
	function applyTheme() {
		document.documentElement.dataset.theme =
			theme === 'system' ? (systemDark ? 'dark' : 'light') : theme;
	}
	function chooseTheme(value: string) {
		if (!isTheme(value)) return;
		theme = value;
		applyTheme();
		try {
			localStorage.setItem(themeKey, value);
		} catch {
			/* Optional. */
		}
	}
	onMount(() => {
		const media = window.matchMedia('(prefers-color-scheme: dark)');
		systemDark = media.matches;
		try {
			const saved = localStorage.getItem(themeKey);
			if (isTheme(saved)) theme = saved;
		} catch {
			/* Optional. */
		}
		applyTheme();
		const sync = (event: MediaQueryListEvent) => {
			systemDark = event.matches;
			if (theme === 'system') applyTheme();
		};
		media.addEventListener('change', sync);
		return () => media.removeEventListener('change', sync);
	});
	onMount(() => {
		try {
			const saved = localStorage.getItem('wholeandmany-language');
			if (saved === 'en' || saved === 'sv') language.set(saved);
		} catch {
			/* Storage is optional. */
		}
		return language.subscribe((value) => {
			document.documentElement.lang = value;
			try {
				localStorage.setItem('wholeandmany-language', value);
			} catch {
				/* Optional. */
			}
		});
	});
</script>

<div class="wm-shell">
	<a class="wm-skip" href="#main">{t.skip}</a>
	<header class="wm-header wm-wrap">
		<a class="wm-brand" href={resolve('/')}>
			<span class="wm-brand-mark"><Logo /></span><span>Whole &amp; Many</span>
		</a>
		<nav aria-label={$language === 'sv' ? 'Huvudmeny' : 'Main navigation'} class="wm-nav">
			<DeepLink page="explore" aria-current={page.route.id === '/' ? 'page' : undefined}>
				{t.explore}
			</DeepLink>
			<a href={resolve('/about')} aria-current={page.route.id === '/about' ? 'page' : undefined}>
				{t.about}
			</a>
			<div class="wm-language" role="group" aria-label={$language === 'sv' ? 'Språk' : 'Language'}>
				<button
					type="button"
					lang="en"
					aria-pressed={$language === 'en'}
					onclick={() => language.set('en')}
				>
					EN
				</button>
				<button
					type="button"
					lang="sv"
					aria-pressed={$language === 'sv'}
					onclick={() => language.set('sv')}
				>
					SV
				</button>
			</div>
			<div class="wm-theme">
				<label for="wm-theme-select">
					{$language === 'sv' ? 'Tema' : 'Theme'}
				</label>
				<select
					id="wm-theme-select"
					value={theme}
					onchange={(event) => chooseTheme(event.currentTarget.value)}
				>
					<option value="system">System</option>
					<option value="light">{$language === 'sv' ? 'Ljust' : 'Light'}</option>
					<option value="dark">{$language === 'sv' ? 'Mörkt' : 'Dark'}</option>
				</select>
			</div>
		</nav>
	</header>
	<main id="main" tabindex="-1">{@render children()}</main>
	<footer class="wm-footer wm-wrap">
		<a href={resolve('/')}>Whole &amp; Many</a><span>{t.footer}</span><a href={resolve('/about')}>
			{t.about}
		</a>
	</footer>
</div>
