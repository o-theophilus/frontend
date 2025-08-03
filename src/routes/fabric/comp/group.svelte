<script>
	import { setting } from '$lib/store.svelte';
	let { space, name, state = $bindable(), children } = $props();
</script>

<div
	class="bar"
	class:row={setting.space[space].dir == 'row'}
	class:col={setting.space[space].dir == 'col'}
>
	<button
		class="title"
		onclick={() => {
			state.set(name);
		}}
	>
		{name}
	</button>
	{#if space == 'top' || state.value == name}
		<div class="content" style:--num={setting.space[space].num}>
			{@render children()}
		</div>
	{/if}
</div>

<style>
	.bar {
		display: flex;
		padding: 4px;
	}
	.row {
		flex-direction: row;
		align-items: center;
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
		text-transform: capitalize;
	}
	.title:hover {
		background-color: var(--bg2);
	}

	.row .title {
		writing-mode: vertical-rl;
		/* height: max-content; */
	}
	.col .title {
		/* width: 100%; */
	}

	.content {
		display: grid;
		width: min-content;
		height: min-content;
	}

	.row .content {
		grid-template-rows: repeat(var(--num), auto);
		grid-auto-flow: column;
	}
	.col .content {
		grid-template-columns: repeat(var(--num), auto);
	}
</style>
