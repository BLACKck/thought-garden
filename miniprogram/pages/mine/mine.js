Page({
  data: {
    totalSessions: 12,
    totalInsights: 24,
    streakDays: 7,
    quickActions: [
      { id: 'ja', emoji: '🛤️', label: '疗愈旅程', url: '/pages/journey/journey' },
      { id: 'ga', emoji: '📈', label: '成长追踪', url: '/pages/growth/growth' },
      { id: 'sq', emoji: '🏛️', label: '广场', url: '/pages/square/square' },
    ],
    settings: [
      { id: 'notif', emoji: '🔔', label: '消息通知' },
      { id: 'theme', emoji: '🎨', label: '主题设置' },
      { id: 'privacy', emoji: '🔒', label: '隐私政策' },
      { id: 'terms', emoji: '📄', label: '用户协议' },
      { id: 'feedback', emoji: '💌', label: '意见反馈' },
      { id: 'about', emoji: 'ℹ️', label: '关于我们' },
    ],
  },

  onQuickAction(e) {
    const url = e.currentTarget.dataset.url
    if (url) {
      wx.navigateTo({ url })
    }
  },

  onMenuTap(e) {
    const id = e.currentTarget.dataset.id
    console.log('[Mine] Menu tapped:', id)
  },
})
