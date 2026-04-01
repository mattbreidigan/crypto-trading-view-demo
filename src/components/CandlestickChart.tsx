import { useEffect, useRef } from 'react'
import {
  CandlestickSeries,
  ColorType,
  createChart,
  type CandlestickData,
  type IChartApi,
  type LogicalRange,
  type ISeriesApi,
} from 'lightweight-charts'

type CandlestickChartProps = {
  data: CandlestickData[]
  chartKey: string
  onRequestMore?: (oldestTime: number) => void
}

function CandlestickChart({ data, chartKey, onRequestMore }: CandlestickChartProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const chartRef = useRef<IChartApi | null>(null)
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null)
  const oldestTimeRef = useRef<number | null>(null)
  const lastRequestRef = useRef<number | null>(null)
  const onRequestMoreRef = useRef(onRequestMore)

  useEffect(() => {
    onRequestMoreRef.current = onRequestMore
  }, [onRequestMore])

  useEffect(() => {
    const container = containerRef.current

    if (!container) {
      return
    }

    const chart = createChart(container, {
      autoSize: true,
      layout: {
        background: {
          color: '#0a1424',
          type: ColorType.Solid,
        },
        textColor: '#90a5cb',
      },
      grid: {
        horzLines: {
          color: 'rgba(144, 165, 203, 0.08)',
        },
        vertLines: {
          color: 'rgba(144, 165, 203, 0.08)',
        },
      },
      crosshair: {
        vertLine: {
          color: 'rgba(136, 177, 255, 0.4)',
        },
        horzLine: {
          color: 'rgba(136, 177, 255, 0.4)',
        },
      },
      rightPriceScale: {
        borderColor: 'rgba(144, 165, 203, 0.16)',
      },
      timeScale: {
        borderColor: 'rgba(144, 165, 203, 0.16)',
        timeVisible: true,
        secondsVisible: false,
      },
      localization: {
        locale: 'en-US',
      },
    })

    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#41c375',
      downColor: '#f25252',
      borderVisible: false,
      wickUpColor: '#41c375',
      wickDownColor: '#f25252',
      priceLineVisible: false,
      lastValueVisible: true,
    })

    chartRef.current = chart
    seriesRef.current = candlestickSeries
    chart.timeScale().subscribeVisibleLogicalRangeChange((range: LogicalRange | null) => {
      if (!range || !onRequestMoreRef.current || oldestTimeRef.current === null) {
        return
      }

      if (range.from < 20 && lastRequestRef.current !== oldestTimeRef.current) {
        lastRequestRef.current = oldestTimeRef.current
        onRequestMoreRef.current(oldestTimeRef.current)
      }
    })

    return () => {
      chart.remove()
      chartRef.current = null
      seriesRef.current = null
    }
  }, [chartKey])

  useEffect(() => {
    if (!seriesRef.current || !chartRef.current) {
      return
    }

    oldestTimeRef.current = typeof data[0]?.time === 'number' ? data[0].time : null
    seriesRef.current.setData(data)

    if (data.length > 0 && lastRequestRef.current === null) {
      chartRef.current.timeScale().fitContent()
    }
  }, [data])

  return <div className="chart-canvas" ref={containerRef} />
}

export default CandlestickChart
