import { useState } from 'react'
import { decisions } from '../data/mockData.js'

const priorityColors = {
  '高': 'badge-red',
  '中': 'badge-yellow',
  '低': 'badge-blue',
}

const categoryIcons = {
  '定价': '💰',
  '广告': '📢',
  'Listing': '📝',
  '补货': '📦',
  '新品': '🆕',
}

export default function Decisions() {
  const [executed, setExecuted] = useState({})
  const [filter, setFilter] = useState('all')

  const filtered = filter === 'all' ? decisions : decisions.filter(d => d.priority === filter)

  const toggleExec = (id) => {
    setExecuted(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div>
      <div className="mb-6 flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">AI 决策建议</h1>
          <p className="text-slate-500 text-sm mt-1">基于多维信号 AI 推理，每条建议附带证据链与置信度</p>
        </div>
        <div className="flex gap-2">
          {['all', '高', '中', '低'].map(p => (
            <button
              key={p}
              onClick={() => setFilter(p)}
              className={`px-3 py-1.5 rounded-lg text-sm border transition ${
                filter === p
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {p === 'all' ? '全部' : `${p}优先级`}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filtered.map(d => (
          <div key={d.id} className={`card p-5 ${executed[d.id] ? 'opacity-60' : ''}`}>
            <div className="flex items-start gap-4">
              {/* 左侧图标 */}
              <div className="w-12 h-12 rounded-lg bg-brand-50 flex items-center justify-center text-2xl flex-shrink-0">
                {categoryIcons[d.category]}
              </div>

              {/* 中间内容 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`badge ${priorityColors[d.priority]}`}>{d.priority}优先级</span>
                  <span className="badge badge-purple">{d.category}</span>
                  <span className="text-xs text-slate-500 font-mono">#{d.id}</span>
                  {executed[d.id] && <span className="badge badge-green">✓ 已采纳</span>}
                </div>
                <h3 className="font-semibold text-slate-800 text-lg">{d.title}</h3>
                <div className="text-sm text-brand-700 mt-1 font-medium">建议动作：{d.action}</div>

                <div className="mt-3 grid grid-cols-3 gap-4">
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="text-xs text-slate-500 mb-1">🤖 AI 推理依据</div>
                    <div className="text-sm text-slate-700">{d.reasoning}</div>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="text-xs text-slate-500 mb-1">📊 证据链</div>
                    <ul className="text-xs text-slate-700 space-y-1">
                      {d.evidence.map((e, i) => (
                        <li key={i} className="flex items-start gap-1">
                          <span className="text-brand-500 mt-0.5">•</span>
                          <span>{e}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-3">
                    <div className="text-xs text-slate-500 mb-1">📈 预期效果</div>
                    <div className="text-sm text-green-700 font-medium">{d.expectedImpact}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xs text-slate-500">置信度</span>
                      <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-brand-400 to-brand-700" style={{width: `${d.confidence*100}%`}} />
                      </div>
                      <span className="text-xs font-medium text-slate-700">{Math.round(d.confidence*100)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 右侧操作 */}
              <div className="flex flex-col gap-2 flex-shrink-0">
                <button
                  onClick={() => toggleExec(d.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    executed[d.id]
                      ? 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      : 'bg-brand-600 text-white hover:bg-brand-700'
                  }`}
                >
                  {executed[d.id] ? '撤销' : '采纳执行'}
                </button>
                <button className="px-4 py-2 rounded-lg text-sm border border-slate-300 text-slate-700 hover:bg-slate-50">
                  查看详情
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 card p-4 bg-gradient-to-r from-slate-50 to-slate-100">
        <div className="flex items-center gap-3">
          <span className="text-2xl">💡</span>
          <div className="text-sm text-slate-700">
            <b>设计原则：</b>可解释 · 可干预 · 可回滚 — 所有 AI 建议均附带证据链与置信度，
            低置信度（&lt; 60%）的建议将进入"待人工确认"队列，不会自动执行。
          </div>
        </div>
      </div>
    </div>
  )
}
