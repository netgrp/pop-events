<script lang='ts'>
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<form method="post" action="?/login" use:enhance class="flex flex-col items-center justify-center space-y-4">
	<h1 class="mt-20 text-4xl ">Log ind</h1>

	<input
		name="username"
		placeholder="Brugernavn"
		class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500
		user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"
		required
	/>

	<input
		type="password"
		name="password"
		placeholder="Password"
		class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500
		user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"
		required
	/>
	
	<button class="border-1 border-black rounded-md p-1.5 hover:ring-1 hover:ring-blue-500 hover:border-blue-500 ">Log ind</button>

	<p style='color: darkred'>{form?.message ?? ''}</p>
</form>
