// IGCSE Mandarin (0547) — Unit A Everyday activities, Chapter 2 家庭和宠物 Family and pets.
// Same section kinds as ch1.js. All passages, scripts and questions are original to Mandalink.

export const CH2 = {
  id: 'ig2',
  course: 'IGCSE',
  pinyin: true,
  unitLetter: 'A',
  unitZh: '日常活动',
  unitEn: 'Everyday activities',
  no: 2,
  zh: '家庭和宠物',
  en: 'Family and pets',
  intro: 'Talk about the people in your family, your friends and your pets. Count people and animals with measure words, and say what you have and don\'t have.',
  sections: [
    {
      id: 'learn', kind: 'learn', label: '学习目标', labelEn: 'Words & grammar',
      title: '我家有四口人',
      objectives: [
        ['介绍家里人', 'Introduce your family members'],
        ['介绍你的朋友和宠物', 'Talk about your friends and pets'],
        ['用"有"和"没有"', 'Say what you have and don\'t have with 有 and 没有'],
        ['用量词：个、口、只、岁', 'Use the measure words 个, 口 and 只'],
        ['分清"二"和"两"', 'Know when to say 二 and when to say 两'],
        ['用"的"说"谁的"', 'Show belonging with 的']
      ],
      words: [
        ['家', 'jiā', 'family, home'], ['爸爸', 'bàba', 'dad'], ['妈妈', 'māma', 'mum'], ['哥哥', 'gēge', 'older brother'],
        ['姐姐', 'jiějie', 'older sister'], ['弟弟', 'dìdi', 'younger brother'], ['妹妹', 'mèimei', 'younger sister'],
        ['爷爷', 'yéye', 'grandpa (dad\'s dad)'], ['奶奶', 'nǎinai', 'grandma (dad\'s mum)'], ['朋友', 'péngyou', 'friend'],
        ['有', 'yǒu', 'to have; there is'], ['没有', 'méiyǒu', 'not have'], ['几', 'jǐ', 'how many (small numbers)'],
        ['口', 'kǒu', 'measure word for family members'], ['个', 'gè', 'general measure word'], ['只', 'zhī', 'measure word for animals'],
        ['两', 'liǎng', 'two (with a measure word)'], ['宠物', 'chǒngwù', 'pet'], ['狗', 'gǒu', 'dog'], ['猫', 'māo', 'cat'],
        ['鸟', 'niǎo', 'bird'], ['鱼', 'yú', 'fish'], ['可爱', 'kě\'ài', 'cute'], ['和', 'hé', 'and'],
        ['这', 'zhè', 'this'], ['那', 'nà', 'that'], ['的', 'de', '\'s (shows belonging)'], ['都', 'dōu', 'all, both']
      ],
      grammar: [
        { title: '有 / 没有', titleEn: 'Having and not having',
          points: ['有 means "to have". Its negative is always 没有, never 不有.', 'A question: add 吗 (你有宠物吗？) or use 有没有 (你有没有宠物？).'],
          examples: [['我有一个哥哥。', 'Wǒ yǒu yí ge gēge.', 'I have an older brother.'], ['我没有宠物。', 'Wǒ méiyǒu chǒngwù.', 'I don\'t have a pet.'], ['你有没有妹妹？', 'Nǐ yǒu méiyǒu mèimei?', 'Do you have a younger sister?']] },
        { title: '量词', titleEn: 'Measure words',
          points: ['Between a number (or 这, 那, 几) and a noun, Chinese needs a measure word.', '个 is for people and most things, 口 counts the people in a family, 只 is for most animals. 条 is used for long animals like fish and some dogs.'],
          examples: [['我家有五口人。', 'Wǒ jiā yǒu wǔ kǒu rén.', 'There are five people in my family.'], ['这只猫很可爱。', 'Zhè zhī māo hěn kě\'ài.', 'This cat is very cute.'], ['你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'How many people are in your family?']] },
        { title: '二 和 两', titleEn: '二 or 两?',
          points: ['When you count or say a number on its own (二, 十二, 二十), use 二.', 'Before a measure word, "two" is 两: 两个人, 两只狗.'],
          examples: [['我有两个姐姐。', 'Wǒ yǒu liǎng ge jiějie.', 'I have two older sisters.'], ['妹妹十二岁。', 'Mèimei shí\'èr suì.', 'My younger sister is twelve.']] },
        { title: '的', titleEn: 'Belonging with 的',
          points: ['Noun or pronoun + 的 + noun: 我的狗 "my dog". With close family, 的 is usually dropped: 我妈妈, 我家.'],
          examples: [['这是我朋友的猫。', 'Zhè shì wǒ péngyou de māo.', 'This is my friend\'s cat.'], ['那是你哥哥吗？', 'Nà shì nǐ gēge ma?', 'Is that your older brother?']] }
      ],
      culture: { title: 'Family words', text: 'Chinese has a word for each position in the family. There is no single word for "brother": 哥哥 is older, 弟弟 younger. Grandparents differ by side too: 爷爷 and 奶奶 are your dad\'s parents, 外公 and 外婆 your mum\'s.' },
      tip: 'When you say how many brothers and sisters you have, answer with the measure word: 我有两个妹妹. Leaving out 个 is one of the most common mistakes.'
    },
    {
      id: 'read1', kind: 'text', label: '阅读一', labelEn: 'Reading 1',
      title: '我的家',
      textType: '短文 Short text',
      paragraphs: [
        '我叫张丽，今年十四岁。我家有五口人：爸爸、妈妈、哥哥、弟弟和我。',
        '我爸爸是医生，妈妈是老师。我哥哥十七岁，他很高。我弟弟八岁，他很可爱。',
        '我们家有一{{1}}狗，它叫豆豆。它是白色的，今年三岁了。我们家{{2}}猫，{{3}}我很想要一只猫。',
        '我{{4}}爷爷和奶奶不住在我们家，{{5}}住在杭州。我常常给他们打电话。'
      ],
      words: [
        ['医生', 'yīshēng', 'doctor'], ['老师', 'lǎoshī', 'teacher'], ['高', 'gāo', 'tall'], ['它', 'tā', 'it'],
        ['白色', 'báisè', 'white'], ['想要', 'xiǎng yào', 'to want'], ['常常', 'chángcháng', 'often'], ['打电话', 'dǎ diànhuà', 'to phone']
      ],
      groups: [
        { instr: '选词填空。', instrEn: 'Fill each gap with a word from the box. Watch the measure words and the negative of 有.',
          questions: [{ id: 'ig2r1gap', type: 'gap',
            bank: ['只', '没有', '可是', '的', '他们', '个', '不有', '很'],
            gaps: [{ n: 1, answer: '只' }, { n: 2, answer: '没有' }, { n: 3, answer: '可是' }, { n: 4, answer: '的' }, { n: 5, answer: '他们' }] }] },
        { instr: '选择正确的答案。', instrEn: 'Choose the correct answer.',
          questions: [{ id: 'ig2r1mc', type: 'mc', items: [
            { n: 6, stem: '张丽家有几口人？', options: { A: '三口', B: '四口', C: '五口', D: '七口' }, answer: 'C' },
            { n: 7, stem: '张丽的妈妈做什么工作？', options: { A: '医生', B: '老师', C: '学生', D: '没有说' }, answer: 'B' },
            { n: 8, stem: '谁八岁？', options: { A: '张丽', B: '哥哥', C: '弟弟', D: '小狗' }, answer: 'C' },
            { n: 9, stem: '张丽想要什么？', options: { A: '一只狗', B: '一只猫', C: '一条鱼', D: '一个妹妹' }, answer: 'B' }
          ] }] }
      ]
    },
    {
      id: 'read2', kind: 'text', label: '阅读二', labelEn: 'Reading 2',
      title: '我们的宠物',
      textType: '网上帖子 Online posts',
      paragraphs: [
        '小文：我家有两只猫，一只是黑色的，一只是黄色的。它们都很懒，每天睡觉！',
        '大山：我没有宠物，因为我妈妈不喜欢动物。可是我朋友有一只很大的狗，我常常去他家跟狗玩。',
        '安琪：我有三条鱼和一只鸟。我的鸟会说"你好"！',
        '天天：我家的狗叫"饺子"，它十岁了。它是我最好的朋友。'
      ],
      words: [
        ['黑色', 'hēisè', 'black'], ['黄色', 'huángsè', 'yellow'], ['它们', 'tāmen', 'they (animals, things)'], ['懒', 'lǎn', 'lazy'],
        ['睡觉', 'shuìjiào', 'to sleep'], ['因为', 'yīnwèi', 'because'], ['动物', 'dòngwù', 'animal'], ['大', 'dà', 'big'],
        ['跟', 'gēn', 'with'], ['玩', 'wán', 'to play'], ['条', 'tiáo', 'measure word for fish'], ['最', 'zuì', 'most'],
        ['好', 'hǎo', 'good']
      ],
      groups: [
        { instr: '谁说的？ A 小文  B 大山  C 安琪  D 天天', instrEn: 'Who says it?',
          questions: [{ id: 'ig2r2m', type: 'match',
            options: { A: '小文', B: '大山', C: '安琪', D: '天天' },
            items: [
              { n: 1, stem: '我家没有宠物。', answer: 'B' },
              { n: 2, stem: '我的宠物会说话。', answer: 'C' },
              { n: 3, stem: '我的宠物很老了。', answer: 'D' },
              { n: 4, stem: '我的宠物喜欢睡觉。', answer: 'A' }
            ] }] },
        { instr: '回答问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 'ig2r2q5', type: 'short', q: '5. 大山为什么没有宠物？', accept: ['妈妈不喜欢', '不喜欢动物'], model: '因为他妈妈不喜欢动物。' },
            { id: 'ig2r2q6', type: 'short', q: '6. 安琪有几只宠物？', accept: ['四', '4'], model: '四只（三条鱼和一只鸟）' }
          ] }
      ]
    },
    {
      id: 'listen', kind: 'listening', label: '听力', labelEn: 'Listening',
      title: '看照片',
      textType: '对话 Conversation',
      instructions: 'Two friends are looking at a family photo. Read the questions first. You can play the recording as many times as you need.',
      speakers: { '明明': { pitch: 1.0 }, '佳佳': { pitch: 1.3 } },
      script: [
        ['明明', '佳佳，这是你家的照片吗？'],
        ['佳佳', '是。这是我爸爸，这是我妈妈。'],
        ['明明', '这个男孩子是谁？'],
        ['佳佳', '他是我弟弟，今年九岁。'],
        ['明明', '你有没有姐姐？'],
        ['佳佳', '我没有姐姐，可是我有一个哥哥。他在英国上大学，所以不在照片里。'],
        ['明明', '这只狗是你家的吗？'],
        ['佳佳', '不是，是我奶奶的。我家有两只猫。'],
        ['明明', '你家有几口人？'],
        ['佳佳', '五口人。']
      ],
      groups: [
        { instr: '选择正确的答案。', instrEn: 'Choose the correct answer.',
          questions: [{ id: 'ig2lmc', type: 'mc', items: [
            { n: 1, stem: '照片里的男孩子是谁？', options: { A: '佳佳的哥哥', B: '佳佳的弟弟', C: '明明的弟弟', D: '佳佳的爸爸' }, answer: 'B' },
            { n: 2, stem: '佳佳的弟弟多大？', options: { A: '五岁', B: '七岁', C: '九岁', D: '十九岁' }, answer: 'C' },
            { n: 3, stem: '佳佳的哥哥为什么不在照片里？', options: { A: '他在英国上大学', B: '他在睡觉', C: '他不喜欢照相', D: '他在奶奶家' }, answer: 'A' },
            { n: 4, stem: '照片里的狗是谁的？', options: { A: '佳佳的', B: '明明的', C: '奶奶的', D: '哥哥的' }, answer: 'C' },
            { n: 5, stem: '佳佳家有什么宠物？', options: { A: '一只狗', B: '两只猫', C: '两只狗', D: '没有宠物' }, answer: 'B' }
          ] }] }
      ]
    },
    {
      id: 'speak', kind: 'speaking', label: '说话', labelEn: 'Speaking',
      title: '说说你的家',
      parts: [
        { title: '回答问题', titleEn: 'Answer the questions',
          prompts: [
            { q: '你家有几口人？', en: 'How many people are in your family?', model: '我家有四口人：爸爸、妈妈、妹妹和我。' },
            { q: '你有没有兄弟姐妹？', en: 'Do you have any brothers or sisters?', model: '我有一个妹妹，没有哥哥。' },
            { q: '你爸爸做什么工作？', en: 'What does your dad do?', model: '我爸爸是老师。' },
            { q: '你有宠物吗？', en: 'Do you have a pet?', model: '有，我有一只狗，它叫……。' },
            { q: '你最好的朋友叫什么名字？', en: 'What is your best friend called?', model: '我最好的朋友叫……，他/她十五岁。' }
          ] },
        { title: '看照片说话', titleEn: 'Talk about a photo', scenario: '找一张你家人的照片（或者想一张），说一说照片里有谁。 Find a photo of your family, or imagine one, and say who is in it.',
          prompts: [
            { q: '照片里有谁？', en: 'Who is in the photo?', model: '照片里有我爸爸、我妈妈和我。' },
            { q: '这个人是谁？他/她多大？', en: 'Who is this? How old are they?', model: '这是我奶奶，她七十岁。' },
            { q: '你喜欢狗还是猫？', en: 'Do you prefer dogs or cats?', model: '我喜欢狗，因为狗很可爱。' }
          ] }
      ]
    },
    {
      id: 'writing', kind: 'writing', label: '写作', labelEn: 'Writing',
      title: '写作 Writing',
      tasks: [
        { key: 'a', label: '短文 · 30–50字', range: [30, 50],
          instr: 'Write 30 to 50 characters.',
          prompts: [{ id: 'ig2-w-a', text: '介绍你的家：你家有几口人、他们是谁、你有没有宠物。', types: [],
            guide: { en: 'My family', tips: ['我家有……口人', '……、……和我', '我有……个哥哥/姐姐……', '我有/没有宠物', '用量词：个、只、条'] } }] },
        { key: 'b', label: '长一点 · 60–80字', range: [60, 80],
          instr: 'Write 60 to 80 characters.',
          prompts: [{ id: 'ig2-w-b', text: '给笔友写一封短信，介绍你的家人和你的宠物（或者你想要的宠物），说说为什么。', types: ['信'],
            guide: { en: 'A short letter', tips: ['开头：……你好！', '介绍家人：他们多大，做什么工作', '介绍宠物：叫什么，什么颜色', '用"因为"说原因', '结尾：祝好！ 你的朋友……'] } }] }
      ]
    },
    { id: 'characters', kind: 'characters', label: '生字', labelEn: 'New characters', title: '生字 New characters' },
    {
      id: 'self', kind: 'self', label: '自我评估', labelEn: 'Self-assessment', title: '我学会了吗？',
      items: [
        ['我会介绍我的家人。', 'I can introduce my family.'],
        ['我会说我家有几口人。', 'I can say how many people are in my family.'],
        ['我会说我的宠物和朋友。', 'I can talk about my pets and friends.'],
        ['我会用"有"和"没有"。', 'I can use 有 and 没有.'],
        ['我会用"个""口""只"。', 'I can use the measure words 个, 口 and 只.'],
        ['我知道什么时候用"两"。', 'I know when to say 两.'],
        ['我会用"的"。', 'I can show belonging with 的.']
      ]
    }
  ]
}
