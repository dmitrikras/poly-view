import { useState } from 'react';
import { buttonVariants, Skeleton, Tooltip } from '@heroui/react';
import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import {
	formatAmount,
	formatDate,
	getPolyProfileLink,
	shortenAddress,
	shortenAddressLike
} from '@/lib/utils/utils';
import { Avatar } from '@/shared/avatar/avatar';
import { IconArrowUpRight, IconCheck, IconCopy, IconTrophy, IconX } from '@/shared/icons/index';
import { cn } from '@/lib/utils/cn';

type ProfileHeroProps = {
	address: string;
	isLoading: boolean;
	profile: {
		profileImage?: string | null;
		name?: string | null;
		pseudonym?: string | null;
		xUsername?: string | null;
		bio?: string | null;
		verifiedBadge?: boolean | null;
	};
	joinDate?: number | null;
	views?: number | null;
	rankVolume?: number | null;
};

const COPIED_RESET_MS = 1500;

type HeroChip = {
	key: string;
	label: string;
	isVisible: boolean;
	isHighlighted?: boolean;
};

const CHIP_CLASS_NAME =
	'border-separator text-muted inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm tabular-nums';

const CopyAddressButton = ({ address }: { address: string }) => {
	const { t } = useTranslation();
	const [isCopied, setIsCopied] = useState(false);

	const onCopy = async () => {
		await navigator.clipboard.writeText(address);
		setIsCopied(true);
		setTimeout(() => setIsCopied(false), COPIED_RESET_MS);
	};

	return (
		<Tooltip delay={200}>
			<Tooltip.Trigger>
				<button
					type='button'
					onClick={() => void onCopy()}
					aria-label={t('profile.copyAddress')}
					className={cn(
						CHIP_CLASS_NAME,
						'hover:text-foreground hover:border-foreground/25 cursor-pointer gap-2 transition-colors'
					)}
				>
					{shortenAddress(address)}
					{isCopied ? (
						<IconCheck className='text-success size-3.5' />
					) : (
						<IconCopy className='size-3.5' />
					)}
				</button>
			</Tooltip.Trigger>
			<Tooltip.Content>{isCopied ? t('profile.copied') : t('profile.copyAddress')}</Tooltip.Content>
		</Tooltip>
	);
};

export const ProfileHero = ({
	address,
	isLoading,
	profile,
	joinDate,
	views,
	rankVolume
}: ProfileHeroProps) => {
	const { t } = useTranslation();

	if (isLoading) {
		return <Skeleton className='h-56 w-full rounded-4xl' />;
	}

	const { profileImage, name, pseudonym, xUsername, bio, verifiedBadge } = profile;
	const displayName = shortenAddressLike(name || pseudonym || address);

	const metaChips: Array<HeroChip> = [
		{
			key: 'rank',
			isVisible: !!rankVolume,
			isHighlighted: true,
			label: t('profile.rank', { rank: formatAmount(rankVolume ?? 0, false) })
		},
		{
			key: 'joined',
			isVisible: !!joinDate,
			label: t('profile.joined', { date: formatDate(joinDate ?? 0) })
		},
		{
			key: 'views',
			isVisible: !!views,
			label: t('profile.views', { count: views ?? 0, formatted: formatAmount(views ?? 0, false) })
		}
	];

	return (
		<section className='profile-hero bg-surface flex w-full flex-col gap-6 rounded-4xl p-5 text-left md:p-8'>
			<div className='flex flex-col gap-5 md:flex-row md:items-center md:justify-between'>
				<div className='flex min-w-0 items-center gap-4 md:gap-5'>
					<Avatar
						imgUrl={profileImage ?? ''}
						size='md'
						className='mr-0 h-12 w-12 shrink-0 md:h-16 md:w-16'
					/>

					<div className='flex min-w-0 flex-col gap-1'>
						<div className='flex min-w-0 items-center gap-2'>
							<h3 className='truncate leading-tight'>{displayName}</h3>
							{verifiedBadge && (
								<Tooltip delay={200}>
									<Tooltip.Trigger>
										<span
											role='img'
											aria-label={t('profile.verified')}
											className='bg-accent text-accent-foreground flex size-5 shrink-0 items-center justify-center rounded-full'
										>
											<IconCheck aria-hidden className='size-3' />
										</span>
									</Tooltip.Trigger>
									<Tooltip.Content>{t('profile.verified')}</Tooltip.Content>
								</Tooltip>
							)}
						</div>

						{pseudonym && name && (
							<p className='text-muted truncate text-sm'>{shortenAddressLike(pseudonym)}</p>
						)}
					</div>
				</div>

				<div className='flex flex-wrap gap-2'>
					{xUsername && (
						<a
							href={`https://x.com/${xUsername}`}
							target='_blank'
							rel='noopener noreferrer'
							aria-label={t('common.openXProfile')}
							className={buttonVariants({ variant: 'tertiary', isIconOnly: true })}
						>
							<IconX className='size-4 text-current' />
						</a>
					)}

					<a
						href={getPolyProfileLink(address)}
						target='_blank'
						rel='noopener noreferrer'
						className={buttonVariants({ variant: 'tertiary' })}
					>
						{t('profile.seeOnPolymarket')}
						<IconArrowUpRight className='size-4 text-current' />
					</a>

					<Link to='/share-card' search={{ address }} className={buttonVariants({ variant: 'primary' })}>
						{t('profile.shareCard')}
					</Link>
				</div>
			</div>

			{bio && <p className='text-muted max-w-2xl text-sm'>{bio}</p>}

			<ul className='flex flex-wrap items-center gap-2'>
				<li className='order-last'>
					<CopyAddressButton address={address} />
				</li>

				{metaChips.map(
					({ key, label, isHighlighted = false, isVisible }) =>
						isVisible && (
							<li
								key={key}
								className={cn(CHIP_CLASS_NAME, {
									'bg-accent/10 text-accent border-transparent font-medium': isHighlighted
								})}
							>
								{isHighlighted && <IconTrophy aria-hidden className='size-3.5' />}
								{label}
							</li>
						)
				)}
			</ul>
		</section>
	);
};
