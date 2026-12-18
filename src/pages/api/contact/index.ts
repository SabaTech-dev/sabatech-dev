import type { APIRoute } from 'astro';

// NOTE: This file is for local dev only. Production uses the Cloudflare Pages
// Function at functions/api/contact.ts (static build doesn't execute API routes).
// All logic lives in the shared module src/lib/contact.ts.

import {
	handleContactPost,
	handleContactOptions,
	type ContactEnv,
} from '../../../lib/contact.ts';

export const POST: APIRoute = async ({ request }) => {
	return handleContactPost(request, process.env as ContactEnv);
};

export const OPTIONS: APIRoute = async ({ request }) => {
	return handleContactOptions(request);
};
