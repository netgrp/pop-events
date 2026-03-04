import { db } from "$lib/server/db";
import { eventImage } from "$lib/server/db/schema";
import { eq } from "drizzle-orm";
import { error } from "@sveltejs/kit";
import { createReadableAssignmentImageStream } from "$lib/imageHandler";
import type { RequestHandler } from "./$types";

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
	const stream = createReadableAssignmentImageStream(filename);

	return new Response(stream);
}
