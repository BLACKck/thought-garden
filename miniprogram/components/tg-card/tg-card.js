const app = getApp()

Component({
  options: {
    multipleSlots: true,
  },
  properties: {
    title: { type: String, value: '' },
    footer: { type: String, value: '' },
    elevated: { type: Boolean, value: false },
    flat: { type: Boolean, value: false },
    className: { type: String, value: '' },
    customStyle: { type: String, value: '' },
  },
  methods: {
    onClick(e) {
      this.triggerEvent('click', e)
    },
  },
})
