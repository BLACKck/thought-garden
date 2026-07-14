Component({
  options: {
    multipleSlots: true,
  },
  properties: {
    label: { type: String, value: '' },
    placeholder: { type: String, value: '' },
    value: { type: String, value: '' },
    error: { type: String, value: '' },
    helper: { type: String, value: '' },
    required: { type: Boolean, value: false },
    maxlength: { type: Number, value: 500 },
    autoHeight: { type: Boolean, value: false },
    fixed: { type: Boolean, value: false },
    className: { type: String, value: '' },
    customStyle: { type: String, value: '' },
  },
  methods: {
    onInput(e) {
      this.setData({ value: e.detail.value })
      this.triggerEvent('input', e)
    },
    onFocus(e) {
      this.triggerEvent('focus', e)
    },
    onBlur(e) {
      this.triggerEvent('blur', e)
    },
    onConfirm(e) {
      this.triggerEvent('confirm', e)
    },
  },
})
