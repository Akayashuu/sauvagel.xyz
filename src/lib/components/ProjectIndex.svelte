<script lang="ts">
	import { projectMeta } from '#lib/data/profile.ts';
	import { t } from '#lib/i18n/index.ts';

	const TECH_SHOWN = 7;

	let current = $state(0);
	let list: HTMLUListElement;

	let meta = $derived(projectMeta[current]);
	let project = $derived($t.projects.items[current]);
	let url = $derived(meta.externalUrl ?? meta.link);
	let shortUrl = $derived(url?.replace(/^https:\/\//, '').replace(/\?.*|\/$/g, ''));

	function moveWithArrows(event: KeyboardEvent) {
		const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
		if (!step) return;
		event.preventDefault();
		const links = list.querySelectorAll('a');
		links[(current + step + links.length) % links.length].focus();
	}
</script>

<div class="halves" id="projects">
	<nav aria-label={$t.home.project}>
		<ul bind:this={list}>
			{#each $t.projects.items as item, index (projectMeta[index].slug)}
				<li>
					<a
						class="row"
						class:selected={index === current}
						href="/projects/{projectMeta[index].slug}"
						onpointerenter={() => (current = index)}
						onfocus={() => (current = index)}
						onkeydown={moveWithArrows}
					>
						<span>{item.name}</span>
						<span class="tagline">{item.tagline}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="detail">
		<p class="description">{project.description}</p>
		<div>
			<p class="soft tech">{meta.tech.slice(0, TECH_SHOWN).join(' ')}</p>
			<p>
				{#if url}<a href={url}>{shortUrl}</a>{/if}
				<span class="soft">
					{$t.home.since}
					{meta.since}, {meta.visibility === 'public'
						? $t.home.sourcePublic
						: $t.home.sourcePrivate}
				</span>
			</p>
		</div>
	</div>
</div>

<style>
	.halves {
		position: relative;
	}

	.row {
		display: grid;
		grid-template-columns: 13ch minmax(0, 1fr);
		text-decoration: none;
	}

	.tagline {
		overflow: hidden;
		color: var(--soft);
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.row:hover,
	.row:focus-visible,
	.selected {
		outline: 0;
		background: var(--accent);
		box-shadow:
			-1ch 0 var(--accent),
			1ch 0 var(--accent);
		color: var(--on);
	}

	.row:hover .tagline,
	.row:focus-visible .tagline,
	.selected .tagline {
		color: inherit;
	}

	.detail {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		height: calc(var(--line) * var(--rows));
	}

	.description {
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 6;
		line-clamp: 6;
	}

	.tech {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	@media (max-width: 1000px) {
		.detail {
			display: none;
		}

		.tagline {
			white-space: normal;
		}

		.selected:not(:hover, :focus-visible) {
			background: none;
			box-shadow: none;
			color: inherit;
		}

		.selected:not(:hover, :focus-visible) .tagline {
			color: var(--soft);
		}
	}
</style>
