import { waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useAirdropEligibility } from '@/features/airdrop/hooks/useAirdropEligibility';
import { captureRequests, failRequests } from '@tests/mocks/capture';
import {
	TRADER_INPUT_ADDRESS,
	TRADER_PROXY_ADDRESS,
	userVolume
} from '@tests/mocks/fixtures/trader';
import { dataApiUrl } from '@tests/mocks/handlers';
import { renderHookWithProviders } from '@tests/utils/render';

const NOW = 1_759_190_400;

describe('useAirdropEligibility', () => {
	beforeEach(() => {
		vi.useFakeTimers({ toFake: ['Date'] });
		vi.setSystemTime(NOW * 1000);
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('scores the proxy wallet from its stats and last 30 days of volume', async () => {
		const volumeRequests = captureRequests(dataApiUrl('user-volume'), userVolume);

		const { result } = renderHookWithProviders(() => useAirdropEligibility(TRADER_INPUT_ADDRESS));

		await waitFor(() => expect(result.current.eligibility).toBeDefined());

		const start = Number(volumeRequests[0]?.searchParams.get('start'));

		expect(volumeRequests[0]?.searchParams.get('user')).toBe(TRADER_PROXY_ADDRESS);
		expect(start).toBe(NOW - 30 * 86_400);
		expect(result.current.proxyAddress).toBe(TRADER_PROXY_ADDRESS);
		expect(
			result.current.eligibility?.criteria.find(({ key }) => key === 'recentVolume')?.value
		).toBe(420_000);
		expect(result.current.eligibility?.criteria.find(({ key }) => key === 'accountAge')?.value).toBe(
			9
		);
		expect(result.current.eligibility?.score).toBe(84);
		expect(result.current.eligibility?.tier).toBe('high');
	});

	it('does not request anything without an address', () => {
		const volumeRequests = captureRequests(dataApiUrl('user-volume'), userVolume);

		const { result } = renderHookWithProviders(() => useAirdropEligibility(''));

		expect(result.current.eligibility).toBeUndefined();
		expect(volumeRequests).toHaveLength(0);
	});

	it('reports an error when the stats fail to load', async () => {
		failRequests(dataApiUrl('user-stats'));

		const { result } = renderHookWithProviders(() => useAirdropEligibility(TRADER_INPUT_ADDRESS));

		await waitFor(() => expect(result.current.isError).toBe(true));
	});
});
