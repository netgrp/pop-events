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

<li>
	<a href={`/${event.id}`}>
		<img alt="picture here">
		<div>
			<h1>{event.title}</h1>
			<div>
				<p>{event.location}, {event.startTime} - {event.endTime}</p>
			</div>
			<p>{event.description}</p>
		</div>
	</a>
</li>