// IB Chinese B — Theme 3 Human Ingenuity, Unit 2 娱乐、交流和艺术表达 Entertainment, Communication and Artistic Expressions.
// Same structure, section order, question formats and word counts as the earlier units (the iChinese
// coursebook formula). All passages, scripts and questions are original to Mandalink.
// Question types are documented at the top of unit1.js; TEXT_TYPES (the writing format guides) live there too.

export const T3UNIT2 = {
  id: 't3u2',
  themeNo: 3,
  themeZh: '人类发明创造',
  themeEn: 'Human Ingenuity',
  no: 2,
  zh: '娱乐、交流和艺术表达',
  en: 'Entertainment, Communication and Artistic Expressions',
  intro: '第一次看京剧、用手语教人"说话"、一面想留下的涂鸦墙……本单元探讨人们怎样娱乐、交流和表达自己，也思考媒体和艺术在社会中的作用。',
  sections: [
    // ---------------------------------------------------------------- Text 1
    {
      id: 'text1', kind: 'text', level: 'SL',
      label: '课文一', labelEn: 'Text 1',
      title: '第一次看京剧',
      textType: '日记 Diary',
      meta: [['日期', '3月9日 星期六 晴']],
      paragraphs: [
        '今天奶奶过生日，她最大的愿望是让我陪她去看一场京剧。说实话，我一点儿也不想去。在我看来，京剧就是一群人穿着奇怪的衣服，用我听不懂的声音唱得很慢，比不上我手机里的音乐和游戏。',
        '可是奶奶已经买好了票，我只好跟着去了。剧院比我想象的大，观众也比我想象的多，{{6}}还有不少跟我差不多大的年轻人。',
        '演出的是《三岔口》。一开始，我{{7}}看不懂，后来奶奶小声给我解释：故事发生在一个漆黑的晚上，两个人在一间小屋里打了起来，{{8}}谁也看不见谁。台上的灯明明是亮的，演员却{{9}}在黑暗中一样，伸手摸、侧耳听，每一个动作都又紧张又好笑。全场观众一会儿屏住呼吸，一会儿哈哈大笑，我也{{10}}跟着鼓起掌来。',
        '演出结束后，奶奶告诉我，那两位演员从小练功，一个翻身动作就要练上千遍。我这才明白，台上的十几分钟，背后是十几年的汗水。',
        '回家的路上，我问奶奶下个月还有没有别的戏。奶奶笑了，说这是她收到的最好的生日礼物。我想，有些东西不是不好看，只是我们从来没有认真看过。'
      ],
      words: [
        ['愿望', 'yuànwàng', 'wish'], ['京剧', 'jīngjù', 'Peking opera'], ['比不上', 'bǐbushàng', 'not as good as'],
        ['剧院', 'jùyuàn', 'theatre'], ['想象', 'xiǎngxiàng', 'to imagine'], ['观众', 'guānzhòng', 'audience'],
        ['演出', 'yǎnchū', 'performance; to perform'], ['解释', 'jiěshì', 'to explain'], ['漆黑', 'qīhēi', 'pitch-dark'],
        ['明明', 'míngmíng', 'clearly, obviously'], ['演员', 'yǎnyuán', 'actor'], ['侧耳', 'cè\'ěr', 'to cock one\'s ear'],
        ['屏住呼吸', 'bǐngzhù hūxī', 'to hold one\'s breath'], ['鼓掌', 'gǔzhǎng', 'to applaud'], ['练功', 'liàngōng', 'to train (in a performing art)'],
        ['翻身', 'fānshēn', 'to flip over'], ['汗水', 'hànshuǐ', 'sweat']
      ],
      groups: [
        { instr: '根据①，回答下面的问题。', instrEn: 'Using paragraph 1, answer the questions.',
          questions: [
            { id: 't3u2t1q1', type: 'short', q: '1. 今天是什么特别的日子？', accept: ['生日'], model: '奶奶过生日。' },
            { id: 't3u2t1q2', type: 'short', q: '2. 以前作者觉得京剧怎么样？写出一点。', accept: ['奇怪', '听不懂', '很慢', '比不上'], model: '衣服奇怪，声音听不懂，唱得很慢 / 比不上手机里的音乐和游戏' }
          ] },
        { instr: '根据②，填写下面的表格。', instrEn: 'Using paragraph 2, complete the table.',
          questions: [{ id: 't3u2t1q3', type: 'table', rows: [
            { label: '3. 作者为什么去了', accept: ['买好了票', '票'], model: '奶奶已经买好了票' },
            { label: '4. 剧院比作者想象的怎么样', accept: ['大'], model: '比想象的大' },
            { label: '5. 观众比作者想象的怎么样', accept: ['多'], model: '比想象的多' }
          ] }] },
        { instr: '根据②和③，从下面提供的词汇中选出合适的词填空。', instrEn: 'Using paragraphs 2–3, fill each numbered gap with a word from the box.',
          questions: [{ id: 't3u2t1gap', type: 'gap',
            bank: ['其中', '完全', '可是', '好像', '忍不住', '所以', '已经', '马上'],
            gaps: [{ n: 6, answer: '其中' }, { n: 7, answer: '完全' }, { n: 8, answer: '可是' }, { n: 9, answer: '好像' }, { n: 10, answer: '忍不住' }] }] },
        { instr: '根据④和⑤，选出最合适左边句子的结尾。', instrEn: 'Using paragraphs 4–5, choose the best ending for each sentence.',
          questions: [{ id: 't3u2t1match', type: 'match',
            options: { A: '就要练上千遍。', B: '是十几年的汗水。', C: '是她收到的最好的生日礼物。', D: '只用了十几分钟。', E: '是我们从来没有认真看过。' },
            items: [
              { n: 11, stem: '演员的一个翻身动作……', answer: 'A' },
              { n: 12, stem: '台上的十几分钟，背后……', answer: 'B' },
              { n: 13, stem: '有些东西不是不好看，只……', answer: 'E' }
            ] }] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the question.',
          questions: [{ id: 't3u2t1q14', type: 'short', q: '14. 奶奶为什么说这是最好的生日礼物？', accept: ['下个月', '别的戏'], model: '因为作者主动问下个月还有没有别的戏，说明她喜欢上了京剧。' }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['一会儿屏住呼吸，一会儿哈哈大笑', 'one moment holding our breath, the next roaring with laughter'], ['台上的十几分钟，背后是十几年的汗水', 'ten minutes on stage, ten years of sweat behind them'], ['不是不好看，只是我们从来没有认真看过', 'not that it is dull, just that we never really watched']] }
    },

    // ---------------------------------------------------------------- Text 2
    {
      id: 'text2', kind: 'text', level: 'SL',
      label: '课文二', labelEn: 'Text 2',
      title: '用手"说话"的人',
      textType: '采访 Interview',
      meta: [['栏目', '青年说'], ['采访对象', '手语视频博主 孟小溪']],
      paragraphs: [
        '记者：小溪，你在网上教手语的短视频有二十多万人关注。你是怎么开始的？\n小溪：我的父母都是聋人，所以我先学会的是手语，后来才学会说话。小时候，我常常陪他们去医院、去银行，给他们当翻译。我发现，很多地方没有人懂手语，他们办一件很简单的事都特别难。',
        '记者：所以你想让更多人学手语？\n小溪：对。大学的时候，我开始拍一些很短的视频，每个视频只教一句日常用语，比如"你好""谢谢""需要帮忙吗"。没想到，看的人越来越多，有护士、有警察，还有很多中学生。',
        '记者：学手语难吗？\n小溪：入门不难，但要学好也不容易。手语不只是手的动作，表情也很重要。同一个手势，配上不同的表情，意思可能完全不一样。另外，不同地方的手语也有差别，就像方言一样。',
        '记者：有没有让你特别感动的事？\n小溪：有一次，一位外卖骑手给我留言说，他用视频里学的手语，跟一位聋人顾客说了"慢慢来，不着急"。那位顾客高兴得给他竖了大拇指。我觉得，这就是交流的意义：不是你说了什么，而是对方感受到了被理解。',
        '记者：你接下来有什么计划？\n小溪：我想跟学校合作，开设免费的手语兴趣课。我希望有一天，聋人走进任何一家商店，都能找到一个看得懂他们的人。'
      ],
      words: [
        ['手语', 'shǒuyǔ', 'sign language'], ['关注', 'guānzhù', 'to follow (online); attention'], ['聋人', 'lóngrén', 'deaf person'],
        ['翻译', 'fānyì', 'interpreter; to translate'], ['日常用语', 'rìcháng yòngyǔ', 'everyday phrases'], ['护士', 'hùshi', 'nurse'],
        ['警察', 'jǐngchá', 'police officer'], ['入门', 'rùmén', 'to get started, beginner level'], ['表情', 'biǎoqíng', 'facial expression'],
        ['手势', 'shǒushì', 'gesture, hand sign'], ['差别', 'chābié', 'difference'], ['方言', 'fāngyán', 'dialect'],
        ['留言', 'liúyán', 'to leave a message'], ['竖大拇指', 'shù dàmǔzhǐ', 'to give a thumbs-up'], ['意义', 'yìyì', 'meaning, significance'],
        ['开设', 'kāishè', 'to set up (a course)']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't3u2t2q1', type: 'short', q: '1. 小溪为什么先学会了手语？', accept: ['聋人', '父母'], model: '因为她的父母都是聋人。' },
            { id: 't3u2t2q2', type: 'short', q: '2. 小时候，小溪常常为父母做什么？', accept: ['翻译'], model: '陪他们去医院、银行，给他们当翻译。' },
            { id: 't3u2t2q3', type: 'short', q: '3. 小溪的每个视频教什么？', accept: ['一句', '日常用语'], model: '只教一句日常用语。' },
            { id: 't3u2t2q4', type: 'short', q: '4. 哪些人看她的视频？写出两种。', parts: [
              { label: '(i)', accept: ['护士', '警察', '中学生'], model: '护士' },
              { label: '(ii)', accept: ['护士', '警察', '中学生'], model: '警察 / 中学生' }
            ] }
          ] },
        { instr: '根据③，回答下面的问题。', instrEn: 'Using paragraph 3, answer the questions.',
          questions: [
            { id: 't3u2t2q5', type: 'short', q: '5. 为什么说手语不只是手的动作？', accept: ['表情'], model: '因为表情也很重要，同一个手势配上不同的表情，意思可能不一样。' },
            { id: 't3u2t2q6', type: 'short', q: '6. 文中哪个词指"一个地方的人说的话，跟别的地方不一样"？', accept: ['方言'], model: '方言' }
          ] },
        { instr: '根据④和⑤，填写下面的表格。', instrEn: 'Using paragraphs 4–5, complete the table.',
          questions: [{ id: 't3u2t2q7', type: 'table', rows: [
            { label: '7. 外卖骑手用手语说了什么', accept: ['慢慢来', '不着急'], model: '"慢慢来，不着急"' },
            { label: '8. 小溪认为交流的意义', accept: ['被理解'], model: '对方感受到了被理解' },
            { label: '9. 小溪接下来的计划', accept: ['学校', '免费', '兴趣课'], model: '跟学校合作，开设免费的手语兴趣课' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['入门不难，但要学好也不容易', 'easy to start, hard to master'], ['不是你说了什么，而是对方感受到了被理解', 'not what you say, but whether the other person feels understood'], ['一个看得懂他们的人', 'someone who can understand them']] }
    },

    // ---------------------------------------------------------------- Text 3
    {
      id: 'text3', kind: 'text', level: 'SL',
      label: '课文三', labelEn: 'Text 3',
      title: '请留下这面墙',
      textType: '信 Letter',
      meta: [['收信人', '区政府城市建设办公室'], ['写信人', '光明中学美术社 全体社员'], ['日期', '11月20日']],
      paragraphs: [
        '尊敬的城市建设办公室领导：您好！我们是光明中学美术社的学生。听说河边那面旧墙下个月要被粉刷成白色，我们写这封信，是希望您能重新考虑这个决定。',
        '两年前，那面墙又脏又破，上面贴满了小广告。后来，我们美术社得到社区的同意，跟附近的居民一起，用了三个周末把它画成了一幅长三十米的壁画。画上有老街的茶馆、河里的小船，还有居民们自己的笑脸。',
        '这面墙改变了这条街。以前，晚上很少有人愿意从这里走；现在，常常有人在墙前散步、拍照，小朋友会指着画找自己的爷爷奶奶。附近的小店老板说，来店里的客人也多了。',
        '我们理解，有些居民觉得壁画的颜色太鲜艳，有些地方已经掉色了。我们愿意利用寒假，免费修补掉色的地方，也愿意听取居民的意见，把颜色改得柔和一点儿。',
        '艺术不一定要放在美术馆里。一面墙，也可以讲一条街的故事。恳请您给我们一个机会，我们也欢迎您来墙前走一走。\n此致\n敬礼！\n光明中学美术社 全体社员'
      ],
      words: [
        ['粉刷', 'fěnshuā', 'to whitewash, to paint over'], ['考虑', 'kǎolǜ', 'to consider'], ['决定', 'juédìng', 'decision'],
        ['小广告', 'xiǎo guǎnggào', 'flyers, illegal ads'], ['同意', 'tóngyì', 'permission; to agree'], ['居民', 'jūmín', 'resident'],
        ['壁画', 'bìhuà', 'mural'], ['茶馆', 'cháguǎn', 'teahouse'], ['愿意', 'yuànyì', 'to be willing'],
        ['鲜艳', 'xiānyàn', 'bright, vivid'], ['掉色', 'diàoshǎi', 'to fade'], ['利用', 'lìyòng', 'to make use of'],
        ['修补', 'xiūbǔ', 'to repair, to touch up'], ['听取', 'tīngqǔ', 'to listen to (opinions)'], ['柔和', 'róuhé', 'soft, gentle'],
        ['美术馆', 'měishùguǎn', 'art gallery'], ['恳请', 'kěnqǐng', 'to earnestly request']
      ],
      groups: [
        { instr: '根据①，填写下面的表格。', instrEn: 'Using paragraph 1 and the letter heading, complete the table.',
          questions: [{ id: 't3u2t3q1', type: 'table', rows: [
            { label: '1. 写信的人', accept: ['美术社'], model: '光明中学美术社的全体社员' },
            { label: '2. 那面墙下个月会怎么样', accept: ['粉刷', '白色'], model: '被粉刷成白色' },
            { label: '3. 写信的目的', accept: ['重新考虑'], model: '希望对方重新考虑这个决定' }
          ] }] },
        { instr: '根据②和③，回答下面的问题。', instrEn: 'Using paragraphs 2–3, answer the questions.',
          questions: [
            { id: 't3u2t3q4', type: 'short', q: '4. 两年前，那面墙是什么样子？', accept: ['脏', '破', '小广告'], model: '又脏又破，贴满了小广告。' },
            { id: 't3u2t3q5', type: 'short', q: '5. 壁画上画了什么？写出两样。', parts: [
              { label: '(i)', accept: ['茶馆', '小船', '笑脸'], model: '老街的茶馆' },
              { label: '(ii)', accept: ['茶馆', '小船', '笑脸'], model: '河里的小船 / 居民的笑脸' }
            ] },
            { id: 't3u2t3q6', type: 'short', q: '6. 壁画给这条街带来了哪些变化？写出一点。', accept: ['散步', '拍照', '客人', '找'], model: '常常有人在墙前散步、拍照 / 小店的客人多了' }
          ] },
        { instr: '根据④和⑤，回答下面的问题。', instrEn: 'Using paragraphs 4–5, answer the questions.',
          questions: [
            { id: 't3u2t3q7', type: 'short', q: '7. 有些居民对壁画有什么意见？写出一点。', accept: ['鲜艳', '掉色'], model: '颜色太鲜艳 / 有些地方已经掉色了' },
            { id: 't3u2t3q8', type: 'short', q: '8. 美术社愿意做什么？写出一点。', accept: ['修补', '柔和', '听取'], model: '寒假免费修补掉色的地方 / 把颜色改得柔和一点儿' },
            { id: 't3u2t3q9', type: 'short', q: '9. 文中哪个词的意思是"很诚恳地请求"？', accept: ['恳请'], model: '恳请' }
          ] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['希望您能重新考虑这个决定', 'we hope you will reconsider this decision'], ['艺术不一定要放在美术馆里', 'art does not have to hang in a gallery'], ['一面墙，也可以讲一条街的故事', 'a wall can tell the story of a street']] }
    },

    // ---------------------------------------------------------------- HL Text
    {
      id: 'texthl', kind: 'text', level: 'HL',
      label: '高级课文', labelEn: 'HL Text',
      title: '屏幕里的"完美"',
      textType: '专栏 Column',
      meta: [['作者', '方静']],
      paragraphs: [
        '十五岁的表妹给我看她手机里的自拍，每一张都皮肤光滑、眼睛很大、下巴很尖。我说："这不太像你。"她理所当然地回答："大家都开美颜啊，不开才奇怪。"',
        '美颜软件只是一个缩影。打开电视和网络，我们看到的女主角几乎都又白又瘦，男主角几乎都高大、有钱、从不流泪；广告里的妈妈永远在厨房里微笑，爸爸永远在开会。这些形象重复得多了，就悄悄变成了"应该是什么样"的标准。',
        '问题在于，标准一旦形成，偏离它的人就会感到压力。一项针对青少年的调查发现，经常浏览经过修饰的照片的人，对自己外表的不满明显更多。有人因此节食，有人不敢在没有滤镜的情况下出镜。男孩子也不例外：如果"真正的男人"不能哭，那么一个难过的男孩该怎么办？',
        '当然，媒体并不是造成刻板印象的唯一原因，观众也有选择。近几年，有越来越多的作品开始呈现不一样的人：身材普通的女主角、做全职爸爸的男人、坐着轮椅追梦的年轻人。这些作品受到欢迎，说明观众其实早就厌倦了千篇一律的"完美"。',
        '媒体就像一面镜子，但它照出的从来不是全部的世界，而是有人选择让我们看到的那一部分。作为观众，我们能做的，是在看的时候多问一句：这是真的吗？为什么总是这样？',
        '我没有劝表妹删掉美颜软件，只是陪她拍了一张不加任何滤镜的合照。照片里，她笑得眼睛眯成了一条线。她看了很久，说："其实这样也挺好看的。"'
      ],
      words: [
        ['自拍', 'zìpāi', 'selfie'], ['光滑', 'guānghuá', 'smooth'], ['理所当然', 'lǐ suǒ dāng rán', 'as a matter of course'],
        ['美颜', 'měiyán', 'beauty filter'], ['缩影', 'suōyǐng', 'epitome, miniature'], ['形象', 'xíngxiàng', 'image, portrayal'],
        ['标准', 'biāozhǔn', 'standard'], ['偏离', 'piānlí', 'to deviate from'], ['浏览', 'liúlǎn', 'to browse'],
        ['修饰', 'xiūshì', 'to retouch, to embellish'], ['节食', 'jiéshí', 'to diet'], ['滤镜', 'lǜjìng', 'filter'],
        ['刻板印象', 'kèbǎn yìnxiàng', 'stereotype'], ['呈现', 'chéngxiàn', 'to present, to show'], ['轮椅', 'lúnyǐ', 'wheelchair'],
        ['厌倦', 'yànjuàn', 'to be tired of'], ['千篇一律', 'qiān piān yí lǜ', 'all the same, monotonous']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't3u2thq1', type: 'short', q: '1. 表妹的自拍有什么特点？写出一点。', accept: ['光滑', '眼睛很大', '下巴很尖'], model: '皮肤光滑 / 眼睛很大 / 下巴很尖' },
            { id: 't3u2thq2', type: 'short', q: '2. 表妹为什么开美颜？', accept: ['大家都开'], model: '因为大家都开，不开才奇怪。' },
            { id: 't3u2thq3', type: 'short', q: '3. 电视和网络里的男主角常常是什么样？写出一点。', accept: ['高大', '有钱', '不流泪'], model: '高大、有钱、从不流泪' },
            { id: 't3u2thq4', type: 'short', q: '4. 这些形象重复得多了，会变成什么？', accept: ['标准'], model: '变成"应该是什么样"的标准。' }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 't3u2thq5', type: 'short', q: '5. 调查发现，经常浏览修饰过的照片的人怎么样？', accept: ['不满'], model: '对自己外表的不满明显更多。' },
            { id: 't3u2thq6', type: 'short', q: '6. 文中哪个成语的意思是"都一样，没有变化"？', accept: ['千篇一律'], model: '千篇一律' },
            { id: 't3u2thq7', type: 'short', q: '7. 近几年的作品开始呈现哪些不一样的人？写出两种。', parts: [
              { label: '(i)', accept: ['身材普通', '全职爸爸', '轮椅'], model: '身材普通的女主角' },
              { label: '(ii)', accept: ['身材普通', '全职爸爸', '轮椅'], model: '做全职爸爸的男人 / 坐轮椅追梦的年轻人' }
            ] }
          ] },
        { instr: '根据⑤和⑥，回答下面的问题。', instrEn: 'Using paragraphs 5–6, answer the questions.',
          questions: [
            { id: 't3u2thq8', type: 'short', q: '8. 作者认为媒体照出的是什么？', accept: ['选择', '一部分'], model: '不是全部的世界，而是有人选择让我们看到的那一部分。' },
            { id: 't3u2thq9', type: 'short', q: '9. 作者为表妹做了什么？', accept: ['合照', '不加', '滤镜'], model: '陪她拍了一张不加任何滤镜的合照。' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify with words from the text. Both parts are needed to score.',
          questions: [{ id: 't3u2thtf', type: 'tf', items: [
            { n: 10, stem: '作者认为只有女孩子会受到媒体形象的影响。', answer: false, accept: ['男孩子也不例外'], model: '男孩子也不例外。' },
            { n: 11, stem: '作者认为媒体是造成刻板印象的唯一原因。', answer: false, accept: ['并不是', '唯一原因'], model: '媒体并不是造成刻板印象的唯一原因。' },
            { n: 12, stem: '作者劝表妹删掉了美颜软件。', answer: false, accept: ['没有劝'], model: '我没有劝表妹删掉美颜软件。' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['标准一旦形成，偏离它的人就会感到压力', 'once a standard forms, anyone who strays from it feels the pressure'], ['早就厌倦了千篇一律的"完美"', 'long tired of the same old "perfection"'], ['笑得眼睛眯成了一条线', 'smiling so hard her eyes became narrow slits']] }
    },

    // ---------------------------------------------------------------- Listening SL
    {
      id: 'listen-sl', kind: 'listening', level: 'SL',
      label: '听力', labelEn: 'Listening (SL)',
      title: '火车站里的钢琴',
      textType: '电台节目 Radio programme',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.2 }, '王站长': { pitch: 0.85 }, '乘客': { pitch: 1.3 } },
      script: [
        ['主持人', '各位听众，晚上好！上个月，我们市火车站的候车大厅里放了一架钢琴，任何人都可以免费弹。今天我们请来了火车站的王站长。王站长，为什么想到放一架钢琴？'],
        ['王站长', '车站里人很多，很多人等车的时候都很着急，也很无聊。我们想，如果有音乐，气氛会轻松一点儿。这架钢琴是一位退休的音乐老师捐的。'],
        ['主持人', '大家弹得多吗？'],
        ['王站长', '非常多！从早上七点到晚上十点，几乎没有停过。有小学生弹儿歌，有大学生弹流行歌，还有一位七十多岁的爷爷，每个星期都来弹他年轻时候的老歌。'],
        ['主持人', '有没有遇到什么问题？'],
        ['王站长', '一开始有人一弹就是一个小时，别人等不到。后来我们规定，每个人最多弹十五分钟。晚上十点以后，钢琴会锁起来，不影响休息的乘客。'],
        ['主持人', '我们也采访了一位乘客。'],
        ['乘客', '我的火车晚点了两个小时，本来心情特别差。后来听到有人在弹一首我很喜欢的电影音乐，好多人围过去一起唱，我也跟着唱了。那一刻，我觉得大家虽然不认识，却好像是朋友。'],
        ['主持人', '谢谢王站长，也谢谢这位乘客的分享！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't3u2lsq1', type: 'short', q: '1. 钢琴放在火车站的什么地方？', accept: ['候车大厅'], model: '候车大厅' },
            { id: 't3u2lsq2', type: 'short', q: '2. 为什么想到放一架钢琴？', accept: ['着急', '无聊', '气氛', '轻松'], model: '等车的人着急、无聊，有音乐气氛会轻松一点儿。' },
            { id: 't3u2lsq3', type: 'short', q: '3. 钢琴是谁捐的？', accept: ['音乐老师'], model: '一位退休的音乐老师。' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't3u2lsq4', type: 'table', rows: [
            { label: '4. 钢琴每天开放的时间', accept: ['七点', '十点'], model: '早上七点到晚上十点' },
            { label: '5. 每个人最多可以弹多久', accept: ['十五分钟', '15分钟'], model: '十五分钟' },
            { label: '6. 七十多岁的爷爷弹什么', accept: ['老歌'], model: '他年轻时候的老歌' }
          ] }] },
        { instr: '根据听力片段的内容，选出最合适左边句子的结尾。', instrEn: 'Choose the best ending for each sentence.',
          questions: [{ id: 't3u2lsmatch', type: 'match',
            options: { A: '钢琴会锁起来。', B: '火车晚点了两个小时。', C: '大家好像是朋友。', D: '要先买票才能弹。', E: '只有音乐老师可以弹。' },
            items: [
              { n: 7, stem: '晚上十点以后，……', answer: 'A' },
              { n: 8, stem: '那位乘客心情不好，因为……', answer: 'B' },
              { n: 9, stem: '一起唱歌的时候，那位乘客觉得……', answer: 'C' }
            ] }] }
      ]
    },

    // ---------------------------------------------------------------- Listening HL
    {
      id: 'listen-hl', kind: 'listening', level: 'HL',
      label: '听力', labelEn: 'Listening (HL)',
      title: '十五秒的世界',
      textType: '播客 Podcast',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.0 }, '小鹿': { pitch: 1.3 }, '孙老师': { pitch: 0.85 } },
      script: [
        ['主持人', '欢迎收听《表达课》。短视频已经成了很多年轻人每天最主要的娱乐。今天我们请来了拍短视频的高中生小鹿，还有研究传媒的孙老师。小鹿，你为什么喜欢拍短视频？'],
        ['小鹿', '因为门槛低，一部手机就够了。我以前很害羞，在班上不敢发言。开始拍视频以后，我学会了怎样在很短的时间里把一件事讲清楚，现在上台演讲都不怎么紧张了。'],
        ['孙老师', '这是短视频很好的一面：它让普通人也有了表达的机会。以前，只有电视台和报社才能决定大家看到什么；现在，一个乡村老师、一个修车师傅，都可能被成千上万的人看到。'],
        ['主持人', '那您担心什么呢？'],
        ['孙老师', '我担心的是注意力。短视频平台会根据你的喜好不停地推荐，一刷就是一两个小时。有研究认为，长期这样看，人会越来越难静下心来读一本书、看一部完整的电影。另外，为了吸引眼球，有些视频故意夸张，甚至编造内容。'],
        ['小鹿', '这个我同意。我自己也有过刷到半夜的时候。现在我给自己定了规矩：每天只刷半个小时，而且每个星期至少读完一本书。'],
        ['孙老师', '很好的办法。还有，看到让你特别生气或者特别激动的视频，先别急着转发，想一想它从哪里来。'],
        ['主持人', '最后，用一句话总结一下你们对短视频的看法吧。'],
        ['小鹿', '它是一个舞台，不是一个笼子。'],
        ['孙老师', '工具没有好坏，关键是我们用它来表达，还是被它牵着走。'],
        ['主持人', '谢谢两位！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't3u2lhq1', type: 'short', q: '1. 小鹿为什么喜欢拍短视频？', accept: ['门槛低', '手机'], model: '因为门槛低，一部手机就够了。' },
            { id: 't3u2lhq2', type: 'short', q: '2. 拍视频以后，小鹿有什么变化？', accept: ['讲清楚', '不怎么紧张', '演讲'], model: '学会了在很短的时间里把事情讲清楚，上台演讲不怎么紧张了。' },
            { id: 't3u2lhq3', type: 'short', q: '3. 孙老师认为短视频好的一面是什么？', accept: ['普通人', '表达的机会'], model: '让普通人也有了表达的机会。' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't3u2lhq4', type: 'table', rows: [
            { label: '4. 孙老师最担心的问题', accept: ['注意力'], model: '注意力' },
            { label: '5. 为了吸引眼球，有些视频怎么做', accept: ['夸张', '编造'], model: '故意夸张，甚至编造内容' },
            { label: '6. 小鹿给自己定的一条规矩', accept: ['半个小时', '一本书'], model: '每天只刷半个小时 / 每个星期至少读完一本书' }
          ] }] },
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 't3u2lhq7', type: 'short', q: '7. 看到让人特别激动的视频，孙老师建议怎么做？', accept: ['转发', '从哪里来'], model: '先别急着转发，想一想它从哪里来。' },
            { id: 't3u2lhq8', type: 'short', q: '8. 以前，谁决定大家看到什么？', accept: ['电视台', '报社'], model: '电视台和报社。' },
            { id: 't3u2lhq9', type: 'short', q: '9. 小鹿怎样总结她对短视频的看法？', accept: ['舞台', '笼子'], model: '它是一个舞台，不是一个笼子。' }
          ] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading SL
    {
      id: 'read-sl', kind: 'exam', level: 'SL',
      label: '阅读', labelEn: 'Reading (SL)',
      title: '山里孩子拍电影',
      textType: '新闻报道 News report',
      lines: [
        '在一个只有两百多户人家的小山村，十二个小学生用一部旧手机拍',
        '出了一部二十分钟的电影《放羊的路》，最近在县里的文化节上放',
        '映，获得了观众的热烈掌声。',
        '这个项目是由一位来村里支教的年轻老师发起的。他发现，孩子们',
        '很少有机会看电影，更不知道电影是怎么拍出来的。于是，他每个',
        '星期五下午给他们上一节"电影课"，从写故事、画分镜开始教起。',
        '电影讲的是一个小女孩每天放学后帮爷爷放羊的故事。剧本是孩子',
        '们一起写的，演员是他们自己，道具也是从家里拿来的。拍摄用了',
        '整整一个暑假，最难的是天气：一下雨，山路就变得很滑，只能停拍。',
        '扮演小女孩的林小花说，她以前很害羞，现在敢在大家面前说话了。',
        '"我想让城里的人看看我们这里的山，还有我爷爷。"老师说，他会',
        '把这部电影上传到网上，下学期还打算教孩子们剪辑。'
      ],
      groups: [
        { instr: '根据第1–3行，回答下面的问题。', instrEn: 'Using lines 1–3, answer the questions.',
          questions: [
            { id: 't3u2rsq1', type: 'short', q: '1. 孩子们用什么拍电影？', accept: ['旧手机', '手机'], model: '一部旧手机' },
            { id: 't3u2rsq2', type: 'short', q: '2. 这部电影有多长？', accept: ['二十分钟', '20分钟'], model: '二十分钟' },
            { id: 't3u2rsq3', type: 'short', q: '3. 电影在哪里放映？', accept: ['文化节'], model: '县里的文化节上' }
          ] },
        { instr: '根据第4–9行，回答下面的问题。', instrEn: 'Using lines 4–9, answer the questions.',
          questions: [
            { id: 't3u2rsq4', type: 'table', rows: [
              { label: '4. 谁发起了这个项目', accept: ['支教', '老师'], model: '一位来村里支教的年轻老师' },
              { label: '5. "电影课"在什么时候上', accept: ['星期五下午'], model: '每个星期五下午' }
            ] },
            { id: 't3u2rsq6', type: 'short', q: '6. 拍摄时最大的困难是什么？', accept: ['天气', '下雨', '滑'], model: '天气：一下雨山路很滑，只能停拍。' }
          ] },
        { instr: '根据第7–12行，判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'Lines 7–12: true or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't3u2rstf', type: 'tf', items: [
            { n: 7, stem: '电影的剧本是老师一个人写的。', answer: false, accept: ['孩子们一起写的'], model: '剧本是孩子们一起写的。' },
            { n: 8, stem: '拍电影用的道具是从家里拿来的。', answer: true, accept: ['家里拿来'], model: '道具也是从家里拿来的。' },
            { n: 9, stem: '林小花以前很敢在大家面前说话。', answer: false, accept: ['害羞'], model: '她以前很害羞。' },
            { n: 10, stem: '老师下学期打算教孩子们剪辑。', answer: true, accept: ['剪辑'], model: '下学期还打算教孩子们剪辑。' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading HL
    {
      id: 'read-hl', kind: 'exam', level: 'HL',
      label: '阅读', labelEn: 'Reading (HL)',
      title: '艺术一定要"有用"吗？',
      textType: '专栏 Column',
      lines: [
        '每到学校安排课程的时候，美术和音乐总是最先被"让位"的科目。',
        '理由听上去很充分：考试不考，将来找工作也用不上。在很多人眼',
        '里，艺术是一种可有可无的奢侈品，有时间、有钱的时候才去碰一碰。',
        '可是，"有用"的标准是谁定的？一首歌不能帮你解出一道数学题，',
        '却可能在你最低落的时候陪你走过一个晚上；一幅画不能直接带来',
        '收入，却可能让你第一次注意到窗外的光线有多美。艺术的价值，',
        '往往不在于它能"换"来什么，而在于它让我们成为什么样的人。',
        '也有人从另一个角度为艺术辩护：学习艺术可以培养观察力、想象',
        '力和耐心，这些能力在科学研究和工作中同样重要。不少科学家都',
        '有艺术方面的爱好，有的甚至说，灵感来自于一次听音乐会的经历。',
        '然而，如果我们只是为了这些"附带的好处"才学艺术，似乎又落入',
        '了另一种功利的思维。一个孩子画画，不需要先证明画画能让他数',
        '学更好；一个老人学唱歌，也不需要有任何"成果"。',
        '也许，我们需要的是换一个问题：与其问艺术有什么用，不如问，',
        '一个没有艺术的生活，会少了什么？'
      ],
      groups: [
        { instr: '根据第1–3行，回答下面的问题。', instrEn: 'Using lines 1–3, answer the questions.',
          questions: [
            { id: 't3u2rhq1', type: 'short', q: '1. 学校安排课程时，哪些科目最先被"让位"？', accept: ['美术', '音乐'], model: '美术和音乐' },
            { id: 't3u2rhq2', type: 'short', q: '2. 人们认为这些科目可以"让位"的理由是什么？写出一点。', accept: ['不考', '用不上'], model: '考试不考 / 将来找工作也用不上' },
            { id: 't3u2rhq3', type: 'short', q: '3. 文中哪个词语的意思是"有没有都可以，不重要"？', accept: ['可有可无'], model: '可有可无' }
          ] },
        { instr: '根据第4–10行，回答下面的问题。', instrEn: 'Using lines 4–10, answer the questions.',
          questions: [
            { id: 't3u2rhq4', type: 'short', q: '4. 作者认为艺术的价值在于什么？', accept: ['成为什么样的人'], model: '在于它让我们成为什么样的人。' },
            { id: 't3u2rhq5', type: 'short', q: '5. 学习艺术可以培养哪些能力？写出两种。', parts: [
              { label: '(i)', accept: ['观察', '想象', '耐心'], model: '观察力' },
              { label: '(ii)', accept: ['观察', '想象', '耐心'], model: '想象力 / 耐心' }
            ] }
          ] },
        { instr: '根据第11–15行，回答下面的问题。', instrEn: 'Using lines 11–15, answer the questions.',
          questions: [
            { id: 't3u2rhq6', type: 'short', q: '6. 作者认为，只为了"附带的好处"学艺术有什么问题？', accept: ['功利'], model: '又落入了另一种功利的思维。' },
            { id: 't3u2rhq7', type: 'short', q: '7. 作者建议我们换一个什么问题？', accept: ['少了什么'], model: '一个没有艺术的生活，会少了什么？' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't3u2rhtf', type: 'tf', items: [
            { n: 8, stem: '作者认为一首歌能帮人解数学题。', answer: false, accept: ['不能帮你解'], model: '一首歌不能帮你解出一道数学题。' },
            { n: 9, stem: '有的科学家说灵感来自听音乐会的经历。', answer: true, accept: ['音乐会'], model: '有的甚至说，灵感来自于一次听音乐会的经历。' },
            { n: 10, stem: '作者认为老人学唱歌一定要有成果。', answer: false, accept: ['不需要有任何'], model: '一个老人学唱歌，也不需要有任何"成果"。' }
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
          { id: 't3u2-w-sl-1', text: '你第一次看了一场传统表演（例如京剧、相声、舞龙）。请从下面的文本类型中选择一个，记录这次经历和你的感受。', types: ['日记', '博客', '邮件'] },
          { id: 't3u2-w-sl-2', text: '你们社区有一面空白的墙，你想把它变成一幅壁画。请从下面的文本类型中选择一个，说明你的想法。', types: ['信', '演讲', '帖子'] },
          { id: 't3u2-w-sl-3', text: '你认识一个用特别的方式帮助别人交流的人（例如手语老师、翻译）。请从下面的文本类型中选择一个，介绍他/她。', types: ['采访', '博客', '演讲'] }
        ]
      },
      hl: {
        range: [540, 720],
        instr: '从下面的题目中任选一题作答。字数为540–720之间。',
        prompts: [
          { id: 't3u2-w-hl-1', text: '有人认为，媒体中千篇一律的"完美"形象对青少年有害。请从下面的文本类型中选择一个，发表你的看法。', types: ['专栏', '演讲', '辩论'] },
          { id: 't3u2-w-hl-2', text: '你的学校打算减少美术和音乐课，增加考试科目的课时。请从下面的文本类型中选择一个，表达你的观点。', types: ['信', '演讲', '辩论'] },
          { id: 't3u2-w-hl-3', text: '短视频让年轻人更会表达，还是让人更难集中注意力？请从下面的文本类型中选择一个，讨论这个问题。', types: ['专栏', '博客', '辩论'] }
        ]
      }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
