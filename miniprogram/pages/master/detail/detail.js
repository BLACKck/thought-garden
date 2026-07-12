const app = getApp();

Page({
  data: {
    master: null,
    aboutText: ''
  },

  onLoad(options) {
    const id = options.id;
    const master = app.globalData.masters.find(m => m.id === id);
    if (master) {
      this.setData({ master });
      wx.setNavigationBarTitle({ title: master.nameCN });
      // 简短介绍
      const aboutMap = {
        jung: '荣格，分析心理学创始人，提出潜意识、阴影、阿尼玛/阿尼姆斯、集体无意识等概念。他认为每个人都有深层的内在智慧等待被发现。',
        kahneman: '卡尼曼，认知心理学家，诺贝尔经济学奖得主。他揭示了人类决策中的系统性认知偏差，改变了我们对理性的理解。',
        aurelius: '奥勒留，罗马帝国皇帝，斯多葛学派代表人物。《沉思录》作者，在战乱与瘟疫中坚守内在的平静与责任。',
        fromm: '弗洛姆，人本主义精神分析学家。他认为爱不是一种感觉而是一种能力，需要学习和练习。',
        adler: '阿德勒，个体心理学创始人。他认为一切烦恼都来自人际关系，解决之道在于课题分离和社区感觉。',
        frankl: '弗兰克尔，意义治疗创始人。奥斯维辛集中营幸存者，他相信人即使在最黑暗的时刻也能找到生命的意义。',
        skinner: '斯金纳，行为主义心理学家。他通过实验证明了环境设计对行为的强大影响，提出了操作性条件反射理论。',
        rogers: '罗杰斯，人本主义心理学奠基人。他提出"无条件积极关注"的理念，相信每个人都有自我实现的倾向。',
        ellis: '埃利斯，理性情绪行为疗法(REBT)创始人。他指出不是事件本身伤害了我们，而是我们对事件的看法伤害了我们。',
        schopenhauer: '叔本华，德国哲学家，悲观主义代表。他认为痛苦源于意志的欲望，解脱之道在于否定意志、通过审美体验获得片刻宁静。',
        nietzsche: '尼采，德国哲学家，存在主义先驱。他鼓励人们超越自我、重估一切价值，在痛苦中找到力量。',
        zhuangzi: '庄子，战国时期道家思想家。他用寓言和故事阐释道理，主张顺应自然、逍遥自在、放下执念。',
        laozi: '老子，道家学派创始人。《道德经》作者，主张无为而治、顺应自然、柔弱胜刚强。',
        sartre: '萨特，法国存在主义哲学家。他认为"存在先于本质"，人是完全自由的，必须为自己的选择负全部责任。'
      };
      this.setData({ aboutText: aboutMap[id] || '一位值得深入了解的思想者。' });
    }
  },

  onStartChat() {
    const master = this.data.master;
    if (master) {
      wx.navigateTo({
        url: `/pages/chat/conversation/conversation?masterId=${master.id}&mode=single`
      });
    }
  }
});
