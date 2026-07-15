Page({
  onStartChat() {
    wx.switchTab({ url: '/pages/input/input' })
  },

  onGoSquare() {
    wx.switchTab({ url: '/pages/square/square' })
  },
})
