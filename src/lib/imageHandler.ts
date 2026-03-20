import { createReadableStream } from '@sveltejs/kit/node';
import { open, access, rm, constants as fsConstants, mkdir } from 'fs/promises';
const ASSIGNMENT_IMAGE_DIRECTORY = './event-images';


function generateImageFileName(suffix: string) {
	const uuid = crypto.randomUUID();
	return `${uuid}${suffix}`;
}

function getEventImagePath(filename: string) {
	return `${ASSIGNMENT_IMAGE_DIRECTORY}/${filename}` as const;
}

async function ensureDirectoryExistence(directory: string) {
	try {
		return await access(directory, fsConstants.R_OK | fsConstants.W_OK);
	} catch (e) {
		if (e instanceof Error && 'code' in e && e.code == 'ENOENT') {
			await mkdir(directory);
			return await access(directory);
		} else {
			throw e;
		}
	}
}

export async function openEventImage(filename: string, flags = 'wx', mode = 0o660) {
	await ensureDirectoryExistence(ASSIGNMENT_IMAGE_DIRECTORY);
	const path = getEventImagePath(filename);
	return open(path, flags, mode);
}

/**
 * Writes a new image.
 * @param data The file data.
 * @param imageFileSuffix The image file suffix.
 * @returns The file name of the written image.
 */
export async function writeNewEventImage(data: Blob, imageFileSuffix: string) {
	const filename = generateImageFileName(imageFileSuffix);
	const handle = await openEventImage(filename);
	const bytes = await data.bytes();
	await handle.writeFile(bytes);
	await handle.close();
	return filename;
}

export function createReadableEventImageStream(filename: string) {
	return createReadableStream(getEventImagePath(filename));
}

/**
 * Deletes an event image
 * @param filename The filename of the image
 */

export async function deleteEventImage(filename: string) {
	const path = getEventImagePath(filename);
	return rm(path);
}
