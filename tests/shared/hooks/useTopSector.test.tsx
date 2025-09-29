import { http, HttpResponse } from 'msw';
import { waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useTopSector } from '@/shared/hooks/useTopSector';
import { server } from '@tests/mocks/server';
import { TRADER_PROXY_ADDRESS } from '@tests/mocks/fixtures/trader';
import { dataApiUrl } from '@tests/mocks/handlers';
import { renderHookWithProviders } from '@tests/utils/render';

const VOLUME_BY_CATEGORY: Record<string, number> = { politics: 500, sports: 2000, crypto: 1200 };

describe('useTopSector', () => {
	it('picks the category with the most volume', async () => {
		server.use(
			http.get(dataApiUrl('leaderboard'), ({ request }) => {
				const category = new URL(request.url).searchParams.get('category') ?? '';

				return HttpResponse.json({
					data: { user_id: TRADER_PROXY_ADDRESS, volume: VOLUME_BY_CATEGORY[category] ?? 0 }
				});
			})
		);

		const { result } = renderHookWithProviders(() => useTopSector(TRADER_PROXY_ADDRESS));

		await waitFor(() => expect(result.current.isTopSectorLoading).toBe(false));
		expect(result.current.topSector).toBe('sports');
	});

	it('has no top sector when the trader has no volume', async () => {
		const { result } = renderHookWithProviders(() => useTopSector(TRADER_PROXY_ADDRESS));

		await waitFor(() => expect(result.current.isTopSectorLoading).toBe(false));
		expect(result.current.topSector).toBeUndefined();
	});

	it('does not request anything without an address', () => {
		const { result } = renderHookWithProviders(() => useTopSector(''));

		expect(result.current.isTopSectorLoading).toBe(false);
		expect(result.current.topSector).toBeUndefined();
	});
});
