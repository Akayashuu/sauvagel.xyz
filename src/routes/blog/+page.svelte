<script lang="ts">
	import Masthead from '#lib/components/Masthead.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { posts } from '#lib/data/posts.ts';
	import { longDate } from '#lib/dates.ts';
	import { t, locale } from '#lib/i18n/index.ts';

	const sorted = [...posts].sort((a, b) => b.meta.date.localeCompare(a.meta.date));

	let entries = $derived(
		sorted.map((post) => ({
			meta: post.meta,
			content: post[$locale],
			formatted: longDate(post.meta.date, $locale)
		}))
	);

	let jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Blog',
			name: $t.blog.title,
			description: $t.blog.subtitle,
			url: 'https://sauvagel.xyz/blog',
			inLanguage: $locale === 'fr' ? 'fr-FR' : 'en-GB',
			author: { '@type': 'Person', name: 'Léo Sauvage', url: 'https://sauvagel.xyz' },
			blogPost: entries.map((entry) => ({
				'@type': 'BlogPosting',
				headline: entry.content.title,
				description: entry.content.excerpt,
				datePublished: entry.meta.date,
				keywords: entry.meta.tags.join(', '),
				url: `https://sauvagel.xyz/blog/${entry.meta.slug}`
			}))
		})
	);
</script>

<Seo title={$t.blog.title} description={$t.blog.subtitle} path="/blog" image="blog" />

<svelte:head>
	{@html `<script type="application/ld+json">${jsonLd}${'<'}/script>`}
</svelte:head>

<div class="page">
	<Masthead />

	<header>
		<h1>{$t.blog.title}</h1>
		<p><a href="/rss.xml">RSS</a></p>
	</header>

	<ol>
		{#each entries as entry (entry.meta.slug)}
			<li>
				<h2><a href="/blog/{entry.meta.slug}">{entry.content.title}</a></h2>
				<p>{entry.content.excerpt}</p>
				<p class="soft">
					{entry.formatted}, {entry.meta.readingMinutes}
					{$t.blog.minutes}, {entry.meta.tags.join(' ')}
				</p>
			</li>
		{/each}
	</ol>
</div>

<style>
	header,
	ol {
		max-width: 72ch;
		margin-top: calc(var(--line) * 2);
	}

	ol {
		display: flex;
		flex-direction: column;
		gap: calc(var(--line) * 2);
	}
</style>
