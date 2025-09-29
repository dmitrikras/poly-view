import { DEFILLAMA_API_URL } from '@/lib/constants';
import { fetchJson } from '@/services/api/fetch-json';
import type { OpenInterestResponse } from '@/services/api/open-interest.types';

export const fetchPolymarketOpenInterest = () =>
	fetchJson<OpenInterestResponse>(
		`${DEFILLAMA_API_URL}/summary/open-interest/polymarket`,
		'Failed to fetch open interest'
	);
