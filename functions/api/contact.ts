import {
	handleContactPost,
	handleContactOptions,
	type ContactEnv,
} from '../../src/lib/contact.ts';

export interface Env extends ContactEnv {}

export const onRequestOptions: PagesFunction<Env> = async ({ request }) => {
	return handleContactOptions(request);
};

export const onRequestPost: PagesFunction<Env> = async ({
	request,
	env,
}) => {
	return handleContactPost(request, env);
};
