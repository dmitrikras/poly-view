import { useQuery, queryOptions } from '@tanstack/react-query';
import { fetchPolymarketOpenInterest } from '@/services/api/open-interest.api';
import type { OpenInterestResponse, OpenInterestSummary } from '@/services/api/open-interest.types';
import { startOfTodayUtc } from '@/shared/chart/chart-utils';

const toSummary = ({
	total24h,
	change_1d,
	totalDataChart,
	totalDataChartBreakdown
}: OpenInterestResponse): OpenInterestSummary => {
	const todayUtc = startOfTodayUtc();
	const completedDays = totalDataChart.filter(([timestamp]) => timestamp < todayUtc);
	const lastCompletedBreakdown =
		totalDataChartBreakdown.findLast(([timestamp]) => timestamp < todayUtc)?.[1] ?? {};

	const products = Object.values(lastCompletedBreakdown)
		.flatMap((byProduct) => Object.entries(byProduct))
		.map(([name, value]) => ({ name, value }))
		.toSorted((first, second) => second.value - first.value);

	return {
		total: total24h,
		change1d: change_1d,
		history: completedDays.map(([timestamp, value]) => ({ timestamp, value })),
		products
	};
};

const openInterestQueryOptions = () =>
	queryOptions({
		queryKey: ['open-interest', 'polymarket'],
		queryFn: fetchPolymarketOpenInterest,
		select: toSummary,
		staleTime: 10 * 60_000
	});

export const useOpenInterest = () => {
	const openInterest = useQuery(openInterestQueryOptions());

	return {
		openInterest: openInterest.data,
		isOpenInterestLoading: openInterest.isLoading,
		isOpenInterestError: openInterest.isError
	};
};
