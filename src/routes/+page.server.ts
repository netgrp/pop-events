import type { PageServerLoad } from "./$types";
import { db } from "$lib/server/db";
import * as schema from "$lib/server/db/schema";
import { asc, gte, sql } from "drizzle-orm";



export const load: PageServerLoad = async () => {
	const events = await db
		.select({
			id: schema.event.id,
			title: schema.event.title,
			location: schema.event.location,
			startTime: schema.event.startTime,
			endTime: schema.event.endTime,
			description: schema.event.description,
			image: schema.event.image,
		})
		.from(schema.event)
		.where(gte(schema.event.endTime, sql`now()`))
		.orderBy(asc(schema.event.startTime));

	const eventsByMonthYear = new Map<
		{ month: number; year: number },
		typeof events
		>();
	
	for (const event of events) {
		const month = event.startTime.getMonth();
		const year = event.startTime.getFullYear();

		let key = [...eventsByMonthYear.keys()].find(
			k => k.month === month && k.year === year
		);

		if (!key) {
			key = { month, year };
			eventsByMonthYear.set(key, []);
		}

		eventsByMonthYear.get(key)!.push(event);
	}
	return { events, eventsByMonthYear };
};
