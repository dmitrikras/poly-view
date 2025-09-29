import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchUserPnl } from '@/services/api/profile.api';
import type { PnlFidelity, PnlInterval, UserPnlSeriesResponse } from '@/services/api/profile.types';
import type { ChartPoint } from '@/shared/chart/chart-utils';

export const PNL_RANGES: Array<{ key: PnlInterval; fidelity: PnlFidelity }> = [
	{ key: '1d', fidelity: '1h' },
	{ key: '1w', fidelity: '3h' },
	{ key: '1m', fidelity: '12h' },
	{ key: 'all', fidelity: '1d' }
];

const toPnlHistory = ({ data }: UserPnlSeriesResponse): Array<ChartPoint> =>
	data.points.map(({ timestamp, realizedPnl, unrealizedPnl }) => ({
		timestamp,
		value: (realizedPnl ?? 0) + (unrealizedPnl ?? 0)
	}));

export type PnlStats = {
	start: number;
	end: number;
	peak: number;
	low: number;
	maxDrawdown: number;
};

export const getPnlStats = (history: Array<ChartPoint>): PnlStats => {
	let peak = history.at(0)?.value ?? 0;
	let low = peak;
	let maxDrawdown = 0;

	for (const { value } of history) {
		peak = Math.max(peak, value);
		low = Math.min(low, value);
		maxDrawdown = Math.max(maxDrawdown, peak - value);
	}

	return {
		start: history.at(0)?.value ?? 0,
		end: history.at(-1)?.value ?? 0,
		peak,
		low,
		maxDrawdown
	};
};

export const useUserPnl = (proxyAddress: string, interval: PnlInterval) => {
	const fidelity = PNL_RANGES.find(({ key }) => key === interval)?.fidelity ?? '1d';

	const userPnl = useQuery({
		queryKey: ['user-pnl', proxyAddress, interval, fidelity],
		queryFn: () => fetchUserPnl(proxyAddress, interval, fidelity),
		select: toPnlHistory,
		enabled: !!proxyAddress,
		placeholderData: keepPreviousData,
		staleTime: 60_000
	});

	return {
		pnlHistory: userPnl.data ?? [],
		isPnlLoading: userPnl.isLoading,
		isPnlFetching: userPnl.isFetching,
		isPnlError: userPnl.isError
	};
};
