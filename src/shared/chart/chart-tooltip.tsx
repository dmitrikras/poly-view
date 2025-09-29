import type { TooltipContentProps } from 'recharts';
import { formatAmount, formatDate } from '@/lib/utils/utils';
import type { ChartPoint } from '@/shared/chart/chart-utils';

const isChartPoint = (value: unknown): value is ChartPoint =>
	typeof value === 'object' && value !== null && 'timestamp' in value && 'value' in value;

export const ChartTooltip = ({ active, payload }: TooltipContentProps<number, string>) => {
	const point: unknown = payload?.[0]?.payload;

	if (!active || !isChartPoint(point)) {
		return null;
	}

	return (
		<div className='bg-surface border-border rounded-xl border px-3 py-2 text-sm shadow-md'>
			<p className='text-muted text-xs'>{formatDate(point.timestamp)}</p>
			<p className='font-mono font-semibold'>{formatAmount(point.value)}</p>
		</div>
	);
};
