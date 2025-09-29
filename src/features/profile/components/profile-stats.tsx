import type { ReactElement, SVGProps } from 'react';
import { Skeleton } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils/cn';
import { formatAmount, formatSignedAmount } from '@/lib/utils/utils';
import { formatWinRate } from '@/lib/utils/win-rate';
import type { WinRate } from '@/lib/utils/win-rate';
import {
	IconPercent,
	IconSpark,
	IconTarget,
	IconTrend,
	IconTrophy,
	IconVolume,
	IconWallet
} from '@/shared/icons/index';

type Maybe<T> = T | null | undefined;

type ProfileStatsProps = {
	isLoading: boolean;
	realizedPnl: Maybe<number>;
	volume: Maybe<number>;
	portfolioValue: Maybe<number>;
	rankVolume: Maybe<number>;
	trades: Maybe<number>;
	biggestWin: Maybe<number>;
	winRate?: Maybe<WinRate>;
	isWinRateLoading?: boolean;
};

type StatTile = {
	key: 'pnl' | 'totalVolume' | 'portfolio' | 'rankVolume' | 'trades' | 'bigWin';
	icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
	iconClassName?: string;
	value: string;
	valueClassName?: string;
};

export const ProfileStats = ({
	isLoading,
	realizedPnl,
	volume,
	portfolioValue,
	rankVolume,
	trades,
	biggestWin,
	winRate,
	isWinRateLoading = false
}: ProfileStatsProps) => {
	const { t } = useTranslation();
	const isProfitable = (realizedPnl ?? 0) >= 0;

	const tiles: Array<StatTile> = [
		{
			key: 'pnl',
			icon: IconTrend,
			iconClassName: isProfitable ? 'text-success' : 'text-danger -scale-y-100',
			value: formatSignedAmount(realizedPnl),
			valueClassName: isProfitable ? 'text-success' : 'text-danger'
		},
		{ key: 'totalVolume', icon: IconVolume, value: formatAmount(volume) },
		{ key: 'portfolio', icon: IconWallet, value: formatAmount(portfolioValue) },
		{
			key: 'rankVolume',
			icon: IconTrophy,
			value: rankVolume ? `#${formatAmount(rankVolume, false)}` : '—'
		},
		{ key: 'trades', icon: IconTarget, value: formatAmount(trades, false) },
		{ key: 'bigWin', icon: IconSpark, value: formatAmount(biggestWin) }
	];

	return (
		<ul className='grid w-full grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4'>
			{isLoading || isWinRateLoading ? (
				<Skeleton className='col-span-2 min-h-28 rounded-3xl' />
			) : (
				<WinRateTile winRate={winRate} />
			)}

			{tiles.map(({ key, icon: Icon, iconClassName, value, valueClassName }) =>
				isLoading ? (
					<Skeleton key={key} className='min-h-28 rounded-3xl' />
				) : (
					<li
						key={key}
						className='bg-surface relative flex min-h-28 flex-col justify-end gap-1 overflow-hidden rounded-3xl p-4 text-left transition-transform duration-350 ease-[cubic-bezier(0.9,1.56,0.64,1)] hover:-translate-y-1.5 md:p-5'
					>
						<span className='bg-background text-muted absolute top-3 right-3 flex size-7 items-center justify-center rounded-xl'>
							<Icon className={cn('size-3', iconClassName)} />
						</span>
						<span className='text-muted text-[11px] uppercase'>{t(`profile.stats.${key}`)}</span>
						<span className={cn('truncate text-sm font-serif md:text-lg', valueClassName)}>{value}</span>
					</li>
				)
			)}
		</ul>
	);
};

const WinRateTile = ({ winRate }: { winRate: Maybe<WinRate> }) => {
	const { t } = useTranslation();
	const { wins = 0, losses = 0 } = winRate ?? {};
	const decided = wins + losses;

	return (
		<li className='bg-surface relative col-span-2 flex min-h-28 flex-col justify-end gap-2 overflow-hidden rounded-3xl p-4 text-left md:p-5'>
			<span className='bg-background text-muted absolute top-3 right-3 flex size-7 items-center justify-center rounded-xl'>
				<IconPercent className='size-3' />
			</span>
			<span className='text-muted text-[11px] uppercase'>{t('profile.stats.winRate')}</span>
			<div className='flex items-baseline justify-between gap-3'>
				<span className='font-serif text-2xl tabular-nums md:text-3xl'>
					{formatWinRate(winRate?.winRate)}
				</span>
				{decided > 0 && (
					<span className='text-muted text-xs tabular-nums'>
						{t('profile.winRecord', { wins, losses })}
					</span>
				)}
			</div>
		</li>
	);
};
