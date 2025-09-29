import { CHART_RANGES } from '@/lib/constants';
import i18n from '@/services/i18n/index';

export type ChartRangeKey = (typeof CHART_RANGES)[number]['key'];

export type ChartPoint = {
	timestamp: number;
	value: number;
};

const SECONDS_PER_DAY = 86_400;

export const startOfTodayUtc = (): number =>
	Math.floor(Date.now() / 1000 / SECONDS_PER_DAY) * SECONDS_PER_DAY;

export const formatAxisDate = (timestamp: number): string =>
	new Date(timestamp * 1000).toLocaleDateString(i18n.resolvedLanguage, {
		month: 'short',
		year: '2-digit'
	});

export const sliceByRange = (
	history: Array<ChartPoint>,
	range: ChartRangeKey
): Array<ChartPoint> => {
	const { days } = CHART_RANGES.find(({ key }) => key === range) ?? CHART_RANGES[0];
	const lastTimestamp = history.at(-1)?.timestamp ?? 0;

	return history.filter(({ timestamp }) => lastTimestamp - timestamp < days * SECONDS_PER_DAY);
};

export const AXIS_TICK = { fill: 'var(--muted)', fontSize: 12 };
