import { useQuery } from '@tanstack/react-query';
import { fetchOpenPositions } from '@/services/api/profile.api';

export const useOpenPositions = (proxyAddress: string, limit = 8) => {
	const positions = useQuery({
		queryKey: ['open-positions', proxyAddress, limit],
		queryFn: () => fetchOpenPositions(proxyAddress, limit),
		enabled: !!proxyAddress,
		staleTime: 60_000
	});

	return {
		positions: positions.data?.data ?? [],
		isPositionsLoading: positions.isLoading,
		isPositionsError: positions.isError
	};
};
