// IB Chinese B — Theme 2 Experiences, Unit 2 假日和旅行 Holidays and Travel.
// Same structure, section order, question formats and word counts as the earlier units (the iChinese 3
// coursebook formula). All passages, scripts and questions are original to Mandalink.
// Question types are documented at the top of unit1.js; TEXT_TYPES (the writing format guides) live there too.

export const T2UNIT2 = {
  id: 't2u2',
  themeNo: 2,
  themeZh: '体验',
  themeEn: 'Experiences',
  no: 2,
  zh: '假日和旅行',
  en: 'Holidays and Travel',
  intro: '一个人坐高铁、在民宿打工换宿、陪外公重走旧路……本单元探讨旅行怎样改变我们看世界的方式，也思考旅行给别人的生活带来了什么。',
  sections: [
    // ---------------------------------------------------------------- Text 1
    {
      id: 'text1', kind: 'text', level: 'SL',
      label: '课文一', labelEn: 'Text 1',
      title: '一个人坐高铁去西安',
      textType: '博客 Blog post',
      meta: [['博主', '周可'], ['发布日期', '7月20日']],
      paragraphs: [
        '暑假一开始，我做了一件以前不敢做的事：一个人坐高铁去西安看表哥。爸妈一开始不同意，说我才十六岁。后来我做了一份详细的旅行计划，他们看了以后，终于点头了。',
        '从上海到西安，坐高铁要六个多小时。上车以后，我发现旁边坐着一位去西安出差的阿姨。她听说我第一次一个人出门，就给我讲了很多西安的事，还送了我一张她自己画的"美食地图"。',
        '到了西安，表哥带我去了很多地方。我们先去看了兵马俑。站在一号坑前面，我{{6}}说不出话来：几千个陶俑，每一个的脸都不一样！{{7}}，我们骑自行车上了古城墙。城墙上风很大，{{8}}风景特别美，整个老城都在我们脚下。晚上，我们{{9}}阿姨的地图，在回民街吃了肉夹馍和凉皮，{{10}}吃得走不动了。',
        '这次旅行也不是一点儿问题都没有。回来的那天，我差点儿把身份证忘在宾馆里，幸好服务员追了出来。我这才明白，一个人旅行，什么事都得自己操心。',
        '回到家，妈妈问我最大的收获是什么。我想了想说：不是看了多少景点，而是我发现，自己比想象的更能干。下一次，我想去更远的地方！'
      ],
      words: [
        ['高铁', 'gāotiě', 'high-speed rail'], ['详细', 'xiángxì', 'detailed'], ['点头', 'diǎntóu', 'to nod, to agree'],
        ['出差', 'chūchāi', 'to go on a business trip'], ['美食', 'měishí', 'good food'], ['兵马俑', 'bīngmǎyǒng', 'the Terracotta Warriors'],
        ['坑', 'kēng', 'pit'], ['陶俑', 'táoyǒng', 'clay figure'], ['城墙', 'chéngqiáng', 'city wall'],
        ['按照', 'ànzhào', 'according to, following'], ['肉夹馍', 'ròujiāmó', 'meat in a flatbread (Xi\'an street food)'], ['宾馆', 'bīnguǎn', 'hotel'],
        ['幸好', 'xìnghǎo', 'luckily'], ['操心', 'cāoxīn', 'to take care of, to worry about'], ['能干', 'nénggàn', 'capable']
      ],
      groups: [
        { instr: '根据①，填写下面的表格。', instrEn: 'Using paragraph 1, complete the table.',
          questions: [{ id: 't2u2t1q1', type: 'table', rows: [
            { label: '1. 周可去西安做什么', accept: ['表哥'], model: '看表哥' },
            { label: '2. 周可今年多大', accept: ['十六', '16'], model: '十六岁' },
            { label: '3. 爸妈最后为什么同意了', accept: ['计划'], model: '她做了一份详细的旅行计划。' }
          ] }] },
        { instr: '根据②，回答下面的问题。', instrEn: 'Using paragraph 2, answer the questions.',
          questions: [
            { id: 't2u2t1q4', type: 'short', q: '4. 从上海坐高铁到西安要多长时间？', accept: ['六个多小时', '6个多小时', '六个'], model: '六个多小时' },
            { id: 't2u2t1q5', type: 'short', q: '5. 旁边的阿姨送了周可什么？', accept: ['美食地图', '地图'], model: '一张她自己画的"美食地图"。' }
          ] },
        { instr: '根据③，从下面提供的词汇中选出合适的词填空。', instrEn: 'Using paragraph 3, fill each numbered gap with a word from the box.',
          questions: [{ id: 't2u2t1gap', type: 'gap',
            bank: ['激动得', '第二天', '但是', '按照', '最后', '所以', '已经', '安静地'],
            gaps: [{ n: 6, answer: '激动得' }, { n: 7, answer: '第二天' }, { n: 8, answer: '但是' }, { n: 9, answer: '按照' }, { n: 10, answer: '最后' }] }] },
        { instr: '根据④和⑤，选出最合适左边句子的结尾。', instrEn: 'Using paragraphs 4–5, choose the best ending for each sentence.',
          questions: [{ id: 't2u2t1match', type: 'match',
            options: { A: '服务员追了出来。', B: '什么事都得自己操心。', C: '自己比想象的更能干。', D: '看了很多景点。', E: '妈妈陪她一起去。' },
            items: [
              { n: 11, stem: '周可差点儿把身份证忘在宾馆里，幸好……', answer: 'A' },
              { n: 12, stem: '周可明白了，一个人旅行……', answer: 'B' },
              { n: 13, stem: '周可最大的收获是发现……', answer: 'C' }
            ] }] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the question.',
          questions: [{ id: 't2u2t1q14', type: 'short', q: '14. 下一次，周可想去哪里？', accept: ['更远'], model: '更远的地方。' }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['他们看了以后，终于点头了', 'after reading it, they finally said yes'], ['激动得说不出话来', 'so moved I could not speak'], ['吃得走不动了', 'ate so much we could hardly walk']] }
    },

    // ---------------------------------------------------------------- Text 2
    {
      id: 'text2', kind: 'text', level: 'SL',
      label: '课文二', labelEn: 'Text 2',
      title: '在大理"打工换宿"',
      textType: '采访 Interview',
      meta: [['栏目', '青春故事'], ['采访对象', '大学生 林子涵']],
      paragraphs: [
        '记者：子涵，听说你今年暑假没有跟团旅游，而是去了云南大理"打工换宿"。这是什么意思？\n子涵：就是在当地的民宿帮忙，每天工作四五个小时，民宿老板免费提供住宿和三餐。我在那里住了一个月，只花了来回的车费。',
        '记者：你每天都做些什么？\n子涵：早上帮客人做早饭，然后打扫房间。下午有空的时候，我会给客人当"导游"，带他们去附近的村子和洱海边。晚上，我常常跟老板一家人一起吃饭，还学会了好几道白族菜。',
        '记者：这种旅行方式跟普通的旅游有什么不一样？\n子涵：以前跟爸妈出去旅游，每天都在赶景点，上车睡觉，下车拍照。这次，我有时间慢慢了解一个地方。我认识了卖花的阿姨、开小书店的大哥，他们告诉我的故事，导游书上都没有。',
        '记者：有没有遇到什么困难？\n子涵：刚去的时候很不习惯。客人多的时候，一天要换二十多套床单，累得腰都疼了。还有一次，一位客人嫌房间小，对我发脾气，我躲在厨房里偷偷哭了。老板娘安慰我说，做服务的人，要学会不把坏情绪带回家。',
        '记者：你会推荐别的同学也这样旅行吗？\n子涵：会。但我想提醒大家，一定要选正规的民宿，提前跟老板说好工作时间和内容，还要告诉家人自己住在哪里。安全永远是第一位的。'
      ],
      words: [
        ['跟团', 'gēntuán', 'to join a tour group'], ['打工换宿', 'dǎgōng huànsù', 'to work in exchange for a room'], ['民宿', 'mínsù', 'guesthouse, homestay'],
        ['提供', 'tígōng', 'to provide'], ['住宿', 'zhùsù', 'accommodation'], ['打扫', 'dǎsǎo', 'to clean'],
        ['导游', 'dǎoyóu', 'tour guide'], ['白族', 'Báizú', 'the Bai people'], ['赶', 'gǎn', 'to rush'],
        ['景点', 'jǐngdiǎn', 'sight, tourist attraction'], ['床单', 'chuángdān', 'bed sheet'], ['嫌', 'xián', 'to complain that, to dislike'],
        ['发脾气', 'fā píqi', 'to lose one\'s temper'], ['安慰', 'ānwèi', 'to comfort'], ['情绪', 'qíngxù', 'mood, feelings'],
        ['正规', 'zhèngguī', 'proper, legitimate']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't2u2t2q1', type: 'short', q: '1. "打工换宿"的时候，民宿老板免费提供什么？', accept: ['住宿', '三餐'], model: '住宿和三餐。' },
            { id: 't2u2t2q2', type: 'short', q: '2. 子涵在大理住了多久？', accept: ['一个月', '1个月'], model: '一个月' },
            { id: 't2u2t2q3', type: 'short', q: '3. 子涵每天要做哪些工作？写出两种。', parts: [
              { label: '(i)', accept: ['早饭', '打扫', '导游'], model: '帮客人做早饭' },
              { label: '(ii)', accept: ['早饭', '打扫', '导游'], model: '打扫房间 / 给客人当导游' }
            ] }
          ] },
        { instr: '根据③，回答下面的问题。', instrEn: 'Using paragraph 3, answer the questions.',
          questions: [
            { id: 't2u2t2q4', type: 'short', q: '4. 以前跟爸妈旅游的时候是什么样的？', accept: ['赶景点', '拍照', '睡觉'], model: '每天都在赶景点，上车睡觉，下车拍照。' },
            { id: 't2u2t2q5', type: 'short', q: '5. 文中哪个词的意思是"旅游的时候去看的有名的地方"？', accept: ['景点'], model: '景点' }
          ] },
        { instr: '根据④和⑤，填写下面的表格。', instrEn: 'Using paragraphs 4–5, complete the table.',
          questions: [{ id: 't2u2t2q6', type: 'table', rows: [
            { label: '6. 客人多的时候，子涵一天要做什么', accept: ['床单', '二十'], model: '换二十多套床单' },
            { label: '7. 老板娘安慰子涵的话', accept: ['坏情绪'], model: '做服务的人，要学会不把坏情绪带回家。' },
            { label: '8. 子涵给同学的一个建议', accept: ['正规', '工作时间', '告诉家人', '安全'], model: '选正规的民宿 / 说好工作时间和内容 / 告诉家人住在哪里' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['上车睡觉，下车拍照', 'sleep on the coach, take photos when you get off'], ['导游书上都没有', 'not in any guidebook'], ['安全永远是第一位的', 'safety always comes first']] }
    },

    // ---------------------------------------------------------------- Text 3
    {
      id: 'text3', kind: 'text', level: 'SL',
      label: '课文三', labelEn: 'Text 3',
      title: '关于住宿的投诉',
      textType: '邮件 Email',
      meta: [['发件人', '张明远'], ['收件人', '海景酒店客服部'], ['标题', '关于3月8日至10日住宿的投诉']],
      paragraphs: [
        '尊敬的海景酒店客服部：您好！我叫张明远，三月八日至十日带家人在贵酒店住了两个晚上（订单号HJ2047）。我写这封邮件，是想反映这次住宿中遇到的几个问题。',
        '第一，订房的时候，网站上写着我们订的是"海景房"，可是到了以后，我们发现窗外只能看见停车场。前台的工作人员说海景房都满了，却没有给我们任何解释或补偿。',
        '第二，房间的空调坏了，晚上非常热。我们打了三次电话，维修人员第二天中午才来。我七十岁的母亲因为没睡好，第二天头疼了一整天。',
        '第三，酒店网站上说早餐从早上六点半开始，可是我们七点到餐厅的时候，很多食物还没有准备好，咖啡机也不能用。',
        '我们一家人对这次住宿非常失望。我希望酒店能退还两个晚上海景房和普通房之间的差价，并对空调的问题作出解释。希望在一周内收到你们的回复。\n此致\n敬礼！\n张明远\n3月12日'
      ],
      words: [
        ['尊敬', 'zūnjìng', 'respected (used like "Dear")'], ['客服部', 'kèfúbù', 'customer service department'], ['贵', 'guì', 'your (polite)'],
        ['订单号', 'dìngdānhào', 'booking number'], ['反映', 'fǎnyìng', 'to report, to raise'], ['订房', 'dìngfáng', 'to book a room'],
        ['前台', 'qiántái', 'reception'], ['补偿', 'bǔcháng', 'compensation'], ['空调', 'kōngtiáo', 'air conditioning'],
        ['维修', 'wéixiū', 'to repair'], ['餐厅', 'cāntīng', 'restaurant, dining room'], ['失望', 'shīwàng', 'disappointed'],
        ['退还', 'tuìhuán', 'to refund'], ['差价', 'chājià', 'price difference'], ['回复', 'huífù', 'reply']
      ],
      groups: [
        { instr: '根据①，填写下面的表格。', instrEn: 'Using paragraph 1, complete the table.',
          questions: [{ id: 't2u2t3q1', type: 'table', rows: [
            { label: '1. 写邮件的人', accept: ['张明远'], model: '张明远' },
            { label: '2. 他在酒店住了几个晚上', accept: ['两', '2'], model: '两个晚上' },
            { label: '3. 写邮件的目的', accept: ['反映', '问题', '投诉'], model: '反映这次住宿中遇到的问题' }
          ] }] },
        { instr: '根据②和③，回答下面的问题。', instrEn: 'Using paragraphs 2–3, answer the questions.',
          questions: [
            { id: 't2u2t3q4', type: 'short', q: '4. 他们订的"海景房"有什么问题？', accept: ['停车场'], model: '窗外只能看见停车场。' },
            { id: 't2u2t3q5', type: 'short', q: '5. 文中哪个词的意思是"因为别人受了损失而给的钱或东西"？', accept: ['补偿'], model: '补偿' },
            { id: 't2u2t3q6', type: 'short', q: '6. 空调坏了以后，维修人员什么时候才来？', accept: ['第二天中午'], model: '第二天中午' },
            { id: 't2u2t3q7', type: 'short', q: '7. 张明远的母亲后来怎么样了？', accept: ['头疼', '没睡好'], model: '因为没睡好，第二天头疼了一整天。' }
          ] },
        { instr: '根据④和⑤，回答下面的问题。', instrEn: 'Using paragraphs 4–5, answer the questions.',
          questions: [
            { id: 't2u2t3q8', type: 'short', q: '8. 早餐有什么问题？写出两点。', parts: [
              { label: '(i)', accept: ['没有准备好', '咖啡机'], model: '很多食物还没有准备好' },
              { label: '(ii)', accept: ['没有准备好', '咖啡机'], model: '咖啡机不能用' }
            ] },
            { id: 't2u2t3q9', type: 'short', q: '9. 张明远希望酒店做什么？写出一点。', accept: ['差价', '退还', '解释'], model: '退还海景房和普通房之间的差价 / 对空调问题作出解释' },
            { id: 't2u2t3q10', type: 'short', q: '10. 他希望什么时候收到回复？', accept: ['一周内', '一周'], model: '一周内' }
          ] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['我写这封邮件，是想反映……', 'I am writing to raise…'], ['没有给我们任何解释或补偿', 'gave us no explanation or compensation'], ['希望在一周内收到你们的回复', 'I hope to hear from you within a week']] }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
