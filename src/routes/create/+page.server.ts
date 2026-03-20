import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { db } from "$lib/server/db";
import * as schema from '$lib/server/db/schema';
import { deleteEventImage, writeNewEventImage } from "$lib/imageHandler";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async (event) =>  {
	const { user } = event.locals;

	if (!user) {
		return redirect(302, '/login')
	}

	return { user };
}

/**
 * Stores an image in the database.
 * @param form The formdata with image.
 * @returns The unique image ID.
 */
async function storeSubmissionImage(form: FormData) {
	const image = form.get('image');

	if (!(image instanceof File) || image.size === 0) {
		return fail(400, { message: 'No image found' });
	}

	const originalFilename = image.name;

	const fileSuffix = originalFilename.slice(originalFilename.lastIndexOf('.'));

	const newFilename = await writeNewEventImage(image, fileSuffix);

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
		await deleteEventImage(newFilename);
	}

	if (imageId == undefined) {
		return fail(500, { message: 'Image could not be uploaded' });
	}

	return imageId;
}

export const actions: Actions = {
	submitEvent: async ({ request }) => {
		const formData = await request.formData();

		const title = formData.get('title');
		if (typeof title !== 'string' || title == "") { return fail(400, { errorMessage: "Error with the title occurred." }) }

		const startDate = formData.get('startDate');
		if (typeof startDate !== 'string' || !startDate) { return fail(400, { errorMessage: "Error with the start date occurred." }) }
		const parsedStartDate = new Date(startDate);

		const endDate = formData.get('endDate');
		if (typeof endDate !== 'string' || !endDate) { return fail(400, { errorMessage: "Error with the end date occurred." }) }
		const parsedEndDate = new Date(endDate);

		if (parsedStartDate>parsedEndDate) { return fail(400, { errorMessage: "Start date must precede end date." }) }

		const location = formData.get('location');
		if (typeof location !== 'string' || location == "") { return fail(400, { errorMessage: "Error with location occurred." }) }

		const description = formData.get('description');
		if (typeof description !== 'string') { return fail(400, { errorMessage: "Error with description occurred." }) }

		const imageResult = await storeSubmissionImage(formData);

		if (typeof imageResult !== 'number') {
			return imageResult;
		}

		try {
			await db.insert(schema.event)
			.values({
				title: title,
				startTime: parsedStartDate,
				endTime: parsedEndDate,
				location: location,
				description: description,
				image: imageResult });
			} catch (e) {
				console.error('Error occured while inserting into event table', e);
				return fail(500, { message: 'An error has occurred with the database' });
			}
		return redirect(302, '/')
	}
}
