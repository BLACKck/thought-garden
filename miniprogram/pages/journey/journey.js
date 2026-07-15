/**
 * pages/journey/journey.js — 疗愈旅程页
 *
 * 数据来源：
 * - 进行中的旅程：从最近对话的大师匹配（masterMatches）中聚合推导
 * - 推荐旅程：静态数据 + 基于用户偏好推荐
 */

var config = require('../../utils/config')

Page({
  data: {
    loading: true,
    error: null,
    // 进行中的旅程
    activeJourneys: [],
    // 推荐旅程
    recommendedJourneys: [],
  },

  onLoad: function () {
    this._loadData()
  },

  onShow: function () {
    this._loadData()
  },

  // ── 数据加载 ────────────────────────────────────────────────

  _loadData: function () {
    this.setData({ loading: true, error: null })

    try {
      var history = wx.getStorageSync('chatHistory') || []
      var active = this._deriveActiveJourneys(history)
      var recommended = this._getRecommendedJourneys(active, history)

      this.setData({
        activeJourneys: active,
        recommendedJourneys: recommended,
        loading: false,
      })
    } catch (e) {
      console.error('journey load data failed:', e)
      this.setData({
        error: '数据加载失败',
        loading: false,
      })
    }
  },

  // ── 推导进行中的旅程 ────────────────────────────────────────

  /**
   * 从最近 10 条对话中聚合大师匹配，推导出进行中的疗愈旅程
   * 每条旅程 = 一组大师 + 主题标签 + 进度
   */
  _deriveActiveJourneys: function (history) {
    if (history.length === 0) return []

    // 取最近 10 条，按大师分组
    var recent = history.slice(0, 10)
    var masterGroup = {}   // masterId → { count, topics }
    var topicGroup = {}    // tag → count

    for (var i = 0; i < recent.length; i++) {
      var item = recent[i]
      var masters = item.masterMatches || []
      var opinions = item.opinions || []

      // 从 masterMatches 聚合
      for (var j = 0; j < masters.length; j++) {
        var mid = masters[j].masterId
        if (!masterGroup[mid]) {
          masterGroup[mid] = { count: 0, topics: {} }
        }
        masterGroup[mid].count++
      }

      // 从对话问题中提取话题标签
      var q = item.question || ''
      var tags = this._extractTopics(q)
      for (var t = 0; t < tags.length; t++) {
        topicGroup[tags[t]] = (topicGroup[tags[t]] || 0) + 1
      }
    }

    // 按出现次数排序，取前 3 个大师组合成一个旅程
    var sortedMasters = Object.keys(masterGroup).sort(function (a, b) {
      return masterGroup[b].count - masterGroup[a].count
    })

    if (sortedMasters.length === 0) return []

    // 构建旅程卡片
    var journeyMasters = sortedMasters.slice(0, 4)
    var topTopics = Object.keys(topicGroup).sort(function (a, b) {
      return topicGroup[b] - topicGroup[a]
    }).slice(0, 4)

    var tags = this._topicTagMap(topTopics)

    // 计算进度：基于该组大师的对话占比
    var totalRecent = recent.length
    var journeyCount = 0
    for (var k = 0; k < recent.length; k++) {
      var mm = recent[k].masterMatches || []
      for (var m = 0; m < mm.length; m++) {
        if (journeyMasters.indexOf(mm[m].masterId) !== -1) {
          journeyCount++
          break
        }
      }
    }
    var progress = Math.min(Math.round((journeyCount / Math.max(totalRecent, 1)) * 100), 100)
    // 映射为 1-7 次对话的进度
    var totalSteps = 7
    var completedSteps = Math.max(1, Math.round(totalSteps * progress / 100))

    // 构建大师名列表
    var masterNames = []
    var allMasters = config.MASTERS
    for (var n = 0; n < journeyMasters.length; n++) {
      var found = allMasters.find(function (m) { return m.id === journeyMasters[n] })
      if (found) masterNames.push(found.name)
    }

    return [
      {
        title: this._getJourneyTitle(topTopics),
        masters: masterNames,
        tags: tags,
        progress: progress,
        completedSteps: completedSteps,
        totalSteps: totalSteps,
        icon: '🌀',
      }
    ]
  },

  _extractTopics: function (question) {
    var topics = []
    var topicMap = {
      '焦虑': '焦虑', '紧张': '焦虑', '不安': '焦虑', '担心': '焦虑', 'stress': '焦虑',
      '抑郁': '情绪', '低落': '情绪', '难过': '情绪', '悲伤': '情绪', 'sad': '情绪',
      '自信': '自信', '自卑': '自信', '自我': '自信', '价值': '自信', 'confidence': '自信',
      '关系': '关系', '感情': '关系', '恋爱': '关系', '分手': '关系', '朋友': '关系',
      '人际': '关系', '社交': '关系', 'relationship': '关系',
      '职场': '职场', '工作': '职场', '压力': '职场', '职业': '职场', 'career': '职场',
      '睡眠': '身心', '失眠': '身心', '疲惫': '身心', '身体': '身心', 'sleep': '身心',
      '迷茫': '成长', '方向': '成长', '意义': '成长', '人生': '成长', 'purpose': '成长',
    }
    for (var key in topicMap) {
      if (question.indexOf(key) !== -1) {
        topics.push(topicMap[key])
      }
    }
    if (topics.length === 0) topics.push('综合')
    return topics
  },

  _topicTagMap: function (topics) {
    var tagColors = {
      '焦虑': 'jt-anxiety',
      '情绪': 'jt-emotion',
      '自信': 'jt-confidence',
      '关系': 'jt-relationship',
      '职场': 'jt-workplace',
      '身心': 'jt-bodymind',
      '成长': 'jt-growth',
      '综合': 'jt-general',
    }
    var tags = []
    for (var i = 0; i < topics.length; i++) {
      tags.push({
        name: topics[i],
        cls: tagColors[topics[i]] || 'jt-general',
      })
    }
    return tags
  },

  _getJourneyTitle: function (topics) {
    if (topics.length === 0) return '疗愈之旅'
    if (topics[0] === '焦虑') return '走出焦虑'
    if (topics[0] === '关系') return '重建关系'
    if (topics[0] === '自信') return '重建自信'
    if (topics[0] === '职场') return '职场压力管理'
    if (topics[0] === '情绪') return '情绪疗愈'
    return topics[0] + '疗愈之旅'
  },

  // ── 推荐旅程 ────────────────────────────────────────────────

  _getRecommendedJourneys: function (active, history) {
    var all = [
      {
        icon: '📊',
        name: '重建自信',
        desc: '2-3 周 · 卡尼曼 · 詹姆斯 · 荣格',
        weeks: '2-3',
        masters: ['kahneman', 'james', 'rong'],
        tags: ['自信', '自我价值'],
        difficulty: 2,
      },
      {
        icon: '💕',
        name: '学会爱自己',
        desc: '3-4 周 · 薇恩 · 詹姆斯 · 奥勒留',
        weeks: '3-4',
        masters: ['vearn', 'james', 'auratus'],
        tags: ['自爱', '关系'],
        difficulty: 3,
      },
      {
        icon: '🏫',
        name: '职场压力管理',
        desc: '2-3 周 · 奥勒留 · 卡尼曼 · 斯金纳',
        weeks: '2-3',
        masters: ['auratus', 'kahneman', 'skiner'],
        tags: ['职场', '焦虑'],
        difficulty: 1,
      },
      {
        icon: '💔',
        name: '处理失恋',
        desc: '2-4 周 · 薇恩 · 荣格 · 詹姆斯',
        weeks: '2-4',
        masters: ['vearn', 'rong', 'james'],
        tags: ['关系', '情绪'],
        difficulty: 3,
      },
      {
        icon: '😴',
        name: '改善睡眠',
        desc: '1-2 周 · 斯金纳 · 奥勒留',
        weeks: '1-2',
        masters: ['skiner', 'auratus'],
        tags: ['身心', '焦虑'],
        difficulty: 1,
      },
      {
        icon: '🧘',
        name: '内在平静',
        desc: '3-4 周 · 奥勒留 · 老子 · 荣格',
        weeks: '3-4',
        masters: ['auratus', 'laotzu', 'rong'],
        tags: ['成长', '身心'],
        difficulty: 4,
      },
    ]

    // 根据已有的活跃旅程排除已在学习的主题
    var activeTopics = []
    for (var i = 0; i < active.length; i++) {
      var tags = active[i].tags || []
      for (var j = 0; j < tags.length; j++) {
        activeTopics.push(tags[j].name)
      }
    }

    // 简单过滤：如果某个推荐的 tag 已经在活跃旅程中，降低优先级
    var scored = []
    for (var k = 0; k < all.length; k++) {
      var item = all[k]
      var overlap = 0
      for (var t = 0; t < item.tags.length; t++) {
        if (activeTopics.indexOf(item.tags[t]) !== -1) overlap++
      }
      scored.push({ item: item, overlap: overlap })
    }

    // 按 overlap 升序排（推荐没学过的主题）
    scored.sort(function (a, b) { return a.overlap - b.overlap })

    return scored.slice(0, 4).map(function (s) { return s.item })
  },

  // ── 跳转 ────────────────────────────────────────────────────

  onJourneyTap: function (e) {
    var name = e.currentTarget.dataset.name
    wx.showToast({ title: '即将上线: ' + name, icon: 'none' })
  },

  onBack: function () {
    wx.navigateBack()
  },

  // ── 分享 ────────────────────────────────────────────────────

  onShareAppMessage: function () {
    return {
      title: '思想者花园 - 大师们的疗愈旅程',
      path: '/pages/home/home',
    }
  },
})
