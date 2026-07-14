const config = require('../../utils/config')

Component({
  options: {
    multipleSlots: true,
  },
  properties: {
    masterId: { type: String, value: '' },
    selected: { type: Boolean, value: false },
    showBadge: { type: Boolean, value: true },
  },
  data: {
    master: null,
    masterColor: '',
    masterColorLight: '',
    avatarBg: '',
    emoji: '',
    name: '',
    title: '',
    specialty: '',
  },
  observers: {
    masterId: function (id) {
      if (id) {
        this.updateMaster(id)
      }
    },
  },
  lifetimes: {
    attached() {
      if (this.data.masterId) {
        this.updateMaster(this.data.masterId)
      }
    },
  },
  methods: {
    updateMaster(id) {
      const master = config.MASTERS.find(m => m.id === id)
      if (master) {
        this.setData({
          masterColor: master.color,
          masterColorLight: master.colorLight,
          avatarBg: master.colorLight,
          emoji: master.emoji,
          name: master.name,
          title: master.title,
          specialty: master.specialty,
        })
      }
    },
    onToggle() {
      const newVal = !this.data.selected
      this.setData({ selected: newVal })
      this.triggerEvent('toggle', {
        masterId: this.data.masterId,
        selected: newVal,
      })
    },
  },
})
