<script lang="ts">
	import { onMount } from 'svelte';
	import {
		LINES,
		drawBlackHole,
		levelOf,
		rampBetween,
		type BlackHole
	} from '#lib/black-hole.ts';
	import { channels, theme } from '#lib/theme.ts';

	const FRAME = 90;
	const NARROW = 1000;

	let frame: HTMLDivElement;
	let canvas: HTMLCanvasElement;

	onMount(() => {
		const context = canvas.getContext('2d');
		if (!context) return;

		let shape: BlackHole;
		let image: ImageData;
		let outerShades: number[][] = [];
		let innerShades: number[][] = [];
		let visible = true;
		let last = 0;
		let request = 0;

		function layOut() {
			const grain = frame.clientHeight / LINES;
			const columns = Math.ceil(frame.clientWidth / grain);
			canvas.width = columns;
			canvas.height = LINES;
			canvas.style.width = `${columns * grain}px`;
			image = context!.createImageData(columns, LINES);
			shape = drawBlackHole(columns, innerWidth <= NARROW ? 0.5 : 0.62);
		}

		function paint(time: number) {
			const { data } = image;
			const swirl = Math.floor(time / FRAME) * 0.09;
			data.fill(0);
			for (const { x, y } of shape.hole) data[(y * image.width + x) * 4 + 3] = 255;
			for (const cell of shape.cells) {
				const level = levelOf(cell, swirl);
				if (level <= 0) continue;
				const at = (cell.y * image.width + cell.x) * 4;
				data.set((cell.inside ? innerShades : outerShades)[level], at);
				data[at + 3] = 255;
			}
			context!.putImageData(image, 0, 0);
		}

		function loop(time: number) {
			request = requestAnimationFrame(loop);
			if (!visible || time - last < FRAME) return;
			last = time;
			paint(time);
		}

		const resize = new ResizeObserver(() => {
			layOut();
			paint(last);
		});
		const sight = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
		layOut();
		const unsubscribe = theme.subscribe(({ card, accent }) => {
			outerShades = rampBetween(channels(card), channels(accent));
			innerShades = rampBetween([0, 0, 0], channels(accent));
			paint(last);
		});
		resize.observe(frame);
		sight.observe(frame);
		if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
			request = requestAnimationFrame(loop);
		}

		return () => {
			cancelAnimationFrame(request);
			resize.disconnect();
			sight.disconnect();
			unsubscribe();
		};
	});
</script>

<div class="horizon" bind:this={frame} aria-hidden="true">
	<canvas bind:this={canvas}></canvas>
</div>

<style>
	.horizon {
		--grain: clamp(3px, round(100vw / 360, 1px), 6px);
		--high: calc(var(--grain) * 112);
		position: absolute;
		inset-inline: 0;
		top: max(
			24px,
			calc((max(var(--first), 100svh) - var(--line) * (var(--rows) + 2) - var(--high)) / 2)
		);
		height: var(--high);
		overflow: hidden;
		pointer-events: none;
	}

	canvas {
		display: block;
		height: 100%;
		image-rendering: pixelated;
	}

	@media (max-width: 1000px) {
		.horizon {
			--grain: max(2px, round(down, 100vw / 170, 1px));
			position: static;
			margin: var(--line) calc(var(--pad) * -1);
		}
	}
</style>
