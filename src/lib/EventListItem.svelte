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
		formattedDateString = `${event.startTime.getDate()}/${event.startTime.getMonth()}, ${String(event.startTime.getHours()).padStart(2,"0")}:${String(event.startTime.getMinutes()).padStart(2,"0")} - ${String(event.endTime.getHours()).padStart(2,"0")}:${String(event.endTime.getMinutes()).padStart(2,"0")}`;
	} else {
		formattedDateString = `${event.startTime.getDate()}/${event.startTime.getMonth()} kl. ${String(event.startTime.getHours()).padStart(2,"0")}:${String(event.startTime.getMinutes()).padStart(2,"0")} - ${event.endTime.getDate()}/${event.endTime.getMonth()} kl. ${String(event.endTime.getHours()).padStart(2,"0")}:${String(event.endTime.getMinutes()).padStart(2,"0")}`;
	}
	const imageString = event.image.toString(16);
</script>

<li class="border p-1 bg-white mb-10">
	<a href={`/${event.id}`} class="flex flex-row gap-2">
		<img alt="pic" class="flex-2 border-4 aspect-[1/1.414] max-h-120" src='/img/{imageString}'>
		<div class="flex flex-col flex-8">
			<h1 class="text-3xl font-bold">{event.title}</h1>
			<div>
				<p>{event.location}, {formattedDateString}</p>
			</div>
			<p>{event.description}</p>
		</div>
	</a>
</li>