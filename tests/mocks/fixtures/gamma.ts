import type { MarketsKeysetResponse } from '@/types/api.types';

export const trendingMarkets: MarketsKeysetResponse = {
	markets: [
		{
			id: '1',
			question: 'Will it rain in London tomorrow?',
			slug: 'rain-in-london-tomorrow',
			icon: 'https://example.com/rain.png',
			outcomes: '["Yes", "No"]',
			outcomePrices: '["0.62", "0.38"]',
			volume24hr: 125_000,
			events: [{ slug: 'london-weather' }]
		}
	]
};
