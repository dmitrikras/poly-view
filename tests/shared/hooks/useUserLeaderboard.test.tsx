import { waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useUserLeaderboard } from '@/shared/hooks/useUserLeaderboard';
import { captureRequests } from '@tests/mocks/capture';
import { TRADER_PROXY_ADDRESS, publicProfile } from '@tests/mocks/fixtures/trader';
import { gammaUrl } from '@tests/mocks/handlers';
import { renderHookWithProviders } from '@tests/utils/render';

describe('useUserLeaderboard', () => {
	it('loads the rank of the given trader without a profile lookup', async () => {
		const profileRequests = captureRequests(gammaUrl('public-profile'), publicProfile);

		const { result } = renderHookWithProviders(() => useUserLeaderboard(TRADER_PROXY_ADDRESS));

		await waitFor(() => expect(result.current.rankVolume).toBe(12));
		expect(profileRequests).toHaveLength(0);
	});

	it('does not request anything without an address', () => {
		const { result } = renderHookWithProviders(() => useUserLeaderboard(''));

		expect(result.current.rankVolume).toBeUndefined();
	});
});
