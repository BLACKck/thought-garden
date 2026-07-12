Page({
  data: {
    conversations: [],
    groups: {
      today: [],
      yesterday: [],
      other: []
    }
  },

  onLoad() {
    this._loadMockData();
  },

  _loadMockData() {
    // 演示用 mock 数据，后续替换为 API 调用
    const convs = [
      {
        id: '1',
        title: '工作压力与焦虑',
        masterNames: [{ name: '荣格', icon: '🧠' }, { name: '卡尼曼', icon: '📊' }, { name: '奥勒留', icon: '🏛️' }],
        lastMessage: '荣格：我听到你现在的疲惫...',
        time: '14:33',
        dateType: 'today'
      },
      {
        id: '2',
        title: '荣格 - 梦境探讨',
        masterNames: [{ name: '荣格', icon: '🧠' }],
        lastMessage: '荣格：梦境是潜意识的语言...',
        time: '昨天 22:15',
        dateType: 'yesterday'
      },
      {
        id: '3',
        title: '卡尼曼 - 决策困惑',
        masterNames: [{ name: '卡尼曼', icon: '📊' }],
        lastMessage: '卡尼曼：你提到的选择困难...',
        time: '3天前',
        dateType: 'other'
      }
    ];

    // 按日期分组
    const groups = { today: [], yesterday: [], other: [] };
    for (const c of convs) {
      const dt = c.dateType || 'other';
      if (groups[dt]) {
        groups[dt].push(c);
      } else {
        groups.other.push(c);
      }
    }

    this.setData({ conversations: convs, groups });
  },

  onSearch(e) {
    const keyword = e.detail.value;
    // TODO: 实现搜索过滤
  },

  onOpen(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({ url: `/pages/chat/conversation/conversation?id=${id}` });
  },

  goToSquare() {
    wx.switchTab({ url: '/pages/index/index' });
  }
});
