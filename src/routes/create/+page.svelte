<script lang="ts">
    import { enhance } from "$app/forms";
</script>

<h1>Opret event</h1>
<form method="post" use:enhance>
	<label>
		<input name="title" placeholder="Titel"/>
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
		<input name="location" placeholder="Lokation"/>
	</label>
	<label>
		<input name="description" placeholder="Beskrivelse"/>
	</label>
</form>

<button>Opret event!</button>