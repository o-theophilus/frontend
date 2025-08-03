<script>
	import { layer, canvas } from '$lib/store.svelte';
	import { ActiveSelection } from 'fabric';

	let selected = $state([]);

	canvas.canvas.on('object:added', (e) => {
		if (e.target._type == 'guideline') return;
		if (e.target._type == 'artboard') return;
		canvas.canvas.setActiveObject(e.target);
		layer.refresh(canvas.canvas._objects);
	});
	canvas.canvas.on('object:removed', (e) => {
		if (e.target._type == 'guideline') return;
		selected = canvas.canvas.getActiveObjects();
		layer.refresh(canvas.canvas._objects);
	});

	canvas.canvas.on('selection:created', (e) => {
		selected = canvas.canvas.getActiveObjects();
	});

	canvas.canvas.on('selection:updated', (e) => {
		selected = canvas.canvas.getActiveObjects();
	});
	canvas.canvas.on('selection:cleared', (e) => {
		selected = canvas.canvas.getActiveObjects();
	});
</script>

<div class="panel" class:col={true}>
	<button class="title">Layer </button>
	<div class="content">
		{#each layer.objects as o}
			<button
				class="item"
				class:active={selected.includes(o)}
				onclick={(e) => {
					if (!e.shiftKey) {
						selected = [o];
					} else {
						const index = selected.indexOf(o);
						if (index > -1) {
							selected.splice(index, 1);
						} else {
							selected.push(o);
						}
					}

					if (selected.length === 0) {
						canvas.canvas.discardActiveObject();
					} else if (selected.length === 1) {
						canvas.canvas.setActiveObject(selected[0]);
					} else {
						canvas.canvas.setActiveObject(new ActiveSelection(selected, { canvas: canvas.canvas }));
					}

					canvas.canvas.requestRenderAll();
				}}
			>
				{o.name}
			</button>
		{/each}
	</div>
</div>

<style>
	.panel {
		display: flex;
	}
	.col {
		flex-direction: column;
	}

	.title {
		padding: 4px;
		font-size: 0.6rem;
		font-weight: 600;

		border: none;
		background-color: transparent;
	}
	.title:hover {
		background-color: var(--bg2);
	}

	.content {
		display: flex;
		flex-direction: column;
	}

	.item {
		padding: 4px;
		font-size: 0.6rem;
		/* font-weight: 600; */
		text-align: left;

		border: none;
		background-color: transparent;
	}
	.item.active {
		background-color: var(--bg2);
	}
</style>
