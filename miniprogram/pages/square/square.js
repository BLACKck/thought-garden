const config = require('../../utils/config')

// 大师标签映射：每个大师关联的话题标签
var MASTER_TAGS = {
  kahneman: ['焦虑', '职场', '自我'],
  auratus: ['焦虑', '职场', '自我'],
  rong: ['失恋', '迷茫', '自我'],
  skiner: ['焦虑', '职场'],
  james: ['自我', '迷茫', '焦虑'],
  vearn: ['失恋', '自我', '迷茫'],
}

Page({
  data: {
    masterList: config.MASTERS,
    filteredList: config.MASTERS,
    activeTag: '全部',
  },

  onTagTap(e) {
    const tag = e.currentTarget.dataset.tag
    this.setData({ activeTag: tag })
    this._filterByTag(tag)
  },

  _filterByTag: function (tag) {
    if (tag === '全部') {
      this.setData({ filteredList: config.MASTERS })
      return
    }
    var filtered = config.MASTERS.filter(function (m) {
      var tags = MASTER_TAGS[m.id] || []
      return tags.indexOf(tag) !== -1
    })
    this.setData({ filteredList: filtered })
  },

  onDirectChat(e) {
    const id = e.currentTarget.dataset.id
    wx.switchTab({ url: '/pages/input/input?master=' + id })
  },

  onMoreInfo() {
    wx.showToast({ title: '即将上线', icon: 'none' })
  },
})
