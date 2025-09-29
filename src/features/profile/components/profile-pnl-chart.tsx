import { useId, useState } from 'react';
import { Skeleton, Spinner } from '@heroui/react';
import { cn } from '@/lib/utils/cn';
import { useTranslation } from 'react-i18next';
import {
	Line,
	LineChart,
	ReferenceLine,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis
} from 'recharts';
import type { MouseHandlerDataParam } from 'recharts';
import { getPnlStats, PNL_RANGES, useUserPnl } from '@/features/profile/hooks/useUserPnl';
import type { PnlStats } from '@/features/profile/hooks/useUserPnl';
import { formatAmount, formatCompactAmount, formatSignedAmount } from '@/lib/utils/utils';
import type { PnlInterval } from '@/services/api/profile.types';
import type { ChartPoint } from '@/shared/chart/chart-utils';
import { PillTabs } from '@/shared/pill-tabs/pill-tabs';
import { AXIS_TICK } from '@/shared/chart/chart-utils';
import i18n from '@/services/i18n/index';

const PNL_INTERVALS = PNL_RANGES.map(({ key }) => key);

const CHART_HEIGHT = 120;

const PROFIT_COLOR = 'var(--success)';
const LOSS_COLOR = 'var(--danger)';

const STATS: Array<{ key: keyof PnlStats; format: (value: number) => string }> = [
	{ key: 'peak', format: formatSignedAmount },
	{ key: 'low', format: formatSignedAmount },
	{
		key: 'maxDrawdown',
		format: (value) => (Math.trunc(value) > 0 ? `−${formatAmount(value)}` : formatAmount(0))
	}
];

const formatTick = (interval: PnlInterval) => (timestamp: number) =>
	new Date(timestamp * 1000).toLocaleString(
		i18n.resolvedLanguage,
		interval === '1d' ? { hour: '2-digit', minute: '2-digit' } : { day: 'numeric', month: 'short' }
	);

const formatPointDate = (interval: PnlInterval, timestamp: number) =>
	new Date(timestamp * 1000).toLocaleString(i18n.resolvedLanguage, {
		day: 'numeric',
		month: 'short',
		...(interval === 'all' ? { year: 'numeric' } : { hour: '2-digit', minute: '2-digit' })
	});

type PnlShape = {
	crossesZero: boolean;
	isAllLoss: boolean;
	zeroOffset: number;
};

const getPnlShape = (history: Array<ChartPoint>): PnlShape => {
	const values = history.map(({ value }) => value);
	const max = Math.max(...values);
	const min = Math.min(...values);
	const crossesZero = min < 0 && max > 0;

	return {
		crossesZero,
		isAllLoss: max <= 0 && min < 0,
		zeroOffset: crossesZero ? max / (max - min) : 0
	};
};

const getEdgeTicks = (history: Array<ChartPoint>): Array<number> => {
	const middle = history[Math.floor((history.length - 1) / 2)];
	const ticks = [history.at(0), middle, history.at(-1)].map((point) => point?.timestamp);

	return [...new Set(ticks.filter((tick) => tick !== undefined))];
};

const toActiveIndex = ({ activeTooltipIndex }: MouseHandlerDataParam): number | null => {
	const index = Number(activeTooltipIndex);

	return Number.isInteger(index) && index >= 0 ? index : null;
};

