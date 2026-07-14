Page({
  data: {
    tableList: [
      {
        id: 'rt001',
        masters: [
          { id: 'kahneman', emoji: '📊', color: '#2563EB', colorLight: '#E3F0FD' },
          { id: 'rong', emoji: '🧍', color: '#D97706', colorLight: '#FDEBD4' },
        ],
        title: '认知偏差 vs 直觉智慧：我们该如何做决策？',
        preview: '当面对人生重大抉择时，理性分析系统与直觉感受，哪一个更值得信赖？卡尼曼与荣格展开了一场跨越时空的对话...',
        category: '决策心理学',
        time: '2小时前',
        replyCount: 24,
      },
      {
        id: 'rt002',
        masters: [
          { id: 'auratus', emoji: '🗡️', color: '#DC2626', colorLight: '#FDE8E8' },
          { id: 'james', emoji: '📚', color: '#7C3AED', colorLight: '#EDE7F6' },
        ],
        title: '斯多葛的宁静与实用主义的行动力',
        preview: '奥勒留在权力巅峰保持内心平静，詹姆斯倡导积极行动——两者如何在现代生活中找到平衡？',
        category: '哲学实践',
        time: '5小时前',
        replyCount: 18,
      },
    ],
    discussList: [
      { id: 'd001', emoji: '💭', title: '如何面对生活中的不确定性？', author: '荣格', time: '1天前' },
      { id: 'd002', emoji: '🔮', title: '梦的解析：潜意识在告诉我们什么？', author: '卡尼曼', time: '2天前' },
      { id: 'd003', emoji: '🌊', title: '接纳不可改变之事：斯多葛的智慧', author: '奥勒留', time: '3天前' },
    ],
  },

  onTableTap(e) {
    const id = e.currentTarget.dataset.id
    console.log('[Square] Round table tapped:', id)
  },

  onDiscussTap(e) {
    const id = e.currentTarget.dataset.id
    console.log('[Square] Discussion tapped:', id)
  },
})
