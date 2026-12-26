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

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
