import type { ReactNode } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import {
	ProfileHero,
	ProfileNotFound,
	ProfilePnlChart,
	ProfileSearch,
	ProfileStats,
	ProfileTabs,
	ProfileTradingChart
} from '@/features/profile/components/index';
import { SectionErrorBoundary } from '@/shared/error-boundary/section-error-boundary';
import { usePortfolioValue } from '@/features/profile/hooks/usePortfolioValue';
import { useProfile, useUserLeaderboard, useWinRate } from '@/shared/hooks/index';
import { toAddress } from '@/lib/utils/guards';

type ProfileSearchParams = {
	address?: string;
};

export const Route = createFileRoute('/profile')({
	validateSearch: (search: { address?: unknown }): ProfileSearchParams => ({
		address: toAddress(search.address)
	}),
	component: Profile
});

const ProfileLayout = ({ children }: { children: ReactNode }) => {
	const { t } = useTranslation();

	return (
		<div className='flex w-full flex-col items-center'>
			<div className='mb-8 text-center'>
				<h2>{t('profile.title')}</h2>
				<p className='text-muted mt-2'>{t('profile.subtitle')}</p>
			</div>

			{children}
		</div>
	);
};

function Profile() {
	const { address: searchAddress = '' } = Route.useSearch();

	const {
		profile,
		profileStats,
		adresses: { proxyAddress },
		isProfileError,
		isProfileStatsError,
		isProfileLoading,
		isProfileStatsLoading
	} = useProfile(searchAddress);
	const { rankVolume } = useUserLeaderboard(proxyAddress);
	const { portfolioValue, isPortfolioLoading } = usePortfolioValue(proxyAddress);
	const { winRate, isWinRateLoading } = useWinRate(proxyAddress);

	if (!searchAddress) {
		return (
			<ProfileLayout>
				<ProfileSearch />
			</ProfileLayout>
		);
	}

	if (isProfileError || isProfileStatsError) {
		return (
			<ProfileLayout>
				<div className='flex w-full flex-col items-center gap-8'>
					<ProfileNotFound />
					<ProfileSearch />
				</div>
			</ProfileLayout>
		);
	}

	const isLoading = isProfileLoading || isProfileStatsLoading || !proxyAddress;

	return (
		<ProfileLayout>
			<div className='flex w-full flex-col items-center gap-4 md:gap-6'>
				<ProfileHero
					address={proxyAddress || searchAddress}
					isLoading={isProfileLoading}
					profile={profile}
					joinDate={profileStats.joinDate}
					views={profileStats.views}
					rankVolume={rankVolume}
				/>

				<ProfileStats
					isLoading={isLoading || isPortfolioLoading}
					realizedPnl={profileStats.allTimePnl?.realizedPnl}
					volume={profileStats.allTimePnl?.volume}
					portfolioValue={portfolioValue}
					rankVolume={rankVolume}
					trades={profileStats.trades}
					biggestWin={profileStats.biggestWin}
					winRate={winRate}
					isWinRateLoading={isWinRateLoading}
				/>

				<SectionErrorBoundary>
					<ProfilePnlChart proxyAddress={proxyAddress} />
				</SectionErrorBoundary>

				<SectionErrorBoundary>
					<ProfileTradingChart proxyAddress={proxyAddress} />
				</SectionErrorBoundary>

				{proxyAddress && (
					<SectionErrorBoundary>
						<ProfileTabs key={proxyAddress} proxyAddress={proxyAddress} />
					</SectionErrorBoundary>
				)}
			</div>
		</ProfileLayout>
	);
}
