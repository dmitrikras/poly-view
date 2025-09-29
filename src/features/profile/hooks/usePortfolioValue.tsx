import { useQuery } from '@tanstack/react-query';
import { fetchPortfolioValue } from '@/services/api/api';

export const usePortfolioValue = (proxyAddress: string) => {
	const portfolioValue = useQuery({
		queryKey: ['portfolio-value', proxyAddress],
		queryFn: () => fetchPortfolioValue(proxyAddress),
		enabled: !!proxyAddress,
		staleTime: 60_000
	});

	return {
		portfolioValue: portfolioValue.data?.data?.value,
		isPortfolioLoading: portfolioValue.isLoading
	};
};
