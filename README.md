# Web Developer Needed - TradingView-Style Prototype

Prepared by Matt as a focused demo build for the client opportunity.

A lightweight TradingView-style crypto chart prototype built with React, TypeScript, Vite, and `lightweight-charts`.

## Features

- Interactive candlestick chart
- Pair switching for `BTC-USD`, `ETH-USD`, and `SOL-USD`
- Timeframe switching for `1m`, `5m`, `1h`, and `1d`
- Historical candle loading from Coinbase
- Near real-time polling updates for the latest candles
- Incremental backfill when exploring older history

## Tech Stack

- React
- TypeScript
- Vite
- Lightweight Charts
- Coinbase Exchange public market data

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deployment

This app is ready to deploy on Vercel as a static frontend:

```bash
vercel
```
