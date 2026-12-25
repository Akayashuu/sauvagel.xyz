<script lang="ts">
	import '../app.css';
	import faviconPng from '#lib/assets/favicon.png?no-inline';
	import faviconSvg from '#lib/assets/favicon.svg?no-inline';
	import touchIcon from '#lib/assets/icon-180.png?no-inline';
	import { Takt } from '@vskstudio/takt-svelte';
	import { onMount, tick } from 'svelte';
	import { restoreTheme, wearNext } from '#lib/theme.ts';

	let { children } = $props();

	onMount(async () => {
		restoreTheme();
		await tick();
		document.documentElement.classList.remove('i18n-pending');
	});

	function wearNextOnT(event: KeyboardEvent) {
		if (event.key.toLowerCase() !== 't' || event.repeat) return;
		if (event.metaKey || event.ctrlKey || event.altKey) return;
		if ((event.target as HTMLElement).closest('input, textarea, select')) return;
		wearNext();
	}
</script>

<svelte:window onkeydown={wearNextOnT} />

<svelte:head>
	<link rel="icon" href={faviconSvg} type="image/svg+xml" />
	<link rel="icon" href={faviconPng} sizes="32x32" />
	<link rel="apple-touch-icon" href={touchIcon} />
</svelte:head>

<Takt domain="sauvagel.xyz" endpoint="/_takt/api/event" outbound files />

<main>
	{@render children()}
</main>
