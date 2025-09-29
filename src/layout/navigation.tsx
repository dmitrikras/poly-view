import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import {
	IconHome,
	IconCompare,
	IconMarkets,
	IconLeaderboardNavigation as IconLeaderboard,
	IconProfile,
	IconAirdrop
} from '@/shared/icons';
import { NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils/cn';
import { track } from '@/lib/utils/analytics';

const links = {
	Home: IconHome,
	Leaderboard: IconLeaderboard,
	Markets: IconMarkets,
	Compare: IconCompare,
	Airdrop: IconAirdrop,
	Profile: IconProfile
};

export const Navigation = () => {
	const { t } = useTranslation();

	return (
		<div className='z-50 fixed bottom-0 left-0 flex h-16 w-full justify-center bg-surface backdrop-blur-[28px] backdrop-saturate-1 md:hidden border-t px-2'>
			<div className='relative flex w-full items-center justify-between'>
				{NAV_LINKS.map(({ name, to }) => {
					const Icon = links[name];

					return (
						<Link
							key={name}
							to={to}
							onClick={() =>
								track('nav_page_clicked', {
									page: name,
									to,
									location: 'mobile_nav',
									from_path: window.location.pathname
								})
							}
							activeOptions={{
								exact: to === '/',
								includeSearch: false
							}}
							className='mx-auto flex flex-col items-center transition-transform duration-300 ease-[cubic-bezier(0.9,1.56,0.64,1)]'
							activeProps={{
								className: '-translate-y-0.5'
							}}
						>
							{({ isActive }) => (
								<>
									<span
										className={cn('text-xs', {
											'text-field-placeholder': !isActive
										})}
									>
										{t(`nav.${name.toLowerCase()}`)}
									</span>

									<Icon
										className='mb-0.5'
										strokeWidth={isActive ? 1.25 : 0.75}
										stroke={isActive ? 'var(--foreground)' : 'var(--field-placeholder)'}
									/>
								</>
							)}
						</Link>
					);
				})}
			</div>
		</div>
	);
};
