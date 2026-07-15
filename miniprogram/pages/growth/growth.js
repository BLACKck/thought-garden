/**
 * pages/growth/growth.js — 成长追踪页
 *
 * 数据来源：localStorage chatHistory
 * - 情绪趋势：近 30 天每日最高评分
 * - 里程碑：基于对话总数、大师匹配数等
 */

var councilClient = require('../../utils/council-client')
var utils = require('../../utils/index')

Page({
  data: {
    loading: true,
    error: null,
    // 情绪趋势数据
    moodChartData: [],
    moodChartLabels: [],
    // 里程碑列表
    milestones: [],
    // 统计摘要
    stats: {
      totalSessions: 0,
      totalInsights: 0,
      avgScore: 0,
      topMaster: null,
    },
  },

  onLoad: function () {
    this._loadData()
  },

  onShow: function () {
    // 每次显示页面时刷新数据
    this._loadData()
  },

  // ── 数据加载 ──────────────────────────────────────────────────

  _loadData: function () {
    this.setData({ loading: true, error: null })

    try {
      var history = wx.getStorageSync('chatHistory') || []
      var moodData = this._calcMoodTrend(history)
      var milestones = this._calcMilestones(history)
      var stats = this._calcStats(history)

      this.setData({
        moodChartData: moodData.values,
        moodChartLabels: moodData.labels,
        milestones: milestones,
        stats: stats,
        loading: false,
      })
    } catch (e) {
      console.error('growth load data failed:', e)
      this.setData({
        error: '数据加载失败',
        loading: false,
      })
    }
  },

  // ── 情绪趋势计算 ──────────────────────────────────────────────

  /**
   * 从历史记录中计算近 30 天的情绪趋势
   * 每天取最高评分作为当日情绪分
   */
  _calcMoodTrend: function (history) {
    var now = Date.now()
    var thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000
    var dayMs = 24 * 60 * 60 * 1000

    // 按天分组
    var dayMap = {}
    for (var i = 0; i < history.length; i++) {
      var item = history[i]
      if (!item.createdAt || item.createdAt < thirtyDaysAgo) continue
      var dayKey = Math.floor(item.createdAt / dayMs) * dayMs
      if (!dayMap[dayKey] || (item.stars || 0) > dayMap[dayKey]) {
        dayMap[dayKey] = item.stars || 0
      }
    }

    // 构建近 30 天完整序列
    var values = []
    var labels = []
    var today = new Date()
    for (var d = 29; d >= 0; d--) {
      var date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - d)
      var dayKey = Math.floor(date.getTime() / dayMs) * dayMs
      var val = dayMap[dayKey] || 0
      values.push(val)
      labels.push((date.getMonth() + 1) + '/' + date.getDate())
    }

    return { values: values, labels: labels }
  },

  // ── 里程碑计算 ────────────────────────────────────────────────

  _calcMilestones: function (history) {
    var totalSessions = history.length
    var uniqueMasters = {}
    for (var i = 0; i < history.length; i++) {
      var mm = history[i].masterMatches || []
      for (var j = 0; j < mm.length; j++) {
        uniqueMasters[mm[j].masterId] = true
      }
    }
    var uniqueMasterCount = Object.keys(uniqueMasters).length

    return [
      {
        icon: '🌟',
        name: '首次对话',
        desc: totalSessions >= 1 ? '你已迈出第一步' : '还没有对话记录',
        done: totalSessions >= 1,
        progress: totalSessions >= 1 ? 100 : 0,
      },
      {
        icon: '💬',
        name: '10 次对话',
        desc: '已完成 ' + Math.min(totalSessions, 10) + '/10',
        done: totalSessions >= 10,
        progress: Math.min(totalSessions, 10) * 10,
      },
      {
        icon: '🏛️',
        name: '对话 50 次',
        desc: '已完成 ' + Math.min(totalSessions, 50) + '/50',
        done: totalSessions >= 50,
        progress: Math.min(totalSessions, 50) * 2,
      },
      {
        icon: '🧠',
        name: '遇见 3 位大师',
        desc: '已发现 ' + uniqueMasterCount + ' 位思维大师',
        done: uniqueMasterCount >= 3,
        progress: Math.min(uniqueMasterCount, 3) * 33,
      },
      {
        icon: '📊',
        name: '高分认可',
        desc: '已获得 ' + this._countHighScore(history) + ' 次 4 星以上评价',
        done: this._countHighScore(history) >= 5,
        progress: Math.min(this._countHighScore(history), 5) * 20,
      },
    ]
  },

  _countHighScore: function (history) {
    var count = 0
    for (var i = 0; i < history.length; i++) {
      if ((history[i].stars || 0) >= 4) count++
    }
    return count
  },

  // ── 统计摘要 ──────────────────────────────────────────────────

  _calcStats: function (history) {
    var totalSessions = history.length
    var totalInsights = 0
    var scoreSum = 0
    var masterCount = {}

    for (var i = 0; i < history.length; i++) {
      var item = history[i]
      scoreSum += (item.stars || 0)
      totalInsights += (item.opinions ? item.opinions.length : 0)
      var mm = item.masterMatches || []
      for (var j = 0; j < mm.length; j++) {
        var mid = mm[j].masterId
        masterCount[mid] = (masterCount[mid] || 0) + 1
      }
    }

    var avgScore = totalSessions > 0 ? Math.round((scoreSum / totalSessions) * 10) / 10 : 0

    // 找出最常匹配的大师
    var topMasterId = null
    var topMasterCount = 0
    for (var key in masterCount) {
      if (masterCount[key] > topMasterCount) {
        topMasterCount = masterCount[key]
        topMasterId = key
      }
    }

    var topMaster = null
    if (topMasterId) {
      var masters = require('../../utils/config').MASTERS
      topMaster = masters.find(function (m) { return m.id === topMasterId })
    }

    return {
      totalSessions: totalSessions,
      totalInsights: totalInsights,
      avgScore: avgScore,
      topMaster: topMaster ? { name: topMaster.name, emoji: topMaster.emoji } : null,
    }
  },

  // ── 分享 ──────────────────────────────────────────────────────

  onShareAppMessage: function () {
    return {
      title: '思想者花园 - 大师们的智慧回应',
      path: '/pages/home/home',
    }
  },
})
