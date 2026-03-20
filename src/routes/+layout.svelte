<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/pop-opti-nofont.svg';
	
	let { children, data } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>POP Events</title>
</svelte:head>

<div class="flex flex-col h-screen">
	<!-- <header class="h-max border-b-2 z-10 bg-white">
		<nav class="flex">
			<div class="flex-1">
				{#if data.user}
					<div class="flex flex-col">
						<p>logged in as {data.user.username}</p>
						<form method='post' action='/logout'>
							<button class="">logout</button>
						</form>
					</div>

				{:else}
					<a href="/login">login</a>
				{/if}
			</div>
			<div class="flex flex-6 items-center justify-center">
				<a class="text-5xl font-bold" href="/"> POP Events</a>
			</div>
			<div class="flex-1">
				{#if data.user}
					<a href="/create">create event</a>
				{/if}
			</div>
		</nav>
	</header> -->

	<main class="flex flex-col grow">
		<div id="wrapper" class="w-6/10 mx-auto self-center h-full bg-white no-scrollbar overflow-scroll">
			{@render children?.()}	
		</div>
	</main>
</div>

<style>
	@layer utilities {
		/* Hide scrollbar for Chrome, Safari and Opera */
		.no-scrollbar::-webkit-scrollbar {
			display: none;
		}
		/* Hide scrollbar for IE, Edge and Firefox */
		.no-scrollbar {
			-ms-overflow-style: none;  /* IE and Edge */
			scrollbar-width: none;  /* Firefox */
		}
	}
</style>