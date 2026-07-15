/**
 * 思想者花园 - 常量配置
 * 设计 Tokens、大师数据、页面路由等全局常量
 */

// ============================================================
// 设计 Tokens（对照 wechat-ui-spec.md）
// ============================================================

var THEME = {
  // 颜色
  colors: {
    bg: '#F7F3EE',
    surface: '#FFFFFF',
    text: '#2C2C2C',
    textSecondary: '#767676',
    textTertiary: '#999999',
    accent: '#4A7C59',
    accentLight: '#E8F0E4',
    accentDark: '#3A6347',
    border: '#E8E2D8',
    borderStrong: '#D0CABB',
    // 功能色
    success: '#16A34A',
    warning: '#D97706',
    error: '#DC2626',
    info: '#2563EB',
  },

  // 圆角 (px)
  radius: {
    sm: 4,    // 8rpx
    md: 8,    // 16rpx
    lg: 12,   // 24rpx
    xl: 16,   // 32rpx
    full: 999,
  },

  // 字号 (px)
  fontSize: {
    xs: 11,   // 22rpx
    sm: 12,   // 24rpx
    base: 14, // 28rpx
    md: 16,   // 32rpx
    lg: 18,   // 36rpx
    xl: 22,   // 44rpx
    '2xl': 28,// 56rpx
    '3xl': 36,// 72rpx
  },

  // 字重
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },

  // 行高
  lineHeight: {
    tight: 1.3,
    normal: 1.6,
    relaxed: 1.8,
  },

  // 间距 (px)
  spacing: {
    xs: 4,    // 8rpx
    sm: 8,    // 16rpx
    md: 12,   // 24rpx
    base: 16, // 32rpx
    lg: 24,   // 48rpx
    xl: 32,   // 64rpx
    '2xl': 48,// 96rpx
    '3xl': 64,// 128rpx
  },

  // 阴影
  shadow: {
    flat: '0 0.5px 2px rgba(0,0,0,0.03)',
    card: '0 1px 6px rgba(0,0,0,0.04)',
    elevated: '0 4px 12px rgba(0,0,0,0.08)',
    floating: '0 8px 20px rgba(0,0,0,0.12)',
  },
}

// ============================================================
// 大师数据
// ============================================================

