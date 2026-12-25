<script lang="ts">
	import { t } from '#lib/i18n/index.ts';
	import type { Diagram } from '#lib/data/architectures.ts';

	let { diagram, caption }: { diagram: Diagram; caption: string } = $props();

	const CH = 9;
	const LINE = 24;
	const NODE_CH = 24;
	const NODE_W = NODE_CH * CH;
	const GAP_W = 153;
	const NODE_GAP = LINE;
	const NODE_PAD = 12;
	const BASELINE = 17;
	const HEAD_H = LINE * 2;
	const LANE_H = LINE * 2;
	const GROUP_H = LINE * 2;
	const TRUNK_STEP = 14;
	const TIP = 6;

	interface Box {
		column: number;
		x: number;
		y: number;
		height: number;
	}

	interface Wire {
		key: string;
		label?: string;
		path: string;
		tips: { x: number; y: number; angle: number }[];
		spot: { x: number; y: number; anchor: 'start' | 'middle' };
	}

	interface Span {
		gap: number;
		x: number;
		stubs: number[];
	}

	const every = (ends: string | string[]) => (Array.isArray(ends) ? ends : [ends]);
	const middle = (box: Box) => box.y + box.height / 2;

	function wrap(text: string): string[] {
		const lines = [''];
		for (const word of text.split(' ')) {
			const candidate = `${lines[lines.length - 1]} ${word}`.trim();
			if (candidate.length <= NODE_CH - 2) lines[lines.length - 1] = candidate;
			else lines.push(word);
		}
		return lines;
	}

	function clearest(low: number, high: number, busy: number[]): number {
		const centre = (low + high) / 2;
		const room = (y: number) => Math.min(LINE, ...busy.map((other) => Math.abs(other - y)));
		let best = centre;
		for (let y = low + LINE / 2; y <= high - LINE / 2; y += LINE / 4) {
			const gain = room(y) - room(best);
			if (gain > 0 || (gain === 0 && Math.abs(y - centre) < Math.abs(best - centre))) best = y;
		}
		return best;
	}

	let layout = $derived.by(() => {
		const { columns, edges } = diagram;
		const columnOf = new Map(
			columns.flatMap((column, index) => column.nodes.map((node) => [node.id, index] as const))
		);
		const links = edges.map((edge) => {
			const from = every(edge.from);
			const to = every(edge.to);
			const start = columnOf.get(from[0])!;
			const end = columnOf.get(to[0])!;
			return { ...edge, from, to, start, end, key: `${from.join()} ${to.join()}` };
		});
		const leaps = ({ start, end }: { start: number; end: number }) => Math.abs(start - end) > 1;
		const top = HEAD_H + (links.some(leaps) ? LANE_H : 0);

		const sized = columns.map((column) =>
			column.nodes.map((node) => {
				const lines = [node.label, ...(node.note ? wrap(node.note) : [])];
				return {
					...node,
					lines,
					lead: node.group ? GROUP_H : 0,
					height: lines.length * LINE + NODE_PAD * 2
				};
			})
		);
		const columnHeights = sized.map(
			(nodes) =>
				nodes.reduce((sum, node) => sum + node.lead + node.height, 0) +
				(nodes.length - 1) * NODE_GAP
		);
		const bodyHeight = Math.max(...columnHeights);

		const boxes = new Map<string, Box>();
		const placed = sized.map((nodes, column) => {
			const x = column * (NODE_W + GAP_W);
			let y = top + (bodyHeight - columnHeights[column]) / 2;
			return {
				title: columns[column].title,
				x,
				nodes: nodes.map((node) => {
					y += node.lead;
					const box = { column, x, y, height: node.height };
					boxes.set(node.id, box);
					y += node.height + NODE_GAP;
					return { ...node, ...box };
				})
			};
		});

		const gapOf = ({ start, end }: { start: number; end: number }) => (end > start ? start : start - 1);
		const trunkOf = (link: (typeof links)[number]) => {
			const gap = gapOf(link);
			const sources = [
				...new Set(
					links
						.filter((other) => other.start !== other.end && gapOf(other) === gap)
						.map((other) => other.from.join())
				)
			];
			const shift = (sources.indexOf(link.from.join()) - (sources.length - 1) / 2) * TRUNK_STEP;
			return Math.round(gap * (NODE_W + GAP_W) + NODE_W + GAP_W / 2 + shift);
		};

		const spans: Span[] = links
			.filter((link) => link.start !== link.end && !leaps(link))
			.map((link) => ({
				gap: gapOf(link),
				x: trunkOf(link),
				stubs: [...link.from, ...link.to].map((id) => middle(boxes.get(id)!))
			}));
		const named: { gap: number; y: number }[] = [];

		const wires = links.map((link): Wire => {
			const { key, label } = link;
			const from = link.from.map((id) => boxes.get(id)!);
			const to = link.to.map((id) => boxes.get(id)!);

			if (link.start === link.end) {
				const x = from[0].x + NODE_W / 2;
				const downwards = to[0].y > from[0].y;
				const start = downwards ? from[0].y + from[0].height : from[0].y;
				const end = downwards ? to[0].y : to[0].y + to[0].height;
				const angle = downwards ? 90 : -90;
				return {
					key,
					label,
					path: `M${x} ${start}V${end}`,
					tips: [{ x, y: end, angle }, ...(link.mutual ? [{ x, y: start, angle: -angle }] : [])],
					spot: { x: x + CH, y: (start + end) / 2 + 4, anchor: 'start' }
				};
			}

			const towards = link.end > link.start ? 1 : -1;
			const leaving = towards === 1 ? NODE_W : 0;
			const entering = towards === 1 ? 0 : NODE_W;
			const trunk = trunkOf(link);
			const arrows = (starts: number[], ends: number[]) => [
				...to.map((box, index) => ({
					x: box.x + entering,
					y: ends[index],
					angle: towards === 1 ? 0 : 180
				})),
				...(link.mutual
					? from.map((box, index) => ({
							x: box.x + leaving,
							y: starts[index],
							angle: towards === 1 ? 180 : 0
						}))
					: [])
			];

			if (leaps(link)) {
				const lane = HEAD_H + LINE / 2;
				const start = middle(from[0]);
				const end = middle(to[0]);
				const landing = to[0].x + entering - (towards * GAP_W) / 4;
				return {
					key,
					label,
					path: `M${from[0].x + leaving} ${start}H${trunk}V${lane}H${landing}V${end}H${to[0].x + entering}`,
					tips: arrows([start], [end]),
					spot: { x: (trunk + landing) / 2, y: lane + 5, anchor: 'middle' }
				};
			}

			const starts = from.map(middle);
			const ends = to.map(middle);
			const low = Math.min(...starts, ...ends);
			const high = Math.max(...starts, ...ends);
			const flat =
				from.length === 1 && to.length === 1 && high - low < to[0].height / 2 - NODE_PAD / 2;
			if (flat) ends.fill(starts[0]);

			const gap = gapOf(link);
			const y = flat
				? starts[0] - 20
				: clearest(low, high, [
						...spans.filter((span) => span.gap === gap).flatMap((span) => span.stubs),
						...named.filter((name) => name.gap === gap).map((name) => name.y)
					]);
			if (label) named.push({ gap, y });

			return {
				key,
				label,
				path: [
					...from.map((box, index) => `M${box.x + leaving} ${starts[index]}H${trunk}`),
					flat ? '' : `M${trunk} ${low}V${high}`,
					...to.map((box, index) => `M${trunk} ${ends[index]}H${box.x + entering}`)
				].join(''),
				tips: arrows(starts, ends),
				spot: { x: flat ? gap * (NODE_W + GAP_W) + NODE_W + GAP_W / 2 : trunk, y: y + 5, anchor: 'middle' }
			};
		});

		return {
			width: columns.length * NODE_W + (columns.length - 1) * GAP_W,
			height: top + bodyHeight + 1,
			placed,
			wires
		};
	});
