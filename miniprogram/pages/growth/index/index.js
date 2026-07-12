Page({
  data: {
    milestones: [
      { id: 1, text: '完成"走出焦虑"旅程', done: true },
      { id: 2, text: '连续签到 14 天', done: true },
      { id: 3, text: '第一次面对恐惧', done: true },
      { id: 4, text: '完成 20 次对话', done: false }
    ],
    patterns: [
      { id: 1, text: '周日晚上你的情绪普遍较低' },
      { id: 2, text: '提到"领导"时焦虑评分 +35%' },
      { id: 3, text: '完成呼吸练习后当天情绪更好' }
    ],
    insight: {
      text: '你的焦虑中 60% 是对未来的担忧，而非当下的真实威胁',
      author: '卡尼曼'
    },
    weeklySummary: '7 次对话 · 4 位大师 · 情绪 ↓28%'
  },

  onViewInsight() {
    wx.showToast({ title: '即将上线', icon: 'none' });
  },

  onShareInsight() {
    wx.showToast({ title: '即将上线', icon: 'none' });
  },

  onWeeklyDetail() {
    wx.showToast({ title: '即将上线', icon: 'none' });
  }
});
