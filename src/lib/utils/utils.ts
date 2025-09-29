import i18n from '@/services/i18n/index';
import { POLYMARKET_REF_URL } from '../constants';

export const formatDate = (timestamp: number): string => {
	return new Date(timestamp * 1000).toLocaleDateString(i18n.resolvedLanguage, {
		day: 'numeric',
		month: 'short',
		year: 'numeric'
	});
};

export const formatAmount = (amount: number | null = 0, isCurrency: boolean = true): string => {
	let amountToFormat;

	if (isCurrency) {
		amountToFormat = new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'usd',
			trailingZeroDisplay: 'stripIfInteger'
		});
	} else {
		amountToFormat = new Intl.NumberFormat('en-US');
	}

	return amountToFormat.format(Math.trunc(amount ?? 0) || 0);
};

export const formatCompactAmount = (amount: number): string =>
	new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'usd',
		notation: 'compact',
		maximumFractionDigits: 1,
		signDisplay: 'negative'
	}).format(amount);

export const formatSignedAmount = (amount: number | null = 0): string => {
	const value = Math.trunc(amount ?? 0);
	const sign = value > 0 ? '+' : value < 0 ? '−' : '';

	return `${sign}${formatAmount(Math.abs(value))}`;
};

export const formatPercent = (value: number | null = 0): string =>
	`${(value ?? 0) >= 0 ? '+' : '−'}${Math.abs(value ?? 0).toFixed(1)}%`;

export const formatCents = (price: number | null = 0): string => {
	const cents = (price ?? 0) * 100;

	return `${cents < 10 ? Number(cents.toFixed(1)) : Math.round(cents)}¢`;
};

export const formatRelativeTime = (timestamp: number): string => {
	const seconds = Math.round(timestamp - Date.now() / 1000);
	const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
		['year', 31_536_000],
		['month', 2_592_000],
		['day', 86_400],
		['hour', 3600],
		['minute', 60]
	];
	const [unit, size] = units.find(([, unitSeconds]) => Math.abs(seconds) >= unitSeconds) ?? [
		'second',
		1
	];

	return new Intl.RelativeTimeFormat(i18n.resolvedLanguage, { numeric: 'auto' }).format(
		Math.round(seconds / size),
		unit
	);
};

export const shortenAddress = (address: string): string =>
	`${address.slice(0, 6)}…${address.slice(-4)}`;

const LEADING_ADDRESS = /^0x[a-fA-F0-9]{40}/;

export const shortenAddressLike = (value: string): string => {
	const [address] = value.match(LEADING_ADDRESS) ?? [];

	return address ? shortenAddress(address) : value;
};

const withPolyRef = (path: string): string => {
	const url = new URL(POLYMARKET_REF_URL);
	url.pathname = path;

	return url.toString();
};

export const getPolyProfileLink = (address: string): string => withPolyRef(`/profile/${address}`);

export const getPolyEventLink = (eventSlug: string): string => withPolyRef(`/event/${eventSlug}`);

type Maybe<T> = T | null | undefined;

type ComparableStats = {
	trades?: Maybe<number>;
	biggestWin?: Maybe<number>;
	allTimePnl?: Maybe<{ realizedPnl?: Maybe<number>; volume?: Maybe<number> }>;
};

export type ComparingRow = {
	key: string;
	values: [Maybe<number>, Maybe<number>];
	format: (value: number) => string;
	winsWhen: 'higher' | 'lower';
};

export const mergeComparingStats = (
	first: ComparableStats = {},
	second: ComparableStats = {},
	ranks: [Maybe<number>, Maybe<number>] = [undefined, undefined],
	winRates: [Maybe<number>, Maybe<number>] = [undefined, undefined]
): Array<ComparingRow> => [
	{
		key: 'realizedPnl',
		values: [first.allTimePnl?.realizedPnl, second.allTimePnl?.realizedPnl],
		format: (value) => formatAmount(value),
		winsWhen: 'higher'
	},
	{
		key: 'winRate',
		values: winRates,
		format: (value) => `${(value * 100).toFixed(1)}%`,
		winsWhen: 'higher'
	},
	{
		key: 'volume',
		values: [first.allTimePnl?.volume, second.allTimePnl?.volume],
		format: (value) => formatAmount(value),
		winsWhen: 'higher'
	},
	{
		key: 'rankVolume',
		values: ranks,
		format: (value) => `#${formatAmount(value, false)}`,
		winsWhen: 'lower'
	},
	{
		key: 'biggestWin',
		values: [first.biggestWin, second.biggestWin],
		format: (value) => formatAmount(value),
		winsWhen: 'higher'
	},
	{
		key: 'trades',
		values: [first.trades, second.trades],
		format: (value) => formatAmount(value, false),
		winsWhen: 'higher'
	}
];

const isNumber = (value: Maybe<number>): value is number => value !== null && value !== undefined;

type WinnerIndex = 0 | 1 | null;

export const getWinnerIndex = ({
	values: [first, second],
	winsWhen
}: ComparingRow): WinnerIndex => {
	if (!isNumber(first) || !isNumber(second) || first === second) {
		return null;
	}

	const isUnranked = first <= 0 || second <= 0;
	if (winsWhen === 'lower' && isUnranked) {
		return null;
	}

	const isFirstWinner = winsWhen === 'higher' ? first > second : first < second;

	return isFirstWinner ? 0 : 1;
};
