import { Skeleton } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import { useTrendingMarkets } from '@/features/trending-markets/hooks/useTrendingMarkets';
import { MarketCard } from '@/shared/market-card/market-card';

const TRENDING_MARKETS_COUNT = 6;

export const TrendingMarkets = () => {
	const { t } = useTranslation();
	const { trendingMarkets, isTrendingMarketsLoading, isTrendingMarketsError } =
		useTrendingMarkets(TRENDING_MARKETS_COUNT);

	if (isTrendingMarketsError) {
		return null;
	}

	return (
		<section aria-label={t('home.trendingMarkets')} className='w-full'>
			<h4 className='my-4'>{t('home.trendingMarkets')}</h4>

			<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3'>
				{isTrendingMarketsLoading
					? Array.from({ length: TRENDING_MARKETS_COUNT }, (_, index) => (
							<Skeleton key={index} className='min-h-48 rounded-4xl' />
						))
					: trendingMarkets.map((market) => <MarketCard key={market.id} market={market} />)}
			</div>
		</section>
	);
};
