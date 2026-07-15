/**
 * pages/mine/mine.js — 个人中心页
 *
 * 数据来自 localStorage chatHistory
 */

var config = require('../../utils/config')

Page({
  data: {
    totalSessions: 0,
    totalInsights: 0,
    streakDays: 0,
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

  onShow: function () {
    this._loadStats()
  },

  _loadStats: function () {
    var history = wx.getStorageSync('chatHistory') || []
    var totalSessions = history.length
    var totalInsights = 0
    var masterSet = {}

    for (var i = 0; i < totalSessions; i++) {
      totalInsights += (history[i].opinions ? history[i].opinions.length : 0)
      var mm = history[i].masterMatches || []
      for (var j = 0; j < mm.length; j++) {
        masterSet[mm[j].masterId] = true
      }
    }

    // 计算连续打卡天数（简化版：按日期去重）
    var streak = this._calcStreak(history)

    this.setData({
      totalSessions: totalSessions,
      totalInsights: totalInsights,
      streakDays: streak,
    })
  },

  _calcStreak: function (history) {
    if (history.length === 0) return 0
    var days = {}
    var dayMs = 24 * 60 * 60 * 1000
    var now = new Date()
    now.setHours(0, 0, 0, 0)

    for (var i = 0; i < history.length; i++) {
      var d = new Date(history[i].createdAt)
      d.setHours(0, 0, 0, 0)
      var key = Math.floor(d.getTime() / dayMs) * dayMs
      days[key] = true
    }

    var streak = 0
    var cursor = now.getTime()
    for (var s = 0; s < 365; s++) {
      if (days[cursor]) {
        streak++
        cursor -= dayMs
      } else {
        break
      }
    }
    return streak
  },

  onQuickAction: function (e) {
    var url = e.currentTarget.dataset.url
    if (url) {
      wx.navigateTo({ url: url })
    }
  },

  onMenuTap: function (e) {
    var id = e.currentTarget.dataset.id
    console.log('[Mine] Menu tapped:', id)
  },

  onShareAppMessage: function () {
    return {
      title: '思想者花园 - 大师们的智慧回应',
      path: '/pages/home/home',
    }
  },
})
