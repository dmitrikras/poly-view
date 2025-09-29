import { useQuery } from '@tanstack/react-query';
import { fetchRecentActivity } from '@/services/api/profile.api';

export const useRecentActivity = (proxyAddress: string, limit = 10) => {
	const activity = useQuery({
		queryKey: ['recent-activity', proxyAddress, limit],
		queryFn: () => fetchRecentActivity(proxyAddress, limit),
		enabled: !!proxyAddress,
		staleTime: 60_000
	});

	return {
		activity: activity.data?.data ?? [],
		isActivityLoading: activity.isLoading,
		isActivityError: activity.isError
	};
};
