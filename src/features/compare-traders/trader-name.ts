import type { useProfile } from '@/shared/hooks/index';
import { shortenAddress, shortenAddressLike } from '@/lib/utils/utils';

export type Trader = ReturnType<typeof useProfile>;

export const getTraderName = ({ profile, adresses }: Trader) =>
	shortenAddressLike(profile.name || profile.pseudonym || '') ||
	shortenAddress(adresses.proxyAddress);

export const TRADER_SIDE_BG = ['bg-accent', 'bg-foreground/75'] as const;
export const TRADER_SIDE_RING = ['ring-accent', 'ring-foreground/75'] as const;
export const TRADER_SIDE_LEAD = [
	'bg-accent/10 text-accent',
	'bg-foreground/[0.07] text-foreground'
] as const;
