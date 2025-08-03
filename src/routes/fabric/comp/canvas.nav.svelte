<script>
	import { Point } from 'fabric';
	import { canvas } from '$lib/store.svelte';

	let isPanning = false;
	let lastX, lastY;

	canvas.canvas.on('mouse:down', (opt) => {
		const e = opt.e;
		if (e.altKey || e.button === 1) {
			isPanning = true;
			canvas.canvas.getElement().classList.add('panning');
			lastX = e.clientX;
			lastY = e.clientY;
			canvas.canvas.selection = false;
		}
	});

	canvas.canvas.on('mouse:move', (opt) => {
		if (isPanning) {
			const e = opt.e;
			const deltaX = e.clientX - lastX;
			const deltaY = e.clientY - lastY;

			const vpt = canvas.canvas.viewportTransform;
			vpt[4] += deltaX;
			vpt[5] += deltaY;
			canvas.canvas.setViewportTransform(vpt);
			canvas.canvas.requestRenderAll();

			lastX = e.clientX;
			lastY = e.clientY;
		}
	});

	canvas.canvas.on('mouse:up', () => {
		if (isPanning) {
			isPanning = false;
			canvas.canvas.getElement().classList.remove('panning');
			canvas.canvas.selection = true;
		}
	});

	canvas.canvas.on('mouse:wheel', (opt) => {
		const e = opt.e;
		const delta = e.deltaY;
		let zoom = canvas.canvas.getZoom();
		zoom *= 0.999 ** delta;

		if (zoom > 20) zoom = 20;
		if (zoom < 0.01) zoom = 0.01;

		const point = new Point(e.offsetX, e.offsetY);
		canvas.canvas.zoomToPoint(point, zoom);

		e.preventDefault();
		e.stopPropagation();
	});
</script>