var MASTERS = [
  {
    id: 'kahneman',
    name: '卡尼曼',
    fullName: '丹尼尔·卡尼曼',
    title: '认知心理学家 · 诺贝尔经济学奖得主',
    emoji: '📊',
    color: '#2563EB',
    colorLight: '#DBEAFE',
    avatarBg: 'avatar-bg-kahneman',
    specialty: '识别认知偏差',
    bio: '系统1与系统2理论提出者，揭示人类决策中的认知偏差模式。',
    insights: [
      '损失厌恶：失去100元的痛苦远大于获得100元的快乐',
      '锚定效应：第一印象会严重影响后续判断',
      '沉没成本谬误：已经付出的代价不应影响未来决策',
    ],
  },
  {
    id: 'auratus',
    name: '奥勒留',
    fullName: '马可·奥勒留',
    title: '斯多葛哲学家 · 罗马帝国皇帝',
    emoji: '🗡️',
    color: '#DC2626',
    colorLight: '#FEE2E2',
    avatarBg: 'avatar-bg-auratus',
    specialty: '情绪韧性与内在平静',
    bio: '《沉思录》作者，在权力巅峰仍坚守哲学信念，教导人们接纳不可改变之事。',
    insights: [
      '你拥有的力量远超想象，关键在于如何看待事物',
      '外界事件本身不伤害人，人对事物的看法才伤害人',
      '真正的幸福在于内心的秩序与宁静',
    ],
  },
  {
    id: 'rong',
    name: '荣格',
    fullName: '卡尔·古斯塔夫·荣格',
    title: '分析心理学创始人',
    emoji: '🧘',
    color: '#D97706',
    colorLight: '#FEF3C7',
    avatarBg: 'avatar-bg-rong',
    specialty: '探索潜意识与自性化',
    bio: '弗洛伊德之后最具影响力的心理学家之一，开创分析心理学，探索集体潜意识与原型。',
    insights: [
      '你无法改变直到你先了解自己',
      '树最强大的时候是在地下扎根的时候',
      '每个人都是一座一半照亮一半黑暗的桥梁',
    ],
  },
  {
    id: 'skiner',
    name: '斯金纳',
    fullName: '伯尔赫斯·斯金纳',
    title: '行为主义心理学家',
    emoji: '🔬',
    color: '#16A34A',
    colorLight: '#DCFCE7',
    avatarBg: 'avatar-bg-skiner',
    specialty: '行为塑造与正向激励',
    bio: '操作性条件反射理论的奠基者，研究环境如何塑造我们的行为模式。',
    insights: [
      '行为的结果决定了它是否会再次发生',
      '正向强化比惩罚更能有效塑造行为',
      '环境设计是改变行为的关键',
    ],
  },
  {
    id: 'james',
    name: '詹姆斯',
    fullName: '威廉·詹姆斯',
    title: '美国心理学之父 · 实用主义哲学家',
    emoji: '📚',
    color: '#7C3AED',
    colorLight: '#EDE9FE',
    avatarBg: 'avatar-bg-james',
    specialty: '积极思维与习惯养成',
    bio: '美国心理学之父，《心理学》教材作者，倡导实用主义哲学和积极心理学。',
    insights: [
      '接受你已经历的事，珍惜过去的经验',
      '行动可以引发情感，不仅仅是情感驱动行动',
      '生活中最重要的事是决定什么是值得的重要的',
    ],
  },
  {
    id: 'vearn',
    name: '薇恩',
    fullName: '多丽斯·薇恩',
    title: '叙事治疗师 · 家庭治疗专家',
    emoji: '🌸',
    color: '#EC4899',
    colorLight: '#FCE7F3',
    avatarBg: 'avatar-bg-vearn',
    specialty: '叙事重构与关系修复',
    bio: '叙事治疗代表人物，帮助人们重新讲述自己的生命故事，修复人际关系。',
    insights: [
      '问题本身就是解决方案的一部分',
      '每个人的生命故事中都有被忽视的力量',
      '关系中的模式可以被觉察和改变',
    ],
  },
]

// ============================================================
// 页面路由
// ============================================================

var ROUTES = {
  home: '/pages/home/home',
  square: '/pages/square/square',
  input: '/pages/input/input',
  chat: '/pages/chat/chat',
  journey: '/pages/journey/journey',
  growth: '/pages/growth/growth',
  mine: '/pages/mine/mine',
}

// ============================================================
// TabBar 配置
// ============================================================

var TAB_BAR = {
  color: '#999999',
  selectedColor: '#4A7C59',
  backgroundColor: '#FFFFFF',
  borderStyle: 'white',
  list: [
    {
      pagePath: 'pages/home/home',
      text: '首页',
    },
    {
      pagePath: 'pages/square/square',
      text: '广场',
    },
    {
      pagePath: 'pages/input/input',
      text: '倾诉',
    },
    {
      pagePath: 'pages/chat/chat',
      text: '对话',
    },
    {
      pagePath: 'pages/mine/mine',
      text: '我的',
    },
  ],
}

// 注意：journey 和 growth 作为内嵌页面，不在 TabBar 中直接展示
// 可通过对话入口或成长追踪入口访问

// ============================================================
// 后端 API 配置
// ============================================================

var API_CONFIG = {
  // 后端 philosopher-council 服务地址
  // 开发环境：模拟器用 127.0.0.1，真机用电脑局域网 IP
  // 生产环境：替换为实际部署的域名
  BASE_URL: 'http://127.0.0.1:4173',
}

module.exports = {
  THEME,
  MASTERS,
  ROUTES,
  TAB_BAR,
  API_CONFIG,
}
