import { useNavigate } from '@tanstack/react-router';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { WalletSearch } from '@/features/wallet-search/wallet-search';

export const ProfileSearch = () => {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const methods = useForm({ defaultValues: { profileSearch: '' } });

	return (
		<section className='bg-surface relative w-full overflow-hidden rounded-4xl px-5 py-10 md:px-10 md:py-14'>
			<div className='relative mx-auto flex max-w-lg flex-col items-center gap-2'>
				<h3>{t('profile.search.title')}</h3>
				<p className='text-muted text-sm'>{t('profile.search.subtitle')}</p>

				<FormProvider {...methods}>
					<WalletSearch
						name='profileSearch'
						onSelect={(address) => void navigate({ to: '/profile', search: { address } })}
					/>
				</FormProvider>
			</div>
		</section>
	);
};
