import type { CandlestickData, UTCTimestamp } from 'lightweight-charts'

import type { CoinbaseCandle } from '../types/market'

export function toCandlestickData(candles: CoinbaseCandle[]): CandlestickData[] {
  return [...candles]
    .sort((a, b) => a[0] - b[0])
    .map(([time, low, high, open, close]) => ({
      time: time as UTCTimestamp,
      open,
      high,
      low,
      close,
    }))
}
