import { Skeleton } from '@heroui/react';
import { cn } from '@/lib/utils/cn';
import { useTranslation } from 'react-i18next';
import { useLeaderboard } from '@/shared/hooks/index';
import { USERS_LEADERBOARD_DEFAULT_OPTS } from '@/lib/constants';
import { formatAmount } from '@/lib/utils/utils';
import { Avatar } from '@/shared/avatar/avatar';

const TOP_TRADERS_COUNT = 10;

export type TopTrader = {
	address: string;
	name: string;
};

type TopTradersProps = {
	selectedAddresses: Array<string>;
	onPick: (trader: TopTrader) => void;
};

const shortName = (name: string, address: string) =>
	name || `${address.slice(0, 6)}...${address.slice(-4)}`;

export const TopTraders = ({ selectedAddresses, onPick }: TopTradersProps) => {
	const { t } = useTranslation();
	const { usersLeaderboard, isUsersLeaderboardLoading, isUsersLeaderboardError } = useLeaderboard(
		USERS_LEADERBOARD_DEFAULT_OPTS
	);

	if (isUsersLeaderboardError) {
		return null;
	}

	const topTraders = (usersLeaderboard ?? []).slice(0, TOP_TRADERS_COUNT);
	const selected = new Set(selectedAddresses.map((address) => address.toLowerCase()));

	return (
		<section aria-label={t('compare.topTraders')} className='w-full'>
			<h5 className='text-muted mb-3 font-sans text-sm font-medium tracking-normal'>
				{t('compare.topTraders')}
			</h5>

			<div className='-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden'>
				{isUsersLeaderboardLoading
					? Array.from({ length: TOP_TRADERS_COUNT }, (_, index) => (
							<Skeleton key={index} className='h-10 w-36 shrink-0 rounded-full' />
						))
					: topTraders.map(({ userId, userName, profileImage, rank, pnl }) => {
							const isSelected = selected.has(userId.toLowerCase());
							const name = shortName(userName, userId);

							return (
								<button
									key={userId}
									type='button'
									disabled={isSelected}
									onClick={() => onPick({ address: userId, name })}
									title={`#${rank} · PnL ${formatAmount(pnl)}`}
									aria-pressed={isSelected}
									className={cn(
										'bg-surface flex h-10 max-w-52 shrink-0 cursor-pointer items-center gap-2 rounded-full py-1 pr-4 pl-1 text-sm shadow-xs transition-[box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:shadow-md',
										{
											'cursor-default opacity-50 hover:translate-y-0 hover:shadow-xs': isSelected
										}
									)}
								>
									<Avatar imgUrl={profileImage} size='sm' className='mr-0 size-8' />
									<span className='text-muted text-xs tabular-nums'>#{rank}</span>
									<span className='truncate'>{name}</span>
								</button>
							);
						})}
			</div>
		</section>
	);
};
