import { createPublicClient, http, isAddress } from 'viem';
import type { Address } from 'viem';
import { mainnet } from 'viem/chains';
import { normalize } from 'viem/ens';

const mainnetReadOnlyClient = createPublicClient({
	chain: mainnet,
	transport: http()
});

export const resolveAddress = async (input: string): Promise<Address | null> => {
	const value = input.trim();

	if (!value) {
		return null;
	}

	if (isAddress(value)) {
		return value;
	}

	return mainnetReadOnlyClient.getEnsAddress({ name: normalize(value) });
};
