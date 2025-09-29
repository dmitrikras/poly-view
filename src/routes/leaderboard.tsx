import { createFileRoute, stripSearchParams } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils/cn';

import { queryClient } from '@/lib/utils/query-client';
import { isOneOf } from '@/lib/utils/guards';
import { Spinner } from '@heroui/react';
import { useInfiniteLeaderboard, useInfiniteScroll, useSticky } from '@/shared/hooks/index';
import { LeaderboardTabs } from '@/features/leaderboard/leaderboard-tabs';
import { SectionErrorBoundary } from '@/shared/error-boundary/section-error-boundary';
import { PageHeader } from '@/shared/page-header/page-header';
import {
	LeaderboardTable,
	LeaderboardTableSkeleton
} from '@/features/leaderboard/leaderboard-table';
import { LeaderboardCategory } from '@/features/leaderboard/leaderboard-category';
import { usersLeaderboardInfiniteQueryOptions } from '@/shared/hooks/useLeaderboard';
import {
	LEADERBOARD_SORT_PERIODS,
	LEADERBOARD_SORT_BOARDS,
	LEADERBOARD_SORT_CATEGORY,
	USERS_LEADERBOARD_DEFAULT_OPTS
} from '@/lib/constants';
import type {
	LeaderboardSortPeriodsType,
	LeaderboardSortBoardsType,
	LeaderboardSortCategoryType
} from '@/types/types';

type LeaderboardSearch = {
	period: LeaderboardSortPeriodsType;
	board: LeaderboardSortBoardsType;
	category: LeaderboardSortCategoryType;
};

const defaultLeaderboardSearch: LeaderboardSearch = {
	period: USERS_LEADERBOARD_DEFAULT_OPTS.period,
	board: USERS_LEADERBOARD_DEFAULT_OPTS.board,
	category: USERS_LEADERBOARD_DEFAULT_OPTS.category
};

const pickAllowed = <T extends string>(
	allowed: ReadonlyArray<T>,
	value: unknown,
	fallback: T
): T => (isOneOf(allowed, value) ? value : fallback);

export const Route = createFileRoute('/leaderboard')({
	validateSearch: (search: {
		period?: unknown;
		board?: unknown;
		category?: unknown;
	}): LeaderboardSearch => ({
		period: pickAllowed(LEADERBOARD_SORT_PERIODS, search.period, defaultLeaderboardSearch.period),
		board: pickAllowed(LEADERBOARD_SORT_BOARDS, search.board, defaultLeaderboardSearch.board),
		category: pickAllowed(
			LEADERBOARD_SORT_CATEGORY,
			search.category,
			defaultLeaderboardSearch.category
		)
	}),
	search: {
		middlewares: [stripSearchParams(defaultLeaderboardSearch)]
	},
	loaderDeps: ({ search }) => search,
	loader: ({ deps }) =>
		void queryClient.prefetchInfiniteQuery(
			usersLeaderboardInfiniteQueryOptions({ limit: USERS_LEADERBOARD_DEFAULT_OPTS.limit, ...deps })
		),
	component: Leaderboard
});

function Leaderboard() {
	const { t } = useTranslation();
	const { period, board, category } = Route.useSearch();
	const navigate = Route.useNavigate();
	const { ref: tabsRef, stuck: isStuck } = useSticky<HTMLDivElement>();

	const updateSearch = (next: Partial<LeaderboardSearch>) =>
		void navigate({ search: (prev) => ({ ...prev, ...next }), resetScroll: false });

	const leaderboardParams = {
		limit: USERS_LEADERBOARD_DEFAULT_OPTS.limit,
		period,
		board,
		category
	};

	const {
		usersLeaderboard,
		isUsersLeaderboardLoading,
		isUsersLeaderboardError,
		hasMoreUsers,
		isFetchingMoreUsers,
		fetchMoreUsers
	} = useInfiniteLeaderboard(leaderboardParams);

	const loadMoreRef = useInfiniteScroll<HTMLDivElement>({
		onLoadMore: fetchMoreUsers,
		enabled: hasMoreUsers && !isFetchingMoreUsers && !isUsersLeaderboardError
	});

	return (
		<div className='leaderboard-page mx-auto flex w-full max-w-5xl flex-col'>
			<PageHeader title={t('leaderboard.title')} subtitle={t('leaderboard.subtitle')} />

			<div
				ref={tabsRef}
				className={cn(
					'sticky top-18.25 z-10 md:z-0 -mx-4 px-4 py-3 transition-colors sm:top-19.25 sm:-mx-6 sm:px-6 md:static md:mx-0 md:px-0',
					{
						'bg-background': isStuck
					}
				)}
			>
				<div className='flex flex-col gap-2 md:flex-row md:items-center'>
					<LeaderboardTabs
						period={period}
						setPeriod={(period) => updateSearch({ period })}
						board={board}
						setBoard={(board) => updateSearch({ board })}
					/>

					<LeaderboardCategory
						category={category}
						setCategory={(category) => updateSearch({ category })}
					/>
				</div>
			</div>

			{isUsersLeaderboardLoading && (
				<div className='bg-surface mt-3 overflow-hidden rounded-4xl p-2 sm:p-4'>
					<LeaderboardTableSkeleton />
				</div>
			)}

			{!isUsersLeaderboardLoading && !!usersLeaderboard?.length && (
				<div className='bg-surface mt-3 overflow-hidden rounded-4xl p-2 sm:p-4'>
					<SectionErrorBoundary>
						<LeaderboardTable usersLeaderboard={usersLeaderboard} board={board} />
					</SectionErrorBoundary>
				</div>
			)}

			{!isUsersLeaderboardLoading && hasMoreUsers && (
				<div ref={loadMoreRef} className='mt-6 flex h-10 items-center justify-center'>
					{isFetchingMoreUsers && <Spinner size='sm' color='current' className='text-muted' />}
				</div>
			)}
		</div>
	);
}
