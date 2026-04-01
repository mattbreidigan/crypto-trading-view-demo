# TradingView Demo Plan

## Goal

Build a polished TradingView-style crypto market demo that is narrow in scope, fast to ship, and strong enough to showcase for the job opportunity.

## Success Criteria

- Interactive candlestick chart
- Trading pair switching
- Timeframe switching for `1m`, `5m`, `1h`, `1d`
- Near real-time updates from a free crypto API
- Clean, responsive UI suitable for a demo
- Public deployment link

## Recommended Stack

- Frontend: React + TypeScript + Vite
- Charting: `lightweight-charts`
- Market data:
  - Historical candles: Binance REST API
  - Live updates: Binance WebSocket API
- Styling: Tailwind CSS or simple custom CSS
- Deployment: Vercel

## Scope

### In Scope

- Single-page web app
- Candlestick chart
- Pair selector with 3 to 5 crypto pairs
- Timeframe selector
- Live updating latest candle
- Loading, error, and reconnect states
- Responsive layout

### Out of Scope

- Authentication
- Orders or trading actions
- Backend services
- Technical indicators
- Drawing tools
- Portfolio/account features

## Delivery Plan

### Step 1: Project Setup

- Initialize React + TypeScript + Vite app
- Install charting and styling dependencies
- Set up a clean source structure

### Step 2: App Shell

- Create page layout
- Add header and control bar
- Add chart container placeholder

### Step 3: Historical Market Data

- Fetch candle data from Binance REST
- Normalize API response into chart format
- Render initial candlestick series

### Step 4: Timeframe Switching

- Add timeframe selector UI
- Reload chart data when timeframe changes
- Keep loading state smooth

### Step 5: Pair Switching

- Add trading pair selector
- Reload chart data when pair changes
- Preserve selected timeframe

### Step 6: Live Updates

- Subscribe to Binance WebSocket stream
- Update the in-progress candle in real time
- Reconnect cleanly on disconnect

### Step 7: UI Polish

- Improve spacing, typography, and colors
- Add status indicator for live connection
- Make layout work on desktop and mobile

### Step 8: Deployment

- Deploy to Vercel
- Verify live functionality in production
- Prepare demo link for sharing
- Local deployment prep complete; publish is blocked only by Vercel login on this machine

## Suggested Initial Trading Pairs

- `BTCUSDT`
- `ETHUSDT`
- `SOLUSDT`

## Notes For Demo Positioning

- Optimize for speed and clarity over feature breadth
- Keep code modular enough to explain in an interview
- Mention production next steps separately instead of building them now

## Execution Order

- [x] Step 1: Project Setup
- [x] Step 2: App Shell
- [x] Step 3: Historical Market Data
- [x] Step 4: Timeframe Switching
- [x] Step 5: Pair Switching
- [x] Step 6: Live Updates
- [x] Step 7: UI Polish
- [ ] Step 8: Deployment
