Page({
  data: {
    totalInsights: 24,
    patternCount: 3,
    growthScore: 78,
    weeklyMood: [
      { day: '一', value: 65, height: 65 },
      { day: '二', value: 72, height: 72 },
      { day: '三', value: 58, height: 58 },
      { day: '四', value: 80, height: 80 },
      { day: '五', value: 88, height: 88 },
      { day: '六', value: 75, height: 75 },
      { day: '日', value: 92, height: 92 },
    ],
    masterStats: [
      { id: 'kahneman', emoji: '📊', name: '卡尼曼', count: 8, color: '#2563EB', colorLight: '#E3F0FD' },
      { id: 'rong', emoji: '🧍', name: '荣格', count: 5, color: '#D97706', colorLight: '#FDEBD4' },
      { id: 'auratus', emoji: '🗡️', name: '奥勒留', count: 4, color: '#DC2626', colorLight: '#FDE8E8' },
      { id: 'james', emoji: '📚', name: '詹姆斯', count: 3, color: '#7C3AED', colorLight: '#EDE7F6' },
    ],
    badges: [
      { id: 'b001', label: '首次对话', variant: 'accent' },
      { id: 'b002', label: '连续7天', variant: 'success' },
      { id: 'b003', label: '深度反思', variant: 'warning' },
      { id: 'b004', label: '情绪稳定', variant: 'info' },
      { id: 'b005', label: '多智对话', variant: 'accent' },
    ],
  },
})
