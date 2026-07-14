const config = require('../../utils/config')

Page({
  data: {
    masterList: config.MASTERS,
  },

  onDirectChat(e) {
    const id = e.currentTarget.dataset.id
    console.log('[Square] Direct chat with master:', id)
    // TODO: 跳转到倾诉页或对话页
  },
})
