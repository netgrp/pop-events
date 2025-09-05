<script lang="ts">
	const event: {
		id: number,
		title: string,
		location: string,
		startTime: Date,
		endTime: Date,
		description: string | null
		} = $props();
</script>

<li class="border p-1 bg-white my-10">
	<a href={`/${event.id}`} class="flex flex-row">
		<img alt="picture here">
		<div class="flex flex-col">
			<h1>{event.title}</h1>
			<div>
				<p>{event.location}, {event.startTime} - {event.endTime}</p>
			</div>
			<p>{event.description}</p>
		</div>
	</a>
</li>