Page({
  onStartChat() {
    wx.navigateTo({ url: '/pages/input/input' })
  },

  onGoSquare() {
    wx.switchTab({ url: '/pages/square/square' })
  },
})
