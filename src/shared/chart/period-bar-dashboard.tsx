import { useState } from 'react';
import { Skeleton } from '@heroui/react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTranslation } from 'react-i18next';
import { formatAmount, formatCompactAmount } from '@/lib/utils/utils';
import type { PeriodSummary } from '@/services/api/defillama.types';
import { ChangeBadge } from '@/shared/chart/change-badge';
import { ChartTooltip } from '@/shared/chart/chart-tooltip';
import { RangeTabs } from '@/shared/chart/range-tabs';
import { AXIS_TICK, formatAxisDate, sliceByRange } from '@/shared/chart/chart-utils';
import type { ChartRangeKey } from '@/shared/chart/chart-utils';

const CHART_HEIGHT = 280;

type PeriodBarDashboardProps = {
	namespace: 'revenue' | 'volume';
	summary: PeriodSummary | undefined;
	isLoading: boolean;
	defaultRange?: ChartRangeKey;
};

export const PeriodBarDashboard = ({
	namespace,
	summary,
	isLoading,
	defaultRange = '90d'
}: PeriodBarDashboardProps) => {
	const { t } = useTranslation();
	const [range, setRange] = useState<ChartRangeKey>(defaultRange);

	const chartData = sliceByRange(summary?.history ?? [], range);

	return (
		<section
			aria-label={t(`${namespace}.title`)}
			className='bg-surface mb-8 w-full rounded-4xl p-5 md:p-7'
		>
			<div className='mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-start'>
				<div className='flex flex-col items-start gap-1'>
					<h4>{t(`${namespace}.title`)}</h4>
					<p className='text-muted text-sm'>{t(`${namespace}.subtitle`)}</p>

					{isLoading || !summary ? (
						<Skeleton className='mt-2 h-10 w-56 rounded-xl' />
					) : (
						<div className='mt-2 flex flex-wrap items-baseline gap-3'>
							<span className='font-serif text-2xl'>{formatAmount(summary.total24h)}</span>
							<ChangeBadge change={summary.change1d} />
						</div>
					)}
				</div>

				<RangeTabs range={range} onRangeChange={setRange} />
			</div>

			<figure style={{ height: CHART_HEIGHT }} aria-label={t(`${namespace}.chartLabel`)}>
				{isLoading ? (
					<Skeleton className='h-full w-full rounded-2xl' />
				) : (
					<ResponsiveContainer width='100%' height='100%'>
						<BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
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

							<Tooltip content={ChartTooltip} cursor={{ fill: 'var(--surface-secondary)' }} />

							<Bar
								dataKey='value'
								fill='var(--accent)'
								radius={[2, 2, 0, 0]}
								activeBar={{ fillOpacity: 0.8 }}
								isAnimationActive={false}
							/>
						</BarChart>
					</ResponsiveContainer>
				)}
			</figure>

			{summary && (
				<ul
					aria-label={t(`${namespace}.periodsLabel`)}
					className='mt-5 grid grid-cols-2 gap-3 md:grid-cols-4'
				>
					{summary.periods.map(({ key, value }) => (
						<li key={key} className='bg-background flex flex-col gap-1 rounded-2xl px-4 py-3'>
							<span className='text-muted text-xs'>{t(`chart.periods.${key}`)}</span>
							<span className='font-serif'>{formatAmount(value)}</span>
						</li>
					))}
				</ul>
			)}

			<p className='text-muted mt-4 text-xs'>{t('chart.source')}</p>
		</section>
	);
};
