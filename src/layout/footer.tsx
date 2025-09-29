import { Link } from '@tanstack/react-router';
import { Button } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import { POLYMARKET_DATA_V2_API_URL, DEVELOPER_X_URL, POLYMARKET_REF_URL } from '@/lib/constants';
import { IconX, IconPolymarket } from '@/shared/icons';
import { LanguageDropdown } from '@/shared/language-dropdown/language-dropdown';

export const Footer = () => {
	const { t } = useTranslation();

	return (
		<footer className='mx-auto mb-16 flex w-full max-w-245 flex-col items-center gap-4 px-4 pt-8 pb-6 text-center text-xs text-gray-400 sm:px-6 md:mb-5 md:max-w-none md:flex-row md:items-center md:justify-between md:gap-6 md:p-5 md:text-left'>
			<p className='leading-relaxed'>
				{t('footer.copyright', { year: 2025 })}
				<br />
				{t('footer.notAffiliated')}
				<br />
				<Link to='/terms' className='hover:text-foreground underline underline-offset-2'>
					{t('footer.terms')}
				</Link>
			</p>

			<p className='max-w-full [overflow-wrap:anywhere] md:max-w-xs md:text-center'>
				{t('footer.liveData', { source: POLYMARKET_DATA_V2_API_URL })}
			</p>

			<div className='flex flex-col items-center gap-2 md:gap-0'>
				<p>{t('footer.networkStatus')}</p>

				<div className='flex items-center gap-3'>
					<LanguageDropdown placement='top' size='sm' />

					<a rel='noopener noreferrer' target='_blank' href={DEVELOPER_X_URL}>
						<Button size='sm' isIconOnly variant='ghost' aria-label={t('common.developerOnX')}>
							<IconX />
						</Button>
					</a>
					<a rel='noopener noreferrer' target='_blank' href={POLYMARKET_REF_URL}>
						<Button size='sm' isIconOnly variant='ghost' aria-label={t('common.openPolymarket')}>
							<IconPolymarket className='scale-[1.7]' />
						</Button>
					</a>
				</div>
			</div>
		</footer>
	);
};
