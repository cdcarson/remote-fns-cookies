import { query, form, getRequestEvent } from '$app/server';
import type { SerializeOptions } from 'cookie';
import { getCookieFromRequestEvent, setCookie } from '$lib/cookie';
import z from 'zod';

const COOKIE_NAME = 'bad-cookie';
const COOKIE_OPTIONS: SerializeOptions & { path: string } = {
	path: '/bad', // this seems to be the problem, i.e. it's not the the root path
	httpOnly: true,
	secure: true,
	sameSite: 'lax'
};

export const getCookieData = query(async () => {
	const event = getRequestEvent();
	return getCookieFromRequestEvent(event, COOKIE_NAME, COOKIE_OPTIONS);
});
export const updateCookie = form(z.object({}), async () => {
	const event = getRequestEvent();
	const cookieData = getCookieFromRequestEvent(event, COOKIE_NAME, COOKIE_OPTIONS);
	console.log('cookieData', cookieData);
	const value = cookieData.value ? parseInt(cookieData.value) : 0;
	setCookie(event, COOKIE_NAME, (value + 1).toString(), COOKIE_OPTIONS);
});
