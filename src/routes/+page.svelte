<script lang="ts">
	import MonthYearEventsList from "$lib/MonthYearEventsList.svelte";
    import type { PageProps } from "./$types";
	const { data }: PageProps = $props();
	
</script>
<div class="flex flex-row mb-5 mt-5">
	<h1 class="font-extrabold text-9xl flex-1">EVENTS</h1>
	<h3 class="font-extrabold text-3xl max-w-xs text-right">INFORMATION ABOUT EVENTS AT THE P. O. PEDERSEN DORMITORY</h3>
</div>
<h2 class="font-extrabold text-4xl mt-5 mb-5 bg-black text-white">UPCOMING EVENTS</h2>

<ul>
	{#each data.eventsByMonthYear.entries() as [monthYear, events]}
		<MonthYearEventsList {monthYear} {events}/>
	{/each}	
</ul>
