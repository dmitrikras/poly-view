const DAY_SECONDS = 86_400;
const MONTH_SECONDS = 30 * DAY_SECONDS;

export const AIRDROP_CRITERIA = {
	volume: { max: 25, tiers: [1000, 10_000, 50_000, 250_000, 1_000_000] },
	markets: { max: 20, tiers: [5, 25, 50, 100, 250] },
	accountAge: { max: 15, tiers: [1, 3, 6, 12, 24] },
	recentVolume: { max: 20, tiers: [100, 1000, 5000, 25_000, 100_000] },
	profit: { max: 10, tiers: [0.01, 1000, 10_000] },
	rewards: { max: 10, tiers: [0.01, 100] }
} as const;

export type AirdropCriterionKey = keyof typeof AIRDROP_CRITERIA;

export type AirdropTier = 'high' | 'medium' | 'low' | 'unlikely';

export type AirdropCriterion = {
	key: AirdropCriterionKey;
	value: number;
	points: number;
	max: number;
	nextTarget: number | null;
};

export type AirdropScore = {
	score: number;
	tier: AirdropTier;
	criteria: Array<AirdropCriterion>;
};

export type AirdropInput = {
	volume?: number | null;
	marketsTraded?: number | null;
	joinDate?: number | null;
	recentVolume?: number | null;
	realizedPnl?: number | null;
	rewards?: number | null;
	now?: number;
};

const scoreCriterion = (key: AirdropCriterionKey, value: number): AirdropCriterion => {
	const { max, tiers } = AIRDROP_CRITERIA[key];
	const reached = tiers.filter((threshold) => value >= threshold).length;

	return {
		key,
		value,
		points: Math.round((reached / tiers.length) * max),
		max,
		nextTarget: tiers[reached] ?? null
	};
};

export const getAirdropTier = (score: number): AirdropTier => {
	if (score >= 75) {
		return 'high';
	}
	if (score >= 45) {
		return 'medium';
	}
	if (score >= 15) {
		return 'low';
	}

	return 'unlikely';
};

export const getAccountAgeMonths = (joinDate: number | null | undefined, now: number): number =>
	joinDate ? Math.max(0, Math.floor((now - joinDate) / MONTH_SECONDS)) : 0;

export const computeAirdropScore = ({
	volume,
	marketsTraded,
	joinDate,
	recentVolume,
	realizedPnl,
	rewards,
	now = Math.floor(Date.now() / 1000)
}: AirdropInput): AirdropScore => {
	const criteria = [
		scoreCriterion('volume', volume ?? 0),
		scoreCriterion('markets', marketsTraded ?? 0),
		scoreCriterion('accountAge', getAccountAgeMonths(joinDate, now)),
		scoreCriterion('recentVolume', recentVolume ?? 0),
		scoreCriterion('profit', realizedPnl ?? 0),
		scoreCriterion('rewards', rewards ?? 0)
	];
	const score = criteria.reduce((sum, { points }) => sum + points, 0);

	return { score, tier: getAirdropTier(score), criteria };
};
