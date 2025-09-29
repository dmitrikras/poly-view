import { useEffect, useState } from 'react';
import { Skeleton } from '@heroui/react';
import { useMediaQuery } from '@siberiacancode/reactuse';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils/cn';
import { useGlobalContext } from '@/shared/hooks/useGlobalContext';

const TICKER_HEIGHT = 35;

const TICKER_SETTLE_MS = 1200;

const getTickerUrl = (theme: string) => {
	const params = new URLSearchParams({
		category: 'Breaking News',
		ref_code: import.meta.env.VITE_POLYMARKET_REF_CODE,
		theme,
		speed: '0.6',
		displayMode: 'classic',
		height: String(TICKER_HEIGHT)
	});

	return `https://ticker.polymarket.com/embed?${params}`;
};

const BreakingNewsTicker = () => {
	const { t } = useTranslation();
	const { theme } = useGlobalContext();
	const tickerTheme = theme === 'dark' ? 'dark' : 'light';
	const src = getTickerUrl(tickerTheme);

	const [frameLoadedSrc, setFrameLoadedSrc] = useState<string | null>(null);
	const [readySrc, setReadySrc] = useState<string | null>(null);
	const isLoaded = readySrc === src;

	useEffect(() => {
		if (frameLoadedSrc !== src) {
			return;
		}

		const timer = setTimeout(() => setReadySrc(src), TICKER_SETTLE_MS);

		return () => clearTimeout(timer);
	}, [frameLoadedSrc, src]);

	return (
		<div
			className='relative w-full overflow-hidden'
			style={{ height: TICKER_HEIGHT }}
			aria-busy={!isLoaded}
		>
			{!isLoaded && <Skeleton aria-hidden className='absolute inset-0 rounded-none' />}

			<iframe
				key={src}
				src={src}
				title={t('news.breakingNews')}
				sandbox='allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox'
				width='100%'
				height={TICKER_HEIGHT}
				onLoad={() => setFrameLoadedSrc(src)}
				className={cn(
					'block w-full border-0 bg-transparent transition-opacity duration-300',
					isLoaded ? 'opacity-100' : 'opacity-0'
				)}
			/>
		</div>
	);
};

export const PolyBreakingNews = () => {
	const isTabletUp = useMediaQuery('(min-width: 768px)');

	return isTabletUp ? <BreakingNewsTicker /> : null;
};
