export const POLYMARKET_GAMMA_API_URL = import.meta.env.VITE_POLYMARKET_GAMMA_API_URL;
export const POLYMARKET_DATA_V2_API_URL = import.meta.env.VITE_POLYMARKET_DATA_V2_API_URL;
export const DEFILLAMA_API_URL = import.meta.env.VITE_DEFILLAMA_API_URL;

export const POLYMARKET_URL = 'https://polymarket.com';
export const POLYMARKET_REF_CODE = import.meta.env.VITE_POLYMARKET_REF_CODE;
export const POLYMARKET_REF_URL = `${POLYMARKET_URL}/?r=${POLYMARKET_REF_CODE}` as const;
export const DEVELOPER_X_URL = 'https://x.com/jhndrama';

export const LEADERBOARD_SORT_PERIODS = ['all', 'day', 'week', 'month'] as const;
export const LEADERBOARD_SORT_BOARDS = ['pnl', 'volume'] as const;
export const LEADERBOARD_SORT_CATEGORY = [
	'overall',
	'politics',
	'sports',
	'esports',
	'crypto',
	'finance',
	'culture',
	'mentions',
	'weather',
	'economics',
	'tech'
] as const;

export const MARKETS_CATEGORIES = [
	'all',
	'hot',
	'politics',
	'sports',
	'crypto',
	'finance',
	'geopolitics',
	'economy',
	'tech'
] as const;

export const MARKETS_HOT_FILTER = {
	order: 'oneDayPriceChange',
	minVolume: 250_000,
	minLiquidity: 25_000
} as const;

export const MARKETS_CATEGORY_TAG_IDS = {
	politics: 2,
	sports: 1,
	crypto: 21,
	finance: 120,
	geopolitics: 100_265,
	economy: 100_328,
	tech: 1401
} as const;

export const MARKETS_PAGE_SIZE = 24;

export const NAV_LINKS = [
	{
		name: 'Home',
		to: '/'
	},
	{
		name: 'Leaderboard',
		to: '/leaderboard'
	},
	{
		name: 'Markets',
		to: '/markets'
	},
	{
		name: 'Compare',
		to: '/compare'
	},
	{
		name: 'Airdrop',
		to: '/airdrop'
	},
	{
		name: 'Profile',
		to: '/profile'
	}
] as const;

export const USERS_LEADERBOARD_DEFAULT_OPTS = {
	limit: 50,
	period: LEADERBOARD_SORT_PERIODS[0],
	board: LEADERBOARD_SORT_BOARDS[0],
	category: LEADERBOARD_SORT_CATEGORY[0]
};

export const CHART_RANGES = [
	{ key: '30d', days: 30 },
	{ key: '90d', days: 90 },
	{ key: '1y', days: 365 },
	{ key: 'all', days: Infinity }
] as const;
