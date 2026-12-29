# stock flick — A-share industry heatmap for DeepSeek Harness

A DSH plugin that opens from the sidebar: **industry heatmap + watchlist + portfolio** for mainland China A-shares.

![Industry heatmap](docs/screenshots/1-map.png)

## What it does

- **Heatmap** — 31 Shenwan level-1 sectors → 131 level-2 industries → 5,581 stocks in two nested treemap layers. Area by float cap / total cap / turnover; change can be **Today / This week / This month** (week-to-date from last week's close, month-to-date from last month's close, computed from forward-adjusted daily bars and cached per trading day) with ±5% / ±10% / ±20% color scales; Finviz-style red-up/green-down coloring, gold outline and gold seams on hover, a cursor-following detail card with an intraday spark, and a 131-industry multi-select filter.
- **Stock search** — search by Chinese name or 6-digit code from the top search box, pick from dropdown suggestions, and locate the stock with a yellow outline on the heatmap.
- **Watchlist** — add up to 20 stocks by Chinese name autocomplete or 6-digit code, or paste multiple codes separated by spaces/commas; add from a `.md` table when needed. Cards show price, change, volume, PE and a 30-day spark; reorder cards with the same native drag as the DSH sidebar session rows: a copy of the card follows the cursor, and a blue chevron insertion line above or below the hovered card shows where it will drop (drag near the list edges to auto-scroll); release saves the order; detail view with 1/3/5-day intraday charts (the 1-day axis scales to the elapsed session so early-morning data fills the width) and daily/weekly/monthly candles (prices to 3 decimals), crosshair readouts, and rule-based trend analysis (MA5/10/20/60, RSI14, MACD, ATR14, 20-day annualized volatility, 20/60-day returns, volume ratio, support/resistance, score and signals — ported from `dsh-dingpan`, MIT). No AI, no advice.
- **Portfolio** — inline shares/cost editing, 3-decimal prices (e.g. 36.208) and free-form decimal entry, weighted-average cost, realized P&L, editable trade ledger with replay, and a daily portfolio P&L curve.
- **Alerts** — price or percent thresholds, checked every 15 seconds while the plugin page is open, with a 30-minute cooldown.
- **Data** — export/import JSON from the `⋯` menu.
- **Appearance and language** — the top-right settings menu offers light / dark / system themes and Simplified Chinese / Traditional Chinese / English UI; preferences are stored in Host state and persist across reloads and windows.

## Install

Requires **DSH ≥ 0.4.0-rc.1**.

```bash
dsh plugin --profile web add dsh-stock-flick
```

Reload the profile, then click **stock flick** in the sidebar. For a local checkout:

```bash
dsh plugin --profile lab add /path/to/dsh-stock-flick
```

## Data and privacy

The Host half fetches Sina's Shenwan industry tree and constituents, Tencent batch quotes, Sina 1-minute bars (5 trading days) and Tencent forward-adjusted candles. The first switch to This week / This month on a trading day fetches forward-adjusted daily bars for all stocks (about 30 seconds, with progress), then caches the baseline closes in `period-cache.json` for that trading day. The browser never calls the quote sites directly. A bundled snapshot from the 2026-11-26 close keeps the map usable on first install or offline; it is replaced by live quotes within 15 seconds.

State lives in `~/.dsh/dsh-stock-flick/state.json`. No account or API key is needed. **The plugin's HTTP routes have no DSH access check**, so any other web page open in the same browser could call `/plugins/stock-flick/api/*`; do not expose the DSH web UI to the public internet without an authenticating proxy.

## Compatibility

Verified on 2026-12-28 with macOS and DSH 0.4.0-rc.1 (desktop profile): plugin activation, sidebar and main-panel slot registration, and isolated Host route checks for health, the bundled snapshot, the stylesheet, and state read/write (without touching real user state). The 0.4 interface was not clicked through in this pass. Verified on 2026-12-25 with macOS and DSH 0.3.0-rc.5 (desktop profile): week/month heatmap views and their baseline cache, and watchlist drag ordering (the insertion line centered in the gap between cards, persisted after drop). Verified on 2026-12-15 with macOS and DSH 0.3.0-rc.2 (plugin load, sidebar entry, 31/131/5581 heatmap, adding 600519 to the watchlist with its intraday chart, recording a portfolio trade, 15-second intraday refresh, state persistence, and the map detail card). The earlier 0.2.0 release was verified on 2026-11-27 with DSH 0.2.2-rc.5. K-line data was not re-verified on 2026-12-15 because Tencent's endpoint returned HTTP 501 (WAF); Windows is untested. Not investment advice.

## Development

```bash
npm run build   # src/*.js + lib/app.css -> client.js
npm run check
```

MIT.
