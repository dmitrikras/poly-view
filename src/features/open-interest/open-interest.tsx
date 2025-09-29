import { useState } from 'react';
import { Skeleton } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import {
	Area,
	AreaChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis
} from 'recharts';
import { useOpenInterest } from '@/features/open-interest/hooks/useOpenInterest';
import { formatAmount, formatCompactAmount } from '@/lib/utils/utils';
import { ChangeBadge } from '@/shared/chart/change-badge';
import { ChartTooltip } from '@/shared/chart/chart-tooltip';
import { RangeTabs } from '@/shared/chart/range-tabs';
import { AXIS_TICK, formatAxisDate, sliceByRange } from '@/shared/chart/chart-utils';
import type { ChartRangeKey } from '@/shared/chart/chart-utils';

const CHART_HEIGHT = 280;

export const OpenInterest = () => {
	const { t } = useTranslation();
	const [range, setRange] = useState<ChartRangeKey>('1y');
	const { openInterest, isOpenInterestLoading, isOpenInterestError } = useOpenInterest();

	if (isOpenInterestError) {
		return null;
	}

	const chartData = sliceByRange(openInterest?.history ?? [], range);

	return (
		<section
			aria-label={t('openInterest.title')}
			className='bg-surface mb-8 w-full rounded-4xl p-5 md:p-7'
		>
			<div className='mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-start'>
				<div className='flex flex-col gap-1 items-start'>
					<h4>{t('openInterest.title')}</h4>
					<p className='text-muted text-sm'>{t('openInterest.subtitle')}</p>

					{isOpenInterestLoading || !openInterest ? (
						<Skeleton className='mt-2 h-10 w-56 rounded-xl' />
					) : (
						<div className='mt-2 flex flex-wrap items-baseline gap-3'>
							<span className='font-serif text-2xl'>{formatAmount(openInterest.total)}</span>
							<ChangeBadge change={openInterest.change1d} />
						</div>
					)}
				</div>

				<RangeTabs range={range} onRangeChange={setRange} />
			</div>

			<figure style={{ height: CHART_HEIGHT }} aria-label={t('openInterest.chartLabel')}>
				{isOpenInterestLoading ? (
					<Skeleton className='h-full w-full rounded-2xl' />
				) : (
					<ResponsiveContainer width='100%' height='100%'>
						<AreaChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
							<defs>
								<linearGradient id='open-interest-fill' x1='0' y1='0' x2='0' y2='1'>
									<stop offset='0%' stopColor='var(--accent)' stopOpacity={0.25} />
									<stop offset='100%' stopColor='var(--accent)' stopOpacity={0} />
								</linearGradient>
							</defs>

							<CartesianGrid vertical={false} stroke='var(--border)' />

							<XAxis
								dataKey='timestamp'
								tickFormatter={formatAxisDate}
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

							<Tooltip
								content={ChartTooltip}
								cursor={{ stroke: 'var(--muted)', strokeDasharray: '4 4' }}
							/>

							<Area
								type='monotone'
								dataKey='value'
								stroke='var(--accent)'
								strokeWidth={2}
								fill='url(#open-interest-fill)'
								activeDot={{ r: 5, stroke: 'var(--surface)', strokeWidth: 2 }}
								isAnimationActive={false}
							/>
						</AreaChart>
					</ResponsiveContainer>
				)}
			</figure>

			{openInterest && (
				<ul
					aria-label={t('openInterest.byProduct')}
					className='mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3'
				>
					{openInterest.products.map(({ name, value }) => (
						<li key={name} className='bg-background flex flex-col gap-1 rounded-2xl px-4 py-3'>
							<span className='text-muted text-xs'>{name}</span>
							<span className='font-serif'>{formatAmount(value)}</span>
						</li>
					))}
				</ul>
			)}

			<p className='text-muted mt-4 text-xs'>{t('chart.source')}</p>
		</section>
	);
};
