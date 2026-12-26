// IGCSE Mandarin (0547) — Unit A Everyday activities, Chapter 5 饮食 Eating and drinking.
// Same section kinds as ch1.js. All passages, scripts and questions are original to Mandalink.

export const CH5 = {
  id: 'ig5',
  course: 'IGCSE',
  pinyin: true,
  unitLetter: 'A',
  unitZh: '日常活动',
  unitEn: 'Everyday activities',
  no: 5,
  zh: '饮食',
  en: 'Eating and drinking',
  intro: 'Talk about food and drink, say what you want and what you like, order in a restaurant and ask how much things cost.',
  sections: [
    {
      id: 'learn', kind: 'learn', label: '学习目标', labelEn: 'Words & grammar',
      title: '我要一碗面条',
      objectives: [
        ['说食物和饮料', 'Name food and drinks'],
        ['用"想"和"要"说你想吃什么', 'Say what you want with 想 and 要'],
        ['在饭馆点菜', 'Order in a restaurant'],
        ['问价钱：多少钱？', 'Ask and say prices'],
        ['用"太……了"说感觉', 'Say something is too … with 太……了'],
        ['用量词：碗、杯、个、瓶', 'Use the measure words 碗, 杯, 个 and 瓶']
      ],
      words: [
        ['吃', 'chī', 'to eat'], ['喝', 'hē', 'to drink'], ['米饭', 'mǐfàn', 'rice'], ['面条', 'miàntiáo', 'noodles'],
        ['饺子', 'jiǎozi', 'dumplings'], ['包子', 'bāozi', 'steamed bun'], ['鸡肉', 'jīròu', 'chicken'], ['牛肉', 'niúròu', 'beef'],
        ['鱼', 'yú', 'fish'], ['菜', 'cài', 'vegetables; a dish'], ['水果', 'shuǐguǒ', 'fruit'], ['苹果', 'píngguǒ', 'apple'],
        ['水', 'shuǐ', 'water'], ['茶', 'chá', 'tea'], ['咖啡', 'kāfēi', 'coffee'], ['果汁', 'guǒzhī', 'juice'], ['牛奶', 'niúnǎi', 'milk'],
        ['想', 'xiǎng', 'would like to'], ['要', 'yào', 'to want (to order)'], ['碗', 'wǎn', 'bowl'], ['杯', 'bēi', 'cup, glass'], ['瓶', 'píng', 'bottle'],
        ['饭馆', 'fànguǎn', 'restaurant'], ['服务员', 'fúwùyuán', 'waiter'], ['菜单', 'càidān', 'menu'], ['多少钱', 'duōshao qián', 'how much (money)'],
        ['块', 'kuài', 'yuan (spoken)'], ['好吃', 'hǎochī', 'tasty'], ['辣', 'là', 'spicy'], ['甜', 'tián', 'sweet'], ['太……了', 'tài … le', 'too …'], ['一点儿', 'yìdiǎnr', 'a little']
      ],
      grammar: [
        { title: '想 和 要', titleEn: 'Would like and want',
          points: ['想 + verb is softer, "would like to": 我想喝茶. 要 + noun is what you use to order: 我要一杯茶.', 'To say you don\'t want something, use 不想 or 不要.'],
          examples: [['你想吃什么？', 'Nǐ xiǎng chī shénme?', 'What would you like to eat?'], ['我要一碗牛肉面。', 'Wǒ yào yì wǎn niúròu miàn.', 'I\'d like a bowl of beef noodles.'], ['我不要辣的。', 'Wǒ bú yào là de.', 'I don\'t want it spicy.']] },
        { title: '量词：碗、杯、瓶', titleEn: 'Containers as measure words',
          points: ['Food and drink are counted by what they come in: 一碗米饭 (a bowl of rice), 一杯咖啡 (a cup of coffee), 一瓶水 (a bottle of water). Dumplings and buns use 个.'],
          examples: [['我要两杯果汁。', 'Wǒ yào liǎng bēi guǒzhī.', 'Two glasses of juice, please.'], ['他吃了十个饺子！', 'Tā chī le shí ge jiǎozi!', 'He ate ten dumplings!']] },
        { title: '价钱', titleEn: 'Prices',
          points: ['Ask with 多少钱？ In speech, yuan is 块 (written 元). 毛 is a tenth of a yuan: 八块五 is ¥8.50.'],
          examples: [['一碗面条多少钱？', 'Yì wǎn miàntiáo duōshao qián?', 'How much is a bowl of noodles?'], ['十五块。', 'Shíwǔ kuài.', '15 yuan.']] },
        { title: '太……了', titleEn: 'Too …',
          points: ['太 + adjective + 了 means "too" or "so". It often complains, but it can praise too: 太好吃了！ "It\'s so good!"'],
          examples: [['这个菜太辣了。', 'Zhège cài tài là le.', 'This dish is too spicy.'], ['太好了！', 'Tài hǎo le!', 'Great!']] }
      ],
      culture: { title: 'Eating together', text: 'At a Chinese meal, dishes usually go in the middle of the table and everyone shares them, each with their own bowl of rice. Rice is more common in the south of China, and noodles and dumplings in the north.' },
      tip: 'In a restaurant role play, use full ordering sentences with a number and a measure word: 我要一碗米饭和一杯茶. Then ask a follow-up question, such as 有没有不辣的菜？'
    },
    {
      id: 'read1', kind: 'text', label: '阅读一', labelEn: 'Reading 1',
      title: '在面馆',
      textType: '对话 Dialogue',
      paragraphs: [
        '服务员：你们好！请问几位？',
        '爸爸：三位。请给我们菜单。',
        '服务员：好的。你们想吃什么？',
        '爸爸：我要一碗牛肉面。小美，你呢？',
        '小美：我不想吃面条，我想吃饺子。有没有鸡肉饺子？',
        '服务员：有。一盘十个，二十块。',
        '妈妈：我要一碗菜面，不要太辣。',
        '服务员：好。想喝什么？',
        '爸爸：两杯茶，一杯苹果汁。',
        '小美：妈妈，这里的饺子太好吃了！'
      ],
      words: [
        ['请问', 'qǐngwèn', 'excuse me, may I ask'], ['位', 'wèi', 'measure word for people (polite)'], ['请', 'qǐng', 'please'], ['给', 'gěi', 'to give'],
        ['盘', 'pán', 'plate'], ['苹果汁', 'píngguǒ zhī', 'apple juice'], ['这里', 'zhèlǐ', 'here']
      ],
      groups: [
        { instr: '谁点了什么？填写表格。', instrEn: 'Who ordered what? Complete the table.',
          questions: [{ id: 'ig5r1t', type: 'table', rows: [
            { label: '1. 爸爸吃什么', accept: ['牛肉面'], model: '一碗牛肉面' },
            { label: '2. 小美吃什么', accept: ['饺子'], model: '鸡肉饺子' },
            { label: '3. 妈妈吃什么', accept: ['菜面'], model: '一碗菜面（不要太辣）' }
          ] }] },
        { instr: '选择正确的答案。', instrEn: 'Choose the correct answer.',
          questions: [{ id: 'ig5r1mc', type: 'mc', items: [
            { n: 4, stem: '他们一共几个人？', options: { A: '两个', B: '三个', C: '四个', D: '十个' }, answer: 'B' },
            { n: 5, stem: '一盘饺子多少钱？', options: { A: '十块', B: '十二块', C: '二十块', D: '两块' }, answer: 'C' },
            { n: 6, stem: '他们喝什么？', options: { A: '三杯茶', B: '两杯茶和一杯苹果汁', C: '两杯咖啡', D: '一瓶水' }, answer: 'B' },
            { n: 7, stem: '小美觉得饺子怎么样？', options: { A: '太辣了', B: '太贵了', C: '很好吃', D: '不好吃' }, answer: 'C' }
          ] }] }
      ]
    },
    {
      id: 'read2', kind: 'text', label: '阅读二', labelEn: 'Reading 2',
      title: '我的早饭和午饭',
      textType: '博客 Blog post',
      paragraphs: [
        '在中国，我的早饭常常是一个包子和一杯豆浆。包子很便宜，一个只要两块钱。',
        '在英国，我的朋友常常吃面包，喝牛奶或者咖啡。我觉得面包有点儿干，可是咖啡很好喝。',
        '我们学校的午饭有米饭、两个菜和一碗汤。我最喜欢星期五的午饭，因为有鱼。我不太喜欢星期二的午饭，因为菜太辣了。',
        '我妈妈说，我应该多吃水果和菜，少喝甜的饮料。'
      ],
      words: [
        ['豆浆', 'dòujiāng', 'soy milk'], ['便宜', 'piányi', 'cheap'], ['只', 'zhǐ', 'only'], ['面包', 'miànbāo', 'bread'],
        ['干', 'gān', 'dry'], ['好喝', 'hǎohē', 'nice (to drink)'], ['汤', 'tāng', 'soup'], ['应该', 'yīnggāi', 'should'],
        ['多', 'duō', 'more'], ['少', 'shǎo', 'less'], ['饮料', 'yǐnliào', 'drink']
      ],
      groups: [
        { instr: '对还是错？说明理由。', instrEn: 'True or false? Give the reason from the text. Both parts are needed to score.',
          questions: [{ id: 'ig5r2tf', type: 'tf', items: [
            { n: 1, stem: '在中国，作者早饭常常吃包子。', answer: true, accept: ['包子'], model: '我的早饭常常是一个包子和一杯豆浆。' },
            { n: 2, stem: '包子很贵。', answer: false, accept: ['便宜', '两块'], model: '包子很便宜，一个只要两块钱。' },
            { n: 3, stem: '作者喜欢星期二的午饭。', answer: false, accept: ['不太喜欢', '太辣'], model: '我不太喜欢星期二的午饭，因为菜太辣了。' }
          ] }] },
        { instr: '回答问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 'ig5r2q4', type: 'short', q: '4. 学校的午饭有什么？写出两样。', parts: [
              { label: '(i)', accept: ['米饭', '菜', '汤'], model: '米饭' },
              { label: '(ii)', accept: ['米饭', '菜', '汤'], model: '两个菜 / 一碗汤' }
            ] },
            { id: 'ig5r2q5', type: 'short', q: '5. 作者为什么喜欢星期五的午饭？', accept: ['鱼'], model: '因为有鱼。' },
            { id: 'ig5r2q6', type: 'short', q: '6. 妈妈说作者应该怎么做？写出一点。', accept: ['水果', '菜', '甜'], model: '多吃水果和菜 / 少喝甜的饮料' }
          ] }
      ]
    },
    {
      id: 'listen', kind: 'listening', label: '听力', labelEn: 'Listening',
      title: '在咖啡馆',
      textType: '对话 Conversation',
      instructions: 'A customer is ordering in a café. Read the questions first. You can play the recording as many times as you need.',
      speakers: { '服务员': { pitch: 1.25 }, '客人': { pitch: 0.9 } },
      script: [
        ['服务员', '您好，您想喝点儿什么？'],
        ['客人', '我要一杯咖啡。'],
        ['服务员', '热的还是冰的？'],
        ['客人', '冰的。不要太甜。'],
        ['服务员', '好的。还要别的吗？'],
        ['客人', '有蛋糕吗？'],
        ['服务员', '有巧克力蛋糕和苹果蛋糕。'],
        ['客人', '我要一块苹果蛋糕。一共多少钱？'],
        ['服务员', '咖啡二十八块，蛋糕二十二块，一共五十块。'],
        ['客人', '好，给您一百块。'],
        ['服务员', '找您五十块。谢谢！']
      ],
      groups: [
        { instr: '选择正确的答案。', instrEn: 'Choose the correct answer.',
          questions: [{ id: 'ig5lmc', type: 'mc', items: [
            { n: 1, stem: '客人要什么饮料？', options: { A: '热咖啡', B: '冰咖啡', C: '茶', D: '果汁' }, answer: 'B' },
            { n: 2, stem: '客人要什么蛋糕？', options: { A: '巧克力蛋糕', B: '苹果蛋糕', C: '两块蛋糕', D: '不要蛋糕' }, answer: 'B' },
            { n: 3, stem: '咖啡多少钱？', options: { A: '二十二块', B: '二十八块', C: '五十块', D: '一百块' }, answer: 'B' },
            { n: 4, stem: '一共多少钱？', options: { A: '二十八块', B: '四十块', C: '五十块', D: '一百块' }, answer: 'C' },
            { n: 5, stem: '服务员找客人多少钱？', options: { A: '二十二块', B: '二十八块', C: '五十块', D: '没有找钱' }, answer: 'C' }
          ] }] }
      ]
    },
    {
      id: 'speak', kind: 'speaking', label: '说话', labelEn: 'Speaking',
      title: '在饭馆',
      parts: [
        { title: '回答问题', titleEn: 'Answer the questions',
          prompts: [
            { q: '你早饭常常吃什么？', en: 'What do you usually have for breakfast?', model: '我早饭常常吃面包，喝一杯牛奶。' },
            { q: '你最喜欢吃什么？为什么？', en: 'What\'s your favourite food? Why?', model: '我最喜欢吃饺子，因为饺子很好吃。' },
            { q: '你喜欢吃辣的吗？', en: 'Do you like spicy food?', model: '我喜欢吃一点儿辣的，可是太辣了我不喜欢。' },
            { q: '你喝茶还是喝咖啡？', en: 'Do you drink tea or coffee?', model: '我喝茶，我不喝咖啡。' }
          ] },
        { title: '角色扮演', titleEn: 'Role play', scenario: '你在中国的饭馆，服务员跟你说话。 You are in a restaurant in China and the waiter talks to you. Answer each line.',
          prompts: [
            { q: '您好！请问几位？', en: 'Hello! How many people?', model: '两位。' },
            { q: '您想吃什么？', en: 'What would you like to eat?', model: '我要一碗米饭和一个鸡肉菜。' },
            { q: '要辣的还是不辣的？', en: 'Spicy or not spicy?', model: '不要太辣，谢谢。' },
            { q: '想喝什么？', en: 'What would you like to drink?', model: '我要一杯茶。' },
            { q: '还要别的吗？', en: 'Anything else?', model: '不要了，谢谢。一共多少钱？' }
          ] }
      ]
    },
    {
      id: 'writing', kind: 'writing', label: '写作', labelEn: 'Writing',
      title: '写作 Writing',
      tasks: [
        { key: 'a', label: '短文 · 40–60字', range: [40, 60],
          instr: 'Write 40 to 60 characters.',
          prompts: [{ id: 'ig5-w-a', text: '写一写你一天吃什么、喝什么：早饭、午饭和晚饭。', types: [],
            guide: { en: 'What I eat', tips: ['早饭我常常吃……', '午饭……晚饭……', '用量词：一碗、一杯、一个', '用"喜欢"或"不喜欢"'] } }] },
        { key: 'b', label: '长一点 · 80–100字', range: [80, 100],
          instr: 'Write 80 to 100 characters.',
          prompts: [{ id: 'ig5-w-b', text: '你上个周末跟家人去了一家饭馆。给笔友写一封电子邮件：你们吃了什么、喝了什么、多少钱、你觉得怎么样。', types: ['邮件'],
            guide: { en: 'A meal out', tips: ['开头：……你好！', '写什么时候、跟谁、去哪儿', '你们点了什么（用量词）', '一共多少钱', '用"太……了"说感觉', '结尾问笔友：你喜欢吃什么？'] } }] }
      ]
    },
    { id: 'characters', kind: 'characters', label: '生字', labelEn: 'New characters', title: '生字 New characters' },
    {
      id: 'self', kind: 'self', label: '自我评估', labelEn: 'Self-assessment', title: '我学会了吗？',
      items: [
        ['我会说食物和饮料。', 'I can name food and drinks.'],
        ['我会用"想"和"要"。', 'I can use 想 and 要.'],
        ['我会在饭馆点菜。', 'I can order in a restaurant.'],
        ['我会问和说价钱。', 'I can ask and say prices.'],
        ['我会用"太……了"。', 'I can use 太……了.'],
        ['我会用"碗""杯""瓶"。', 'I can use 碗, 杯 and 瓶.']
      ]
    }
  ]
}
