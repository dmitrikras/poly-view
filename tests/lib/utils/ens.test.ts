import { beforeEach, describe, expect, it, vi } from 'vitest';

const { getEnsAddress } = vi.hoisted(() => ({
	getEnsAddress: vi.fn<(args: { name: string }) => Promise<string | null>>()
}));

vi.mock('viem', async (importOriginal) => ({
	...(await importOriginal<object>()),
	createPublicClient: () => ({ getEnsAddress })
}));

const { resolveAddress } = await import('@/lib/utils/ens');

const ADDRESS = '0x2005d16a84ceefa912d4e380cd32e7ff827875ea';

describe('resolveAddress', () => {
	beforeEach(() => getEnsAddress.mockReset());

	it('returns null for blank input', async () => {
		await expect(resolveAddress('   ')).resolves.toBeNull();
		expect(getEnsAddress).not.toHaveBeenCalled();
	});

	it('returns a wallet address as is, trimmed', async () => {
		await expect(resolveAddress(`  ${ADDRESS} `)).resolves.toBe(ADDRESS);
		expect(getEnsAddress).not.toHaveBeenCalled();
	});

	it('resolves a normalized ENS name', async () => {
		getEnsAddress.mockResolvedValue(ADDRESS);

		await expect(resolveAddress(' Vitalik.ETH ')).resolves.toBe(ADDRESS);
		expect(getEnsAddress).toHaveBeenCalledWith({ name: 'vitalik.eth' });
	});

	it('returns null when the name does not resolve', async () => {
		getEnsAddress.mockResolvedValue(null);

		await expect(resolveAddress('nobody.eth')).resolves.toBeNull();
	});
});
