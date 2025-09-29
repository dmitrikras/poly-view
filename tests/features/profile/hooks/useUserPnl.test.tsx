import { waitFor } from '@testing-library/react';
import { delay, http, HttpResponse } from 'msw';
import { describe, expect, it } from 'vitest';
import { getPnlStats, useUserPnl } from '@/features/profile/hooks/useUserPnl';
import type { PnlInterval } from '@/services/api/profile.types';
import { captureRequests } from '@tests/mocks/capture';
import { TRADER_PROXY_ADDRESS, userPnl } from '@tests/mocks/fixtures/trader';
import { dataApiUrl } from '@tests/mocks/handlers';
import { server } from '@tests/mocks/server';
import { renderHookWithProviders } from '@tests/utils/render';

describe('useUserPnl', () => {
	it('adds realized and unrealized PnL for each point', async () => {
		const { result } = renderHookWithProviders(() => useUserPnl(TRADER_PROXY_ADDRESS, '1m'));

		await waitFor(() => expect(result.current.pnlHistory).toHaveLength(3));

		expect(result.current.pnlHistory).toEqual([
			{ timestamp: 1_759_017_600, value: 750 },
			{ timestamp: 1_759_060_800, value: 1200 },
			{ timestamp: 1_759_104_000, value: 300 }
		]);
	});

	it('keeps the previous range visible while the next one loads', async () => {
		server.use(
			http.get(dataApiUrl('user-pnl'), async ({ request }) => {
				if (new URL(request.url).searchParams.get('interval') !== '1w') {
					return HttpResponse.json(userPnl);
				}

				await delay(50);

				return HttpResponse.json({
					data: { ...userPnl.data, points: [{ timestamp: 1, realized_pnl: 5, unrealized_pnl: 0 }] }
				});
			})
		);

		const { result, rerender } = renderHookWithProviders(
			({ interval }: { interval: PnlInterval }) => useUserPnl(TRADER_PROXY_ADDRESS, interval),
			{ initialProps: { interval: '1m' } }
		);

		await waitFor(() => expect(result.current.pnlHistory).toHaveLength(3));

		rerender({ interval: '1w' });

		await waitFor(() => expect(result.current.isPnlFetching).toBe(true));
		expect(result.current.pnlHistory).toHaveLength(3);
		expect(result.current.isPnlLoading).toBe(false);

		await waitFor(() => expect(result.current.pnlHistory).toEqual([{ timestamp: 1, value: 5 }]));
	});

	it('does not request anything without an address', () => {
		const requests = captureRequests(dataApiUrl('user-pnl'), userPnl);

		const { result } = renderHookWithProviders(() => useUserPnl('', '1m'));

		expect(result.current.pnlHistory).toEqual([]);
		expect(requests).toHaveLength(0);
	});
});

describe('getPnlStats', () => {
	it('returns start, end, peak, low and the largest drop from a peak', () => {
		expect(
			getPnlStats([
				{ timestamp: 1, value: 100 },
				{ timestamp: 2, value: 500 },
				{ timestamp: 3, value: 200 },
				{ timestamp: 4, value: 700 },
				{ timestamp: 5, value: 600 }
			])
		).toEqual({ start: 100, end: 600, peak: 700, low: 100, maxDrawdown: 300 });
	});

	it('returns a low below the starting value when the series dips under it', () => {
		expect(
			getPnlStats([
				{ timestamp: 1, value: 300 },
				{ timestamp: 2, value: 100 },
				{ timestamp: 3, value: 500 }
			])
		).toEqual({ start: 300, end: 500, peak: 500, low: 100, maxDrawdown: 200 });
	});

	it('returns zeros for an empty history', () => {
		expect(getPnlStats([])).toEqual({ start: 0, end: 0, peak: 0, low: 0, maxDrawdown: 0 });
	});
});
