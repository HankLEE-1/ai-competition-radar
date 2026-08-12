# AI 竞策雷达 · Demo

> 跨境电商 AI 决策智能体 · 黑客松初赛演示版
> 团队：竞策雷达

## 📦 项目简介

本 Demo 演示 AI 竞策雷达的 5 大核心功能，使用 React + Vite + Tailwind + ECharts 构建，纯前端 + Mock 数据，开箱即用。

## 🚀 快速启动

### 方式一：本地启动（推荐）

```bash
# 1. 进入 demo 目录
cd demo

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 浏览器访问
# http://localhost:3000
```

### 方式二：构建后预览

```bash
cd demo
npm install
npm run build
npm run preview
# 访问 http://localhost:4173
```

### 方式三：Docker 启动（可选）

```bash
cd demo
docker build -t ai-competition-radar .
docker run -p 3000:80 ai-competition-radar
```

## 🎯 Demo 功能演示

启动后通过左侧导航栏切换 5 个页面：

| 页面 | 对应方案核心功能 | 演示内容 |
| --- | --- | --- |
| **📊 总览 Dashboard** | 整体方案 | 关键指标 + AI 早报 + 30 天价格/BSR 趋势 + 竞品列表 |
| **🕒 竞品策略时间线** | 核心功能 ① AI 竞争策略分析 | Anker 622 完整事件时间线 + AI 策略结论 + 下一步预测 |
| **🎯 AI 决策建议** | 核心功能 ② AI 决策建议 | 5 条决策建议（定价/广告/Listing/补货/新品）+ 证据链 + 置信度 + 采纳执行 |
| **💬 评论挖掘** | 核心功能 ④ AI 卖点发现与竞争力分析 | 评分分布 + 雷达对比 + 痛点 Top 3 + 卖点 Top 4 + 差距分析 |
| **💎 新品机会** | 核心功能 ③ AI 新品机会发现 | 3 个新品机会卡片（机会分/价格带/搜索量/立项理由/功能配置） |

## 🎨 技术栈

- **React 18** + **Vite 5** — 前端框架与构建工具
- **Tailwind CSS 3** — 原子化 CSS
- **ECharts 5** — 图表可视化
- **React Router 6** — 路由

## 📁 项目结构

```
demo/
├── public/
│   └── favicon.svg          # 站点图标（雷达 SVG）
├── src/
│   ├── components/
│   │   └── Chart.jsx        # ECharts 通用封装
│   ├── data/
│   │   └── mockData.js      # 所有演示数据（竞品/时间线/决策/评论/机会）
│   ├── pages/
│   │   ├── Dashboard.jsx    # 总览页
│   │   ├── Timeline.jsx     # 竞品策略时间线
│   │   ├── Decisions.jsx    # AI 决策建议
│   │   ├── Reviews.jsx      # 评论挖掘
│   │   └── Opportunities.jsx # 新品机会
│   ├── App.jsx              # 应用根（含侧边栏）
│   ├── main.jsx             # 入口
│   └── index.css            # 全局样式 + Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── Dockerfile               # 容器化部署
└── README.md
```

## 📝 演示数据说明

所有数据均为模拟数据，基于真实跨境电商场景构造：

- **竞品**：以"磁吸充电宝"品类为例，模拟 Anker 622、INIU 10K、Belkin 三个真实竞品
- **时间线**：还原 2026-07-01 ~ 07-09 的"低价冲榜 → 提价回收"策略路径
- **决策建议**：5 条覆盖定价/广告/Listing/补货/新品五类典型场景
- **评论挖掘**：8,543 条评论（5 星 5210 / 4 星 1820 / ...）
- **新品机会**：3 个机会卡片，含机会分、价格带、立项理由

## 🔗 与方案的对应关系

本 Demo 演示的是参赛方案「AI 竞策雷达」的前端可视化部分，对应方案文档：
- `方案概述.md` — 5 大核心功能
- `技术方案.md` — 多 Agent 协同架构
- `architecture.svg` — 系统架构图
- `workflow.svg` — Agent 工作流图

## 📄 License

MIT — 仅用于 AI+跨境黑客松巅峰赛演示用途。

---

**团队**：竞策雷达 · 队长：王滋帆 · 2026-08
