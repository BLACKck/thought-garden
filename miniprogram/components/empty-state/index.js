Component({
  properties: {
    title: { type: String, value: '暂无内容' },
    desc: { type: String, value: '这里还没有内容哦' },
    actionText: { type: String, value: '' },
    iconUrl: { type: String, value: '/images/empty/default.png' }
  },

  methods: {
    onAction() {
      this.triggerEvent('action');
    }
  }
});
