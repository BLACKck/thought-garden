/**
 * pages/input/input.js — 倾诉困扰页
 *
 * 用户输入困扰 → 发送到哲学家议会 → 展示 council 回复
 *
 * 流程：
 * 1. 用户输入问题，点击发送
 * 2. 显示 loading（council deliberation 需要 30-60 秒）
 * 3. 调用后端 /api/v1/deliberate
 * 4. 展示结果：直接回答 + 匹配大师 + 各位哲学家意见
 */

var councilClient = require('../../utils/council-client')
var config = require('../../utils/config')
var utils = require('../../utils/index')

Page({
  data: {
    question: '',
    loading: false,
    result: null,
    // 展示模式：'overview'（只看回答）/ 'masters'（看匹配大师）/ 'opinions'（看完整评议）
    viewMode: 'overview',
    viewModeTabs: [
      { key: 'overview', label: '回答' },
      { key: 'masters', label: '匹配大师' },
      { key: 'opinions', label: '议会评议' },
    ],
    activeTab: 'overview',
    // 异议展示
    showDissent: false,
  },

  onLoad: function (options) {
    wx.setNavigationBarTitle({ title: '说说你的心事' })
    // 清除上次的结果，避免重复打开看到旧数据
    this.setData({ result: null, question: '', viewMode: 'overview', activeTab: 'overview', showDissent: false })
    // 如果从广场"直接对话"过来，预填充大师名
    if (options && options.master) {
      var masters = config.MASTERS
      var master = masters.find(function (m) { return m.id === options.master })
      if (master) {
        wx.setNavigationBarTitle({ title: '与 ' + master.name + ' 对话' })
      }
    }
  },

  // ── 输入 ──────────────────────────────────────────────────────

  onInputChange: function (e) {
    this.setData({ question: e.detail.value })
  },

  onBack: function () {
    wx.navigateBack()
  },

  // ── 发送 ──────────────────────────────────────────────────────

  onSend: function () {
    var question = this.data.question.trim()
    if (!question) {
      wx.showToast({ title: '请先说说你的困扰', icon: 'none' })
      return
    }
    if (this.data.loading) return

    // 显示 loading
    this.setData({ loading: true })
    wx.showLoading({ title: '大师们正在倾听...', mask: true })

    // 调用 council
    councilClient.deliberate({
      question: question,
      fullCouncil: false, // 默认 quorum（4 位哲学家），更快更省钱
      mode: 'deliberation',
      noClerk: false,
    }).then(this._onSuccess.bind(this)).catch(this._onError.bind(this))
  },

  // ── 成功回调 ──────────────────────────────────────────────────

  _onSuccess: function (result) {
    wx.hideLoading()
    this.setData({
      loading: false,
      result: result,
      activeTab: 'overview',
    })

    wx.showToast({ title: '大师们给出了回应', icon: 'success' })

    // 保存到本地历史
    this._saveToHistory(result)
  },

  // ── 错误回调 ──────────────────────────────────────────────────

  _onError: function (err) {
    wx.hideLoading()
    this.setData({ loading: false })

    console.error('council deliberation failed:', err)

    var msg = '审议失败，请稍后重试'
    if (err && err.message) {
      if (err.message.indexOf('网络') !== -1 || err.message.indexOf('fail') !== -1) {
        msg = '无法连接到后端服务，请检查设置'
      } else {
        msg = err.message.slice(0, 100)
      }
    }

    wx.showModal({
      title: '审议失败',
      content: msg,
      showCancel: true,
      cancelText: '返回',
      confirmText: '重试',
      success: (res) => {
        if (res.confirm) {
          this.onSend()
        } else {
          wx.navigateBack()
        }
      },
    })
  },

  // ── 切换标签 ──────────────────────────────────────────────────

  onTabChange: function (e) {
    var tab = e.currentTarget.dataset.tab
    if (tab) {
      this.setData({ activeTab: tab })
    }
  },

  // ── 切换异议展示 ──────────────────────────────────────────────

  onToggleDissent: function () {
    this.setData({ showDissent: !this.data.showDissent })
  },

  // ── 保存历史 ──────────────────────────────────────────────────

  _saveToHistory: function (result) {
    try {
      var history = wx.getStorageSync('chatHistory') || []
      history.unshift({
        id: utils.generateId(),
        question: result.raw && result.raw.data && result.raw.data.answer
          ? (this.data.question.slice(0, 50) + (this.data.question.length > 50 ? '...' : ''))
          : this.data.question,
        answer: result.answer,
        opinions: result.opinions,
        masterMatches: result.masterMatches,
        finalScore: result.finalScore,
        stars: result.stars,
        recommendation: result.recommendation,
        createdAt: Date.now(),
        createdAtStr: utils.formatDate(Date.now()),
      })
      // 最多保留 50 条
      if (history.length > 50) history = history.slice(0, 50)
      wx.setStorageSync('chatHistory', history)
    } catch (e) {
      console.warn('save history failed:', e)
    }
  },

  // ── 页面卸载 ──────────────────────────────────────────────────

  onUnload: function () {
    // 清理
  },
})
