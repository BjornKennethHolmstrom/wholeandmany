<script lang="ts">
	import type { Snippet } from 'svelte';
	import '../../lib/styles/experiments.css';
	import './distinction.css';
	let { children }: { children: Snippet } = $props();
</script>

{@render children()}
