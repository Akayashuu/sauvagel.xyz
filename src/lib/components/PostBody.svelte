<script lang="ts">
	import ArchitectureDiagram from '#lib/components/ArchitectureDiagram.svelte';
	import { headingId, type Block } from '#lib/data/posts.ts';
	import { t } from '#lib/i18n/index.ts';
	import { tidyText } from '#lib/tidy.ts';

	let { body }: { body: Block[] } = $props();

	const largest = (items: { value: number }[]) => Math.max(...items.map((item) => item.value));
</script>

<div class="post">
	{#each body as block, index (index)}
		{#if block.t === 'p'}
			<p>{tidyText(block.text)}</p>
		{:else if block.t === 'h'}
			<h2 id={headingId(block.text)}><span>{tidyText(block.text)}</span></h2>
		{:else if block.t === 'tldr'}
			<section>
				<p class="soft">{$t.ui.essentials}</p>
				<dl class="pairs">
					{#each block.items as item (item.title)}
						<div>
							<dt>{tidyText(item.title)}</dt>
							<dd class="soft">{tidyText(item.text)}</dd>
						</div>
					{/each}
				</dl>
			</section>
		{:else if block.t === 'facts' || block.t === 'stats'}
			<dl class="figures">
				{#each block.items as item (item.label)}
					<div>
						<dt>{item.label}</dt>
						<dd>{tidyText(item.value)}</dd>
						{#if 'note' in item}<dd class="soft">{tidyText(item.note ?? '')}</dd>{/if}
					</div>
				{/each}
			</dl>
		{:else if block.t === 'compare'}
			<ul class="compare">
				{#each block.items as item (item.label)}
					<li>
						<span>{item.label}</span>
						<span><span class="soft">{item.before} →</span> {item.after}</span>
						<span class="soft delta">{tidyText(item.delta)}</span>
					</li>
				{/each}
			</ul>
		{:else if block.t === 'list'}
			<ul class="dashes">
				{#each block.items as item (item)}
					<li>{tidyText(item)}</li>
				{/each}
			</ul>
		{:else if block.t === 'table'}
			<div class="table">
				<table>
					<thead class="soft">
						<tr>
							{#each block.head as cell (cell)}<th>{cell}</th>{/each}
						</tr>
					</thead>
					<tbody>
						{#each block.rows as row, rowIndex (rowIndex)}
							<tr>
								{#each row as cell, cellIndex (cellIndex)}<td>{cell}</td>{/each}
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{:else if block.t === 'people'}
			<ul class="pairs">
				{#each block.items as person (person.handle)}
					<li>
						<img src={person.avatar} alt="" width="48" height="48" loading="lazy" decoding="async" />
						<p>{person.name} <a href={person.url}>{person.handle}</a></p>
						<p>{person.role}</p>
						<p class="soft">{tidyText(person.scope)}</p>
					</li>
				{/each}
			</ul>
		{:else if block.t === 'image'}
			<figure>
				<img
					src={block.src}
					alt={block.alt}
					width={block.width}
					height={block.height}
					loading="lazy"
					decoding="async"
				/>
				<figcaption class="soft">{tidyText(block.caption)}</figcaption>
			</figure>
		{:else if block.t === 'diagram'}
			<div class="wide">
				<ArchitectureDiagram diagram={block.diagram} caption={tidyText(block.caption)} />
			</div>
		{:else if block.t === 'timeline'}
			<ol class="timeline">
				{#each block.items as step (step.title)}
					<li>
						<span class="soft">{step.date}</span>
						<div>
							<p>{tidyText(step.title)}</p>
							<p class="soft">{tidyText(step.text)}</p>
						</div>
					</li>
				{/each}
			</ol>
		{:else if block.t === 'bars'}
			<figure>
				<ul class="bars">
					{#each block.items as bar (bar.label)}
						<li>
							<p class="ends"><span>{bar.label}</span> <span>{bar.display}</span></p>
							<div class="bar" style="width: {(bar.value / largest(block.items)) * 100}%"></div>
							{#if bar.note}<p class="soft">{tidyText(bar.note)}</p>{/if}
						</li>
					{/each}
				</ul>
				{#if block.caption}<figcaption class="soft">{tidyText(block.caption)}</figcaption>{/if}
			</figure>
		{:else if block.t === 'note'}
			<aside>{tidyText(block.text)}</aside>
		{:else if block.t === 'code'}
			<pre><code>{block.text}</code></pre>
		{/if}
	{/each}
</div>

<style>
	.post {
		display: flex;
		flex-direction: column;
		gap: var(--line);
	}

	.post > :not(.wide) {
		width: 100%;
		max-width: 72ch;
	}

	h2 {
		margin-top: var(--line);
		scroll-margin-top: var(--line);
	}

	h2 span {
		padding: 2.5px 1ch;
		margin-left: -1ch;
		background: var(--accent);
		box-decoration-break: clone;
		-webkit-box-decoration-break: clone;
		color: var(--on);
	}

	.wide {
		margin-block: var(--line);
	}

	.pairs,
	.figures {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--line) 4ch;
	}

	.figures {
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	.figures > div {
		display: flex;
		flex-direction: column;
	}

	.figures dt {
		order: 1;
		color: var(--soft);
	}

	.figures dd + dd {
		order: 2;
	}

	.compare li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 16ch;
		column-gap: 2ch;
	}

	.delta {
		text-align: right;
	}

	.table,
	pre {
		overflow-x: auto;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		text-align: left;
	}

	th,
	td {
		padding-right: 3ch;
		vertical-align: top;
	}

	.pairs img {
		margin-bottom: var(--line);
	}

	.timeline {
		display: flex;
		flex-direction: column;
		gap: var(--line);
	}

	.timeline li {
		display: grid;
		grid-template-columns: 16ch minmax(0, 1fr);
	}

	.bars {
		display: flex;
		flex-direction: column;
		gap: var(--line);
	}

	.ends {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		column-gap: 2ch;
		overflow-wrap: anywhere;
	}

	.bar {
		min-width: 1px;
		height: 8px;
		margin-block: 8px;
		background: var(--accent);
	}

	figcaption {
		margin-top: var(--line);
	}

	aside,
	pre {
		padding: calc(var(--line) / 2) 2ch;
		border: 1px solid var(--edge);
	}

	@media (max-width: 760px) {
		.pairs,
		.compare li,
		.timeline li {
			grid-template-columns: minmax(0, 1fr);
		}

		.compare {
			display: flex;
			flex-direction: column;
			gap: var(--line);
		}

		.delta {
			text-align: left;
		}

		.figures {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
