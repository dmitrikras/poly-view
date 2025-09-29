import { infiniteQueryOptions, useInfiniteQuery } from '@tanstack/react-query';
import { fetchMarkets } from '@/services/api/api';
import { MARKETS_CATEGORY_TAG_IDS, MARKETS_HOT_FILTER, MARKETS_PAGE_SIZE } from '@/lib/constants';
import type { Market } from '@/types/api.types';
import type { MarketsCategoryType } from '@/types/types';

interface UseMarketsResult {
	markets: Array<Market>;
	isMarketsLoading: boolean;
	isMarketsError: boolean;
	hasMoreMarkets: boolean;
	isFetchingMoreMarkets: boolean;
	fetchMoreMarkets: () => void;
}

const getCategoryParams = (category: MarketsCategoryType) => {
	if (category === 'all') return {};
	if (category === 'hot') return MARKETS_HOT_FILTER;

	return { tagId: MARKETS_CATEGORY_TAG_IDS[category] };
};

export const marketsQueryOptions = (category: MarketsCategoryType) =>
	infiniteQueryOptions({
		queryKey: ['markets', category],
		queryFn: ({ pageParam }) =>
			fetchMarkets({ limit: MARKETS_PAGE_SIZE, cursor: pageParam, ...getCategoryParams(category) }),
		initialPageParam: undefined as string | undefined,
		getNextPageParam: (lastPage) => lastPage.next_cursor || undefined,
		staleTime: 60_000
	});

export const useMarkets = (category: MarketsCategoryType): UseMarketsResult => {
	const query = useInfiniteQuery(marketsQueryOptions(category));

	return {
		markets: query.data?.pages.flatMap((page) => page.markets ?? []) ?? [],
		isMarketsLoading: query.isLoading,
		isMarketsError: query.isError,
		hasMoreMarkets: query.hasNextPage,
		isFetchingMoreMarkets: query.isFetchingNextPage,
		fetchMoreMarkets: () => void query.fetchNextPage()
	};
};
