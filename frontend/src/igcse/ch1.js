// IGCSE Mandarin (0547) — Unit A Everyday activities, Chapter 1 问候与介绍 Greetings and introductions.
// Section kinds: learn (objectives, words, grammar, culture), text, listening, speaking, writing, characters, self.
// Question types are the IB ones (see ib/unit1.js) plus mc: items that each have their own options A–D.
// All passages, scripts and questions are original to Mandalink.

export const CH1 = {
  id: 'ig1',
  course: 'IGCSE',
  pinyin: true,
  unitLetter: 'A',
  unitZh: '日常活动',
  unitEn: 'Everyday activities',
  no: 1,
  zh: '问候与介绍',
  en: 'Greetings and introductions',
  intro: 'Say hello and goodbye, give your name, age and nationality, count from 0 to 99, and ask simple questions with 吗、什么、哪 and 哪儿.',
  sections: [
    // ---------------------------------------------------------------- words and grammar
    {
      id: 'learn', kind: 'learn', label: '学习目标', labelEn: 'Words & grammar',
      title: '你好！我叫……',
      objectives: [
        ['用中文打招呼、说再见', 'Greet people and say goodbye'],
        ['说出自己的名字、年龄和国籍', 'Give your name, age and nationality'],
        ['用 0 到 99 的数字', 'Use the numbers 0 to 99'],
        ['用"吗""什么""哪""哪儿"问问题', 'Ask questions with 吗, 什么, 哪 and 哪儿'],
        ['了解中文名字的顺序', 'Know the order of a Chinese name']
      ],
      words: [
        ['你好', 'nǐ hǎo', 'hello'], ['再见', 'zàijiàn', 'goodbye'], ['谢谢', 'xièxie', 'thank you'],
        ['不客气', 'bú kèqi', 'you\'re welcome'], ['对不起', 'duìbuqǐ', 'sorry'], ['没关系', 'méi guānxi', 'it doesn\'t matter'],
        ['我', 'wǒ', 'I, me'], ['你', 'nǐ', 'you'], ['他', 'tā', 'he, him'], ['她', 'tā', 'she, her'],
        ['叫', 'jiào', 'to be called'], ['名字', 'míngzi', 'name'], ['姓', 'xìng', 'surname; to be surnamed'],
        ['是', 'shì', 'to be'], ['人', 'rén', 'person'], ['国', 'guó', 'country'],
        ['中国', 'Zhōngguó', 'China'], ['英国', 'Yīngguó', 'the UK'], ['美国', 'Měiguó', 'the USA'], ['印度', 'Yìndù', 'India'],
        ['岁', 'suì', 'years old'], ['多大', 'duō dà', 'how old'], ['住', 'zhù', 'to live'], ['在', 'zài', 'in, at'],
        ['哪', 'nǎ', 'which'], ['哪儿', 'nǎr', 'where'], ['什么', 'shénme', 'what'], ['认识', 'rènshi', 'to know, to meet'],
        ['高兴', 'gāoxìng', 'happy, glad'], ['很', 'hěn', 'very'], ['也', 'yě', 'also, too']
      ],
      grammar: [
        { title: '"是"字句', titleEn: 'A is B with 是',
          points: ['是 links two nouns: 我是学生 "I am a student". To say "not", put 不 before 是.', 'Adjectives don\'t take 是. Say 我很高兴, not 我是高兴. 很 here often just means "am", not "very".'],
          examples: [['我是英国人。', 'Wǒ shì Yīngguó rén.', 'I am British.'], ['他不是美国人。', 'Tā bú shì Měiguó rén.', 'He is not American.'], ['我很高兴。', 'Wǒ hěn gāoxìng.', 'I\'m happy.']] },
        { title: '用"吗"问问题', titleEn: 'Yes-or-no questions with 吗',
          points: ['Put 吗 at the end of a statement to turn it into a yes-or-no question. The word order doesn\'t change.'],
          examples: [['你是中国人吗？', 'Nǐ shì Zhōngguó rén ma?', 'Are you Chinese?'], ['你好吗？', 'Nǐ hǎo ma?', 'How are you?']] },
        { title: '问题词', titleEn: 'Question words stay in place',
          points: ['什么 (what), 哪 (which), 哪儿 (where) and 多大 (how old) go where the answer goes. Don\'t move them to the front, and don\'t add 吗.'],
          examples: [['你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'What is your name?'], ['你是哪国人？', 'Nǐ shì nǎ guó rén?', 'Which country are you from?'], ['你住在哪儿？', 'Nǐ zhù zài nǎr?', 'Where do you live?'], ['你今年多大？', 'Nǐ jīnnián duō dà?', 'How old are you this year?']] },
        { title: '数字 0–99', titleEn: 'Numbers 0 to 99',
          points: ['零 0, 一 1, 二 2, 三 3, 四 4, 五 5, 六 6, 七 7, 八 8, 九 9, 十 10.', 'Build the rest from them: 十一 11, 二十 20, 二十五 25, 九十九 99. Ages use 岁 with no 是: 我十五岁.'],
          examples: [['我十六岁。', 'Wǒ shíliù suì.', 'I\'m sixteen.'], ['他四十二岁。', 'Tā sìshí\'èr suì.', 'He\'s forty-two.']] }
      ],
      culture: { title: 'Chinese names', text: 'A Chinese name puts the family name first, then the given name. In 王小云, 王 is the surname and 小云 the given name. Most surnames are one character, and some of the most common are 王, 李, 张, 刘 and 陈. Use a title after the surname: 王老师 (Teacher Wang).' },
      tip: 'Learn whole phrases, not just single words: 认识你很高兴 ("nice to meet you") is used as one block, and you can drop it straight into a conversation.'
    },

    // ---------------------------------------------------------------- reading 1
    {
      id: 'read1', kind: 'text', label: '阅读一', labelEn: 'Reading 1',
      title: '新同学',
      textType: '对话 Dialogue',
      paragraphs: [
        '老师：同学们好！这是我们班的新同学。',
        '新同学：大家好！我姓林，叫林美美。我是新加坡人，今年十五岁。认识你们很高兴！',
        '小明：你好，美美！我叫张小明。你住在哪儿？',
        '美美：我住在北京路。你也住在北京路吗？',
        '小明：不，我住在长江路。这是大卫，他是英国人。',
        '大卫：你好！我十六岁。你会说英文吗？',
        '美美：会！我也会说中文。'
      ],
      words: [
        ['同学', 'tóngxué', 'classmate'], ['班', 'bān', 'class'], ['新', 'xīn', 'new'], ['大家', 'dàjiā', 'everyone'],
        ['新加坡', 'Xīnjiāpō', 'Singapore'], ['今年', 'jīnnián', 'this year'], ['路', 'lù', 'road'], ['会', 'huì', 'can (a skill)'],
        ['说', 'shuō', 'to speak'], ['英文', 'Yīngwén', 'English'], ['中文', 'Zhōngwén', 'Chinese']
      ],
      groups: [
        { instr: '根据对话，选择正确的答案。', instrEn: 'Choose the correct answer.',
          questions: [{ id: 'ig1r1mc', type: 'mc', items: [
            { n: 1, stem: '新同学姓什么？', options: { A: '林', B: '张', C: '美', D: '王' }, answer: 'A' },
            { n: 2, stem: '美美是哪国人？', options: { A: '中国人', B: '英国人', C: '新加坡人', D: '美国人' }, answer: 'C' },
            { n: 3, stem: '小明住在哪儿？', options: { A: '北京路', B: '长江路', C: '新加坡', D: '英国' }, answer: 'B' },
            { n: 4, stem: '大卫多大？', options: { A: '十五岁', B: '十六岁', C: '六岁', D: '十岁' }, answer: 'B' }
          ] }] },
        { instr: '填写表格。', instrEn: 'Complete the table.',
          questions: [{ id: 'ig1r1t', type: 'table', rows: [
            { label: '5. 美美今年多大', accept: ['十五', '15'], model: '十五岁' },
            { label: '6. 美美住在哪儿', accept: ['北京路'], model: '北京路' },
            { label: '7. 美美会说什么', accept: ['英文', '中文'], model: '英文和中文' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- reading 2
    {
      id: 'read2', kind: 'text', label: '阅读二', labelEn: 'Reading 2',
      title: '找笔友',
      textType: '网上帖子 Online posts',
      paragraphs: [
        '大家好！我叫李天。我是中国人，住在上海。我今年十四岁。我会说中文和一点儿英文。',
        '你们好！我姓陈，叫陈安娜。我是美国人，可是我妈妈是中国人。我住在纽约，十五岁。',
        '你好！我叫阿米尔，是印度人，住在孟买。我十三岁。我很喜欢中国，也很喜欢学中文！',
        '嗨！我叫苏菲，我是英国人。我十六岁，住在伦敦。我不会说中文，可是我想学。'
      ],
      words: [
        ['一点儿', 'yìdiǎnr', 'a little'], ['可是', 'kěshì', 'but'], ['妈妈', 'māma', 'mum'], ['纽约', 'Niǔyuē', 'New York'],
        ['孟买', 'Mèngmǎi', 'Mumbai'], ['喜欢', 'xǐhuan', 'to like'], ['学', 'xué', 'to study, to learn'], ['伦敦', 'Lúndūn', 'London'],
        ['想', 'xiǎng', 'to want to']
      ],
      groups: [
        { instr: '谁说的？选择 A、B、C 或 D。 A 李天  B 陈安娜  C 阿米尔  D 苏菲', instrEn: 'Who says it? A Li Tian, B Anna Chen, C Amir, D Sophie.',
          questions: [{ id: 'ig1r2m', type: 'match',
            options: { A: '李天', B: '陈安娜', C: '阿米尔', D: '苏菲' },
            items: [
              { n: 1, stem: '我不会说中文。', answer: 'D' },
              { n: 2, stem: '我妈妈是中国人。', answer: 'B' },
              { n: 3, stem: '我住在上海。', answer: 'A' },
              { n: 4, stem: '我是年纪最小的。 (I\'m the youngest.)', answer: 'C' }
            ] }] },
        { instr: '回答问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 'ig1r2q5', type: 'short', q: '5. 陈安娜住在哪儿？', accept: ['纽约'], model: '纽约' },
            { id: 'ig1r2q6', type: 'short', q: '6. 阿米尔喜欢什么？写出一样。', accept: ['中国', '中文'], model: '中国 / 学中文' },
            { id: 'ig1r2q7', type: 'short', q: '7. 苏菲今年多大？', accept: ['十六', '16'], model: '十六岁' }
          ] }
      ]
    },

    // ---------------------------------------------------------------- listening
    {
      id: 'listen', kind: 'listening', label: '听力', labelEn: 'Listening',
      title: '在夏令营认识新朋友',
      textType: '对话 Conversation',
      instructions: 'You will hear two teenagers meeting at a summer camp. Read the questions first. You can play the recording as many times as you need.',
      speakers: { '王中': { pitch: 0.9 }, '玛丽': { pitch: 1.3 } },
      script: [
        ['王中', '你好！我叫王中。你叫什么名字？'],
        ['玛丽', '你好！我叫玛丽。'],
        ['王中', '玛丽，你是哪国人？'],
        ['玛丽', '我是法国人。你呢？'],
        ['王中', '我是中国人，我住在北京。你住在巴黎吗？'],
        ['玛丽', '不，我住在里昂。你多大？'],
        ['王中', '我十四岁。'],
        ['玛丽', '我也十四岁！认识你很高兴。'],
        ['王中', '认识你我也很高兴。']
      ],
      groups: [
        { instr: '选择正确的答案。', instrEn: 'Choose the correct answer.',
          questions: [{ id: 'ig1lmc', type: 'mc', items: [
            { n: 1, stem: '玛丽是哪国人？', options: { A: '中国人', B: '法国人', C: '英国人', D: '美国人' }, answer: 'B' },
            { n: 2, stem: '王中住在哪儿？', options: { A: '巴黎', B: '里昂', C: '北京', D: '上海' }, answer: 'C' },
            { n: 3, stem: '玛丽住在哪儿？', options: { A: '巴黎', B: '里昂', C: '北京', D: '伦敦' }, answer: 'B' },
            { n: 4, stem: '王中多大？', options: { A: '四岁', B: '十岁', C: '十四岁', D: '四十岁' }, answer: 'C' },
            { n: 5, stem: '玛丽多大？', options: { A: '跟王中一样大', B: '比王中大', C: '比王中小', D: '没有说' }, answer: 'A' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- speaking
    {
      id: 'speak', kind: 'speaking', label: '说话', labelEn: 'Speaking',
      title: '介绍你自己',
      parts: [
        { title: '回答问题', titleEn: 'Answer the questions',
          prompts: [
            { q: '你好！你叫什么名字？', en: 'Hello! What\'s your name?', model: '你好！我叫……。' },
            { q: '你姓什么？', en: 'What\'s your surname?', model: '我姓……。' },
            { q: '你是哪国人？', en: 'Which country are you from?', model: '我是英国人。' },
            { q: '你今年多大？', en: 'How old are you?', model: '我今年十五岁。' },
            { q: '你住在哪儿？', en: 'Where do you live?', model: '我住在伦敦。' }
          ] },
        { title: '角色扮演', titleEn: 'Role play', scenario: '你在中国，第一次跟一个中国学生说话。 You are in China, talking to a Chinese student for the first time. Answer each line.',
          prompts: [
            { q: '你好吗？', en: 'How are you?', model: '我很好，谢谢。你呢？' },
            { q: '你会说中文吗？', en: 'Can you speak Chinese?', model: '我会说一点儿中文。' },
            { q: '你喜欢中国吗？', en: 'Do you like China?', model: '我很喜欢中国。' },
            { q: '认识你很高兴！再见！', en: 'Nice to meet you! Bye!', model: '认识你我也很高兴。再见！' }
          ] }
      ]
    },

    // ---------------------------------------------------------------- writing
    {
      id: 'writing', kind: 'writing', label: '写作', labelEn: 'Writing',
      title: '写作 Writing',
      tasks: [
        { key: 'a', label: '短文 · 20–40字', range: [20, 40],
          instr: 'Write 20 to 40 characters. Every point in the task needs an answer.',
          prompts: [{ id: 'ig1-w-a', text: '给新的中国笔友写一张卡片，介绍你自己：你叫什么名字、你是哪国人、你多大、你住在哪儿。', types: [],
            guide: { en: 'Self-introduction', tips: ['开头：你好！', '我叫……，我姓……', '我是……人', '我今年……岁', '我住在……', '结尾：再见！ 或 认识你很高兴！'] } }] },
        { key: 'b', label: '长一点 · 40–60字', range: [40, 60],
          instr: 'Write 40 to 60 characters.',
          prompts: [{ id: 'ig1-w-b', text: '介绍你和你的一个朋友：你们叫什么名字、是哪国人、多大、住在哪儿、会说什么语言。', types: [],
            guide: { en: 'Two people', tips: ['先写你自己，再写朋友', '用"他/她也……"说一样的地方', '用"可是"说不一样的地方', '用"会说……"写语言'] } }] }
      ]
    },

    // ---------------------------------------------------------------- characters and self-assessment
    { id: 'characters', kind: 'characters', label: '生字', labelEn: 'New characters', title: '生字 New characters' },
    {
      id: 'self', kind: 'self', label: '自我评估', labelEn: 'Self-assessment', title: '我学会了吗？',
      items: [
        ['我会打招呼和说再见。', 'I can greet people and say goodbye.'],
        ['我会说我的名字、年龄和国籍。', 'I can give my name, age and nationality.'],
        ['我会说 0 到 99 的数字。', 'I can say the numbers 0 to 99.'],
        ['我会用"吗"问问题。', 'I can ask yes-or-no questions with 吗.'],
        ['我会用"什么""哪""哪儿""多大"问问题。', 'I can ask questions with 什么, 哪, 哪儿 and 多大.'],
        ['我知道中文名字先说姓。', 'I know a Chinese name puts the surname first.']
      ]
    }
  ]
}
