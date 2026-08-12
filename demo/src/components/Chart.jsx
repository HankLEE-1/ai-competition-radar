import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

export default function Chart({ option, style, className }) {
  const ref = useRef(null)
  const chartRef = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    if (chartRef.current) {
      chartRef.current.dispose()
    }
    chartRef.current = echarts.init(ref.current)
    chartRef.current.setOption(option)

    const handleResize = () => chartRef.current && chartRef.current.resize()
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      if (chartRef.current) chartRef.current.dispose()
    }
  }, [option])

  return <div ref={ref} style={{ width: '100%', height: '300px', ...style }} className={className} />
}
