Page({
  data: {
    conversations: [
      {
        id: 'c001',
        masters: [
          { id: 'kahneman', emoji: '📊', color: '#2563EB', colorLight: '#E3F0FD', name: '卡尼曼' },
          { id: 'rong', emoji: '🧍', color: '#D97706', colorLight: '#FDEBD4', name: '荣格' },
        ],
        masterNames: '卡尼曼 · 荣格',
        lastMessage: '卡尼曼：你的焦虑来源于对确定性的过度追求...',
        time: '10:30',
        unread: 2,
      },
      {
        id: 'c002',
        masters: [
          { id: 'auratus', emoji: '🗡️', color: '#DC2626', colorLight: '#FDE8E8', name: '奥勒留' },
        ],
        masterNames: '奥勒留',
        lastMessage: '奥勒留：接受你不能控制的，改变你能控制的...',
        time: '昨天',
        unread: 0,
      },
    ],
  },

  onChatTap(e) {
    const id = e.currentTarget.dataset.id
    console.log('[Chat] Conversation tapped:', id)
    // TODO: 跳转到对话详情
  },
})
