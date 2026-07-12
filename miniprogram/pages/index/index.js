const app = getApp();

Page({
  data: {
    masters: [],
    filteredMasters: [],
    sceneTags: [],
    activeScene: '',
    searchKeyword: ''
  },

  onLoad() {
    this.setData({
      masters: app.globalData.masters,
      sceneTags: app.globalData.sceneTags,
      filteredMasters: app.globalData.masters
    });
  },

  onSearchInput(e) {
    const keyword = e.detail.value;
    this.setData({ searchKeyword: keyword });
    this._filter(keyword, this.data.activeScene);
  },

  onSceneSelect(e) {
    const key = e.currentTarget.dataset.key;
    const isActive = this.data.activeScene === key;
    const scene = isActive ? '' : key;
    this.setData({ activeScene: scene });
    this._filter(this.data.searchKeyword, scene);
  },

  _filter(keyword, scene) {
    let masters = app.globalData.masters;

    // 场景过滤
    if (scene) {
      const sceneTag = app.globalData.sceneTags.find(t => t.key === scene);
      if (sceneTag) {
        masters = masters.filter(m =>
          m.tags && m.tags.some(t => t.includes(sceneTag.key) || t.includes(sceneTag.label))
        );
      }
    }

    // 搜索过滤
    if (keyword) {
      const kw = keyword.toLowerCase();
      masters = masters.filter(m =>
        m.nameCN.includes(kw) ||
        m.nameEN.toLowerCase().includes(kw) ||
        m.school.includes(kw) ||
        m.suitableFor.some(s => s.includes(kw)) ||
        m.specialties.some(s => s.includes(kw))
      );
    }

    this.setData({ filteredMasters: masters });
  },

  onStartChat(e) {
    const master = e.detail.master;
    wx.navigateTo({
      url: `/pages/chat/conversation/conversation?masterId=${master.id}&mode=single`
    });
  },

  onLearnMore(e) {
    const master = e.detail.master;
    wx.navigateTo({
      url: `/pages/master/detail/detail?id=${master.id}`
    });
  }
});
