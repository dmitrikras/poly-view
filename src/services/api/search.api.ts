import { POLYMARKET_GAMMA_API_URL } from '@/lib/constants';
import { fetchJson } from '@/services/api/fetch-json';
import type { ProfileSearch } from '@/types/api.types';

export const fetchPublicSearch = (query: string, signal?: AbortSignal) => {
	const params = new URLSearchParams({
		q: query,
		search_profiles: 'true',
		search_tags: 'false',
		limit_per_type: '10'
	});

	return fetchJson<ProfileSearch>(
		`${POLYMARKET_GAMMA_API_URL}/public-search?${params}`,
		'Failed to search profile',
		{ signal }
	);
};
