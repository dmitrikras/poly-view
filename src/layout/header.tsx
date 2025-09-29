import { useLayoutEffect } from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@heroui/react';
import { usePreferredColorScheme } from '@siberiacancode/reactuse';
import { useTranslation } from 'react-i18next';
import { IconTheme } from '@/shared/icons/index';
import { LanguageDropdown } from '@/shared/language-dropdown/language-dropdown';
import { NAV_LINKS } from '@/lib/constants';
import { track } from '@/lib/utils/analytics';
import { useGlobalContext } from '@/shared/hooks/index';

export const Header = () => {
	const { t } = useTranslation();
	const { theme, setTheme } = useGlobalContext();
	const preferredColor = usePreferredColorScheme();

	const onThemeHandler = () => setTheme(theme === 'dark' ? 'light' : 'dark');

	useLayoutEffect(() => {
		const root = document.documentElement;

		if (theme) {
			root.classList.toggle('dark', theme === 'dark');
			root.classList.toggle('light', theme !== 'dark');
		} else {
			setTheme(preferredColor);
			root.classList.toggle(preferredColor);
		}
	}, [theme, preferredColor, setTheme]);

	return (
		<header className='z-50 border-b-separator bg-surface sticky top-0 left-0 grid grid-cols-[1fr_auto_1fr] items-center border-b px-4 sm:px-2 py-4 md:p-4 lg:px-6'>
			<Link to='/' className='flex items-center gap-2 justify-self-start'>
				<h3 className='text-2xl sm:text-xl lg:text-3xl'>
					<span className='mr-1'>poly</span>
					<span className='font-semibold text-accent'>view</span>
				</h3>
			</Link>

			<nav className='bg-separator hidden h-11 items-center justify-center rounded-xl sm:flex mx-2'>
				{NAV_LINKS.map(({ name, to }) => (
					<Link
						key={name}
						to={to}
						preload='intent'
						onClick={() =>
							track('nav_page_clicked', {
								page: name,
								to,
								location: 'header',
								from_path: window.location.pathname
							})
						}
						activeProps={{ className: 'rounded-xl bg-surface' }}
						className='cursor-pointer text-field-placeholder mx-1 my-auto px-1 py-1.5 md:px-1.25 lg:px-2.5'
					>
						{t(`nav.${name.toLowerCase()}`)}
					</Link>
				))}
			</nav>

			<div className='col-start-3 flex items-center justify-self-end gap-1'>
				<LanguageDropdown />

				<Button
					isIconOnly
					variant='ghost'
					onClick={onThemeHandler}
					aria-label={t('common.toggleTheme')}
					className='btn-theme mr-2'
				>
					<IconTheme />
				</Button>
			</div>
		</header>
	);
};
