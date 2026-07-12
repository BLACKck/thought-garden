Component({
  data: {
    selected: 0,
    list: [
      { pagePath: '/pages/index/index', text: '广场', iconPath: '/images/tab/home.png', selectedIconPath: '/images/tab/home-active.png' },
      { pagePath: '/pages/chat/list/list', text: '对话', iconPath: '/images/tab/chat.png', selectedIconPath: '/images/tab/chat-active.png' },
      { pagePath: '/pages/journey/list/list', text: '旅程', iconPath: '/images/tab/journey.png', selectedIconPath: '/images/tab/journey-active.png' },
      { pagePath: '/pages/growth/index/index', text: '成长', iconPath: '/images/tab/growth.png', selectedIconPath: '/images/tab/growth-active.png' },
      { pagePath: '/pages/mine/index/index', text: '我的', iconPath: '/images/tab/mine.png', selectedIconPath: '/images/tab/mine-active.png' }
    ]
  },

  attached() {
    const page = getCurrentPages().pop();
    if (!page) return;
    const path = page.route;
    // Remove leading / and trailing .index
    const cleanPath = path.replace(/\/index$/, '');
    const selectedIndex = this.data.list.findIndex(item => item.pagePath === '/' + cleanPath);
    if (selectedIndex >= 0) {
      this.setData({ selected: selectedIndex });
    }
  },

  methods: {
    switchTab(e) {
      const { path, index } = e.currentTarget.dataset;
      this.setData({ selected: index });
      wx.switchTab({ url: path });
    }
  }
});
