/**
 * pages/chat/chat.js — 对话列表页
 *
 * 展示历史对话列表，每条对话包含：
 * - 用户的问题（截断）
 * - council 的直接回答（answer）
 * - 匹配的大师列表
 * - 评分和推荐等级
 *
 * 数据来源：本地 storage（input 页提交后自动保存）
 */

var councilClient = require('../../utils/council-client')
var utils = require('../../utils/index')

Page({
  data: {
    conversations: [],
    earlierConv: [],
    empty: true,
    loading: false,
    todayStart: 0,
    _hasEarlier: false,
  },

  onLoad: function () {
    wx.setNavigationBarTitle({ title: '对话' })
    this._loadConversations()
  },

  onPullDownRefresh: function () {
    this._loadConversations()
    wx.stopPullDownRefresh()
  },

  // ── 加载历史 ──────────────────────────────────────────────────

  _loadConversations: function () {
    this.setData({ loading: true })

    try {
      var history = wx.getStorageSync('chatHistory') || []
      var now = Date.now()
      var todayStart = this._getTodayStart(now)
      var today = []
      var earlier = []

      history.forEach(function (item) {
        var conv = {
          id: item.id,
          question: item.question || '',
          answer: item.answer || '',
          opinions: item.opinions || [],
          masterMatches: item.masterMatches || [],
          finalScore: item.finalScore || 0,
          stars: item.stars || 0,
          recommendation: item.recommendation || '',
          createdAt: item.createdAt || 0,
          createdAtStr: item.createdAtStr || utils.formatDate(now),
        }
        if (conv.createdAt >= todayStart) {
          today.push(conv)
        } else {
          earlier.push(conv)
        }
      })

      this.setData({
        conversations: today,
        earlierConv: earlier,
        empty: history.length === 0,
        loading: false,
        todayStart: todayStart,
        _hasEarlier: earlier.length > 0,
      })
    } catch (e) {
      console.warn('load conversations failed:', e)
      this.setData({ loading: false })
    }
  },

  _getTodayStart: function (now) {
    var d = new Date(now)
    d.setHours(0, 0, 0, 0)
    return d.getTime()
  },

  // ── 查看详情 ──────────────────────────────────────────────────

  onViewDetail: function (e) {
    var conv = e.currentTarget.dataset.conv
    if (!conv) return

    wx.navigateTo({
      url: '/pages/chat-detail/chat-detail?id=' + conv.id,
    })
  },

  // ── 删除对话 ──────────────────────────────────────────────────

  onDelete: function (e) {
    var id = e.currentTarget.dataset.id
    if (!id) return

    wx.showModal({
      title: '确认删除',
      content: '删除后将无法恢复此对话记录',
      success: (res) => {
        if (res.confirm) {
          try {
            var history = wx.getStorageSync('chatHistory') || []
            history = history.filter(function (item) { return item.id !== id })
            wx.setStorageSync('chatHistory', history)
            this._loadConversations()
            wx.showToast({ title: '已删除', icon: 'success' })
          } catch (e) {
            console.warn('delete failed:', e)
          }
        }
      },
    })
  },

  // ── 跳转到倾诉页 ──────────────────────────────────────────────

  onGoInput: function () {
    wx.switchTab({ url: '/pages/input/input' })
  },
})
