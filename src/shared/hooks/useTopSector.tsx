import { useQueries } from '@tanstack/react-query';
import { fetchCurrUserLeaderboard } from '@/services/api/api';
import { LEADERBOARD_SORT_CATEGORY } from '@/lib/constants';
import type { LeaderboardSortCategoryType } from '@/types/types';

const SECTORS = LEADERBOARD_SORT_CATEGORY.filter(
	(category) => category !== 'overall' && category !== 'esports'
);

export const useTopSector = (proxyAddress: string) => {
	const results = useQueries({
		queries: SECTORS.map((category) => ({
			queryKey: ['user-leaderboard', proxyAddress, category],
			queryFn: () => fetchCurrUserLeaderboard(proxyAddress, category),
			enabled: !!proxyAddress,
			staleTime: 60_000
		}))
	});

	let topSector: LeaderboardSortCategoryType | undefined;
	let topVolume = 0;

	results.forEach(({ data }, index) => {
		const volume = data?.data?.volume ?? 0;

		if (volume > topVolume) {
			topVolume = volume;
			topSector = SECTORS[index];
		}
	});

	return {
		topSector,
		isTopSectorLoading: results.some(({ isLoading }) => isLoading)
	};
};
