import { useState } from 'react';
import { Button, Label, ListBox, Popover } from '@heroui/react';
import type { Selection } from 'react-aria-components';
import { useTranslation } from 'react-i18next';
import { LEADERBOARD_SORT_CATEGORY } from '@/lib/constants';
import { isOneOf } from '@/lib/utils/guards';
import type { LeaderboardSortCategoryType } from '@/types/types';

type LeaderboardCategoryType = {
	category: LeaderboardSortCategoryType;
	setCategory: (category: LeaderboardSortCategoryType) => void;
};

export const LeaderboardCategory = ({ category, setCategory }: LeaderboardCategoryType) => {
	const { t } = useTranslation();
	const [isOpen, setIsOpen] = useState(false);

	return (
		<Popover isOpen={isOpen} onOpenChange={setIsOpen}>
			<Button
				className='bg-surface hover:bg-surface-secondary h-11 w-full cursor-pointer justify-between rounded-full px-5 shadow-sm md:w-56'
				variant='secondary'
			>
				<span className='text-muted'>{t('leaderboard.category')}</span>
				<span className='capitalize'>{t(`leaderboard.categories.${category}`)}</span>
			</Button>
			<Popover.Content placement='bottom' className='min-w-50 p-1'>
				<ListBox
					aria-label={t('leaderboard.category')}
					selectedKeys={[category]}
					selectionMode='single'
					onSelectionChange={(keys: Selection) => {
						const [key] = keys === 'all' ? [] : [...keys];

						if (isOneOf(LEADERBOARD_SORT_CATEGORY, key)) {
							setCategory(key);
						}

						setIsOpen(false);
					}}
				>
					{LEADERBOARD_SORT_CATEGORY.map((category) => {
						return (
							<ListBox.Item
								key={category}
								id={category}
								className='cursor-pointer'
								textValue={t(`leaderboard.categories.${category}`)}
							>
								<Label className='capitalize cursor-pointer'>
									{t(`leaderboard.categories.${category}`)}
								</Label>
							</ListBox.Item>
						);
					})}
				</ListBox>
			</Popover.Content>
		</Popover>
	);
};
