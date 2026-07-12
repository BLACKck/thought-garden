const safetyUtil = require('../../../utils/safety');

Page({
  data: {
    messages: [],
    inputText: '',
    isTyping: false,
    safetyCollapsed: false,
    scrollToId: '',
    masterId: '',
    masterInfo: null
  },

  onLoad(options) {
    const masterId = options.masterId || 'jung';
    this.setData({ masterId });

    // 加载该大师信息
    const app = getApp();
    const master = app.globalData.masters.find(m => m.id === masterId);
    if (master) {
      wx.setNavigationBarTitle({ title: master.nameCN });
      this.setData({ masterInfo: master });
    }

    // 初始化欢迎消息
    this._initWelcome(masterId);
  },

  _initWelcome(masterId) {
    const app = getApp();
    const master = app.globalData.masters.find(m => m.id === masterId) || app.globalData.masters[0];
    const masterShortName = master.nameCN.replace(/[^一-龥]/g, ''); // 去掉姓，留"荣格"
    const avatarPath = `/images/masters/${masterId}.png`;

    const welcomeMessages = [
      {
        id: 'welcome-user',
        role: 'user',
        content: '你好，我想聊聊我最近的困扰...',
        time: this._getTimeStr(),
        avatarUrl: ''
      },
      {
        id: 'welcome-master',
        role: 'master',
        content: `你好，我是${master.nameCN}。很高兴你愿意和我聊聊。请先找一个舒服的姿势坐下，然后告诉我——最近有什么事情让你感到困扰吗？`,
        time: this._getTimeStr(),
        masterName: masterShortName,
        avatarUrl: avatarPath
      }
    ];
    this.setData({ messages: welcomeMessages });
    this._scrollToBottom();
  },

  onInput(e) {
    this.setData({ inputText: e.detail.value });
  },

  onSend() {
    const text = this.data.inputText.trim();
    if (!text) return;

    // 安全检测
    const safetyResult = safetyUtil.detectSafety(text);

    // 添加用户消息
    const userMsg = {
      id: 'msg-' + Date.now(),
      role: 'user',
      content: text,
      time: this._getTimeStr(),
      avatarUrl: ''
    };

    const newMessages = [...this.data.messages, userMsg];
    this.setData({
      messages: newMessages,
      inputText: '',
      isTyping: true,
      safetyCollapsed: false
    });

    this._scrollToBottom();

    // 处理安全响应
    if (safetyResult.level === 'crisis') {
      this._handleCrisis(newMessages, userMsg.id);
    } else if (safetyResult.level === 'escalation') {
      this._handleEscalation(newMessages, userMsg.id);
    } else {
      // 模拟大师回复
      this._simulateReply(newMessages, userMsg.id);
    }
  },

  _handleCrisis(messages, afterMsgId) {
    const crisis = safetyUtil.getCrisisResponse();
    const masterMsg = {
      id: 'msg-' + Date.now(),
      role: 'master',
      masterName: '系统',
      content: crisis.message,
      time: this._getTimeStr(),
      avatarUrl: '',
      isCrisis: true
    };
    this.setData({
      messages: [...messages, masterMsg],
      isTyping: false
    });
    this._scrollToBottom();
  },

  _handleEscalation(messages, afterMsgId) {
    const escalation = safetyUtil.getEscalationResponse();
    const masterMsg = {
      id: 'msg-' + Date.now(),
      role: 'master',
      masterName: '系统',
      content: escalation.message,
      time: this._getTimeStr(),
      avatarUrl: ''
    };
    this.setData({
      messages: [...messages, masterMsg],
      isTyping: false
    });
    this._scrollToBottom();
  },

  _simulateReply(messages, afterMsgId) {
    const app = getApp();
    const master = app.globalData.masters.find(m => m.id === this.data.masterId) || app.globalData.masters[0];
    const masterShortName = master.nameCN.replace(/[^一-龥]/g, '');
    const avatarPath = `/images/masters/${this.data.masterId}.png`;

    // 模拟不同大师的回复风格
    const replyPool = {
      jung: [
        '梦境是潜意识的语言。你最近有没有做什么特别的梦？',
        '你提到困扰，让我想到——你注意到自己的潜意识在试图告诉你什么了吗？',
        '我们需要的不是消除焦虑，而是理解它背后的象征意义。'
      ],
      kahneman: [
        '你做的这个判断，很可能受到了某个认知偏差的影响。让我问你一个问题……',
        '系统1（直觉）正在快速给出答案，但系统2（理性）却不想工作。我们来看看。',
        '焦虑往往源于我们把"可能性"当成了"必然性"。'
      ],
      fromm: [
        '你所说的孤独，本质上是一个关于"爱"的问题。你有没有想过什么是真正的爱？',
        '我们常常在关系中迷失自己，然后又试图在他人那里找回自己。',
        '爱的本质是给予，而不是索取。你觉得自己有在"给予"吗？'
      ],
      adler: [
        '你遇到的所有问题，归根结底都是三个问题：工作、交友和爱。',
        '你说你自卑，但我想问——这种自卑感，是不是也成了一种"借口"？',
        '我们需要的是勇气，而不是自信。'
      ],
      frankl: [
        '在刺激和回应之间，有一个空间。在那个空间里，我们有自由选择回应的方式。',
        '人不是被处境打败的，而是被"失去意义"打败的。',
        '你现在的痛苦，如果能找到一个意义，它就变得可以承受了。'
      ],
      schopenhauer: [
        '痛苦源于欲望。当你看清这一点，你或许能稍微放下一些执念。',
        '生命是一股欲望的潮流——满足了就无聊，不满足就痛苦。',
        '审美体验——音乐、艺术、自然——是我们从意志的奴役中获得片刻自由的唯一方式。'
      ],
      nietzsche: [
        '你要活成什么样的自己？这才是最重要的问题。',
        '那些杀不死你的，会让你变得更强大。但你真的在"变强"吗？还是在重复？',
        '人是一条绳索，连接在动物与超人之间。'
      ],
      zhuangzi: [
        '你问我困扰，我倒想问你——你的困扰是真的吗？还是你自己在编织它？',
        '天地与我并生，万物与我为一。你为什么会觉得自己是"一个人"在面对呢？',
        '鱼只有在水中才会忘记水的存在。你有没有想过，你的困扰就像鱼在问"水是什么？"'
      ],
      laozi: [
        '大道至简。你的问题其实很简单——只是你想复杂了。',
        '柔弱胜刚强。你一直在用力对抗，为什么不试试放下呢？',
        '知人者智，自知者明。你真的了解自己吗？'
      ],
      sartre: [
        '你是自由的，这种自由不是礼物，而是重担。你准备好承担了吗？',
        '你不是你的处境，你是你对处境的选择。',
        '"坏信仰"就是你骗自己说"我没办法"——但真的是这样吗？'
      ],
      aurelius: [
        '你控制的了的，只有你自己的判断。外界的事情，随它们去吧。',
        '不要让未来扰乱你。你能做的，就是用当下的理性与德行去面对。',
        '如果事情本身不影响你，那困扰你的只是你的判断。'
      ],
      skinner: [
        '让我们来看看你的环境是如何塑造你的行为的。',
        '如果你想改变什么，最有效的方法是改变强化物。',
        '你刚才描述的，就是一个典型的正强化循环。'
      ],
      rogers: [
        '我听到你了。我能感受到你现在的不安。',
        '你内心其实知道自己需要什么——我只是想陪你一起听听那个声音。',
        '被理解和被接纳，本身就是一种疗愈。'
      ],
      ellis: [
        '你持有的这个信念，是理性的，还是非理性的？我们来检验一下。',
        '不是事件本身让你困扰，而是你对事件的看法。',
        '你刚刚说的"我必须"——这个"必须"是谁规定的？'
      ]
    };

    const replies = replyPool[master.id] || [
      '我听到了你说的。能再多告诉我一些吗？',
      '这很有意思，你是怎么想的？',
      '我理解你的感受。让我们一起探索一下。'
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)];

    setTimeout(() => {
      const replyMsg = {
        id: 'msg-' + Date.now(),
        role: 'master',
        masterName: masterShortName,
        content: reply,
        time: this._getTimeStr(),
        avatarUrl: avatarPath
      };
      this.setData({
        messages: [...messages, replyMsg],
        isTyping: false
      });
      this._scrollToBottom();
    }, 1500);
  },

  _scrollToBottom() {
    // 延迟滚动确保 DOM 已更新
    setTimeout(() => {
      const lastMsg = this.data.messages[this.data.messages.length - 1];
      this.setData({ scrollToId: lastMsg ? 'msg-' + lastMsg.id : '' });
    }, 100);
  },

  onSafetyToggle(e) {
    this.setData({ safetyCollapsed: e.detail.collapsed });
  },

  _getTimeStr() {
    const now = new Date();
    const h = now.getHours();
    const m = now.getMinutes();
    return `${h}:${m.toString().padStart(2, '0')}`;
  }
});
