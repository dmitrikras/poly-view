import { useRevenue } from '@/features/revenue/hooks/useRevenue';
import { PeriodBarDashboard } from '@/shared/chart/period-bar-dashboard';

export const Revenue = () => {
	const { revenue, isRevenueLoading, isRevenueError } = useRevenue();

	if (isRevenueError) {
		return null;
	}

	return <PeriodBarDashboard namespace='revenue' summary={revenue} isLoading={isRevenueLoading} />;
};