</script>

<figure>
	<div class="scroll">
		<svg
			viewBox="-0.5 -0.5 {layout.width + 1} {layout.height + 1}"
			width={layout.width + 1}
			height={layout.height + 1}
			role="img"
			aria-label={caption}
		>
			{#each layout.wires as wire (wire.key)}
				<path class="wire" d={wire.path} />
				{#each wire.tips as tip (`${tip.x} ${tip.y}`)}
					<path
						class="tip"
						d="M0 0L{-TIP} {-TIP / 1.5}V{TIP / 1.5}Z"
						transform="translate({tip.x} {tip.y}) rotate({tip.angle})"
					/>
				{/each}
			{/each}

			{#each layout.placed as column (column.x)}
				<text class="quiet" x={column.x} y={BASELINE}>{column.title}</text>
				{#each column.nodes as node (node.id)}
					{#if node.group}
						<text class="quiet" x={node.x} y={node.y - LINE * 1.5 + BASELINE}>{node.group}</text>
					{/if}
					<g class={{ accent: node.accent }}>
						<rect x={node.x} y={node.y} width={NODE_W} height={node.height} />
						{#each node.lines as line, index (index)}
							<text
								class={{ quiet: index > 0 }}
								x={node.x + CH}
								y={node.y + NODE_PAD + index * LINE + BASELINE}
							>
								{line}
							</text>
						{/each}
					</g>
				{/each}
			{/each}

			{#each layout.wires as wire (wire.key)}
				{#if wire.label}
					<text class={['name', { across: wire.spot.anchor === 'middle' }]} x={wire.spot.x} y={wire.spot.y} text-anchor={wire.spot.anchor}>
						{wire.label}
					</text>
				{/if}
			{/each}
		</svg>
	</div>
	<p class="soft hint">{$t.ui.scrollHint}</p>
	<figcaption class="soft">{caption}</figcaption>
</figure>

<style>
	.scroll {
		overflow-x: auto;
		scrollbar-color: var(--edge) transparent;
		scrollbar-width: thin;
	}

	svg {
		display: block;
	}

	text {
		fill: var(--text);
	}

	.quiet {
		fill: var(--soft);
	}

	rect {
		fill: var(--card);
		stroke: var(--edge);
	}

	.accent rect {
		fill: var(--accent);
		stroke: var(--accent);
	}

	.accent text {
		fill: var(--on);
	}

	.wire {
		fill: none;
		stroke: var(--edge);
	}

	.tip {
		fill: var(--soft);
	}

	.name {
		fill: var(--soft);
		paint-order: stroke;
		stroke: var(--card);
		stroke-width: 6px;
	}

	.across {
		stroke-width: 12px;
	}

	figcaption {
		max-width: 72ch;
		margin-top: var(--line);
	}

	.hint {
		display: none;
	}

	@media (max-width: 1000px) {
		.hint {
			display: block;
			margin-top: var(--line);
		}

		figcaption {
			margin-top: 0;
		}
	}
</style>
