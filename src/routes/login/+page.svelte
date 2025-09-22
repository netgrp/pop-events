<script lang='ts'>
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<form method="post" action="?/login" use:enhance class="flex flex-col items-center justify-center space-y-4">
	<h1 class="mt-20 text-4xl ">Login</h1>

	<input
		name="username"
		placeholder="Brugernavn"
		class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
		
	/>

	<input
		type="password"
		name="password"
		placeholder="Password"
		class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
	/>
	
	<button class="border-1 p-1">Login</button>

	<p style='color: darkred'>{form?.message ?? ''}</p>
</form>
