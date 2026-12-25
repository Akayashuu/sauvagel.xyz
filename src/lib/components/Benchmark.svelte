<script lang="ts" module>
	interface Measure {
		display: string;
		share: number;
	}

	export interface BenchmarkData {
		items: { label: string; before: Measure; after: Measure }[];
		note: string;
	}
</script>

<script lang="ts">
	import { t } from '#lib/i18n/index.ts';

	let { benchmark }: { benchmark: BenchmarkData } = $props();
</script>

{#snippet bar(name: string, measure: Measure)}
	<dt class="soft">{name}</dt>
	<dd><span class="bar" style="width: {measure.share * 100}%"></span></dd>
	<dd class="value">{measure.display}</dd>
{/snippet}

<section>
	<h2 class="soft">{$t.projectPage.benchmark}</h2>
	{#each benchmark.items as item (item.label)}
		<div class="item">
			<h3>{item.label}</h3>
			<dl class="before soft">{@render bar($t.projectPage.before, item.before)}</dl>
			<dl>{@render bar($t.projectPage.after, item.after)}</dl>
		</div>
	{/each}
	<p class="soft">{benchmark.note}</p>
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
	}

	.item {
		margin-bottom: var(--line);
	}

	dl {
		display: grid;
		grid-template-columns: 8ch minmax(0, 1fr) 9ch;
		align-items: center;
	}

	.bar {
		display: block;
		height: 8px;
		background: var(--accent);
	}

	.before .bar {
		background: var(--edge);
	}

	.value {
		text-align: right;
	}
</style>
