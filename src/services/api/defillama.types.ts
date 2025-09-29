import type { ChartPoint } from '@/shared/chart/chart-utils';

type Timestamp = number;

export type DefiLlamaSummaryResponse = {
	name: string;
	total24h: number;
	total48hto24h: number;
	total7d: number;
	total30d: number;
	total1y: number;
	totalAllTime: number;
	change_1d: number;
	totalDataChart: Array<[Timestamp, number]>;
};

type PeriodKey = '7d' | '30d' | '1y' | 'allTime';

type PeriodTotal = {
	key: PeriodKey;
	value: number;
};

export type PeriodSummary = {
	total24h: number;
	change1d: number;
	periods: Array<PeriodTotal>;
	history: Array<ChartPoint>;
};
