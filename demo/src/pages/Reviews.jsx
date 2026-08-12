import { reviewInsights } from '../data/mockData.js'
import Chart from '../components/Chart.jsx'

export default function Reviews() {
  const r = reviewInsights

  const ratingOption = {
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { bottom: 0, left: 'center' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      center: ['50%', '45%'],
      label: { show: true, formatter: '{b}\n{d}%' },
      data: [
        { value: r.ratingDistribution[5], name: '5 星', itemStyle: { color: '#10b981' } },
        { value: r.ratingDistribution[4], name: '4 星', itemStyle: { color: '#84cc16' } },
        { value: r.ratingDistribution[3], name: '3 星', itemStyle: { color: '#facc15' } },
        { value: r.ratingDistribution[2], name: '2 星', itemStyle: { color: '#fb923c' } },
        { value: r.ratingDistribution[1], name: '1 星', itemStyle: { color: '#ef4444' } },
      ],
    }],
  }

  const compareOption = {
    tooltip: { trigger: 'axis' },
    legend: { data: ['我方产品', '竞品平均'], bottom: 0 },
    radar: {
      indicator: r.gapAnalysis.dimensions.map(d => ({ name: d.dimension, max: 10 })),
    },
    series: [{
      type: 'radar',
      data: [
        {
          value: r.gapAnalysis.dimensions.map(d => d.myScore),
          name: '我方产品',
          itemStyle: { color: '#7c3aed' },
          areaStyle: { opacity: 0.3 },
        },
        {
          value: r.gapAnalysis.dimensions.map(d => d.compScore),
          name: '竞品平均',
          itemStyle: { color: '#94a3b8' },
          areaStyle: { opacity: 0.2 },
        },
      ],
    }],
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">评论挖掘 & 竞争力分析</h1>
        <p className="text-slate-500 text-sm mt-1">挖掘评论中的高频痛点与真实卖点，对比 Top 竞品识别竞争力差距</p>
      </div>

      {/* 总览 */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <div className="text-sm text-slate-500">分析对象</div>
          <div className="font-bold text-slate-800 mt-1">{r.product}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-slate-500">评论总数</div>
          <div className="text-2xl font-bold text-slate-800 mt-1">{r.totalReviews.toLocaleString()}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-slate-500">痛点关键词</div>
          <div className="text-2xl font-bold text-red-600 mt-1">{r.topPainPoints.length}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-slate-500">卖点关键词</div>
          <div className="text-2xl font-bold text-green-600 mt-1">{r.topSellingPoints.length}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* 评分分布 */}
        <div className="card p-5">
          <h3 className="font-semibold text-slate-800 mb-3">⭐ 评分分布</h3>
          <Chart option={ratingOption} style={{ height: '280px' }} />
        </div>

        {/* 雷达对比 */}
        <div className="card p-5">
          <h3 className="font-semibold text-slate-800 mb-3">🎯 产品竞争力雷达</h3>
          <Chart option={compareOption} style={{ height: '280px' }} />
        </div>
      </div>

      {/* 痛点 */}
      <div className="card p-5 mb-6">
        <h3 className="font-semibold text-slate-800 mb-4">😤 高频痛点 Top 3（AI 聚类 + Embedding）</h3>
        <div className="space-y-3">
          {r.topPainPoints.map((p, i) => (
            <div key={i} className="border border-red-200 bg-red-50 rounded-lg p-4">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className="badge badge-red">痛点 #{i+1}</span>
                <span className="font-semibold text-slate-800">{p.keyword}</span>
                <span className="text-sm text-slate-600">{p.count} 条评论（{p.ratio}）</span>
              </div>
              <div className="text-sm text-slate-700 mb-2">
                <span className="text-slate-500">代表评论：</span>
                <span className="italic">"{p.representativeReviews[0]}"</span>
              </div>
              <div className="bg-white border-l-4 border-green-500 pl-3 py-2 text-sm">
                <span className="text-slate-500">💡 AI 改进建议：</span>
                <span className="font-medium text-green-700">{p.suggestion}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 卖点 */}
      <div className="card p-5 mb-6">
        <h3 className="font-semibold text-slate-800 mb-4">✨ 真实卖点 Top 4</h3>
        <div className="grid grid-cols-4 gap-3">
          {r.topSellingPoints.map((s, i) => (
            <div key={i} className="border border-green-200 bg-green-50 rounded-lg p-4">
              <div className="font-semibold text-green-800">{s.keyword}</div>
              <div className="text-2xl font-bold text-slate-800 mt-1">{s.ratio}</div>
              <div className="text-xs text-slate-500">{s.count} 条评论</div>
            </div>
          ))}
        </div>
      </div>

      {/* 差距分析 */}
      <div className="card p-5">
        <h3 className="font-semibold text-slate-800 mb-4">📊 竞争力差距分析</h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500 border-b border-slate-200">
              <th className="py-2 px-3 font-medium">维度</th>
              <th className="py-2 px-3 font-medium">我方</th>
              <th className="py-2 px-3 font-medium">竞品平均</th>
              <th className="py-2 px-3 font-medium">差距</th>
              <th className="py-2 px-3 font-medium">说明</th>
            </tr>
          </thead>
          <tbody>
            {r.gapAnalysis.dimensions.map((d, i) => (
              <tr key={i} className="border-b border-slate-100">
                <td className="py-3 px-3 font-medium">{d.dimension}</td>
                <td className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-500" style={{width: `${d.myScore*10}%`}} />
                    </div>
                    <span>{d.myScore}</span>
                  </div>
                </td>
                <td className="py-3 px-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-slate-400" style={{width: `${d.compScore*10}%`}} />
                    </div>
                    <span>{d.compScore}</span>
                  </div>
                </td>
                <td className="py-3 px-3">
                  <span className={`badge ${d.gap.startsWith('+') ? 'badge-green' : 'badge-red'}`}>{d.gap}</span>
                </td>
                <td className="py-3 px-3 text-slate-600">{d.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
