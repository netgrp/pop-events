<script lang="ts">
	const event: {
		id: number,
		title: string,
		location: string,
		startTime: Date,
		endTime: Date,
		description: string | null,
		image: number,
	} = $props();

	let formattedDateString = $state("");
	if (event.startTime.getDate() == event.endTime.getDate()
		&& event.startTime.getMonth() == event.endTime.getMonth()) {
		formattedDateString = `${event.startTime.getDate()}/${event.startTime.getMonth()+1}, ${String(event.startTime.getHours()).padStart(2,"0")}:${String(event.startTime.getMinutes()).padStart(2,"0")} - ${String(event.endTime.getHours()).padStart(2,"0")}:${String(event.endTime.getMinutes()).padStart(2,"0")}`;
	} else {
		formattedDateString = `${event.startTime.getDate()}/${event.startTime.getMonth()+1} kl. ${String(event.startTime.getHours()).padStart(2,"0")}:${String(event.startTime.getMinutes()).padStart(2,"0")} - ${event.endTime.getDate()}/${event.endTime.getMonth()+1} kl. ${String(event.endTime.getHours()).padStart(2,"0")}:${String(event.endTime.getMinutes()).padStart(2,"0")}`;
	}
	const imageString = event.image.toString(16);
</script>

<li class="mb-5">
	<!-- TODO: set link to event route. -->
	<a href="/">
		<h1 class="text-3xl font-light">{event.title}</h1>
		<p class="font-light">{event.location}, {formattedDateString}</p>
		<p>{event.description}</p>
	</a>
</li>