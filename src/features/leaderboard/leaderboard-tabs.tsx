import { useTranslation } from 'react-i18next';
import { LEADERBOARD_SORT_PERIODS, LEADERBOARD_SORT_BOARDS } from '@/lib/constants';
import { PillTabs } from '@/shared/pill-tabs/pill-tabs';
import type { LeaderboardSortPeriodsType, LeaderboardSortBoardsType } from '@/types/types';

type LeaderboardTabs = {
	period: LeaderboardSortPeriodsType;
	setPeriod: (period: LeaderboardSortPeriodsType) => void;
	board: LeaderboardSortBoardsType;
	setBoard: (board: LeaderboardSortBoardsType) => void;
};

export const LeaderboardTabs = ({ period, setPeriod, board, setBoard }: LeaderboardTabs) => {
	const { t } = useTranslation();

	return (
		<div className='flex w-full flex-col gap-2 sm:flex-row'>
			<PillTabs
				className='w-full sm:flex-[3]'
				items={LEADERBOARD_SORT_PERIODS}
				selected={period}
				onChange={setPeriod}
				label={t('leaderboard.periodsLabel')}
				renderItem={(item) => t(`leaderboard.periods.${item}`)}
			/>

			<PillTabs
				className='w-full sm:flex-[2]'
				items={LEADERBOARD_SORT_BOARDS}
				selected={board}
				onChange={setBoard}
				label={t('leaderboard.boardsLabel')}
				renderItem={(item) => t(`leaderboard.boards.${item}`)}
			/>
		</div>
	);
};
