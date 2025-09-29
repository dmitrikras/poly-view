import { waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useProfile } from '@/shared/hooks/useProfile';
import { captureRequests, failRequests } from '@tests/mocks/capture';
import {
	TRADER_INPUT_ADDRESS,
	TRADER_PROXY_ADDRESS,
	publicProfile,
	userStats
} from '@tests/mocks/fixtures/trader';
import { dataApiUrl, gammaUrl } from '@tests/mocks/handlers';
import { renderHookWithProviders } from '@tests/utils/render';

describe('useProfile', () => {
	it('loads the profile, then the stats of its proxy wallet', async () => {
		const profileRequests = captureRequests(gammaUrl('public-profile'), publicProfile);
		const statsRequests = captureRequests(dataApiUrl('user-stats'), userStats);

		const { result } = renderHookWithProviders(() => useProfile(TRADER_INPUT_ADDRESS));

		await waitFor(() => expect(result.current.isProfileStatsLoading).toBe(false));
		await waitFor(() => expect(result.current.profileStats.trades).toBe(240_003));

		expect(profileRequests[0]?.searchParams.get('address')).toBe(TRADER_INPUT_ADDRESS);
		expect(statsRequests[0]?.searchParams.get('user')).toBe(TRADER_PROXY_ADDRESS);
		expect(result.current.adresses.proxyAddress).toBe(TRADER_PROXY_ADDRESS);
		expect(result.current.profile.name).toBe('RN1');
	});

	it('does not request anything without an address', () => {
		const profileRequests = captureRequests(gammaUrl('public-profile'), publicProfile);

		const { result } = renderHookWithProviders(() => useProfile(''));

		expect(result.current.isProfileLoading).toBe(false);
		expect(profileRequests).toHaveLength(0);
	});

	it('reports an error when the stats fail to load', async () => {
		failRequests(dataApiUrl('user-stats'));

		const { result } = renderHookWithProviders(() => useProfile(TRADER_INPUT_ADDRESS));

		await waitFor(() => expect(result.current.isProfileStatsError).toBe(true));
		expect(result.current.isProfileError).toBe(false);
	});
});
