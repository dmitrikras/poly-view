import type { ReactNode } from 'react';
import { ErrorBoundary } from '@sentry/react';
import { useQueryErrorResetBoundary } from '@tanstack/react-query';
import { Button } from '@heroui/react';
import { cn } from '@/lib/utils/cn';
import { useTranslation } from 'react-i18next';

const SectionFallback = ({ onRetry, className }: { onRetry: () => void; className?: string }) => {
	const { t } = useTranslation();

	return (
		<div
			role='alert'
			className={cn(
				'border-border flex w-full flex-col items-center justify-center gap-3 rounded-4xl border border-dashed px-5 py-10 text-center',
				className
			)}
		>
			<p className='text-muted text-sm'>{t('errors.section')}</p>
			<Button size='sm' variant='tertiary' onClick={onRetry}>
				{t('errors.retry')}
			</Button>
		</div>
	);
};

export const SectionErrorBoundary = ({
	children,
	className
}: {
	children: ReactNode;
	className?: string;
}) => {
	const queryErrorResetBoundary = useQueryErrorResetBoundary();

	return (
		<ErrorBoundary
			onReset={() => queryErrorResetBoundary.reset()}
			fallback={(fallback) => (
				<SectionFallback onRetry={() => fallback.resetError()} className={className} />
			)}
		>
			{children}
		</ErrorBoundary>
	);
};
