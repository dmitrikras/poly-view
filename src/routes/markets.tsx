import { createFileRoute, stripSearchParams } from '@tanstack/react-router';
import { Skeleton, Spinner } from '@heroui/react';
import { useTranslation } from 'react-i18next';

import { queryClient } from '@/lib/utils/query-client';
import { isOneOf } from '@/lib/utils/guards';
import { MARKETS_CATEGORIES, MARKETS_PAGE_SIZE } from '@/lib/constants';
import { marketsQueryOptions, useMarkets } from '@/features/markets/hooks/useMarkets';
import { useInfiniteScroll } from '@/shared/hooks/index';
import { MarketCard } from '@/shared/market-card/market-card';
import { PillTabs } from '@/shared/pill-tabs/pill-tabs';
import { IconFlame } from '@/shared/icons';
import { SectionErrorBoundary } from '@/shared/error-boundary/section-error-boundary';
import { PageHeader } from '@/shared/page-header/page-header';
import type { MarketsCategoryType } from '@/types/types';

type MarketsSearch = {
	category: MarketsCategoryType;
};

const defaultMarketsSearch: MarketsSearch = { category: MARKETS_CATEGORIES[0] };

export const Route = createFileRoute('/markets')({
	validateSearch: (search: { category?: unknown }): MarketsSearch => ({
		category: isOneOf(MARKETS_CATEGORIES, search.category)
			? search.category
			: defaultMarketsSearch.category
	}),
	search: {
		middlewares: [stripSearchParams(defaultMarketsSearch)]
	},
	loaderDeps: ({ search }) => search,
	loader: ({ deps }) => void queryClient.prefetchInfiniteQuery(marketsQueryOptions(deps.category)),
	component: Markets
});

function Markets() {
	const { t } = useTranslation();
	const { category } = Route.useSearch();
	const navigate = Route.useNavigate();
	const {
		markets,
		isMarketsLoading,
		isMarketsError,
		hasMoreMarkets,
		isFetchingMoreMarkets,
		fetchMoreMarkets
	} = useMarkets(category);

	const loadMoreRef = useInfiniteScroll<HTMLDivElement>({
		onLoadMore: fetchMoreMarkets,
		enabled: hasMoreMarkets && !isFetchingMoreMarkets && !isMarketsError
	});

	const setCategory = (next: MarketsCategoryType) =>
		void navigate({ search: { category: next }, resetScroll: false });

	return (
		<div className='mx-auto flex w-full max-w-5xl flex-col'>
			<PageHeader title={t('markets.title')} subtitle={t('markets.subtitle')} />

			<div className='py-3'>
				<PillTabs
					scrollable
					items={MARKETS_CATEGORIES}
					selected={category}
					onChange={setCategory}
					label={t('markets.categoriesLabel')}
					renderItem={(item) => (
						<>
							{item === 'hot' && (
								<IconFlame className='text-warning size-3.5 transition-colors group-data-[selected=true]:text-current' />
							)}
							{t(`markets.categories.${item}`)}
						</>
					)}
				/>
			</div>

			<SectionErrorBoundary>
				{isMarketsError && <p className='text-muted mt-8 text-center'>{t('markets.error')}</p>}

				{!isMarketsError && !isMarketsLoading && !markets.length && (
					<p className='text-muted mt-8 text-center'>{t('common.emptyData')}</p>
				)}

				<div className='mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3'>
					{isMarketsLoading
						? Array.from({ length: MARKETS_PAGE_SIZE }, (_, index) => (
								<Skeleton key={index} className='min-h-48 rounded-4xl' />
							))
						: markets.map((market) => <MarketCard key={market.id} market={market} />)}
				</div>

				{hasMoreMarkets && (
					<div ref={loadMoreRef} className='mt-8 flex h-10 items-center justify-center'>
						{isFetchingMoreMarkets && <Spinner size='sm' color='current' className='text-muted' />}
					</div>
				)}
			</SectionErrorBoundary>
		</div>
	);
}
