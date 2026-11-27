# stock flick — A-share industry heatmap for DeepSeek Harness

A DSH plugin that opens from the sidebar: **industry heatmap + watchlist + portfolio** for mainland China A-shares.

![Industry heatmap](docs/screenshots/1-map.png)

## What it does

- **Heatmap** — 31 Shenwan level-1 sectors → 131 level-2 industries → 5,581 stocks in two nested treemap layers. Area by float cap / total cap / turnover, Finviz-style red-up/green-down coloring, gold outline and gold seams on hover, a cursor-following detail card with an intraday spark, and a 131-industry multi-select filter.
- **Watchlist** — up to 20 codes; cards with price, change, volume, PE and a 30-day spark; detail view with 1/3/5-day intraday charts (the 1-day axis scales to the elapsed session so early-morning data fills the width) and daily/weekly/monthly candles (prices to 3 decimals), crosshair readouts, and rule-based trend analysis (MA5/10/20/60, RSI14, MACD, ATR14, 20-day annualized volatility, 20/60-day returns, volume ratio, support/resistance, score and signals — ported from `dsh-dingpan`, MIT). No AI, no advice.
- **Portfolio** — inline shares/cost editing, 3-decimal prices (e.g. 36.208) and free-form decimal entry, weighted-average cost, realized P&L, editable trade ledger with replay, and a daily portfolio P&L curve.
- **Alerts** — price or percent thresholds, checked every 15 seconds while the plugin page is open, with a 30-minute cooldown.
- **Data** — export/import JSON from the `⋯` menu.

## Install

Requires **DSH ≥ 0.2.2-rc.5**.

```bash
dsh plugin --profile web add dsh-stock-flick
```

Reload the profile, then click **stock flick** in the sidebar. For a local checkout:

```bash
dsh plugin --profile lab add /path/to/dsh-stock-flick
```

## Data and privacy

The Host half fetches Sina's Shenwan industry tree and constituents, Tencent batch quotes, Sina 1-minute bars (5 trading days) and Tencent forward-adjusted candles. The browser never calls the quote sites directly. A bundled snapshot from the 2026-11-26 close keeps the map usable on first install or offline; it is replaced by live quotes within 15 seconds.

State lives in `~/.dsh/dsh-stock-flick/state.json`. No account or API key is needed. **The plugin's HTTP routes have no DSH access check**, so any other web page open in the same browser could call `/plugins/stock-flick/api/*`; do not expose the DSH web UI to the public internet without an authenticating proxy.

## Compatibility

Verified on 2026-11-27 with macOS, DSH 0.2.2-rc.5 and a `lab` profile created from the `web` template (Chrome, 1440 and 1280 widths). Intraday rolling refresh was not re-verified during trading hours; Windows and other DSH versions are untested. Not investment advice.

## Development

```bash
npm run build   # src/*.js + lib/app.css -> client.js
npm run check
```

MIT.
