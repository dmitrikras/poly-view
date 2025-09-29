import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { fetchTradeActivity } from '@/services/api/profile.api';
import type { Activity } from '@/services/api/profile.types';

export const TRADING_RANGES = [
	{ key: '1w', days: 7 },
	{ key: '1m', days: 30 },
	{ key: '3m', days: 90 }
] as const;

export type TradingRange = (typeof TRADING_RANGES)[number]['key'];

export const TRADES_LIMIT = 1000;

const MIN_TRADES = 5;
const MIN_ACTIVE_DAYS = 3;

const SECONDS_PER_DAY = 86_400;

export type TradingDay = {
	timestamp: number;
	buy: number;
	sell: number;
};

export type TradingStats = {
	bought: number;
	sold: number;
	net: number;
	trades: number;
};

const startOfLocalDay = (timestamp: number) => {
	const date = new Date(timestamp * 1000);
	date.setHours(0, 0, 0, 0);
	return Math.floor(date.getTime() / 1000);
};

export const toTradingDays = (trades: Array<Activity>, days: number): Array<TradingDay> => {
	const today = startOfLocalDay(Date.now() / 1000);
	const buckets = new Map<number, TradingDay>();

	for (let index = days - 1; index >= 0; index--) {
		const timestamp = startOfLocalDay(today - index * SECONDS_PER_DAY + SECONDS_PER_DAY / 2);
		buckets.set(timestamp, { timestamp, buy: 0, sell: 0 });
	}

	for (const { timestamp, side, usdcSize } of trades) {
		const bucket = buckets.get(startOfLocalDay(timestamp));

		if (!bucket) {
			continue;
		}

		if (side === 'BUY') {
			bucket.buy += usdcSize;
		} else if (side === 'SELL') {
			bucket.sell += usdcSize;
		}
	}

	return [...buckets.values()];
};

export const getTradingStats = (days: Array<TradingDay>, trades: number): TradingStats => {
	const bought = days.reduce((sum, { buy }) => sum + buy, 0);
	const sold = days.reduce((sum, { sell }) => sum + sell, 0);

	return { bought, sold, net: sold - bought, trades };
};

export const useTradingActivity = (proxyAddress: string, range: TradingRange) => {
	const { days } = TRADING_RANGES.find(({ key }) => key === range) ?? TRADING_RANGES[0];
	const start = startOfLocalDay(Date.now() / 1000) - (days - 1) * SECONDS_PER_DAY;

	const activity = useQuery({
		queryKey: ['trade-activity', proxyAddress, range],
		queryFn: () => fetchTradeActivity(proxyAddress, start, TRADES_LIMIT),
		enabled: !!proxyAddress,
		placeholderData: keepPreviousData,
		staleTime: 60_000
	});

	const trades = activity.data?.data ?? [];
	const tradingDays = toTradingDays(trades, days);

	return {
		tradingDays,
		tradingStats: getTradingStats(tradingDays, trades.length),
		hasEnoughActivity:
			trades.length >= MIN_TRADES &&
			tradingDays.filter(({ buy, sell }) => buy + sell > 0).length >= MIN_ACTIVE_DAYS,
		isTruncated: trades.length >= TRADES_LIMIT,
		isTradingLoading: activity.isLoading,
		isTradingFetching: activity.isFetching,
		isTradingError: activity.isError
	};
};
