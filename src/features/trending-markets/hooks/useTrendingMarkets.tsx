import { useQuery, queryOptions } from '@tanstack/react-query';
import { fetchTrendingMarkets } from '@/services/api/api';
import type { Market } from '@/types/api.types';

interface UseTrendingMarketsResult {
	trendingMarkets: Array<Market>;
	isTrendingMarketsLoading: boolean;
	isTrendingMarketsError: boolean;
}

const trendingMarketsQueryOptions = (limit: number) =>
	queryOptions({
		queryKey: ['trending-markets', limit],
		queryFn: () => fetchTrendingMarkets(limit),
		staleTime: 60_000
	});

export const useTrendingMarkets = (limit = 3): UseTrendingMarketsResult => {
	const trendingMarkets = useQuery(trendingMarketsQueryOptions(limit));

	return {
		trendingMarkets: trendingMarkets.data?.markets ?? [],
		isTrendingMarketsLoading: trendingMarkets.isLoading,
		isTrendingMarketsError: trendingMarkets.isError
	};
};
