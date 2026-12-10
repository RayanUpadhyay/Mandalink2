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

    // ---------------------------------------------------------------- HL Text
    {
      id: 'texthl', kind: 'text', level: 'HL',
      label: '高级课文', labelEn: 'HL Text',
      title: '奶奶的"广场舞团"',
      textType: '散文 Personal essay',
      meta: [['作者', '林晓']],
      paragraphs: [
        '说到"次文化"，很多人首先想到的是年轻人：说唱、滑板、二次元。可是在我家小区的广场上，每天晚上七点，都会准时上演另一种次文化——奶奶和她的广场舞队。',
        '奶奶今年六十八岁，退休以前是纺织厂的工人。刚退休那年，她整天待在家里看电视，话越来越少，医生说她有点儿抑郁。后来，邻居刘阿姨拉她去广场跳舞。她一开始很不好意思，只敢站在最后一排跟着比划。',
        '没想到，两年以后，奶奶成了队里的"编舞老师"。她把网上的流行歌曲改成适合老人的慢节奏，自己设计动作，还用手机拍视频，发到队员的微信群里，让大家回家练习。为了学剪辑视频，她甚至让我教了她整整一个星期。',
        '当然，广场舞也给奶奶带来过烦恼。音乐声音太大，楼上的年轻人投诉过好几次；有一次，还有人从窗户里扔下了一个装满水的塑料袋。奶奶没有吵，而是带着队员挨家挨户去道歉。后来大家商量好：晚上八点半以前结束，把音量调小，还改用了蓝牙耳机——没错，现在她们是戴着耳机跳舞的。',
        '以前，我总觉得广场舞很"土"，跟我们年轻人的文化完全不一样。现在我明白了，不管是滑板少年还是广场舞奶奶，大家想要的东西其实差不多：一群懂自己的朋友，一个属于自己的地方，和一种"我还在热烈地生活"的感觉。'
      ],
      words: [
        ['次文化', 'cìwénhuà', 'subculture'], ['说唱', 'shuōchàng', 'rap'], ['二次元', 'èrcìyuán', 'anime and comics fandom'],
        ['准时', 'zhǔnshí', 'on time'], ['退休', 'tuìxiū', 'to retire'], ['纺织厂', 'fǎngzhīchǎng', 'textile mill'],
        ['抑郁', 'yìyù', 'depressed'], ['比划', 'bǐhua', 'to copy moves with one\'s hands'], ['编舞', 'biānwǔ', 'to choreograph'],
        ['节奏', 'jiézòu', 'rhythm, tempo'], ['剪辑', 'jiǎnjí', 'to edit (video)'], ['烦恼', 'fánnǎo', 'trouble, worry'],
        ['投诉', 'tóusù', 'to complain (formally)'], ['挨家挨户', 'āijiā āihù', 'door to door'], ['道歉', 'dàoqiàn', 'to apologise'],
        ['音量', 'yīnliàng', 'volume'], ['土', 'tǔ', 'uncool, old-fashioned'], ['热烈', 'rèliè', 'passionate, full of life']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 'u4thq1', type: 'short', q: '1. 作者提到了哪些年轻人的次文化？写出两种。', parts: [
              { label: '(i)', accept: ['说唱', '滑板', '二次元'], model: '说唱' },
              { label: '(ii)', accept: ['说唱', '滑板', '二次元'], model: '滑板 / 二次元' }
            ] },
            { id: 'u4thq2', type: 'short', q: '2. 奶奶刚退休的时候是什么状态？', accept: ['看电视', '话越来越少', '抑郁'], model: '整天在家看电视，话越来越少，有点儿抑郁。' },
            { id: 'u4thq3', type: 'short', q: '3. 文中哪个词的意思是"用手做动作，跟着别人学"？', accept: ['比划'], model: '比划' }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 'u4thq4', type: 'short', q: '4. 两年以后，奶奶在舞队里做什么？', accept: ['编舞'], model: '当"编舞老师"：改歌、设计动作、拍视频发到微信群里。' },
            { id: 'u4thq5', type: 'short', q: '5. 奶奶为什么让作者教了她一个星期？', accept: ['剪辑'], model: '为了学剪辑视频。' },
            { id: 'u4thq6', type: 'short', q: '6. 舞队和邻居商量好了哪些办法？写出两种。', parts: [
              { label: '(i)', accept: ['八点半', '音量', '调小', '耳机'], model: '晚上八点半以前结束' },
              { label: '(ii)', accept: ['八点半', '音量', '调小', '耳机'], model: '把音量调小 / 改用蓝牙耳机' }
            ] }
          ] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the questions.',
          questions: [
            { id: 'u4thq7', type: 'short', q: '7. 作者以前觉得广场舞怎么样？', accept: ['土'], model: '很"土"，跟年轻人的文化完全不一样。' },
            { id: 'u4thq8', type: 'short', q: '8. 作者认为，不同次文化的人都想要什么？写出一样。', accept: ['朋友', '地方', '热烈地生活'], model: '一群懂自己的朋友 / 一个属于自己的地方 / "我还在热烈地生活"的感觉' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify with words from the text. Both parts are needed to score.',
          questions: [{ id: 'u4thtf', type: 'tf', items: [
            { n: 9, stem: '奶奶第一次去跳舞就站在第一排。', answer: false, accept: ['最后一排'], model: '她一开始很不好意思，只敢站在最后一排跟着比划。' },
            { n: 10, stem: '有人扔塑料袋以后，奶奶跟邻居吵了一架。', answer: false, accept: ['没有吵', '道歉'], model: '奶奶没有吵，而是带着队员挨家挨户去道歉。' },
            { n: 11, stem: '现在奶奶的舞队是戴着耳机跳舞的。', answer: true, accept: ['耳机'], model: '现在她们是戴着耳机跳舞的。' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['准时上演另一种次文化', 'another subculture takes the stage, right on time'], ['挨家挨户去道歉', 'went door to door to apologise'], ['"我还在热烈地生活"的感觉', 'the feeling that "I am still living life to the full"']] }
    },

    // ---------------------------------------------------------------- Listening SL
    {
      id: 'listen-sl', kind: 'listening', level: 'SL',
      label: '听力', labelEn: 'Listening (SL)',
      title: '动漫社招新啦！',
      textType: '校园广播 School radio',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.0 }, '周雨晴': { pitch: 1.3 } },
      script: [
        ['主持人', '同学们好，欢迎收听今天的校园广播。新学期开始了，各个社团都在招新。今天我们请来了动漫社的社长周雨晴。雨晴，你好！'],
        ['周雨晴', '主持人好，同学们好！'],
        ['主持人', '先给大家介绍一下动漫社吧。'],
        ['周雨晴', '我们动漫社成立五年了，现在有六十多个成员，是学校人数第二多的社团，只比篮球社少一点儿。'],
        ['主持人', '你们平时都做些什么？'],
        ['周雨晴', '我们有三个小组。绘画组每周二一起画漫画；配音组每周四给动画片段配中文；还有角色扮演组，就是大家常说的cosplay，他们的服装都是自己设计、自己做的。'],
        ['主持人', '听说有些家长觉得看动漫是浪费时间。'],
        ['周雨晴', '我能理解。但是在我们社，很多同学因为喜欢动漫，开始学日语、学画画，还有人学会了做视频。去年，我们社有两位同学的漫画作品获得了全市青少年美术比赛的二等奖。'],
        ['主持人', '太厉害了！想加入的同学要怎么做？'],
        ['周雨晴', '这个星期五下午四点，我们在艺术楼三楼有开放日。大家可以来看看我们的作品，现场报名。不会画画也没关系，只要你喜欢动漫就可以！'],
        ['主持人', '最后，有什么想对同学们说的？'],
        ['周雨晴', '在动漫社，没有人会说你"幼稚"。在这里，你一定能找到跟你一样的人。'],
        ['主持人', '谢谢雨晴！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 'u4lsq1', type: 'short', q: '1. 动漫社成立多久了？', accept: ['五年', '5年'], model: '五年' },
            { id: 'u4lsq2', type: 'short', q: '2. 动漫社现在有多少个成员？', accept: ['六十', '60'], model: '六十多个' },
            { id: 'u4lsq3', type: 'short', q: '3. 哪个社团的人数比动漫社多？', accept: ['篮球'], model: '篮球社' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 'u4lsq4', type: 'table', rows: [
            { label: '4. 绘画组做什么', accept: ['漫画', '画'], model: '每周二一起画漫画' },
            { label: '5. 配音组做什么', accept: ['配音', '配中文'], model: '每周四给动画片段配中文' },
            { label: '6. 角色扮演组的服装', accept: ['自己设计', '自己做'], model: '都是自己设计、自己做的' }
          ] }] },
        { instr: '根据听力片段的内容，选出最合适左边句子的结尾。', instrEn: 'Choose the best ending for each sentence.',
          questions: [{ id: 'u4lsmatch', type: 'match',
            options: { A: '获得了全市青少年美术比赛的二等奖。', B: '在艺术楼三楼举行。', C: '必须会画画。', D: '没有人会说你"幼稚"。', E: '每天下午都有活动。' },
            items: [
              { n: 7, stem: '去年，两位同学的漫画作品……', answer: 'A' },
              { n: 8, stem: '星期五的开放日……', answer: 'B' },
              { n: 9, stem: '雨晴说，在动漫社……', answer: 'D' }
            ] }] }
      ]
    },

    // ---------------------------------------------------------------- Listening HL
    {
      id: 'listen-hl', kind: 'listening', level: 'HL',
      label: '听力', labelEn: 'Listening (HL)',
      title: '追星，追的是什么？',
      textType: '播客 Podcast',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.0 }, '小林': { pitch: 1.3 }, '何老师': { pitch: 0.85 } },
      script: [
        ['主持人', '欢迎收听《青春对话》。今天我们聊"追星"。我们请来了高三学生小林，还有研究青少年文化的何老师。小林，你追星多久了？'],
        ['小林', '快四年了。我喜欢一个乐队，他们所有的演唱会视频我都看过。去年，我用自己攒了一年的零花钱，去上海看了他们的演唱会。'],
        ['主持人', '很多人觉得追星就是"花钱"和"疯狂"。你怎么看？'],
        ['小林', '确实有一些粉丝做得太过分，比如为了给偶像投票，一个人买几百张专辑，或者在网上骂别人的偶像。但是大多数粉丝不是这样的。我们粉丝群里有人组织给山区学校捐书，用的就是乐队的名字。'],
        ['何老师', '小林说的这一点很重要。追星其实是一种很典型的青少年次文化。年轻人通过追星找到一群有相同爱好的朋友，获得一种归属感。'],
        ['主持人', '那您觉得追星有什么风险吗？'],
        ['何老师', '有。最大的风险是把偶像当成生活的全部。一旦偶像出了负面新闻，有些粉丝会觉得整个世界都塌了。还有一些平台利用粉丝的感情，设计各种让人花钱的活动，这是需要警惕的。'],
        ['小林', '我同意。我自己的原则是：不借钱追星，也不因为追星耽误学习。说到底，我喜欢的是他们的音乐，还有他们一直坚持写自己的歌的态度。'],
        ['何老师', '这就是健康的追星。偶像就像一面镜子，你在他们身上看到的，其实是你想成为的那个自己。'],
        ['主持人', '说得真好。谢谢两位！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 'u4lhq1', type: 'short', q: '1. 小林追星多久了？', accept: ['四年', '4年'], model: '快四年了。' },
            { id: 'u4lhq2', type: 'short', q: '2. 小林用什么钱去看演唱会？', accept: ['零花钱', '攒'], model: '自己攒了一年的零花钱。' },
            { id: 'u4lhq3', type: 'short', q: '3. 小林提到了哪些过分的粉丝行为？写出两种。', parts: [
              { label: '(i)', accept: ['专辑', '投票', '骂'], model: '为了投票买几百张专辑' },
              { label: '(ii)', accept: ['专辑', '投票', '骂'], model: '在网上骂别人的偶像' }
            ] },
            { id: 'u4lhq4', type: 'short', q: '4. 小林的粉丝群做过什么好事？', accept: ['捐书'], model: '用乐队的名字给山区学校捐书。' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 'u4lhq5', type: 'table', rows: [
            { label: '5. 何老师认为追星能给年轻人带来什么', accept: ['朋友', '归属感'], model: '一群有相同爱好的朋友，一种归属感' },
            { label: '6. 追星最大的风险', accept: ['全部'], model: '把偶像当成生活的全部' },
            { label: '7. 何老师提醒大家警惕什么', accept: ['平台', '花钱'], model: '平台利用粉丝的感情，设计让人花钱的活动' }
          ] }] },
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 'u4lhq8', type: 'short', q: '8. 小林追星的原则是什么？写出一个。', accept: ['借钱', '耽误学习', '学习'], model: '不借钱追星 / 不因为追星耽误学习' },
            { id: 'u4lhq9', type: 'short', q: '9. 小林喜欢这个乐队的什么？', accept: ['音乐', '写自己的歌', '态度'], model: '他们的音乐，还有坚持写自己的歌的态度。' },
            { id: 'u4lhq10', type: 'short', q: '10. 何老师说偶像像什么？', accept: ['镜子'], model: '一面镜子' }
          ] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading SL
    {
      id: 'read-sl', kind: 'exam', level: 'SL',
      label: '阅读', labelEn: 'Reading (SL)',
      title: '旧停车场变成了滑板公园',
      textType: '新闻报道 News report',
      lines: [
        '上个周末，南方某市一个废弃了五年的停车场重新开放了。不过，',
        '这一次来的不是汽车，而是一群踩着滑板的年轻人。这里已经变',
        '成了全市第一个由市民参与设计的滑板公园。',
        '过去，城里的滑板爱好者找不到合适的地方练习，只能在广场和',
        '地下通道里滑，常常被保安赶走。去年，二十岁的大学生小吴在',
        '网上发起了一个调查，收集了两千多名滑板爱好者的意见，交给',
        '了区政府。没想到，政府很快就决定把旧停车场改建成公园。',
        '在设计的过程中，小吴和朋友们多次跟设计师开会，提出了不少',
        '建议：坡道要有高有低，新手和高手都能用；还要留出一块平地，',
        '给小朋友学滑板。公园旁边还建了一个小咖啡馆和休息区。',
        '开放当天，五十多岁的陈先生也带着十岁的儿子来了。"我年轻',
        '的时候也玩过滑板，那时候被人说是不务正业。"他笑着说，"现',
        '在儿子可以光明正大地滑，我真羡慕他。"公园每天早上七点开',
        '到晚上十点，免费对所有人开放。'
      ],
      groups: [
        { instr: '根据第1–3行，回答下面的问题。', instrEn: 'Using lines 1–3, answer the questions.',
          questions: [
            { id: 'u4rsq1', type: 'short', q: '1. 这个停车场有多久没有用了？', accept: ['五年', '5年'], model: '五年' },
            { id: 'u4rsq2', type: 'short', q: '2. 第1行中哪个词的意思是"不再使用"？', accept: ['废弃'], model: '废弃' },
            { id: 'u4rsq3', type: 'short', q: '3. 这个滑板公园有什么特别的地方？', accept: ['参与设计', '市民'], model: '它是全市第一个由市民参与设计的滑板公园。' }
          ] },
        { instr: '根据第4–7行，回答下面的问题。', instrEn: 'Using lines 4–7, answer the questions.',
          questions: [
            { id: 'u4rsq4', type: 'table', rows: [
              { label: '4. 以前滑板爱好者在哪里练习（写出一个）', accept: ['广场', '地下通道'], model: '广场 / 地下通道' },
              { label: '5. 小吴收集了多少人的意见', accept: ['两千', '2000', '二千'], model: '两千多名滑板爱好者' }
            ] },
            { id: 'u4rsq6', type: 'short', q: '6. 小吴把调查交给区政府以后，结果怎么样？', accept: ['改建', '公园'], model: '政府很快决定把旧停车场改建成滑板公园。' }
          ] },
        { instr: '根据第8–14行，判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'Lines 8–14: true or false? Justify. Both parts are needed to score.',
          questions: [{ id: 'u4rstf', type: 'tf', items: [
            { n: 7, stem: '公园的坡道都很高，只适合高手。', answer: false, accept: ['有高有低', '新手'], model: '坡道有高有低，新手和高手都能用。' },
            { n: 8, stem: '公园给小朋友留了一块地方学滑板。', answer: true, accept: ['平地'], model: '还要留出一块平地，给小朋友学滑板。' },
            { n: 9, stem: '陈先生年轻的时候没有玩过滑板。', answer: false, accept: ['也玩过'], model: '我年轻的时候也玩过滑板。' },
            { n: 10, stem: '进公园要买门票。', answer: false, accept: ['免费'], model: '公园免费对所有人开放。' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading HL
    {
      id: 'read-hl', kind: 'exam', level: 'HL',
      label: '阅读', labelEn: 'Reading (HL)',
      title: '"圈子"里的我们',
      textType: '专栏 Column',
      lines: [
        '"你是哪个圈的？"如果你常上网，一定听过这个问题。汉服圈、',
        '动漫圈、电竞圈、说唱圈……在互联网时代，几乎每一种爱好都',
        '形成了自己的"圈子"，有自己的语言、规矩，甚至"入圈"考试。',
        '社会学家认为，圈子满足了年轻人两个重要的需要。一是认同：',
        '在学校和家里，你的爱好也许没人理解，但在圈子里，大家一看',
        '就懂你。二是表达：许多年轻人在圈子里写文章、做视频、组织',
        '活动，第一次发现自己也能创造一些东西。',
        '然而，圈子也有它的"围墙"。有的圈子对新人很不友好，看不起',
        '"不够懂"的人；有的圈子之间互相攻击，把不同的爱好看成敌人。',
        '更值得注意的是，算法会不停地给你推荐你已经喜欢的内容，让',
        '你越来越难听到圈外的声音。久而久之，圈子就成了"回音室"。',
        '怎样才能既享受圈子带来的快乐，又不被它困住？一位研究青少',
        '年文化的学者建议：不妨同时加入两三个完全不同的圈子；遇到',
        '跟自己观点不同的人，先问"为什么"，而不是急着反驳。',
        '说到底，圈子应该是一扇门，而不是一堵墙。它让我们找到同类，',
        '也应该让我们更有勇气走出去，认识那些和我们不一样的人。'
      ],
      groups: [
        { instr: '根据第1–3行，回答下面的问题。', instrEn: 'Using lines 1–3, answer the questions.',
          questions: [
            { id: 'u4rhq1', type: 'short', q: '1. 写出文中提到的两个"圈子"。', parts: [
              { label: '(i)', accept: ['汉服', '动漫', '电竞', '说唱'], model: '汉服圈' },
              { label: '(ii)', accept: ['汉服', '动漫', '电竞', '说唱'], model: '动漫圈 / 电竞圈 / 说唱圈' }
            ] },
            { id: 'u4rhq2', type: 'short', q: '2. 每个圈子都有自己的什么？写出一样。', accept: ['语言', '规矩', '考试'], model: '语言 / 规矩 / "入圈"考试' }
          ] },
        { instr: '根据第4–7行，回答下面的问题。', instrEn: 'Using lines 4–7, answer the questions.',
          questions: [
            { id: 'u4rhq3', type: 'table', rows: [
              { label: '3. 圈子满足的第一个需要', accept: ['认同'], model: '认同' },
              { label: '4. 圈子满足的第二个需要', accept: ['表达'], model: '表达' }
            ] },
            { id: 'u4rhq5', type: 'short', q: '5. 第5–6行"大家一看就懂你"是什么意思？', accept: ['理解', '不用解释', '马上'], model: '不用解释，大家马上就能理解你。' }
          ] },
        { instr: '根据第8–11行，回答下面的问题。', instrEn: 'Using lines 8–11, answer the questions.',
          questions: [
            { id: 'u4rhq6', type: 'short', q: '6. 有的圈子对新人怎么样？', accept: ['不友好', '看不起'], model: '很不友好，看不起"不够懂"的人。' },
            { id: 'u4rhq7', type: 'short', q: '7. 为什么算法会让人越来越难听到圈外的声音？', accept: ['推荐', '已经喜欢'], model: '它会不停地推荐你已经喜欢的内容。' },
            { id: 'u4rhq8', type: 'short', q: '8. 文中哪个词指"只能听到跟自己一样的声音的地方"？', accept: ['回音室'], model: '回音室' }
          ] },
        { instr: '根据第12–16行，判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'Lines 12–16: true or false? Justify. Both parts are needed to score.',
          questions: [{ id: 'u4rhtf', type: 'tf', items: [
            { n: 9, stem: '学者建议只加入一个圈子。', answer: false, accept: ['两三个'], model: '不妨同时加入两三个完全不同的圈子。' },
            { n: 10, stem: '遇到观点不同的人，学者建议马上反驳。', answer: false, accept: ['先问', '不是急着反驳'], model: '先问"为什么"，而不是急着反驳。' },
            { n: 11, stem: '作者认为，圈子应该是一扇门。', answer: true, accept: ['一扇门'], model: '圈子应该是一扇门，而不是一堵墙。' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- Writing
    {
      id: 'writing', kind: 'writing', level: 'SL/HL',
      label: '写作', labelEn: 'Writing',
      title: '写作 Writing',
      sl: {
        range: [300, 480],
        instr: '从下面的题目中任选一题作答。字数为300–480之间。',
        prompts: [
          { id: 'u4-w-sl-1', text: '你参加了一次次文化活动（例如汉服节、街舞比赛、动漫展）。请从下面的文本类型中选择一个，记录这次经历和你的感受。', types: ['日记', '博客', '帖子'] },
          { id: 'u4-w-sl-2', text: '你想在学校成立一个新社团（例如滑板社、说唱社、电竞社）。请从下面的文本类型中选择一个，介绍这个社团，并邀请同学们加入。', types: ['演讲', '帖子', '邮件'] },
          { id: 'u4-w-sl-3', text: '你的父母不太理解你的爱好。请从下面的文本类型中选择一个，向他们介绍你的爱好，并说明它对你的意义。', types: ['信', '邮件', '日记'] }
        ]
      },
      hl: {
        range: [540, 720],
        instr: '从下面的题目中任选一题作答。字数为540–720之间。',
        prompts: [
          { id: 'u4-w-hl-1', text: '有人说："次文化只是年轻人一时的热闹。"你同意吗？请从下面的文本类型中选择一个，发表你的看法。', types: ['专栏', '演讲', '辩论'] },
          { id: 'u4-w-hl-2', text: '你所在的城市打算把一栋旧建筑改成年轻人的活动空间（例如滑板公园、街舞室）。请从下面的文本类型中选择一个，分析这个计划的利与弊，并发表你的看法。', types: ['专栏', '博客', '信'] },
          { id: 'u4-w-hl-3', text: '"追星对青少年的影响弊大于利。"请从下面的文本类型中选择一个，表达你的观点。', types: ['辩论', '演讲', '专栏'] }
        ]
      }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
