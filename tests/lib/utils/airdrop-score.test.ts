import { describe, expect, it } from 'vitest';
import {
	computeAirdropScore,
	getAccountAgeMonths,
	getAirdropTier
} from '@/lib/utils/airdrop-score';

const NOW = 1_759_190_400;
const MONTH = 30 * 86_400;

describe('computeAirdropScore', () => {
	it('gives an empty wallet zero points and no chance', () => {
		const result = computeAirdropScore({ now: NOW });

		expect(result.score).toBe(0);
		expect(result.tier).toBe('unlikely');
		expect(result.criteria.every(({ points }) => points === 0)).toBe(true);
	});

	it('gives a whale that maxes every criterion the full 100', () => {
		const result = computeAirdropScore({
			volume: 5_000_000,
			marketsTraded: 900,
			joinDate: NOW - 30 * MONTH,
			recentVolume: 250_000,
			realizedPnl: 50_000,
			rewards: 400,
			now: NOW
		});

		expect(result.score).toBe(100);
		expect(result.tier).toBe('high');
		expect(result.criteria.every(({ nextTarget }) => nextTarget === null)).toBe(true);
	});

	it('awards the points of the highest tier reached and names the next target', () => {
		const { criteria } = computeAirdropScore({ volume: 60_000, now: NOW });
		const volume = criteria.find(({ key }) => key === 'volume');

		expect(volume).toEqual({
			key: 'volume',
			value: 60_000,
			points: 15,
			max: 25,
			nextTarget: 250_000
		});
	});

	it('gives no profit points to a losing wallet', () => {
		const { criteria } = computeAirdropScore({ realizedPnl: -2000, now: NOW });

		expect(criteria.find(({ key }) => key === 'profit')?.points).toBe(0);
	});

	it('treats missing values as zero', () => {
		const result = computeAirdropScore({
			volume: null,
			marketsTraded: null,
			joinDate: null,
			recentVolume: null,
			realizedPnl: null,
			rewards: null,
			now: NOW
		});

		expect(result.score).toBe(0);
	});
});

describe('getAccountAgeMonths', () => {
	it('counts whole 30-day months since joining', () => {
		expect(getAccountAgeMonths(NOW - 7 * MONTH - 86_400, NOW)).toBe(7);
	});

	it('is zero for an unknown or future join date', () => {
		expect(getAccountAgeMonths(null, NOW)).toBe(0);
		expect(getAccountAgeMonths(NOW + MONTH, NOW)).toBe(0);
	});
});

describe('getAirdropTier', () => {
	it.each([
		[100, 'high'],
		[75, 'high'],
		[74, 'medium'],
		[45, 'medium'],
		[44, 'low'],
		[15, 'low'],
		[14, 'unlikely'],
		[0, 'unlikely']
	] as const)('maps a score of %i to %s', (score, tier) => {
		expect(getAirdropTier(score)).toBe(tier);
	});
});
