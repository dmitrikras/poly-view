import type { CamelCasedPropertiesDeep } from 'type-fest';
import type { paths, components } from '@/services/api/schema';
import type {
	paths as pathsGamma,
	components as componentsGamma
} from '@/services/api/polymarket-gamma';
import type { fetchCurrUserLeaderboard, fetchUsersLeaderboard } from '@/services/api/api';

type ProfileStatsSnakeCase =
	paths['/v2/user-stats']['get']['responses'][200]['content']['application/json'];

type LeaderboardSnakeCase =
	paths['/v2/leaderboard']['get']['responses'][200]['content']['application/json'];

type UserVolumeSnakeCase =
	paths['/v2/user-volume']['get']['responses'][200]['content']['application/json'];

type PortfolioValueSnakeCase =
	paths['/v2/value']['get']['responses'][200]['content']['application/json'];

export type PublicProfile =
	pathsGamma['/public-profile']['get']['responses'][200]['content']['application/json'];

export type ProfileSearch =
	pathsGamma['/public-search']['get']['responses'][200]['content']['application/json'];

export type MarketsKeysetResponse =
	pathsGamma['/markets/keyset']['get']['responses'][200]['content']['application/json'];

export type Market = componentsGamma['schemas']['Market'];

export type PortfolioValueResponse = CamelCasedPropertiesDeep<PortfolioValueSnakeCase>;

export type UserVolumeResponse = CamelCasedPropertiesDeep<UserVolumeSnakeCase>;

export type ProfileStatsResponse = CamelCasedPropertiesDeep<ProfileStatsSnakeCase>;

export type LeaderboardResponse = CamelCasedPropertiesDeep<LeaderboardSnakeCase>;

export type LeaderboardPageResponse = CamelCasedPropertiesDeep<
	components['schemas']['LeaderboardPage']
>;

export type LeaderboardUserResponse = CamelCasedPropertiesDeep<
	components['schemas']['Envelope_Option_LeaderboardUserEntry']
>;

export type CurrUserLeaderboardData = Awaited<ReturnType<typeof fetchCurrUserLeaderboard>>;
export type UsersLeaderboardData = Awaited<ReturnType<typeof fetchUsersLeaderboard>>;
