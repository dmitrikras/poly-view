import { createLazyFileRoute, Link } from '@tanstack/react-router';
import { Button } from '@heroui/react';
import { useTranslation } from 'react-i18next';

export const Route = createLazyFileRoute('/not-found')({
	component: NotFound
});

function NotFound() {
	const { t } = useTranslation();

	return (
		<div className='flex h-full mt-20 flex-1 flex-col items-center px-3 pt-5 text-center'>
			<h1
				style={{ fontFamily: 'Georgia, serif' }}
				className='text-accent mb-4 text-6xl font-bold md:text-8xl'
			>
				4o4
			</h1>
			<h2 className='mb-4'>{t('notFound.title')}</h2>
			<p className='mb-8 w-[80vw] text-gray-600 md:w-[50vw]'>{t('notFound.description')}</p>

			<Link to='/'>
				<Button size='lg'>{t('common.backToHome')}</Button>
			</Link>
		</div>
	);
}
