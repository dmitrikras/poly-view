import type { SVGProps, ReactElement } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useForm, FormProvider } from 'react-hook-form';
import { SectionErrorBoundary } from '@/shared/error-boundary/section-error-boundary';
import { useTranslation } from 'react-i18next';
import { IconAnalysis, IconComparison, IconLeaderboard } from '@/shared/icons/index';
import { WalletSearch } from '@/features/wallet-search/wallet-search';
import { TrendingMarkets } from '@/features/trending-markets/trending-markets';
import { OpenInterest } from '@/features/open-interest/open-interest';
import { Revenue } from '@/features/revenue/revenue';
import { Volume } from '@/features/volume/volume';
import { Faq } from '@/features/faq/faq';

export const Route = createFileRoute('/')({
	component: Home
});

type ItemType = {
	icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
	key: 'walletAnalysis' | 'leaderboard' | 'edgeComparison';
};

const homeItems: Array<ItemType> = [
	{ icon: IconAnalysis, key: 'walletAnalysis' },
	{ icon: IconLeaderboard, key: 'leaderboard' },
	{ icon: IconComparison, key: 'edgeComparison' }
];

function Home() {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const methods = useForm<{ searchWallet: string }>({
		defaultValues: {
			searchWallet: ''
		}
	});

	return (
		<div className='flex flex-col items-center'>
			<p className='text-gray-500 uppercase'>{t('home.eyebrow')}</p>

			<h2 className='animate-[rise_2s_cubic-bezier(0.22,1,0.36,1)_both]'>{t('home.title')}</h2>

			<p className='mb-3 w-80 text-center text-gray-500 md:mb-5'>{t('home.subtitle')}</p>

			<FormProvider {...methods}>
				<WalletSearch
					name='searchWallet'
					onSelect={(address) => void navigate({ to: '/profile', search: { address } })}
				/>
			</FormProvider>

			<div className='mt-8 mb-8 flex flex-col justify-center gap-4 md:flex-row'>
				{homeItems.map(({ icon: Icon, key }) => {
					return (
						<div
							key={key}
							className='bg-surface inline-grid min-h-60 flex-1 gap-3 rounded-4xl p-3 px-7 transition-transform duration-500 ease-[cubic-bezier(0.9,1.56,0.64,1)] hover:-translate-y-3 sm:p-4 md:p-5'
						>
							<div className='bg-background flex h-14 w-14 items-center justify-center rounded-3xl'>
								<Icon />
							</div>

							<h3>{t(`home.features.${key}.title`)}</h3>
							<p className='text-gray-500'>{t(`home.features.${key}.description`)}</p>
						</div>
					);
				})}
			</div>

			<h4 className='my-4 text-center'>{t('home.charts.volume')}</h4>
			<SectionErrorBoundary>
				<Volume />
			</SectionErrorBoundary>

			<h4 className='my-4 text-center'>{t('home.charts.openInterest')}</h4>
			<SectionErrorBoundary>
				<OpenInterest />
			</SectionErrorBoundary>

			<h4 className='my-4 text-center'>{t('home.charts.revenue')}</h4>
			<SectionErrorBoundary>
				<Revenue />
			</SectionErrorBoundary>

			<SectionErrorBoundary>
				<TrendingMarkets />
			</SectionErrorBoundary>

			<Faq />
		</div>
	);
}
