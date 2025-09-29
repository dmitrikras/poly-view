import { http, HttpResponse } from 'msw';
import type { JsonBodyType } from 'msw';
import { server } from '@tests/mocks/server';

export const captureRequests = (url: string, body: JsonBodyType) => {
	const requests: Array<URL> = [];

	server.use(
		http.get(url, ({ request }) => {
			requests.push(new URL(request.url));

			return HttpResponse.json(body);
		})
	);

	return requests;
};

export const failRequests = (url: string, status = 500) => {
	server.use(http.get(url, () => HttpResponse.json({ error: 'failed' }, { status })));
};
