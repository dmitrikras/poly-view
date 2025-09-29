export const TRADER_INPUT_ADDRESS = '0xabc0000000000000000000000000000000000001';
export const TRADER_PROXY_ADDRESS = '0x2005d16a84ceefa912d4e380cd32e7ff827875ea';

export const publicProfile = {
	name: 'RN1',
	pseudonym: 'Scary-Edible',
	proxyWallet: TRADER_PROXY_ADDRESS,
	profileImage: 'https://example.com/rn1.png',
	bio: 'Sports trader',
	xUsername: 'rn1',
	verifiedBadge: true
};

export const userStats = {
	data: {
		proxy_wallet: TRADER_PROXY_ADDRESS,
		trades: 240_003,
		biggest_win: 151_843.89,
		views: 1_629_710,
		join_date: 1_734_020_753,
		all_time_pnl: { realized_pnl: 13_694_022.42, volume: 98_000_000 }
	}
};

export const userLeaderboardEntry = {
	data: { user_id: TRADER_PROXY_ADDRESS, rank_volume: 12, rank_pnl: 3 }
};

export const userVolume = { data: { volume: 812_000, volume_usdc: 420_000, trade_count: 3100 } };

export const portfolioValue = { data: { proxy_wallet: TRADER_PROXY_ADDRESS, value: 13_163.77 } };

export const userPnl = {
	data: {
		proxy_wallet: TRADER_PROXY_ADDRESS,
		interval: '1m',
		fidelity: '12h',
		source_fidelity: '1d',
		points: [
			{ timestamp: 1_759_017_600, realized_pnl: 1000, unrealized_pnl: -250 },
			{ timestamp: 1_759_060_800, realized_pnl: 1200, unrealized_pnl: null },
			{ timestamp: 1_759_104_000, realized_pnl: null, unrealized_pnl: 300 }
		]
	}
};

export const openPositions = {
	data: [
		{
			proxy_wallet: TRADER_PROXY_ADDRESS,
			token_id: 'token-1',
			title: 'Spread: Rasisalai United (-1.5)',
			slug: 'tha1-ras-pra-spread',
			event_slug: 'tha1-ras-pra-more-markets',
			icon: 'https://example.com/ball.png',
			outcome: 'Rasisalai United',
			outcome_index: 0,
			current_size: 1605.58,
			avg_price: 0.08,
			current_price: 0.9995,
			current_value: 1604.77,
			total_pnl: 1476.31,
			percent_pnl: 1149.25,
			status: 'OPEN'
		}
	],
	pagination: { limit: 8, offset: 0, has_more: false }
};

export const recentActivity = {
	data: [
		{
			proxy_wallet: TRADER_PROXY_ADDRESS,
			timestamp: 1_759_237_834,
			type: 'TRADE',
			side: 'BUY',
			size: 27.02,
			usdc_size: 17.02,
			price: 0.63,
			token_id: 'token-2',
			transaction_hash: '0xhash1',
			title: 'Sukhothai FC vs. BG Pathum United: O/U 1.5',
			slug: 'tha1-suk-pau-total-1pt5',
			event_slug: 'tha1-suk-pau-more-markets',
			outcome: 'Under',
			icon: 'https://example.com/ball.png'
		}
	],
	pagination: { limit: 10, has_more: false }
};

export const leaderboardPage = {
	data: [
		{
			rank: 1,
			user_id: TRADER_PROXY_ADDRESS,
			user_name: 'RN1',
			profile_image: 'https://example.com/rn1.png',
			pnl: 13_694_022,
			volume: 98_000_000,
			verified: false,
			x_username: 'rn1'
		}
	]
};

export const publicSearch = {
	profiles: [{ name: 'RN1', pseudonym: 'Scary-Edible', proxyWallet: TRADER_PROXY_ADDRESS }]
};
