import { useTranslation } from 'react-i18next';
import { CHART_RANGES } from '@/lib/constants';
import { PillTabs } from '@/shared/pill-tabs/pill-tabs';
import type { ChartRangeKey } from '@/shared/chart/chart-utils';

type RangeTabsProps = {
	range: ChartRangeKey;
	onRangeChange: (range: ChartRangeKey) => void;
};

const RANGE_KEYS = CHART_RANGES.map(({ key }) => key);

export const RangeTabs = ({ range, onRangeChange }: RangeTabsProps) => {
	const { t } = useTranslation();

	return (
		<PillTabs
			variant='compact'
			className='w-full md:w-auto'
			items={RANGE_KEYS}
			selected={range}
			onChange={onRangeChange}
			label={t('chart.rangesLabel')}
			renderItem={(key) => t(`chart.ranges.${key}`)}
		/>
	);
};
