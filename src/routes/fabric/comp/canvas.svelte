<script>
	import { Canvas, FabricObject, Rect } from 'fabric';
	import { onMount } from 'svelte';

	import { canvas, setting } from '$lib/store.svelte';
	import { zoom_fit } from '$lib/ops';

	import Guideline from './canvas.guideline.svelte';
	import Nav from './canvas.nav.svelte';

	const createArtboard = (width, height) => {
		const ab = new Rect({
			left: 0,
			top: 0,
			width: width,
			height: height,
			fill: '#ffffff',
			stroke: '#cccccc',
			strokeWidth: 1,
			selectable: false,
			hasControls: false,
			evented: false,
			excludeFromExport: false
		});
		ab.name = 'artboard';
		ab._type = 'artboard';

		canvas.canvas.add(ab);
		canvas.canvas.sendObjectToBack(ab);
		zoom_fit.fn();
		canvas.canvas.requestRenderAll();
	};

	onMount(async () => {
		FabricObject.customProperties = ['name', 'id'];
		canvas.canvas = new Canvas(document.getElementById('canvas'), {
			width: clientWidth,
			height: clientHeight,
			preserveObjectStacking: true,
			backgroundColor: setting.canvas.background
		});
		canvas.canvas.requestRenderAll();
		createArtboard(500, 500);

		// let isPanning = false;
		// let lastX, lastY;
		// canvas.canvas.on('mouse:down', (opt) => {
		// 	const e = opt.e;
		// 	if (e.altKey || e.button === 1) {
		// 		isPanning = true;
		// 		canvas.canvas.getElement().classList.add('panning');
		// 		lastX = e.clientX;
		// 		lastY = e.clientY;
		// 		canvas.canvas.selection = false;
		// 	}
		// });

		// canvas.canvas.on('mouse:move', (opt) => {
		// 	if (isPanning) {
		// 		const e = opt.e;
		// 		const deltaX = e.clientX - lastX;
		// 		const deltaY = e.clientY - lastY;

		// 		const vpt = canvas.canvas.viewportTransform;
		// 		vpt[4] += deltaX;
		// 		vpt[5] += deltaY;
		// 		canvas.canvas.setViewportTransform(vpt);
		// 		canvas.canvas.requestRenderAll();

		// 		lastX = e.clientX;
		// 		lastY = e.clientY;
		// 	}
		// });

		// canvas.canvas.on('mouse:up', () => {
		// 	if (isPanning) {
		// 		isPanning = false;
		// 		canvas.canvas.getElement().classList.remove('panning');
		// 		canvas.canvas.selection = true;
		// 	}
		// });

		// canvas.canvas.on('mouse:wheel', (opt) => {
		// 	const delta = opt.e.deltaY;
		// 	let zoom = canvas.canvas.getZoom();
		// 	zoom *= 0.999 ** delta;

		// 	if (zoom > 20) zoom = 20;
		// 	if (zoom < 0.01) zoom = 0.01;

		// 	const point = new Point(opt.e.offsetX, opt.e.offsetY);
		// 	canvas.canvas.zoomToPoint(point, zoom);

		// 	// updateZoomInfo();
		// 	opt.e.preventDefault();
		// 	opt.e.stopPropagation();
		// });

		return () => {
			canvas.canvas.dispose();
		};
	});

	let clientWidth = $state();
	let clientHeight = $state();
</script>

{#if canvas.canvas}
	<Nav></Nav>
	<Guideline></Guideline>
{/if}

<svelte:window
	onresize={(e) => {
		canvas.canvas.setWidth(clientWidth);
		canvas.canvas.setHeight(clientHeight);
		// canvas.canvas.requestRenderAll();
		// canvas.canvas.renderAll();
		// canvas.canvas.setDimensions({ width: clientWidth, height: clientHeight });
	}}
/>
<div
	class="area"
	bind:clientWidth
	bind:clientHeight
	style:background-color={setting.canvas.background}
>
	<canvas id="canvas"></canvas>
</div>

<style>
	.area {
		width: 100%;
		height: 100%;
	}
</style>
