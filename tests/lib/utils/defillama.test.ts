import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { toPeriodSummary } from '@/lib/utils/defillama';
import type { DefiLlamaSummaryResponse } from '@/services/api/defillama.types';

const DAY = 86_400;
const TODAY = Date.UTC(2025, 8, 30) / 1000;

const response = (
	totalDataChart: DefiLlamaSummaryResponse['totalDataChart']
): DefiLlamaSummaryResponse => ({
	name: 'Polymarket',
	total24h: 152_633_336,
	total48hto24h: 160_747_723,
	total7d: 1_360_473_724,
	total30d: 5_923_366_998,
	total1y: 58_055_612_798,
	totalAllTime: 72_489_926_230,
	change_1d: -5.05,
	totalDataChart
});

describe('toPeriodSummary', () => {
	beforeEach(() => {
		vi.useFakeTimers();
		vi.setSystemTime((TODAY + 15 * 3600) * 1000);
	});

	afterEach(() => {
		vi.useRealTimers();
	});

	it('maps headline numbers and period totals', () => {
		const summary = toPeriodSummary(response([]));

		expect(summary.total24h).toBe(152_633_336);
		expect(summary.change1d).toBe(-5.05);
		expect(summary.periods).toEqual([
			{ key: '7d', value: 1_360_473_724 },
			{ key: '30d', value: 5_923_366_998 },
			{ key: '1y', value: 58_055_612_798 },
			{ key: 'allTime', value: 72_489_926_230 }
		]);
	});

	it('drops the unfinished current day', () => {
		const summary = toPeriodSummary(
			response([
				[TODAY - 2 * DAY, 160],
				[TODAY - DAY, 158],
				[TODAY, 50]
			])
		);

		expect(summary.history).toEqual([
			{ timestamp: TODAY - 2 * DAY, value: 160 },
			{ timestamp: TODAY - DAY, value: 158 }
		]);
	});

	it('drops the empty days before the first non-zero value', () => {
		const summary = toPeriodSummary(
			response([
				[TODAY - 4 * DAY, 0],
				[TODAY - 3 * DAY, 0],
				[TODAY - 2 * DAY, 20],
				[TODAY - DAY, 0]
			])
		);

		expect(summary.history).toEqual([
			{ timestamp: TODAY - 2 * DAY, value: 20 },
			{ timestamp: TODAY - DAY, value: 0 }
		]);
	});

	it('keeps an all-zero history instead of emptying it', () => {
		const summary = toPeriodSummary(
			response([
				[TODAY - 2 * DAY, 0],
				[TODAY - DAY, 0]
			])
		);

		expect(summary.history).toHaveLength(2);
	});
});
