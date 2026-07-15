/**
 * 思想者花园 — Council API Client
 *
 * 封装哲学家议会（philosopher-council）的后端 API 调用。
 * 通过 wx.request 调用 REST 端点，将 CouncilVerdict 数据映射为小程序可用格式。
 *
 * 使用方法：
 *   const client = require('../../utils/council-client')
 *   const result = await client.deliberate({ question: '我最近很焦虑...' })
 */

const config = require('./config')

// ── 后端 API 地址 ──────────────────────────────────────────────
// 开发环境：本机后端服务地址（需替换为实际 IP，小程序真机调试不能用 127.0.0.1）
var API_BASE = config.API_CONFIG.BASE_URL

// ── 大师映射：后端哲学家 ID → 前端 MASTERS 数据 ─────────────────
// 后端是古典哲学家，前端是现代心理学家。做近似映射以便展示。
var MASTER_MAP = {
  // 苏格拉底 → 荣格（深度探索型）
  'socrates': 'rong',
  // 奥勒留（马可·奥勒留）→ 奥勒留
  'kant': 'auratus',
  // 荣格 → 荣格
  'plato': 'rong',
  // 亚里士多德 → 卡尼曼（认知分析型）
  'aristotle': 'kahneman',
  // 孔子 → 詹姆斯（实用主义/道德型）
  'confucius': 'james',
  // 老子 → 薇恩（叙事/流动型）
  'laotzu': 'vearn',
  // 伊本·西那 → 卡尼曼（知识论/分析型）
  'avicenna': 'kahneman',
  // 安萨里 → 荣格（认识论/潜意识）
  'alghazali': 'rong',
  // 伊本·鲁世德 → 卡尼曼（逻辑/分析）
  'ibnrushd': 'kahneman',
  // 笛卡尔 → 卡尼曼（认识论/系统2）
  'descartes': 'kahneman',
  // 伊本·阿拉比 → 薇恩（综合/神秘）
  'ibnarabi': 'vearn',
}

// 后端哲学家中文名映射（用于展示）
var PHILOSOPHER_CN = {
  'socrates': '苏格拉底',
  'plato': '柏拉图',
  'aristotle': '亚里士多德',
  'confucius': '孔子',
  'laotzu': '老子',
  'avicenna': '伊本·西那',
  'alghazali': '安萨里',
  'ibnrushd': '伊本·鲁世德',
  'descartes': '笛卡尔',
  'kant': '康德',
  'ibnarabi': '伊本·阿拉比',
}

// ── 工具函数 ────────────────────────────────────────────────────

/**
 * 封装 wx.request 为 Promise
 */
function request(url, method, data, timeout) {
  return new Promise(function (resolve, reject) {
    wx.request({
      url: url,
      method: method,
      data: data,
      timeout: timeout || 120000, // 120秒超时（deliberation 可能需要 30-60 秒）
      header: {
        'content-type': 'application/json',
      },
      success: function (res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else {
          reject(new Error('HTTP ' + res.statusCode + ': ' + JSON.stringify(res.data)))
        }
      },
      fail: function (err) {
        reject(new Error('网络请求失败: ' + (err.errMsg || '未知错误')))
      },
    })
  })
}

/**
 * 将后端 verdict score 映射为前端星级评价
 */
function scoreToStars(score) {
  if (score >= 0.7) return 5
  if (score >= 0.55) return 4
  if (score >= 0.4) return 3
  if (score >= 0.25) return 2
  return 1
}

/**
 * 将后端 recommendation 映射为中文建议
 */
function recommendationToText(rec) {
  var map = {
    'amplify': '强烈推荐',
    'track': '值得关注',
    'ignore': '暂不推荐',
  }
  return map[rec] || rec
}

/**
 * 将后端分支映射为中文
 */
function branchToCN(branch) {
  var map = {
    'epistemology': '认识论',
    'metaphysics': '形而上学',
    'ethics': '伦理学',
    'logic': '逻辑学',
    'synthesis': '综合',
  }
  return map[branch] || branch
}

// ── 核心方法 ────────────────────────────────────────────────────

/**
 * 向哲学家议会提问
 *
 * @param {Object} opts
 * @param {string} opts.question - 用户的问题/困扰（必填）
 * @param {string} [opts.context] - 补充上下文
 * @param {boolean} [opts.fullCouncil=false] - 是否启用全部10位哲学家
 * @param {string} [opts.mode='deliberation'] - 辩论模式
 * @returns {Promise<Object>} 结构化结果
 *
 * 返回格式：
 * {
 *   answer: string,              // 直接回答（spokesperson 生成）
 *   opinions: [...],             // 每位哲学家的意见
 *   synthesis: {...},            // Ibn Arabi 的综合
 *   finalScore: number,          // 最终评分
 *   finalRecommendation: string, // 推荐级别
 *   mode: string,                // 审议模式
 *   dissent: {...}|null,         // 异议报告
 *   masterMatches: [...],        // 匹配的前端大师
 *   raw: {...}                   // 原始响应
 * }
 */
