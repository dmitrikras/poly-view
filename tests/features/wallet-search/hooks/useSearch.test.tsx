import { waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useSearch } from '@/features/wallet-search/hooks/useSearch';
import { captureRequests } from '@tests/mocks/capture';
import { publicSearch } from '@tests/mocks/fixtures/trader';
import { gammaUrl } from '@tests/mocks/handlers';
import { renderHookWithProviders } from '@tests/utils/render';

const DEBOUNCE_WAIT = { timeout: 1000 };

describe('useSearch', () => {
	it('searches profiles by name after the debounce', async () => {
		const requests = captureRequests(gammaUrl('public-search'), publicSearch);

		const { result } = renderHookWithProviders(() => useSearch('  rn1 '));

		expect(requests).toHaveLength(0);

		await waitFor(() => expect(result.current.profiles).toHaveLength(1), DEBOUNCE_WAIT);

		const params = requests[0]?.searchParams;
		expect(params?.get('q')).toBe('rn1');
		expect(params?.get('search_profiles')).toBe('true');
		expect(params?.get('limit_per_type')).toBe('10');
	});

	it('does not search for queries shorter than 2 characters', async () => {
		const requests = captureRequests(gammaUrl('public-search'), publicSearch);

		const { result } = renderHookWithProviders(() => useSearch('r'));

		await new Promise((resolve) => {
			setTimeout(resolve, 400);
		});

		expect(requests).toHaveLength(0);
		expect(result.current.profiles).toEqual([]);
	});
});
