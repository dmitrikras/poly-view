import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { IconProfileNotFound } from '@/shared/icons/index';

export const ProfileNotFound = () => {
	const { t } = useTranslation();

	return (
		<div className='mt-6 md:mt-10 flex h-full w-full flex-col items-center'>
			<div
				style={{ backgroundColor: 'rgba(46, 92, 255, 0.07)' }}
				className='relative h-37 w-45 animate-[morph_5s_ease-in-out_infinite] rounded-full sm:h-50 sm:w-60'
			>
				<IconProfileNotFound className='absolute top-1/3 left-1/3' />
				<Link to='/' className='relative z-10 block h-full w-full' />
			</div>
			<h3 className='mt-6'>{t('profile.notFound')}</h3>
		</div>
	);
};
