<script>
	import { canvas } from '$lib/store.svelte';

	import Shortcut from './shortcut.svelte';
	

	import { CanvasArea, LayerPanel, Space } from './comp';
</script>

<Shortcut></Shortcut>


<div class="page">
	<div class="canvas">
		<CanvasArea></CanvasArea>
	</div>

	<div class="top_space">
		<div class="logo">Draward</div>
		<Space space="top"></Space>
	</div>

	<div class="right_space">
		<Space space="right"></Space>
		{#if canvas.canvas}
			<LayerPanel name="layer" space="right"></LayerPanel>
		{/if}
	</div>
</div>

<style>
	.page {
		position: relative;

		display: grid;
		grid-template-columns: 1fr min-content;
		grid-template-rows: min-content 1fr;
		grid-template-areas:
			'top top'
			'canvas right';

		height: 100vh;
		width: 100vw;
		overflow: hidden;
	}

	.top_space {
		border-bottom: 2px solid var(--bg2);
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		grid-area: top;
		z-index: 1;

		background-color: white;
	}
	.right_space {
		width: 168px;
		border-left: 2px solid var(--bg2);
		grid-area: right;
		z-index: 1;

		background-color: white;
	}

	.canvas {
		grid-area: canvas;
		min-height: 0;
		min-width: 0;
	}
</style>
