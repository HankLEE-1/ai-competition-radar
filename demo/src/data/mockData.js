// 竞品数据（模拟 Amazon / TikTok Shop 卖家场景）
export const competitors = [
  {
    id: 'C001',
    name: 'Anker 622 Magnetic Battery',
    asin: 'B0B7V1FQCZ',
    brand: 'Anker',
    category: 'Electronics > Power Banks',
    price: 49.99,
    bsr: 124,
    rating: 4.6,
    reviews: 8543,
    trend: 'up',
    change: '+2.3%',
    status: '监控中',
    strategy: '冲榜',
    confidence: 0.87,
  },
  {
    id: 'C002',
    name: 'INIU Power Bank 10000mAh',
    asin: 'B07YPV3123',
    brand: 'INIU',
    category: 'Electronics > Power Banks',
    price: 19.99,
    bsr: 386,
    rating: 4.5,
    reviews: 12834,
    trend: 'down',
    change: '-8.1%',
    status: '关注',
    strategy: '清库存',
    confidence: 0.72,
  },
  {
    id: 'C003',
    name: 'Belkin Boost Charge 10K',
    asin: 'B08M3G5QPT',
    brand: 'Belkin',
    category: 'Electronics > Power Banks',
    price: 29.99,
    bsr: 891,
    rating: 4.4,
    reviews: 3214,
    trend: 'flat',
    change: '+0.3%',
    status: '监控中',
    strategy: '测试定价',
    confidence: 0.61,
  },
]

// 竞品策略时间线（针对 Anker 622）
export const timelineEvents = [
  {
    date: '2026-07-01',
    type: 'listing',
    title: '修改产品标题',
    detail: '标题从"Anker 622 MagGo"改为"Anker 622 Magnetic Battery (MagSafe Compatible)"',
    icon: '✏️',
    significance: '中',
  },
  {
    date: '2026-07-03',
    type: 'promotion',
    title: '新增 20% Coupon',
    detail: '价格维持 $49.99，叠加 20% Coupon，实际成交价降至 $39.99（-20%）',
    icon: '🏷️',
    significance: '高',
  },
  {
    date: '2026-07-05',
    type: 'review',
    title: 'Review 增速激增',
    detail: '日新增 Review 23 条（基线日均 4 条，+475%），评分从 4.5 升至 4.6',
    icon: '⭐',
    significance: '高',
  },
  {
    date: '2026-07-07',
    type: 'price',
    title: 'Coupon 取消 + 提价',
    detail: 'Coupon 失效，价格回升至 $49.99，恢复原价销售',
    icon: '💰',
    significance: '高',
  },
  {
    date: '2026-07-09',
    type: 'bsr',
    title: 'BSR 排名进入 Top 200',
    detail: 'Electronics > Power Banks 类目 BSR 从 #543 升至 #124',
    icon: '📈',
    significance: '高',
  },
]

// AI 策略结论
export const strategyInsight = {
  competitor: 'Anker 622 Magnetic Battery',
  strategyLabel: '冲榜 → 提价回收利润',
  confidence: 0.87,
  conclusion: '竞品先通过优惠券 + 低价冲销量与排名，在 Review 积累后取消 Coupon 恢复利润。这是典型的"低价冲榜 → 排名提升 → 提价回收利润"策略路径，常见于品牌方在大促前抢占 BSR 排名。',
  nextActions: [
    { action: '维持当前高价', probability: 0.78, reason: 'Review 已积累，无需继续补贴' },
    { action: '增加站内广告预算', probability: 0.65, reason: '保住 BSR 排名，避免自然流量下滑' },
    { action: '7 天内不会再次降价', probability: 0.82, reason: '距离下次大促 Prime Day 还有 30 天' },
  ],
}

