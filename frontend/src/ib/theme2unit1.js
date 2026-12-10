// IB Chinese B — Theme 2 Experiences, Unit 1 休闲活动 Leisure Activities.
// Same structure, section order, question formats and word counts as the Theme 1 units (the iChinese 3
// coursebook formula). All passages, scripts and questions are original to Mandalink.
// Question types are documented at the top of unit1.js; TEXT_TYPES (the writing format guides) live there too.

export const T2UNIT1 = {
  id: 't2u1',
  themeNo: 2,
  themeZh: '体验',
  themeEn: 'Experiences',
  no: 1,
  zh: '休闲活动',
  en: 'Leisure Activities',
  intro: '学习和工作以外的时间，我们怎么过？本单元通过露营、剪纸、兴趣班、剧本杀和"无聊"等话题，探讨休闲活动对我们生活的意义。',
  sections: [
    // ---------------------------------------------------------------- Text 1
    {
      id: 'text1', kind: 'text', level: 'SL',
      label: '课文一', labelEn: 'Text 1',
      title: '第一次露营',
      textType: '日记 Diary',
      meta: [['日期', '5月3日 星期六'], ['天气', '晴'], ['作者', '刘一鸣']],
      paragraphs: [
        '今天是我第一次露营！早上七点，爸爸开车带着我们一家四口出发，两个小时以后，就到了山脚下的一个露营地。那里有一条小河，四周都是高高的松树，空气特别新鲜。',
        '一到营地，爸爸就开始搭帐篷。说明书上写着"十五分钟就能搭好"，可是我们一家人忙了一个多小时，帐篷还是歪的。旁边的一位叔叔看不下去了，走过来帮我们，五分钟就弄好了。妹妹在旁边笑得直不起腰。',
        '下午，我们沿着小河散步。妹妹{{6}}停了下来，指着一棵树小声说："快看，松鼠！"那只小松鼠一点儿也不怕人，{{7}}跑到离我们两米远的地方吃松果。我想用手机拍下来，{{8}}这里信号不好，手机也快没电了。{{9}}，我只好放下手机，静静地看着它。说也奇怪，那几分钟我看得特别{{10}}，比拍照片有意思多了。',
        '晚上，我们在帐篷外面生了一堆火，一边烤红薯，一边聊天。平时在家，爸爸总是在看工作邮件，妈妈在刷手机，我和妹妹各玩各的。今天晚上，大家却聊了两个多小时：爸爸讲了他小时候在乡下抓鱼的故事，妈妈教我们认星座。',
        '现在，我躺在帐篷里写日记，外面只有河水的声音和虫子的叫声。虽然腿很酸，脸也被晒红了，但我觉得这是今年最开心的一天。下个月，我还想再来！'
      ],
      words: [
        ['露营', 'lùyíng', 'to camp, camping'], ['营地', 'yíngdì', 'campsite'], ['松树', 'sōngshù', 'pine tree'],
        ['新鲜', 'xīnxiān', 'fresh'], ['搭帐篷', 'dā zhàngpeng', 'to put up a tent'], ['说明书', 'shuōmíngshū', 'instructions'],
        ['歪', 'wāi', 'crooked'], ['直不起腰', 'zhí bu qǐ yāo', 'to double up (with laughter)'], ['松鼠', 'sōngshǔ', 'squirrel'],
        ['信号', 'xìnhào', 'signal'], ['仔细', 'zǐxì', 'carefully, closely'], ['烤', 'kǎo', 'to roast'],
        ['红薯', 'hóngshǔ', 'sweet potato'], ['星座', 'xīngzuò', 'constellation'], ['酸', 'suān', 'aching, sore'],
        ['晒', 'shài', 'to be in the sun, to get sunburnt']
      ],
      groups: [
        { instr: '根据①，填写下面的表格。', instrEn: 'Using paragraph 1 and the diary heading, complete the table.',
          questions: [{ id: 't2u1t1q1', type: 'table', rows: [
            { label: '1. 露营那天的天气', accept: ['晴'], model: '晴' },
            { label: '2. 一共有几个人去露营', accept: ['四', '4'], model: '四个人（一家四口）' },
            { label: '3. 营地附近有什么（写出一样）', accept: ['小河', '河', '松树'], model: '一条小河 / 高高的松树' }
          ] }] },
        { instr: '根据②，回答下面的问题。', instrEn: 'Using paragraph 2, answer the questions.',
          questions: [
            { id: 't2u1t1q4', type: 'short', q: '4. 一鸣一家人搭帐篷花了多长时间？结果怎么样？', accept: ['一个多小时', '歪'], model: '忙了一个多小时，帐篷还是歪的。' },
            { id: 't2u1t1q5', type: 'short', q: '5. 最后是谁帮他们把帐篷搭好的？', accept: ['叔叔'], model: '旁边的一位叔叔。' }
          ] },
        { instr: '根据③，从下面提供的词汇中选出合适的词填空。', instrEn: 'Using paragraph 3, fill each numbered gap with a word from the box.',
          questions: [{ id: 't2u1t1gap', type: 'gap',
            bank: ['突然', '竟然', '可是', '于是', '仔细', '已经', '而且', '马虎'],
            gaps: [{ n: 6, answer: '突然' }, { n: 7, answer: '竟然' }, { n: 8, answer: '可是' }, { n: 9, answer: '于是' }, { n: 10, answer: '仔细' }] }] },
        { instr: '根据④和⑤，选出最合适左边句子的结尾。', instrEn: 'Using paragraphs 4–5, choose the best ending for each sentence.',
          questions: [{ id: 't2u1t1match', type: 'match',
            options: { A: '爸爸总是在看工作邮件。', B: '大家聊了两个多小时。', C: '只有河水的声音和虫子的叫声。', D: '妈妈教大家抓鱼。', E: '他们在帐篷里看电视。' },
            items: [
              { n: 11, stem: '平时在家，……', answer: 'A' },
              { n: 12, stem: '露营的那天晚上，……', answer: 'B' },
              { n: 13, stem: '一鸣写日记的时候，外面……', answer: 'C' }
            ] }] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the question.',
          questions: [{ id: 't2u1t1q14', type: 'short', q: '14. 一鸣身体上有什么不舒服？写出一点。', accept: ['腿', '酸', '晒红'], model: '腿很酸 / 脸被晒红了' }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['看不下去了', 'could not bear to watch any longer'], ['笑得直不起腰', 'laughed so hard she doubled up'], ['比拍照片有意思多了', 'much more interesting than taking photos']] }
    },

    // ---------------------------------------------------------------- Text 2
    {
      id: 'text2', kind: 'text', level: 'SL',
      label: '课文二', labelEn: 'Text 2',
      title: '剪纸女孩的小摊',
      textType: '采访 Interview',
      meta: [['栏目', '校园人物'], ['采访对象', '高一学生 赵欣怡']],
      paragraphs: [
        '记者：欣怡，听说你的剪纸作品在学校的周末市集上很受欢迎。你是什么时候开始学剪纸的？\n欣怡：我八岁的时候，外婆教我的。外婆是村里有名的剪纸高手，过年的时候，家家户户都来找她剪窗花。我小时候觉得好玩，就跟着学了。',
        '记者：剪纸难不难？\n欣怡：入门不难，一把剪刀、一张红纸就够了。但是要剪得好非常难。一幅复杂的作品，比如一条龙，我要剪三四个小时，中间只要剪错一刀，就得从头再来。所以我觉得，剪纸最能锻炼人的耐心。',
        '记者：你为什么想在市集上卖自己的作品？\n欣怡：一开始不是为了赚钱。去年我发现，班上很多同学连"窗花"是什么都不知道，我觉得很可惜，就想让更多人看到剪纸。我的作品都很小，做成书签和贺卡，一个只卖五块钱。',
        '记者：现在卖得怎么样？\n欣怡：比想象的好。每次市集，我带去的五十个书签差不多都能卖完。还有同学请我教他们，所以我每周三放学后在美术室开了一个小课，现在已经有十几个学生了。卖书签赚的钱，我都用来买纸和剪刀，给大家免费用。',
        '记者：剪纸对你来说意味着什么？\n欣怡：它是我最喜欢的放松方式。学习压力大的时候，我拿起剪刀，脑子里就只剩下手上的纸，什么烦恼都忘了。而且，每次剪纸，我都会想起外婆。'
      ],
      words: [
        ['剪纸', 'jiǎnzhǐ', 'paper-cutting'], ['市集', 'shìjí', 'market, fair'], ['受欢迎', 'shòu huānyíng', 'popular'],
        ['高手', 'gāoshǒu', 'expert, master'], ['家家户户', 'jiājiā hùhù', 'every household'], ['窗花', 'chuānghuā', 'paper-cut window decoration'],
        ['入门', 'rùmén', 'to get started'], ['剪刀', 'jiǎndāo', 'scissors'], ['幅', 'fú', '(measure word for pictures)'],
        ['锻炼', 'duànliàn', 'to build up, to train'], ['可惜', 'kěxī', 'a pity'], ['书签', 'shūqiān', 'bookmark'],
        ['贺卡', 'hèkǎ', 'greeting card'], ['美术室', 'měishùshì', 'art room'], ['放松', 'fàngsōng', 'to relax'],
        ['意味着', 'yìwèizhe', 'to mean']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't2u1t2q1', type: 'short', q: '1. 是谁教欣怡剪纸的？', accept: ['外婆'], model: '她的外婆。' },
            { id: 't2u1t2q2', type: 'short', q: '2. 过年的时候，村里的人为什么来找外婆？', accept: ['窗花'], model: '请她剪窗花。' },
            { id: 't2u1t2q3', type: 'short', q: '3. 剪一条龙要多长时间？', accept: ['三四个小时', '三四'], model: '三四个小时。' },
            { id: 't2u1t2q4', type: 'short', q: '4. 欣怡认为剪纸最能锻炼什么？', accept: ['耐心'], model: '耐心' }
          ] },
        { instr: '根据③，回答下面的问题。', instrEn: 'Using paragraph 3, answer the questions.',
          questions: [
            { id: 't2u1t2q5', type: 'short', q: '5. 欣怡为什么想在市集上卖作品？', accept: ['不知道', '窗花', '更多人'], model: '很多同学连窗花是什么都不知道，她想让更多人看到剪纸。' },
            { id: 't2u1t2q6', type: 'short', q: '6. 她的作品一个卖多少钱？', accept: ['五块', '5块', '五元'], model: '五块钱' }
          ] },
        { instr: '根据④和⑤，填写下面的表格。', instrEn: 'Using paragraphs 4–5, complete the table.',
          questions: [{ id: 't2u1t2q7', type: 'table', rows: [
            { label: '7. 每次市集差不多能卖出多少个书签', accept: ['五十', '50'], model: '五十个' },
            { label: '8. 卖书签的钱用来做什么', accept: ['纸', '剪刀'], model: '买纸和剪刀，给大家免费用' },
            { label: '9. 压力大的时候，欣怡怎么做', accept: ['剪刀', '剪纸'], model: '拿起剪刀剪纸' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['只要剪错一刀，就得从头再来', 'one wrong cut and you have to start again'], ['比想象的好', 'better than I imagined'], ['什么烦恼都忘了', 'I forget all my worries']] }
    },

    // ---------------------------------------------------------------- Text 3
    {
      id: 'text3', kind: 'text', level: 'SL',
      label: '课文三', labelEn: 'Text 3',
      title: '阳光社区"周末快乐营"',
      textType: '传单 Leaflet',
      meta: [['主办', '阳光社区服务中心'], ['对象', '8–15岁的孩子']],
      paragraphs: [
        '你的周末是不是只有作业和手机？想不想认识新朋友、学一样新本领？阳光社区服务中心"周末快乐营"第三期现在开始报名啦！',
        '活动时间：九月七日至十一月三十日，每个星期六上午九点到十二点。\n活动地点：社区服务中心二楼（地铁3号线公园站A出口，步行五分钟）。',
        '活动内容：\n一、厨房小当家：学做包子、饺子和水果沙拉，做好的东西可以带回家给家人尝尝。\n二、自然小侦探：跟着志愿者老师去附近的公园认植物、观察昆虫。\n三、旧物大变身：用旧报纸、塑料瓶做玩具和花盆。',
        '报名须知：每期只招二十名学员，先到先得。费用三百元（包括材料费和点心），社区居民可以享受八折优惠。报名时请带上孩子的近照一张。',
        '联系方式：电话 6688 1234（王老师），或者扫描下面的二维码报名。名额有限，快来加入我们吧！'
      ],
      words: [
        ['本领', 'běnlǐng', 'skill, ability'], ['报名', 'bàomíng', 'to sign up'], ['至', 'zhì', 'to, until'],
        ['步行', 'bùxíng', 'to go on foot'], ['小当家', 'xiǎo dāngjiā', 'little head chef (lit. little one in charge)'], ['尝', 'cháng', 'to taste'],
        ['侦探', 'zhēntàn', 'detective'], ['观察', 'guānchá', 'to observe'], ['昆虫', 'kūnchóng', 'insect'],
        ['塑料瓶', 'sùliàopíng', 'plastic bottle'], ['须知', 'xūzhī', 'notes, things to know'], ['学员', 'xuéyuán', 'participant, student'],
        ['先到先得', 'xiān dào xiān dé', 'first come, first served'], ['居民', 'jūmín', 'resident'], ['优惠', 'yōuhuì', 'discount'],
        ['名额', 'míng\'é', 'number of places']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't2u1t3q1', type: 'short', q: '1. "周末快乐营"适合多大的孩子？', accept: ['8', '八', '15', '十五'], model: '8–15岁的孩子' },
            { id: 't2u1t3q2', type: 'short', q: '2. 每次活动有多长时间？', accept: ['三个小时', '3个小时', '九点到十二点'], model: '三个小时（上午九点到十二点）' },
            { id: 't2u1t3q3', type: 'short', q: '3. 从地铁站走到活动地点要多长时间？', accept: ['五分钟', '5分钟'], model: '五分钟' }
          ] },
        { instr: '根据③，填写下面的表格。', instrEn: 'Using paragraph 3, complete the table.',
          questions: [{ id: 't2u1t3q4', type: 'table', rows: [
            { label: '4. "厨房小当家"学做什么（写出一样）', accept: ['包子', '饺子', '沙拉'], model: '包子 / 饺子 / 水果沙拉' },
            { label: '5. "自然小侦探"去哪里', accept: ['公园'], model: '附近的公园' },
            { label: '6. "旧物大变身"用什么做东西（写出一样）', accept: ['报纸', '塑料瓶'], model: '旧报纸 / 塑料瓶' }
          ] }] },
        { instr: '根据④和⑤，回答下面的问题。', instrEn: 'Using paragraphs 4–5, answer the questions.',
          questions: [
            { id: 't2u1t3q7', type: 'short', q: '7. 每期招多少名学员？', accept: ['二十', '20'], model: '二十名' },
            { id: 't2u1t3q8', type: 'short', q: '8. 社区居民报名要交多少钱？', accept: ['二百四', '240', '两百四'], model: '二百四十元（三百元打八折）' },
            { id: 't2u1t3q9', type: 'short', q: '9. 文中哪个成语的意思是"谁先来，谁就能得到"？', accept: ['先到先得'], model: '先到先得' }
          ] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['学一样新本领', 'learn a new skill'], ['做好的东西可以带回家给家人尝尝', 'take what you make home for your family to taste'], ['名额有限', 'places are limited']] }
    },

    // ---------------------------------------------------------------- HL Text
    {
      id: 'texthl', kind: 'text', level: 'HL',
      label: '高级课文', labelEn: 'HL Text',
      title: '学会无聊',
      textType: '散文 Personal essay',
      meta: [['作者', '陈默']],
      paragraphs: [
        '上初中以后，我的周末就被排得满满的：星期六上午数学补习，下午钢琴课；星期天上午英语，下午游泳。剩下的一点点时间，我都用来刷短视频。我以为这就是充实，直到那次去外婆家的火车。',
        '那是一趟要坐六个小时的慢车。上车不到半个小时，我的手机就没电了，充电器又忘在了家里。我看了看窗外，又看了看车厢，心里一阵发慌：接下来的五个半小时，我要干什么？',
        '一开始，我坐立不安，每隔几分钟就想摸一摸口袋里的手机。后来，没有别的办法，我只好看着窗外发呆。田野、河流、小站，一个一个往后退。对面座位的老爷爷见我无聊，跟我下起了象棋，还讲了他年轻时当铁路工人的故事。不知不觉，火车就到站了。',
        '那天晚上，我躺在外婆家的床上回想这一天，忽然发现，我已经很久没有这样"什么都不做"了。而就在那几个小时里，我想到了一个作文题目，记住了老爷爷说的一句话，还第一次认真地看了家乡的田野。',
        '后来我读到，有心理学家认为，适当的无聊能让大脑休息，人在发呆的时候，反而更容易产生新的想法。我不知道这是不是真的，但从那以后，我开始给自己留出一点儿"空白时间"：不安排任何事，也不拿手机，就让自己无聊一会儿。',
        '休闲，并不一定要做什么特别的事。有时候，学会无聊，也是一种本领。'
      ],
      words: [
        ['补习', 'bǔxí', 'extra tuition'], ['充实', 'chōngshí', 'full, rich, fulfilling'], ['慢车', 'mànchē', 'slow train'],
        ['充电器', 'chōngdiànqì', 'charger'], ['车厢', 'chēxiāng', 'train carriage'], ['发慌', 'fāhuāng', 'to feel panicky'],
        ['坐立不安', 'zuòlì bù\'ān', 'restless, on edge'], ['发呆', 'fādāi', 'to stare into space'], ['田野', 'tiányě', 'fields, countryside'],
        ['象棋', 'xiàngqí', 'Chinese chess'], ['铁路', 'tiělù', 'railway'], ['不知不觉', 'bùzhī bùjué', 'without realising'],
        ['心理学家', 'xīnlǐxuéjiā', 'psychologist'], ['适当', 'shìdàng', 'appropriate, the right amount'], ['产生', 'chǎnshēng', 'to produce, to give rise to'],
        ['空白', 'kòngbái', 'blank, empty']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't2u1thq1', type: 'short', q: '1. 作者星期六要上什么课？写出两种。', parts: [
              { label: '(i)', accept: ['数学', '补习'], model: '数学补习' },
              { label: '(ii)', accept: ['钢琴'], model: '钢琴课' }
            ] },
            { id: 't2u1thq2', type: 'short', q: '2. 以前，作者用剩下的时间做什么？', accept: ['短视频', '刷'], model: '刷短视频。' },
            { id: 't2u1thq3', type: 'short', q: '3. 在火车上，作者遇到了什么问题？', accept: ['没电', '充电器'], model: '手机没电了，充电器又忘在了家里。' }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 't2u1thq4', type: 'short', q: '4. 文中哪个成语的意思是"坐着、站着都不安心"？', accept: ['坐立不安'], model: '坐立不安' },
            { id: 't2u1thq5', type: 'short', q: '5. 对面座位的老爷爷做了什么？写出一件。', accept: ['象棋', '故事', '铁路'], model: '跟作者下象棋 / 讲他年轻时当铁路工人的故事' },
            { id: 't2u1thq6', type: 'short', q: '6. 在火车上的那几个小时里，作者有什么收获？写出两点。', parts: [
              { label: '(i)', accept: ['作文', '一句话', '田野'], model: '想到了一个作文题目' },
              { label: '(ii)', accept: ['作文', '一句话', '田野'], model: '记住了老爷爷说的一句话 / 认真地看了家乡的田野' }
            ] }
          ] },
        { instr: '根据⑤和⑥，回答下面的问题。', instrEn: 'Using paragraphs 5–6, answer the questions.',
          questions: [
            { id: 't2u1thq7', type: 'short', q: '7. 有心理学家认为，适当的无聊有什么好处？', accept: ['大脑休息', '新的想法'], model: '能让大脑休息，人在发呆的时候更容易产生新的想法。' },
            { id: 't2u1thq8', type: 'short', q: '8. 作者说的"空白时间"是什么样的时间？', accept: ['不安排', '不拿手机'], model: '不安排任何事，也不拿手机，让自己无聊一会儿。' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify with words from the text. Both parts are needed to score.',
          questions: [{ id: 't2u1thtf', type: 'tf', items: [
            { n: 9, stem: '作者以前认为，排满的周末很充实。', answer: true, accept: ['以为这就是充实', '充实'], model: '我以为这就是充实。' },
            { n: 10, stem: '火车上的时间过得很慢，作者一路上都很无聊。', answer: false, accept: ['不知不觉'], model: '不知不觉，火车就到站了。' },
            { n: 11, stem: '作者完全相信心理学家的说法。', answer: false, accept: ['不知道这是不是真的'], model: '我不知道这是不是真的。' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['被排得满满的', 'was packed full'], ['一个一个往后退', 'slipped backwards one after another'], ['学会无聊，也是一种本领', 'learning to be bored is a skill too']] }
    },

    // ---------------------------------------------------------------- Listening SL
    {
      id: 'listen-sl', kind: 'listening', level: 'SL',
      label: '听力', labelEn: 'Listening (SL)',
      title: '星期五下午的"兴趣日"',
      textType: '校园广播 School radio',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.2 }, '李主任': { pitch: 0.9 } },
      script: [
        ['主持人', '同学们好！从下个月开始，学校每个星期五的最后两节课会改成"兴趣日"。今天我们请来了教务处的李主任，给大家介绍一下。李主任好！'],
        ['李主任', '同学们好！'],
        ['主持人', '学校为什么要设"兴趣日"？'],
        ['李主任', '去年我们做了一个调查，发现超过一半的同学除了学习以外，没有一个固定的爱好。有的同学说，周末都在上补习班，根本没有时间。所以我们决定，在学校里给大家留出时间。'],
        ['主持人', '"兴趣日"有哪些课？'],
        ['李主任', '一共有十二门课，分成三类。运动类有羽毛球、乒乓球和瑜伽；艺术类有书法、陶艺和吉他；生活类有烹饪、园艺，还有很受欢迎的"自行车修理"。'],
        ['主持人', '同学们怎么选课？'],
        ['李主任', '下星期一开始在学校网站上选课。每个人选一门，每门课最多二十五个人，先到先得。一个学期以后可以换课。'],
        ['主持人', '要不要考试？'],
        ['李主任', '不考试，也不打分。期末的时候会有一个展示会，大家可以把学到的东西展示给家长看。'],
        ['主持人', '最后，您想对同学们说什么？'],
        ['李主任', '爱好不是浪费时间。希望大家在"兴趣日"里，找到一件能让你忘记时间的事情。'],
        ['主持人', '谢谢李主任！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't2u1lsq1', type: 'short', q: '1. "兴趣日"在星期几？', accept: ['星期五', '周五'], model: '星期五（最后两节课）' },
            { id: 't2u1lsq2', type: 'short', q: '2. 学校的调查发现了什么？', accept: ['一半', '爱好'], model: '超过一半的同学除了学习以外，没有固定的爱好。' },
            { id: 't2u1lsq3', type: 'short', q: '3. "兴趣日"一共有多少门课？', accept: ['十二', '12'], model: '十二门' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't2u1lsq4', type: 'table', rows: [
            { label: '4. 运动类的一门课', accept: ['羽毛球', '乒乓球', '瑜伽'], model: '羽毛球 / 乒乓球 / 瑜伽' },
            { label: '5. 艺术类的一门课', accept: ['书法', '陶艺', '吉他'], model: '书法 / 陶艺 / 吉他' },
            { label: '6. 生活类里很受欢迎的课', accept: ['自行车'], model: '自行车修理' }
          ] }] },
        { instr: '根据听力片段的内容，选出最合适左边句子的结尾。', instrEn: 'Choose the best ending for each sentence.',
          questions: [{ id: 't2u1lsmatch', type: 'match',
            options: { A: '每门课最多二十五个人。', B: '不考试，也不打分。', C: '每个星期都可以换课。', D: '必须选两门课。', E: '能让你忘记时间的事情。' },
            items: [
              { n: 7, stem: '选课的时候，……', answer: 'A' },
              { n: 8, stem: '"兴趣日"的课……', answer: 'B' },
              { n: 9, stem: '李主任希望大家找到一件……', answer: 'E' }
            ] }] }
      ]
    },

    // ---------------------------------------------------------------- Listening HL
    {
      id: 'listen-hl', kind: 'listening', level: 'HL',
      label: '听力', labelEn: 'Listening (HL)',
      title: '剧本杀：游戏还是社交？',
      textType: '播客 Podcast',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.0 }, '方姐': { pitch: 1.25 }, '张先生': { pitch: 0.85 } },
      script: [
        ['主持人', '欢迎收听《城市周末》。这几年，"剧本杀"在年轻人中特别流行。今天我们请来了开剧本杀店的方姐，还有一位高中生的爸爸，张先生。方姐，先给不了解的听众介绍一下，什么是剧本杀？'],
        ['方姐', '简单来说，就是五六个人坐在一起，每个人拿到一个角色的剧本，大家一边读，一边讨论，最后找出故事里的"凶手"。一局一般要四到五个小时。'],
        ['主持人', '为什么年轻人这么喜欢？'],
        ['方姐', '我觉得主要有三个原因。第一，现在的年轻人平时都对着手机，剧本杀让大家面对面地聊天。第二，每个人都能"演"一个跟自己不一样的人，挺过瘾的。第三，它需要推理和表达，很多客人说，比看电影动脑子多了。'],
        ['张先生', '我儿子就特别喜欢。一开始我很反对：四五个小时，太浪费时间了，而且我听说有些剧本内容很恐怖。'],
        ['方姐', '这个担心很正常。我们店的剧本都会标出适合的年龄，未成年人不能玩恐怖类的。另外，晚上十点以后，我们不接待未成年人。'],
        ['张先生', '后来我陪儿子玩了一次，发现他在游戏里特别会说话，把线索分析得清清楚楚，跟平时在家不爱说话的样子完全不一样。'],
        ['主持人', '所以您现在支持他了？'],
        ['张先生', '支持，但是有条件：一个月最多两次，而且要先完成作业。休闲是休闲，不能变成生活的全部。'],
        ['方姐', '我很同意。好的休闲是让生活更丰富，而不是让人逃避生活。'],
        ['主持人', '谢谢两位！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't2u1lhq1', type: 'short', q: '1. 剧本杀一般几个人一起玩？', accept: ['五六', '5', '6'], model: '五六个人' },
            { id: 't2u1lhq2', type: 'short', q: '2. 一局一般要多长时间？', accept: ['四到五', '四五', '4'], model: '四到五个小时' },
            { id: 't2u1lhq3', type: 'short', q: '3. 玩到最后，大家要找出什么？', accept: ['凶手'], model: '故事里的"凶手"' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't2u1lhq4', type: 'table', rows: [
            { label: '4. 年轻人喜欢剧本杀的第一个原因', accept: ['面对面', '聊天'], model: '让大家面对面地聊天' },
            { label: '5. 第二个原因', accept: ['演', '不一样'], model: '能"演"一个跟自己不一样的人' },
            { label: '6. 第三个原因', accept: ['推理', '表达', '动脑子'], model: '需要推理和表达，比看电影动脑子' }
          ] }] },
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 't2u1lhq7', type: 'short', q: '7. 张先生一开始为什么反对？写出两点。', parts: [
              { label: '(i)', accept: ['浪费时间', '四五个小时', '恐怖'], model: '四五个小时，太浪费时间' },
              { label: '(ii)', accept: ['浪费时间', '四五个小时', '恐怖'], model: '有些剧本内容很恐怖' }
            ] },
            { id: 't2u1lhq8', type: 'short', q: '8. 方姐的店为了保护未成年人做了什么？写出一种。', accept: ['年龄', '恐怖', '十点'], model: '剧本标出适合的年龄，未成年人不能玩恐怖类的 / 晚上十点以后不接待未成年人' },
            { id: 't2u1lhq9', type: 'short', q: '9. 张先生发现儿子在游戏里有什么不一样？', accept: ['会说话', '分析', '线索'], model: '特别会说话，把线索分析得清清楚楚。' },
            { id: 't2u1lhq10', type: 'short', q: '10. 张先生支持儿子的条件是什么？', accept: ['两次', '作业'], model: '一个月最多两次，而且要先完成作业。' }
          ] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading SL
    {
      id: 'read-sl', kind: 'exam', level: 'SL',
      label: '阅读', labelEn: 'Reading (SL)',
      title: '博物馆开"夜场"了',
      textType: '新闻报道 News report',
      lines: [
        '从这个月开始，市博物馆每个星期五晚上都会延长开放时间，从原',
        '来的下午五点关门改为晚上九点。这是博物馆建馆六十年来第一次',
        '开设"夜场"。',
        '馆长介绍，开设夜场主要是因为很多上班族和学生白天没有时间。',
        '"以前常有人在留言本上写：\'我也想来，可是我下班的时候，你们',
        '已经关门了。\'"去年的调查显示，近七成市民希望博物馆晚上开放。',
        '夜场不只是延长时间，还准备了许多特别的活动。晚上七点，讲解',
        '员会带着游客打着手电筒参观"古代的夜晚"展厅；八点，大厅里',
        '有民乐演奏。孩子们还可以参加"文物拼图"游戏，完成以后能得',
        '到一枚纪念章。',
        '第一个夜场就吸引了三千多名观众。在银行工作的刘女士说："下',
        '班以后带孩子来逛博物馆，比在家看电视有意思多了。"不过，也有',
        '观众提出，夜场人太多，希望以后能网上预约，控制人数。'
      ],
      groups: [
        { instr: '根据第1–3行，回答下面的问题。', instrEn: 'Using lines 1–3, answer the questions.',
          questions: [
            { id: 't2u1rsq1', type: 'short', q: '1. 博物馆的夜场在星期几？', accept: ['星期五', '周五'], model: '星期五晚上' },
            { id: 't2u1rsq2', type: 'short', q: '2. 以前博物馆几点关门？', accept: ['五点', '5点'], model: '下午五点' },
            { id: 't2u1rsq3', type: 'short', q: '3. 博物馆建馆多少年了？', accept: ['六十', '60'], model: '六十年' }
          ] },
        { instr: '根据第4–6行，回答下面的问题。', instrEn: 'Using lines 4–6, answer the questions.',
          questions: [
            { id: 't2u1rsq4', type: 'table', rows: [
              { label: '4. 开设夜场的主要原因', accept: ['白天没有时间', '上班族'], model: '很多上班族和学生白天没有时间。' },
              { label: '5. 希望博物馆晚上开放的市民有多少', accept: ['七成', '70'], model: '近七成' }
            ] },
            { id: 't2u1rsq6', type: 'short', q: '6. 第4行"上班族"指的是什么人？', accept: ['上班', '工作'], model: '有工作、每天要上班的人。' }
          ] },
        { instr: '根据第7–13行，判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'Lines 7–13: true or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't2u1rstf', type: 'tf', items: [
            { n: 7, stem: '讲解员晚上八点带游客参观"古代的夜晚"展厅。', answer: false, accept: ['七点'], model: '晚上七点，讲解员会带着游客参观"古代的夜晚"展厅。' },
            { n: 8, stem: '孩子完成"文物拼图"游戏以后，可以得到一枚纪念章。', answer: true, accept: ['纪念章'], model: '完成以后能得到一枚纪念章。' },
            { n: 9, stem: '第一个夜场来了不到一千人。', answer: false, accept: ['三千'], model: '第一个夜场就吸引了三千多名观众。' },
            { n: 10, stem: '有观众希望以后能在网上预约。', answer: true, accept: ['网上预约'], model: '希望以后能网上预约，控制人数。' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading HL
    {
      id: 'read-hl', kind: 'exam', level: 'HL',
      label: '阅读', labelEn: 'Reading (HL)',
      title: '休闲也"内卷"了吗？',
      textType: '专栏 Column',
      lines: [
        '周末早上六点，十四岁的小雨已经坐在了画室里。她喜欢画画，可',
        '是现在，她画画的目的只有一个：明年的美术考级。"考过了，升',
        '学的时候能加分。"妈妈说。小雨却说："我已经不记得上次为了开',
        '心而画画是什么时候了。"',
        '这样的故事并不少见。钢琴要考级，游泳要拿证书，就连跑步，也',
        '要在手机软件上跟朋友比一比谁跑得更远。休闲活动本来是为了放',
        '松，现在却好像成了另一场比赛。有人把这种现象叫做"休闲内卷"。',
        '为什么会这样？一个原因是，很多家长担心孩子"输在起跑线上"，',
        '希望每一项爱好都能变成看得见的成绩。另一个原因是社交媒体：',
        '我们习惯了把生活的每一个瞬间拍下来、发出去，等着别人点赞，',
        '连休息都要"休息得比别人好"。',
        '当然，有目标并不是坏事。考级能让人坚持下去，比赛能让人进步。',
        '问题在于，当结果变得比过程更重要的时候，爱好就失去了它最珍',
        '贵的东西——那种纯粹的快乐。',
        '或许，我们可以试着给自己留一项"没有用"的爱好：不考级，不',
        '打卡，不发朋友圈，只是因为喜欢。毕竟，休闲的意义不在于证明',
        '什么，而在于让我们重新找回自己。'
      ],
      groups: [
        { instr: '根据第1–4行，回答下面的问题。', instrEn: 'Using lines 1–4, answer the questions.',
          questions: [
            { id: 't2u1rhq1', type: 'short', q: '1. 现在小雨画画的目的是什么？', accept: ['考级'], model: '明年的美术考级。' },
            { id: 't2u1rhq2', type: 'short', q: '2. 妈妈认为考过了有什么好处？', accept: ['加分'], model: '升学的时候能加分。' },
            { id: 't2u1rhq3', type: 'short', q: '3. 小雨说她已经不记得什么了？', accept: ['开心'], model: '上次为了开心而画画是什么时候。' }
          ] },
        { instr: '根据第5–7行，回答下面的问题。', instrEn: 'Using lines 5–7, answer the questions.',
          questions: [
            { id: 't2u1rhq4', type: 'short', q: '4. 文中举了哪些"休闲内卷"的例子？写出两个。', parts: [
              { label: '(i)', accept: ['钢琴', '游泳', '跑步'], model: '钢琴要考级' },
              { label: '(ii)', accept: ['钢琴', '游泳', '跑步'], model: '游泳要拿证书 / 跑步也要在软件上比' }
            ] },
            { id: 't2u1rhq5', type: 'short', q: '5. 休闲活动本来是为了什么？', accept: ['放松'], model: '为了放松。' }
          ] },
        { instr: '根据第8–11行，填写下面的表格。', instrEn: 'Using lines 8–11, complete the table.',
          questions: [{ id: 't2u1rhq6', type: 'table', rows: [
            { label: '6. "休闲内卷"的第一个原因', accept: ['起跑线', '家长', '成绩'], model: '家长担心孩子"输在起跑线上"，希望爱好变成看得见的成绩。' },
            { label: '7. "休闲内卷"的第二个原因', accept: ['社交媒体', '点赞'], model: '社交媒体：大家习惯把生活发出去，等着别人点赞。' }
          ] }] },
        { instr: '根据第12–17行，回答下面的问题。', instrEn: 'Using lines 12–17, answer the questions.',
          questions: [
            { id: 't2u1rhq8', type: 'short', q: '8. 作者认为有目标有什么好处？写出一点。', accept: ['坚持', '进步'], model: '考级能让人坚持下去 / 比赛能让人进步' },
            { id: 't2u1rhq9', type: 'short', q: '9. 当结果比过程更重要的时候，爱好会失去什么？', accept: ['快乐'], model: '那种纯粹的快乐。' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't2u1rhtf', type: 'tf', items: [
            { n: 10, stem: '作者认为，有目标是一件坏事。', answer: false, accept: ['并不是坏事'], model: '有目标并不是坏事。' },
            { n: 11, stem: '作者建议给自己留一项"没有用"的爱好。', answer: true, accept: ['没有用'], model: '我们可以试着给自己留一项"没有用"的爱好。' }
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
          { id: 't2u1-w-sl-1', text: '你上个周末参加了一次户外活动（例如露营、爬山、骑自行车）。请从下面的文本类型中选择一个，记录这次活动和你的感受。', types: ['日记', '博客', '邮件'] },
          { id: 't2u1-w-sl-2', text: '你的社区要开一个周末兴趣班。请从下面的文本类型中选择一个，介绍兴趣班的内容，并邀请大家报名。', types: ['帖子', '演讲', '邮件'] },
          { id: 't2u1-w-sl-3', text: '你的朋友每个周末都在家玩手机，觉得很无聊。请从下面的文本类型中选择一个，向他/她推荐一项休闲活动。', types: ['信', '邮件', '帖子'] }
        ]
      },
      hl: {
        range: [540, 720],
        instr: '从下面的题目中任选一题作答。字数为540–720之间。',
        prompts: [
          { id: 't2u1-w-hl-1', text: '有人说："现在的年轻人不会休闲，只会玩手机。"你同意吗？请从下面的文本类型中选择一个，发表你的看法。', types: ['专栏', '辩论', '演讲'] },
          { id: 't2u1-w-hl-2', text: '很多家长希望孩子的爱好能考级、拿证书。请从下面的文本类型中选择一个，谈谈你对"休闲内卷"的看法。', types: ['专栏', '博客', '演讲'] },
          { id: 't2u1-w-hl-3', text: '你所在的城市打算让博物馆和图书馆晚上开放。请从下面的文本类型中选择一个，分析这个计划的好处和可能的问题。', types: ['专栏', '信', '博客'] }
        ]
      }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