function deliberate(opts) {
  if (!opts || !opts.question || !opts.question.trim()) {
    return Promise.reject(new Error('问题不能为空'))
  }

  var url = API_BASE + '/api/v1/deliberate'
  var body = {
    question: opts.question.trim(),
    context: opts.context || undefined,
    fullCouncil: opts.fullCouncil || false,
    mode: opts.mode || 'deliberation',
    noClerk: opts.noClerk || false,
  }

  return request(url, 'POST', body, 180000).then(function (res) {
    if (!res.success) {
      return Promise.reject(new Error(res.error && res.error.message ? res.error.message : '审议失败'))
    }

    var data = res.data
    var verdict = data

    // 构建前端友好的 opinions 列表
    var opinions = (verdict.opinions || []).map(function (o, idx) {
      var mappedMasterId = MASTER_MAP[o.philosopher] || 'kahneman'
      var masterData = config.MASTERS.find(function (m) { return m.id === mappedMasterId })
      var stars = scoreToStars(o.verdictScore)

      return {
        // 后端原始数据
        philosopher: o.philosopher,
        displayName: o.displayName,
        chineseName: PHILOSOPHER_CN[o.philosopher] || o.displayName,
        branch: o.branch,
        branchCN: branchToCN(o.branch),
        verdictScore: o.verdictScore,
        oneLiner: o.oneLiner,
        reasoning: o.reasoning,
        concerns: o.concerns || [],
        virtueScores: o.virtueScores || {},

        // 前端映射数据
        masterId: mappedMasterId,
        masterEmoji: masterData ? masterData.emoji : '🏛️',
        masterColor: masterData ? masterData.color : '#4A7C59',
        masterColorLight: masterData ? masterData.colorLight : '#E8F0E4',
        stars: stars,

        // 排序权重（用于排序展示）
        sortScore: o.verdictScore,
      }
    })

    // 按 verdictScore 降序排列
    opinions.sort(function (a, b) { return b.sortScore - a.sortScore })

    // 构建综合结果
    var synthesis = verdict.synthesis || {}
    var minority = verdict.minority || {}

    return {
      // 直接回答
      answer: verdict.answer || '议会暂未生成直接回答。',

      // 结构化意见
      opinions: opinions,

      // 综合
      synthesis: {
        text: synthesis.unifyingReading || '',
        hiddenContinuity: synthesis.hiddenContinuity || '',
        caution: synthesis.mysticalCaution || '',
        score: synthesis.unifiedScore || 0,
      },

      // 最终评分
      finalScore: verdict.finalScore || 0,
      stars: scoreToStars(verdict.finalScore || 0),
      recommendation: recommendationToText(verdict.finalRecommendation || 'track'),
      recommendationRaw: verdict.finalRecommendation || 'track',

      // 元数据
      mode: verdict.mode || 'quorum',
      debateMode: verdict.debateMode || 'deliberation',
      model: verdict.model || 'unknown',
      generatedAt: verdict.generatedAt || new Date().toISOString(),

      // 异议
      dissent: minority.dissenter
        ? {
            philosopher: minority.dissenter.displayName,
            chineseName: PHILOSOPHER_CN[minority.dissenter.id] || minority.dissenter.displayName,
            score: minority.dissenter.verdictScore || 0,
            oneLiner: minority.dissenter.oneLiner || '',
            disagreement: minority.disagreement || 0,
          }
        : null,

      // 匹配的大师（去重）
      masterMatches: dedupByMasterId(opinions),

      // 原始数据
      raw: res,
    }
  })
}

/**
 * 获取历史对话列表
 */
function listTranscripts() {
  var url = API_BASE + '/api/transcripts'
  return request(url, 'GET', null, 10000).then(function (res) {
    return (res || []).map(function (t) {
      return {
        name: t.name,
        file: t.file,
        date: t.name.split('-')[0] || '',
        question: t.name.slice(t.name.indexOf('-') + 1) || t.name,
      }
    })
  }).catch(function () {
    return []
  })
}

/**
 * 获取单个对话的 Markdown 内容
 */
function getTranscript(filename) {
  var url = API_BASE + '/api/transcripts/' + filename
  return request(url, 'GET', null, 10000).then(function (res) {
    return res
  }).catch(function () {
    return ''
  })
}

/**
 * 大师去重（取最高分的）
 */
function dedupByMasterId(opinions) {
  var seen = {}
  opinions.forEach(function (o) {
    var key = o.masterId
    if (!seen[key] || o.verdictScore > seen[key].verdictScore) {
      seen[key] = o
    }
  })
  return Object.values(seen).sort(function (a, b) { return b.verdictScore - a.verdictScore })
}

// ── 导出 ────────────────────────────────────────────────────────

module.exports = {
  deliberate: deliberate,
  listTranscripts: listTranscripts,
  getTranscript: getTranscript,
  scoreToStars: scoreToStars,
  recommendationToText: recommendationToText,
  branchToCN: branchToCN,
  MASTER_MAP: MASTER_MAP,
  PHILOSOPHER_CN: PHILOSOPHER_CN,
  API_BASE: API_BASE,
}
