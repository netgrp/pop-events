<script lang="ts">
    import { enhance } from "$app/forms";
</script>

<h1>Opret event</h1>
<form method="post" use:enhance>
	<label>
		Titel:
		<input name="title" type="text"/>
	</label>
	<label>
		Starttidspunkt:
		<input type="datetime-local" name="startTime"/>
	</label>
	<label>
		Sluttidspunkt:
		<input type="datetime-local" name="endTime"/>
	</label>
	<label>
		Lokation:
		<input name="location" type="text"/>
	</label>
	<label>
		Beskrivelse:
		<input name="description" type="text"/>
	</label>
</form>

<button>Opret event!</button>