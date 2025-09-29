import { http, HttpResponse } from 'msw';
import {
	DEFILLAMA_API_URL,
	POLYMARKET_DATA_V2_API_URL,
	POLYMARKET_GAMMA_API_URL
} from '@/lib/constants';
import {
	openInterestSummary,
	revenueSummary,
	volumeSummary
} from '@tests/mocks/fixtures/defillama';
import { trendingMarkets } from '@tests/mocks/fixtures/gamma';
import {
	leaderboardPage,
	openPositions,
	portfolioValue,
	publicProfile,
	publicSearch,
	recentActivity,
	userLeaderboardEntry,
	userPnl,
	userStats,
	userVolume
} from '@tests/mocks/fixtures/trader';

export const gammaUrl = (path: string) => `${POLYMARKET_GAMMA_API_URL}/${path}`;
export const dataApiUrl = (path: string) => `${POLYMARKET_DATA_V2_API_URL}/${path}`;
export const defiLlamaUrl = (path: string) => `${DEFILLAMA_API_URL}/${path}`;

export const handlers = [
	http.get(gammaUrl('markets/keyset'), () => HttpResponse.json(trendingMarkets)),
	http.get(gammaUrl('public-profile'), () => HttpResponse.json(publicProfile)),
	http.get(gammaUrl('public-search'), () => HttpResponse.json(publicSearch)),
	http.get(dataApiUrl('user-stats'), () => HttpResponse.json(userStats)),
	http.get(dataApiUrl('leaderboard'), ({ request }) =>
		new URL(request.url).searchParams.has('user')
			? HttpResponse.json(userLeaderboardEntry)
			: HttpResponse.json(leaderboardPage)
	),
	http.get(dataApiUrl('user-volume'), () => HttpResponse.json(userVolume)),
	http.get(dataApiUrl('value'), () => HttpResponse.json(portfolioValue)),
	http.get(dataApiUrl('user-pnl'), () => HttpResponse.json(userPnl)),
	http.get(dataApiUrl('positions'), () => HttpResponse.json(openPositions)),
	http.get(dataApiUrl('activity'), () => HttpResponse.json(recentActivity)),
	http.get(defiLlamaUrl('summary/open-interest/polymarket'), () =>
		HttpResponse.json(openInterestSummary)
	),
	http.get(defiLlamaUrl('summary/dexs/polymarket'), () => HttpResponse.json(volumeSummary)),
	http.get(defiLlamaUrl('summary/fees/polymarket'), () => HttpResponse.json(revenueSummary))
];
