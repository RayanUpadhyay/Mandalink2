// IGCSE Mandarin (0547) — Unit A Everyday activities, Chapter 3 我的每一天 Everyday life.
// Same section kinds as ch1.js. All passages, scripts and questions are original to Mandalink.

export const CH3 = {
  id: 'ig3',
  course: 'IGCSE',
  pinyin: true,
  unitLetter: 'A',
  unitZh: '日常活动',
  unitEn: 'Everyday activities',
  no: 3,
  zh: '我的每一天',
  en: 'Everyday life',
  intro: 'Tell the time, say the days of the week and the date, and describe your day from getting up to going to bed.',
  sections: [
    {
      id: 'learn', kind: 'learn', label: '学习目标', labelEn: 'Words & grammar',
      title: '我每天七点起床',
      objectives: [
        ['说时间：几点几分', 'Tell the time'],
        ['说星期和日期', 'Say the days of the week and the date'],
        ['介绍你一天做什么', 'Describe your daily routine'],
        ['把时间放在动词前面', 'Put time words before the verb'],
        ['用"先……然后……最后……"', 'Put things in order with 先, 然后 and 最后']
      ],
      words: [
        ['点', 'diǎn', 'o\'clock'], ['分', 'fēn', 'minute'], ['半', 'bàn', 'half'], ['刻', 'kè', 'quarter of an hour'],
        ['现在', 'xiànzài', 'now'], ['每天', 'měitiān', 'every day'], ['早上', 'zǎoshang', 'morning'], ['中午', 'zhōngwǔ', 'noon'],
        ['下午', 'xiàwǔ', 'afternoon'], ['晚上', 'wǎnshang', 'evening'], ['起床', 'qǐchuáng', 'to get up'], ['吃饭', 'chīfàn', 'to eat (a meal)'],
        ['早饭', 'zǎofàn', 'breakfast'], ['午饭', 'wǔfàn', 'lunch'], ['晚饭', 'wǎnfàn', 'dinner'], ['上学', 'shàngxué', 'to go to school'],
        ['放学', 'fàngxué', 'to finish school'], ['回家', 'huí jiā', 'to go home'], ['做作业', 'zuò zuòyè', 'to do homework'], ['看', 'kàn', 'to watch, to look'],
        ['电视', 'diànshì', 'television'], ['洗澡', 'xǐzǎo', 'to have a shower or bath'], ['睡觉', 'shuìjiào', 'to sleep, to go to bed'], ['星期', 'xīngqī', 'week'],
        ['周末', 'zhōumò', 'weekend'], ['月', 'yuè', 'month'], ['号', 'hào', 'date (day of the month)'], ['先', 'xiān', 'first'],
        ['然后', 'ránhòu', 'then'], ['最后', 'zuìhòu', 'finally']
      ],
      grammar: [
        { title: '说时间', titleEn: 'Telling the time',
          points: ['Hours take 点, minutes 分: 七点十分 (7:10). 半 is half past and 一刻 a quarter: 八点半 (8:30), 三点一刻 (3:15), 三点三刻 (3:45).', '2 o\'clock is 两点, not 二点.'],
          examples: [['现在几点？', 'Xiànzài jǐ diǎn?', 'What time is it now?'], ['现在两点二十分。', 'Xiànzài liǎng diǎn èrshí fēn.', 'It\'s 2:20.'], ['我早上六点半起床。', 'Wǒ zǎoshang liù diǎn bàn qǐchuáng.', 'I get up at 6:30 in the morning.']] },
        { title: '时间词的位置', titleEn: 'Time comes before the verb',
          points: ['Say when before you say what happens: subject + time + verb. You can also start the sentence with the time.', 'Bigger units come first: 星期一 + 早上 + 八点.'],
          examples: [['我每天晚上九点做作业。', 'Wǒ měitiān wǎnshang jiǔ diǎn zuò zuòyè.', 'I do my homework at nine every evening.'], ['星期六我不上学。', 'Xīngqīliù wǒ bú shàngxué.', 'On Saturdays I don\'t go to school.']] },
        { title: '星期和日期', titleEn: 'Days and dates',
          points: ['Monday to Saturday are 星期一 to 星期六. Sunday is 星期天 (or 星期日).', 'Dates go from big to small: 年, 月, 号. 五月四号 is 4 May.'],
          examples: [['今天星期几？', 'Jīntiān xīngqī jǐ?', 'What day is it today?'], ['今天十月一号，星期三。', 'Jīntiān shí yuè yī hào, xīngqīsān.', 'Today is Wednesday, 1 October.']] },
        { title: '先……然后……最后……', titleEn: 'First, then, finally',
          points: ['Use these to put actions in order. Each one goes before the verb.'],
          examples: [['我先吃早饭，然后上学。', 'Wǒ xiān chī zǎofàn, ránhòu shàngxué.', 'First I have breakfast, then I go to school.'], ['最后我洗澡、睡觉。', 'Zuìhòu wǒ xǐzǎo, shuìjiào.', 'Finally I have a shower and go to bed.']] }
      ],
      culture: { title: 'The school day in China', text: 'Many secondary schools in China start at about 7:30. Students often eat lunch at school, and some schools have a short rest after lunch. Older students may stay for evening study (晚自习) before they go home.' },
      tip: 'When you describe your day in the exam, give a time for every action: it shows you can use numbers and time words, and it gives your answer a clear order.'
    },
    {
      id: 'read1', kind: 'text', label: '阅读一', labelEn: 'Reading 1',
      title: '安安的星期一',
      textType: '日记 Diary',
      meta: [['日期', '九月八号 星期一']],
      paragraphs: [
        '今天我早上六点半起床。我{{1}}洗脸、刷牙，{{2}}跟妈妈一起吃早饭。我七点一刻坐公共汽车上学。',
        '我们八点上课。上午有四节课，我最喜欢数学课。{{3}}，我在学校吃午饭。下午我们有体育课。',
        '我四点半放学，五点到家。我先做作业，然后看一会儿电视。晚上七点，我们全家一起吃晚饭。',
        '{{4}}我洗澡，十点睡觉。星期一{{5}}很忙，可是我很高兴！'
      ],
      words: [
        ['洗脸', 'xǐ liǎn', 'to wash one\'s face'], ['刷牙', 'shuā yá', 'to brush one\'s teeth'], ['一起', 'yìqǐ', 'together'],
        ['坐', 'zuò', 'to take (a bus); to sit'], ['公共汽车', 'gōnggòng qìchē', 'bus'], ['上课', 'shàngkè', 'to start class'],
        ['节', 'jié', 'measure word for lessons'], ['数学', 'shùxué', 'maths'], ['体育', 'tǐyù', 'PE, sport'],
        ['到', 'dào', 'to arrive'], ['一会儿', 'yíhuìr', 'a little while'], ['全家', 'quán jiā', 'the whole family'], ['忙', 'máng', 'busy']
      ],
      groups: [
        { instr: '选词填空。', instrEn: 'Fill each gap with a word from the box.',
          questions: [{ id: 'ig3r1gap', type: 'gap',
            bank: ['先', '然后', '中午', '最后', '总是', '早上', '晚饭', '没有'],
            gaps: [{ n: 1, answer: '先' }, { n: 2, answer: '然后' }, { n: 3, answer: '中午' }, { n: 4, answer: '最后' }, { n: 5, answer: '总是' }] }] },
        { instr: '安安几点做这些事？填写表格。', instrEn: 'What time does An\'an do these things?',
          questions: [{ id: 'ig3r1t', type: 'table', rows: [
            { label: '6. 起床', accept: ['六点半', '6:30', '六点三十'], model: '六点半' },
            { label: '7. 坐公共汽车上学', accept: ['七点一刻', '7:15', '七点十五'], model: '七点一刻' },
            { label: '8. 放学', accept: ['四点半', '4:30', '四点三十'], model: '四点半' },
            { label: '9. 睡觉', accept: ['十点', '10'], model: '十点' }
          ] }] },
        { instr: '选择正确的答案。', instrEn: 'Choose the correct answer.',
          questions: [{ id: 'ig3r1mc', type: 'mc', items: [
            { n: 10, stem: '安安最喜欢什么课？', options: { A: '中文课', B: '数学课', C: '体育课', D: '英文课' }, answer: 'B' },
            { n: 11, stem: '安安回家以后先做什么？', options: { A: '看电视', B: '吃晚饭', C: '做作业', D: '洗澡' }, answer: 'C' }
          ] }] }
      ]
    },
    {
      id: 'read2', kind: 'text', label: '阅读二', labelEn: 'Reading 2',
      title: '我的周末',
      textType: '博客 Blog post',
      paragraphs: [
        '我很喜欢周末，因为周末不用上学！',
        '星期六我九点才起床。上午我跟朋友一起去公园打篮球。下午我在家里帮妈妈做饭。晚上我们全家去看电影。',
        '星期天早上我去奶奶家。奶奶做的饺子特别好吃。下午我在家做作业，晚上十点睡觉，因为星期一要上学。'
      ],
      words: [
        ['不用', 'búyòng', 'don\'t need to'], ['才', 'cái', 'not until'], ['去', 'qù', 'to go'], ['公园', 'gōngyuán', 'park'],
        ['打篮球', 'dǎ lánqiú', 'to play basketball'], ['帮', 'bāng', 'to help'], ['做饭', 'zuòfàn', 'to cook'],
        ['电影', 'diànyǐng', 'film'], ['饺子', 'jiǎozi', 'dumplings'], ['特别', 'tèbié', 'especially'], ['好吃', 'hǎochī', 'tasty']
      ],
      groups: [
        { instr: '对还是错？说明理由。', instrEn: 'True or false? Give the reason from the text. Both parts are needed to score.',
          questions: [{ id: 'ig3r2tf', type: 'tf', items: [
            { n: 1, stem: '星期六作者很早起床。', answer: false, accept: ['九点才起床', '九点'], model: '星期六我九点才起床。' },
            { n: 2, stem: '星期六上午作者去打篮球。', answer: true, accept: ['打篮球'], model: '上午我跟朋友一起去公园打篮球。' },
            { n: 3, stem: '星期天作者去奶奶家。', answer: true, accept: ['奶奶家'], model: '星期天早上我去奶奶家。' },
            { n: 4, stem: '星期天晚上作者看电影。', answer: false, accept: ['十点睡觉', '星期六'], model: '星期天晚上十点睡觉；看电影是星期六晚上。' }
          ] }] },
        { instr: '回答问题。', instrEn: 'Answer the question.',
          questions: [{ id: 'ig3r2q5', type: 'short', q: '5. 作者为什么喜欢周末？', accept: ['不用上学'], model: '因为周末不用上学。' }] }
      ]
    },
    {
      id: 'listen', kind: 'listening', label: '听力', labelEn: 'Listening',
      title: '约时间',
      textType: '电话 Phone call',
      instructions: 'Two friends are arranging to meet. Read the questions first. You can play the recording as many times as you need.',
      speakers: { '小林': { pitch: 1.0 }, '大为': { pitch: 0.85 } },
      script: [
        ['小林', '喂，大为，你星期六下午有空吗？'],
        ['大为', '星期六下午我要去打网球。星期天呢？'],
        ['小林', '星期天上午我要去奶奶家，下午有空。'],
        ['大为', '好啊！我们星期天下午去看电影吧。'],
        ['小林', '好。电影几点开始？'],
        ['大为', '三点四十。我们三点在电影院门口见，怎么样？'],
        ['小林', '三点太早了，三点二十吧。'],
        ['大为', '好，三点二十见！']
      ],
      groups: [
        { instr: '选择正确的答案。', instrEn: 'Choose the correct answer.',
          questions: [{ id: 'ig3lmc', type: 'mc', items: [
            { n: 1, stem: '星期六下午大为要做什么？', options: { A: '看电影', B: '打网球', C: '去奶奶家', D: '做作业' }, answer: 'B' },
            { n: 2, stem: '星期天上午小林要去哪儿？', options: { A: '电影院', B: '学校', C: '奶奶家', D: '公园' }, answer: 'C' },
            { n: 3, stem: '电影几点开始？', options: { A: '3:00', B: '3:20', C: '3:40', D: '4:30' }, answer: 'C' },
            { n: 4, stem: '他们几点见面？', options: { A: '3:00', B: '3:20', C: '3:40', D: '2:20' }, answer: 'B' },
            { n: 5, stem: '他们在哪儿见面？', options: { A: '电影院门口', B: '小林家', C: '学校门口', D: '公共汽车站' }, answer: 'A' }
          ] }] }
      ]
    },
    {
      id: 'speak', kind: 'speaking', label: '说话', labelEn: 'Speaking',
      title: '你的一天',
      parts: [
        { title: '回答问题', titleEn: 'Answer the questions',
          prompts: [
            { q: '你每天几点起床？', en: 'What time do you get up every day?', model: '我每天早上七点起床。' },
            { q: '你怎么上学？', en: 'How do you get to school?', model: '我坐公共汽车上学。' },
            { q: '你几点放学？放学以后做什么？', en: 'When does school finish? What do you do after school?', model: '我三点半放学。放学以后我先做作业，然后跟朋友打篮球。' },
            { q: '你晚上几点睡觉？', en: 'What time do you go to bed?', model: '我晚上十点半睡觉。' },
            { q: '你周末常常做什么？', en: 'What do you usually do at the weekend?', model: '周末我常常去公园，有时候去看电影。' }
          ] },
        { title: '角色扮演', titleEn: 'Role play', scenario: '你的中国朋友打电话，想约你出去。 Your Chinese friend phones to arrange to go out. Answer each line.',
          prompts: [
            { q: '你星期六有空吗？', en: 'Are you free on Saturday?', model: '星期六上午我没空，下午有空。' },
            { q: '我们去看电影，好吗？', en: 'Shall we go and see a film?', model: '好啊！电影几点开始？' },
            { q: '我们几点见面？', en: 'What time shall we meet?', model: '我们两点半见面吧。' },
            { q: '在哪儿见？', en: 'Where shall we meet?', model: '在电影院门口见。' }
          ] }
      ]
    },
    {
      id: 'writing', kind: 'writing', label: '写作', labelEn: 'Writing',
      title: '写作 Writing',
      tasks: [
        { key: 'a', label: '短文 · 40–60字', range: [40, 60],
          instr: 'Write 40 to 60 characters.',
          prompts: [{ id: 'ig3-w-a', text: '写一写你的星期一：你几点起床、几点上学、几点放学、晚上做什么。', types: ['日记'],
            guide: { en: 'A school day', tips: ['写日期和星期', '每件事写一个时间', '用"先……然后……最后……"', '时间放在动词前面'] } }] },
        { key: 'b', label: '长一点 · 80–100字', range: [80, 100],
          instr: 'Write 80 to 100 characters.',
          prompts: [{ id: 'ig3-w-b', text: '给笔友写一封电子邮件，介绍你的周末：星期六和星期天你做什么，你喜欢周末吗，为什么。', types: ['邮件'],
            guide: { en: 'My weekend', tips: ['开头：……你好！', '分开写星期六和星期天', '写上午、下午、晚上', '用"因为……"说你为什么喜欢', '结尾问对方：你的周末呢？'] } }] }
      ]
    },
    { id: 'characters', kind: 'characters', label: '生字', labelEn: 'New characters', title: '生字 New characters' },
    {
      id: 'self', kind: 'self', label: '自我评估', labelEn: 'Self-assessment', title: '我学会了吗？',
      items: [
        ['我会说时间：几点几分、半、一刻。', 'I can tell the time.'],
        ['我会说星期几和几月几号。', 'I can say the day and the date.'],
        ['我会介绍我的一天。', 'I can describe my day.'],
        ['我会把时间放在动词前面。', 'I put time words before the verb.'],
        ['我会用"先……然后……最后……"。', 'I can use 先, 然后 and 最后.'],
        ['我会约朋友见面。', 'I can arrange to meet a friend.']
      ]
    }
  ]
}
