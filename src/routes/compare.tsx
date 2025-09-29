import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { SelectTraders } from '@/features/compare-traders/select-traders';
import { toAddress } from '@/lib/utils/guards';

type CompareSearch = {
	first?: string;
	second?: string;
};

export const Route = createFileRoute('/compare')({
	validateSearch: (search: { first?: unknown; second?: unknown }): CompareSearch => ({
		first: toAddress(search.first),
		second: toAddress(search.second)
	}),
	component: Compare
});

function Compare() {
	const { t } = useTranslation();

	return (
		<div className='flex w-full flex-col items-center justify-center'>
			<h2 className='mb-6 md:mb-8'>{t('compare.title')}</h2>

			<SelectTraders />
		</div>
	);
}
