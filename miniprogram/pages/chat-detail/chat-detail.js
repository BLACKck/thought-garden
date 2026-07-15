/**
 * pages/chat-detail/chat-detail.js — 对话详情页
 */

Page({
  data: {
    conversation: null,
    loading: true,
    error: false,
  },

  onLoad: function (options) {
    var id = options.id
    if (!id) {
      wx.navigateBack()
      return
    }

    try {
      var history = wx.getStorageSync('chatHistory') || []
      var conv = history.find(function (item) { return item.id === id })
      if (conv) {
        this.setData({ conversation: conv, loading: false })
      } else {
        this.setData({ error: true, loading: false })
      }
    } catch (e) {
      console.warn('load detail failed:', e)
      this.setData({ error: true, loading: false })
    }
  },

  onGoBack: function () {
    wx.navigateBack()
  },
})
