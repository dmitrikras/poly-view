import { Accordion } from '@heroui/react';
import { useTranslation } from 'react-i18next';

const FAQ_KEYS = ['what', 'free', 'find', 'winRate', 'data', 'affiliation'] as const;

type FaqProps = {
	namespace?: string;
	keys?: ReadonlyArray<string>;
};

export const Faq = ({ namespace = 'home.faq', keys = FAQ_KEYS }: FaqProps) => {
	const { t } = useTranslation();

	return (
		<section className='mt-12 mb-7 w-full'>
			<h4 className='my-4 text-center'>{t(`${namespace}.title`)}</h4>

			<Accordion variant='default' className='w-full'>
				{keys.map((key) => (
					<Accordion.Item key={key} id={key}>
						<Accordion.Heading className='text-base'>
							<Accordion.Trigger className='text-base md:text-lg'>
								{t(`${namespace}.items.${key}.question`)}
								<Accordion.Indicator />
							</Accordion.Trigger>
						</Accordion.Heading>
						<Accordion.Panel>
							<Accordion.Body className='text-left text-sm'>
								{t(`${namespace}.items.${key}.answer`)}
							</Accordion.Body>
						</Accordion.Panel>
					</Accordion.Item>
				))}
			</Accordion>
		</section>
	);
};
