<script lang="ts">
    import type { PageProps } from "./$types";
	const { data }: PageProps = $props();
</script>

{#each data.events as { title, location, startTime, endTime, description }}
	<!-- Do something... -->
{/each}
<h1 class="text-3xl font-bold underline">Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
