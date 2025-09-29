import { POLYMARKET_GAMMA_API_URL, POLYMARKET_DATA_V2_API_URL } from '@/lib/constants';
import { fetchJson } from '@/services/api/fetch-json';
import type {
	PublicProfile,
	ProfileStatsResponse,
	LeaderboardPageResponse,
	LeaderboardUserResponse,
	MarketsKeysetResponse,
	PortfolioValueResponse,
	UserVolumeResponse
} from '@/types/api.types';
import type { LeaderboardParamsType } from '@/types/types';

type FetchMarketsParams = {
	limit: number;
	tagId?: number;
	cursor?: string;
	order?: string;
	minVolume?: number;
	minLiquidity?: number;
};

export const fetchProfile = (address: string) =>
	fetchJson<PublicProfile>(
		`${POLYMARKET_GAMMA_API_URL}/public-profile?address=${address}`,
		'Failed to fetch profile'
	);

export const fetchProfileStats = (proxyWallet: string) =>
	fetchJson<ProfileStatsResponse>(
		`${POLYMARKET_DATA_V2_API_URL}/user-stats?user=${proxyWallet}`,
		'Failed to fetch profile stats data',
		{ camelCase: true }
	);

export const fetchCurrUserLeaderboard = (user: string, category = 'overall') =>
	fetchJson<LeaderboardUserResponse>(
		`${POLYMARKET_DATA_V2_API_URL}/leaderboard?time_period=all&category=${category}&user=${user}`,
		'Failed to fetch user rank',
		{ camelCase: true }
	);

export const fetchUsersLeaderboard = ({
	limit,
	period,
	board,
	category,
	cursor
}: LeaderboardParamsType & { cursor?: string }) =>
	fetchJson<LeaderboardPageResponse>(
		`${POLYMARKET_DATA_V2_API_URL}/leaderboard?time_period=${period}&sort_by=${board}&category=${category}&limit=${limit}${cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''}`,
		'Failed to fetch leaderboard stats',
		{ camelCase: true }
	);

export const fetchPortfolioValue = (user: string) =>
	fetchJson<PortfolioValueResponse>(
		`${POLYMARKET_DATA_V2_API_URL}/value?user=${user}`,
		'Failed to fetch user portfolio',
		{ camelCase: true }
	);

export const fetchUserVolume = (user: string, start: number) =>
	fetchJson<UserVolumeResponse>(
		`${POLYMARKET_DATA_V2_API_URL}/user-volume?user=${user}&start=${start}`,
		'Failed to fetch user volume',
		{ camelCase: true }
	);

export const fetchTrendingMarkets = (limit: number) => {
	const params = new URLSearchParams({
		closed: 'false',
		order: 'volume24hr',
		ascending: 'false',
		limit: String(limit)
	});

	return fetchJson<MarketsKeysetResponse>(
		`${POLYMARKET_GAMMA_API_URL}/markets/keyset?${params}`,
		'Failed to fetch trending markets'
	);
};

export const fetchMarkets = ({
	limit,
	tagId,
	cursor,
	order = 'volume24hr',
	minVolume,
	minLiquidity
}: FetchMarketsParams) => {
	const params = new URLSearchParams({
		closed: 'false',
		order,
		ascending: 'false',
		limit: String(limit)
	});

	if (tagId !== undefined) {
		params.set('tag_id', String(tagId));
	}
	if (cursor) {
		params.set('after_cursor', cursor);
	}
	if (minVolume !== undefined) {
		params.set('volume_num_min', String(minVolume));
	}
	if (minLiquidity !== undefined) {
		params.set('liquidity_num_min', String(minLiquidity));
	}

	return fetchJson<MarketsKeysetResponse>(
		`${POLYMARKET_GAMMA_API_URL}/markets/keyset?${params}`,
		'Failed to fetch markets'
	);
};