export const ProfilePnlChart = ({ proxyAddress }: { proxyAddress: string }) => {
	const { t } = useTranslation();
	const [interval, setPnlInterval] = useState<PnlInterval>('1m');
	const [activeIndex, setActiveIndex] = useState<number | null>(null);
	const { pnlHistory, isPnlLoading, isPnlFetching, isPnlError } = useUserPnl(proxyAddress, interval);
	const isChartLoading = isPnlLoading || !proxyAddress;
	const isAllZero = pnlHistory.every(({ value }) => Math.trunc(value) === 0);
	const hasData = !isPnlError && pnlHistory.length > 0 && !isAllZero;

	const gradientId = useId();
	const strokeId = `${gradientId}-stroke`;

	const pnlStats = getPnlStats(pnlHistory);
	const { crossesZero, isAllLoss, zeroOffset } = getPnlShape(pnlHistory);

	const activePoint = activeIndex === null ? undefined : pnlHistory[activeIndex];
	const shownValue = activePoint?.value ?? pnlStats.end;
	const change = shownValue - pnlStats.start;
	const isUp = Math.trunc(change) >= 0;

	const lineColor = isAllLoss ? LOSS_COLOR : PROFIT_COLOR;

	const changeIntervalTab = (next: PnlInterval) => {
		setActiveIndex(null);
		setPnlInterval(next);
	};

	return (
		<section
			aria-label={t('profile.pnl.title')}
			className='bg-surface w-full rounded-4xl p-5 text-left md:p-7'
		>
			<div className='mb-4 flex flex-col justify-between gap-4 md:flex-row md:items-start'>
				<div className='flex flex-col items-start'>
					<h4>{t('profile.pnl.title')}</h4>
					<p className='text-muted mt-1 text-sm'>{t('profile.pnl.subtitle')}</p>

					{isChartLoading ? (
						<Skeleton className='mt-3 h-14 w-64 rounded-xl' />
					) : (
						<div className='mt-3 flex flex-col'>
							<span
								className={cn(
									'font-serif text-xl leading-none tabular-nums transition-colors md:text-2xl',
									{ 'text-danger': Math.trunc(shownValue) < 0 }
								)}
							>
								{formatSignedAmount(shownValue)}
							</span>

							<span className='mt-2 flex flex-wrap items-center gap-x-2 text-sm'>
								<span className={cn('font-medium tabular-nums', isUp ? 'text-success' : 'text-danger')}>
									{formatSignedAmount(change)}
								</span>
								<span className='text-muted'>
									{activePoint
										? formatPointDate(interval, activePoint.timestamp)
										: t(`profile.pnl.ranges.${interval}`)}
								</span>
								{isPnlFetching && <Spinner size='sm' />}
							</span>
						</div>
					)}
				</div>

				<PillTabs
					variant='compact'
					className='w-full md:w-auto'
					items={PNL_INTERVALS}
					selected={interval}
					onChange={changeIntervalTab}
					label={t('chart.rangesLabel')}
					renderItem={(key) => t(`profile.pnl.tabs.${key}`)}
				/>
			</div>

			<figure style={{ height: CHART_HEIGHT }} aria-label={t('profile.pnl.chartLabel')}>
				{isChartLoading ? (
					<Skeleton className='h-full w-full rounded-2xl' />
				) : !hasData ? (
					<div className='text-muted flex h-full items-center justify-center text-sm'>
						{t('common.emptyData')}
					</div>
				) : (
					<ResponsiveContainer width='100%' height='100%'>
						<LineChart
							data={pnlHistory}
							margin={{ top: 12, right: 0, bottom: 0, left: 24 }}
							onMouseMove={(state) => setActiveIndex(toActiveIndex(state))}
							onMouseLeave={() => setActiveIndex(null)}
						>
							{crossesZero && (
								<defs>
									<linearGradient id={strokeId} x1='0' y1='0' x2='0' y2='1'>
										<stop offset={zeroOffset} stopColor={PROFIT_COLOR} />
										<stop offset={zeroOffset} stopColor={LOSS_COLOR} />
									</linearGradient>
								</defs>
							)}

							<XAxis
								dataKey='timestamp'
								ticks={getEdgeTicks(pnlHistory)}
								interval={0}
								tickFormatter={formatTick(interval)}
								tickLine={false}
								axisLine={false}
								tick={AXIS_TICK}
							/>

							<YAxis
								orientation='right'
								tickCount={3}
								tickFormatter={formatCompactAmount}
								tickLine={false}
								axisLine={false}
								width={52}
								tick={AXIS_TICK}
								domain={['auto', 'auto']}
							/>

							{crossesZero && (
								<ReferenceLine y={0} stroke='var(--muted)' strokeOpacity={0.5} strokeDasharray='2 4' />
							)}

							<Tooltip content={() => null} cursor={{ stroke: 'var(--muted)', strokeOpacity: 0.5 }} />

							<Line
								type='monotone'
								dataKey='value'
								stroke={crossesZero ? `url(#${strokeId})` : lineColor}
								strokeWidth={1.5}
								dot={false}
								activeDot={{
									r: 4,
									fill: Math.trunc(shownValue) < 0 ? LOSS_COLOR : PROFIT_COLOR,
									stroke: 'var(--surface)',
									strokeWidth: 2
								}}
								isAnimationActive={false}
							/>
						</LineChart>
					</ResponsiveContainer>
				)}
			</figure>

			{isChartLoading ? (
				<Skeleton className='mt-5 h-12 w-full rounded-xl' />
			) : (
				hasData && (
					<dl
						aria-label={t('profile.pnl.stats.label')}
						className='border-separator mt-5 grid grid-cols-3 border-t pt-4'
					>
						{STATS.map(({ key, format }) => (
							<div key={key} className='flex flex-col gap-1'>
								<dt className='text-muted text-xs'>{t(`profile.pnl.stats.${key}`)}</dt>
								<dd
									className={cn('font-serif tabular-nums', {
										'text-danger': key === 'low' && Math.trunc(pnlStats.low) < 0
									})}
								>
									{format(pnlStats[key])}
								</dd>
							</div>
						))}
					</dl>
				)
			)}
		</section>
	);
};
