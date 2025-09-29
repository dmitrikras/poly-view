import { ListBox } from '@heroui/react';
import { useTranslation } from 'react-i18next';
import type { ProfileSearch } from '@/types/api.types';

type Profile = NonNullable<ProfileSearch['profiles']>[number];

type ProfileProps = {
	profiles?: Array<Profile> | null;
	onSelect: (profile: Profile) => void;
};

export const SelectTradersAutoComplete = ({ profiles = [], onSelect }: ProfileProps) => {
	const { t } = useTranslation();

	if (!profiles?.length) {
		return null;
	}

	return (
		<div className='mt-2 w-full overflow-hidden rounded-xl border border-border/80 bg-surface shadow-xl'>
			<ListBox
				aria-label={t('common.searchResults')}
				selectionMode='none'
				className='max-h-72 overflow-y-auto p-1.5'
				onAction={(key) => {
					const item = profiles.find((item) => item.proxyWallet === key);

					if (item) {
						onSelect(item);
					}
				}}
			>
				{profiles.map((item) => (
					<ListBox.Item
						key={item.proxyWallet ?? item.id}
						id={item.proxyWallet ?? ''}
						textValue={`${item.name} ${item.pseudonym}`}
						className='cursor-pointer rounded-lg px-3 py-2 data-[hovered=true]:bg-accent/10 data-[focused=true]:bg-accent/10'
					>
						<div className='flex flex-col gap-0.5'>
							<span className='text-sm font-medium text-foreground'>{item.name}</span>
							<span className='text-xs text-muted'>{item.pseudonym}</span>
						</div>
					</ListBox.Item>
				))}
			</ListBox>
		</div>
	);
};
