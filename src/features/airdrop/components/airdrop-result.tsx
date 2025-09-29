import { Skeleton } from '@heroui/react';
import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils/cn';
import { formatAmount, formatCompactAmount, shortenAddressLike } from '@/lib/utils/utils';
import type { AirdropCriterion, AirdropScore, AirdropTier } from '@/lib/utils/airdrop-score';
import { useCardExport } from '@/features/airdrop/hooks/useCardExport';
import { Avatar } from '@/shared/avatar/avatar';
import { AirdropTicket } from './airdrop-ticket';

type AirdropResultProps = {
	address: string;
	isLoading: boolean;
	eligibility: AirdropScore | undefined;
	profile: {
		profileImage?: string | null;
		name?: string | null;
		pseudonym?: string | null;
	};
};

const TIER_STUB: Record<AirdropTier, string> = {
	high: 'bg-success text-success-foreground',
	medium: 'bg-accent text-accent-foreground',
	low: 'bg-warning text-warning-foreground',
	unlikely: 'bg-danger text-danger-foreground'
};

const useFormatCriterion = () => {
	const { t } = useTranslation();

	return ({ key }: AirdropCriterion, value: number): string => {
		switch (key) {
			case 'markets':
				return formatAmount(value, false);
			case 'accountAge':
				return t('airdrop.months', { count: value });
			default:
				return formatCompactAmount(value);
		}
	};
};

const CriterionRow = ({ criterion }: { criterion: AirdropCriterion }) => {
	const { t } = useTranslation();
	const format = useFormatCriterion();
	const { key, value, points, max, nextTarget } = criterion;
	const isMaxed = points === max;

	return (
		<li className='bg-surface flex flex-col gap-3 rounded-3xl p-4 md:p-5'>
			<div className='flex items-start justify-between gap-3'>
				<div className='flex min-w-0 items-start flex-col gap-0.5'>
					<span className='text-sm font-medium'>{t(`airdrop.criteria.${key}.title`)}</span>
					<span className='text-muted text-xs'>{t(`airdrop.criteria.${key}.hint`)}</span>
				</div>
				<span className='shrink-0 font-serif text-lg tabular-nums'>
					{points}
					<span className='text-muted text-sm'>/{max}</span>
				</span>
			</div>

			<div className='bg-default h-1.5 overflow-hidden rounded-full'>
				<div
					className={cn('h-full rounded-full transition-[width] duration-700 ease-out', {
						'bg-success': isMaxed,
						'bg-accent': !isMaxed
					})}
					style={{ width: `${(points / max) * 100}%` }}
				/>
			</div>

			<div className='flex items-center justify-between gap-2 text-xs'>
				<span className='tabular-nums'>{format(criterion, value)}</span>
				<span className='text-muted tabular-nums'>
					{nextTarget === null
						? t('airdrop.maxed')
						: t('airdrop.next', { target: format(criterion, nextTarget) })}
				</span>
			</div>
		</li>
	);
};

const AirdropResultSkeleton = () => (
	<div aria-busy='true' className='flex w-full flex-col gap-6'>
		<div className='bg-surface flex flex-col overflow-hidden rounded-4xl md:flex-row'>
			<Skeleton className='h-48 rounded-none md:h-auto md:w-64' />
			<div className='flex flex-1 flex-col gap-4 p-6 md:p-8'>
				<Skeleton className='h-8 w-40 rounded-full' />
				<Skeleton className='h-5 w-3/4 rounded-lg' />
				<div className='grid grid-cols-2 gap-4 sm:grid-cols-3'>
					{Array.from({ length: 6 }, (_, index) => (
						<Skeleton key={index} className='h-10 rounded-lg' />
					))}
				</div>
			</div>
		</div>
		<div className='grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3'>
			{Array.from({ length: 6 }, (_, index) => (
				<Skeleton key={index} className='h-36 rounded-3xl' />
			))}
		</div>
	</div>
);

export const AirdropResult = ({ address, isLoading, eligibility, profile }: AirdropResultProps) => {
	const { t } = useTranslation();
	const format = useFormatCriterion();
	const { cardRef, message } = useCardExport(`polyview-airdrop-${address}`);

	if (isLoading || !eligibility) {
		return <AirdropResultSkeleton />;
	}

	const { score, tier, criteria } = eligibility;
	const displayName = shortenAddressLike(profile.name || profile.pseudonym || address);
	const tierLabel = t(`airdrop.tiers.${tier}.label`);

	return (
		<div className='flex w-full flex-col gap-6'>
			<AirdropTicket
				ref={cardRef}
				label={t('airdrop.title')}
				stubClassName={TIER_STUB[tier]}
				stub={
					<>
						<span className='font-serif text-2xl'>{tierLabel}</span>
						<span className='font-serif text-8xl leading-none tracking-[-0.05em] tabular-nums'>
							{score}
							<span className='ml-1 text-2xl tracking-normal opacity-70'>/100</span>
						</span>
					</>
				}
			>
				<div className='flex flex-wrap items-center justify-between gap-4'>
					<Link
						to='/profile'
						search={{ address }}
						className='flex min-w-0 items-center gap-3 hover:opacity-80'
					>
						<Avatar imgUrl={profile.profileImage ?? ''} size='sm' className='mr-0 shrink-0' />
						<span className='truncate font-serif text-xl'>{displayName}</span>
					</Link>
					<span className='font-serif text-sm'>
						<span className='mr-0.25'>poly</span>
						<span className='font-semibold text-accent'>view</span>
					</span>
				</div>

				<p className='text-muted max-w-lg text-sm'>{t(`airdrop.tiers.${tier}.description`)}</p>

				<dl className='border-separator grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-6 sm:grid-cols-3'>
					{criteria.map((criterion) => (
						<div key={criterion.key} className='flex min-w-0 flex-col gap-1'>
							<dt className='text-muted truncate text-xs'>
								{t(`airdrop.criteria.${criterion.key}.title`)}
							</dt>
							<dd className={cn('truncate font-serif text-lg tabular-nums')}>
								{format(criterion, criterion.value)}
							</dd>
						</div>
					))}
				</dl>
			</AirdropTicket>

			<div className='flex flex-wrap items-center justify-end gap-3'>
				<p className={message ? 'text-danger mr-auto text-sm' : 'sr-only'}>{message}</p>
			</div>

			<ul className='grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3'>
				{criteria.map((criterion) => (
					<CriterionRow key={criterion.key} criterion={criterion} />
				))}
			</ul>

			<p className='text-muted mx-auto max-w-2xl text-center text-xs'>{t('airdrop.disclaimer')}</p>
		</div>
	);
};
