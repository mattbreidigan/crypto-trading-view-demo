import { useCallback, useEffect, useState } from 'react'
import type { CandlestickData } from 'lightweight-charts'

import CandlestickChart from './components/CandlestickChart'
import { toCandlestickData } from './lib/chartAdapters'
import { fetchCandles } from './lib/coinbaseRest'
import { timeframes, tradingPairs, type Timeframe, type TradingPair } from './types/market'

const LIVE_POLL_MS = 5000

type LiveStatus = 'Connecting' | 'Live' | 'Reconnecting' | 'Feed error'

function liveStatusClassName(status: LiveStatus): string {
  switch (status) {
    case 'Live':
      return 'status-pill status-live'
    case 'Feed error':
      return 'status-pill status-error'
    default:
      return 'status-pill status-pending'
  }
}

function App() {
  const [selectedPair, setSelectedPair] = useState<TradingPair>(tradingPairs[0])
  const [selectedTimeframe, setSelectedTimeframe] = useState<Timeframe>(timeframes[0])
  const [candles, setCandles] = useState<CandlestickData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [liveStatus, setLiveStatus] = useState<LiveStatus>('Connecting')

  useEffect(() => {
    let isCancelled = false

    async function loadCandles() {
      try {
        setIsLoading(true)
        setErrorMessage(null)

        const response = await fetchCandles({
          symbol: selectedPair,
          interval: selectedTimeframe,
        })

        if (isCancelled) {
          return
        }

        setCandles(toCandlestickData(response))
        setLiveStatus('Connecting')
      } catch (error) {
        if (isCancelled) {
          return
        }

        setErrorMessage(error instanceof Error ? error.message : 'Unable to load market data')
        setLiveStatus('Feed error')
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadCandles()

    return () => {
      isCancelled = true
    }
  }, [selectedPair, selectedTimeframe])

  useEffect(() => {
    if (isLoading || errorMessage) {
      return
    }

    let isCancelled = false

    async function pollLatestCandles() {
      try {
        setLiveStatus((currentStatus) => (currentStatus === 'Live' ? 'Live' : 'Reconnecting'))

        const response = await fetchCandles({
          symbol: selectedPair,
          interval: selectedTimeframe,
          limit: 3,
        })

        if (isCancelled) {
          return
        }

        const latestCandles = toCandlestickData(response)

        if (latestCandles.length === 0) {
          return
        }

        setCandles((currentCandles) => {
          const byTime = new Map(currentCandles.map((candle) => [candle.time, candle]))

          for (const candle of latestCandles) {
            byTime.set(candle.time, candle)
          }

          return [...byTime.values()].sort((left, right) => Number(left.time) - Number(right.time))
        })

        setLiveStatus('Live')
      } catch {
        if (!isCancelled) {
          setLiveStatus('Feed error')
        }
      }
    }

    void pollLatestCandles()
    const intervalId = window.setInterval(() => {
      void pollLatestCandles()
    }, LIVE_POLL_MS)

    return () => {
      isCancelled = true
      window.clearInterval(intervalId)
    }
  }, [errorMessage, isLoading, selectedPair, selectedTimeframe])

  const loadMoreCandles = useCallback(
    async (oldestTime: number) => {
      if (isLoading || isLoadingMore) {
        return
      }

      try {
        setIsLoadingMore(true)

        const response = await fetchCandles({
          symbol: selectedPair,
          interval: selectedTimeframe,
          endTime: oldestTime - 1,
        })

        const nextCandles = toCandlestickData(response)

        if (nextCandles.length === 0) {
          return
        }

        setCandles((currentCandles) => {
          const existingTimes = new Set(currentCandles.map((candle) => candle.time))
          const merged = [...nextCandles.filter((candle) => !existingTimes.has(candle.time)), ...currentCandles]

          return merged.sort((left, right) => Number(left.time) - Number(right.time))
        })
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Unable to load more market data')
      } finally {
        setIsLoadingMore(false)
      }
    },
    [isLoading, isLoadingMore, selectedPair, selectedTimeframe],
  )

  return (
    <main className="app-shell">
      <section className="dashboard">
        <section className="topbar" aria-label="Demo header">
          <div className="topbar-copy">
            <p className="eyebrow">Prepared by Matt</p>
            <h1>Web Developer Needed - TradingView-Style Prototype</h1>
          </div>
          <div className={liveStatusClassName(liveStatus)}>{liveStatus}</div>
        </section>

        <section className="control-bar" aria-label="Chart controls">
          <div className="control-group">
            <span className="control-label">Pair</span>
            <div className="chip-row">
              {tradingPairs.map((pair) => (
                <button
                  key={pair}
                  className={`chip ${pair === selectedPair ? 'chip-active' : ''}`}
                  type="button"
                  onClick={() => setSelectedPair(pair)}
                >
                  {pair}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">Timeframe</span>
            <div className="chip-row">
              {timeframes.map((timeframe) => (
                <button
                  key={timeframe}
                  className={`chip ${timeframe === selectedTimeframe ? 'chip-active' : ''}`}
                  type="button"
                  onClick={() => setSelectedTimeframe(timeframe)}
                >
                  {timeframe}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="chart-card" aria-label="Chart area">
          <div className="chart-card-header">
            <div>
              <p className="chart-label">{selectedPair.replace('-', ' / ')}</p>
              <h2>Live candlestick chart</h2>
            </div>
            <div className="chart-meta">
              <span className="meta-pill">Exchange: Coinbase</span>
              <span className="meta-pill">{selectedTimeframe} candles</span>
              <span className="meta-pill">{isLoading ? 'Loading history' : liveStatus}</span>
            </div>
          </div>

          <div className="chart-surface">
            {isLoading ? (
              <div className="chart-state">
                <p>Loading historical candles from Coinbase...</p>
              </div>
            ) : null}

            {!isLoading && errorMessage ? (
              <div className="chart-state chart-state-error">
                <p>{errorMessage}</p>
              </div>
            ) : null}

            {!isLoading && !errorMessage ? (
              <CandlestickChart
                key={`${selectedPair}-${selectedTimeframe}`}
                chartKey={`${selectedPair}-${selectedTimeframe}`}
                data={candles}
                onRequestMore={loadMoreCandles}
              />
            ) : null}

            {!isLoading && !errorMessage && isLoadingMore ? (
              <div className="loading-more-indicator">Loading older candles...</div>
            ) : null}
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
