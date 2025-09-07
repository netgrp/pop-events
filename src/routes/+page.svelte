<script lang="ts">
    import EventListItem from "$lib/EventListItem.svelte";
    import type { PageProps } from "./$types";
	const { data }: PageProps = $props();
</script>

<ul>
{#each data.events as event}
	<EventListItem { ...event } />
{/each}
</ul>
<h1 class="text-3xl font-bold underline">Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
