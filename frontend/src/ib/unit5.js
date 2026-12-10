// IB Chinese B — Theme 1 Identities, Unit 5 语言与身份认同 Language and Identity.
// Same structure, section order, question formats and word counts as Units 1 to 4 (the iChinese 3
// coursebook formula). All passages, scripts and questions are original to Mandalink.
// Question types are documented at the top of unit1.js; TEXT_TYPES (the writing format guides) live there too.

export const UNIT5 = {
  id: 'u5',
  themeNo: 1,
  themeZh: '身份认同',
  themeEn: 'Identities',
  no: 5,
  zh: '语言与身份认同',
  en: 'Language and Identity',
  intro: '我们说的语言，决定了我们怎样表达自己，也影响着别人怎样看我们。本单元通过母语、方言、网络流行语和手语等话题，探讨语言和身份认同的关系。',
  sections: [
    // ---------------------------------------------------------------- Text 1
    {
      id: 'text1', kind: 'text', level: 'SL',
      label: '课文一', labelEn: 'Text 1',
      title: '我家的"中英文大杂烩"',
      textType: '邮件 Email',
      meta: [['发件人', '李安娜'], ['收件人', '王小雪'], ['标题', '我家的"中英文大杂烩"']],
      paragraphs: [
        '小雪：你好！好久没联系了。上次你问我，在伦敦生活了五年，中文会不会退步。今天我就跟你说说我家的"语言故事"。',
        '在家里，我和弟弟说话常常是中英文夹在一起的，比如"我今天的homework太多了"、"这个周末我们去shopping吧"。爸爸妈妈听得懂，可是奶奶从中国来看我们的时候，一句也听不明白，还以为我们在说暗号。',
        '那次以后，我觉得很{{6}}。我{{7}}发现，自己很多词只会用英文说，比如"作业"和"购物"，我都要想一会儿才说得出来。{{8}}，我给自己定了一个规矩：在家只说中文，说错了也没关系。弟弟一开始很不{{9}}，可是一个月以后，我们俩的中文都进步了不少，奶奶在视频里{{10}}夸我们。',
        '我现在明白了，语言不只是交流的工具。我说中文的时候，就会想起奶奶包的饺子、春节的鞭炮声，好像离家乡近了一点儿。如果我把中文忘了，就好像丢掉了自己的一部分。',
        '你呢？你在国际学校每天说英文，会不会也遇到这样的问题？等你回信！安娜'
      ],
      words: [
        ['大杂烩', 'dàzáhuì', 'hotchpotch, mixture'], ['联系', 'liánxì', 'to keep in touch'], ['退步', 'tuìbù', 'to get worse, to slip'],
        ['夹', 'jiā', 'to mix in, to squeeze in between'], ['暗号', 'ànhào', 'secret code'], ['惭愧', 'cánkuì', 'ashamed'],
        ['购物', 'gòuwù', 'shopping'], ['进步', 'jìnbù', 'to improve'], ['夸', 'kuā', 'to praise'],
        ['交流', 'jiāoliú', 'to communicate'], ['工具', 'gōngjù', 'tool'], ['鞭炮', 'biānpào', 'firecrackers'],
        ['家乡', 'jiāxiāng', 'hometown'], ['国际学校', 'guójì xuéxiào', 'international school']
      ],
      groups: [
        { instr: '根据①，填写下面的表格。', instrEn: 'Using paragraph 1, complete the table.',
          questions: [{ id: 'u5t1q1', type: 'table', rows: [
            { label: '1. 写邮件的人', accept: ['安娜', '李安娜'], model: '李安娜' },
            { label: '2. 安娜现在在哪里生活', accept: ['伦敦'], model: '伦敦' },
            { label: '3. 她在那里生活了多久', accept: ['五年', '5年'], model: '五年' }
          ] }] },
        { instr: '根据②，回答下面的问题。', instrEn: 'Using paragraph 2, answer the questions.',
          questions: [
            { id: 'u5t1q4', type: 'short', q: '4. 安娜和弟弟在家里怎么说话？', accept: ['中英文', '夹'], model: '中英文夹在一起说。' },
            { id: 'u5t1q5', type: 'short', q: '5. 奶奶听不明白，她以为他们在做什么？', accept: ['暗号'], model: '以为他们在说暗号。' }
          ] },
        { instr: '根据③，从下面提供的词汇中选出合适的词填空。', instrEn: 'Using paragraph 3, fill each numbered gap with a word from the box.',
          questions: [{ id: 'u5t1gap', type: 'gap',
            bank: ['惭愧', '这才', '于是', '习惯', '常常', '骄傲', '已经', '而且'],
            gaps: [{ n: 6, answer: '惭愧' }, { n: 7, answer: '这才' }, { n: 8, answer: '于是' }, { n: 9, answer: '习惯' }, { n: 10, answer: '常常' }] }] },
        { instr: '根据④和⑤，选出最合适左边句子的结尾。', instrEn: 'Using paragraphs 4–5, choose the best ending for each sentence.',
          questions: [{ id: 'u5t1match', type: 'match',
            options: { A: '交流的工具。', B: '就会想起奶奶包的饺子。', C: '就好像丢掉了自己的一部分。', D: '中文一定会退步。', E: '每天说英文。' },
            items: [
              { n: 11, stem: '安娜说中文的时候……', answer: 'B' },
              { n: 12, stem: '安娜觉得，如果把中文忘了……', answer: 'C' },
              { n: 13, stem: '小雪在国际学校……', answer: 'E' }
            ] }] },
        { instr: '根据④，回答下面的问题。', instrEn: 'Using paragraph 4, answer the question.',
          questions: [{ id: 'u5t1q14', type: 'short', q: '14. 安娜现在明白了，语言不只是什么？', accept: ['工具', '交流'], model: '交流的工具。' }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['一句也听不明白', 'could not understand a single sentence'], ['说错了也没关系', 'it does not matter if I get it wrong'], ['好像离家乡近了一点儿', 'as if I were a little closer to home']] }
    },

    // ---------------------------------------------------------------- Text 2
    {
      id: 'text2', kind: 'text', level: 'SL',
      label: '课文二', labelEn: 'Text 2',
      title: '和爷爷一起拍上海话视频',
      textType: '采访 Interview',
      meta: [['栏目', '校园人物'], ['采访对象', '高二学生 陈思远']],
      paragraphs: [
        '记者：思远，听说你在网上开了一个教上海话的频道，已经有两万多人关注了。你为什么想做这件事？\n思远：一开始是因为我爷爷。爷爷八十岁了，平时只说上海话。有一次他跟我说："再过几十年，可能就没人会说上海话了。"这句话让我很难过。',
        '记者：你自己会说上海话吗？\n思远：小时候会。上学以后，学校里大家都说普通话，我就慢慢忘了，现在只能听懂，不太会说。所以拍视频也是我重新学习的过程。',
        '记者：你的视频是怎么拍的？\n思远：每个视频三分钟左右。爷爷教一句日常用语，比如怎么问路、怎么在菜市场买菜，我在旁边跟着学，最后再加上字幕和普通话的解释。爷爷说错的时候，我们也不剪掉，观众说这样最真实。',
        '记者：观众的反应怎么样？\n思远：比我想的好多了。很多在外地工作的上海人留言说，听到爷爷的声音就想家了。还有一些从外地搬来的"新上海人"告诉我，学了几句上海话以后，跟邻居的关系变好了。',
        '记者：你觉得方言和普通话是什么关系？\n思远：普通话让全国的人能互相交流，这很重要。但是方言里有一个地方的历史和生活习惯。我希望大家不用二选一，两种都会说，才是最好的。'
      ],
      words: [
        ['频道', 'píndào', 'channel'], ['关注', 'guānzhù', 'to follow (online)'], ['普通话', 'pǔtōnghuà', 'Mandarin, standard Chinese'],
        ['过程', 'guòchéng', 'process'], ['日常用语', 'rìcháng yòngyǔ', 'everyday phrases'], ['菜市场', 'càishìchǎng', 'food market'],
        ['字幕', 'zìmù', 'subtitles'], ['解释', 'jiěshì', 'explanation'], ['剪', 'jiǎn', 'to cut'],
        ['真实', 'zhēnshí', 'real, genuine'], ['反应', 'fǎnyìng', 'reaction'], ['想家', 'xiǎngjiā', 'homesick'],
        ['方言', 'fāngyán', 'dialect'], ['二选一', 'èr xuǎn yī', 'to choose one of two']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 'u5t2q1', type: 'short', q: '1. 思远的频道有多少人关注？', accept: ['两万', '20000', '2万'], model: '两万多人' },
            { id: 'u5t2q2', type: 'short', q: '2. 爷爷的哪句话让思远很难过？', accept: ['没人会说'], model: '"再过几十年，可能就没人会说上海话了。"' },
            { id: 'u5t2q3', type: 'short', q: '3. 思远为什么慢慢忘了上海话？', accept: ['普通话', '上学'], model: '上学以后，学校里大家都说普通话。' }
          ] },
        { instr: '根据③，回答下面的问题。', instrEn: 'Using paragraph 3, answer the questions.',
          questions: [
            { id: 'u5t2q4', type: 'short', q: '4. 每个视频大概多长？', accept: ['三分钟', '3分钟'], model: '三分钟左右' },
            { id: 'u5t2q5', type: 'short', q: '5. 爷爷说错的时候，他们为什么不剪掉？', accept: ['真实'], model: '观众说这样最真实。' }
          ] },
        { instr: '根据④和⑤，填写下面的表格。', instrEn: 'Using paragraphs 4–5, complete the table.',
          questions: [{ id: 'u5t2q6', type: 'table', rows: [
            { label: '6. 在外地工作的上海人的反应', accept: ['想家'], model: '听到爷爷的声音就想家了。' },
            { label: '7. "新上海人"学了上海话以后的变化', accept: ['邻居', '关系'], model: '跟邻居的关系变好了。' },
            { label: '8. 思远对方言和普通话的希望', accept: ['两种都会', '不用二选一'], model: '不用二选一，两种都会说。' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['这句话让我很难过', 'those words made me very sad'], ['比我想的好多了', 'much better than I expected'], ['不用二选一', 'there is no need to choose one over the other']] }
    },

    // ---------------------------------------------------------------- Text 3
    {
      id: 'text3', kind: 'text', level: 'SL',
      label: '课文三', labelEn: 'Text 3',
      title: '网络流行语对汉语利大于弊',
      textType: '辩论 Debate speech',
      meta: [['辩题', '网络流行语对汉语利大于弊'], ['发言人', '正方一辩 刘欣']],
      paragraphs: [
        '主席、评委、对方辩友、各位同学：大家好！今天我方的观点是：网络流行语对汉语利大于弊。',
        '首先，语言本来就是在不断变化的。"沙发"、"幽默"这些词，过去也曾经是从外语来的新词。今天的网络流行语，也许就是明天词典里的正式词语。像"点赞"这样的词，已经被收进了词典，连新闻里也常常用。',
        '其次，网络流行语往往简单、生动，能表达一些普通词语表达不了的感受。比如"躺平"，短短两个字，就说出了很多年轻人面对压力时的复杂心情。',
        '第三，网络流行语让不同年龄的人有了新的交流话题。我的爸爸妈妈为了跟我聊天，专门去学了不少流行语，我们家的饭桌上因此多了很多笑声。',
        '当然，我方也承认，在正式的写作中，应该少用流行语。但这不是流行语的错，而是使用场合的问题。所以，我方坚持认为：网络流行语对汉语利大于弊。谢谢！'
      ],
      words: [
        ['辩题', 'biàntí', 'debate motion'], ['评委', 'píngwěi', 'judge'], ['流行语', 'liúxíngyǔ', 'buzzword, slang'],
        ['利大于弊', 'lì dà yú bì', 'the pros outweigh the cons'], ['不断', 'búduàn', 'constantly'], ['幽默', 'yōumò', 'humour'],
        ['曾经', 'céngjīng', 'once, at one time'], ['词典', 'cídiǎn', 'dictionary'], ['点赞', 'diǎnzàn', 'to "like" (a post)'],
        ['生动', 'shēngdòng', 'vivid, lively'], ['躺平', 'tǎngpíng', 'to "lie flat", to opt out'], ['复杂', 'fùzá', 'complicated'],
        ['话题', 'huàtí', 'topic'], ['场合', 'chǎnghé', 'occasion, setting']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 'u5t3q1', type: 'short', q: '1. 刘欣的观点是什么？', accept: ['利大于弊'], model: '网络流行语对汉语利大于弊。' },
            { id: 'u5t3q2', type: 'short', q: '2. 刘欣举了哪两个过去也是新词的例子？', parts: [
              { label: '(i)', accept: ['沙发', '幽默'], model: '沙发' },
              { label: '(ii)', accept: ['沙发', '幽默'], model: '幽默' }
            ] },
            { id: 'u5t3q3', type: 'short', q: '3. 哪个流行语已经被收进了词典？', accept: ['点赞'], model: '点赞' }
          ] },
        { instr: '根据③和④，填写下面的表格。', instrEn: 'Using paragraphs 3–4, complete the table.',
          questions: [{ id: 'u5t3q4', type: 'table', rows: [
            { label: '4. 网络流行语的特点', accept: ['简单', '生动'], model: '简单、生动' },
            { label: '5. "躺平"说出了什么', accept: ['复杂', '心情', '压力'], model: '很多年轻人面对压力时的复杂心情' },
            { label: '6. 刘欣的父母为什么学流行语', accept: ['聊天'], model: '为了跟她聊天' }
          ] }] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the questions.',
          questions: [
            { id: 'u5t3q7', type: 'short', q: '7. 刘欣承认什么？', accept: ['正式', '少用'], model: '在正式的写作中，应该少用流行语。' },
            { id: 'u5t3q8', type: 'short', q: '8. 文中哪个词的意思是"在什么时间、什么地方、什么情况下"？', accept: ['场合'], model: '场合' }
          ] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['也许就是明天词典里的正式词语', 'may be tomorrow\'s dictionary words'], ['短短两个字', 'in just two characters'], ['这不是流行语的错，而是使用场合的问题', 'it is not the buzzwords\' fault, but a question of where they are used']] }
    },

    // ---------------------------------------------------------------- HL Text
    {
      id: 'texthl', kind: 'text', level: 'HL',
      label: '高级课文', labelEn: 'HL Text',
      title: '我的两个名字',
      textType: '散文 Personal essay',
      meta: [['作者', '周安妮']],
      paragraphs: [
        '我有两个名字。在学校，老师和同学叫我Annie；回到家，妈妈叫我"安安"。小时候，我以为这只是两个称呼；长大以后才发现，这两个名字背后，是两个不太一样的我。',
        '我出生在温哥华，父母是从广州来的移民。在家里，我们说粤语；出了家门，我说英语。我的英语没有口音，同学们常常忘了我是华人。可是每次填表格，看到"母语"那一栏，我都会犹豫很久：我的母语到底是哪一种？',
        '十二岁那年，妈妈坚持送我去周末中文学校。我很不情愿：别的同学周六在踢球、看电影，我却要坐在教室里写汉字。有一次，我把"安"字下面的"女"写成了"子"，老师笑着说："你把自己写成\'字\'了。"全班哄堂大笑，我却难过得想哭。',
        '真正改变我的，是十五岁那年回广州看外婆。外婆不会说英语，我的粤语也只够说几句简单的话。在她生病住院的那几天，我很想告诉她我有多爱她，却怎么也找不到合适的词。那种说不出口的感觉，比任何一次考试失败都让我难受。',
        '从那以后，我开始认真学中文，还主动用粤语跟妈妈聊天。现在，我写的汉字还是不太好看，说话也偶尔会夹着英文，但我不再觉得自己"不够中国"或者"不够加拿大"。Annie和安安，都是我。两种语言不是把我分成了两半，而是让我比别人多了一个世界。'
      ],
      words: [
        ['称呼', 'chēnghu', 'form of address, name'], ['移民', 'yímín', 'immigrant'], ['粤语', 'yuèyǔ', 'Cantonese'],
        ['口音', 'kǒuyīn', 'accent'], ['华人', 'huárén', 'ethnic Chinese person'], ['表格', 'biǎogé', 'form'],
        ['母语', 'mǔyǔ', 'mother tongue'], ['坚持', 'jiānchí', 'to insist'], ['不情愿', 'bù qíngyuàn', 'unwilling, reluctant'],
        ['哄堂大笑', 'hōngtáng dàxiào', 'the whole room bursts out laughing'], ['外婆', 'wàipó', 'grandmother (mother\'s mother)'], ['住院', 'zhùyuàn', 'to be in hospital'],
        ['合适', 'héshì', 'suitable, right'], ['说不出口', 'shuō bu chū kǒu', 'cannot bring oneself to say'], ['偶尔', 'ǒu\'ěr', 'occasionally'],
        ['分成', 'fēnchéng', 'to split into']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 'u5thq1', type: 'short', q: '1. 在家里，妈妈叫作者什么？', accept: ['安安'], model: '安安' },
            { id: 'u5thq2', type: 'short', q: '2. 作者的父母是从哪里来的？', accept: ['广州'], model: '广州' },
            { id: 'u5thq3', type: 'short', q: '3. 填表格的时候，作者为什么会犹豫？', accept: ['母语'], model: '她不知道自己的母语到底是哪一种。' }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 'u5thq4', type: 'short', q: '4. 作者为什么不愿意去中文学校？', accept: ['踢球', '看电影', '周六'], model: '别的同学周六在踢球、看电影，她却要坐在教室里写汉字。' },
            { id: 'u5thq5', type: 'short', q: '5. 作者把"安"字写成了哪个字？', accept: ['字'], model: '"字"' },
            { id: 'u5thq6', type: 'short', q: '6. 文中哪个成语的意思是"整个房间的人一起大笑"？', accept: ['哄堂大笑'], model: '哄堂大笑' },
            { id: 'u5thq7', type: 'short', q: '7. 外婆住院的时候，作者遇到了什么困难？', accept: ['找不到合适的词', '说不出口', '合适的词'], model: '她很想告诉外婆自己有多爱她，却找不到合适的词。' }
          ] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the question.',
          questions: [
            { id: 'u5thq8', type: 'short', q: '8. 作者现在怎样看自己的两种语言？', accept: ['多了一个世界', '世界'], model: '两种语言不是把她分成两半，而是让她比别人多了一个世界。' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify with words from the text. Both parts are needed to score.',
          questions: [{ id: 'u5thtf', type: 'tf', items: [
            { n: 9, stem: '作者说英语有口音。', answer: false, accept: ['没有口音'], model: '我的英语没有口音。' },
            { n: 10, stem: '作者的外婆会说英语。', answer: false, accept: ['不会说英语'], model: '外婆不会说英语。' },
            { n: 11, stem: '作者现在说话有时候还会夹着英文。', answer: true, accept: ['偶尔', '夹着英文'], model: '说话也偶尔会夹着英文。' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['这两个名字背后，是两个不太一样的我', 'behind these two names are two rather different versions of me'], ['比任何一次考试失败都让我难受', 'hurt more than failing any exam'], ['让我比别人多了一个世界', 'gave me one more world than other people have']] }
    },

    // ---------------------------------------------------------------- Listening SL
    {
      id: 'listen-sl', kind: 'listening', level: 'SL',
      label: '听力', labelEn: 'Listening (SL)',
      title: '国际母语日："一句话的旅行"',
      textType: '校园广播 School radio',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.0 }, '马丽娜': { pitch: 1.3 } },
      script: [
        ['主持人', '同学们好！二月二十一日是国际母语日。我们学校有来自二十多个国家的学生，今年学生会准备了一个特别的活动。下面请活动负责人马丽娜给大家介绍一下。'],
        ['马丽娜', '大家好！我叫马丽娜，我爸爸是西班牙人，妈妈是中国人。今年的活动叫"一句话的旅行"。'],
        ['主持人', '什么是"一句话的旅行"？'],
        ['马丽娜', '我们请每个同学用自己的母语写一句"欢迎你"，贴在学校大厅的墙上。现在已经收集到了三十七种语言，有的语言我们连名字都没听说过。'],
        ['主持人', '除了这面墙，还有什么活动？'],
        ['马丽娜', '星期三中午，食堂有"母语午餐"，每张桌子用一种语言聊天。星期五下午在礼堂，有同学会用自己的母语朗诵诗歌，大屏幕上会有中文翻译。'],
        ['主持人', '你为什么想办这个活动？'],
        ['马丽娜', '因为在我们学校，大家上课都说英语或者中文，很多同学的母语慢慢就不用了。我自己就是这样，我的西班牙语已经比小时候差多了。我希望大家记得，自己的母语也是一种宝贵的财富。'],
        ['主持人', '想参加朗诵的同学怎么报名？'],
        ['马丽娜', '星期二之前，把诗歌发到学生会的邮箱就可以了。诗不用很长，一分钟以内就行。'],
        ['主持人', '谢谢丽娜！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 'u5lsq1', type: 'short', q: '1. 国际母语日是哪一天？', accept: ['二月二十一', '2月21'], model: '二月二十一日' },
            { id: 'u5lsq2', type: 'short', q: '2. 学校的学生来自多少个国家？', accept: ['二十多', '20'], model: '二十多个国家' },
            { id: 'u5lsq3', type: 'short', q: '3. 马丽娜的爸爸是哪国人？', accept: ['西班牙'], model: '西班牙人' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 'u5lsq4', type: 'table', rows: [
            { label: '4. 大厅墙上贴的是什么', accept: ['欢迎你', '欢迎'], model: '每个同学用母语写的一句"欢迎你"' },
            { label: '5. 已经收集到多少种语言', accept: ['三十七', '37'], model: '三十七种' },
            { label: '6. 星期三中午的活动', accept: ['母语午餐', '午餐'], model: '"母语午餐"，每张桌子用一种语言聊天' }
          ] }] },
        { instr: '根据听力片段的内容，选出最合适左边句子的结尾。', instrEn: 'Choose the best ending for each sentence.',
          questions: [{ id: 'u5lsmatch', type: 'match',
            options: { A: '大屏幕上会有中文翻译。', B: '已经比小时候差多了。', C: '一种宝贵的财富。', D: '必须超过五分钟。', E: '只能说英语。' },
            items: [
              { n: 7, stem: '星期五的诗歌朗诵……', answer: 'A' },
              { n: 8, stem: '马丽娜的西班牙语……', answer: 'B' },
              { n: 9, stem: '马丽娜希望大家记得，母语是……', answer: 'C' }
            ] }] }
      ]
    },

    // ---------------------------------------------------------------- Listening HL
    {
      id: 'listen-hl', kind: 'listening', level: 'HL',
      label: '听力', labelEn: 'Listening (HL)',
      title: '有了翻译软件，还要学外语吗？',
      textType: '播客 Podcast',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.0 }, '王凯': { pitch: 0.8 }, '苏老师': { pitch: 1.2 } },
      script: [
        ['主持人', '欢迎收听《青春对话》。现在手机上的翻译软件越来越厉害，很多人开始问：我们还需要花好几年学外语吗？今天我们请来了高二学生王凯，还有做了二十年翻译的苏老师。王凯，你怎么看？'],
        ['王凯', '我觉得以后学外语的人会越来越少。上个暑假我去日本旅行，一句日语也不会，可是靠手机翻译，问路、点菜、买东西都没有问题。既然机器能做，为什么还要自己花那么多时间呢？'],
        ['苏老师', '旅行的时候，翻译软件确实很方便。但你有没有想过，你跟当地人只是交换了信息，并没有真正交流？'],
        ['王凯', '这有什么区别吗？'],
        ['苏老师', '区别很大。语言里有文化、有幽默、有感情。比如中文说"你吃了吗"，其实是打招呼，机器直接翻译成英文，外国人可能以为你要请他吃饭。还有笑话和诗歌，很多时候是翻译不出来的。'],
        ['王凯', '可是机器会越来越聪明的。'],
        ['苏老师', '这一点我同意。所以我认为，以后学外语的目的会变。过去很多人学外语是为了找工作，以后更多是为了理解别人的想法和文化。而且学外语本身也是一种锻炼，能让人更有耐心。'],
        ['王凯', '听您这么说，我觉得学外语有点儿像学游泳：就算有船，自己会游，感觉也是不一样的。'],
        ['苏老师', '这个比喻很好！我建议大家把翻译软件当成一个助手，而不是用它代替自己的大脑。'],
        ['主持人', '谢谢两位！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 'u5lhq1', type: 'short', q: '1. 苏老师做翻译多少年了？', accept: ['二十', '20'], model: '二十年' },
            { id: 'u5lhq2', type: 'short', q: '2. 王凯在日本靠手机翻译做了哪些事？写出两件。', parts: [
              { label: '(i)', accept: ['问路', '点菜', '买东西'], model: '问路' },
              { label: '(ii)', accept: ['问路', '点菜', '买东西'], model: '点菜 / 买东西' }
            ] },
            { id: 'u5lhq3', type: 'short', q: '3. 苏老师认为，王凯跟当地人只是做了什么？', accept: ['交换', '信息'], model: '只是交换了信息，并没有真正交流。' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 'u5lhq4', type: 'table', rows: [
            { label: '4. "你吃了吗"的真正意思', accept: ['打招呼'], model: '打招呼' },
            { label: '5. 机器很难翻译的东西（写出一种）', accept: ['笑话', '诗歌', '幽默', '感情'], model: '笑话 / 诗歌' },
            { label: '6. 过去很多人学外语的目的', accept: ['找工作', '工作'], model: '为了找工作' },
            { label: '7. 苏老师认为以后学外语的目的', accept: ['理解', '想法', '文化'], model: '为了理解别人的想法和文化' }
          ] }] },
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 'u5lhq8', type: 'short', q: '8. 王凯把学外语比作什么？', accept: ['游泳'], model: '学游泳' },
            { id: 'u5lhq9', type: 'short', q: '9. 苏老师建议大家怎样使用翻译软件？', accept: ['助手'], model: '把它当成一个助手，而不是代替自己的大脑。' }
          ] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading SL
    {
      id: 'read-sl', kind: 'exam', level: 'SL',
      label: '阅读', labelEn: 'Reading (SL)',
      title: '一家"安静"的咖啡馆',
      textType: '新闻报道 News report',
      lines: [
        '在城市东边的一条小街上，有一家特别安静的咖啡馆。店里的六名',
        '员工都是聋人。顾客点咖啡不用说话，只要指一指菜单上的图片，',
        '或者用店里教的简单手语就可以了。',
        '咖啡馆的老板林女士有一个听障的女儿。她发现，很多聋人大学毕',
        '业以后很难找到工作，不是因为能力不够，而是因为别人不懂得怎',
        '样跟他们交流。三年前，她决定开一家咖啡馆，专门请聋人员工。',
        '每张桌子上都放着一张卡片，上面画着"你好"、"谢谢"、"好喝"',
        '等十个常用手语。不少顾客第一次来的时候有点儿紧张，但离开的',
        '时候，都会用刚学会的手语对店员说"谢谢"。',
        '店里的咖啡师小杨说，以前他觉得自己和世界之间隔着一堵墙，现',
        '在每天都有陌生人主动学他的语言。"手语也是一种语言，"他用手',
        '语告诉记者，"它有自己的语法，也有自己的方言。"现在，咖啡馆',
        '每个月还会开一次免费的手语课，每次的名额很快就满了。'
      ],
      groups: [
        { instr: '根据第1–3行，回答下面的问题。', instrEn: 'Using lines 1–3, answer the questions.',
          questions: [
            { id: 'u5rsq1', type: 'short', q: '1. 咖啡馆里有多少名员工？', accept: ['六', '6'], model: '六名' },
            { id: 'u5rsq2', type: 'short', q: '2. 顾客怎么点咖啡？写出一种方法。', accept: ['图片', '指', '手语'], model: '指一指菜单上的图片 / 用简单的手语' },
            { id: 'u5rsq3', type: 'short', q: '3. 第2行中哪个词指"听不见声音的人"？', accept: ['聋人'], model: '聋人' }
          ] },
        { instr: '根据第4–6行，回答下面的问题。', instrEn: 'Using lines 4–6, answer the questions.',
          questions: [
            { id: 'u5rsq4', type: 'table', rows: [
              { label: '4. 林女士家里谁听不见', accept: ['女儿'], model: '她的女儿' },
              { label: '5. 很多聋人找不到工作的真正原因', accept: ['交流', '不懂得'], model: '别人不懂得怎样跟他们交流。' }
            ] },
            { id: 'u5rsq6', type: 'short', q: '6. 林女士是什么时候开咖啡馆的？', accept: ['三年前', '3年前'], model: '三年前' }
          ] },
        { instr: '根据第7–13行，判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'Lines 7–13: true or false? Justify. Both parts are needed to score.',
          questions: [{ id: 'u5rstf', type: 'tf', items: [
            { n: 7, stem: '桌上的卡片画着二十个常用手语。', answer: false, accept: ['十个'], model: '上面画着"你好"、"谢谢"、"好喝"等十个常用手语。' },
            { n: 8, stem: '很多顾客离开的时候会用手语说"谢谢"。', answer: true, accept: ['谢谢', '刚学会'], model: '离开的时候，都会用刚学会的手语对店员说"谢谢"。' },
            { n: 9, stem: '小杨认为手语没有自己的语法。', answer: false, accept: ['有自己的语法'], model: '它有自己的语法，也有自己的方言。' },
            { n: 10, stem: '咖啡馆的手语课要交钱。', answer: false, accept: ['免费'], model: '咖啡馆每个月还会开一次免费的手语课。' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading HL
    {
      id: 'read-hl', kind: 'exam', level: 'HL',
      label: '阅读', labelEn: 'Reading (HL)',
      title: '当一种语言消失的时候',
      textType: '专栏 Column',
      lines: [
        '据估计，今天世界上大约有七千种语言。然而，语言学家担心，到',
        '本世纪末，其中将近一半可能会消失。平均每隔几个星期，就有一',
        '种语言的最后一个说话人离开人世，那种语言也就跟着沉默了。',
        '有人会问：少几种语言，不是让交流更方便吗？问题在于，语言不',
        '只是交流的工具，也是一个民族认识世界的方式。有的语言里，表示',
        '亲戚的词分得特别细；有的语言几乎不说"左"和"右"，而是用"东',
        '南西北"来说方向。一种语言消失了，这些知识也会跟着消失。',
        '语言为什么会消失？最主要的原因，是年轻一代不再使用它。为了',
        '上学、找工作，很多父母宁愿孩子只学"有用"的大语言。久而久之，',
        '祖辈的语言只在老人之间流传，最后被彻底遗忘。',
        '好在，越来越多的人开始行动。有人用录音和视频记录老人讲的',
        '故事，有人为只有口语的语言编写课本，还有一些年轻人在社交',
        '媒体上用祖辈的语言唱歌、写诗，让它重新"酷"了起来。',
        '保护一种语言，并不需要每个人都成为语言学家。也许，只要从回',
        '家多跟爷爷奶奶说几句家乡话开始。'
      ],
      groups: [
        { instr: '根据第1–3行，回答下面的问题。', instrEn: 'Using lines 1–3, answer the questions.',
          questions: [
            { id: 'u5rhq1', type: 'short', q: '1. 今天世界上大约有多少种语言？', accept: ['七千', '7000'], model: '大约七千种' },
            { id: 'u5rhq2', type: 'short', q: '2. 语言学家担心什么？', accept: ['一半', '消失'], model: '到本世纪末，将近一半的语言可能会消失。' },
            { id: 'u5rhq3', type: 'short', q: '3. 第3行"那种语言也就跟着沉默了"是什么意思？', accept: ['没有人说', '消失', '没人说'], model: '再也没有人说那种语言了，它消失了。' }
          ] },
        { instr: '根据第4–7行，回答下面的问题。', instrEn: 'Using lines 4–7, answer the questions.',
          questions: [
            { id: 'u5rhq4', type: 'short', q: '4. 作者认为，语言除了是交流的工具，还是什么？', accept: ['认识世界的方式', '认识世界'], model: '一个民族认识世界的方式。' },
            { id: 'u5rhq5', type: 'table', rows: [
              { label: '5. 有的语言里分得特别细的词', accept: ['亲戚'], model: '表示亲戚的词' },
              { label: '6. 有的语言用什么来说方向', accept: ['东南西北', '东', '西'], model: '"东南西北"' }
            ] }
          ] },
        { instr: '根据第8–10行，回答下面的问题。', instrEn: 'Using lines 8–10, answer the questions.',
          questions: [
            { id: 'u5rhq7', type: 'short', q: '7. 语言消失最主要的原因是什么？', accept: ['不再使用', '年轻一代'], model: '年轻一代不再使用它。' },
            { id: 'u5rhq8', type: 'short', q: '8. 第10行中哪个词的意思是"完完全全地"？', accept: ['彻底'], model: '彻底' }
          ] },
        { instr: '根据第11–15行，判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'Lines 11–15: true or false? Justify. Both parts are needed to score.',
          questions: [{ id: 'u5rhtf', type: 'tf', items: [
            { n: 9, stem: '有人为只有口语的语言编写课本。', answer: true, accept: ['编写课本'], model: '有人为只有口语的语言编写课本。' },
            { n: 10, stem: '作者认为，保护语言需要每个人都成为语言学家。', answer: false, accept: ['并不需要'], model: '保护一种语言，并不需要每个人都成为语言学家。' },
            { n: 11, stem: '有些年轻人在社交媒体上用祖辈的语言唱歌。', answer: true, accept: ['唱歌', '社交媒体'], model: '一些年轻人在社交媒体上用祖辈的语言唱歌、写诗。' }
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
          { id: 'u5-w-sl-1', text: '你的学校要举办"国际母语日"活动。请从下面的文本类型中选择一个，介绍你的母语或家乡话，并邀请同学们参加。', types: ['演讲', '帖子', '博客'] },
          { id: 'u5-w-sl-2', text: '你的表弟/表妹在国外长大，不愿意学中文。请从下面的文本类型中选择一个，鼓励他/她学习中文。', types: ['信', '邮件', '帖子'] },
          { id: 'u5-w-sl-3', text: '你第一次用外语跟别人交流的时候，发生了一件有趣的事。请从下面的文本类型中选择一个，记录这次经历。', types: ['日记', '博客', '帖子'] }
        ]
      },
      hl: {
        range: [540, 720],
        instr: '从下面的题目中任选一题作答。字数为540–720之间。',
        prompts: [
          { id: 'u5-w-hl-1', text: '"有了翻译软件，学外语已经没有必要了。"你同意吗？请从下面的文本类型中选择一个，发表你的看法。', types: ['辩论', '演讲', '专栏'] },
          { id: 'u5-w-hl-2', text: '在你所在的地区，会说方言的年轻人越来越少。请从下面的文本类型中选择一个，分析原因，并提出保护方言的建议。', types: ['专栏', '演讲', '博客'] },
          { id: 'u5-w-hl-3', text: '"我们说的语言决定了我们是谁。"请从下面的文本类型中选择一个，谈谈你对这句话的看法。', types: ['专栏', '演讲', '辩论'] }
        ]
      }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
