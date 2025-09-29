import { useState } from 'react';
import { Tabs } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import { isOneOf } from '@/lib/utils/guards';
import { useOpenPositions } from '@/features/profile/hooks/useOpenPositions';
import { ProfileActivity } from './profile-activity';
import { ProfilePositions } from './profile-positions';

const PROFILE_TABS = ['positions', 'activity'] as const;

type ProfileTab = (typeof PROFILE_TABS)[number];

export const ProfileTabs = ({ proxyAddress }: { proxyAddress: string }) => {
	const { t } = useTranslation();
	const [chosenTab, setChosenTab] = useState<ProfileTab | null>(null);
	const { positions, isPositionsLoading } = useOpenPositions(proxyAddress);

	const hasNoPositions = !isPositionsLoading && !positions.length;
	const selectedTab = chosenTab ?? (hasNoPositions ? 'activity' : 'positions');

	return (
		<section className='bg-surface w-full rounded-4xl p-5 text-left md:p-7'>
			<Tabs
				className='pill-tabs pill-tabs--inset'
				selectedKey={selectedTab}
				onSelectionChange={(key) => isOneOf(PROFILE_TABS, key) && setChosenTab(key)}
			>
				<Tabs.ListWrapper className='mb-4 max-w-md'>
					<Tabs.List aria-label={t('profile.tabsLabel')}>
						<Tabs.Tab id='positions'>{t('profile.openPositions')}</Tabs.Tab>
						<Tabs.Tab id='activity'>{t('profile.recentActivity')}</Tabs.Tab>
					</Tabs.List>
					<Tabs.Indicator />
				</Tabs.ListWrapper>

				<Tabs.Panel id='positions'>
					<ProfilePositions proxyAddress={proxyAddress} />
				</Tabs.Panel>

				<Tabs.Panel id='activity'>
					<ProfileActivity proxyAddress={proxyAddress} />
				</Tabs.Panel>
			</Tabs>
		</section>
	);
};
