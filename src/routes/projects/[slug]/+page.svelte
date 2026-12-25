<script lang="ts">
	import ArchitectureDiagram from '#lib/components/ArchitectureDiagram.svelte';
	import Benchmark, { type BenchmarkData } from '#lib/components/Benchmark.svelte';
	import Masthead from '#lib/components/Masthead.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { architectures } from '#lib/data/architectures.ts';
	import { projectMeta } from '#lib/data/profile.ts';
	import { locale, t } from '#lib/i18n/index.ts';

	let { data } = $props();

	let meta = $derived(data.meta);
	let project = $derived($t.projects.items[data.index]);
	let details = $derived(
		project.details as {
			features: string[];
			benchmark?: BenchmarkData;
			ecosystemNote?: string;
		}
	);
	let architecture = $derived(architectures[meta.slug]?.[$locale]);
	let tags = $derived($t.projectPage.tags as Record<string, string>);
	let previous = $derived((data.index - 1 + projectMeta.length) % projectMeta.length);
	let next = $derived((data.index + 1) % projectMeta.length);

	const shorten = (url: string) => url.replace(/^https?:\/\//, '').replace(/\?.*|\/$/g, '');
</script>

<Seo
	title={project.name}
	description="{project.tagline}. {project.description.slice(0, 140)}"
	path="/projects/{meta.slug}"
	image={meta.slug}
	type="article"
/>

<div class="page">
	<Masthead />

	<article class="halves">
		<div class="text">
			<header>
				<h1>{project.name}</h1>
				<p class="soft">{project.tagline}</p>
			</header>
			<p>{project.description}</p>
			{#if details.benchmark}<Benchmark benchmark={details.benchmark} />{/if}
			<section>
				<h2 class="soft">{$t.projectPage.features}</h2>
				<ul class="dashes">
					{#each details.features as feature (feature)}
						<li>{feature}</li>
					{/each}
				</ul>
			</section>
		</div>

		<div class="text">
			{#if meta.image}
				<img
					src={meta.image}
					alt="{$t.home.preview} {project.name}"
					width="1280"
					height="800"
					decoding="async"
				/>
			{/if}

			<dl>
				{#if meta.externalUrl}
					<dt class="soft">{$t.home.site}</dt>
					<dd><a href={meta.externalUrl}>{shorten(meta.externalUrl)}</a></dd>
				{/if}
				{#if meta.link}
					<dt class="soft">{$t.home.code}</dt>
					<dd><a href={meta.link}>{shorten(meta.link)}</a></dd>
				{/if}
				<dt class="soft">{$t.projectPage.since}</dt>
				<dd>{meta.since}</dd>
				<dt class="soft">{$t.projectPage.license}</dt>
				<dd>
					{meta.license ??
						(meta.visibility === 'public' ? $t.home.sourcePublic : $t.home.sourcePrivate)}
				</dd>
				<dt class="soft">{$t.projectPage.techStack}</dt>
				<dd>{meta.tech.join(', ')}</dd>
			</dl>

			{#if meta.ecosystem}
				<section>
					<h2 class="soft">{$t.projectPage.ecosystem}</h2>
					{#if details.ecosystemNote}<p>{details.ecosystemNote}</p>{/if}
					<ul class="packages">
						{#each meta.ecosystem as item (item.name)}
							<li>
								{#if item.url}<a href={item.url}>{item.name}</a>{:else}{item.name}{/if}
								<span class="soft">{tags[item.tag] ?? item.tag}</span>
							</li>
						{/each}
					</ul>
				</section>
			{/if}
		</div>
	</article>

	{#if architecture}
		<section class="wide">
			<h2 class="soft">{$t.projectPage.architecture}</h2>
			<ArchitectureDiagram diagram={architecture.diagram} caption={architecture.caption} />
		</section>

		<section class="wide">
			<h2 class="soft">{architecture.journey.title}</h2>
			<ol>
				{#each architecture.journey.steps as step (step)}
					<li>{step}</li>
				{/each}
			</ol>
		</section>
	{/if}

	<nav class="wide neighbours" aria-label={$t.home.project}>
		<a href="/projects/{projectMeta[previous].slug}">← {$t.projects.items[previous].name}</a>
		<a href="/projects/{projectMeta[next].slug}">{$t.projects.items[next].name} →</a>
	</nav>
</div>

<style>
	article,
	.wide {
		margin-top: calc(var(--line) * 2);
	}

	.text {
		display: flex;
		flex-direction: column;
		gap: var(--line);
	}

	img {
		width: 100%;
		max-width: 56ch;
	}

	ol {
		counter-reset: step;
		max-width: 76ch;
	}

	li {
		overflow-wrap: anywhere;
	}

	ol li {
		counter-increment: step;
		padding-left: 4ch;
		text-indent: -4ch;
	}

	ol li::before {
		content: counter(step);
		display: inline-block;
		width: 4ch;
		text-indent: 0;
		color: var(--soft);
	}

	dl {
		display: grid;
		grid-template-columns: 13ch minmax(0, 1fr);
	}

	dd {
		overflow-wrap: anywhere;
	}

	.packages {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(36ch, 1fr));
	}

	.wide h2 {
		margin-bottom: var(--line);
	}

	.neighbours {
		display: flex;
		justify-content: space-between;
		gap: 3ch;
	}

	@media (max-width: 760px) {
		.packages {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
