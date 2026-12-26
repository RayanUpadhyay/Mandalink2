// IGCSE Mandarin (0547) — Unit A Everyday activities, Chapter 4 爱好 Hobbies.
// Same section kinds as ch1.js. All passages, scripts and questions are original to Mandalink.

export const CH4 = {
  id: 'ig4',
  course: 'IGCSE',
  pinyin: true,
  unitLetter: 'A',
  unitZh: '日常活动',
  unitEn: 'Everyday activities',
  no: 4,
  zh: '爱好',
  en: 'Hobbies',
  intro: 'Talk about sports, music and other things you like doing, say what you can do and how often, and give reasons with 因为 and 所以.',
  sections: [
    {
      id: 'learn', kind: 'learn', label: '学习目标', labelEn: 'Words & grammar',
      title: '你的爱好是什么？',
      objectives: [
        ['说你的爱好', 'Talk about your hobbies'],
        ['用"喜欢 + 动词"', 'Say what you like doing with 喜欢 + verb'],
        ['用"会"说你会做什么', 'Say what you can do with 会'],
        ['说你多常做一件事', 'Say how often you do something'],
        ['用"因为……所以……"说原因', 'Give reasons with 因为 and 所以'],
        ['分清"还是"和"或者"', 'Know the difference between 还是 and 或者']
      ],
      words: [
        ['爱好', 'àihào', 'hobby'], ['运动', 'yùndòng', 'sport, exercise'], ['踢足球', 'tī zúqiú', 'to play football'], ['打篮球', 'dǎ lánqiú', 'to play basketball'],
        ['打网球', 'dǎ wǎngqiú', 'to play tennis'], ['游泳', 'yóuyǒng', 'to swim'], ['跑步', 'pǎobù', 'to run, to jog'], ['跳舞', 'tiàowǔ', 'to dance'],
        ['唱歌', 'chàng gē', 'to sing'], ['听音乐', 'tīng yīnyuè', 'to listen to music'], ['弹钢琴', 'tán gāngqín', 'to play the piano'], ['画画儿', 'huà huàr', 'to draw, to paint'],
        ['看书', 'kàn shū', 'to read'], ['玩电脑游戏', 'wán diànnǎo yóuxì', 'to play computer games'], ['上网', 'shàngwǎng', 'to go online'],
        ['会', 'huì', 'can (a skill you learned)'], ['常常', 'chángcháng', 'often'], ['有时候', 'yǒushíhou', 'sometimes'], ['从来不', 'cónglái bù', 'never'],
        ['每个星期', 'měi ge xīngqī', 'every week'], ['次', 'cì', 'time(s)'], ['因为', 'yīnwèi', 'because'], ['所以', 'suǒyǐ', 'so'],
        ['还是', 'háishi', 'or (in questions)'], ['或者', 'huòzhě', 'or (in statements)'], ['有意思', 'yǒu yìsi', 'interesting, fun'], ['无聊', 'wúliáo', 'boring']
      ],
      grammar: [
        { title: '喜欢 + 动词', titleEn: 'Liking doing something',
          points: ['喜欢 can take a whole activity after it: 喜欢游泳 "like swimming". Add 很 or 最 for "really" or "most".'],
          examples: [['我很喜欢踢足球。', 'Wǒ hěn xǐhuan tī zúqiú.', 'I really like playing football.'], ['你最喜欢做什么？', 'Nǐ zuì xǐhuan zuò shénme?', 'What do you like doing most?']] },
        { title: '会', titleEn: 'Can, as a skill',
          points: ['会 + verb is "can" for something you have learned: playing an instrument, swimming, speaking a language. The negative is 不会.'],
          examples: [['我会弹钢琴。', 'Wǒ huì tán gāngqín.', 'I can play the piano.'], ['我弟弟不会游泳。', 'Wǒ dìdi bú huì yóuyǒng.', 'My younger brother can\'t swim.']] },
        { title: '多常？', titleEn: 'How often',
          points: ['常常, 有时候 and 从来不 go before the verb.', 'For a number of times, the time frame comes first and the count after the verb: 我每个星期游三次泳 or 我每个星期游泳三次.'],
          examples: [['我常常听音乐。', 'Wǒ chángcháng tīng yīnyuè.', 'I often listen to music.'], ['我从来不玩电脑游戏。', 'Wǒ cónglái bù wán diànnǎo yóuxì.', 'I never play computer games.'], ['我每个星期跑步两次。', 'Wǒ měi ge xīngqī pǎobù liǎng cì.', 'I go running twice a week.']] },
        { title: '因为……所以……', titleEn: 'Because … so …',
          points: ['因为 gives the reason and 所以 the result. You can use both together, or just one of them.'],
          examples: [['因为我喜欢音乐，所以我学钢琴。', 'Yīnwèi wǒ xǐhuan yīnyuè, suǒyǐ wǒ xué gāngqín.', 'Because I like music, I\'m learning the piano.'], ['我不喜欢跑步，因为很累。', 'Wǒ bù xǐhuan pǎobù, yīnwèi hěn lèi.', 'I don\'t like running, because it\'s tiring.']] },
        { title: '还是 和 或者', titleEn: 'Two kinds of "or"',
          points: ['还是 asks someone to choose, in a question. 或者 lists options in a statement.'],
          examples: [['你喜欢足球还是篮球？', 'Nǐ xǐhuan zúqiú háishi lánqiú?', 'Do you prefer football or basketball?'], ['周末我看书或者画画儿。', 'Zhōumò wǒ kàn shū huòzhě huà huàr.', 'At the weekend I read or draw.']] }
      ],
      culture: { title: 'Playing and hitting', text: 'English uses "play" for every sport, but Chinese picks the verb by what you do: 踢 (kick) for football, 打 (hit) for basketball, tennis and table tennis, 弹 (pluck) for the piano and guitar. Table tennis, 乒乓球, is one of the most played sports in China.' },
      tip: 'Don\'t just say 我喜欢游泳. Add how often, who with and why: 我每个星期跟朋友游泳两次，因为游泳对身体好. Longer answers like this score better in speaking and writing.'
    },
    {
      id: 'read1', kind: 'text', label: '阅读一', labelEn: 'Reading 1',
      title: '学校的兴趣小组',
      textType: '通知 Notice',
      paragraphs: [
        '新学期，学校有五个兴趣小组。欢迎大家参加！',
        '足球队：每个星期二和星期四下午四点，在学校操场。',
        '合唱团：每个星期一下午三点半，在音乐教室。不会唱歌也可以参加！',
        '美术小组：每个星期三下午四点，在二楼的美术教室。请带自己的笔。',
        '中文电影小组：每个星期五下午四点，在图书馆。一起看中国电影，学中文。',
        '游泳队：每个星期六上午九点，在学校游泳池。一定要会游泳。'
      ],
      words: [
        ['新学期', 'xīn xuéqī', 'new term'], ['兴趣小组', 'xìngqù xiǎozǔ', 'club, interest group'], ['欢迎', 'huānyíng', 'welcome'], ['参加', 'cānjiā', 'to join, to take part'],
        ['队', 'duì', 'team'], ['操场', 'cāochǎng', 'sports field'], ['合唱团', 'héchàngtuán', 'choir'], ['教室', 'jiàoshì', 'classroom'],
        ['可以', 'kěyǐ', 'may, can'], ['美术', 'měishù', 'art'], ['楼', 'lóu', 'floor (of a building)'], ['带', 'dài', 'to bring'],
        ['图书馆', 'túshūguǎn', 'library'], ['游泳池', 'yóuyǒngchí', 'swimming pool'], ['一定', 'yídìng', 'must, definitely']
      ],
      groups: [
        { instr: '这几个学生应该参加哪个小组？ A 足球队  B 合唱团  C 美术小组  D 中文电影小组  E 游泳队', instrEn: 'Which club suits each student?',
          questions: [{ id: 'ig4r1m', type: 'match',
            options: { A: '足球队', B: '合唱团', C: '美术小组', D: '中文电影小组', E: '游泳队' },
            items: [
              { n: 1, stem: '我很喜欢画画儿。', answer: 'C' },
              { n: 2, stem: '我想学中文，也喜欢看电影。', answer: 'D' },
              { n: 3, stem: '我喜欢唱歌，可是星期二和星期四没有空。', answer: 'B' },
              { n: 4, stem: '我会游泳，周末有空。', answer: 'E' }
            ] }] },
        { instr: '回答问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 'ig4r1q5', type: 'short', q: '5. 足球队在哪儿练习？', accept: ['操场'], model: '在学校操场。' },
            { id: 'ig4r1q6', type: 'short', q: '6. 参加美术小组要带什么？', accept: ['笔'], model: '自己的笔。' },
            { id: 'ig4r1q7', type: 'short', q: '7. 不会唱歌的同学可以参加合唱团吗？', accept: ['可以'], model: '可以。' }
          ] }
      ]
    },
    {
      id: 'read2', kind: 'text', label: '阅读二', labelEn: 'Reading 2',
      title: '我的爱好',
      textType: '短文 Short text',
      paragraphs: [
        '我叫王海，我的爱好很多。我最喜欢的运动是打网球，我每个星期打三次，有时候跟爸爸打，有时候跟同学打。',
        '我也很喜欢音乐。我会弹吉他，可是不会弹钢琴。我姐姐钢琴弹得很好，她常常教我。',
        '我不太喜欢看书，因为我觉得有点儿无聊。可是我很喜欢看漫画！',
        '我从来不玩电脑游戏，因为我妈妈说对眼睛不好。我觉得她说得对。'
      ],
      words: [
        ['吉他', 'jítā', 'guitar'], ['得', 'de', '(links a verb to how well it\'s done)'], ['教', 'jiāo', 'to teach'], ['不太', 'bú tài', 'not very'],
        ['觉得', 'juéde', 'to think, to feel'], ['有点儿', 'yǒudiǎnr', 'a bit'], ['漫画', 'mànhuà', 'comics'], ['眼睛', 'yǎnjing', 'eyes'], ['对', 'duì', 'right; for (good for)']
      ],
      groups: [
        { instr: '对还是错？说明理由。', instrEn: 'True or false? Give the reason from the text. Both parts are needed to score.',
          questions: [{ id: 'ig4r2tf', type: 'tf', items: [
            { n: 1, stem: '王海每个星期打网球三次。', answer: true, accept: ['三次'], model: '我每个星期打三次。' },
            { n: 2, stem: '王海会弹钢琴。', answer: false, accept: ['不会弹钢琴'], model: '我会弹吉他，可是不会弹钢琴。' },
            { n: 3, stem: '王海很喜欢看书。', answer: false, accept: ['不太喜欢看书', '无聊'], model: '我不太喜欢看书，因为我觉得有点儿无聊。' },
            { n: 4, stem: '王海常常玩电脑游戏。', answer: false, accept: ['从来不'], model: '我从来不玩电脑游戏。' }
          ] }] },
        { instr: '回答问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 'ig4r2q5', type: 'short', q: '5. 谁教王海弹钢琴？', accept: ['姐姐'], model: '他姐姐。' },
            { id: 'ig4r2q6', type: 'short', q: '6. 王海的妈妈为什么不让他玩电脑游戏？', accept: ['眼睛'], model: '因为对眼睛不好。' }
          ] }
      ]
    },
    {
      id: 'listen', kind: 'listening', label: '听力', labelEn: 'Listening',
      title: '五个学生的爱好',
      textType: '短讲话 Short talks',
      instructions: 'Five students talk about their hobbies. Read the questions first. You can play the recording as many times as you need.',
      speakers: { '小红': { pitch: 1.35 }, '大明': { pitch: 0.85 }, '丽丽': { pitch: 1.25 }, '国强': { pitch: 0.95 }, '美玲': { pitch: 1.15 } },
      script: [
        ['小红', '我的爱好是跳舞。我每个星期六上午去学跳舞。'],
        ['大明', '我最喜欢踢足球，我是学校足球队的。'],
        ['丽丽', '我喜欢画画儿，我最喜欢画小动物。'],
        ['国强', '我不太喜欢运动。我喜欢在家看书，特别是历史书。'],
        ['美玲', '我喜欢游泳。夏天我天天去游泳，冬天太冷了，我就不去。']
      ],
      groups: [
        { instr: '选择正确的答案。', instrEn: 'Choose the correct answer.',
          questions: [{ id: 'ig4lmc', type: 'mc', items: [
            { n: 1, stem: '小红什么时候去学跳舞？', options: { A: '每天', B: '星期六上午', C: '星期六下午', D: '星期天' }, answer: 'B' },
            { n: 2, stem: '大明是什么队的？', options: { A: '篮球队', B: '游泳队', C: '足球队', D: '网球队' }, answer: 'C' },
            { n: 3, stem: '丽丽最喜欢画什么？', options: { A: '人', B: '小动物', C: '花', D: '房子' }, answer: 'B' },
            { n: 4, stem: '国强喜欢看什么书？', options: { A: '漫画', B: '历史书', C: '中文书', D: '运动书' }, answer: 'B' },
            { n: 5, stem: '美玲为什么冬天不去游泳？', options: { A: '太忙了', B: '太冷了', C: '不会游泳', D: '没有游泳池' }, answer: 'B' }
          ] }] }
      ]
    },
    {
      id: 'speak', kind: 'speaking', label: '说话', labelEn: 'Speaking',
      title: '说说你的爱好',
      parts: [
        { title: '回答问题', titleEn: 'Answer the questions',
          prompts: [
            { q: '你的爱好是什么？', en: 'What are your hobbies?', model: '我的爱好是打篮球和听音乐。' },
            { q: '你多常做这个？跟谁一起？', en: 'How often do you do it? Who with?', model: '我每个星期打两次篮球，常常跟同学一起打。' },
            { q: '你会弹什么乐器吗？', en: 'Can you play an instrument?', model: '我会弹一点儿吉他，可是不会弹钢琴。' },
            { q: '你喜欢运动还是喜欢看书？为什么？', en: 'Do you prefer sport or reading? Why?', model: '我喜欢运动，因为运动对身体好，也很有意思。' },
            { q: '你有没有不喜欢做的事？', en: 'Is there anything you don\'t like doing?', model: '我不喜欢跑步，因为跑步很累，也有点儿无聊。' }
          ] },
        { title: '角色扮演', titleEn: 'Role play', scenario: '你想参加学校的一个兴趣小组，跟老师说话。 You want to join a school club and talk to the teacher. Answer each line.',
          prompts: [
            { q: '你想参加哪个小组？', en: 'Which club do you want to join?', model: '我想参加足球队。' },
            { q: '你为什么想参加？', en: 'Why do you want to join?', model: '因为我很喜欢踢足球，也想认识新朋友。' },
            { q: '你星期二下午有空吗？', en: 'Are you free on Tuesday afternoon?', model: '有空，我星期二三点半放学。' },
            { q: '你会踢足球吗？', en: 'Can you play football?', model: '会，我踢了三年了。' }
          ] }
      ]
    },
    {
      id: 'writing', kind: 'writing', label: '写作', labelEn: 'Writing',
      title: '写作 Writing',
      tasks: [
        { key: 'a', label: '短文 · 40–60字', range: [40, 60],
          instr: 'Write 40 to 60 characters.',
          prompts: [{ id: 'ig4-w-a', text: '介绍你的爱好：你喜欢做什么、多常做、跟谁一起做。', types: [],
            guide: { en: 'My hobbies', tips: ['我的爱好是……', '我每个星期……次', '我常常跟……一起……', '用"会"说你会做什么'] } }] },
        { key: 'b', label: '长一点 · 80–100字', range: [80, 100],
          instr: 'Write 80 to 100 characters.',
          prompts: [{ id: 'ig4-w-b', text: '在学校网站上写一个帖子，介绍你喜欢和不喜欢的活动，说明原因，再推荐一个兴趣小组。', types: ['帖子'],
            guide: { en: 'Likes and dislikes', tips: ['我最喜欢……，因为……', '我不太喜欢……，因为……', '用"还是"或"或者"', '推荐：我觉得大家应该参加……', '每个观点都给一个原因'] } }] }
      ]
    },
    { id: 'characters', kind: 'characters', label: '生字', labelEn: 'New characters', title: '生字 New characters' },
    {
      id: 'self', kind: 'self', label: '自我评估', labelEn: 'Self-assessment', title: '我学会了吗？',
      items: [
        ['我会说我的爱好。', 'I can talk about my hobbies.'],
        ['我会用"喜欢 + 动词"。', 'I can say what I like doing.'],
        ['我会用"会"说我会做什么。', 'I can say what I can do with 会.'],
        ['我会说我多常做一件事。', 'I can say how often I do something.'],
        ['我会用"因为……所以……"。', 'I can give reasons with 因为 and 所以.'],
        ['我知道"还是"和"或者"的区别。', 'I know when to use 还是 and when to use 或者.']
      ]
    }
  ]
}
