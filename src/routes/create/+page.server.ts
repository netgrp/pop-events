import { fail, redirect } from "@sveltejs/kit";
import type { Actions } from "./$types";
import { db } from "$lib/server/db";
import * as schema from '$lib/server/db/schema';
import { deleteAssignmentImage, writeNewAssignmentImage } from "$lib/imageHandler";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async (event) =>  {
	const { user } = event.locals;

	if (!user) {
		return redirect(302, '/login')
	}

	return { user };
}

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

		const startDate = formData.get('startDate');
		if (typeof startDate !== 'string' || !startDate) { return fail(400, { errorMessage: errorMessage }) }
		const parsedStartDate = new Date(startDate);

		const endDate = formData.get('endDate');
		if (typeof endDate !== 'string' || !endDate) { return fail(400, { errorMessage: errorMessage }) }
		const parsedEndDate = new Date(endDate);

		if (parsedStartDate>parsedEndDate) { return fail(400, { errorMessage: errorMessage }) }

		const location = formData.get('location');
		if (typeof location !== 'string' || location == "") { return fail(400, { errorMessage: errorMessage }) }

		const description = formData.get('description');
		if (typeof description !== 'string') { return fail(400, { errorMessage: errorMessage }) }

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
			console.log("title: \'",title,"\', startTime: \'",startDate,"\', endTime: \'",endDate,"\', Location\'",location,"\', Desc: \'",description,"\'");
		
	}
}
