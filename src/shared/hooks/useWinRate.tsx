import { useQuery } from '@tanstack/react-query';
import { fetchResolvedPositions } from '@/services/api/profile.api';
import type { ResolvedPositionStatus } from '@/services/api/profile.api';
import type { Position } from '@/services/api/profile.types';
import { computeWinRate } from '@/lib/utils/win-rate';

const MAX_PAGES_PER_STATUS = 2;

type CollectedPositions = { positions: Array<Position>; isPartial: boolean };

const collectPositions = async (
	user: string,
	status: ResolvedPositionStatus,
	cursor?: string,
	pagesLeft = MAX_PAGES_PER_STATUS
): Promise<CollectedPositions> => {
	const page = await fetchResolvedPositions(user, status, cursor);
	const nextCursor = page.pagination.nextCursor ?? undefined;

	if (!nextCursor || pagesLeft <= 1) {
		return { positions: page.data, isPartial: !!nextCursor };
	}

	const rest = await collectPositions(user, status, nextCursor, pagesLeft - 1);

	return { positions: [...page.data, ...rest.positions], isPartial: rest.isPartial };
};

export const fetchWinRate = async (user: string) => {
	const [closed, redeemable] = await Promise.all([
		collectPositions(user, 'CLOSED'),
		collectPositions(user, 'REDEEMABLE')
	]);

	return computeWinRate(
		[...closed.positions, ...redeemable.positions],
		closed.isPartial || redeemable.isPartial
	);
};

export const useWinRate = (proxyAddress: string) => {
	const query = useQuery({
		queryKey: ['win-rate', proxyAddress],
		queryFn: () => fetchWinRate(proxyAddress),
		enabled: !!proxyAddress,
		staleTime: 5 * 60_000
	});

	return {
		winRate: query.data,
		isWinRateLoading: query.isLoading
	};
};
