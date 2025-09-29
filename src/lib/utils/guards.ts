import { isAddress } from 'viem';

export const isOneOf = <T extends string>(allowed: ReadonlyArray<T>, value: unknown): value is T =>
	allowed.some((item) => item === value);

export const toAddress = (value: unknown): string | undefined =>
	typeof value === 'string' && isAddress(value) ? value : undefined;

export const isEmptyObject = (value: object): boolean => Object.keys(value).length === 0;
