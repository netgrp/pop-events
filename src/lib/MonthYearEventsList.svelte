<script lang="ts">
    import EventListItem from "$lib/EventListItem.svelte";
	const months = [ "January", "February", "March", "April", "May", "June", 
           "July", "August", "September", "October", "November", "December" ];
	
	const data: {
		monthYear: {
			month: number,
			year: number,
		},
		events: {
			id: number,
			title: string,
			location: string,
			startTime: Date,
			endTime: Date,
			description: string | null,
			image: number,
		}[],
	} = $props();
</script>

<div class="flex flex-row border-t-1 mb-16 pt-2">
	<p class="font-extrabold text-3xl w-xs">{months[data.monthYear.month]} {data.monthYear.year}</p>
	<div class="flex flex-col">
		{#each data.events as event}
			<EventListItem { ...event }/>
		{/each}
	</div>
</div>
