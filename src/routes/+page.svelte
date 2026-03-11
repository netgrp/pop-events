<script lang="ts">
	import MonthYearEventsList from "$lib/MonthYearEventsList.svelte";
    import type { PageProps } from "./$types";
	const { data }: PageProps = $props();
	
</script>
<h1 class=" font-extrabold text-9xl">EVENTS</h1>

<ul>
	{#each data.eventsByMonthYear.entries() as [monthYear, events]}
		<MonthYearEventsList {monthYear} {events}/>
	{/each}	
</ul>
