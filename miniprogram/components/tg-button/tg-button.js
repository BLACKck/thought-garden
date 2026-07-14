Component({
  properties: {
    text: { type: String, value: '按钮' },
    type: { type: String, value: 'primary' },
    size: { type: String, value: 'normal' },
    loading: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    className: { type: String, value: '' },
    customStyle: { type: String, value: '' },
  },
  methods: {
    onClick(e) {
      if (!this.data.disabled && !this.data.loading) {
        this.triggerEvent('click', e)
      }
    },
  },
})
