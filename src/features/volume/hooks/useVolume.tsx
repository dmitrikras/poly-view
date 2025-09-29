import { useQuery, queryOptions } from '@tanstack/react-query';
import { fetchPolymarketVolume } from '@/services/api/volume.api';
import { toPeriodSummary } from '@/lib/utils/defillama';

const volumeQueryOptions = () =>
	queryOptions({
		queryKey: ['volume', 'polymarket'],
		queryFn: fetchPolymarketVolume,
		select: toPeriodSummary,
		staleTime: 10 * 60_000
	});

export const useVolume = () => {
	const volume = useQuery(volumeQueryOptions());

	return {
		volume: volume.data,
		isVolumeLoading: volume.isLoading,
		isVolumeError: volume.isError
	};
};
