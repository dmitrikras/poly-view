import { useQuery } from '@tanstack/react-query';
import type { UseQueryResult } from '@tanstack/react-query';
import { fetchProfile, fetchProfileStats } from '@/services/api/api';

type ProfileData = Awaited<ReturnType<typeof fetchProfile>>;
type ProfileStatsData = Awaited<ReturnType<typeof fetchProfileStats>>;

export type UseProfileResult = {
	profile: UseQueryResult<ProfileData>;
	profileStats: ProfileStatsData | undefined;
	adresses: {
		proxyAddress: string;
	};
};

export const useProfile = (searchAddress: string) => {
	const profile = useQuery({
		queryKey: ['profile', searchAddress],
		enabled: !!searchAddress,
		queryFn: () => fetchProfile(searchAddress)
	});

	const proxyAddress = profile?.data?.proxyWallet ?? '';

	const profileStats = useQuery({
		queryKey: ['profile-stats', proxyAddress],
		enabled: !!proxyAddress,
		queryFn: () => fetchProfileStats(proxyAddress)
	});

	return {
		isProfileError: profile.isError,
		isProfileLoading: profile.isLoading,
		isProfileStatsError: profileStats.isError,
		isProfileStatsLoading: profileStats.isLoading,
		adresses: { searchAddress, proxyAddress },
		profile: { ...profile.data },
		profileStats: {
			...profileStats?.data?.data
		}
	};
};
