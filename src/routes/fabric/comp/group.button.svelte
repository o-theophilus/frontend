<script>
	import { Icon } from '$lib/comp';
	import { setting } from '$lib/store.svelte';
	import { shortcut } from '../shortcut.svelte';

	let { name, icon, fn } = $props();

	let key = $state(null);
	if (shortcut[name]) {
		key = '(';
		if (shortcut[name].ctrl) key += 'ctrl+';
		if (shortcut[name].shift) key += 'shift+';
		if (shortcut[name].alt) key += 'alt+';
		key += shortcut[name].key;
		key += ')';
	}
</script>

<button onclick={fn}>
	<Icon {icon} size="18"></Icon>
	<div class="tip">
		{name}

		{#if key}
			{key}
		{/if}
	</div>
</button>

<style>
	button {
		position: relative;

		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;

		padding: 8px;
		border: none;
		background-color: transparent;

		color: black;
		font-size: 0.6rem;
		font-weight: 600;
		text-transform: capitalize;

		width: 40px;
		aspect-ratio: 1;
	}

	button:hover {
		background-color: var(--bg2);
	}

	button:hover .tip {
		opacity: 1;
		transition-delay: 1s;
	}

	.tip {
		position: absolute;

		opacity: 0;

		background-color: white;
		padding: 4px 8px;
		border-radius: 100px;
		pointer-events: none;

		transition: opacity 0.5s;
		transition-delay: 0s;

		top: calc(100% + 8px);

		/* box-shadow: 0 0 10px black; */
		outline: 2px solid var(--bg2);
	}
</style>
