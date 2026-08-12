import { timelineEvents, strategyInsight, competitors } from '../data/mockData.js'

const typeColors = {
  listing: 'bg-blue-100 text-blue-700',
  promotion: 'bg-red-100 text-red-700',
  review: 'bg-yellow-100 text-yellow-700',
  price: 'bg-green-100 text-green-700',
  bsr: 'bg-purple-100 text-purple-700',
}

const sigColors = {
  '高': 'border-l-red-500',
  '中': 'border-l-yellow-500',
  '低': 'border-l-slate-400',
}

export default function Timeline() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">竞品策略时间线</h1>
        <p className="text-slate-500 text-sm mt-1">AI 自动监控竞品五维变化，识别策略意图并预测下一步动作</p>
      </div>

      {/* 竞品选择 */}
      <div className="card p-4 mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-sm text-slate-500">分析对象：</span>
          {competitors.map(c => (
            <button
              key={c.id}
              className={`px-3 py-1.5 rounded-lg text-sm border transition ${
                c.id === 'C001'
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* 左：时间线 */}
        <div className="col-span-2">
          <div className="card p-6">
            <h3 className="font-semibold text-slate-800 mb-4">🕒 关键动作时间线（2026-07-01 ~ 07-09）</h3>
            <div className="relative pl-6">
              {/* 竖线 */}
              <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-slate-200"></div>

              {timelineEvents.map((ev, i) => (
                <div key={i} className={`relative mb-6 pl-6 border-l-4 ${sigColors[ev.significance]} bg-slate-50 rounded-r-lg p-4`}>
                  <div className="absolute -left-3 top-4 w-6 h-6 rounded-full bg-white border-2 border-brand-500 flex items-center justify-center text-xs">
                    {ev.icon}
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-slate-500 font-mono">{ev.date}</span>
                    <span className={`badge ${typeColors[ev.type]}`}>{ev.type}</span>
                    <span className={`badge ${ev.significance === '高' ? 'badge-red' : ev.significance === '中' ? 'badge-yellow' : 'badge-blue'}`}>{ev.significance}重要</span>
                  </div>
                  <div className="font-semibold text-slate-800">{ev.title}</div>
                  <div className="text-sm text-slate-600 mt-1">{ev.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 右：AI 结论 */}
        <div className="col-span-1">
          <div className="card p-6 mb-4 bg-gradient-to-br from-brand-50 to-purple-50 border-brand-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🤖</span>
              <h3 className="font-semibold text-brand-800">AI 策略结论</h3>
            </div>

            <div className="mb-3">
              <div className="text-xs text-slate-500">识别策略</div>
              <div className="text-lg font-bold text-brand-700">{strategyInsight.strategyLabel}</div>
            </div>

            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-500">置信度</span>
                <span className="font-medium text-brand-700">{Math.round(strategyInsight.confidence*100)}%</span>
              </div>
              <div className="w-full h-2 bg-white rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-brand-400 to-brand-700" style={{width: `${strategyInsight.confidence*100}%`}} />
              </div>
            </div>

            <div className="text-sm text-slate-700 leading-relaxed bg-white/60 p-3 rounded-lg">
              {strategyInsight.conclusion}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="font-semibold text-slate-800 mb-3">🔮 下一步动作预测</h3>
            <div className="space-y-3">
              {strategyInsight.nextActions.map((a, i) => (
                <div key={i} className="border-l-2 border-brand-300 pl-3">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-slate-800">{a.action}</span>
                    <span className="badge badge-purple ml-2">{Math.round(a.probability*100)}%</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{a.reason}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200">
              <div className="text-xs text-slate-400">
                💡 基于过去 90 天同类策略历史数据 + DeepSeek-R1 长链推理
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
