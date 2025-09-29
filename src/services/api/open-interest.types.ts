import type { ChartPoint } from '@/shared/chart/chart-utils';

type Timestamp = number;

type ChainProductBreakdown = Record<string, Record<string, number>>;

export type OpenInterestResponse = {
	name: string;
	total24h: number;
	total48hto24h: number;
	change_1d: number;
	totalDataChart: Array<[Timestamp, number]>;
	totalDataChartBreakdown: Array<[Timestamp, ChainProductBreakdown]>;
};

type OpenInterestProduct = {
	name: string;
	value: number;
};

export type OpenInterestSummary = {
	total: number;
	change1d: number;
	history: Array<ChartPoint>;
	products: Array<OpenInterestProduct>;
};
