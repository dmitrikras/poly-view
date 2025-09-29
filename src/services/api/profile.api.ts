import { POLYMARKET_DATA_V2_API_URL } from '@/lib/constants';
import { fetchJson } from '@/services/api/fetch-json';
import type {
	ActivityPageResponse,
	PnlFidelity,
	PnlInterval,
	PositionsPageResponse,
	UserPnlSeriesResponse
} from '@/services/api/profile.types';

const fetchDataApi = <T>(path: string, params: Record<string, string>, error: string) =>
	fetchJson<T>(`${POLYMARKET_DATA_V2_API_URL}/${path}?${new URLSearchParams(params)}`, error, {
		camelCase: true
	});

export const fetchUserPnl = (user: string, interval: PnlInterval, fidelity: PnlFidelity) =>
	fetchDataApi<UserPnlSeriesResponse>(
		'user-pnl',
		{ user, interval, fidelity },
		'Failed to fetch user PnL'
	);

export const fetchOpenPositions = (user: string, limit: number) =>
	fetchDataApi<PositionsPageResponse>(
		'positions',
		{ user, limit: String(limit), status: 'OPEN' },
		'Failed to fetch positions'
	);

export const fetchRecentActivity = (user: string, limit: number) =>
	fetchDataApi<ActivityPageResponse>(
		'activity',
		{ user, limit: String(limit) },
		'Failed to fetch activity'
	);

export const fetchTradeActivity = (user: string, start: number, limit: number) =>
	fetchDataApi<ActivityPageResponse>(
		'activity',
		{ user, type: 'TRADE', start: String(start), limit: String(limit) },
		'Failed to fetch trading activity'
	);

export type ResolvedPositionStatus = 'CLOSED' | 'REDEEMABLE';

export const fetchResolvedPositions = (
	user: string,
	status: ResolvedPositionStatus,
	cursor?: string
) =>
	fetchDataApi<PositionsPageResponse>(
		'positions',
		cursor
			? { user, cursor }
			: { user, status, limit: '1000', sort_by: 'TIMESTAMP', sort_direction: 'DESC' },
		'Failed to fetch positions'
	);
