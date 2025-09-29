import { cleanup } from '@testing-library/react';
import { transferableAbortController } from 'node:util';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';
import { server } from '@tests/mocks/server';

const nodeAbortController = transferableAbortController();
globalThis.AbortController = nodeAbortController.constructor as typeof AbortController;
globalThis.AbortSignal = nodeAbortController.signal.constructor as typeof AbortSignal;

vi.mock('@/services/i18n/index', async () => {
	const { testI18n } = await import('@tests/utils/i18n');
	const languages = await import('@/services/i18n/languages');

	return { ...languages, default: testI18n };
});

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

afterEach(() => {
	cleanup();
	server.resetHandlers();
	localStorage.clear();
});

afterAll(() => server.close());
