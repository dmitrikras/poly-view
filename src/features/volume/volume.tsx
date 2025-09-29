import { useVolume } from '@/features/volume/hooks/useVolume';
import { PeriodBarDashboard } from '@/shared/chart/period-bar-dashboard';

export const Volume = () => {
	const { volume, isVolumeLoading, isVolumeError } = useVolume();

	if (isVolumeError) {
		return null;
	}

	return <PeriodBarDashboard namespace='volume' summary={volume} isLoading={isVolumeLoading} />;
};
