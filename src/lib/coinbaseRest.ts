import { timeframeInSeconds, type CoinbaseCandle, type Timeframe, type TradingPair } from '../types/market'

const COINBASE_REST_URL = 'https://api.exchange.coinbase.com/products'

type FetchCandlesParams = {
  symbol: TradingPair
  interval: Timeframe
  endTime?: number
  limit?: number
}

export async function fetchCandles({
  symbol,
  interval,
  endTime,
  limit = 240,
}: FetchCandlesParams): Promise<CoinbaseCandle[]> {
  const granularity = timeframeInSeconds[interval]
  const searchParams = new URLSearchParams({
    granularity: String(granularity),
  })

  if (endTime) {
    const endDate = new Date(endTime * 1000)
    const startDate = new Date((endTime - granularity * limit) * 1000)

    searchParams.set('start', startDate.toISOString())
    searchParams.set('end', endDate.toISOString())
  }

  const response = await fetch(`${COINBASE_REST_URL}/${symbol}/candles?${searchParams.toString()}`, {
    headers: {
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`Coinbase request failed with status ${response.status}`)
  }

  const contentType = response.headers.get('content-type') ?? ''

  if (!contentType.includes('application/json')) {
    const snippet = (await response.text()).slice(0, 80)
    throw new Error(`Expected JSON market data but received: ${snippet}`)
  }

  const payload = (await response.json()) as CoinbaseCandle[]

  if (!Array.isArray(payload)) {
    throw new Error('Unexpected Coinbase response payload')
  }

  return payload
}
