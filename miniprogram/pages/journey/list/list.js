Page({
  data: {
    activeJourney: null,
    recommendedJourneys: [],
    progressPercent: 0
  },

  onLoad() {
    this._loadData();
  },

  _loadData() {
    const activeJourney = {
      id: 'anxiety',
      name: '走出焦虑',
      icon: '🌊',
      sessions: 7,
      completed: 4,
      duration: '2-4 周',
      lastSession: '控制圈练习',
      nextSession: '整合与展望',
      progressPercent: (4 / 7) * 100
    };

    const recommended = [
      { id: 'confidence', name: '重建自信', icon: '💪', sessions: '4-6 次', duration: '2-3 周', suitable: '适合：总觉得自己不够好' },
      { id: 'self-love', name: '学会爱自己', icon: '🤝', sessions: '5-7 次', duration: '3-4 周', suitable: '适合：讨好型人格' },
      { id: 'breakup', name: '走出失恋', icon: '💔', sessions: '4-6 次', duration: '2-4 周', suitable: '适合：经历分手的人' },
      { id: 'workplace', name: '职场压力管理', icon: '🏢', sessions: '4-5 次', duration: '2-3 周', suitable: '适合：工作压力大的人' }
    ];

    this.setData({
      activeJourney,
      recommendedJourneys: recommended,
      progressPercent: activeJourney.progressPercent
    });
  },

  onContinue() {
    wx.showToast({ title: '即将上线', icon: 'none' });
  },

  onJoin(e) {
    const id = e.currentTarget.dataset.id;
    wx.showToast({ title: '即将上线', icon: 'none' });
  }
});
