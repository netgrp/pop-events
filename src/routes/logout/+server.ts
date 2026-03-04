import * as auth from '$lib/server/auth';
import { error, redirect } from "@sveltejs/kit";
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async (event) => {
	if (await auth.logout(event)) {
		return redirect(302, '/');
	} else {
		return error(401);
	}
};
