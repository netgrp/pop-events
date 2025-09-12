<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

	<header class="h-max border-b-2">
		<nav class="flex">
			<div class="flex-1">1</div>
			<div class="flex flex-6 items-center justify-center">
				<a class="text-5xl font-bold" href="/"> POP Events</a>
			</div>
			<div class="flex-1">
				<a href="/create">create event</a>
			</div>
		</nav>
	</header>

	<main class="flex flex-col bg-[url(src/lib/assets/pop_panorama.jpg)] bg-center">
		<div id="wrapper" class="w-7/10 self-center h-screen bg-white">
		{@render children?.()}
		</div>
	</main>
