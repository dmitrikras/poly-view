import { cn } from '@/lib/utils/cn';
import { useTranslation } from 'react-i18next';

export const ChangeBadge = ({ change }: { change: number }) => {
	const { t } = useTranslation();
	const isUp = change >= 0;

	return (
		<span className={cn('font-mono text-sm', isUp ? 'text-success' : 'text-danger')}>
			{isUp ? '▲' : '▼'} {Math.abs(change).toFixed(2)}%{' '}
			<span className='text-muted'>{t('chart.change1d')}</span>
		</span>
	);
};
