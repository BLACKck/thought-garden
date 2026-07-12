Component({
  properties: {
    selected: { type: Number, value: 3 }
  },

  data: {
    emotions: [
      { value: 1, emoji: '😢', label: '低' },
      { value: 2, emoji: '😐', label: '一般' },
      { value: 3, emoji: '🙂', label: '还好' },
      { value: 4, emoji: '😊', label: '不错' },
      { value: 5, emoji: '🌟', label: '很好' }
    ]
  },

  methods: {
    onSelect(e) {
      const value = parseInt(e.currentTarget.dataset.value);
      this.setData({ selected: value });
      this.triggerEvent('change', { value });
    }
  }
});
