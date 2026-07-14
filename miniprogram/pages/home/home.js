const config = require('../../utils/config')

Page({
  data: {
    masterList: config.MASTERS.slice(0, 6),
  },

  onMasterTap(e) {
    const id = e.currentTarget.dataset.id
    console.log('[Home] Master tapped:', id)
    // TODO: 跳转到大师详情页
  },

  onStartChat() {
    wx.navigateTo({ url: '/pages/input/index' })
  },

  onGoSquare() {
    wx.switchTab({ url: '/pages/square/index' })
  },
})
