import { useRef, useState } from 'react';
import { Button, Skeleton } from '@heroui/react';
import { cn } from '@/lib/utils/cn';
import { toPng } from 'html-to-image';
import { useTranslation } from 'react-i18next';

import { useProfile, useTopSector, useUserLeaderboard, useWinRate } from '@/shared/hooks/index';
import { IconAction, IconX } from '@/shared/icons/index';
import { formatAmount, shortenAddressLike } from '@/lib/utils/utils';
import { formatWinRate } from '@/lib/utils/win-rate';
import { isEmptyObject } from '@/lib/utils/guards';

const THEMES = {
	Brand: {
		card: 'bg-accent text-white',
		button: 'border-accent bg-accent'
	},
	Dark: {
		card: 'bg-[#141821] text-white',
		button: 'border-[#383838] bg-[#141821]'
	},
	Light: {
		card: 'bg-accent-foreground text-[#202020]',
		button: 'border-[#e5e5e5] bg-accent-foreground text-[#202020]'
	}
} as const;

type ShareCardTheme = keyof typeof THEMES;

const THEME_NAMES: Array<ShareCardTheme> = ['Brand', 'Dark', 'Light'];

export const ShareCard = ({ address }: { address: string }) => {
	const { t } = useTranslation();
	const {
		profile,
		profileStats,
		adresses,
		isProfileStatsError,
		isProfileError,
		isProfileLoading,
		isProfileStatsLoading
	} = useProfile(address);
	const { winRate, isWinRateLoading } = useWinRate(adresses.proxyAddress);

	const { rankVolume } = useUserLeaderboard(adresses.proxyAddress);
	const { topSector, isTopSectorLoading } = useTopSector(adresses.proxyAddress);
	const cardRef = useRef(null);
	const [theme, setTheme] = useState<ShareCardTheme>('Brand');
	const [isDownloading, setIsDownloading] = useState<boolean>(false);
	const [message, setMessage] = useState('');

	const handleDownload = async () => {
		if (!cardRef.current || isDownloading) {
			return;
		}

		setIsDownloading(true);
		setMessage('');

		try {
			await document.fonts.ready;

			const image = await toPng(cardRef.current, {
				canvasWidth: 1200,
				canvasHeight: 630,
				pixelRatio: 2
			});

			const link = document.createElement('a');
			link.download = `polyview-${theme.toLowerCase()}-${profile?.name?.split('-')[0] || address}.png`;
			link.href = image;
			document.body.append(link);

			setTimeout(() => {
				link.click();
				link.remove();
			}, 500);
		} catch {
			setMessage(t('shareCard.exportError'));
		} finally {
			setTimeout(() => {
				setIsDownloading(false);
			}, 1000);
		}
	};

	if (isProfileStatsError || isProfileError) {
		return <div>{t('common.emptyData')}</div>;
	}

	if (isProfileLoading || isProfileStatsLoading || isWinRateLoading) {
		return <ShareCardSkeleton />;
	}

	if (isEmptyObject(profile) || isEmptyObject(profileStats)) {
		return <div>{t('common.emptyData')}</div>;
	}

	const { volume = 0, realizedPnl = 0 } = profileStats.allTimePnl ?? {};
	const hasWinRate = winRate?.winRate !== null && winRate?.winRate !== undefined;
	const username = shortenAddressLike(profile?.name?.split('-')[0] || address);
	const copy = {
		username,
		volume: formatAmount(volume),
		winRate: formatWinRate(winRate?.winRate)
	};

	const shareToX = () => {
		const text = hasWinRate ? t('shareCard.tweet', copy) : t('shareCard.tweetNoWinRate', copy);

		const params = new URLSearchParams({
			text
		});

		window.open(
			`https://twitter.com/intent/tweet?${params.toString()}`,
			'_blank',
			'noopener, noreferrer'
		);
	};

	return (
		<div className='flex flex-col lg:flex-row lg:justify-between'>
			<section
				aria-label={t('shareCard.cardPreview')}
				className='flex items-center justify-center rounded-3xl lg:w-2/3 border bg-size-[32px_32px] p-5 mb-8 lg:mb-0 lg:mr-10'
			>
				<div className='relative w-full drop-shadow-[0_24px_30px_rgba(46,92,255,0.12)]'>
					<article
						ref={cardRef}
						className={cn(
							'relative isolate flex flex-col overflow-hidden p-6 md:p-8 lg:p-6 font-serif rounded-3xl text-left',
							THEMES[theme].card
						)}
					>
						<span
							aria-hidden='true'
							className='pointer-events-none absolute bottom-[-13cqw] right-[-1.5cqw] select-none text-[57cqw] font-normal leading-none opacity-[0.08]'
						>
							P
						</span>

						<div className='relative flex items-start justify-between gap-4'>
							<h3 className='text-base md:text-lg'>
								<span className='mr-1'>poly</span>
								<span className='font-semibold'>view</span>
							</h3>
							<p className='truncate text-xs'>{username}</p>
						</div>

						<h4 className='relative mt-2 w-3/5 leading-[1.1] xs:text-xl sm:text-3xl md:text-4xl'>
							{hasWinRate ? t('shareCard.headline', copy) : t('shareCard.headlineNoWinRate', copy)}
						</h4>

						<div className='justify-between flex relative mx-5 sm:mx-8 mt-10'>
							<div className='flex flex-col'>
								<span className='uppercase opacity-70 text-xs mb-1'>{t('shareCard.profitAndLoss')}</span>
								<span className='leading-none'>{formatAmount(realizedPnl)}</span>
							</div>

							<div className='flex flex-col'>
								<span className='uppercase opacity-70 text-xs mb-1'>
									{t('shareCard.globalRankByVolume')}
								</span>
								<span className='leading-none'>{formatAmount(rankVolume, false)}</span>
							</div>

							<div className='flex flex-col'>
								<span className='uppercase opacity-70 text-xs mb-1'>{t('shareCard.topSector')}</span>
								{isTopSectorLoading ? (
									<Skeleton className='h-4 w-16 rounded-md' />
								) : (
									<span className='leading-none capitalize'>
										{topSector ? t(`leaderboard.categories.${topSector}`) : '—'}
									</span>
								)}
							</div>
						</div>
					</article>
				</div>
			</section>

			<aside
				aria-label={t('shareCard.cardSettings')}
				className='flex flex-col items-center justify-between border p-6 md:p-8 lg:p-6 rounded-3xl lg:w-1/3'
			>
				<fieldset className='w-full'>
					<p className='text-field-placeholder'>{t('shareCard.selectTheme')}</p>
					<div className='mt-5 flex justify-between items-center'>
						{THEME_NAMES.map((name) => (
							<Button
								size='lg'
								key={name}
								aria-pressed={theme === name}
								onClick={() => setTheme(name)}
								className={cn('w-[30%]', THEMES[name].button)}
							>
								{t(`shareCard.themes.${name}`)}
							</Button>
						))}
					</div>
				</fieldset>

				<div className='mt-10 relative w-full'>
					<p className='text-field-placeholder'>{t('shareCard.exportCard')}</p>
					<div className='mt-5 flex lg:flex-col justify-center-safe items-center w-full'>
						<Button
							size='lg'
							variant='tertiary'
							onClick={() => void handleDownload()}
							isDisabled={isDownloading}
							className='disabled:cursor-wait disabled:opacity-60 mr-2 lg:mr-0 w-42 lg:mb-4'
						>
							<IconAction />
							{isDownloading ? t('shareCard.preparing') : t('shareCard.download')}
						</Button>

						<Button
							onClick={shareToX}
							size='lg'
							isDisabled={isDownloading}
							className='ml-2 lg:ml-0 px-5 w-42'
						>
							<IconX />
							{t('common.share')}
						</Button>
					</div>

					<p className={message ? 'mt-3 text-center text-sm ' : 'sr-only'}>{message}</p>
				</div>
			</aside>
		</div>
	);
};

const ShareCardSkeleton = () => (
	<div aria-busy='true' className='flex flex-col lg:flex-row lg:justify-between'>
		<div className='flex items-center justify-center rounded-3xl lg:w-2/3 border p-5 mb-8 lg:mb-0 lg:mr-10'>
			<Skeleton className='aspect-[1200/630] w-full rounded-3xl' />
		</div>

		<div className='flex flex-col justify-between border p-6 md:p-8 lg:p-6 rounded-3xl lg:w-1/3'>
			<div className='w-full'>
				<Skeleton className='h-5 w-28 rounded-lg' />
				<div className='mt-5 flex justify-between'>
					{Array.from({ length: 3 }, (_, index) => (
						<Skeleton key={index} className='h-10 w-[30%] rounded-[10px]' />
					))}
				</div>
			</div>

			<div className='mt-10 w-full'>
				<Skeleton className='h-5 w-28 rounded-lg' />
				<div className='mt-5 flex lg:flex-col justify-center items-center gap-4'>
					<Skeleton className='h-10 w-42 rounded-[10px]' />
					<Skeleton className='h-10 w-42 rounded-[10px]' />
				</div>
			</div>
		</div>
	</div>
);
