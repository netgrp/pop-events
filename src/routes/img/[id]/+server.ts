import { db } from "$lib/server/db";
import { eventImage } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";
import { error } from "@sveltejs/kit";
import { createReadableEventImageStream } from "$lib/imageHandler";
import type { RequestHandler } from "./$types";

/**
 * Server-side API endpoint for getting readable image streams.
 * @param params Url-parameter passed in `/img/[id]`.
 * @returns a readable stream of the image with the id passed in `params`.
 */
export const GET: RequestHandler = async ({ params }) => {
	const { id: idInput } = params;
	
	if (!/^[0-9a-f]+$/.test(idInput)) {
		return error(400, { message: 'Invalid image ID' });
	}

	const imageId = parseInt(idInput, 16);

	const [{ filename = null } = {}] = await db
		.select({ filename: eventImage.fileName })
		.from(eventImage)
		.where(eq(eventImage.id, imageId));

	if (filename == null) {
		return error(404, { message: 'No such image' });
	}
	const stream = createReadableEventImageStream(filename);

	return new Response(stream);
}
