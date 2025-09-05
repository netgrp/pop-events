<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div id="wrapper" class="flex flex-col min-h-screen">
	<header class="h-max border-b-2">
		<nav class="flex">
			<div class="grow-1">1</div>
			<div class="flex grow-6 items-center justify-center">
				<a class="text-5xl font-bold" href="/"> POP Events</a>
			</div>
			<div class="grow-1">
				<a href="/create">create event</a>
			</div>
		</nav>
	</header>

	<main class="w-3/5 self-center h-screen bg-gray-100">
		{@render children?.()}
	</main>
</div>
