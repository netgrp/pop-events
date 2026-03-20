import { db } from "$lib/server/db";
import { event } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";
import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ params }) => {
	const { id: idInput } = params;
	
	if (typeof idInput != 'string') {
		throw error(400, { message: 'Invalid event id.' });
	}
	const eventId = parseInt(idInput, 16);

	const result = await db
			.select({
				id: event.id,
				title: event.title,
				location: event.location,
				startTime: event.startTime,
				endTime: event.endTime,
				description: event.description,
				image: event.image,
			})
			.from(event)
			.where(eq(event.id, eventId))
			.limit(1);

	const foundEvent = result[0];

	if (!foundEvent) {
		throw error(404, { message: 'No such event' });
	}

	console.log(foundEvent)
	return { foundEvent };
}
