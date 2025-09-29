import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatAxisDate, sliceByRange, startOfTodayUtc } from '@/shared/chart/chart-utils';
import type { ChartPoint } from '@/shared/chart/chart-utils';

const DAY = 86_400;
const LAST_DAY = Date.UTC(2025, 8, 30) / 1000;

const dailyHistory = (days: number): Array<ChartPoint> =>
	Array.from({ length: days }, (_, index) => ({
		timestamp: LAST_DAY - (days - 1 - index) * DAY,
		value: index
	}));

describe('startOfTodayUtc', () => {
	afterEach(() => {
		vi.useRealTimers();
	});

	it('returns midnight UTC of the current day', () => {
		vi.useFakeTimers();
		vi.setSystemTime(Date.UTC(2025, 8, 23, 17, 45, 12));

		expect(startOfTodayUtc()).toBe(Date.UTC(2025, 8, 23) / 1000);
	});
});

describe('sliceByRange', () => {
	const history = dailyHistory(400);

	it.each([
		['30d', 30],
		['90d', 90],
		['1y', 365],
		['all', 400]
	] as const)('keeps the last days for %s', (range, expectedLength) => {
		const sliced = sliceByRange(history, range);

		expect(sliced).toHaveLength(expectedLength);
		expect(sliced.at(-1)).toEqual(history.at(-1));
	});

	it('counts the range back from the latest point, not from today', () => {
		const sliced = sliceByRange(history, '30d');

		expect(sliced[0]?.timestamp).toBe(LAST_DAY - 29 * DAY);
	});

	it('returns an empty list for empty history', () => {
		expect(sliceByRange([], '90d')).toEqual([]);
	});
});

describe('formatAxisDate', () => {
	it('formats a timestamp as month and short year', () => {
		expect(formatAxisDate(LAST_DAY + DAY / 2)).toBe('Sep 25');
	});
});
