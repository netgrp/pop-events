import { fail } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { db } from "$lib/server/db";
import * as table from '$lib/server/db/schema';


export const actions: Actions = {
	default: async (event) => {
		const formData = await event.request.formData();
		const errorMessage = "An error has occurred."

		const title = formData.get('title');
		if (typeof title !== 'string' || title == "") { return fail(400, { errorMessage: errorMessage }) }

		const startTime = formData.get('startTime');
		if (typeof startTime !== 'string' || !startTime) { return fail(400, { errorMessage: errorMessage }) }
		const parsedStartTime = new Date(startTime);

		const endTime = formData.get('endTime');
		if (typeof endTime !== 'string' || !endTime) { return fail(400, { errorMessage: errorMessage }) }
		const parsedEndTime = new Date(endTime);

		if (parsedStartTime>parsedEndTime) { return fail(400, { errorMessage: errorMessage }) }

		const location = formData.get('location');
		if (typeof location !== 'string' || location == "") { return fail(400, { errorMessage: errorMessage }) }

		const description = formData.get('description');
		if (typeof description !== 'string') { return fail(400, { errorMessage: errorMessage }) }
		
		console.log("title: \'",title,"\', startTime: \'",startTime,"\', endTime: \'",endTime,"\', Location\'",location,"\', Desc: \'",description,"\'");


		try {
			await db.insert(table.event)
			.values({ 
				title: title, 
				startTime: parsedStartTime, 
				endTime: parsedEndTime, 
				location: location, 
				description: description });
		} catch (e) {
			return fail(500, { message: 'An error has occurred with the database' });
		}
	}
}