import { opportunities } from '../data/mockData.js'

const scoreColors = (score) => {
  if (score >= 85) return 'bg-green-100 text-green-700 border-green-300'
  if (score >= 75) return 'bg-yellow-100 text-yellow-700 border-yellow-300'
  return 'bg-slate-100 text-slate-700 border-slate-300'
}

export default function Opportunities() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">新品机会发现</h1>
        <p className="text-slate-500 text-sm mt-1">AI 扫描市场竞争格局 + 消费者真实需求，识别蓝海品类与价格空白</p>
      </div>

      {/* 输入区（模拟） */}
      <div className="card p-5 mb-6 bg-gradient-to-r from-brand-50 to-purple-50 border-brand-200">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl">🔍</span>
          <div>
            <div className="font-semibold text-brand-800">AI 机会扫描 · 输入参数</div>
            <div className="text-xs text-slate-600">基于您输入的品类方向，AI 自动扫描全市场机会</div>
          </div>
        </div>
        <div className="grid grid-cols-4 gap-3 text-sm">
          <div className="bg-white rounded-lg p-3">
            <div className="text-xs text-slate-500 mb-1">产品类型</div>
            <div className="font-medium">磁吸充电宝 / 充电配件</div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="text-xs text-slate-500 mb-1">目标市场</div>
            <div className="font-medium">Amazon US</div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="text-xs text-slate-500 mb-1">目标售价</div>
            <div className="font-medium">$30 - $75</div>
          </div>
          <div className="bg-white rounded-lg p-3">
            <div className="text-xs text-slate-500 mb-1">扫描范围</div>
            <div className="font-medium">Top 200 BSR + 评论 1.2 万条</div>
          </div>
        </div>
      </div>

      {/* 机会卡片 */}
      <div className="space-y-4">
        {opportunities.map(op => (
          <div key={op.id} className="card p-5 card-hover">
            <div className="flex items-start gap-4">
              {/* 评分 */}
              <div className={`flex-shrink-0 w-20 h-20 rounded-xl border-2 ${scoreColors(op.opportunityScore)} flex flex-col items-center justify-center`}>
                <div className="text-xs">机会分</div>
                <div className="text-2xl font-bold">{op.opportunityScore}</div>
              </div>

              {/* 主体 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-xs text-slate-500 font-mono">#{op.id}</span>
                  <span className="badge badge-purple">{op.category}</span>
                  <span className={`badge ${op.demand === '高' ? 'badge-green' : 'badge-yellow'}`}>需求 {op.demand}</span>
                  <span className={`badge ${op.competition === '低' ? 'badge-green' : op.competition === '中' ? 'badge-yellow' : 'badge-red'}`}>竞争 {op.competition}</span>
                </div>
                <h3 className="font-bold text-slate-800 text-lg">{op.name}</h3>

                <div className="grid grid-cols-4 gap-3 mt-3 text-sm">
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="text-xs text-slate-500">目标价格带</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{op.priceRange}</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="text-xs text-slate-500">月搜索量</div>
                    <div className="font-semibold text-slate-800 mt-0.5">{op.monthlySearch.toLocaleString()}</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="text-xs text-slate-500">搜索趋势</div>
                    <div className="font-semibold text-green-600 mt-0.5">{op.searchTrend}</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="text-xs text-slate-500">主要竞品</div>
                    <div className="text-xs text-slate-700 mt-0.5">{op.topCompetitors.join(', ')}</div>
                  </div>
                </div>

                <div className="mt-3 bg-brand-50 border-l-4 border-brand-500 pl-3 py-2 rounded-r-lg">
                  <div className="text-xs text-slate-500 mb-1">🤖 AI 立项理由</div>
                  <div className="text-sm text-slate-700">{op.rationale}</div>
                </div>

                <div className="mt-3">
                  <div className="text-xs text-slate-500 mb-1">🎯 解决的核心痛点</div>
                  <div className="flex flex-wrap gap-2">
                    {op.painPointsAddressed.map((p, i) => (
                      <span key={i} className="badge badge-red">{p}</span>
                    ))}
                  </div>
                </div>

                <div className="mt-3">
                  <div className="text-xs text-slate-500 mb-1">📋 建议功能配置</div>
                  <div className="flex flex-wrap gap-2">
                    {op.recommendedFeatures.map((f, i) => (
                      <span key={i} className="badge badge-blue">✓ {f}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 操作 */}
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button className="btn-primary text-sm">立项开发</button>
                <button className="btn-ghost text-sm">导出报告</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 card p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🚀</span>
          <div className="text-sm text-slate-700">
            <b>建议优先级：</b>OP001 (机会分 92) 立即立项 → OP002 (机会分 85) Q4 启动调研 → OP003 (机会分 78) 作为产品线延伸储备。
            所有结论均基于真实评论挖掘 + 竞品价格带分析，可点击"导出报告"获取完整立项材料。
          </div>
        </div>
      </div>
    </div>
  )
}
