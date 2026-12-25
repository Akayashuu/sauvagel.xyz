<script lang="ts">
	import { profile } from '#lib/data/profile.ts';
	import { t } from '#lib/i18n/index.ts';
	import { theme, wearNext } from '#lib/theme.ts';

	let { home = false }: { home?: boolean } = $props();

	let githubLabel = $derived(profile.github.replace('https://', ''));
</script>

<header>
	{#if home}
		<div>
			<h1>{profile.name}</h1>
			<p>{$t.profile.title}</p>
			<p class="soft">{profile.location}</p>
			<p class="contact"><a href="mailto:{profile.email}">{profile.email}</a></p>
			<p><a href={profile.github}>{githubLabel}</a></p>
		</div>
	{:else}
		<nav>
			<a href="/">{profile.name}</a>
			<a href="/#projects">{$t.home.project}</a>
			<a href="/blog">{$t.home.blog}</a>
		</nav>
	{/if}

	<div class="controls">
		<button class="pick" aria-label="{$t.home.theme} {$theme.id}" onclick={wearNext}>
			<span class={{ word: !home }}>{$t.home.theme}</span>
			{$theme.id}
		</button>
		<p class="soft hint">{$t.home.nextTheme}</p>
	</div>
</header>

<style>
	header {
		position: relative;
		display: flex;
		justify-content: space-between;
		gap: 4ch;
	}

	.contact {
		margin-top: var(--line);
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		align-content: start;
		column-gap: 3ch;
	}

	.controls {
		display: flex;
		flex: none;
		flex-direction: column;
		align-items: flex-end;
	}

	.controls .pick {
		margin-right: -1ch;
	}

	@media (max-width: 760px) {
		.hint,
		.word {
			display: none;
		}

		header {
			gap: 2ch;
		}

		nav {
			column-gap: 2ch;
		}
	}
</style>
