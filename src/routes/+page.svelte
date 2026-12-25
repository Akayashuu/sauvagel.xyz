<script lang="ts">
	import Horizon from '#lib/components/Horizon.svelte';
	import Masthead from '#lib/components/Masthead.svelte';
	import ProjectIndex from '#lib/components/ProjectIndex.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { posts } from '#lib/data/posts.ts';
	import { projectMeta } from '#lib/data/profile.ts';
	import { families, familyNames, iconId, type Tech } from '#lib/data/stack.ts';
	import { themes } from '#lib/data/themes.ts';
	import { locale, t } from '#lib/i18n/index.ts';
	import { inkOver, theme, wear } from '#lib/theme.ts';

	const projectsUsing = (tech: Tech) =>
		projectMeta.filter((project) => [...project.tech, ...(project.alsoUses ?? [])].includes(tech)).length;

	const stack = familyNames.map((family) => ({
		family,
		techs: families[family]
			.map((name) => ({ name, count: projectsUsing(name) }))
			.sort((a, b) => b.count - a.count)
	}));

	const latestPosts = [...posts].sort((a, b) => b.meta.date.localeCompare(a.meta.date)).slice(0, 5);
</script>

<Seo title={$t.profile.title} description={$t.profile.description} path="/" image="home" />

<div class="first" style="--rows: {projectMeta.length}">
	<Masthead home />
	<Horizon />
	<ProjectIndex />
</div>

<div class="halves page">
	<section>
		<h2 class="soft">{$t.home.work}</h2>
		{#each $t.experience.items as job (job.company)}
			<details>
				<summary class="job">
					<span>{job.company}</span>
					<span>{job.role}</span>
					<span class="soft period">{job.period}</span>
				</summary>
				<ul class="dashes">
					{#each job.description as line (line)}
						<li>{line}</li>
					{/each}
				</ul>
			</details>
		{/each}
	</section>

	<section>
		<h2 class="soft">{$t.home.education}</h2>
		{#each $t.education.items as study (study.degree)}
			<div class="study">
				<span>{study.degree}</span>
				<span>{study.school}</span>
				<span class="soft">{study.period}</span>
			</div>
		{/each}
	</section>

	<section class="whole">
		<h2 class="soft">{$t.home.stack}</h2>
		<dl class="stack">
			{#each stack as { family, techs } (family)}
				<dt class="soft">{$t.home.families[family]}</dt>
				<dd>
					<ul class="columns">
						{#each techs as { name, count } (name)}
							<li class="tech">
								<svg aria-hidden="true"><use href="/tech.svg#{iconId(name)}" /></svg>
								<span>{name}</span>
								{#if count > 1}<span class="soft">{count}</span>{/if}
							</li>
						{/each}
					</ul>
				</dd>
			{/each}
		</dl>
	</section>

	<section>
		<h2 class="soft">
			{$t.home.themesFrom}
			<a href="/projects/ii-themes">ii-themes</a>
		</h2>
		<ul class="columns">
			{#each themes as option (option.id)}
				<li>
					<button
						class="pick"
						style="--accent: {option.accent}; --on: {inkOver(option.accent)}"
						aria-pressed={option.id === $theme.id}
						onclick={() => wear(option)}
					>
						{option.id}
					</button>
				</li>
			{/each}
		</ul>
	</section>

	<section>
		<h2 class="soft">{$t.home.blog}</h2>
		<ul>
			{#each latestPosts as post (post.meta.slug)}
				<li><a href="/blog/{post.meta.slug}">{post[$locale].title}</a></li>
			{/each}
		</ul>
	</section>

	<footer>
		<a href="/privacy">{$t.footer.privacy}</a>
		<a href="/rss.xml">RSS</a>
	</footer>
</div>

<style>
	.first {
		--first: 816px;
		position: relative;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		min-height: max(var(--first), 100svh);
		padding: calc(var(--line) * 2) var(--pad);
	}

	summary {
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	section {
		container-type: inline-size;
	}

	.job,
	.study {
		display: grid;
		grid-template-columns: 13ch minmax(0, 1fr) auto;
	}

	.study {
		grid-template-columns: 22ch minmax(0, 1fr) auto;
	}

	@container (max-width: 79ch) {
		.study {
			grid-template-columns: minmax(0, 1fr) auto;
			column-gap: 2ch;
		}

		.study > :nth-child(2) {
			order: 1;
			grid-column: 1 / -1;
			color: var(--soft);
		}
	}

	@container (max-width: 58ch) {
		.job {
			grid-template-columns: minmax(0, 1fr) auto;
			column-gap: 2ch;
		}

		.job > :nth-child(2) {
			order: 1;
			grid-column: 1 / -1;
		}

		details ul {
			padding-left: 0;
		}
	}

	.period::after {
		content: " +";
	}

	details[open] .period::after {
		content: " -";
	}

	summary:hover {
		background: var(--accent);
		box-shadow:
			-1ch 0 var(--accent),
			1ch 0 var(--accent);
		color: var(--on);
	}

	summary:hover .soft {
		color: inherit;
	}

	details ul {
		padding: 0 0 var(--line) 13ch;
	}

	.columns {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(19ch, 1fr));
		column-gap: 1ch;
	}

	.whole {
		grid-column: 1 / -1;
	}

	.stack {
		display: grid;
		grid-template-columns: 26ch minmax(0, 1fr);
		row-gap: calc(var(--line) / 2);
		margin-top: calc(var(--line) / 2);
	}

	.tech {
		display: flex;
		align-items: center;
		gap: 1ch;
		white-space: nowrap;
	}

	.tech svg {
		flex: none;
		width: 15px;
		height: 15px;
		fill: currentColor;
	}

	footer {
		display: flex;
		align-items: end;
		gap: 3ch;
	}

	@media (max-width: 1000px) {
		.first {
			justify-content: start;
			min-height: 0;
		}
	}

	@media (max-width: 760px) {
		.first {
			padding-top: var(--line);
		}

		.columns {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.stack {
			grid-template-columns: minmax(0, 1fr);
			row-gap: 0;
		}

		.stack dd:not(:last-child) {
			margin-bottom: calc(var(--line) / 2);
		}

		.stack .columns {
			grid-template-columns: minmax(19ch, 1fr) minmax(0, 1fr);
			column-gap: 0;
		}

		.columns button {
			max-width: calc(100% + 2ch);
			overflow-wrap: anywhere;
		}
	}
</style>
