const app = getApp();

Page({
  data: {
    userName: '小明',
    joinDays: 14,
    stats: {
      conversations: 23,
      journeys: 7,
      masters: 4
    },
    hotlines: app.globalData.hotlines,
    menuItems: [
      { icon: '💬', text: '对话档案', page: '/pages/mine/archive' },
      { icon: '⭐', text: '收藏的大师', page: '/pages/mine/favorites' },
      { icon: '⚙️', text: '设置', page: '/pages/mine/settings' },
      { icon: '📖', text: '隐私政策', page: '/pages/mine/privacy' },
      { icon: '📞', text: '帮助中心', page: '/pages/mine/help' }
    ]
  },

  onMenuTap(e) {
    const page = e.currentTarget.dataset.page;
    wx.navigateTo({
      url: page,
      fail: () => {
        wx.showToast({ title: '即将上线', icon: 'none' });
      }
    });
  }
});
