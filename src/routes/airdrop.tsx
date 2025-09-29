import type { ReactNode } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import {
	AirdropCriteriaOverview,
	AirdropResult,
	AirdropSearch,
	AirdropTicketPlaceholder
} from '@/features/airdrop/components/index';
import { Faq } from '@/features/faq/faq';
import { useAirdropEligibility } from '@/features/airdrop/hooks/useAirdropEligibility';
import { ProfileNotFound } from '@/features/profile/components/index';
import { SectionErrorBoundary } from '@/shared/error-boundary/section-error-boundary';
import { toAddress } from '@/lib/utils/guards';

type AirdropSearchParams = {
	address?: string;
};

export const Route = createFileRoute('/airdrop')({
	validateSearch: (search: { address?: unknown }): AirdropSearchParams => ({
		address: toAddress(search.address)
	}),
	component: Airdrop
});

const AIRDROP_FAQ_KEYS = ['official', 'score', 'tiers', 'improve', 'wallet', 'scams'] as const;

const AirdropLayout = ({ children }: { children: ReactNode }) => {
	const { t } = useTranslation();

	return (
		<div className='mx-auto flex w-full max-w-5xl flex-col gap-8 md:gap-10'>
			<header className='grid items-end gap-5 md:grid-cols-[1fr_minmax(0,24rem)] md:gap-10'>
				<div>
					<h2 className='animate-[rise_1.6s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none'>
						{t('airdrop.title')}
					</h2>
					<p className='text-muted mt-2 max-w-md'>{t('airdrop.subtitle')}</p>
				</div>
				<AirdropSearch />
			</header>

			{children}

			<Faq namespace='airdrop.faq' keys={AIRDROP_FAQ_KEYS} />
		</div>
	);
};

function Airdrop() {
	const { address: searchAddress = '' } = Route.useSearch();
	const { profile, proxyAddress, isLoading, isError, eligibility } =
		useAirdropEligibility(searchAddress);

	if (!searchAddress) {
		return (
			<AirdropLayout>
				<AirdropTicketPlaceholder />
				<AirdropCriteriaOverview />
			</AirdropLayout>
		);
	}

	if (isError) {
		return (
			<AirdropLayout>
				<ProfileNotFound />
			</AirdropLayout>
		);
	}

	return (
		<AirdropLayout>
			<SectionErrorBoundary>
				<AirdropResult
					address={proxyAddress || searchAddress}
					isLoading={isLoading}
					eligibility={eligibility}
					profile={profile}
				/>
			</SectionErrorBoundary>
		</AirdropLayout>
	);
}
