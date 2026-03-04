import { fail } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { db } from "$lib/server/db";
import * as schema from '$lib/server/db/schema';
import { deleteAssignmentImage, writeNewAssignmentImage } from "$lib/imageHandler";

async function storeSubmissionImage(form: FormData) {
	const image = form.get('image');

	if (!(image instanceof File) || image.size === 0) {
		return fail(400, { message: 'No image found' });
	}

	const originalFilename = image.name;

	const fileSuffix = originalFilename.slice(originalFilename.lastIndexOf('.'));

	const newFilename = await writeNewAssignmentImage(image, fileSuffix);

	let imageId: number | undefined;

	try {
		const [{ insertedId }] = await db
			.insert(schema.eventImage)
			.values({
				fileName: newFilename,
				fileType: fileSuffix
			 })
			.returning({ insertedId: schema.eventImage.id });
		imageId = insertedId;
	} catch (e) {
		await deleteAssignmentImage(newFilename);
	}

	if (imageId == undefined) {
		return fail(500, { message: 'image could not be uploaded' });
	}

	return imageId;
}

export const actions: Actions = {
	submitEvent: async ({ locals, request, ...event }) => {
		const formData = await request.formData();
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

		const imageResult = await storeSubmissionImage(formData);

		if (typeof imageResult !== 'number') {
			return imageResult;
		}

		
		console.log("title: \'",title,"\', startTime: \'",startTime,"\', endTime: \'",endTime,"\', Location\'",location,"\', Desc: \'",description,"\'");


		try {
			await db.insert(schema.event)
			.values({
				title: title, 
				startTime: parsedStartTime, 
				endTime: parsedEndTime, 
				location: location, 
				description: description,
				image: imageResult });
		} catch (e) {
			return fail(500, { message: 'An error has occurred with the database' });
		}
	}
}