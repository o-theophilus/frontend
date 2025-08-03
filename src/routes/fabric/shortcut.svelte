<script module>
	import { move_up, move_down, move_top, move_bottom } from '$lib/ops';
	import { copy, cut, paste, duplicate, _delete, rename } from '$lib/ops';
	import {
		square,
		circle,
		triangle,
		polygon,
		polyline,
		line,
		textbox,
		image_url,
		image_file
	} from '$lib/ops';
	import { group, ungroup, ungroup_all } from '$lib/ops';

	export const shortcut = {
		copy: { ops: copy, ctrl: true, shift: false, alt: false, key: 'c' },
		cut: { ops: cut, ctrl: true, shift: false, alt: false, key: 'x' },
		paste: { ops: paste, ctrl: true, shift: false, alt: false, key: 'v' },
		duplicate: { ops: duplicate, ctrl: true, shift: false, alt: false, key: 'd' },
		delete: { ops: _delete, ctrl: false, shift: false, alt: false, key: 'delete' },
		rename: { ops: rename, ctrl: false, shift: false, alt: false, key: 'f2' },
		group: { ops: group, ctrl: true, shift: false, alt: false, key: 'g' },
		ungroup: { ops: ungroup, ctrl: true, shift: false, alt: false, key: 'u' }
	};
</script>

<script>
	const handleKeydown = (e) => {
		const tagName = e.target?.tagName;
		if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tagName)) return;

		const ctrl = e.ctrlKey || e.metaKey;
		for (const [_, x] of Object.entries(shortcut)) {
			if (
				x.ctrl == ctrl &&
				x.shift == e.shiftKey &&
				x.alt == e.altKey &&
				x.key == e.key.toLowerCase()
			) {
				e.preventDefault();
				x.ops.fn();
				break;
			}
		}
	};
</script>

<svelte:window on:keydown={handleKeydown} />
