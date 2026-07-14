Page({
  data: {
    healingLevel: 60,
    totalSessions: 12,
    streakDays: 7,
    timeline: [
      {
        id: 't001',
        master: '卡尼曼',
        text: '识别出你在职业选择中的"损失厌恶"偏差',
        time: '今天 10:30',
        color: '#2563EB',
      },
      {
        id: 't002',
        master: '荣格',
        text: '你的梦境反映了深层的自性化需求',
        time: '昨天 14:20',
        color: '#D97706',
      },
      {
        id: 't003',
        master: '奥勒留',
        text: '学会区分可控与不可控之事，获得内心平静',
        time: '3天前',
        color: '#DC2626',
      },
      {
        id: 't004',
        master: '詹姆斯',
        text: '行动可以引发情感，从小步开始改变',
        time: '5天前',
        color: '#7C3AED',
      },
    ],
    insights: [
      { id: 'i001', emoji: '🌱', quote: '你比自己想象的更有力量', author: '— 威廉·詹姆斯' },
      { id: 'i002', emoji: '🔮', quote: '接纳你已经经历的一切', author: '— 卡尼曼' },
      { id: 'i003', emoji: '🕊️', quote: '内心的秩序是最高的善', author: '— 奥勒留' },
    ],
  },
})
