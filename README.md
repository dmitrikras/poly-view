<div align="center">

<img src="public/favicon.svg" alt="PolyView logo" width="88" height="88" />

# PolyView

Analytics for Polymarket traders.
Look up any wallet, see its profit, win rate and positions, rank the best traders, compare two of them side by side and browse open markets.

[![License: MIT](https://img.shields.io/badge/License-MIT-0071e3)](LICENSE)

</div>

## What it is

[Polymarket](https://polymarket.com/?r=franklind) is a prediction market where every trade happens on a public blockchain. That means anyone's trading history is open, but it's spread across raw API data that's hard to read.

PolyView turns that data into pages people can read. Paste a wallet address or search a username, and you get the trader's full picture: how much they've made, how often they win, what they're holding right now and how they rank against everyone else.

PolyView is free, needs no account and never asks you to connect a wallet.

## How to use it

### Look up a trader

Search a Polymarket username or paste a wallet address in the search box on the home page or the Profile page. The trader's profile shows:

- Win rate with a won-and-lost record, calculated from resolved positions
- Realized PnL, total volume, portfolio value, volume rank, number of markets traded and biggest win
- A profit and loss chart for the last day, week, month or all time, with its peak, low and max drawdown
- A trading activity chart with daily buy and sell volume for the last week, month or 3 months, shown once the wallet has enough trades
- Open positions and recent activity

### Browse the leaderboard

Open Leaderboard to see the top traders on Polymarket, ranked by PnL or volume. Filter by time period (day, week, month, all time) and by category, such as politics, sports, crypto or culture. Your filters are kept in the URL, so you can share any view as a link. Click a trader to open their profile.

### Browse markets

Open Markets to see open Polymarket markets ranked by 24-hour volume. Switch between categories such as politics, sports, crypto, finance, geopolitics, economy and tech, or pick **Hot** for big markets whose price moved most in the last day. More markets load as you scroll.

### Compare two traders

Open Compare and pick two traders. PolyView compares them metric by metric: PnL, win rate, volume, rank, biggest win and markets traded. A score shows who leads overall, and the comparison has its own link you can share.

### Make a share card

From a profile, open the share card to turn the stats into an image with volume, win rate, PnL and rank. Choose a Brand, Dark or Light theme, then download it as a PNG or post it to X.

### Check airdrop eligibility

Open Airdrop and enter a wallet to get an estimated score out of 100 and a tier, from Unlikely to High chance. The score is based on trading volume, markets traded, account age, recent activity, profitability and liquidity rewards. Polymarket hasn't announced an airdrop or its criteria, so this is an unofficial estimate from public stats.

### Follow the market

The home page tracks Polymarket as a whole: total volume, open interest and revenue over the last 30 days, 90 days, year or all time, plus trending markets. On tablet and desktop it also shows a live ticker of breaking markets.

### Settings

- Language: English, Spanish, French, Russian or Chinese
- Theme: light or dark, following your system setting by default
- Mobile: the layout adapts to phones, with navigation at the bottom of the screen

## How the win rate is calculated

Polymarket doesn't publish a win rate, so PolyView works it out:

```
win rate = winning positions ÷ (winning + losing positions)
```

- It counts resolved positions only: those that were sold or redeemed, plus markets that resolved but were never redeemed. The second group matters, because a losing bet held to the end is often never redeemed.
- Positions that moved less than $1 either way are ignored.
- Open positions don't count.
- For very active wallets, it uses only the most recent positions, so the figure stays fast to load.

## Where the data comes from

| Source                                                                             | Used for                                                                    |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [Polymarket Data API](https://docs.polymarket.com/api-reference/data-api/overview) | Profile stats, positions, activity, PnL history, leaderboard, airdrop score |
| [Polymarket Gamma API](https://docs.polymarket.com)                                | Trader search, public profiles and the Markets page                         |
| [DefiLlama](https://defillama.com/protocol/polymarket)                             | Platform-wide volume, open interest and revenue                             |

All data is public and read-only.

## License

[MIT](LICENSE) © Dmitri Krasutski

---

<sub>PolyView is an independent project and is not affiliated with, endorsed by or operated by Polymarket. Nothing on PolyView is financial advice.</sub>
