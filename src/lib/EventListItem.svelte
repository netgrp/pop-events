<script lang="ts">
	import { formatEventDateString } from "$lib/dateStringHandler";

	const event: {
		id: number;
		title: string;
		location: string;
		startTime: Date;
		endTime: Date;
		description: string | null;
		image: number;
	} = $props();

	const formattedDateString = formatEventDateString(
		event.startTime,
		event.endTime,
	);
</script>

<!--
	@component
	Component used to display an event as a list items.
-->

<li>
	<a href="/event/{event.id}">
		<div class="m-2 mb-5">
			<h1 class="text-3xl font-light">{event.title}</h1>
			<p class="font-light">{event.location}, {formattedDateString}</p>
			<p>{event.description}</p>
		</div>
	</a>
</li>
