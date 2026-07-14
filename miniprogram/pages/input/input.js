const config = require('../../utils/config')

Page({
  data: {
    masterList: config.MASTERS.map(m => ({
      ...m,
      selected: false,
    })),
    contentLength: 0,
    selectedCount: 0,
  },

  onInput(e) {
    this.setData({ contentLength: e.detail.value.length })
  },

  onMasterToggle(e) {
    const { masterId, selected } = e.detail
    const masterList = this.data.masterList.map(m =>
      m.id === masterId ? { ...m, selected } : m
    )
    this.setData({
      masterList,
      selectedCount: masterList.filter(m => m.selected).length,
    })
  },

  onSubmit() {
    const selectedMasters = this.data.masterList.filter(m => m.selected)
    if (selectedMasters.length === 0) {
      wx.showToast({ title: '请至少选择一位大师', icon: 'none' })
      return
    }
    if (this.data.contentLength < 10) {
      wx.showToast({ title: '请详细描述你的困扰（至少10字）', icon: 'none' })
      return
    }

    // 跳转到邀约确认页
    const masterIds = selectedMasters.map(m => m.id).join(',')
    wx.navigateTo({
      url: `/pages/chat/index?masters=${masterIds}`,
    })
  },
})
