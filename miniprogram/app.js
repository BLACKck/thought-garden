// app.js
const config = require('./utils/config')

App({
  onLaunch() {
    // 获取系统信息（用于安全区域计算）
    const systemInfo = wx.getSystemInfoSync()
    this.globalData.systemInfo = systemInfo
    this.globalData.safeArea = systemInfo.safeArea || {}

    // 检查更新
    this.checkUpdate()
  },

  onShow() {
    console.log('[Thought Garden] App onShow')
  },

  onHide() {
    console.log('[Thought Garden] App onHide')
  },

  /**
   * 全局数据
   */
  globalData: {
    systemInfo: null,
    safeArea: {},
    // 用户信息（待登录）
    user: null,
    // 已邀请的大师列表
    invitedMasters: [],
    // 对话记录
    conversations: [],
    // 疗愈旅程数据
    journeyData: {
      totalSessions: 0,
      streakDays: 0,
      healingLevel: 0, // 0-100
    },
  },

  /**
   * 检查小程序更新
   */
  checkUpdate() {
    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager()
      updateManager.onCheckForUpdate(function (res) {
        console.log('[Thought Garden] 版本检查:', res.hasUpdate)
      })
      updateManager.onUpdateReady(function () {
        wx.showModal({
          title: '更新提示',
          content: '新版本已准备好，是否重启应用？',
          success(res) {
            if (res.confirm) {
              updateManager.applyUpdate()
            }
          },
        })
      })
    }
  },
})
