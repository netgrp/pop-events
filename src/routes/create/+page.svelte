<script lang="ts">
    import { enhance } from "$app/forms";
</script>

<form method="post" action="?/submitEvent" class="flex flex-col items-center justify-center space-y-8" use:enhance>
	<h1 class="text-5xl my-8">Opret event</h1>
	
	<div class = "flex flex-row">
		<div class="flex flex-col space-y-4 w-1/2 px-2">
			<input name="title" type="text" placeholder="Titel" required
			class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>
			
			<input name="location" type="text" placeholder="Lokation" required
			class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>

			
			<div class="flex flex-row space-x-2">
				<input type="date" name="startDate" required
				class="w-7/10 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>
				
				<input type="time" name="startTime" required
				class="w-fit border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>
			</div>
			
			<div class="flex flex-row space-x-2">
				<input type="date" name="endDate" required
				class="w-7/10 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>
				
				<input type="time" name="endTime" required
				class="w-fit border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 user-invalid:focus:border-red-500 user-invalid:focus:ring-red-500 user-invalid:border-red-500"/>
			</div>
			<label for="image" class="mb-1">
				Upload en plakat:
			</label>
			<input type="file" name="image" formenctype="multipart/form-data" required
			class=" mb-1 file:mr-4 file:rounded-md file:border file:border-gray-300 file:shadow-sm file:px-4 file:py-2 file:text-black hover:file:border-blue-500 hover:file:ring-blue-500" aria-describedby="file_input_help"/>
			<p class="mt-0 text-sm text-gray-500" id="file_input_help">PNG, JPG or PDF.</p>
		</div>
		<div class="flex flex-col w-full px-2">
			<textarea name="description" placeholder="Beskrivelse..."
			class="border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 resize-none h-full"></textarea>
		</div>
	</div>

	<button class="border-1 p-1 post">Opret event!</button>	
</form>

