import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { ShareCard } from '@/features/share-card/share-card';
import {
	TRADER_INPUT_ADDRESS,
	TRADER_PROXY_ADDRESS,
	publicProfile
} from '@tests/mocks/fixtures/trader';
import { gammaUrl } from '@tests/mocks/handlers';
import { server } from '@tests/mocks/server';
import { renderWithProviders } from '@tests/utils/render';

const SHORT_ADDRESS = '0x2005…75ea';

describe('ShareCard', () => {
	it('shortens a wallet address used as the username', async () => {
		server.use(
			http.get(gammaUrl('public-profile'), () =>
				HttpResponse.json({ ...publicProfile, name: `${TRADER_PROXY_ADDRESS}-1759190400` })
			)
		);

		renderWithProviders(<ShareCard address={TRADER_INPUT_ADDRESS} />);

		expect(await screen.findByText(SHORT_ADDRESS)).toBeTruthy();
		expect(screen.getByRole('heading', { level: 4 }).textContent).toMatch(
			new RegExp(`^${SHORT_ADDRESS} traded `)
		);
		expect(document.body.textContent).not.toContain(TRADER_PROXY_ADDRESS);
	});

	it('keeps a regular username as it is', async () => {
		renderWithProviders(<ShareCard address={TRADER_INPUT_ADDRESS} />);

		expect(await screen.findByText('RN1')).toBeTruthy();
		expect(screen.getByRole('heading', { level: 4 }).textContent).toMatch(/^RN1 traded /);
	});
});
