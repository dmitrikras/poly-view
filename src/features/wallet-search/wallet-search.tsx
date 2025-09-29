import { useEffect, useState } from 'react';
import { FieldError, Spinner } from '@heroui/react';
import { Button, Group, Input, SearchField } from 'react-aria-components';
import { useLocation } from '@tanstack/react-router';
import { cn } from '@/lib/utils/cn';
import { track } from '@/lib/utils/analytics';
import { isAddress } from 'viem';
import { useController, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { useSearch } from '@/features/wallet-search/hooks/useSearch';
import { SelectTradersAutoComplete } from '@/features/compare-traders/select-traders-autocomplete';
import { IconClose, IconSearch } from '@/shared/icons/index';

type WalletSearchProps = {
	name: string;
	placeholder?: string;
	focusOnMount?: boolean;
	onSelect?: (address: string) => void;
	onClear?: () => void;
};

export const WalletSearch = ({
	name,
	placeholder,
	focusOnMount = false,
	onSelect,
	onClear
}: WalletSearchProps) => {
	const { t } = useTranslation();
	const isComparePage = useLocation({ select: ({ pathname }) => pathname === '/compare' });
	const [isAutoCompleteOpen, setIsAutoCompleteOpen] = useState(false);

	const { control, setFocus } = useFormContext<Record<string, string>>();
	const {
		field: { value, onChange, onBlur, name: fieldName, ref: inputRef },
		fieldState: { error }
	} = useController({ name, control });

	const { profiles, isSearching } = useSearch(isAutoCompleteOpen ? value : '');

	useEffect(() => {
		if (focusOnMount) {
			setFocus(name);
		}
	}, [focusOnMount, name, setFocus]);

	const onInputChange = (nextValue: string) => {
		onChange(nextValue);

		const trimmed = nextValue.trim();

		if (isAddress(trimmed)) {
			setIsAutoCompleteOpen(false);
			track('wallet_searched', {
				address: trimmed,
				method: 'address_input',
				from_path: window.location.pathname
			});
			onSelect?.(trimmed);
			return;
		}

		setIsAutoCompleteOpen(!!trimmed);
	};

	const clearSearch = () => {
		onChange('');
		setIsAutoCompleteOpen(false);
		onClear?.();
	};

	return (
		<div className='relative w-full'>
			<SearchField
				name={fieldName}
				value={value}
				onChange={onInputChange}
				onClear={clearSearch}
				onBlur={onBlur}
				onKeyDown={(event) => event.key === 'Escape' && setIsAutoCompleteOpen(false)}
				isInvalid={!!error}
				aria-label={t('common.searchAriaLabel')}
				className='group/search my-3 flex w-full flex-col gap-1'
			>
				<Group className='bg-field text-foreground border-border hover:border-foreground/20 focus-within:border-foreground/30 relative flex h-12 w-full items-center rounded-full border pl-4 shadow-xs transition-[border-color,box-shadow] duration-200 focus-within:shadow-md group-data-[invalid]/search:border-danger/60'>
					<IconSearch className='text-muted shrink-0 transition-colors group-focus-within/search:text-foreground' />

					<Input
						ref={inputRef}
						placeholder={placeholder ?? t('common.searchPlaceholder')}
						autoComplete='off'
						className={cn(
							'placeholder:text-field-placeholder h-full w-full min-w-0 bg-transparent px-5 pr-16 text-xs outline-none md:text-sm [&::-webkit-search-cancel-button]:hidden',
							{ 'lg:px-3 lg:text-xs': isComparePage }
						)}
					/>

					{isSearching && <Spinner size='sm' className='absolute right-9' />}

					<Button
						aria-label={t('common.clear')}
						className='text-muted hover:text-foreground hover:bg-default absolute right-0 mr-2 flex size-8 cursor-pointer items-center justify-center rounded-full transition-colors outline-none group-data-[empty]/search:hidden'
					>
						<IconClose />
					</Button>
				</Group>

				{error && <FieldError>{error.message}</FieldError>}
			</SearchField>

			{isAutoCompleteOpen && (
				<div className='absolute top-full left-0 z-20 -mt-2 w-full'>
					<SelectTradersAutoComplete
						profiles={profiles}
						onSelect={(profile) => {
							if (!profile.proxyWallet) {
								return;
							}

							onChange(profile.name || profile.pseudonym || profile.proxyWallet);
							setIsAutoCompleteOpen(false);
							track('wallet_searched', {
								address: profile.proxyWallet,
								method: 'autocomplete',
								from_path: window.location.pathname
							});
							onSelect?.(profile.proxyWallet);
						}}
					/>
				</div>
			)}
		</div>
	);
};
