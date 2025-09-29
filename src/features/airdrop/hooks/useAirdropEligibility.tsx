import { useQuery } from '@tanstack/react-query';
import { fetchUserVolume } from '@/services/api/api';
import { useProfile } from '@/shared/hooks/index';
import { computeAirdropScore } from '@/lib/utils/airdrop-score';

const RECENT_WINDOW_SECONDS = 30 * 86_400;

export const useAirdropEligibility = (searchAddress: string) => {
	const {
		profile,
		profileStats,
		adresses: { proxyAddress },
		isProfileError,
		isProfileStatsError,
		isProfileLoading,
		isProfileStatsLoading
	} = useProfile(searchAddress);

	const recentVolume = useQuery({
		queryKey: ['user-volume-30d', proxyAddress],
		enabled: !!proxyAddress,
		queryFn: () =>
			fetchUserVolume(proxyAddress, Math.floor(Date.now() / 1000) - RECENT_WINDOW_SECONDS)
	});

	const pnl = profileStats.allTimePnl;
	const isLoading =
		isProfileLoading || isProfileStatsLoading || recentVolume.isLoading || !proxyAddress;

	return {
		profile,
		proxyAddress,
		isLoading,
		isError: isProfileError || isProfileStatsError,
		eligibility: isLoading
			? undefined
			: computeAirdropScore({
					volume: pnl?.volume,
					marketsTraded: profileStats.trades,
					joinDate: profileStats.joinDate,
					recentVolume: recentVolume.data?.data.volumeUsdc,
					realizedPnl: pnl?.realizedPnl,
					rewards: (pnl?.rewardIncome ?? 0) + (pnl?.makerRebate ?? 0)
				})
	};
};
