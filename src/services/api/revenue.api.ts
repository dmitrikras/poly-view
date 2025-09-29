import { DEFILLAMA_API_URL } from '@/lib/constants';
import { fetchJson } from '@/services/api/fetch-json';
import type { DefiLlamaSummaryResponse } from '@/services/api/defillama.types';

export const fetchPolymarketRevenue = () => {
	const params = new URLSearchParams({ dataType: 'dailyRevenue' });

	return fetchJson<DefiLlamaSummaryResponse>(
		`${DEFILLAMA_API_URL}/summary/fees/polymarket?${params}`,
		'Failed to fetch revenue'
	);
};
