import type {
	LEADERBOARD_SORT_PERIODS,
	LEADERBOARD_SORT_BOARDS,
	LEADERBOARD_SORT_CATEGORY,
	MARKETS_CATEGORIES
} from '@/lib/constants';

export type LeaderboardSortPeriodsType = (typeof LEADERBOARD_SORT_PERIODS)[number];

export type LeaderboardSortBoardsType = (typeof LEADERBOARD_SORT_BOARDS)[number];

export type LeaderboardSortCategoryType = (typeof LEADERBOARD_SORT_CATEGORY)[number];

export type MarketsCategoryType = (typeof MARKETS_CATEGORIES)[number];

export type LeaderboardParamsType = {
	limit?: number;
	period?: LeaderboardSortPeriodsType;
	board?: LeaderboardSortBoardsType;
	category?: LeaderboardSortCategoryType;
};
