const MIN_PNL = 1;

export type WinRate = {
	wins: number;
	losses: number;
	winRate: number | null;
	isPartial: boolean;
};

type ResolvedPosition = {
	realizedPnl?: number | null;
	totalPnl?: number | null;
};

export const computeWinRate = (
	positions: ReadonlyArray<ResolvedPosition>,
	isPartial = false
): WinRate => {
	let wins = 0;
	let losses = 0;

	for (const { totalPnl, realizedPnl } of positions) {
		const pnl = totalPnl ?? realizedPnl ?? 0;

		if (pnl >= MIN_PNL) {
			wins++;
		} else if (pnl <= -MIN_PNL) {
			losses++;
		}
	}

	const decided = wins + losses;

	return { wins, losses, winRate: decided ? wins / decided : null, isPartial };
};

export const formatWinRate = (winRate: number | null | undefined): string =>
	winRate === null || winRate === undefined ? '—' : `${(winRate * 100).toFixed(1)}%`;
