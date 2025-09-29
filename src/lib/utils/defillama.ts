import type { DefiLlamaSummaryResponse, PeriodSummary } from '@/services/api/defillama.types';
import { startOfTodayUtc } from '@/shared/chart/chart-utils';

export const toPeriodSummary = ({
	total24h,
	total7d,
	total30d,
	total1y,
	totalAllTime,
	change_1d,
	totalDataChart
}: DefiLlamaSummaryResponse): PeriodSummary => {
	const todayUtc = startOfTodayUtc();
	const firstNonZeroIndex = totalDataChart.findIndex(([, value]) => value > 0);

	return {
		total24h,
		change1d: change_1d,
		periods: [
			{ key: '7d', value: total7d },
			{ key: '30d', value: total30d },
			{ key: '1y', value: total1y },
			{ key: 'allTime', value: totalAllTime }
		],
		history: totalDataChart
			.slice(Math.max(firstNonZeroIndex, 0))
			.filter(([timestamp]) => timestamp < todayUtc)
			.map(([timestamp, value]) => ({ timestamp, value }))
	};
};
