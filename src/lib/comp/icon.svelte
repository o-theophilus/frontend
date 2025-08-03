<script>
	let { icon, size = 24 } = $props();
</script>

{#if icon == 'square'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="18" height="18" x="3" y="3" rx="2" />
	</svg>
{:else if icon == 'circle'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<circle cx="12" cy="12" r="10" />
	</svg>
{:else if icon == 'triangle'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
	</svg>
{:else if icon == 'hexagon'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path
			d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"
		/>
	</svg>
{:else if icon == 'polyline'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="m3+18 6-6  6+6 6-6" />
	</svg>
{:else if icon == 'type'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M12 4v16" />
		<path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2" />
		<path d="M9 20h6" />
	</svg>
{:else if icon == 'minus'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24"> <path d="M5 12h14" /> </svg>
{:else if icon == 'image'}
	<!-- <svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
		<circle cx="9" cy="9" r="2" />
		<path
		d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"
		/>
	</svg> -->

	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M16 5h6" />
		<path d="M19 2v6" />
		<path d="M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" />
		<path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
		<circle cx="9" cy="9" r="2" />
	</svg>
{:else if icon == 'group'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M3 7V5c0-1.1.9-2 2-2h2" />
		<path d="M17 3h2c1.1 0 2 .9 2 2v2" />
		<path d="M21 17v2c0 1.1-.9 2-2 2h-2" />
		<path d="M7 21H5c-1.1 0-2-.9-2-2v-2" />
		<rect width="7" height="5" x="7" y="7" rx="1" />
		<rect width="7" height="5" x="10" y="12" rx="1" />
	</svg>
{:else if icon == 'ungroup'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="8" height="6" x="5" y="4" rx="1" />
		<rect width="8" height="6" x="11" y="14" rx="1" />
	</svg>
{:else if icon == 'ungroup_all'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="7" height="6" x="3" y="4" rx="1" />
		<rect width="7" height="6" x="15" y="4" rx="1" />
		<rect width="8" height="6" x="11" y="14" rx="1" />
	</svg>
{:else if icon == 'delete'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M10 11v6" />
		<path d="M14 11v6" />
		<path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
		<path d="M3 6h18" />
		<path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
	</svg>
{:else if icon == 'rename'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
		<path
			d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"
		/>
	</svg>
{:else if icon == 'move_up'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="m5 12 7-7 7 7" />
		<path d="M12 19V5" />
	</svg>
{:else if icon == 'move_down'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M12 5v14" />
		<path d="m19 12-7 7-7-7" />
	</svg>
{:else if icon == 'move_top'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M5 3h14" />
		<path d="m18 13-6-6-6 6" />
		<path d="M12 7v14" />
	</svg>
{:else if icon == 'move_bottom'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M12 17V3" />
		<path d="m6 11 6 6 6-6" />
		<path d="M19 21H5" />
	</svg>
{:else if icon == 'cut'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<circle cx="6" cy="6" r="3" />
		<path d="M8.12 8.12 12 12" />
		<path d="M20 4 8.12 15.88" />
		<circle cx="6" cy="18" r="3" />
		<path d="M14.8 14.8 20 20" />
	</svg>
{:else if icon == 'copy'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
		<path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
		<path d="M16 4h2a2 2 0 0 1 2 2v4" />
		<path d="M21 14H11" />
		<path d="m15 10-4 4 4 4" />
	</svg>
{:else if icon == 'paste'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M11 14h10" />
		<path d="M16 4h2a2 2 0 0 1 2 2v1.344" />
		<path d="m17 18 4-4-4-4" />
		<path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 1.793-1.113" />
		<rect x="8" y="2" width="8" height="4" rx="1" />
	</svg>
{:else if icon == 'duplicate'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
		<path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
	</svg>
{:else if icon == 'save'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path
			d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"
		/>
		<path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
		<path d="M7 3v4a1 1 0 0 0 1 1h7" />
	</svg>
{:else if icon == 'export'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path
			d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"
		/>
		<path d="m14 19 3 3v-5.5" />
		<path d="m17 22 3-3" />
		<circle cx="9" cy="9" r="2" />
	</svg>
{:else if icon == 'flip_horizontal'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="m3 7 5 5-5 5V7" />
		<path d="m21 7-5 5 5 5V7" />
		<path d="M12 20v2" />
		<path d="M12 14v2" />
		<path d="M12 8v2" />
		<path d="M12 2v2" />
	</svg>
{:else if icon == 'flip_vertical'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="m17 3-5 5-5-5h10" />
		<path d="m17 21-5-5-5 5h10" />
		<path d="M4 12H2" />
		<path d="M10 12H8" />
		<path d="M16 12h-2" />
		<path d="M22 12h-2" />
	</svg>
{:else if icon == 'align_left'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="9" height="6" x="6" y="14" rx="2" />
		<rect width="16" height="6" x="6" y="4" rx="2" />
		<path d="M2 2v20" />
	</svg>
{:else if icon == 'align_center'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M12 2v20" />
		<path d="M8 10H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h4" />
		<path d="M16 10h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4" />
		<path d="M8 20H7a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1" />
		<path d="M16 14h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1" />
	</svg>
{:else if icon == 'align_right'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="16" height="6" x="2" y="4" rx="2" />
		<rect width="9" height="6" x="9" y="14" rx="2" />
		<path d="M22 22V2" />
	</svg>
{:else if icon == 'align_top'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="6" height="16" x="4" y="6" rx="2" />
		<rect width="6" height="9" x="14" y="6" rx="2" />
		<path d="M22 2H2" />
	</svg>
{:else if icon == 'align_middle'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M2 12h20" />
		<path d="M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4" />
		<path d="M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4" />
		<path d="M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1" />
		<path d="M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1" />
	</svg>
{:else if icon == 'align_bottom'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="6" height="16" x="4" y="2" rx="2" />
		<rect width="6" height="9" x="14" y="9" rx="2" />
		<path d="M22 22H2" />
	</svg>
{:else if icon == 'distribute_space_horizontal'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="6" height="10" x="9" y="7" rx="2" />
		<path d="M4 22V2" />
		<path d="M20 22V2" />
	</svg>
{:else if icon == 'distribute_space_vertical'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="10" height="6" x="7" y="9" rx="2" />
		<path d="M22 20H2" />
		<path d="M22 4H2" />
	</svg>
{:else if icon == 'distribute_left'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="6" height="14" x="4" y="5" rx="2" />
		<rect width="6" height="10" x="14" y="7" rx="2" />
		<path d="M4 2v20" />
		<path d="M14 2v20" />
	</svg>
{:else if icon == 'distribute_center'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="6" height="14" x="4" y="5" rx="2" />
		<rect width="6" height="10" x="14" y="7" rx="2" />
		<path d="M17 22v-5" />
		<path d="M17 7V2" />
		<path d="M7 22v-3" />
		<path d="M7 5V2" />
	</svg>
{:else if icon == 'distribute_right'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="6" height="14" x="4" y="5" rx="2" />
		<rect width="6" height="10" x="14" y="7" rx="2" />
		<path d="M10 2v20" />
		<path d="M20 2v20" />
	</svg>
{:else if icon == 'distribute_top'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="14" height="6" x="5" y="14" rx="2" />
		<rect width="10" height="6" x="7" y="4" rx="2" />
		<path d="M2 14h20" />
		<path d="M2 4h20" />
	</svg>
{:else if icon == 'distribute_middle'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M22 17h-3" />
		<path d="M22 7h-5" />
		<path d="M5 17H2" />
		<path d="M7 7H2" />
		<rect x="5" y="14" width="14" height="6" rx="2" />
		<rect x="7" y="4" width="10" height="6" rx="2" />
	</svg>
{:else if icon == 'distribute_bottom'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<rect width="14" height="6" x="5" y="14" rx="2" />
		<rect width="10" height="6" x="7" y="4" rx="2" />
		<path d="M2 20h20" />
		<path d="M2 10h20" />
	</svg>
{:else if icon == 'zoom_reset'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M3 7V5a2 2 0 0 1 2-2h2" />
		<path d="M17 3h2a2 2 0 0 1 2 2v2" />
		<path d="M21 17v2a2 2 0 0 1-2 2h-2" />
		<path d="M7 21H5a2 2 0 0 1-2-2v-2" />
		<line x1="8" y1="16" x2="8" y2="8" />
		<line x1="16" y1="16" x2="16" y2="8" />
		<line x1="12.03" y1="10.03" x2="12" y2="10" />
		<line x1="12" y1="14" x2="11.97" y2="13.97" />
	</svg>
{:else if icon == 'zoom_fit'}
	<svg width="{size}px" height="{size}px" svg viewBox="0 0 24 24">
		<path d="M3 7V5a2 2 0 0 1 2-2h2" />
		<path d="M17 3h2a2 2 0 0 1 2 2v2" />
		<path d="M21 17v2a2 2 0 0 1-2 2h-2" />
		<path d="M7 21H5a2 2 0 0 1-2-2v-2" />
		<rect width="10" height="8" x="7" y="8" rx="1" />
	</svg>
{/if}

<style>
	svg {
		flex-shrink: 0;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
		stroke-linejoin: round;
		stroke-linecap: round;
	}
</style>
