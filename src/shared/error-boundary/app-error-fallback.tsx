import { useTranslation } from 'react-i18next';

export const AppErrorFallback = () => {
	const { t } = useTranslation();

	return (
		<div
			role='alert'
			className='flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center'
		>
			<h2>{t('errors.title')}</h2>
			<p className='text-muted max-w-md'>{t('errors.appDescription')}</p>
			<button
				type='button'
				onClick={() => window.location.reload()}
				className='bg-accent text-accent-foreground rounded-[10px] px-5 py-2.5'
			>
				{t('errors.reload')}
			</button>
		</div>
	);
};
