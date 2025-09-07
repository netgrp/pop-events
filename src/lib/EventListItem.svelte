<script lang="ts">
	const event: {
		id: number,
		title: string,
		location: string,
		startTime: Date,
		endTime: Date,
		description: string | null
		} = $props();
	
	const options = {
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
	};

	let formattedDateString = $state("");
	if (event.startTime.getDate() == event.endTime.getDate()
		&& event.startTime.getMonth() == event.endTime.getMonth()) {
		formattedDateString = `${event.startTime.getDate()}/${event.startTime.getMonth()}, ${String(event.startTime.getHours()).padStart(2,"0")}:${String(event.startTime.getMinutes()).padStart(2,"0")} - ${String(event.endTime.getHours()).padStart(2,"0")}:${String(event.endTime.getMinutes()).padStart(2,"0")}`;
	} else {
		formattedDateString = `${event.startTime.getDate()}/${event.startTime.getMonth()} kl. ${String(event.startTime.getHours()).padStart(2,"0")}:${String(event.startTime.getMinutes()).padStart(2,"0")} - ${event.endTime.getDate()}/${event.endTime.getMonth()} kl. ${String(event.endTime.getHours()).padStart(2,"0")}:${String(event.endTime.getMinutes()).padStart(2,"0")}`;
	}
</script>

<li class="border p-1 bg-white my-10">
	<a href={`/${event.id}`} class="flex flex-row gap-2">
		<img alt="pic" class="flex-2 border-4">
		<div class="flex flex-col flex-7">
			<h1 class="text-3xl font-bold">{event.title}</h1>
			<div>
				<p class="font-light text-xl text-gray-400">{event.location}, {formattedDateString}</p>
			</div>
			<p>{event.description}</p>
		</div>
	</a>
</li>