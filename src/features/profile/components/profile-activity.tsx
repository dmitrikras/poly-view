import { Chip } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils/cn';
import { useRecentActivity } from '@/features/profile/hooks/useRecentActivity';
import { formatAmount, formatCents, formatRelativeTime, getPolyEventLink } from '@/lib/utils/utils';
import { Avatar } from '@/shared/avatar/avatar';
import type { Activity } from '@/services/api/profile.types';
import { ProfileListEmpty, ProfileListSkeleton } from './profile-list-states';

const ROWS = 10;

type ActivityKind = {
	label: string;
	color: 'success' | 'danger' | 'default';
	isInflow: boolean;
};

const INFLOW_TYPES = new Set(['REDEEM', 'REWARD', 'MERGE']);

const getActivityKind = ({ type, side }: Activity): ActivityKind => {
	if (type === 'TRADE') {
		const isBuy = side === 'BUY';

		return { label: isBuy ? 'buy' : 'sell', color: isBuy ? 'success' : 'danger', isInflow: !isBuy };
	}

	const normalizedType = type ?? 'OTHER';

	return {
		label: normalizedType.toLowerCase(),
		color: 'default',
		isInflow: INFLOW_TYPES.has(normalizedType)
	};
};

const ActivityRow = ({ item }: { item: Activity }) => {
	const { t } = useTranslation();
	const { timestamp, icon, title, eventSlug, slug, outcome, size, price, usdcSize } = item;
	const { label, color, isInflow } = getActivityKind(item);

	return (
		<a
			href={getPolyEventLink(eventSlug || slug || '')}
			target='_blank'
			rel='noopener noreferrer'
			className='hover:bg-surface-secondary -mx-3 flex items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors'
		>
			<Avatar imgUrl={icon ?? ''} size='sm' />

			<div className='flex min-w-0 flex-1 flex-col gap-1'>
				<p className='truncate text-sm'>{title}</p>

				<div className='text-muted flex items-center gap-2 text-xs'>
					<Chip variant='secondary' type={color} className='px-2 text-xs'>
						{t(`profile.activity.types.${label}`, { defaultValue: label })}
					</Chip>

					{outcome && <span className='truncate'>{outcome}</span>}

					{!!price && (
						<span className='hidden shrink-0 font-mono sm:inline'>
							{formatAmount(size, false)} × {formatCents(price)}
						</span>
					)}
				</div>
			</div>

			<div className='flex shrink-0 flex-col items-end gap-1 font-mono'>
				<span className={cn('text-sm font-semibold', { 'text-success': isInflow })}>
					{isInflow ? '+' : '−'}
					{formatAmount(usdcSize)}
				</span>
				<time dateTime={new Date(timestamp * 1000).toISOString()} className='text-muted text-xs'>
					{formatRelativeTime(timestamp)}
				</time>
			</div>
		</a>
	);
};

export const ProfileActivity = ({ proxyAddress }: { proxyAddress: string }) => {
	const { t } = useTranslation();
	const { activity, isActivityLoading, isActivityError } = useRecentActivity(proxyAddress, ROWS);

	if (isActivityLoading) {
		return <ProfileListSkeleton />;
	}

	if (isActivityError || !activity.length) {
		return <ProfileListEmpty message={t('profile.activity.empty')} />;
	}

	return (
		<ul className='divide-border divide-y'>
			{activity.map((item) => (
				<li key={`${item.transactionHash}-${item.tokenId}`}>
					<ActivityRow item={item} />
				</li>
			))}
		</ul>
	);
};
