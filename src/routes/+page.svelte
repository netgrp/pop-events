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
