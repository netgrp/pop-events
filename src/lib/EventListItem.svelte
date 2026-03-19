<script lang="ts">
    import { formatEventDateString } from "$lib/dateStringHandler";

	const event: {
		id: number,
		title: string,
		location: string,
		startTime: Date,
		endTime: Date,
		description: string | null,
		image: number,
	} = $props();

	const formattedDateString = formatEventDateString(event.startTime, event.endTime);

	const imageString = event.image.toString(16);
</script>

<li>
	<a href="/">
	<!-- TODO: set link to event route. -->
		<div class="m-2 mb-5">
			<h1 class="text-3xl font-light">{event.title}</h1>
			<p class="font-light">{event.location}, {formattedDateString}</p>
			<p>{event.description}</p>
		</div>
	</a>
</li>
