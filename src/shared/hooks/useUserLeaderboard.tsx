import { useQuery } from '@tanstack/react-query';
import type { UseQueryResult } from '@tanstack/react-query';
import { fetchCurrUserLeaderboard } from '@/services/api/api';
import type { LeaderboardUserResponse } from '@/types/api.types';

type UserLeaderboardEntry = NonNullable<LeaderboardUserResponse['data']>;

export const useUserLeaderboard = (
	proxyAddress: string
): Pick<UserLeaderboardEntry, 'rankVolume'> => {
	const { data }: UseQueryResult<LeaderboardUserResponse> = useQuery({
		queryKey: ['user-leaderboard', proxyAddress],
		queryFn: () => fetchCurrUserLeaderboard(proxyAddress),
		enabled: !!proxyAddress
	});

	return {
		rankVolume: data?.data?.rankVolume
	};
};
