import type { CamelCasedPropertiesDeep } from 'type-fest';
import type { components } from '@/services/api/schema';

export type UserPnlSeriesResponse = CamelCasedPropertiesDeep<
	components['schemas']['Envelope_UserPnlSeries']
>;

export type PositionsPageResponse = CamelCasedPropertiesDeep<
	components['schemas']['PositionsPage']
>;

export type ActivityPageResponse = CamelCasedPropertiesDeep<components['schemas']['ActivityPage']>;

export type Position = PositionsPageResponse['data'][number];

export type Activity = ActivityPageResponse['data'][number];

export type PnlInterval = '1d' | '1w' | '1m' | 'all';

export type PnlFidelity = '1h' | '3h' | '12h' | '1d';
