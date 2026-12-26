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

    // ---------------------------------------------------------------- HL Text
    {
      id: 'texthl', kind: 'text', level: 'HL',
      label: '高级课文', labelEn: 'HL Text',
      title: '外公的老地图',
      textType: '散文 Personal essay',
      meta: [['作者', '何以宁']],
      paragraphs: [
        '外公书桌的抽屉里，一直放着一张发黄的地图。地图上，有人用红笔画了一条长长的线，从南方的一个小镇一直画到北京。小时候我问外公，这是什么？他只是笑笑，说："等你长大了再告诉你。"',
        '去年春天，外公八十岁了。生日那天，他终于讲了这张地图的故事。十八岁那年，外公考上了北京的大学。家里穷，买不起全程的火车票，他就跟两个同学一起，背着行李，坐一段火车，搭几段拉货的卡车，剩下的路就靠两条腿，一边打零工，一边往北走。他们走了一个多月，鞋子破了三双。地图上的红线，就是那时候一点一点画上去的。',
        '"你外公是走着去上大学的。"外婆在旁边补充，语气里有一点儿骄傲。外公却摆摆手："那时候没觉得苦，一路上看到的东西，比书上写的多多了。"他说，他在黄河边第一次看见那么宽的河；在一个小村子里，一位老奶奶让他们住了三天，临走还塞给他们一袋馒头。',
        '听完这个故事，我做了一个决定：今年暑假，带外公沿着那条红线再走一次。当然，这次我们坐的是高铁。将近十个小时的路，外公一直趴在窗口，一会儿说"这里以前是一片荒地"，一会儿说"这座桥以前没有"。到了黄河边，他站了很久，什么话也没说。',
        '我们没能找到那个小村子，它也许早就变成了城市的一部分。但是外公说，没关系，那袋馒头的味道，他一直记得。',
        '以前我以为，旅行就是去看新的地方。现在我才明白，有时候，旅行也是陪一个人回到他的过去，然后发现，有些东西在变，有些东西从来没有变过。'
      ],
      words: [
        ['抽屉', 'chōuti', 'drawer'], ['发黄', 'fāhuáng', 'to turn yellow (with age)'], ['镇', 'zhèn', 'town'],
        ['考上', 'kǎoshàng', 'to get into (a school) by exam'], ['行李', 'xíngli', 'luggage'], ['搭', 'dā', 'to get a lift on'],
        ['卡车', 'kǎchē', 'truck, lorry'], ['零工', 'línggōng', 'odd jobs'], ['补充', 'bǔchōng', 'to add'],
        ['骄傲', 'jiāo\'ào', 'proud'], ['摆手', 'bǎishǒu', 'to wave one\'s hand (to say no)'], ['塞', 'sāi', 'to press into (someone\'s hands)'],
        ['馒头', 'mántou', 'steamed bun'], ['趴', 'pā', 'to lean on, to lie on one\'s front'], ['荒地', 'huāngdì', 'wasteland'],
        ['陪', 'péi', 'to go with, to keep company']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't2u2thq1', type: 'short', q: '1. 地图上的红线是从哪里画到哪里的？', accept: ['小镇', '北京'], model: '从南方的一个小镇画到北京。' },
            { id: 't2u2thq2', type: 'short', q: '2. 十八岁那年，外公为什么要去北京？', accept: ['大学'], model: '他考上了北京的大学。' },
            { id: 't2u2thq3', type: 'short', q: '3. 外公为什么没有一直坐火车去北京？', accept: ['穷', '买不起'], model: '家里穷，买不起全程的火车票。' },
            { id: 't2u2thq4', type: 'short', q: '4. 文中哪个词的意思是"临时的、不固定的工作"？', accept: ['零工'], model: '零工' }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 't2u2thq5', type: 'short', q: '5. 外婆说话的时候是什么语气？', accept: ['骄傲'], model: '有一点儿骄傲。' },
            { id: 't2u2thq6', type: 'short', q: '6. 村子里的老奶奶为外公他们做了什么？写出两件。', parts: [
              { label: '(i)', accept: ['住', '三天', '馒头'], model: '让他们住了三天' },
              { label: '(ii)', accept: ['住', '三天', '馒头'], model: '临走塞给他们一袋馒头' }
            ] },
            { id: 't2u2thq7', type: 'short', q: '7. 坐高铁的时候，外公一直在做什么？', accept: ['窗口', '趴'], model: '趴在窗口看，说哪里以前是什么样子。' }
          ] },
        { instr: '根据⑤和⑥，回答下面的问题。', instrEn: 'Using paragraphs 5–6, answer the question.',
          questions: [
            { id: 't2u2thq8', type: 'short', q: '8. 作者现在怎样理解旅行？', accept: ['过去', '陪一个人'], model: '旅行也可以是陪一个人回到他的过去，发现有些东西在变，有些从来没有变过。' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify with words from the text. Both parts are needed to score.',
          questions: [{ id: 't2u2thtf', type: 'tf', items: [
            { n: 9, stem: '作者小时候，外公就讲了地图的故事。', answer: false, accept: ['长大了再告诉你', '八十岁'], model: '外公只是说"等你长大了再告诉你"，八十岁生日那天才讲。' },
            { n: 10, stem: '外公觉得那次去北京的路很苦。', answer: false, accept: ['没觉得苦'], model: '那时候没觉得苦。' },
            { n: 11, stem: '他们找到了那个小村子。', answer: false, accept: ['没能找到'], model: '我们没能找到那个小村子。' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['一点一点画上去的', 'drawn on bit by bit'], ['比书上写的多多了', 'far more than any book says'], ['有些东西在变，有些东西从来没有变过', 'some things change, and some things never have']] }
    },

    // ---------------------------------------------------------------- Listening SL
    {
      id: 'listen-sl', kind: 'listening', level: 'SL',
      label: '听力', labelEn: 'Listening (SL)',
      title: '去新西兰的姐妹学校',
      textType: '校园广播 School radio',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.2 }, '吴老师': { pitch: 0.9 } },
      script: [
        ['主持人', '同学们好！今年寒假，学校又要组织去新西兰姐妹学校的交流活动了。今天我们请来了国际部的吴老师。吴老师好！'],
        ['吴老师', '大家好！'],
        ['主持人', '这次交流活动是什么时候？'],
        ['吴老师', '一月十五号出发，二月五号回来，一共三个星期。'],
        ['主持人', '同学们去了以后做什么？'],
        ['吴老师', '前两个星期，大家会跟新西兰的同学一起上课，住在当地的寄宿家庭里。第三个星期，我们会去南岛旅行，参观国家公园，还会去一个毛利村，了解当地的文化。'],
        ['主持人', '住在别人家里，会不会不习惯？'],
        ['吴老师', '一开始可能会。所以出发前，我们会上四次培训课，教大家一些生活英语和当地的礼貌习惯，比如进门要不要脱鞋，怎样向寄宿家庭表示感谢。'],
        ['主持人', '有多少名额？'],
        ['吴老师', '今年一共有二十个名额，高一和高二的同学都可以报名。报名的时候要交一篇三百字左右的英文短文，题目是"我为什么想去新西兰"。'],
        ['主持人', '费用大概多少？'],
        ['吴老师', '每人两万八千元左右，包括机票、住宿和保险。家庭有困难的同学，可以申请学校的奖学金。'],
        ['主持人', '最后，有什么话想对同学们说吗？'],
        ['吴老师', '出国交流不只是去看风景，更是去认识一种不同的生活。希望大家勇敢一点儿，多问、多说、多交朋友。'],
        ['主持人', '谢谢吴老师！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't2u2lsq1', type: 'short', q: '1. 交流活动一共多长时间？', accept: ['三个星期', '3个星期', '三周'], model: '三个星期' },
            { id: 't2u2lsq2', type: 'short', q: '2. 什么时候出发？', accept: ['一月十五', '1月15'], model: '一月十五号' },
            { id: 't2u2lsq3', type: 'short', q: '3. 前两个星期，同学们住在哪里？', accept: ['寄宿家庭', '当地', '家庭'], model: '当地的寄宿家庭里。' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't2u2lsq4', type: 'table', rows: [
            { label: '4. 第三个星期去哪里旅行', accept: ['南岛'], model: '南岛' },
            { label: '5. 出发前要上几次培训课', accept: ['四', '4'], model: '四次' },
            { label: '6. 报名时要交什么', accept: ['英文短文', '短文', '三百字'], model: '一篇三百字左右的英文短文' }
          ] }] },
        { instr: '根据听力片段的内容，选出最合适左边句子的结尾。', instrEn: 'Choose the best ending for each sentence.',
          questions: [{ id: 't2u2lsmatch', type: 'match',
            options: { A: '一共有二十个名额。', B: '包括机票、住宿和保险。', C: '可以申请学校的奖学金。', D: '只有高三的同学可以报名。', E: '更是去认识一种不同的生活。' },
            items: [
              { n: 7, stem: '每人两万八千元左右的费用……', answer: 'B' },
              { n: 8, stem: '家庭有困难的同学……', answer: 'C' },
              { n: 9, stem: '吴老师说，出国交流不只是去看风景，……', answer: 'E' }
            ] }] }
      ]
    },

    // ---------------------------------------------------------------- Listening HL
    {
      id: 'listen-hl', kind: 'listening', level: 'HL',
      label: '听力', labelEn: 'Listening (HL)',
      title: '"特种兵式旅游"，你试过吗？',
      textType: '播客 Podcast',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.0 }, '小高': { pitch: 1.3 }, '陈先生': { pitch: 0.85 } },
      script: [
        ['主持人', '欢迎收听《在路上》。最近，"特种兵式旅游"在年轻人里很流行：用最少的钱、最短的时间，去最多的景点。今天我们请来了大学生小高和旅行作家陈先生。小高，你试过吗？'],
        ['小高', '试过！上个月，我用一个周末去了三个城市。星期五晚上下课后坐夜车出发，两天一共走了五万多步，看了九个景点，星期一早上直接去上课。总共只花了六百块钱。'],
        ['主持人', '听起来很累啊。'],
        ['小高', '是很累，但特别有成就感。学生没有多少钱，也没有长假，这种方式最划算。而且跟朋友一起"挑战自己"，很好玩。'],
        ['陈先生', '我很理解年轻人的想法。不过我想问小高：这九个景点，你现在还记得几个？'],
        ['小高', '嗯……说实话，有几个我只记得拍的照片了。'],
        ['陈先生', '这就是我担心的地方。如果旅行只是为了"打卡"，看到的只是一个地方的表面。而且长时间不睡觉，对身体也不好。我听说有的年轻人旅行回来就病倒了。'],
        ['小高', '可是慢慢玩要花很多钱，我们负担不起。'],
        ['陈先生', '慢旅行不一定贵。你可以只去一个城市，住便宜的青年旅舍，坐公交车，在街边吃小吃，跟当地人聊聊天。花的钱可能还更少。'],
        ['小高', '有道理。也许下次我可以"特种兵"一天，再"慢"一天。'],
        ['陈先生', '这个主意不错。旅行没有标准答案，关键是你回来以后，心里多了什么。'],
        ['主持人', '谢谢两位！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't2u2lhq1', type: 'short', q: '1. "特种兵式旅游"有什么特点？', accept: ['最少的钱', '最短的时间', '最多的景点'], model: '用最少的钱、最短的时间，去最多的景点。' },
            { id: 't2u2lhq2', type: 'short', q: '2. 上个月，小高一个周末去了几个城市？', accept: ['三', '3'], model: '三个' },
            { id: 't2u2lhq3', type: 'short', q: '3. 那次旅行一共花了多少钱？', accept: ['六百', '600'], model: '六百块钱' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't2u2lhq4', type: 'table', rows: [
            { label: '4. 小高两天一共走了多少步', accept: ['五万', '50000', '5万'], model: '五万多步' },
            { label: '5. 小高喜欢这种方式的一个原因', accept: ['成就感', '划算', '好玩', '挑战'], model: '有成就感 / 最划算 / 跟朋友挑战自己很好玩' },
            { label: '6. 小高现在还记得那些景点吗', accept: ['照片'], model: '有几个只记得拍的照片了。' }
          ] }] },
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 't2u2lhq7', type: 'short', q: '7. 陈先生担心什么？写出两点。', parts: [
              { label: '(i)', accept: ['打卡', '表面', '不睡觉', '身体', '病'], model: '只为了"打卡"，看到的只是表面' },
              { label: '(ii)', accept: ['打卡', '表面', '不睡觉', '身体', '病'], model: '长时间不睡觉，对身体不好' }
            ] },
            { id: 't2u2lhq8', type: 'short', q: '8. 陈先生建议怎样省钱地慢旅行？写出一种做法。', accept: ['一个城市', '青年旅舍', '公交车', '小吃', '聊天'], model: '只去一个城市 / 住青年旅舍 / 坐公交车 / 吃街边小吃' },
            { id: 't2u2lhq9', type: 'short', q: '9. 小高下次打算怎么做？', accept: ['一天', '慢'], model: '"特种兵"一天，再"慢"一天。' },
            { id: 't2u2lhq10', type: 'short', q: '10. 陈先生认为，旅行的关键是什么？', accept: ['心里多了什么', '心里'], model: '回来以后，心里多了什么。' }
          ] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading SL
    {
      id: 'read-sl', kind: 'exam', level: 'SL',
      label: '阅读', labelEn: 'Reading (SL)',
      title: '"高铁+周末"，说走就走',
      textType: '新闻报道 News report',
      lines: [
        '过去，从我们市去海边要坐八个小时的火车，很多人一年只去一次。',
        '去年年底，新的高铁线路开通了，同样的路程只要两个半小时。现',
        '在，越来越多的市民选择星期六早上出发，星期天晚上回来。',
        '在一家公司工作的赵女士说，以前带孩子去海边，要请好几天假，',
        '现在一个周末就够了。"孩子在沙滩上玩一天，第二天去海洋馆，',
        '晚上坐高铁回家，一点儿都不耽误星期一上班上学。"',
        '高铁开通以后，海边的小饭馆和民宿生意也好了很多。开民宿的',
        '老李告诉记者，以前只有暑假有客人，现在几乎每个周末都住满了。',
        '他还专门在民宿里准备了自行车，免费借给客人骑。',
        '不过，也有一些问题。周末的高铁票常常很快就卖完，有的乘客',
        '只能买站票。另外，海滩上游客太多，垃圾也多了起来。当地政',
        '府表示，将增加周末的车次，在海滩上多放一些垃圾桶，还会招',
        '募志愿者，提醒游客把垃圾带走。'
      ],
      groups: [
        { instr: '根据第1–3行，回答下面的问题。', instrEn: 'Using lines 1–3, answer the questions.',
          questions: [
            { id: 't2u2rsq1', type: 'short', q: '1. 以前坐火车去海边要多长时间？', accept: ['八个小时', '8个小时'], model: '八个小时' },
            { id: 't2u2rsq2', type: 'short', q: '2. 现在坐高铁要多长时间？', accept: ['两个半小时', '2个半小时', '两个半'], model: '两个半小时' },
            { id: 't2u2rsq3', type: 'short', q: '3. 现在很多市民什么时候去海边？', accept: ['周末', '星期六'], model: '周末（星期六早上出发，星期天晚上回来）' }
          ] },
        { instr: '根据第4–9行，回答下面的问题。', instrEn: 'Using lines 4–9, answer the questions.',
          questions: [
            { id: 't2u2rsq4', type: 'table', rows: [
              { label: '4. 以前赵女士带孩子去海边要做什么', accept: ['请假', '请好几天假'], model: '请好几天假' },
              { label: '5. 以前老李的民宿什么时候有客人', accept: ['暑假'], model: '只有暑假' }
            ] },
            { id: 't2u2rsq6', type: 'short', q: '6. 老李为客人准备了什么？', accept: ['自行车'], model: '自行车，免费借给客人骑。' }
          ] },
        { instr: '根据第10–13行，判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'Lines 10–13: true or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't2u2rstf', type: 'tf', items: [
            { n: 7, stem: '周末的高铁票很容易买到。', answer: false, accept: ['很快就卖完', '卖完', '站票'], model: '周末的高铁票常常很快就卖完。' },
            { n: 8, stem: '海滩上的垃圾比以前多了。', answer: true, accept: ['垃圾也多了'], model: '海滩上游客太多，垃圾也多了起来。' },
            { n: 9, stem: '政府打算减少周末的车次。', answer: false, accept: ['增加'], model: '政府表示，将增加周末的车次。' },
            { n: 10, stem: '政府会招募志愿者，提醒游客带走垃圾。', answer: true, accept: ['志愿者'], model: '还会招募志愿者，提醒游客把垃圾带走。' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading HL
    {
      id: 'read-hl', kind: 'exam', level: 'HL',
      label: '阅读', labelEn: 'Reading (HL)',
      title: '当游客比居民还多',
      textType: '专栏 Column',
      lines: [
        '清晨五点，住在古镇里的王奶奶已经起床了。她要赶在游客到来之',
        '前买好菜，因为八点以后，门前那条窄窄的石板路上就挤满了人，',
        '连出门都难。"以前邻居们坐在门口聊天，现在门口全是自拍的人。"',
        '这样的烦恼，并不只发生在一个古镇。从欧洲的老城到亚洲的海岛，',
        '越来越多的地方面对着同一个问题：游客太多了。人们把这种现象',
        '叫做"过度旅游"。',
        '过度旅游带来的影响是多方面的。游客多了，房租和物价跟着上涨，',
        '不少年轻的本地人只好搬走；老房子变成了民宿和纪念品店，真正',
        '的居民生活反而消失了。古建筑和自然环境也在承受压力：台阶被',
        '踩坏，海水被污染，安静的山谷变得像菜市场一样吵。',
        '为了应对这个问题，一些地方开始采取措施：有的城市向一日游的',
        '游客收费，有的景点实行网上预约，限制每天的人数，还有的地方',
        '鼓励游客在淡季来访。',
        '但是，限制游客也不是一件简单的事。对很多地方来说，旅游是最',
        '重要的收入来源。怎样在保护和发展之间找到平衡，没有标准答案。',
        '也许，作为游客，我们能做的是：多一点儿尊重，少一点儿打扰。',
        '毕竟，我们眼中的风景，是别人每天生活的家。'
      ],
      groups: [
        { instr: '根据第1–6行，回答下面的问题。', instrEn: 'Using lines 1–6, answer the questions.',
          questions: [
            { id: 't2u2rhq1', type: 'short', q: '1. 王奶奶为什么五点就起床？', accept: ['游客到来之前', '买菜', '买好菜'], model: '她要赶在游客到来之前买好菜。' },
            { id: 't2u2rhq2', type: 'short', q: '2. 王奶奶说，门口以前和现在有什么不同？', accept: ['聊天', '自拍'], model: '以前邻居们坐在门口聊天，现在门口全是自拍的人。' },
            { id: 't2u2rhq3', type: 'short', q: '3. 文中哪个词语指"游客太多，给一个地方带来问题"的现象？', accept: ['过度旅游'], model: '过度旅游' }
          ] },
        { instr: '根据第7–10行，填写下面的表格。', instrEn: 'Using lines 7–10, complete the table.',
          questions: [{ id: 't2u2rhq4', type: 'table', rows: [
            { label: '4. 过度旅游对本地人生活的一个影响', accept: ['房租', '物价', '搬走', '民宿', '纪念品', '消失'], model: '房租和物价上涨，年轻的本地人只好搬走' },
            { label: '5. 过度旅游对环境的一个影响', accept: ['台阶', '海水', '污染', '吵'], model: '台阶被踩坏 / 海水被污染 / 山谷变得很吵' }
          ] }] },
        { instr: '根据第11–15行，回答下面的问题。', instrEn: 'Using lines 11–15, answer the questions.',
          questions: [
            { id: 't2u2rhq6', type: 'short', q: '6. 一些地方采取了哪些措施？写出两种。', parts: [
              { label: '(i)', accept: ['收费', '预约', '限制', '淡季'], model: '向一日游的游客收费' },
              { label: '(ii)', accept: ['收费', '预约', '限制', '淡季'], model: '网上预约，限制人数 / 鼓励淡季来访' }
            ] },
            { id: 't2u2rhq7', type: 'short', q: '7. 为什么限制游客不是一件简单的事？', accept: ['收入'], model: '对很多地方来说，旅游是最重要的收入来源。' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't2u2rhtf', type: 'tf', items: [
            { n: 8, stem: '过度旅游只发生在一个古镇。', answer: false, accept: ['并不只发生', '越来越多的地方'], model: '这样的烦恼，并不只发生在一个古镇。' },
            { n: 9, stem: '作者认为，在保护和发展之间找平衡有标准答案。', answer: false, accept: ['没有标准答案'], model: '怎样在保护和发展之间找到平衡，没有标准答案。' },
            { n: 10, stem: '作者希望游客多一点儿尊重，少一点儿打扰。', answer: true, accept: ['尊重', '打扰'], model: '我们能做的是：多一点儿尊重，少一点儿打扰。' }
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
          { id: 't2u2-w-sl-1', text: '你刚刚结束了一次难忘的旅行。请从下面的文本类型中选择一个，介绍这次旅行的经历和感受。', types: ['博客', '日记', '邮件'] },
          { id: 't2u2-w-sl-2', text: '你住的酒店（或民宿）有很多问题。请从下面的文本类型中选择一个，向酒店反映问题，并提出你的要求。', types: ['邮件', '信', '帖子'] },
          { id: 't2u2-w-sl-3', text: '你的外国朋友下个月要来你的城市玩三天。请从下面的文本类型中选择一个，给他/她推荐几个值得去的地方。', types: ['邮件', '信', '博客'] }
        ]
      },
      hl: {
        range: [540, 720],
        instr: '从下面的题目中任选一题作答。字数为540–720之间。',
        prompts: [
          { id: 't2u2-w-hl-1', text: '有人说："旅行是最好的学习。"你同意吗？请从下面的文本类型中选择一个，发表你的看法。', types: ['演讲', '专栏', '辩论'] },
          { id: 't2u2-w-hl-2', text: '你家乡的一个景点游客越来越多，给当地居民带来了很多问题。请从下面的文本类型中选择一个，分析这些问题，并提出解决的办法。', types: ['专栏', '信', '演讲'] },
          { id: 't2u2-w-hl-3', text: '有人喜欢"特种兵式旅游"，有人喜欢"慢旅行"。请从下面的文本类型中选择一个，比较这两种旅行方式，并说明你的选择。', types: ['博客', '专栏', '辩论'] }
        ]
      }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
