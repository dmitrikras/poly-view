import { useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import { Button, ListBox, Popover } from '@heroui/react';
import type { Selection } from 'react-aria-components';
import { useTranslation } from 'react-i18next';
import { IconFlagGb, IconFlagRu, IconFlagFr, IconFlagCn, IconFlagEs } from '@/shared/icons/index';
import type { LanguageCode } from '@/services/i18n/index';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES } from '@/services/i18n/index';

type LanguageDropdownProps = {
	placement?: 'top' | 'bottom';
	size?: 'sm' | 'md' | 'lg';
	className?: string;
};

const FLAG_ICONS: Record<LanguageCode, ComponentType<SVGProps<SVGSVGElement>>> = {
	en: IconFlagGb,
	ru: IconFlagRu,
	fr: IconFlagFr,
	zh: IconFlagCn,
	es: IconFlagEs
};

const FLAG_ICON_CLASS_NAME = 'shrink-0 overflow-hidden rounded-[3px]';

const isSupportedLanguage = (code: unknown): code is LanguageCode =>
	SUPPORTED_LANGUAGES.some((language) => language.code === code);

export const LanguageDropdown = ({
	placement = 'bottom',
	size = 'lg',
	className
}: LanguageDropdownProps) => {
	const { t, i18n } = useTranslation();

	const currentCode = isSupportedLanguage(i18n.resolvedLanguage)
		? i18n.resolvedLanguage
		: DEFAULT_LANGUAGE;
	const currentLanguage =
		SUPPORTED_LANGUAGES.find(({ code }) => code === currentCode) ?? SUPPORTED_LANGUAGES[0];
	const CurrentFlagIcon = FLAG_ICONS[currentCode];
	const [isOpen, setIsOpen] = useState(false);

	return (
		<Popover isOpen={isOpen} onOpenChange={setIsOpen}>
			<Button
				isIconOnly
				variant='ghost'
				size={size}
				aria-label={`${t('common.language')}: ${currentLanguage.label}`}
				className={className}
			>
				<CurrentFlagIcon
					style={{ width: 24, height: 16 }}
					aria-hidden
					className={FLAG_ICON_CLASS_NAME}
				/>
			</Button>

			<Popover.Content placement={placement} className='min-w-0 p-1 md:min-w-0'>
				<ListBox
					aria-label={t('common.language')}
					selectionMode='single'
					selectedKeys={[currentCode]}
					onSelectionChange={(keys: Selection) => {
						const [selectedCode] = keys === 'all' ? [] : [...keys];

						if (isSupportedLanguage(selectedCode)) {
							void i18n.changeLanguage(selectedCode);
						}

						setIsOpen(false);
					}}
				>
					{SUPPORTED_LANGUAGES.map(({ code, label }) => {
						const FlagIcon = FLAG_ICONS[code];

						return (
							<ListBox.Item
								key={code}
								id={code}
								textValue={label}
								aria-label={label}
								lang={code}
								className='justify-start py-2 data-[focus-visible=true]:bg-default data-[focus-visible=true]:shadow-none aria-checked:bg-default data-[selected=true]:bg-default'
							>
								<FlagIcon aria-hidden width={24} height={16} className={FLAG_ICON_CLASS_NAME} />
							</ListBox.Item>
						);
					})}
				</ListBox>
			</Popover.Content>
		</Popover>
	);
};
