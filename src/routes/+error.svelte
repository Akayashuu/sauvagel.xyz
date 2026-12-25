<script lang="ts">
	import { page } from '$app/state';
	import Masthead from '#lib/components/Masthead.svelte';
	import { t } from '#lib/i18n/index.ts';
</script>

<svelte:head>
	<title>{page.status} | Léo Sauvage</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="page">
	<Masthead />
	<h1>{page.status}</h1>
	<p class="soft">{page.status === 404 ? $t.ui.notFound : page.error?.message}</p>
</div>

<style>
	h1 {
		margin-top: calc(var(--line) * 2);
	}
</style>