// AI 决策建议
export const decisions = [
  {
    id: 'D001',
    priority: '高',
    category: '定价',
    title: '不要立即跟价 Anker',
    action: '维持我方 $42.99 售价',
    confidence: 0.84,
    reasoning: 'Anker 已完成冲榜进入回收利润阶段，1 周内大概率不会再次降价。我方跟价反而会损害利润率，且无 Coupon 加持下价格战无意义。',
    expectedImpact: '利润率维持 32%，无降价损失',
    evidence: ['Anker BSR 已稳定 Top 200', 'Coupon 已取消 7 天', 'Review 增速回落至日均 6 条'],
  },
  {
    id: 'D002',
    priority: '高',
    category: '广告',
    title: '提高品牌词广告预算 +35%',
    action: 'Anker、INIU 品牌词竞价上调',
    confidence: 0.79,
    reasoning: '竞品取消 Coupon 后，自然流量将下降 15-25%，对其品牌词搜索的转化成本下降。我方应抢夺这部分"原 Anker 用户分流"流量。',
    expectedImpact: '广告 ROAS 预计从 3.2 提升至 4.1',
    evidence: ['Anker 自然流量预计下降 20%', '品牌词 CPC 当前 $0.85 历史低位', '我方 Listing 转化率 12.4%'],
  },
  {
    id: 'D003',
    priority: '中',
    category: 'Listing',
    title: '优化标题加入 MagSafe 关键词',
    action: '标题前 60 字符加入"MagSafe Compatible"',
    confidence: 0.72,
    reasoning: 'Anker 标题修改后排名上升明显，"MagSafe Compatible" 是该品类高搜索量词。我方当前标题未覆盖该词，错失约 8000+ 月搜索量。',
    expectedImpact: '自然流量预计增加 18%，月销量 +120 件',
    evidence: ['"MagSafe Compatible" 月搜索量 8200', 'Anker 修改标题后 BSR +319 位', '我方 Listing 转化率 12.4%'],
  },
  {
    id: 'D004',
    priority: '中',
    category: '补货',
    title: 'INIU 产品库存告急',
    action: '关注 INIU 断货窗口，准备抢占份额',
    confidence: 0.68,
    reasoning: 'INIU 库存按当前销量仅可维持 12 天，且近期降价 8% 加速出清，存在主动断货可能。建议 7 月 25 日前完成我方备货。',
    expectedImpact: '预计可承接 INIU 15-20% 份额',
    evidence: ['INIU 库存周转天数 12 天', 'INIU 7 月降价 8% 加速出清', 'INIU BSR 近 7 天下滑 47 位'],
  },
  {
    id: 'D005',
    priority: '低',
    category: '新品',
    title: '建议开发 10000mAh 磁吸款',
    action: '立项 10000mAh MagSafe 充电宝',
    confidence: 0.61,
    reasoning: 'Anker 622 (5000mAh) 销量爆发说明磁吸需求强烈，但用户差评集中在"容量小"。10000mAh 磁吸是空白价格带（$45-55）。',
    expectedImpact: '预计上市 3 个月月销 3000+ 件',
    evidence: ['Anker 622 差评 38% 提及"容量小"', '$45-55 价格带无磁吸竞品', '搜索量同比 +156%'],
  },
]

// 评论挖掘
export const reviewInsights = {
  product: 'Anker 622 Magnetic Battery',
  totalReviews: 8543,
  ratingDistribution: { 5: 5210, 4: 1820, 3: 712, 2: 412, 1: 389 },
  topPainPoints: [
    {
      keyword: '容量小',
      count: 1247,
      ratio: '14.6%',
      sentiment: '负面',
      representativeReviews: [
        '5000mAh 给 iPhone 15 Pro Max 充不满一次，希望出 10000mAh 版本',
        '容量太小，出门半天就用完了',
      ],
      suggestion: '开发 10000mAh 磁吸版本作为升级款',
    },
    {
      keyword: '充电慢',
      count: 683,
      ratio: '8.0%',
      sentiment: '负面',
      representativeReviews: [
        '7.5W 充电太慢，比有线充电慢一倍',
        '磁吸充电功率偏低，建议升级到 15W',
      ],
      suggestion: '升级到 15W MagSafe 协议，提升充电功率',
    },
    {
      keyword: '发热',
      count: 421,
      ratio: '4.9%',
      sentiment: '负面',
      representativeReviews: [
        '充电时手机明显发热，担心电池损耗',
      ],
      suggestion: '加入散热材料，优化热管理设计',
    },
  ],
  topSellingPoints: [
    { keyword: '磁吸稳固', count: 2104, ratio: '24.6%', sentiment: '正面' },
    { keyword: '便携小巧', count: 1832, ratio: '21.4%', sentiment: '正面' },
    { keyword: '外观好看', count: 1456, ratio: '17.0%', sentiment: '正面' },
    { keyword: '做工精良', count: 1289, ratio: '15.1%', sentiment: '正面' },
  ],
  gapAnalysis: {
    myProduct: '我方产品',
    competitors: ['Anker 622', 'INIU 10K', 'Belkin Boost'],
    dimensions: [
      { dimension: '容量', myScore: 7, compScore: 5, gap: '+2', note: '我方 10000mAh 优势明显' },
      { dimension: '充电功率', myScore: 5, compScore: 6, gap: '-1', note: 'Anker 7.5W，需升级到 15W' },
      { dimension: '外观设计', myScore: 6, compScore: 8, gap: '-2', note: 'Anker 设计感强，需迭代' },
      { dimension: '便携性', myScore: 5, compScore: 8, gap: '-3', note: '我方厚度 18mm，Anker 仅 12mm' },
      { dimension: '价格', myScore: 8, compScore: 5, gap: '+3', note: '$42.99 性价比优势' },
    ],
  },
}

