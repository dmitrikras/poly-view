import { useNavigate } from '@tanstack/react-router';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { WalletSearch } from '@/features/wallet-search/wallet-search';
import { AirdropTicket } from './airdrop-ticket';

export const AirdropSearch = () => {
	const navigate = useNavigate();
	const methods = useForm({ defaultValues: { airdropSearch: '' } });

	return (
		<FormProvider {...methods}>
			<WalletSearch
				name='airdropSearch'
				onSelect={(address) => void navigate({ to: '/airdrop', search: { address } })}
			/>
		</FormProvider>
	);
};

export const AirdropTicketPlaceholder = () => {
	const { t } = useTranslation();

	return (
		<AirdropTicket
			label={t('airdrop.search.title')}
			stubClassName='bg-default text-muted'
			stub={
				<>
					<span className='font-serif text-2xl'>{t('airdrop.ticket.score')}</span>
					<span className='font-serif text-8xl leading-none tracking-[-0.05em]'>—</span>
				</>
			}
		>
			<h4>{t('airdrop.search.title')}</h4>
			<p className='text-muted max-w-md text-sm'>{t('airdrop.ticket.placeholder')}</p>
		</AirdropTicket>
	);
};
