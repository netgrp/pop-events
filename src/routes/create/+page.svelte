<script lang="ts">
    import { enhance } from "$app/forms";
</script>

<h1 class="text-5xl my-8">Opret event</h1>

<form method="post" class="flex flex-col items-center justify-center space-y-8" use:enhance>
	<input name="title" type="text" placeholder="Titel" required 
	class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>
	
	<input name="location" type="text" placeholder="Lokation" required
	class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>
	
	<input name="description" type="text" placeholder="Beskrivelse..."
	class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"/>

	<label for="startTime" class="my-0">
		Starttidspunkt:
	</label>
	<input type="datetime-local" name="startTime" required
	class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>

	<label for="endTime" class="my-0">
		Sluttidspunkt:
	</label>
	<input type="datetime-local" name="endTime" required
	class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>
	
	<input type="file" name="image" formenctype="multipart/form-data" required
	class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>

	<button class="border-1 p-1">Opret event!</button>
</form>