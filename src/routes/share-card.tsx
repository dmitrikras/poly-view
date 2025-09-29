import { createFileRoute, redirect } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { SectionErrorBoundary } from '@/shared/error-boundary/section-error-boundary';
import { ShareCard } from '@/features/share-card/share-card';
import { toAddress } from '@/lib/utils/guards';

type ShareCardSearch = {
	address?: string;
};

export const Route = createFileRoute('/share-card')({
	validateSearch: (search: { address?: unknown }): ShareCardSearch => ({
		address: toAddress(search.address)
	}),
	beforeLoad: ({ search }) => {
		if (!search.address) {
			redirect({ to: '/profile', throw: true });
		}
	},
	component: ShareCardRoute
});

function ShareCardRoute() {
	const { t } = useTranslation();
	const { address = '' } = Route.useSearch();

	return (
		<div className='w-full'>
			<div className='mb-5 sm:mb-7'>
				<p className='text-xs uppercase text-field-placeholder'>{t('shareCard.eyebrow')}</p>
				<h3 className='mt-3'>{t('shareCard.title')}</h3>
			</div>

			<SectionErrorBoundary>
				<ShareCard address={address} />
			</SectionErrorBoundary>
		</div>
	);
}
