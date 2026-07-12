Component({
  properties: {
    master: {
      type: Object,
      value: {}
    }
  },

  data: {
    avatarUrl: ''
  },

  observers: {
    master() {
      this._updateAvatar();
    }
  },

  lifetimes: {
    attached() {
      this._updateAvatar();
    }
  },

  methods: {
    _updateAvatar() {
      const master = this.data.master || {};
      const avatarUrl = master.avatar ? `${master.avatar}.png` : '';
      this.setData({ avatarUrl });
    },

    onCardTap() {
      this.triggerEvent('tap', { master: this.properties.master });
    },

    onStartChat() {
      this.triggerEvent('startchat', { master: this.properties.master });
    },

    onLearnMore() {
      this.triggerEvent('learnmore', { master: this.properties.master });
    }
  }
});
