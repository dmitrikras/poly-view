import { useNavigate } from '@tanstack/react-router';
import { Skeleton, buttonVariants } from '@heroui/react';
import { Cell, Column, Row, Table, TableBody, TableHeader } from 'react-aria-components';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils/cn';

import {
	formatAmount,
	formatCompactAmount,
	shortenAddress,
	shortenAddressLike
} from '@/lib/utils/utils';
import { Avatar } from '@/shared/avatar/avatar';
import { IconX } from '@/shared/icons/icon-x';
import type { LeaderboardSortBoardsType } from '@/types/types';

type UserLeaderboardStats = {
	pnl: number;
	profileImage: string;
	rank: number;
	userId: string;
	userName: string;
	verified: boolean;
	volume: number;
	xUsername: string;
};

const Amount = ({ value, signed = false }: { value: number; signed?: boolean }) => {
	const sign = signed && value > 0 ? '+' : '';

	return (
		<>
			<span className='sm:hidden'>{`${sign}${formatCompactAmount(value)}`}</span>
			<span className='hidden sm:inline text-sm'>{`${sign}${formatAmount(value)}`}</span>
		</>
	);
};

const COLUMN_CLASS_NAME = 'px-4 py-3 text-left text-sm font-normal outline-none';
const CELL_CLASS_NAME = 'px-4 py-3 outline-none';
const headerClass = cn(COLUMN_CLASS_NAME, 'text-muted text-right capitalize');

export const LeaderboardTable = ({
	usersLeaderboard,
	board = 'pnl'
}: {
	usersLeaderboard: Array<UserLeaderboardStats>;
	board?: LeaderboardSortBoardsType;
}) => {
	const navigate = useNavigate();
	const { t } = useTranslation();

	const onRowClickHandler = (address: string) =>
		void navigate({
			to: '/profile',
			search: { address }
		});

	return (
		<div className='w-full overflow-x-auto'>
			<Table
				className='w-full border-separate border-spacing-0'
				aria-label={t('nav.leaderboard')}
				onRowAction={(id) => onRowClickHandler(String(id))}
			>
				<TableHeader className='text-sm'>
					<Column className={cn(COLUMN_CLASS_NAME, 'text-muted w-14 capitalize sm:w-20')} isRowHeader>
						{t('leaderboard.columns.rank')}
					</Column>
					<Column className={cn(COLUMN_CLASS_NAME, 'text-muted capitalize')}>
						{t('leaderboard.columns.username')}
					</Column>
					<Column className={headerClass}>{t('leaderboard.columns.pnl')}</Column>
					<Column className={headerClass}>{t('leaderboard.columns.volume')}</Column>
				</TableHeader>
				<TableBody>
					{usersLeaderboard.map(({ rank, userName, pnl, volume, userId, profileImage, xUsername }) => {
						const name = shortenAddressLike(userName || '') || shortenAddress(userId);

						return (
							<Row
								id={userId}
								key={userId}
								className='hover:bg-default data-[focus-visible]:bg-default cursor-pointer transition-colors outline-none [&>td:first-child]:rounded-l-2xl [&>td:last-child]:rounded-r-2xl'
							>
								<Cell className={CELL_CLASS_NAME}>
									<span className='inline-flex size-8 items-center justify-center rounded-full text-sm tabular-nums'>
										{rank}
									</span>
								</Cell>

								<Cell className={CELL_CLASS_NAME}>
									<div className='flex min-w-0 items-center justify-start gap-3 text-left'>
										<Avatar imgUrl={profileImage} size='sm' className='mr-0 shrink-0' />

										<div className='flex min-w-0 flex-col items-start justify-start text-left'>
											<span className='block w-full max-w-28 truncate text-left font-serif text-sm font-medium sm:max-w-60 sm:text-base'>
												{name}
											</span>
											{name !== shortenAddress(userId) && (
												<span className='text-muted hidden w-full text-left text-xs tabular-nums sm:block'>
													{shortenAddress(userId)}
												</span>
											)}
										</div>

										{!!xUsername && (
											<a
												href={`https://x.com/${xUsername}`}
												target='_blank'
												rel='noopener noreferrer'
												aria-label={t('common.openXProfile')}
												onClick={(event) => event.stopPropagation()}
												className={buttonVariants({
													variant: 'ghost',
													size: 'sm',
													isIconOnly: true,
													className: 'shrink-0'
												})}
											>
												<IconX />
											</a>
										)}
									</div>
								</Cell>

								<Cell
									className={cn(
										CELL_CLASS_NAME,
										'text-right tabular-nums',
										pnl < 0 && 'text-danger',
										board === 'pnl'
									)}
								>
									<Amount value={pnl} signed />
								</Cell>

								<Cell
									className={cn(
										CELL_CLASS_NAME,
										'text-right tabular-nums',
										board === 'volume' && 'text-muted'
									)}
								>
									<Amount value={volume} />
								</Cell>
							</Row>
						);
					})}
				</TableBody>
			</Table>
		</div>
	);
};

export const LeaderboardTableSkeleton = ({ rows = 10 }: { rows?: number }) => (
	<div aria-busy='true' className='flex flex-col'>
		<div className='flex items-center gap-4 px-4 py-3'>
			<Skeleton className='h-4 w-10 rounded-md sm:w-14' />
			<Skeleton className='h-4 w-24 flex-1 rounded-md sm:max-w-32' />
			<Skeleton className='ml-auto h-4 w-14 rounded-md' />
			<Skeleton className='h-4 w-14 rounded-md' />
		</div>

		{Array.from({ length: rows }, (_, index) => (
			<div key={index} className='flex items-center gap-4 px-4 py-3'>
				<Skeleton className='size-8 shrink-0 rounded-full' />
				<div className='flex min-w-0 flex-1 items-center gap-3 sm:ml-8'>
					<Skeleton className='size-8 shrink-0 rounded-full' />
					<div className='flex flex-col gap-1.5'>
						<Skeleton className='h-4 w-24 rounded-md sm:w-40' />
						<Skeleton className='hidden h-3 w-20 rounded-md sm:block' />
					</div>
				</div>
				<Skeleton className='h-4 w-16 rounded-md sm:w-24' />
				<Skeleton className='h-4 w-16 rounded-md sm:w-24' />
			</div>
		))}
	</div>
);
