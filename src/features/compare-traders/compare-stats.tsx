import { Skeleton } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils/cn';
import { formatAmount, formatCompactAmount, getWinnerIndex } from '@/lib/utils/utils';
import type { ComparingRow } from '@/lib/utils/utils';
import {
	getTraderName,
	TRADER_SIDE_BG,
	TRADER_SIDE_LEAD
} from '@/features/compare-traders/trader-name';
import type { Trader } from '@/features/compare-traders/trader-name';
import { IconArrowUpRight } from '@/shared/icons/index';

type CompareStatsProps = {
	traders: [Trader, Trader];
	rows: Array<ComparingRow>;
	isLoading: boolean;
};

const GRID_CLASS_NAME = 'grid w-full grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3';
const TILE_CLASS_NAME = 'bg-surface flex min-h-52 flex-col rounded-4xl p-5 shadow-xs md:p-6';

const MONEY_ROW_KEYS = new Set(['realizedPnl', 'volume', 'biggestWin']);

const formatValue = (row: ComparingRow, value: number | null | undefined) => {
	if (value === null || value === undefined) return '—';

	return MONEY_ROW_KEYS.has(row.key) ? formatCompactAmount(value) : row.format(value);
};

const formatExactValue = (row: ComparingRow, value: number | null | undefined) =>
	value === null || value === undefined ? undefined : row.format(value);

const formatGap = (row: ComparingRow) => {
	const [first, second] = row.values;
	const gap = Math.abs((first ?? 0) - (second ?? 0));

	return row.winsWhen === 'lower' ? formatAmount(gap, false) : formatValue(row, gap);
};

const TraderTag = ({ name, side }: { name: string; side: 0 | 1 }) => (
	<span className='flex min-w-0 items-center gap-2 text-sm'>
		<span className={cn('size-2 shrink-0 rounded-full', TRADER_SIDE_BG[side])} />
		<span className='truncate'>{name}</span>
	</span>
);

export const CompareStats = ({ traders, rows, isLoading }: CompareStatsProps) => {
	const { t } = useTranslation();

	if (isLoading) {
		return (
			<ul className={GRID_CLASS_NAME}>
				{rows.map((row) => (
					<li key={row.key} className={TILE_CLASS_NAME}>
						<Skeleton className='h-4 w-24 rounded-full' />
						<Skeleton className='mt-5 h-10 w-40 rounded-xl' />
						<Skeleton className='mt-3 h-6 w-20 rounded-full' />
						<Skeleton className='mt-auto h-5 w-full rounded-full' />
					</li>
				))}
			</ul>
		);
	}

	const names: [string, string] = [getTraderName(traders[0]), getTraderName(traders[1])];

	return (
		<ul aria-label={t('compare.headToHead')} className={GRID_CLASS_NAME}>
			{rows.map((row) => {
				const winner = getWinnerIndex(row);
				const label = t(`compare.rows.${row.key}`);

				if (winner === null) {
					return (
						<li key={row.key} className={TILE_CLASS_NAME}>
							<h4 className='text-muted font-sans text-sm font-medium tracking-normal'>{label}</h4>
							<dl className='mt-auto flex flex-col gap-3 pt-6'>
								{([0, 1] as const).map((side) => (
									<div key={side} className='flex items-baseline justify-between gap-3'>
										<dt className='text-muted min-w-0'>
											<TraderTag name={names[side]} side={side} />
										</dt>
										<dd
											title={formatExactValue(row, row.values[side])}
											className='shrink-0 font-serif text-2xl tabular-nums'
										>
											{formatValue(row, row.values[side])}
										</dd>
									</div>
								))}
							</dl>
						</li>
					);
				}

				const other = winner === 0 ? 1 : 0;

				return (
					<li key={row.key} className={TILE_CLASS_NAME}>
						<div className='flex items-center justify-between gap-3'>
							<h4 className='text-muted shrink-0 font-sans text-sm font-medium tracking-normal'>
								{label}
							</h4>
							<TraderTag name={names[winner]} side={winner} />
						</div>

						<p
							title={formatExactValue(row, row.values[winner])}
							className='mt-5 truncate font-serif text-2xl leading-none tabular-nums md:text-[1.5rem]'
						>
							<span className='sr-only'>
								{names[winner]} ({t('compare.leads')}):{' '}
							</span>
							{formatValue(row, row.values[winner])}
						</p>

						<p className='mt-3'>
							<span
								className={cn(
									'inline-flex h-7 items-center gap-1 rounded-full pr-3 pl-2 text-sm font-semibold tabular-nums',
									TRADER_SIDE_LEAD[winner]
								)}
							>
								<IconArrowUpRight className='size-3.5 text-current' />
								{formatGap(row)}
							</span>
						</p>

						<div className='border-separator text-muted mt-auto flex items-baseline justify-between gap-3 border-t pt-3'>
							<TraderTag name={names[other]} side={other} />
							<span
								title={formatExactValue(row, row.values[other])}
								className='shrink-0 font-serif text-lg tabular-nums'
							>
								<span className='sr-only'>{names[other]}: </span>
								{formatValue(row, row.values[other])}
							</span>
						</div>
					</li>
				);
			})}
		</ul>
	);
};
