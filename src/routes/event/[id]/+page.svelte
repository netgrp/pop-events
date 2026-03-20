<script lang="ts">
	const { data } = $props();
	const event = data.foundEvent;	
</script>

<h1>{event.title}</h1>
<h2>{event.location}</h2>
<img src="/img/{event.image.toString(16)}" alt='Event img.' class="w-xs">
