import { useQuery, queryOptions } from '@tanstack/react-query';
import { fetchPolymarketRevenue } from '@/services/api/revenue.api';
import { toPeriodSummary } from '@/lib/utils/defillama';

const revenueQueryOptions = () =>
	queryOptions({
		queryKey: ['revenue', 'polymarket'],
		queryFn: fetchPolymarketRevenue,
		select: toPeriodSummary,
		staleTime: 10 * 60_000
	});

export const useRevenue = () => {
	const revenue = useQuery(revenueQueryOptions());

	return {
		revenue: revenue.data,
		isRevenueLoading: revenue.isLoading,
		isRevenueError: revenue.isError
	};
};
