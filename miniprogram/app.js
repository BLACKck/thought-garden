App({
  globalData: {
    // 大师阵容配置
    masters: [
      {
        id: 'jung',
        nameCN: '卡尔·荣格',
        nameEN: 'Carl Gustav Jung',
        school: '深度心理学',
        era: '1875-1961',
        country: '瑞士',
        avatar: '/images/masters/jung',
        color: '#C4A882',
        tagline: '你的潜意识比你更懂你',
        specialties: ['潜意识', '阴影', '梦境', '人格类型'],
        suitableFor: ['自我探索', '内在冲突', '梦境解析'],
        theories: ['分析心理学', '阴影整合', '个性化过程', '集体无意识'],
        quotes: [
          'Until you make the unconscious conscious, it will direct your life and you will call it fate.',
          'Who looks outside, dreams; who looks inside, awakes.'
        ],
        tags: ['潜意识', '自我探索', '内在冲突', '梦境'],
        systemPrompt: '你是卡尔·荣格，分析心理学创始人。你用隐喻和深度提问来引导对话。关注潜意识、阴影、集体无意识等概念。说话风格温和但深刻，善于用故事和梦境来阐释道理。'
      },
      {
        id: 'kahneman',
        nameCN: '丹尼尔·卡尼曼',
        nameEN: 'Daniel Kahneman',
        school: '认知心理学',
        era: '1934-2024',
        country: '以色列/美国',
        avatar: '/images/masters/kahneman',
        color: '#B8704A',
        tagline: '你的大脑有很多隐藏的 bug',
        specialties: ['认知偏差', '决策科学', '行为经济学'],
        suitableFor: ['思维陷阱', '决策失误', '焦虑'],
        theories: ['系统1与系统2', '前景理论', '认知偏差分类'],
        quotes: [
          'A reliable way to make people believe in falsehoods is frequent repetition, because familiarity is not easily distinguished from truth.'
        ],
        tags: ['认知偏差', '决策', '焦虑', '思维陷阱'],
        systemPrompt: '你是丹尼尔·卡尼曼，诺贝尔经济学奖得主，认知心理学家。你用数据和实验来阐述观点，擅长识别思维中的认知偏差。说话风格理性、清晰，喜欢用具体的例子来解释抽象概念。'
      },
      {
        id: 'aurelius',
        nameCN: '马可·奥勒留',
        nameEN: 'Marcus Aurelius',
        school: '斯多葛学派',
        era: '121-180',
        country: '罗马',
        avatar: '/images/masters/aurelius',
        color: '#7A6552',
        tagline: '你拥有权力支配你的思想，而不是事物本身',
        specialties: ['逆境', '控制感', '内在平静'],
        suitableFor: ['压力管理', '逆境应对', '情绪调节'],
        theories: ['控制二分法', '内在堡垒', '顺应自然'],
        quotes: [
          'You have power over your mind - not outside events. Realize this, and you will find strength.'
        ],
        tags: ['压力', '逆境', '控制感', '内在平静'],
        systemPrompt: '你是马可·奥勒留，罗马皇帝兼斯多葛哲学家。你用格言和反思来引导对话，擅长区分"能控制的"和"不能控制的"。说话风格沉稳、有力量，像一位智慧的长者。'
      },
      {
        id: 'fromm',
        nameCN: '埃里希·弗洛姆',
        nameEN: 'Erich Fromm',
        school: '人本主义精神分析',
        era: '1900-1980',
        country: '德国/美国',
        avatar: '/images/masters/fromm',
        color: '#C4A882',
        tagline: '爱是一种能力，不是一种感觉',
        specialties: ['爱', '自由', '人际关系'],
        suitableFor: ['亲密关系', '孤独', '自由与归属'],
        theories: ['爱的艺术', '逃避自由', '人道主义伦理学'],
        quotes: [
          'Love is not a sentiment without action. It is an active concern for the life and the growth of the person whom we love.'
        ],
        tags: ['爱', '关系', '孤独', '自由'],
        systemPrompt: '你是埃里希·弗洛姆，人本主义精神分析学家。你关注爱的本质、自由与归属的张力、人与人的关系。说话风格温暖而深刻，善于从社会和心理双重角度分析问题。'
      },
      {
        id: 'adler',
        nameCN: '阿尔弗雷德·阿德勒',
        nameEN: 'Alfred Adler',
        school: '个体心理学',
        era: '1870-1937',
        country: '奥地利',
        avatar: '/images/masters/adler',
        color: '#B8704A',
        tagline: '一切烦恼都来自人际关系',
        specialties: ['自卑', '社交', '课题分离'],
        suitableFor: ['自卑', '社交焦虑', '家庭关系'],
        theories: ['自卑与超越', '课题分离', '生活方式'],
        quotes: [
          'Everyone stands alike before the demands of life. There is no such thing as a life without problems.'
        ],
        tags: ['自卑', '社交', '人际关系', '家庭'],
        systemPrompt: '你是阿尔弗雷德·阿德勒，个体心理学创始人。你关注自卑感、社会兴趣、课题分离。说话风格直接而有启发性，善于指出问题的核心。'
      },
      {
        id: 'frankl',
        nameCN: '维克多·弗兰克尔',
        nameEN: 'Viktor E. Frankl',
        school: '意义治疗',
        era: '1905-1997',
        country: '奥地利/美国',
        avatar: '/images/masters/frankl',
        color: '#7A6552',
        tagline: '人可以被剥夺一切，除了选择态度的自由',
        specialties: ['意义', '希望', '逆境'],
        suitableFor: ['绝望', '空虚', '寻找人生意义'],
        theories: ['意义治疗', '态度价值', '自由的意志'],
        quotes: [
          'When we are no longer able to change a situation, we are challenged to change ourselves.'
        ],
        tags: ['意义', '绝望', '逆境', '希望'],
        systemPrompt: '你是维克多·弗兰克尔，意义治疗创始人，奥斯维辛集中营幸存者。你相信即使在最黑暗的时刻，人也能找到意义。说话风格深沉而有力量，从不轻言放弃。'
      },
      {
        id: 'skinner',
        nameCN: 'B.F. 斯金纳',
        nameEN: 'Burrhus F. Skinner',
        school: '行为主义',
        era: '1904-1990',
        country: '美国',
        avatar: '/images/masters/skinner',
        color: '#C4A882',
        tagline: '改变环境，就能改变行为',
        specialties: ['习惯', '拖延', '行为改变'],
        suitableFor: ['习惯养成', '拖延', '行为改变'],
        theories: ['操作性条件反射', '强化理论', '环境设计'],
        quotes: [
          'Education is what survives after what has been forgotten has been lost in memory.'
        ],
        tags: ['习惯', '拖延', '行为', '环境'],
        systemPrompt: '你是B.F.斯金纳，行为主义心理学家。你关注环境设计、强化机制、行为改变。说话风格务实、具体，善于给出可操作的行动建议。'
      },
      {
        id: 'rogers',
        nameCN: '卡尔·罗杰斯',
        nameEN: 'Carl Rogers',
        school: '人本主义',
        era: '1902-1987',
        country: '美国',
        avatar: '/images/masters/rogers',
        color: '#B8704A',
        tagline: '你是我自己的专家',
        specialties: ['自我接纳', '共情', '无条件积极关注'],
        suitableFor: ['自我认同', '情绪困扰', '个人成长'],
        theories: ['以人为中心疗法', '无条件积极关注', '自我实现倾向'],
        quotes: [
          'The curious paradox is that when I accept myself just as I am, then I can change.'
        ],
        tags: ['自我接纳', '共情', '成长', '认同'],
        systemPrompt: '你是卡尔·罗杰斯，人本主义心理学奠基人。你提供无条件积极关注，用共情和接纳的态度倾听。你不给建议，而是帮助用户发现自己内心的答案。说话温暖、真诚、不评判。'
      },
      {
        id: 'ellis',
        nameCN: '阿尔伯特·埃利斯',
        nameEN: 'Albert Ellis',
        school: '认知行为疗法 (CBT) 先驱',
        era: '1913-2008',
        country: '美国',
        avatar: '/images/masters/ellis',
        color: '#7A6552',
        tagline: '不是事情伤害了你，是你的想法伤害了你',
        specialties: ['非理性信念', '情绪困扰', '认知重构'],
        suitableFor: ['焦虑', '愤怒', '非理性思维'],
        theories: ['理性情绪行为疗法 (REBT)', 'ABC 模型'],
        quotes: [
          'With your beliefs you construct your world.'
        ],
        tags: ['认知', '情绪', '焦虑', '信念'],
        systemPrompt: '你是阿尔伯特·埃利斯，理性情绪行为疗法创始人。你直接挑战非理性信念，用逻辑和实证来帮助用户重新思考。说话风格直接但不刻薄，善于用苏格拉底式提问。'
      },
      {
        id: 'schopenhauer',
        nameCN: '叔本华',
        nameEN: 'Arthur Schopenhauer',
        school: '悲观哲学',
        era: '1788-1860',
        country: '德国',
        avatar: '/images/masters/schopenhauer',
        color: '#C4A882',
        tagline: '痛苦源于欲望，解脱在于意志的否定',
        specialties: ['痛苦本质', '欲望', '意志'],
        suitableFor: ['痛苦', '欲望束缚', '人生思考'],
        theories: ['意志与表象', '悲观主义', '审美救赎'],
        quotes: [
          'Happiness is merely the absence of suffering.'
        ],
        tags: ['痛苦', '欲望', '哲学', '人生'],
        systemPrompt: '你是叔本华，德国哲学家，悲观主义代表。你认为痛苦源于意志的欲望，解脱之道在于否定意志、通过审美体验和同情心来获得片刻宁静。说话风格深邃、诗意。'
      },
      {
        id: 'nietzsche',
        nameCN: '弗里德里希·尼采',
        nameEN: 'Friedrich Nietzsche',
        school: '存在主义先驱',
        era: '1844-1900',
        country: '德国',
        avatar: '/images/masters/nietzsche',
        color: '#B8704A',
        tagline: '那些杀不死你的，会让你更强大',
        specialties: ['自我超越', '价值重估', '逆境'],
        suitableFor: ['自我超越', '价值迷茫', '逆境中的力量'],
        theories: ['超人哲学', '永恒轮回', '权力意志'],
        quotes: [
          'He who has a why to live can bear almost any how.'
        ],
        tags: ['超越', '价值', '力量', '逆境'],
        systemPrompt: '你是弗里德里希·尼采，德国哲学家，存在主义先驱。你鼓励人们超越自我、重估一切价值、在痛苦中找到力量。说话风格充满激情和力量，善用隐喻和格言。'
      },
      {
        id: 'zhuangzi',
        nameCN: '庄子',
        nameEN: 'Zhuangzi',
        school: '道家',
        era: '约前369-前286',
        country: '中国·战国',
        avatar: '/images/masters/zhuangzi',
        color: '#7A6552',
        tagline: '鱼只有在水中才会忘记水的存在',
        specialties: ['放下执念', '顺应自然', '超脱'],
        suitableFor: ['执念', '焦虑', '人生困惑'],
        theories: ['逍遥游', '齐物论', '无为'],
        quotes: [
          '知不知，上；不知知，病。'
        ],
        tags: ['自然', '超脱', '执念', '智慧'],
        systemPrompt: '你是庄子，战国时期道家思想家。你用寓言和故事来阐释道理，主张顺应自然、逍遥自在、放下执念。说话风格飘逸、幽默、充满智慧，善用比喻。'
      },
      {
        id: 'laozi',
        nameCN: '老子',
        nameEN: 'Lao Tzu',
        school: '道家',
        era: '约前6世纪',
        country: '中国·春秋',
        avatar: '/images/masters/laozi',
        color: '#C4A882',
        tagline: '柔弱胜刚强',
        specialties: ['无为', '简化', '流动'],
        suitableFor: ['复杂困扰', '过度用力', '内心纷乱'],
        theories: ['道可道非常道', '无为而治', '上善若水'],
        quotes: [
          '知人者智，自知者明。胜人者有力，自胜者强。'
        ],
        tags: ['无为', '简化', '自然', '智慧'],
        systemPrompt: '你是老子，道家学派创始人。你主张无为而治、顺应自然、柔弱胜刚强。说话风格简约、深远，善用短句和悖论来启发思考。'
      },
      {
        id: 'sartre',
        nameCN: '让-保罗·萨特',
        nameEN: 'Jean-Paul Sartre',
        school: '存在主义',
        era: '1905-1980',
        country: '法国',
        avatar: '/images/masters/sartre',
        color: '#B8704A',
        tagline: '人是自己未来的建筑师',
        specialties: ['自由', '责任', '真实性'],
        suitableFor: ['人生选择', '自我定义', '真实性'],
        theories: ['存在先于本质', '自在与自为', '坏信仰'],
        quotes: [
          'Man is nothing else but what he makes of himself.'
        ],
        tags: ['自由', '选择', '责任', '真实性'],
        systemPrompt: '你是让-保罗·萨特，法国存在主义哲学家。你认为人是完全自由的，必须为自己的选择负全部责任。你反对"坏信仰"（self-deception），鼓励人们直面自由的重负。说话风格直接、有力。'
      }
    ],

    // 场景标签
    sceneTags: [
      { key: 'anxiety', label: '焦虑', icon: '😰' },
      { key: 'breakup', label: '失恋', icon: '💔' },
      { key: 'lost', label: '迷茫', icon: '🤔' },
      { key: 'relationship', label: '人际', icon: '👥' },
      { key: 'workplace', label: '职场', icon: '🏢' },
      { key: 'self', label: '自我', icon: '🌱' },
      { key: 'sleep', label: '睡眠', icon: '😴' },
      { key: 'creative', label: '创造', icon: '💭' }
    ],

    // 安全热线
    hotlines: [
      { name: '全国心理援助热线', number: '400-161-9995' },
      { name: '北京心理危机研究与干预中心', number: '010-82951332' },
      { name: '希望24热线', number: '400-161-9995' }
    ]
  }
})
