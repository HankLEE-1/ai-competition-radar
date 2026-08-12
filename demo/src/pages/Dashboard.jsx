import { competitors, systemStats, priceTrend30d, bsrTrend30d } from '../data/mockData.js'
import Chart from '../components/Chart.jsx'

export default function Dashboard() {
  const stats = [
    { label: '监控 SKU 数', value: systemStats.monitoredSkus, icon: '📦', color: 'bg-blue-50 text-blue-600' },
    { label: '今日 AI 报告', value: systemStats.dailyReports, icon: '📋', color: 'bg-purple-50 text-purple-600' },
    { label: '今日预警', value: systemStats.alertsToday, icon: '⚠️', color: 'bg-yellow-50 text-yellow-600' },
    { label: '平均响应（分钟）', value: systemStats.avgResponseMin, icon: '⚡', color: 'bg-green-50 text-green-600' },
  ]

  const priceOption = {
    tooltip: { trigger: 'axis' },
    legend: { data: priceTrend30d.series.map(s => s.name), bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '5%', containLabel: true },
    xAxis: { type: 'category', data: priceTrend30d.dates, axisLabel: { fontSize: 10 } },
    yAxis: { type: 'value', name: '价格 ($)' },
    series: priceTrend30d.series.map((s, i) => ({
      name: s.name,
      type: 'line',
      data: s.data,
      smooth: true,
      symbol: 'none',
      lineStyle: { width: 2 },
      itemStyle: { color: ['#7c3aed', '#10b981', '#f59e0b'][i] },
    })),
  }

  const bsrOption = {
    tooltip: { trigger: 'axis' },
    legend: { data: bsrTrend30d.series.map(s => s.name), bottom: 0 },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '5%', containLabel: true },
    xAxis: { type: 'category', data: bsrTrend30d.dates, axisLabel: { fontSize: 10 } },
    yAxis: { type: 'value', name: 'BSR 排名', inverse: true },
    series: bsrTrend30d.series.map((s, i) => ({
      name: s.name,
      type: 'line',
      data: s.data,
      smooth: true,
      symbol: 'none',
      lineStyle: { width: 2 },
      itemStyle: { color: ['#7c3aed', '#10b981'][i] },
    })),
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">总览 Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">AI 竞策雷达 · 跨境电商决策智能体 · 2026-08-12 早报</p>
      </div>

      {/* 关键指标 */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {stats.map(s => (
          <div key={s.label} className="card p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-slate-500">{s.label}</div>
                <div className="text-2xl font-bold text-slate-800 mt-1">{s.value}</div>
              </div>
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl ${s.color}`}>
                {s.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 系统提示横幅 */}
      <div className="card p-4 mb-6 bg-gradient-to-r from-brand-50 to-purple-50 border-brand-200">
        <div className="flex items-start gap-3">
          <span className="text-2xl">🤖</span>
          <div className="flex-1">
            <div className="font-semibold text-brand-800">AI 早报 · 2026-08-12</div>
            <p className="text-sm text-slate-700 mt-1">
              过去 24 小时检测到 <b>8 起关键事件</b>，其中 Anker 622 完成"低价冲榜 → 提价回收"策略路径，INIU 10K 库存告急（剩 12 天）。
              已生成 <b>5 条决策建议</b>，<b>2 条高优先级</b>待您确认。
            </p>
            <div className="mt-2 flex gap-2">
              <a href="/decisions" className="btn-primary text-sm">查看决策建议 →</a>
              <a href="/timeline" className="btn-ghost text-sm">查看时间线</a>
            </div>
          </div>
        </div>
      </div>

      {/* 图表区 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="card p-5">
          <h3 className="font-semibold text-slate-800 mb-3">📊 30 天价格趋势对比</h3>
          <Chart option={priceOption} />
        </div>
        <div className="card p-5">
          <h3 className="font-semibold text-slate-800 mb-3">📈 30 天 BSR 排名变化</h3>
          <Chart option={bsrOption} />
        </div>
      </div>

      {/* 竞品列表 */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-800">🎯 监控中的竞品</h3>
          <span className="text-xs text-slate-500">数据更新于 2 分钟前</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-200">
                <th className="py-2 px-3 font-medium">竞品</th>
                <th className="py-2 px-3 font-medium">ASIN</th>
                <th className="py-2 px-3 font-medium">价格</th>
                <th className="py-2 px-3 font-medium">BSR</th>
                <th className="py-2 px-3 font-medium">评分/评论</th>
                <th className="py-2 px-3 font-medium">变化</th>
                <th className="py-2 px-3 font-medium">AI 识别策略</th>
                <th className="py-2 px-3 font-medium">置信度</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map(c => (
                <tr key={c.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 px-3">
                    <div className="font-medium text-slate-800">{c.name}</div>
                    <div className="text-xs text-slate-500">{c.brand}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-600 font-mono text-xs">{c.asin}</td>
                  <td className="py-3 px-3 font-medium">${c.price}</td>
                  <td className="py-3 px-3">#{c.bsr}</td>
                  <td className="py-3 px-3">
                    <span className="text-yellow-500">★</span> {c.rating}
                    <span className="text-slate-400 text-xs ml-1">({c.reviews.toLocaleString()})</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={c.trend === 'up' ? 'text-red-600' : c.trend === 'down' ? 'text-green-600' : 'text-slate-500'}>
                      {c.trend === 'up' ? '↑' : c.trend === 'down' ? '↓' : '→'} {c.change}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`badge ${
                      c.strategy === '冲榜' ? 'badge-red' :
                      c.strategy === '清库存' ? 'badge-yellow' :
                      'badge-blue'
                    }`}>{c.strategy}</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-500 rounded-full" style={{width: `${c.confidence*100}%`}} />
                      </div>
                      <span className="text-xs text-slate-600">{Math.round(c.confidence*100)}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
