import { createReadableStream } from '@sveltejs/kit/node';
import { open, access, rm, constants as fsConstants, mkdir } from 'fs/promises';
const ASSIGNMENT_IMAGE_DIRECTORY = './event-images';


function generateImageFileName(suffix: string) {
	const uuid = crypto.randomUUID();
	return `${uuid}${suffix}`;
}

function getAssignmentImagePath(filename: string) {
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

export async function openAssignmentImage(filename: string, flags = 'wx', mode = 0o660) {
	await ensureDirectoryExistence(ASSIGNMENT_IMAGE_DIRECTORY);
	const path = getAssignmentImagePath(filename);
	return open(path, flags, mode);
}

export async function writeNewAssignmentImage(data: Blob, imageFileSuffix: string) {
	const filename = generateImageFileName(imageFileSuffix);
	const handle = await openAssignmentImage(filename);
	const bytes = await data.bytes();
	await handle.writeFile(bytes);
	await handle.close();
	return filename;
}

export function createReadableAssignmentImageStream(filename: string) {
	return createReadableStream(getAssignmentImagePath(filename));
}

export async function deleteAssignmentImage(filename: string) {
	const path = getAssignmentImagePath(filename);
	return rm(path);
}
