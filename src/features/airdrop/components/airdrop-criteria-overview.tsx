import { useTranslation } from 'react-i18next';
import { AIRDROP_CRITERIA } from '@/lib/utils/airdrop-score';

const WEIGHT_SHADES = [1, 0.8, 0.62, 0.46, 0.32, 0.2];

const CRITERIA = Object.entries(AIRDROP_CRITERIA).map(([key, { max }], index) => ({
	key,
	max,
	shade: WEIGHT_SHADES[index] ?? 1
}));

export const AirdropCriteriaOverview = () => {
	const { t } = useTranslation();

	return (
		<section className='flex w-full flex-col gap-5'>
			<h4>{t('airdrop.howItWorks')}</h4>

			<div className='flex h-10 w-full gap-1 overflow-hidden rounded-2xl' aria-hidden='true'>
				{CRITERIA.map(({ key, max, shade }) => (
					<span key={key} className='bg-accent h-full' style={{ width: `${max}%`, opacity: shade }} />
				))}
			</div>

			<ul className='grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3'>
				{CRITERIA.map(({ key, max, shade }) => (
					<li key={key} className='flex items-start gap-3'>
						<span className='bg-accent mt-1 size-3 shrink-0 rounded-full' style={{ opacity: shade }} />
						<div className='flex min-w-0 flex-col gap-0.5'>
							<span className='text-sm font-medium'>
								{t(`airdrop.criteria.${key}.title`)}
								<span className='text-muted ml-2 text-xs tabular-nums'>
									{t('airdrop.upTo', { count: max })}
								</span>
							</span>
							<span className='text-muted text-xs'>{t(`airdrop.criteria.${key}.hint`)}</span>
						</div>
					</li>
				))}
			</ul>
		</section>
	);
};
