import {
	infiniteQueryOptions,
	queryOptions,
	useInfiniteQuery,
	useQuery
} from '@tanstack/react-query';
import type { UseQueryResult } from '@tanstack/react-query';
import { fetchUsersLeaderboard } from '@/services/api/api';
import type { LeaderboardPageResponse } from '@/types/api.types';
import {
	LEADERBOARD_SORT_PERIODS,
	LEADERBOARD_SORT_BOARDS,
	LEADERBOARD_SORT_CATEGORY
} from '@/lib/constants';
import type { LeaderboardParamsType } from '@/types/types';

interface UseLeaderboardResult {
	usersLeaderboard: LeaderboardPageResponse['data'] | undefined;
	isUsersLeaderboardLoading: boolean;
	isUsersLeaderboardError: boolean;
}

export const usersLeaderboardQueryOptions = ({
	limit,
	period,
	board,
	category
}: LeaderboardParamsType) =>
	queryOptions({
		queryKey: ['users-leaderboard', limit, period, board, category],
		queryFn: () => fetchUsersLeaderboard({ limit, period, board, category }),
		staleTime: 60_000
	});

export const useLeaderboard = ({
	limit = 50,
	period = LEADERBOARD_SORT_PERIODS[0],
	board = LEADERBOARD_SORT_BOARDS[0],
	category = LEADERBOARD_SORT_CATEGORY[0]
}: LeaderboardParamsType): UseLeaderboardResult => {
	const usersLeaderboard: UseQueryResult<LeaderboardPageResponse> = useQuery(
		usersLeaderboardQueryOptions({
			limit,
			period,
			board,
			category
		})
	);

	return {
		usersLeaderboard: usersLeaderboard?.data?.data,
		isUsersLeaderboardLoading: usersLeaderboard.isLoading,
		isUsersLeaderboardError: usersLeaderboard.isError
	};
};

interface UseInfiniteLeaderboardResult {
	usersLeaderboard: LeaderboardPageResponse['data'];
	isUsersLeaderboardLoading: boolean;
	isUsersLeaderboardError: boolean;
	hasMoreUsers: boolean;
	isFetchingMoreUsers: boolean;
	fetchMoreUsers: () => void;
}

export const usersLeaderboardInfiniteQueryOptions = ({
	limit,
	period,
	board,
	category
}: LeaderboardParamsType) =>
	infiniteQueryOptions({
		queryKey: ['users-leaderboard-infinite', limit, period, board, category],
		queryFn: ({ pageParam }) =>
			fetchUsersLeaderboard({ limit, period, board, category, cursor: pageParam }),
		initialPageParam: undefined as string | undefined,
		getNextPageParam: (lastPage) =>
			lastPage.pagination?.hasMore ? lastPage.pagination.nextCursor || undefined : undefined,
		staleTime: 60_000
	});

export const useInfiniteLeaderboard = ({
	limit = 50,
	period = LEADERBOARD_SORT_PERIODS[0],
	board = LEADERBOARD_SORT_BOARDS[0],
	category = LEADERBOARD_SORT_CATEGORY[0]
}: LeaderboardParamsType): UseInfiniteLeaderboardResult => {
	const query = useInfiniteQuery(
		usersLeaderboardInfiniteQueryOptions({ limit, period, board, category })
	);

	return {
		usersLeaderboard: query.data?.pages.flatMap((page) => page.data ?? []) ?? [],
		isUsersLeaderboardLoading: query.isLoading,
		isUsersLeaderboardError: query.isError,
		hasMoreUsers: query.hasNextPage,
		isFetchingMoreUsers: query.isFetchingNextPage,
		fetchMoreUsers: () => void query.fetchNextPage()
	};
};
