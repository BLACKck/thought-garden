Component({
  properties: {
    collapsed: {
      type: Boolean,
      value: false
    }
  },

  data: {
    internalCollapsed: false
  },

  observers: {
    collapsed(val) {
      this.setData({ internalCollapsed: val });
    }
  },

  methods: {
    toggle() {
      const newVal = !this.data.internalCollapsed;
      this.setData({ internalCollapsed: newVal });
      this.triggerEvent('toggle', { collapsed: newVal });
    }
  }
});
