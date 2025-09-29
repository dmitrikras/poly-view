import { Chip } from '@heroui/react';
import { cn } from '@/lib/utils/cn';
import { useTranslation } from 'react-i18next';
import { useOpenPositions } from '@/features/profile/hooks/useOpenPositions';
import { ProfileListEmpty, ProfileListSkeleton } from './profile-list-states';
import {
	formatAmount,
	formatCents,
	formatPercent,
	formatSignedAmount,
	getPolyEventLink
} from '@/lib/utils/utils';
import { Avatar } from '@/shared/avatar/avatar';

export const ProfilePositions = ({ proxyAddress }: { proxyAddress: string }) => {
	const { t } = useTranslation();
	const { positions, isPositionsLoading, isPositionsError } = useOpenPositions(proxyAddress);

	if (isPositionsLoading) {
		return <ProfileListSkeleton />;
	}

	if (isPositionsError || !positions.length) {
		return <ProfileListEmpty message={t('profile.positions.empty')} />;
	}

	return (
		<ul className='flex flex-col gap-2'>
			{positions.map(
				({
					tokenId,
					icon,
					title,
					eventSlug,
					slug,
					outcome,
					outcomeIndex,
					currentSize,
					avgPrice,
					currentPrice,
					currentValue,
					totalPnl,
					percentPnl
				}) => {
					const isProfitable = (totalPnl ?? 0) >= 0;

					return (
						<li key={tokenId}>
							<a
								href={getPolyEventLink(eventSlug || slug || '')}
								target='_blank'
								rel='noopener noreferrer'
								className='bg-background hover:bg-surface-secondary flex items-center gap-3 rounded-2xl p-3 text-left transition-colors'
							>
								<Avatar imgUrl={icon ?? ''} size='md' />

								<div className='flex min-w-0 flex-1 flex-col gap-1'>
									<p className='truncate text-sm'>{title}</p>
									<div className='text-muted flex flex-wrap items-center gap-2 text-xs'>
										<Chip
											variant='secondary'
											type={outcomeIndex === 0 ? 'success' : 'danger'}
											className='px-2 text-xs'
										>
											{outcome}
										</Chip>
										<span className='font-mono'>
											{t('profile.positions.shares', {
												count: currentSize,
												formatted: formatAmount(currentSize, false)
											})}
										</span>
										<span className='font-mono'>
											{formatCents(avgPrice)} → {formatCents(currentPrice)}
										</span>
									</div>
								</div>

								<div className='flex shrink-0 flex-col items-end gap-1 font-mono'>
									<span className='text-sm font-semibold'>{formatAmount(currentValue)}</span>
									<span className={cn('text-xs', isProfitable ? 'text-success' : 'text-danger')}>
										{formatSignedAmount(totalPnl)} ({formatPercent(percentPnl)})
									</span>
								</div>
							</a>
						</li>
					);
				}
			)}
		</ul>
	);
};
