import { useEffect } from 'react';
import { Link, useRouter } from '@tanstack/react-router';
import type { ErrorComponentProps } from '@tanstack/react-router';
import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { Button, buttonVariants } from '@heroui/react';
import { captureException } from '@sentry/react';
import { useTranslation } from 'react-i18next';

export const RouteError = ({ error, reset }: ErrorComponentProps) => {
	const { t } = useTranslation();
	const router = useRouter();
	const queryErrorResetBoundary = useQueryErrorResetBoundary();

	useEffect(() => {
		captureException(error);
	}, [error]);

	useEffect(() => {
		queryErrorResetBoundary.reset();
	}, [queryErrorResetBoundary]);

	const retry = () => {
		reset();
		void router.invalidate();
	};

	return (
		<div role='alert' className='mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center'>
			<h2>{t('errors.title')}</h2>
			<p className='text-muted'>{t('errors.description')}</p>

			{import.meta.env.DEV && (
				<pre className='bg-surface text-danger w-full overflow-auto rounded-2xl p-4 text-left text-xs whitespace-pre-wrap'>
					{error instanceof Error ? error.message : String(error)}
				</pre>
			)}

			<div className='flex gap-2'>
				<Button variant='primary' onClick={retry}>
					{t('errors.retry')}
				</Button>
				<Link to='/' onClick={reset} className={buttonVariants({ variant: 'tertiary' })}>
					{t('common.backToHome')}
				</Link>
			</div>
		</div>
	);
};
