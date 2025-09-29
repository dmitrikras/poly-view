import { describe, expect, it } from 'vitest';
import { computeWinRate, formatWinRate } from '@/lib/utils/win-rate';

describe('computeWinRate', () => {
	it('counts profitable positions as wins and losing ones as losses', () => {
		const result = computeWinRate([
			{ totalPnl: 120 },
			{ totalPnl: 4.5 },
			{ totalPnl: -30 },
			{ realizedPnl: 900 }
		]);

		expect(result).toEqual({ wins: 3, losses: 1, winRate: 0.75, isPartial: false });
	});

	it('ignores positions that moved less than a dollar', () => {
		const result = computeWinRate([{ totalPnl: 0.4 }, { totalPnl: -0.9 }, { totalPnl: 50 }]);

		expect(result.wins).toBe(1);
		expect(result.losses).toBe(0);
	});

	it('has no win rate without resolved positions', () => {
		expect(computeWinRate([], true)).toEqual({
			wins: 0,
			losses: 0,
			winRate: null,
			isPartial: true
		});
	});
});

describe('formatWinRate', () => {
	it('formats a fraction as a percentage', () => {
		expect(formatWinRate(0.8182)).toBe('81.8%');
		expect(formatWinRate(1)).toBe('100.0%');
	});

	it('shows a dash when unknown', () => {
		expect(formatWinRate(null)).toBe('—');
		expect(formatWinRate(undefined)).toBe('—');
	});
});
