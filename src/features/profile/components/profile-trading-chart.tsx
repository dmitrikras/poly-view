import { useState } from 'react';
import { Skeleton, Spinner } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import {
	Bar,
	BarChart,
	CartesianGrid,
	Legend,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis
} from 'recharts';
import type { TooltipContentProps } from 'recharts';
import {
	TRADES_LIMIT,
	TRADING_RANGES,
	useTradingActivity
} from '@/features/profile/hooks/useTradingActivity';
import type {
	TradingDay,
	TradingRange,
	TradingStats
} from '@/features/profile/hooks/useTradingActivity';
import {
	formatAmount,
	formatCompactAmount,
	formatDate,
	formatSignedAmount
} from '@/lib/utils/utils';
import { AXIS_TICK } from '@/shared/chart/chart-utils';
import { PillTabs } from '@/shared/pill-tabs/pill-tabs';
import i18n from '@/services/i18n/index';

const RANGE_KEYS = TRADING_RANGES.map(({ key }) => key);
const WIDEST_RANGE = TRADING_RANGES.at(-1)?.key ?? '3m';

const CHART_HEIGHT = 140;

const BUY_COLOR = 'var(--success)';
const SELL_COLOR = 'var(--danger)';

const STAT_TILES: Array<{ key: keyof TradingStats; format: (value: number) => string }> = [
	{ key: 'bought', format: (value) => formatAmount(value) },
	{ key: 'sold', format: (value) => formatAmount(value) },
	{ key: 'net', format: formatSignedAmount },
	{ key: 'trades', format: (value) => formatAmount(value, false) }
];

const formatTick = (timestamp: number) =>
	new Date(timestamp * 1000).toLocaleDateString(i18n.resolvedLanguage, {
		day: 'numeric',
		month: 'short'
	});

const isTradingDay = (value: unknown): value is TradingDay =>
	typeof value === 'object' && value !== null && 'timestamp' in value && 'buy' in value;

const TradingTooltip = ({ active, payload }: TooltipContentProps<number, string>) => {
	const { t } = useTranslation();
	const day: unknown = payload?.[0]?.payload;

	if (!active || !isTradingDay(day)) {
		return null;
	}

	return (
		<div className='bg-surface border-border rounded-xl border px-3 py-2 text-sm shadow-md'>
			<p className='text-muted text-xs'>{formatDate(day.timestamp)}</p>
			<p className='text-success font-mono font-semibold'>
				{t('profile.trading.buy')} {formatAmount(day.buy)}
			</p>
			<p className='text-danger font-mono font-semibold'>
				{t('profile.trading.sell')} {formatAmount(day.sell)}
			</p>
		</div>
	);
};

export const ProfileTradingChart = ({ proxyAddress }: { proxyAddress: string }) => {
	const { t } = useTranslation();
	const [range, setRange] = useState<TradingRange>('1m');
	const {
		tradingDays,
		tradingStats,
		isTruncated,
		isTradingLoading,
		isTradingFetching,
		isTradingError
	} = useTradingActivity(proxyAddress, range);
	const widestRange = useTradingActivity(proxyAddress, WIDEST_RANGE);

	if (widestRange.isTradingLoading || widestRange.isTradingError || !widestRange.hasEnoughActivity) {
		return null;
	}

	const isChartLoading = isTradingLoading || !proxyAddress;
	const hasData = !isTradingError && tradingStats.trades > 0;

	return (
		<section
			aria-label={t('profile.trading.title')}
			className='bg-surface w-full rounded-4xl p-5 text-left md:p-7'
		>
			<div className='mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-start'>
				<div className='flex flex-col items-start gap-1'>
					<h4>{t('profile.trading.title')}</h4>
					<p className='text-muted text-sm'>{t('profile.trading.subtitle')}</p>

					{isChartLoading ? (
						<Skeleton className='mt-2 h-10 w-56 rounded-xl' />
					) : (
						<div className='mt-2 flex flex-wrap items-baseline gap-3'>
							<span className='font-serif text-2xl'>
								{formatAmount(tradingStats.bought + tradingStats.sold)}
							</span>
							<span className='text-muted text-sm'>{t(`profile.trading.ranges.${range}`)}</span>
							{isTradingFetching && <Spinner size='sm' />}
						</div>
					)}
				</div>

				<PillTabs
					variant='compact'
					className='w-full md:w-auto'
					items={RANGE_KEYS}
					selected={range}
					onChange={setRange}
					label={t('chart.rangesLabel')}
					renderItem={(key) => t(`profile.trading.tabs.${key}`)}
				/>
			</div>

			<figure style={{ height: CHART_HEIGHT }} aria-label={t('profile.trading.chartLabel')}>
				{isChartLoading ? (
					<Skeleton className='h-full w-full rounded-2xl' />
				) : !hasData ? (
					<div className='text-muted flex h-full items-center justify-center text-sm'>
						{t('common.emptyData')}
					</div>
				) : (
					<ResponsiveContainer width='100%' height='100%'>
						<BarChart data={tradingDays} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
							<CartesianGrid vertical={false} stroke='var(--border)' />

							<XAxis
								dataKey='timestamp'
								tickFormatter={formatTick}
								tickLine={false}
								axisLine={false}
								minTickGap={40}
								tick={AXIS_TICK}
							/>

							<YAxis
								tickFormatter={formatCompactAmount}
								tickLine={false}
								axisLine={false}
								width={56}
								tick={AXIS_TICK}
							/>

							<Tooltip content={TradingTooltip} cursor={{ fill: 'var(--surface-secondary)' }} />

							<Legend
								verticalAlign='top'
								align='right'
								iconType='circle'
								iconSize={8}
								height={28}
								formatter={(value: string) => (
									<span className='text-muted text-xs'>{t(`profile.trading.${value}`)}</span>
								)}
							/>

							<Bar dataKey='buy' stackId='volume' fill={BUY_COLOR} isAnimationActive={false} />
							<Bar
								dataKey='sell'
								stackId='volume'
								fill={SELL_COLOR}
								radius={[2, 2, 0, 0]}
								isAnimationActive={false}
							/>
						</BarChart>
					</ResponsiveContainer>
				)}
			</figure>

			{isChartLoading ? (
				<div className='mt-5 grid grid-cols-2 gap-3 md:grid-cols-4'>
					{STAT_TILES.map(({ key }) => (
						<Skeleton key={key} className='h-16 rounded-2xl' />
					))}
				</div>
			) : (
				hasData && (
					<ul
						aria-label={t('profile.trading.stats.label')}
						className='mt-5 grid grid-cols-2 gap-3 md:grid-cols-4'
					>
						{STAT_TILES.map(({ key, format }) => (
							<li key={key} className='bg-background flex flex-col gap-1 rounded-2xl px-4 py-3'>
								<span className='text-muted text-xs'>{t(`profile.trading.stats.${key}`)}</span>
								<span className='font-serif'>{format(tradingStats[key])}</span>
							</li>
						))}
					</ul>
				)
			)}

			{isTruncated && (
				<p className='text-muted mt-4 text-xs'>
					{t('profile.trading.truncated', { count: TRADES_LIMIT })}
				</p>
			)}
		</section>
	);
};
