import { http, HttpResponse } from 'msw';
import { server } from '@tests/mocks/server';
import { dataApiUrl, gammaUrl } from '@tests/mocks/handlers';
import {
	TRADER_PROXY_ADDRESS,
	publicProfile,
	userLeaderboardEntry,
	userStats
} from '@tests/mocks/fixtures/trader';

export const RIVAL_ADDRESS = '0x7770000000000000000000000000000000000777';

export const rivalProfile = {
	name: 'Theo',
	pseudonym: 'Fredi9999',
	proxyWallet: RIVAL_ADDRESS,
	profileImage: 'https://example.com/theo.png'
};

export const rivalStats = {
	data: {
		proxy_wallet: RIVAL_ADDRESS,
		trades: 1200,
		biggest_win: 900_000,
		views: 10,
		join_date: 1_700_000_000,
		all_time_pnl: { realized_pnl: 85_000_000, volume: 50_000_000 }
	}
};

export const rivalLeaderboardEntry = {
	data: { user_id: RIVAL_ADDRESS, rank_volume: 40, rank_pnl: 1 }
};

const byTrader = <Body extends object>(address: string | null, trader: Body, rival: Body) =>
	HttpResponse.json(address?.toLowerCase() === RIVAL_ADDRESS ? rival : trader);

export const serveTwoTraders = () =>
	server.use(
		http.get(gammaUrl('public-profile'), ({ request }) =>
			byTrader(new URL(request.url).searchParams.get('address'), publicProfile, rivalProfile)
		),
		http.get(dataApiUrl('user-stats'), ({ request }) =>
			byTrader(new URL(request.url).searchParams.get('user'), userStats, rivalStats)
		),
		http.get(dataApiUrl('leaderboard'), ({ request }) => {
			const params = new URL(request.url).searchParams;

			if (!params.has('user')) {
				return HttpResponse.json({
					data: [
						{
							rank: 1,
							user_id: TRADER_PROXY_ADDRESS,
							user_name: 'RN1',
							profile_image: '',
							pnl: 13_694_022,
							volume: 98_000_000,
							verified: false,
							x_username: 'rn1'
						},
						{
							rank: 2,
							user_id: RIVAL_ADDRESS,
							user_name: 'Theo',
							profile_image: '',
							pnl: 85_000_000,
							volume: 50_000_000,
							verified: false,
							x_username: ''
						}
					]
				});
			}

			return byTrader(params.get('user'), userLeaderboardEntry, rivalLeaderboardEntry);
		})
	);
