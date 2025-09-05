<script lang="ts">
    import EventListItem from "$lib/EventListItem.svelte";
    import type { PageProps } from "./$types";
	const { data }: PageProps = $props();
</script>

<ul>
{#each data.events as { id, title, location, startTime, endTime, description }}
	<!-- TODO: Fix this. Does NOT feel right -->
	<EventListItem { id } { title } { location } { startTime } { endTime } { description } />
{/each}
</ul>
<h1 class="text-3xl font-bold underline">Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