// 新品机会
export const opportunities = [
  {
    id: 'OP001',
    name: '10000mAh MagSafe 磁吸充电宝',
    category: 'Electronics > Power Banks',
    opportunityScore: 92,
    demand: '高',
    competition: '低',
    priceRange: '$45 - $55',
    monthlySearch: 8200,
    searchTrend: '+156%',
    topCompetitors: ['无直接竞品'],
    painPointsAddressed: ['容量小（38% 差评）', '充电慢（8% 差评）'],
    rationale: 'Anker 622 (5000mAh) 销量爆发验证磁吸需求，但 38% 差评指向容量不足。10000mAh 磁吸在 $45-55 价格带无直接竞品，是典型蓝海。',
    recommendedFeatures: ['10000mAh 容量', '15W MagSafe 协议', '厚度控制在 14mm 以内', 'PD 20W 有线输出'],
  },
  {
    id: 'OP002',
    name: '三合一磁吸充电支架（手机+耳机+手表）',
    category: 'Electronics > Chargers',
    opportunityScore: 85,
    demand: '高',
    competition: '中',
    priceRange: '$55 - $75',
    monthlySearch: 12400,
    searchTrend: '+89%',
    topCompetitors: ['Belkin 3-in-1', 'Mophie 3-in-1'],
    painPointsAddressed: ['桌面充电繁琐', '多设备充电难'],
    rationale: '苹果生态用户增长 + 三合一搜索量持续上升，Belkin 售价 $99 留出价格空间。$55-75 中端价位空白明显。',
    recommendedFeatures: ['15W MagSafe', 'Watch 快充', 'AirPods 充电位', '折叠便携设计'],
  },
  {
    id: 'OP003',
    name: '磁吸充电宝带支架功能',
    category: 'Electronics > Power Banks',
    opportunityScore: 78,
    demand: '中',
    competition: '低',
    priceRange: '$35 - $45',
    monthlySearch: 5600,
    searchTrend: '+67%',
    topCompetitors: ['少量白牌产品'],
    painPointsAddressed: ['观看视频时无支架', '充电场景单一'],
    rationale: '当前磁吸充电宝均无支架功能，用户差评 5.2% 提及"看视频不便"。增加支架功能成本仅 +$1.2，售价可提升 $8-10。',
    recommendedFeatures: ['内置折叠支架', '横竖屏均支持', '5000mAh/10000mAh 双版本'],
  },
]

// 30 天价格曲线（用于 Dashboard 图表）
export const priceTrend30d = {
  dates: Array.from({length: 30}, (_, i) => {
    const d = new Date('2026-07-01')
    d.setDate(d.getDate() + i)
    return `${d.getMonth()+1}/${d.getDate()}`
  }),
  series: [
    {
      name: 'Anker 622',
      data: [49.99,49.99,49.99,49.99,49.99,49.99,39.99,39.99,39.99,39.99,39.99,39.99,39.99,39.99,39.99,39.99,39.99,49.99,49.99,49.99,49.99,49.99,49.99,49.99,49.99,49.99,49.99,49.99,49.99,49.99],
    },
    {
      name: '我方产品',
      data: Array(30).fill(42.99),
    },
    {
      name: 'INIU 10K',
      data: [21.99,21.99,21.99,21.99,21.99,21.99,21.99,21.99,21.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99,19.99],
    },
  ],
}

// BSR 排名 30 天趋势
export const bsrTrend30d = {
  dates: priceTrend30d.dates,
  series: [
    {
      name: 'Anker 622',
      data: [543,521,498,475,461,448,312,256,198,176,168,159,148,142,138,131,128,127,125,124,123,124,125,124,123,124,124,125,124,124],
    },
    {
      name: '我方产品',
      data: [891,885,880,876,872,869,865,862,858,855,852,849,846,844,841,839,836,834,832,830,828,827,825,824,822,821,819,818,817,815],
    },
  ],
}

// 系统状态
export const systemStats = {
  monitoredSkus: 47,
  dailyReports: 12,
  alertsToday: 8,
  avgResponseMin: 5,
  dataPoints: '2.4M',
  agentRuns: 1284,
}
