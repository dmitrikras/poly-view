import { startOfTodayUtc } from '@/shared/chart/chart-utils';

const DAY = 86_400;

export const DEFILLAMA_TODAY = startOfTodayUtc();

export const openInterestSummary = {
	name: 'Polymarket',
	total24h: 523_652_077,
	total48hto24h: 550_191_615,
	change_1d: -4.82,
	totalDataChart: [
		[DEFILLAMA_TODAY - 2 * DAY, 550_191_615],
		[DEFILLAMA_TODAY - DAY, 523_652_077],
		[DEFILLAMA_TODAY, 33_633_615]
	],
	totalDataChartBreakdown: [
		[DEFILLAMA_TODAY - 2 * DAY, { Polygon: { 'Polymarket International': 1 } }],
		[
			DEFILLAMA_TODAY - DAY,
			{
				Polygon: { 'Polymarket International': 313_635_175 },
				'Off Chain': { 'Polymarket US': 175_962_435, 'Polymarket Perps': 34_054_467 }
			}
		],
		[DEFILLAMA_TODAY, { 'Off Chain': { 'Polymarket Perps': 33_633_615 } }]
	]
};

const periodSummary = (total24h: number, change: number) => ({
	name: 'Polymarket',
	total24h,
	total48hto24h: total24h,
	total7d: total24h * 7,
	total30d: total24h * 30,
	total1y: total24h * 365,
	totalAllTime: total24h * 500,
	change_1d: change,
	totalDataChart: [
		[DEFILLAMA_TODAY - 2 * DAY, 0],
		[DEFILLAMA_TODAY - DAY, total24h],
		[DEFILLAMA_TODAY, 1]
	]
});

export const volumeSummary = periodSummary(152_633_336, -5.05);

export const revenueSummary = periodSummary(445_850, 43.02);
