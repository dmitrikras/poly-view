import { DEFILLAMA_API_URL } from '@/lib/constants';
import { fetchJson } from '@/services/api/fetch-json';
import type { DefiLlamaSummaryResponse } from '@/services/api/defillama.types';

export const fetchPolymarketVolume = () =>
	fetchJson<DefiLlamaSummaryResponse>(
		`${DEFILLAMA_API_URL}/summary/dexs/polymarket`,
		'Failed to fetch volume'
	);
