import type { RequestEvent } from '@sveltejs/kit';
import type { SerializeOptions } from 'cookie';

export const getCookieFromRequestEvent = (
	event: RequestEvent,
	cookieName: string,
	opts: SerializeOptions & { path: string }
) => {
	return {
		value: event.cookies.get(cookieName),
		cookieName,
		cookiePath: opts.path,
		eventPath: event.url.pathname
	};
};

export const setCookie = (
	event: RequestEvent,
	cookieName: string,
	value: string,
	opts: SerializeOptions & { path: string }
) => {
	event.cookies.set(cookieName, value, opts);
};
