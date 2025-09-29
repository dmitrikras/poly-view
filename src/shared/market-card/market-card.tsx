import { useTranslation } from 'react-i18next';
import { formatAmount, getPolyEventLink } from '@/lib/utils/utils';
import { Avatar } from '@/shared/avatar/avatar';
import type { Market } from '@/types/api.types';

type Outcome = {
	name: string;
	chance: string;
};

const parseJsonList = (value: string | null | undefined): Array<string> => {
	try {
		const parsed: unknown = JSON.parse(value ?? '[]');

		return Array.isArray(parsed) ? parsed.map(String) : [];
	} catch {
		return [];
	}
};

const formatChance = (price: number): string => {
	if (price > 0 && price < 0.01) {
		return '<1%';
	}
	if (price < 1 && price > 0.99) {
		return '>99%';
	}

	return `${Math.round(price * 100)}%`;
};

const getOutcomes = ({ outcomes, outcomePrices }: Market): Array<Outcome> => {
	const prices = parseJsonList(outcomePrices);

	return parseJsonList(outcomes).map((name, index) => ({
		name,
		chance: formatChance(Number(prices[index] ?? 0))
	}));
};

const getMarketLink = ({ events, slug }: Market): string =>
	getPolyEventLink(events?.[0]?.slug ?? slug ?? '');

export const MarketCard = ({ market }: { market: Market }) => {
	const { t } = useTranslation();

	return (
		<a
			href={getMarketLink(market)}
			target='_blank'
			rel='noopener noreferrer'
			className='bg-surface flex min-h-48 flex-col gap-4 rounded-4xl p-5 transition-transform duration-500 ease-[cubic-bezier(0.9,1.56,0.64,1)]'
		>
			<div className='flex items-start'>
				<Avatar imgUrl={market.icon ?? market.image ?? ''} size='md' />
				<p className='line-clamp-3 flex-1 text-sm'>{market.question}</p>
			</div>

			<ul className='flex flex-col gap-2'>
				{getOutcomes(market).map(({ name, chance }) => (
					<li key={name} className='flex items-center justify-between gap-3 text-sm'>
						<span className='truncate text-gray-500'>{name}</span>
						<span className='font-mono font-semibold'>{chance}</span>
					</li>
				))}
			</ul>

			<p className='mt-auto text-xs text-gray-500'>
				{t('home.markets.volume24h', { amount: formatAmount(market.volume24hr) })}
			</p>
		</a>
	);
};
