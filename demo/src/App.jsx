import { Routes, Route, NavLink } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Timeline from './pages/Timeline.jsx'
import Decisions from './pages/Decisions.jsx'
import Reviews from './pages/Reviews.jsx'
import Opportunities from './pages/Opportunities.jsx'

const navItems = [
  { to: '/', label: '总览', icon: '📊', end: true },
  { to: '/timeline', label: '竞品策略时间线', icon: '🕒' },
  { to: '/decisions', label: 'AI 决策建议', icon: '🎯' },
  { to: '/reviews', label: '评论挖掘', icon: '💬' },
  { to: '/opportunities', label: '新品机会', icon: '💎' },
]

export default function App() {
  return (
    <div className="min-h-screen flex">
      {/* 侧边栏 */}
      <aside className="w-60 bg-white border-r border-slate-200 flex flex-col fixed h-screen">
        <div className="px-5 py-5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white font-bold">雷</div>
            <div>
              <div className="font-bold text-slate-800">AI 竞策雷达</div>
              <div className="text-xs text-slate-500">跨境电商决策智能体</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({isActive}) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 font-medium'
                    : 'text-slate-600 hover:bg-slate-50'
                }`
              }
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-3 border-t border-slate-200 text-xs text-slate-400">
          <div>Demo v0.1 · 2026-08</div>
          <div className="mt-1">竞策雷达团队</div>
        </div>
      </aside>

      {/* 主内容 */}
      <main className="flex-1 ml-60 p-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/timeline" element={<Timeline />} />
          <Route path="/decisions" element={<Decisions />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/opportunities" element={<Opportunities />} />
        </Routes>
      </main>
    </div>
  )
}
