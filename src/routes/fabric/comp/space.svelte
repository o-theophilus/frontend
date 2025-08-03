<script>
	import { setting } from '$lib/store.svelte';
	import {
		align_left,
		align_center,
		align_right,
		align_top,
		align_middle,
		align_bottom,
		distribute_space_horizontal,
		distribute_space_vertical,
		distribute_left,
		distribute_center,
		distribute_right,
		distribute_top,
		distribute_middle,
		distribute_bottom,
		save,
		_export,
		add_image,
		flip_horizontal,
		flip_vertical,
		group,
		ungroup,
		ungroup_all,
		square,
		circle,
		triangle,
		polygon,
		polyline,
		line,
		textbox,
		image_url,
		image_file,
		copy,
		cut,
		paste,
		duplicate,
		_delete,
		rename,
		move_up,
		move_down,
		move_top,
		move_bottom,
		zoom_reset,
		zoom_fit
	} from '$lib/ops';

	const category = {
		file: [save, _export, add_image],
		object: [square, circle, triangle, polygon, polyline, line, textbox, image_url, image_file],
		operation: [_delete, rename, cut, copy, paste, duplicate],
		align: [align_left, align_center, align_right, align_top, align_middle, align_bottom],
		distribute: [
			distribute_space_horizontal,
			distribute_space_vertical,
			distribute_left,
			distribute_center,
			distribute_right,
			distribute_top,
			distribute_middle,
			distribute_bottom
		],
		flip: [flip_horizontal, flip_vertical],
		group: [group, ungroup, ungroup_all],
		stack: [move_up, move_down, move_top, move_bottom],
		zoom: [zoom_reset, zoom_fit]
	};

	import Group from './group.svelte';
	import Button from './group.button.svelte';
	let { space = 'right' } = $props();
	let state = $state({
		value: 'file',
		set(v) {
			if (this.value == v) {
				this.value = null;
			} else {
				this.value = v;
			}
		}
	});
</script>

{#each Object.entries(category) as [name, ops]}
	{#if setting.bar[name].location == setting.space[space].name}
		<Group {space} {name} {state}>
			{#each ops as y}
				<Button {...y}></Button>
			{/each}
		</Group>
	{/if}
{/each}

<style>
</style>
