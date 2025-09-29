import { useState } from 'react';
import { Button, Skeleton } from '@heroui/react';
import { Link } from '@tanstack/react-router';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { WalletSearch } from '@/features/wallet-search/wallet-search';
import {
	getTraderName,
	TRADER_SIDE_BG,
	TRADER_SIDE_RING
} from '@/features/compare-traders/trader-name';
import type { Trader } from '@/features/compare-traders/trader-name';
import { formatAmount, formatDate, shortenAddressLike } from '@/lib/utils/utils';
import { Avatar } from '@/shared/avatar/avatar';
import { cn } from '@/lib/utils/cn';

type TraderSlotProps = {
	side: 0 | 1;
	address: string;
	trader: Trader;
	rankVolume: number | null | undefined;
	onSelect: (address: string) => void;
	onClear: () => void;
};

const ROW_CLASS_NAME = 'flex min-h-20 items-center gap-4 py-4';
const PORTRAIT_CLASS_NAME = 'size-12 shrink-0 rounded-full md:size-14';

const SideMark = ({ side, isEmpty = false }: { side: 0 | 1; isEmpty?: boolean }) => (
	<span
		aria-hidden
		className={cn('w-1 shrink-0 self-stretch rounded-full', TRADER_SIDE_BG[side], {
			'opacity-25': isEmpty
		})}
	/>
);

const EmptySlot = ({
	side,
	focusOnMount,
	onSelect
}: Pick<TraderSlotProps, 'side' | 'onSelect'> & { focusOnMount: boolean }) => {
	const { t } = useTranslation();
	const methods = useForm<{ wallet: string }>({ defaultValues: { wallet: '' } });

	return (
		<li className={ROW_CLASS_NAME}>
			<SideMark side={side} isEmpty />
			<div className='relative z-20 -my-3 min-w-0 flex-1'>
				<FormProvider {...methods}>
					<WalletSearch
						name='wallet'
						placeholder={t(
							side === 0 ? 'compare.firstTraderPlaceholder' : 'compare.secondTraderPlaceholder'
						)}
						focusOnMount={focusOnMount}
						onSelect={onSelect}
					/>
				</FormProvider>
			</div>
		</li>
	);
};

export const TraderSlot = ({
	side,
	address,
	trader,
	rankVolume,
	onSelect,
	onClear
}: TraderSlotProps) => {
	const { t } = useTranslation();
	const [wasCleared, setWasCleared] = useState(false);

	if (!address) {
		return <EmptySlot side={side} focusOnMount={wasCleared} onSelect={onSelect} />;
	}

	const { profile, profileStats, adresses } = trader;
	const isNotFound = trader.isProfileError || trader.isProfileStatsError;
	const name = getTraderName(trader);

	const clear = () => {
		setWasCleared(true);
		onClear();
	};

	const facts = [
		rankVolume ? t('profile.rank', { rank: formatAmount(rankVolume, false) }) : null,
		profileStats.joinDate ? t('profile.joined', { date: formatDate(profileStats.joinDate) }) : null
	].filter(Boolean);

	return (
		<li className={ROW_CLASS_NAME}>
			<SideMark side={side} />

			{trader.isProfileLoading ? (
				<div className='flex flex-1 items-center gap-4'>
					<Skeleton className={PORTRAIT_CLASS_NAME} />
					<div className='flex flex-col gap-2'>
						<Skeleton className='h-6 w-40 rounded-lg' />
						<Skeleton className='h-4 w-28 rounded-full' />
					</div>
				</div>
			) : isNotFound ? (
				<p className='text-danger flex-1 text-sm'>{t('compare.traderNotFound')}</p>
			) : (
				<Link
					to='/profile'
					search={{ address: adresses.proxyAddress }}
					className='group flex min-w-0 flex-1 items-center gap-4'
				>
					<Avatar
						imgUrl={profile.profileImage ?? ''}
						size='md'
						className={cn(
							PORTRAIT_CLASS_NAME,
							'ring-offset-surface mr-0 ring-2 ring-offset-2',
							TRADER_SIDE_RING[side]
						)}
					/>
					<span className='flex min-w-0 flex-col'>
						<span className='truncate font-serif text-xl leading-tight decoration-1 underline-offset-4 group-hover:underline md:text-2xl'>
							{name}
						</span>
						<span className='text-muted flex flex-wrap gap-x-4 text-sm'>
							{profile.name && profile.pseudonym && (
								<span className='truncate'>{shortenAddressLike(profile.pseudonym)}</span>
							)}
							{facts.map((fact) => (
								<span key={fact}>{fact}</span>
							))}
						</span>
					</span>
				</Link>
			)}

			<Button
				size='sm'
				variant='ghost'
				onPress={clear}
				aria-label={t('compare.changeTrader', { name })}
				className='text-muted hover:text-foreground hover:bg-default h-9 shrink-0 cursor-pointer rounded-full px-4'
			>
				{t('compare.change')}
			</Button>
		</li>
	);
};
