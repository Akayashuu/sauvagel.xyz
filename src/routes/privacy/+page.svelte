<script lang="ts">
	import Masthead from '#lib/components/Masthead.svelte';
	import { profile } from '#lib/data/profile.ts';
	import { t } from '#lib/i18n/index.ts';
</script>

<svelte:head>
	<title>{$t.privacy.title} | Léo Sauvage</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="page">
	<Masthead />

	<article>
		<header>
			<h1>{$t.privacy.title}</h1>
			<p class="soft">{$t.privacy.updated}</p>
		</header>
		<p>{$t.privacy.intro}</p>
		<section>
			<h2 class="soft">{$t.privacy.cookiesTitle}</h2>
			<p>{$t.privacy.cookies}</p>
		</section>
		<section>
			<h2 class="soft">{$t.privacy.analyticsTitle}</h2>
			<p>{$t.privacy.analytics}</p>
			<p>{$t.privacy.ip}</p>
		</section>
		<section>
			<h2 class="soft">{$t.privacy.rightsTitle}</h2>
			<p>
				{$t.privacy.rights}
				<a href="mailto:{profile.email}">{profile.email}</a>.
			</p>
		</section>
	</article>
</div>

<style>
	article {
		display: flex;
		flex-direction: column;
		gap: var(--line);
		max-width: 72ch;
		margin-top: calc(var(--line) * 2);
	}
</style>
