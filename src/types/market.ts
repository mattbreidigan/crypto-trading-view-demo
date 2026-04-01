export const tradingPairs = ['BTC-USD', 'ETH-USD', 'SOL-USD'] as const
export const timeframes = ['1m', '5m', '1h', '1d'] as const
export const timeframeInSeconds = {
  '1m': 60,
  '5m': 300,
  '1h': 3600,
  '1d': 86400,
} as const

export type TradingPair = (typeof tradingPairs)[number]
export type Timeframe = (typeof timeframes)[number]

export type CoinbaseCandle = [
  number,
  number,
  number,
  number,
  number,
  number,
]
