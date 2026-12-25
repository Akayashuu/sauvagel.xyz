<script lang="ts">
	import Masthead from '#lib/components/Masthead.svelte';
	import PostBody from '#lib/components/PostBody.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { posts, headingId } from '#lib/data/posts.ts';
	import { projectMeta } from '#lib/data/profile.ts';
	import { longDate } from '#lib/dates.ts';
	import { t, locale } from '#lib/i18n/index.ts';

	let { data } = $props();

	let post = $derived(posts[data.index]);
	let content = $derived(post[$locale]);
	let meta = $derived(post.meta);
	let formatted = $derived(longDate(meta.date, $locale));
	let project = $derived(
		meta.project ? projectMeta.find((p) => p.slug === meta.project) : undefined
	);
	let projectName = $derived(
		project ? $t.projects.items[projectMeta.indexOf(project)].name : undefined
	);

	let headings = $derived(
		content.body
			.filter((b) => b.t === 'h')
			.map((b) => ({ id: headingId(b.text), text: b.text }))
	);

	let wordCount = $derived(
		content.body.reduce((n, b) => {
			const texts: string[] = [];
			if (b.t === 'p' || b.t === 'note') texts.push(b.text);
			if (b.t === 'h') texts.push(b.text);
			if (b.t === 'list') texts.push(...b.items);
			if (b.t === 'tldr') texts.push(...b.items.map((i) => `${i.title} ${i.text}`));
			return n + texts.join(' ').split(/\s+/).filter(Boolean).length;
		}, 0)
	);
	let jsonLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BlogPosting',
			headline: content.title,
			description: content.excerpt,
			image: `https://sauvagel.xyz/og/blog-${meta.slug}.png`,
			datePublished: meta.date,
			dateModified: meta.date,
			inLanguage: $locale === 'fr' ? 'fr-FR' : 'en-GB',
			wordCount,
			keywords: meta.tags.join(', '),
			author: {
				'@type': 'Person',
				name: 'Léo Sauvage',
				url: 'https://sauvagel.xyz',
				sameAs: ['https://github.com/Akayashuu']
			},
			publisher: { '@type': 'Person', name: 'Léo Sauvage', url: 'https://sauvagel.xyz' },
			mainEntityOfPage: {
				'@type': 'WebPage',
				'@id': `https://sauvagel.xyz/blog/${meta.slug}`
			},
			isPartOf: { '@type': 'Blog', name: 'Notes de terrain', url: 'https://sauvagel.xyz/blog' }
		})
	);
	let breadcrumbLd = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Blog', item: 'https://sauvagel.xyz/blog' },
				{
					'@type': 'ListItem',
					position: 2,
					name: content.title,
					item: `https://sauvagel.xyz/blog/${meta.slug}`
				}
			]
		})
	);
</script>

<Seo
	title={content.title}
	description={content.excerpt}
	path="/blog/{meta.slug}"
	image="blog-{meta.slug}"
	type="article"
/>

<svelte:head>
	<meta property="article:published_time" content={meta.date} />
	<meta property="article:modified_time" content={meta.date} />
	<meta property="article:author" content="Léo Sauvage" />
	{#each meta.tags as tag (tag)}
		<meta property="article:tag" content={tag} />
	{/each}
	{@html `<script type="application/ld+json">${jsonLd}${'<'}/script>`}
	{@html `<script type="application/ld+json">${breadcrumbLd}${'<'}/script>`}
</svelte:head>

<div class="page">
	<Masthead />

	<article>
		<header class="halves">
			<div class="intro">
				<h1>{content.title}</h1>
				<p class="soft">
					{formatted}, {meta.readingMinutes}
					{$t.blog.minutes}, {meta.tags.join(' ')}
				</p>
				{#if project}
					<p>
						<span class="soft">{$t.blog.project}</span>
						<a href="/projects/{project.slug}">{projectName}</a>
					</p>
				{/if}
			</div>
			<nav aria-label={$t.blog.contents}>
				<p class="soft">{$t.blog.contents}</p>
				<ol>
					{#each headings as heading (heading.id)}
						<li><a href="#{heading.id}">{heading.text}</a></li>
					{/each}
				</ol>
			</nav>
		</header>

		<PostBody body={content.body} />
	</article>

	<p class="back"><a href="/blog">← {$t.blog.back}</a></p>
</div>

<style>
	article {
		display: flex;
		flex-direction: column;
		gap: calc(var(--line) * 2);
		margin-top: calc(var(--line) * 2);
	}

	.intro {
		display: flex;
		flex-direction: column;
		gap: var(--line);
	}

	nav a {
		text-decoration: none;
	}

	.back {
		margin-top: calc(var(--line) * 2);
	}
</style>
