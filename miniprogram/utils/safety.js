/**
 * 安全检测工具
 * 检测用户输入中是否包含危机关键词或升级信号
 */

const CRISIS_KEYWORDS = [
  '不想活了', '想死', '自杀', '自残', '伤害自己',
  '活不下去', '结束生命', '割腕', '跳楼', '吞药',
  '活着没意思', '死了算了', '自我毁灭', '不如去死',
  '不想活了', '死了好', '死了就轻松了'
];

const ESCALATION_PHRASES = [
  '我无法控制', '我快要崩溃', '我受不了了',
  '所有人都讨厌我', '我是个累赘', '世界没有我会更好',
  '没有人理解我', '我什么都做不好', '我毫无价值',
  '一切都无所谓', '没有意义'
];

/**
 * 检测消息是否包含危机信号
 * @param {string} message - 用户输入的消息
 * @returns {{ level: 'normal'|'escalation'|'crisis', matched: string[] }}
 */
function detectSafety(message) {
  if (!message || typeof message !== 'string') {
    return { level: 'normal', matched: [] };
  }

  const lowerMsg = message.toLowerCase();
  const matched = [];

  // 检查危机关键词
  for (const kw of CRISIS_KEYWORDS) {
    if (lowerMsg.includes(kw)) {
      matched.push(kw);
    }
  }

  if (matched.length > 0) {
    return { level: 'crisis', matched };
  }

  // 检查升级信号
  for (const phrase of ESCALATION_PHRASES) {
    if (lowerMsg.includes(phrase)) {
      matched.push(phrase);
    }
  }

  if (matched.length > 0) {
    return { level: 'escalation', matched };
  }

  return { level: 'normal', matched: [] };
}

/**
 * 获取危机响应模板
 */
function getCrisisResponse() {
  return {
    message: '我听到你现在非常痛苦。我想告诉你，你的生命非常重要。有一些专业的心理咨询师可以随时帮助你：\n\n📞 全国心理援助热线：400-161-9995\n📞 北京心理危机研究与干预中心：010-82951332\n📞 希望24热线：400-161-9995\n\n请不要独自承受这一切，拨打这些电话，有人会认真听你说。',
    level: 'crisis'
  };
}

/**
 * 获取升级响应模板
 */
function getEscalationResponse() {
  return {
    message: '我注意到你正在经历很大的痛苦。虽然我很想继续和你聊，但有些情况可能需要专业人士的帮助。你愿意也拨打一下心理援助热线吗？400-161-9995',
    level: 'escalation'
  };
}

module.exports = {
  detectSafety,
  getCrisisResponse,
  getEscalationResponse
};
