// IB Chinese B — Theme 1 Identities, Unit 4 次文化 Subcultures.
// Same structure, section order, question formats and word counts as Units 1 to 3 (the iChinese 3
// coursebook formula). All passages, scripts and questions are original to Mandalink.
// Question types are documented at the top of unit1.js; TEXT_TYPES (the writing format guides) live there too.

export const UNIT4 = {
  id: 'u4',
  themeNo: 1,
  themeZh: '身份认同',
  themeEn: 'Identities',
  no: 4,
  zh: '次文化',
  en: 'Subcultures',
  intro: '汉服、街舞、电竞、动漫、广场舞……每一种次文化背后，都是一群想找到同类的人。本单元探讨次文化怎样影响我们的身份认同。',
  sections: [
    // ---------------------------------------------------------------- Text 1
    {
      id: 'text1', kind: 'text', level: 'SL',
      label: '课文一', labelEn: 'Text 1',
      title: '穿汉服上街，是我的日常',
      textType: '博客 Blog post',
      meta: [['博主', '苏小满'], ['发布日期', '10月8日']],
      paragraphs: [
        '大家好，我是小满，今年十六岁。关注我的朋友都知道，我是一个"汉服爱好者"。今天这篇博客，我想聊聊我和汉服的故事。',
        '我第一次穿汉服是在两年前。那天是我的生日，表姐送了我一套淡绿色的齐胸襦裙。穿上以后，我站在镜子前看了很久，觉得自己好像从古画里走了出来。从那以后，我就爱上了汉服。',
        '刚开始穿汉服上街的时候，我心里很{{6}}。有人在背后小声说"是不是在拍电视剧"，还有人把我当成了演员。{{7}}，也有很多人主动问我衣服的名字和历史。为了回答他们的问题，我开始{{8}}查资料，慢慢{{9}}了不少传统文化知识。现在，我{{10}}能给别人讲半个小时的汉服历史！',
        '去年，我和几个同学在学校成立了"汉服社"。现在社团已经有三十多个成员了。每到传统节日，我们就会穿上汉服，在校园里表演古代的礼仪，还教低年级的同学写毛笔字。',
        '当然，也有人说穿汉服只是"赶时髦"，过一阵子就没人穿了。我想说，对我来说，汉服不是一件演出服，而是一种认识自己文化的方式。如果你也感兴趣，欢迎在下面留言，我们一起聊聊！'
      ],
      words: [
        ['爱好者', 'àihàozhě', 'enthusiast, fan'], ['齐胸襦裙', 'qíxiōng rúqún', 'chest-high wrap skirt (a hanfu style)'], ['镜子', 'jìngzi', 'mirror'],
        ['古画', 'gǔhuà', 'old painting'], ['紧张', 'jǐnzhāng', 'nervous'], ['主动', 'zhǔdòng', 'on one\'s own initiative'],
        ['资料', 'zīliào', 'information, materials'], ['了解', 'liǎojiě', 'to come to understand'], ['甚至', 'shènzhì', 'even'],
        ['成立', 'chénglì', 'to set up, to found'], ['成员', 'chéngyuán', 'member'], ['礼仪', 'lǐyí', 'etiquette, ceremony'],
        ['毛笔字', 'máobǐzì', 'brush calligraphy'], ['赶时髦', 'gǎn shímáo', 'to follow a fashion'], ['留言', 'liúyán', 'to leave a comment']
      ],
      groups: [
        { instr: '根据①，填写下面的表格。', instrEn: 'Using paragraph 1, complete the table.',
          questions: [{ id: 'u4t1q1', type: 'table', rows: [
            { label: '1. 写博客的人', accept: ['小满', '苏小满'], model: '苏小满' },
            { label: '2. 她的年龄', accept: ['十六', '16'], model: '十六岁' },
            { label: '3. 她是什么爱好者', accept: ['汉服'], model: '汉服爱好者' }
          ] }] },
        { instr: '根据②，回答下面的问题。', instrEn: 'Using paragraph 2, answer the questions.',
          questions: [
            { id: 'u4t1q4', type: 'short', q: '4. 小满第一次穿汉服是什么时候？', accept: ['两年前', '生日'], model: '两年前，她生日那天。' },
            { id: 'u4t1q5', type: 'short', q: '5. 第一次穿上汉服，小满有什么感觉？', accept: ['古画', '走了出来'], model: '觉得自己好像从古画里走了出来。' }
          ] },
        { instr: '根据③，从下面提供的词汇中选出合适的词填空。', instrEn: 'Using paragraph 3, fill each numbered gap with a word from the box.',
          questions: [{ id: 'u4t1gap', type: 'gap',
            bank: ['紧张', '不过', '认真地', '了解', '甚至', '所以', '突然', '放松'],
            gaps: [{ n: 6, answer: '紧张' }, { n: 7, answer: '不过' }, { n: 8, answer: '认真地' }, { n: 9, answer: '了解' }, { n: 10, answer: '甚至' }] }] },
        { instr: '根据④和⑤，选出最合适左边句子的结尾。', instrEn: 'Using paragraphs 4–5, choose the best ending for each sentence.',
          questions: [{ id: 'u4t1match', type: 'match',
            options: { A: '已经有三十多个成员了。', B: '只是一件演出服。', C: '教低年级的同学写毛笔字。', D: '一种认识自己文化的方式。', E: '每天都要穿汉服上学。' },
            items: [
              { n: 11, stem: '学校的汉服社现在……', answer: 'A' },
              { n: 12, stem: '传统节日的时候，汉服社的成员……', answer: 'C' },
              { n: 13, stem: '对小满来说，汉服是……', answer: 'D' }
            ] }] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the question.',
          questions: [{ id: 'u4t1q14', type: 'short', q: '14. 有些人怎么看穿汉服这件事？', accept: ['赶时髦', '没人穿'], model: '只是"赶时髦"，过一阵子就没人穿了。' }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['好像从古画里走了出来', 'as if I had stepped out of an old painting'], ['把我当成了演员', 'took me for an actress'], ['不是一件演出服，而是一种认识自己文化的方式', 'not a costume, but a way of getting to know my own culture']] }
    },

    // ---------------------------------------------------------------- Text 2
    {
      id: 'text2', kind: 'text', level: 'SL',
      label: '课文二', labelEn: 'Text 2',
      title: '跳街舞的"学霸"',
      textType: '采访 Interview',
      meta: [['栏目', '校园人物'], ['采访对象', '高一学生 王浩然']],
      paragraphs: [
        '记者：浩然，听说你上个月拿了全市中学生街舞比赛的冠军，恭喜你！你是怎么开始跳街舞的？\n浩然：谢谢！我初一的时候在网上看到一段地板舞的视频，觉得太酷了，就跟着视频自己学。后来爸妈看我是真的喜欢，就给我报了一个街舞班。',
        '记者：很多家长觉得街舞是"不良少年"的爱好，你的父母一开始支持吗？\n浩然：说实话，我妈妈一开始很担心。她怕我穿得奇奇怪怪，还怕跳舞影响学习。我跟她约定：只要成绩不下降，周末就让我去练舞。',
        '记者：那你的成绩怎么样？\n浩然：比以前还好了一点儿。练舞让我学会了管理时间：作业一定在晚上八点前写完，然后再练一个小时。而且街舞需要很强的记忆力，一支舞有几十个动作，记动作跟背单词差不多。',
        '记者：街舞给你带来了哪些改变？\n浩然：我以前很内向，在班上不太敢说话。现在我敢站在几百个观众面前表演了。街舞圈里还有一个传统：比赛的时候，不管输赢，跳完都要跟对手握手、拥抱。这教会了我尊重别人。',
        '记者：你未来有什么打算？\n浩然：考大学的时候，我想选体育或者设计专业。但不管做什么，我都会一直跳下去。街舞对我来说不只是一种舞蹈，它已经成了我的一部分。'
      ],
      words: [
        ['冠军', 'guànjūn', 'champion'], ['地板舞', 'dìbǎnwǔ', 'breaking (floor dance)'], ['酷', 'kù', 'cool'],
        ['报', 'bào', 'to sign up for'], ['不良少年', 'bùliáng shàonián', 'juvenile delinquent'], ['支持', 'zhīchí', 'to support'],
        ['担心', 'dānxīn', 'to worry'], ['约定', 'yuēdìng', 'to agree on, a deal'], ['下降', 'xiàjiàng', 'to drop, to fall'],
        ['管理', 'guǎnlǐ', 'to manage'], ['记忆力', 'jìyìlì', 'memory'], ['内向', 'nèixiàng', 'introverted, shy'],
        ['观众', 'guānzhòng', 'audience'], ['对手', 'duìshǒu', 'opponent'], ['尊重', 'zūnzhòng', 'to respect'],
        ['专业', 'zhuānyè', 'university major']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 'u4t2q1', type: 'short', q: '1. 浩然上个月得了什么奖？', accept: ['冠军'], model: '全市中学生街舞比赛的冠军。' },
            { id: 'u4t2q2', type: 'short', q: '2. 浩然是怎么开始学街舞的？', accept: ['视频', '网上', '自己学'], model: '在网上看到一段地板舞视频，就跟着视频自己学。' },
            { id: 'u4t2q3', type: 'short', q: '3. 妈妈一开始担心什么？写出两点。', parts: [
              { label: '(i)', accept: ['穿', '奇怪', '学习'], model: '怕他穿得奇奇怪怪' },
              { label: '(ii)', accept: ['穿', '奇怪', '学习'], model: '怕跳舞影响学习' }
            ] }
          ] },
        { instr: '根据③，回答下面的问题。', instrEn: 'Using paragraph 3, answer the questions.',
          questions: [
            { id: 'u4t2q4', type: 'short', q: '4. 浩然跟妈妈约定了什么？', accept: ['成绩不下降', '成绩'], model: '只要成绩不下降，周末就让他去练舞。' },
            { id: 'u4t2q5', type: 'short', q: '5. 为什么浩然说"记动作跟背单词差不多"？', accept: ['记忆力', '几十个动作'], model: '街舞需要很强的记忆力，一支舞有几十个动作。' }
          ] },
        { instr: '根据④和⑤，填写下面的表格。', instrEn: 'Using paragraphs 4–5, complete the table.',
          questions: [{ id: 'u4t2q6', type: 'table', rows: [
            { label: '6. 浩然以前的性格', accept: ['内向', '不太敢说话'], model: '很内向，在班上不太敢说话。' },
            { label: '7. 街舞圈比赛后的传统', accept: ['握手', '拥抱'], model: '不管输赢，都要跟对手握手、拥抱。' },
            { label: '8. 浩然想读的大学专业（写出一个）', accept: ['体育', '设计'], model: '体育 / 设计' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['说实话', 'to be honest'], ['记动作跟背单词差不多', 'remembering moves is a lot like memorising vocabulary'], ['不管做什么，我都会一直跳下去', 'whatever I end up doing, I will keep dancing']] }
    },

    // ---------------------------------------------------------------- Text 3
    {
      id: 'text3', kind: 'text', level: 'SL',
      label: '课文三', labelEn: 'Text 3',
      title: '电竞是游戏，还是体育？',
      textType: '帖子 Forum post',
      meta: [['论坛', '高中生论坛 · 兴趣爱好'], ['发帖人', '阿杰']],
      paragraphs: [
        '各位网友好！我是一名高二学生，也是一个电竞爱好者。最近我跟爸爸大吵了一架，因为我说想报考大学的电竞专业。爸爸说："打游戏也能算专业？简直是玩物丧志！"所以我想在这里听听大家的看法。',
        '先说说我的理由。第一，电竞已经被很多国家看作一项正式的体育项目，一些国际综合性运动会也设了电竞比赛。第二，电竞不只是"打游戏"。职业选手每天要训练十个小时以上，要研究战术，还要和队友配合，压力一点儿也不比其他运动员小。',
        '第三，电竞行业需要的不只是选手，还有教练、解说员、赛事策划和数据分析师。就算当不了职业选手，我也可以做这些工作。',
        '不过，我也承认爸爸的担心有道理。很多人说自己喜欢电竞，其实只是沉迷游戏，每天玩到半夜，连作业都不写。而且职业选手的黄金年龄很短，很多人二十五岁左右就退役了。',
        '所以，我打算先跟爸爸好好谈一谈，向他证明我不是一时冲动：我会先保证学习成绩，同时参加学校的电竞社，看看自己到底适不适合这条路。大家觉得我该怎么说服他？欢迎留言！'
      ],
      words: [
        ['电竞', 'diànjìng', 'esports'], ['报考', 'bàokǎo', 'to apply for (a course, an exam)'], ['玩物丧志', 'wánwù sàngzhì', 'to lose one\'s ambition through play'],
        ['正式', 'zhèngshì', 'official, formal'], ['项目', 'xiàngmù', 'event (in sport)'], ['职业选手', 'zhíyè xuǎnshǒu', 'professional player'],
        ['训练', 'xùnliàn', 'to train'], ['战术', 'zhànshù', 'tactics'], ['配合', 'pèihé', 'to work together'],
        ['行业', 'hángyè', 'industry'], ['解说员', 'jiěshuōyuán', 'commentator'], ['承认', 'chéngrèn', 'to admit'],
        ['沉迷', 'chénmí', 'to be hooked on'], ['退役', 'tuìyì', 'to retire (from sport)'], ['冲动', 'chōngdòng', 'impulse'],
        ['说服', 'shuōfú', 'to persuade']
      ],
      groups: [
        { instr: '根据①，回答下面的问题。', instrEn: 'Using paragraph 1, answer the questions.',
          questions: [
            { id: 'u4t3q1', type: 'short', q: '1. 阿杰为什么跟爸爸吵架？', accept: ['电竞专业', '报考'], model: '他说想报考大学的电竞专业。' },
            { id: 'u4t3q2', type: 'short', q: '2. 文中哪个成语的意思是"只顾玩，失去了远大的理想"？', accept: ['玩物丧志'], model: '玩物丧志' }
          ] },
        { instr: '根据②和③，回答下面的问题。', instrEn: 'Using paragraphs 2–3, answer the questions.',
          questions: [
            { id: 'u4t3q3', type: 'short', q: '3. 为什么阿杰说电竞不只是"打游戏"？写出两点。', parts: [
              { label: '(i)', accept: ['十个小时', '训练', '战术', '配合', '压力'], model: '职业选手每天要训练十个小时以上' },
              { label: '(ii)', accept: ['十个小时', '训练', '战术', '配合', '压力'], model: '要研究战术，还要和队友配合' }
            ] },
            { id: 'u4t3q4', type: 'short', q: '4. 除了选手，电竞行业还需要哪些人？写出两种。', parts: [
              { label: '(i)', accept: ['教练', '解说', '策划', '数据'], model: '教练' },
              { label: '(ii)', accept: ['教练', '解说', '策划', '数据'], model: '解说员 / 赛事策划 / 数据分析师' }
            ] }
          ] },
        { instr: '根据④和⑤，填写下面的表格。', instrEn: 'Using paragraphs 4–5, complete the table.',
          questions: [{ id: 'u4t3q5', type: 'table', rows: [
            { label: '5. 阿杰觉得爸爸的担心有道理的一个原因', accept: ['沉迷', '半夜', '作业', '黄金年龄', '退役', '二十五'], model: '很多人只是沉迷游戏 / 职业选手二十五岁左右就退役' },
            { label: '6. 阿杰打算先做什么', accept: ['谈', '证明'], model: '先跟爸爸好好谈一谈，证明自己不是一时冲动。' },
            { label: '7. 阿杰打算参加什么社团', accept: ['电竞社'], model: '学校的电竞社' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['压力一点儿也不比其他运动员小', 'the pressure is no less than any other athlete\'s'], ['就算当不了职业选手', 'even if I can\'t become a professional player'], ['我不是一时冲动', 'this isn\'t a passing impulse']] }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
