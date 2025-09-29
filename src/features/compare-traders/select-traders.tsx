import { Button } from '@heroui/react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { CompareStats } from '@/features/compare-traders/compare-stats';
import { TopTraders } from '@/features/compare-traders/top-traders';
import type { TopTrader } from '@/features/compare-traders/top-traders';
import { TraderSlot } from '@/features/compare-traders/trader-slot';
import { SectionErrorBoundary } from '@/shared/error-boundary/section-error-boundary';
import { useProfile, useUserLeaderboard, useWinRate } from '@/shared/hooks/index';
import { mergeComparingStats } from '@/lib/utils/utils';
import { track } from '@/lib/utils/analytics';
import { IconSwap } from '@/shared/icons/index';

type Slot = 'first' | 'second';

export const SelectTraders = () => {
	const { t } = useTranslation();
	const { first = '', second = '' } = useSearch({ from: '/compare' });
	const navigate = useNavigate({ from: '/compare' });

	const firstTrader = useProfile(first);
	const secondTrader = useProfile(second);

	const { rankVolume: firstRank } = useUserLeaderboard(firstTrader.adresses.proxyAddress);
	const { rankVolume: secondRank } = useUserLeaderboard(secondTrader.adresses.proxyAddress);

	const firstWinRate = useWinRate(firstTrader.adresses.proxyAddress);
	const secondWinRate = useWinRate(secondTrader.adresses.proxyAddress);

	const setSlot = (slot: Slot, address: string | undefined) =>
		void navigate({ search: (prev) => ({ ...prev, [slot]: address }), replace: true });

	const swapTraders = () =>
		void navigate({ search: { first: second || undefined, second: first || undefined } });

	const fillNextTraderSlot = ({ address }: TopTrader) => {
		track('wallet_searched', {
			address,
			method: 'top_trader_button',
			from_path: window.location.pathname
		});
		setSlot(first ? 'second' : 'first', address);
	};

	const isBothSelected = !!first && !!second;
	const canSwap = !!first || !!second;
	const rows = mergeComparingStats(
		firstTrader.profileStats,
		secondTrader.profileStats,
		[firstRank, secondRank],
		[firstWinRate.winRate?.winRate, secondWinRate.winRate?.winRate]
	);

	const isStatsLoading =
		firstTrader.isProfileLoading ||
		firstTrader.isProfileStatsLoading ||
		secondTrader.isProfileLoading ||
		secondTrader.isProfileStatsLoading ||
		firstWinRate.isWinRateLoading ||
		secondWinRate.isWinRateLoading;

	return (
		<div className='flex w-full flex-col gap-4 text-left md:gap-6'>
			<section className='bg-surface w-full rounded-4xl px-5 pt-6 pb-2 shadow-xs md:px-8 md:pt-8'>
				<div className='flex items-center justify-between gap-4'>
					<h3 className='text-2xl md:text-3xl'>{t('compare.question')}</h3>

					<Button
						isIconOnly
						variant='ghost'
						onPress={swapTraders}
						isDisabled={!canSwap}
						aria-label={t('compare.swapTraders')}
						className='text-muted hover:text-foreground hover:bg-default size-10 shrink-0 cursor-pointer rounded-full'
					>
						<IconSwap aria-hidden className='rotate-90' />
					</Button>
				</div>

				<ul className='divide-separator mt-2 divide-y'>
					<TraderSlot
						side={0}
						address={first}
						trader={firstTrader}
						rankVolume={firstRank}
						onSelect={(address) => setSlot('first', address)}
						onClear={() => setSlot('first', undefined)}
					/>
					<TraderSlot
						side={1}
						address={second}
						trader={secondTrader}
						rankVolume={secondRank}
						onSelect={(address) => setSlot('second', address)}
						onClear={() => setSlot('second', undefined)}
					/>
				</ul>
			</section>

			{isBothSelected ? (
				<SectionErrorBoundary>
					<CompareStats traders={[firstTrader, secondTrader]} rows={rows} isLoading={isStatsLoading} />
				</SectionErrorBoundary>
			) : (
				<div className='mt-4 flex flex-col items-center gap-6 text-center'>
					<p className='text-muted max-w-sm font-serif text-xl text-balance'>
						{t('compare.pickTwoTraders')}
					</p>

					<TopTraders selectedAddresses={[first, second].filter(Boolean)} onPick={fillNextTraderSlot} />
				</div>
			)}
		</div>
	);
};
