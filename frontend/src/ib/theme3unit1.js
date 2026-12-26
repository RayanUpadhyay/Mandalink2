// IB Chinese B — Theme 3 Human Ingenuity, Unit 1 技术和科技创新 Technology and Scientific Innovation.
// Same structure, section order, question formats and word counts as the earlier units (the iChinese
// coursebook formula). All passages, scripts and questions are original to Mandalink.
// Question types are documented at the top of unit1.js; TEXT_TYPES (the writing format guides) live there too.

export const T3UNIT1 = {
  id: 't3u1',
  themeNo: 3,
  themeZh: '人类发明创造',
  themeEn: 'Human Ingenuity',
  no: 1,
  zh: '技术和科技创新',
  en: 'Technology and Scientific Innovation',
  intro: '饭桌上的手机、能吃的吸管、走进教室的机器人……本单元探讨科技怎样改变我们的生活，也思考人和机器之间的界限在哪里。',
  sections: [
    // ---------------------------------------------------------------- Text 1
    {
      id: 'text1', kind: 'text', level: 'SL',
      label: '课文一', labelEn: 'Text 1',
      title: '我家的"无手机晚餐"',
      textType: '博客 Blog post',
      meta: [['博主', '陈思远'], ['发布日期', '10月15日']],
      paragraphs: [
        '上个月的一天晚上，妈妈做了一桌子菜，可是饭桌上没有一个人说话：爸爸在回工作邮件，我在看短视频，连七岁的弟弟都在玩平板电脑。妈妈放下筷子，叹了一口气说："我们好像四个住在同一个房子里的陌生人。"',
        '那天晚上，我们开了一次家庭会议，决定从第二天开始实行"无手机晚餐"：吃饭前，每个人把手机放进门口的一个篮子里，吃完饭再拿出来。谁先忍不住去拿手机，谁就洗一个星期的碗。',
        '第一个星期{{6}}不容易。爸爸常常说"我只看一眼，有急事"，{{7}}被我们"抓"了好几次，洗了整整一个星期的碗。我自己{{8}}也很不习惯，总觉得会错过什么重要的消息。',
        '{{9}}，事情慢慢有了变化。我们开始聊学校里发生的事，聊爸爸工作上遇到的问题，弟弟还给我们讲了一个他自己编的故事。我发现，我已经很久{{10}}这样好好地跟家人说话了。',
        '当然，我不是说手机不好。手机让我们查资料更方便，也让我们能跟远方的朋友联系。可是，科技应该让人和人更近，而不是更远。现在，我们家已经坚持了一个月，连爸爸都说，这是他一天中最放松的时候。'
      ],
      words: [
        ['短视频', 'duǎn shìpín', 'short videos'], ['平板电脑', 'píngbǎn diànnǎo', 'tablet'], ['叹气', 'tànqì', 'to sigh'],
        ['陌生人', 'mòshēngrén', 'stranger'], ['会议', 'huìyì', 'meeting'], ['实行', 'shíxíng', 'to put into practice'],
        ['篮子', 'lánzi', 'basket'], ['忍不住', 'rěnbuzhù', 'cannot help (doing)'], ['急事', 'jíshì', 'something urgent'],
        ['抓', 'zhuā', 'to catch'], ['错过', 'cuòguò', 'to miss'], ['消息', 'xiāoxi', 'news, message'],
        ['编', 'biān', 'to make up (a story)'], ['资料', 'zīliào', 'information, material'], ['联系', 'liánxì', 'to contact'],
        ['坚持', 'jiānchí', 'to keep at, to persist'], ['放松', 'fàngsōng', 'relaxed; to relax']
      ],
      groups: [
        { instr: '根据①，填写下面的表格。', instrEn: 'Using paragraph 1, complete the table.',
          questions: [{ id: 't3u1t1q1', type: 'table', rows: [
            { label: '1. 爸爸在饭桌上做什么', accept: ['邮件'], model: '回工作邮件' },
            { label: '2. 作者在饭桌上做什么', accept: ['短视频', '视频'], model: '看短视频' },
            { label: '3. 弟弟在饭桌上做什么', accept: ['平板'], model: '玩平板电脑' }
          ] }] },
        { instr: '根据②，回答下面的问题。', instrEn: 'Using paragraph 2, answer the questions.',
          questions: [
            { id: 't3u1t1q4', type: 'short', q: '4. 吃饭前，每个人要把手机放在哪里？', accept: ['篮子'], model: '门口的一个篮子里。' },
            { id: 't3u1t1q5', type: 'short', q: '5. 先去拿手机的人要做什么？', accept: ['洗', '碗'], model: '洗一个星期的碗。' }
          ] },
        { instr: '根据③和④，从下面提供的词汇中选出合适的词填空。', instrEn: 'Using paragraphs 3–4, fill each numbered gap with a word from the box.',
          questions: [{ id: 't3u1t1gap', type: 'gap',
            bank: ['真的', '结果', '一开始', '后来', '没有', '已经', '所以', '马上'],
            gaps: [{ n: 6, answer: '真的' }, { n: 7, answer: '结果' }, { n: 8, answer: '一开始' }, { n: 9, answer: '后来' }, { n: 10, answer: '没有' }] }] },
        { instr: '根据④和⑤，选出最合适左边句子的结尾。', instrEn: 'Using paragraphs 4–5, choose the best ending for each sentence.',
          questions: [{ id: 't3u1t1match', type: 'match',
            options: { A: '讲了一个他自己编的故事。', B: '让人和人更近，而不是更远。', C: '是他一天中最放松的时候。', D: '每天都要看很多邮件。', E: '让我们查资料更方便。' },
            items: [
              { n: 11, stem: '弟弟在晚饭的时候……', answer: 'A' },
              { n: 12, stem: '作者认为，科技应该……', answer: 'B' },
              { n: 13, stem: '爸爸说，无手机晚餐……', answer: 'C' }
            ] }] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the question.',
          questions: [{ id: 't3u1t1q14', type: 'short', q: '14. 作者认为手机有什么好处？写出一点。', accept: ['查资料', '联系', '方便'], model: '查资料更方便 / 能跟远方的朋友联系' }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['四个住在同一个房子里的陌生人', 'four strangers living under one roof'], ['谁先忍不住……，谁就……', 'whoever gives in first has to…'], ['让人和人更近，而不是更远', 'bring people closer, not push them apart']] }
    },

    // ---------------------------------------------------------------- Text 2
    {
      id: 'text2', kind: 'text', level: 'SL',
      label: '课文二', labelEn: 'Text 2',
      title: '一根能吃的吸管',
      textType: '新闻报道 News report',
      meta: [['栏目', '校园科技'], ['记者', '黄晓峰']],
      paragraphs: [
        '在今年的全市青少年科技创新大赛上，三名高二学生发明的"大米吸管"获得了一等奖。这种吸管用大米和木薯粉做成，用完以后可以直接吃掉，就算扔掉，几个月内也会在土里自然分解。',
        '小组的组长苏雨晴说，这个想法来自一次海边的志愿者活动。"那天我们在沙滩上捡了两个小时的垃圾，捡到最多的就是塑料吸管。一根吸管只用几分钟，却要几百年才能分解。"',
        '为了做出一根不容易变软的吸管，他们试了二十多种配方。一开始，吸管放进冷饮里不到十分钟就软了；后来，他们调整了米粉和水的比例，又改进了烘干的温度，终于让吸管在饮料里保持一个小时以上不变形。',
        '指导老师说，这个项目最可贵的地方，不是最后的结果，而是学生们面对失败的态度。"他们失败了二十多次，每一次都认真记录原因，从来没有想过放弃。"',
        '目前，学校附近的两家奶茶店已经开始试用大米吸管。不过，小组成员也承认，这种吸管的成本比塑料吸管高三倍左右，而且在热饮里还不能用太久。他们下一步的目标，是让吸管更便宜，也更耐热。'
      ],
      words: [
        ['发明', 'fāmíng', 'to invent'], ['吸管', 'xīguǎn', 'drinking straw'], ['木薯粉', 'mùshǔfěn', 'tapioca flour'],
        ['分解', 'fēnjiě', 'to break down, to decompose'], ['组长', 'zǔzhǎng', 'team leader'], ['志愿者', 'zhìyuànzhě', 'volunteer'],
        ['塑料', 'sùliào', 'plastic'], ['配方', 'pèifāng', 'recipe, formula'], ['调整', 'tiáozhěng', 'to adjust'],
        ['比例', 'bǐlì', 'proportion, ratio'], ['烘干', 'hōnggān', 'to dry by heating'], ['变形', 'biànxíng', 'to lose shape'],
        ['可贵', 'kěguì', 'valuable, admirable'], ['态度', 'tàidu', 'attitude'], ['承认', 'chéngrèn', 'to admit'],
        ['成本', 'chéngběn', 'cost (of making)'], ['耐热', 'nàirè', 'heat-resistant']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't3u1t2q1', type: 'short', q: '1. "大米吸管"是用什么做的？', accept: ['大米', '木薯'], model: '大米和木薯粉。' },
            { id: 't3u1t2q2', type: 'short', q: '2. 用完的大米吸管可以怎么处理？写出两种。', parts: [
              { label: '(i)', accept: ['吃', '分解', '扔'], model: '直接吃掉' },
              { label: '(ii)', accept: ['吃', '分解', '扔'], model: '扔掉以后几个月内在土里自然分解' }
            ] },
            { id: 't3u1t2q3', type: 'short', q: '3. 发明吸管的想法是从哪里来的？', accept: ['志愿者', '海边', '沙滩'], model: '一次海边的志愿者活动（在沙滩上捡垃圾）。' }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 't3u1t2q4', type: 'short', q: '4. 他们一共试了多少种配方？', accept: ['二十多', '20多'], model: '二十多种' },
            { id: 't3u1t2q5', type: 'short', q: '5. 为了让吸管不容易变软，他们做了哪些改变？写出一点。', accept: ['比例', '温度', '烘干'], model: '调整了米粉和水的比例 / 改进了烘干的温度' },
            { id: 't3u1t2q6', type: 'short', q: '6. 文中哪个词的意思是"做东西需要花的钱"？', accept: ['成本'], model: '成本' },
            { id: 't3u1t2q7', type: 'short', q: '7. 老师认为这个项目最可贵的地方是什么？', accept: ['失败', '态度'], model: '学生们面对失败的态度。' }
          ] },
        { instr: '根据⑤，填写下面的表格。', instrEn: 'Using paragraph 5, complete the table.',
          questions: [{ id: 't3u1t2q8', type: 'table', rows: [
            { label: '8. 现在谁在试用这种吸管', accept: ['奶茶店'], model: '学校附近的两家奶茶店' },
            { label: '9. 大米吸管的一个问题', accept: ['成本', '高', '热饮'], model: '成本比塑料吸管高三倍左右 / 在热饮里不能用太久' },
            { label: '10. 小组下一步的目标', accept: ['便宜', '耐热'], model: '让吸管更便宜，也更耐热' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['只用几分钟，却要几百年才能分解', 'used for minutes, yet it takes centuries to break down'], ['不是最后的结果，而是……', 'not the end result, but…'], ['从来没有想过放弃', 'never once thought of giving up']] }
    },

    // ---------------------------------------------------------------- Text 3
    {
      id: 'text3', kind: 'text', level: 'SL',
      label: '课文三', labelEn: 'Text 3',
      title: '机器人能代替老师吗？',
      textType: '演讲 Speech',
      meta: [['场合', '学校辩论周开幕'], ['演讲人', '高一学生 何嘉明']],
      paragraphs: [
        '尊敬的老师们、亲爱的同学们：大家好！今天我想跟大家讨论一个问题：机器人能代替老师吗？',
        '先说说机器人的长处。机器人老师不会累，也不会发脾气，同一个问题，你问它一百遍，它也会耐心地回答一百遍。它还能记住每个学生做错的题，为每个人安排不同的练习。对于学得快或者学得慢的同学来说，这样的帮助是很有用的。',
        '但是，教育不只是传授知识。我还记得初二那年，我因为父母离婚，成绩一落千丈。是班主任每天放学后留下来陪我聊天，让我慢慢重新找回了自信。这样的关心和理解，机器人能给吗？',
        '另外，老师教给我们的，还有怎样跟别人合作、怎样面对失败、怎样做一个善良的人。这些东西，很难写成程序，只能在人与人的交流中慢慢学会。',
        '所以，我的看法是：机器人可以成为老师的好帮手，替老师批改作业、回答简单的问题，让老师有更多时间关心每一个学生；但它代替不了老师。谢谢大家！'
      ],
      words: [
        ['代替', 'dàitì', 'to replace'], ['讨论', 'tǎolùn', 'to discuss'], ['长处', 'chángchu', 'strength, good point'],
        ['发脾气', 'fā píqi', 'to lose one\'s temper'], ['耐心', 'nàixīn', 'patient'], ['安排', 'ānpái', 'to arrange'],
        ['传授', 'chuánshòu', 'to pass on (knowledge)'], ['离婚', 'líhūn', 'to divorce'], ['一落千丈', 'yí luò qiān zhàng', 'to drop sharply'],
        ['班主任', 'bānzhǔrèn', 'form teacher'], ['自信', 'zìxìn', 'self-confidence'], ['合作', 'hézuò', 'to cooperate'],
        ['善良', 'shànliáng', 'kind-hearted'], ['程序', 'chéngxù', 'program'], ['帮手', 'bāngshou', 'helper'],
        ['批改', 'pīgǎi', 'to mark (homework)']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't3u1t3q1', type: 'short', q: '1. 这次演讲是在什么场合？', accept: ['辩论周'], model: '学校辩论周开幕' },
            { id: 't3u1t3q2', type: 'short', q: '2. 机器人老师有哪些长处？写出两点。', parts: [
              { label: '(i)', accept: ['不会累', '不会发脾气', '耐心', '记住', '不同的练习'], model: '不会累，也不会发脾气' },
              { label: '(ii)', accept: ['不会累', '不会发脾气', '耐心', '记住', '不同的练习'], model: '能记住每个学生做错的题，安排不同的练习' }
            ] }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 't3u1t3q3', type: 'short', q: '3. 初二那年，何嘉明的成绩为什么一落千丈？', accept: ['离婚'], model: '因为父母离婚。' },
            { id: 't3u1t3q4', type: 'short', q: '4. 班主任是怎样帮助他的？', accept: ['聊天', '陪'], model: '每天放学后留下来陪他聊天。' },
            { id: 't3u1t3q5', type: 'short', q: '5. 文中哪个成语的意思是"一下子下降了很多"？', accept: ['一落千丈'], model: '一落千丈' },
            { id: 't3u1t3q6', type: 'short', q: '6. 除了知识，老师还教给我们什么？写出一点。', accept: ['合作', '失败', '善良'], model: '怎样跟别人合作 / 怎样面对失败 / 怎样做一个善良的人' }
          ] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the questions.',
          questions: [
            { id: 't3u1t3q7', type: 'short', q: '7. 何嘉明认为机器人可以替老师做什么？写出一点。', accept: ['批改', '简单的问题'], model: '批改作业 / 回答简单的问题' },
            { id: 't3u1t3q8', type: 'short', q: '8. 何嘉明的看法是什么？', accept: ['代替不了', '帮手'], model: '机器人可以成为老师的好帮手，但代替不了老师。' }
          ] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['你问它一百遍，它也会耐心地回答一百遍', 'ask it a hundred times and it will patiently answer a hundred times'], ['教育不只是传授知识', 'education is more than passing on knowledge'], ['很难写成程序', 'hard to write into a program']] }
    },

    // ---------------------------------------------------------------- HL Text
    {
      id: 'texthl', kind: 'text', level: 'HL',
      label: '高级课文', labelEn: 'HL Text',
      title: '当机器也会写诗',
      textType: '专栏 Column',
      meta: [['作者', '叶知秋']],
      paragraphs: [
        '前几天，我在网上读到一首写秋天的小诗，用词干净，节奏也很好，最后一句让我想了很久。往下一看，才发现作者不是人，而是一个人工智能程序。那一刻，我心里有些说不清的滋味。',
        '这几年，人工智能的进步快得惊人。它能在几秒钟内写出一篇文章，画出一幅画，甚至谱出一首曲子。于是有人担心：如果机器什么都会，人类的创造力还有什么价值？作家、画家和音乐家，会不会有一天也被代替？',
        '我的看法没有那么悲观。人工智能之所以会"写诗"，是因为它读过人类写下的无数首诗，从中找出了词语排列的规律。换句话说，它是在重新组合人类已经有的东西。它可以写得很像，却不知道自己写的是什么。',
        '而人写诗，往往是因为心里有话不得不说。杜甫写"国破山河在"，背后是战乱中的亲身经历；一个孩子写下"妈妈的手有点儿粗"，背后是真实的观察和爱。诗句之所以打动人，不只是因为写得美，更是因为读者知道，在文字的另一头，有一个真实的人在感受。',
        '当然，人工智能也可以成为创作的好工具。有的作家用它来找灵感，有的设计师用它很快试出十几种方案，再从中挑选、修改。工具本身没有好坏，关键在于用的人是把思考交给了它，还是用它来帮助自己思考。',
        '所以，与其担心机器抢走我们的创造力，不如问问自己：在这个什么都能"生成"的时代，我还有没有非说不可的话？'
      ],
      words: [
        ['节奏', 'jiézòu', 'rhythm'], ['滋味', 'zīwèi', 'feeling, taste'], ['人工智能', 'réngōng zhìnéng', 'artificial intelligence'],
        ['惊人', 'jīngrén', 'astonishing'], ['谱曲', 'pǔqǔ', 'to compose music'], ['创造力', 'chuàngzàolì', 'creativity'],
        ['价值', 'jiàzhí', 'value'], ['悲观', 'bēiguān', 'pessimistic'], ['无数', 'wúshù', 'countless'],
        ['规律', 'guīlǜ', 'pattern, law'], ['组合', 'zǔhé', 'to combine'], ['战乱', 'zhànluàn', 'war and chaos'],
        ['亲身', 'qīnshēn', 'personal, first-hand'], ['打动', 'dǎdòng', 'to move, to touch'], ['灵感', 'línggǎn', 'inspiration'],
        ['方案', 'fāng\'àn', 'design, plan'], ['生成', 'shēngchéng', 'to generate']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't3u1thq1', type: 'short', q: '1. 作者读到的那首诗是谁写的？', accept: ['人工智能', '程序'], model: '一个人工智能程序。' },
            { id: 't3u1thq2', type: 'short', q: '2. 人工智能能做哪些创作？写出两种。', parts: [
              { label: '(i)', accept: ['文章', '画', '曲子', '诗'], model: '写文章' },
              { label: '(ii)', accept: ['文章', '画', '曲子', '诗'], model: '画画 / 谱曲' }
            ] },
            { id: 't3u1thq3', type: 'short', q: '3. 有人担心什么？', accept: ['创造力', '代替', '价值'], model: '人类的创造力会失去价值，作家、画家和音乐家会被代替。' }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 't3u1thq4', type: 'short', q: '4. 作者认为，人工智能为什么会"写诗"？', accept: ['读过', '规律', '组合'], model: '它读过无数首人类的诗，找出了词语排列的规律，把已有的东西重新组合。' },
            { id: 't3u1thq5', type: 'short', q: '5. 文中哪个词的意思是"不好的事会发生，看不到希望"？', accept: ['悲观'], model: '悲观' },
            { id: 't3u1thq6', type: 'short', q: '6. 作者认为，人写的诗为什么能打动人？', accept: ['真实的人', '感受'], model: '因为读者知道文字的另一头有一个真实的人在感受。' }
          ] },
        { instr: '根据⑤和⑥，回答下面的问题。', instrEn: 'Using paragraphs 5–6, answer the question.',
          questions: [
            { id: 't3u1thq7', type: 'short', q: '7. 作者认为用人工智能的关键是什么？', accept: ['思考'], model: '是把思考交给了它，还是用它来帮助自己思考。' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify with words from the text. Both parts are needed to score.',
          questions: [{ id: 't3u1thtf', type: 'tf', items: [
            { n: 8, stem: '作者一开始就知道那首诗是人工智能写的。', answer: false, accept: ['往下一看', '才发现'], model: '往下一看，才发现作者不是人。' },
            { n: 9, stem: '作者对人工智能的发展很悲观。', answer: false, accept: ['没有那么悲观'], model: '我的看法没有那么悲观。' },
            { n: 10, stem: '作者认为人工智能可以成为创作的工具。', answer: true, accept: ['好工具'], model: '人工智能也可以成为创作的好工具。' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['心里有些说不清的滋味', 'a feeling I could not quite name'], ['与其……，不如……', 'rather than…, it is better to…'], ['非说不可的话', 'something one simply has to say']] }
    },

    // ---------------------------------------------------------------- Listening SL
    {
      id: 'listen-sl', kind: 'listening', level: 'SL',
      label: '听力', labelEn: 'Listening (SL)',
      title: '科技节：3D打印社',
      textType: '校园广播 School radio',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.2 }, '赵一帆': { pitch: 0.9 } },
      script: [
        ['主持人', '同学们好！下个星期就是学校的科技节了。今天我们请来了3D打印社的社长赵一帆。一帆，你好！'],
        ['赵一帆', '大家好！'],
        ['主持人', '3D打印社是什么时候成立的？'],
        ['赵一帆', '前年九月成立的，一开始只有五个人，现在有三十多个社员了。'],
        ['主持人', '你们平时都做些什么？'],
        ['赵一帆', '每个星期三下午，我们先在电脑上设计，然后用打印机打出来。我们做过手机支架、钥匙扣，还给生物课打印过一个心脏模型。'],
        ['主持人', '这次科技节，你们准备了什么？'],
        ['赵一帆', '我们会展出一个"未来城市"的模型，里面所有的楼、桥和车都是我们自己打印的，一共花了两个月。另外，同学们可以来现场设计自己的名字牌，我们当场打印出来送给大家。'],
        ['主持人', '听起来很有意思！不会用电脑设计的同学也能参加吗？'],
        ['赵一帆', '当然可以。我们会准备简单的模板，十分钟就能学会。'],
        ['主持人', '最后，你想对同学们说什么？'],
        ['赵一帆', '很多人觉得科技离自己很远，其实只要有一个想法，就可以把它变成真的东西。欢迎大家星期五中午来体育馆找我们！'],
        ['主持人', '谢谢一帆！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't3u1lsq1', type: 'short', q: '1. 3D打印社是什么时候成立的？', accept: ['前年九月', '前年'], model: '前年九月' },
            { id: 't3u1lsq2', type: 'short', q: '2. 现在社里有多少个社员？', accept: ['三十多', '30多'], model: '三十多个' },
            { id: 't3u1lsq3', type: 'short', q: '3. 他们给生物课打印过什么？', accept: ['心脏'], model: '一个心脏模型' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't3u1lsq4', type: 'table', rows: [
            { label: '4. 社团活动的时间', accept: ['星期三下午', '星期三'], model: '每个星期三下午' },
            { label: '5. 科技节展出的模型', accept: ['未来城市'], model: '一个"未来城市"的模型' },
            { label: '6. 做这个模型花了多长时间', accept: ['两个月', '2个月'], model: '两个月' }
          ] }] },
        { instr: '根据听力片段的内容，选出最合适左边句子的结尾。', instrEn: 'Choose the best ending for each sentence.',
          questions: [{ id: 't3u1lsmatch', type: 'match',
            options: { A: '可以设计自己的名字牌。', B: '十分钟就能学会。', C: '就可以把它变成真的东西。', D: '只有社员可以参加。', E: '在图书馆展出。' },
            items: [
              { n: 7, stem: '科技节那天，同学们在现场……', answer: 'A' },
              { n: 8, stem: '用他们准备的简单模板，……', answer: 'B' },
              { n: 9, stem: '赵一帆说，只要有一个想法，……', answer: 'C' }
            ] }] }
      ]
    },

    // ---------------------------------------------------------------- Listening HL
    {
      id: 'listen-hl', kind: 'listening', level: 'HL',
      label: '听力', labelEn: 'Listening (HL)',
      title: '智能手表：健康助手还是"监视器"？',
      textType: '播客 Podcast',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.0 }, '林医生': { pitch: 1.25 }, '周律师': { pitch: 0.85 } },
      script: [
        ['主持人', '欢迎收听《科技与生活》。现在很多人手上都戴着智能手表，它能记录心跳、睡眠和每天走了多少步。今天我们请来了心脏科的林医生和研究数据保护的周律师。林医生，智能手表对健康真的有帮助吗？'],
        ['林医生', '有。最明显的是，它让很多人开始关心自己的身体。我有一位病人，手表提醒他晚上心跳不正常，他来医院一查，发现心脏有问题，治得很及时。'],
        ['主持人', '那是不是每个人都应该戴一块？'],
        ['林医生', '不一定。手表的数据只能作参考，不能代替医生的检查。我也遇到过一些人，每天盯着手表上的数字，睡得少一点儿就紧张，结果反而更睡不着。'],
        ['主持人', '周律师，您比较担心的是什么？'],
        ['周律师', '是数据去了哪里。你的心跳、睡眠，甚至你每天去过哪些地方，都会上传到公司的服务器。这些信息非常私人。如果被卖给保险公司，你的保费可能会变高；如果被黑客偷走，后果就更严重了。'],
        ['主持人', '那我们普通用户能做些什么？'],
        ['周律师', '第一，买之前看看这家公司的隐私条款，虽然很长，但值得花时间。第二，不需要的功能，比如位置记录，可以关掉。第三，定期删除不需要的数据。'],
        ['林医生', '我同意。科技本身是好东西，关键是我们要做它的主人，而不是被它牵着走。'],
        ['主持人', '谢谢两位！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't3u1lhq1', type: 'short', q: '1. 智能手表能记录什么？写出两样。', parts: [
              { label: '(i)', accept: ['心跳', '睡眠', '步'], model: '心跳' },
              { label: '(ii)', accept: ['心跳', '睡眠', '步'], model: '睡眠 / 每天走了多少步' }
            ] },
            { id: 't3u1lhq2', type: 'short', q: '2. 林医生的病人怎样发现了自己的心脏问题？', accept: ['提醒', '心跳不正常'], model: '手表提醒他晚上心跳不正常，他去医院检查后发现的。' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't3u1lhq3', type: 'table', rows: [
            { label: '3. 林医生认为手表数据的作用', accept: ['参考'], model: '只能作参考，不能代替医生的检查' },
            { label: '4. 有些人看手表数字后的反应', accept: ['紧张', '睡不着'], model: '睡得少一点儿就紧张，反而更睡不着' },
            { label: '5. 周律师最担心的问题', accept: ['数据'], model: '数据去了哪里' }
          ] }] },
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 't3u1lhq6', type: 'short', q: '6. 如果数据被卖给保险公司，会有什么后果？', accept: ['保费'], model: '保费可能会变高。' },
            { id: 't3u1lhq7', type: 'short', q: '7. 周律师给普通用户的建议有哪些？写出两点。', parts: [
              { label: '(i)', accept: ['隐私条款', '关掉', '删除'], model: '买之前看隐私条款' },
              { label: '(ii)', accept: ['隐私条款', '关掉', '删除'], model: '关掉不需要的功能 / 定期删除数据' }
            ] },
            { id: 't3u1lhq8', type: 'short', q: '8. 林医生认为，面对科技，关键是什么？', accept: ['主人', '牵着走'], model: '要做它的主人，而不是被它牵着走。' }
          ] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading SL
    {
      id: 'read-sl', kind: 'exam', level: 'SL',
      label: '阅读', labelEn: 'Reading (SL)',
      title: '我们小区的"无人便利店"',
      textType: '新闻报道 News report',
      lines: [
        '上个月，我们小区门口开了一家"无人便利店"。店里没有收银员，',
        '顾客用手机扫码进门，拿了东西直接走出去，系统会自动识别商品',
        '并从手机账户里扣钱。整个过程不到一分钟。',
        '便利店二十四小时营业，最受欢迎的是上夜班的人和学生。在附近',
        '医院工作的刘护士说，她常常凌晨两点下班，以前这个时间什么都',
        '买不到，现在可以买一杯热牛奶再回家。',
        '可是，并不是每个人都喜欢这种新方式。住在三楼的张爷爷今年七',
        '十五岁，他不会用手机付钱，第一次去的时候连门都进不去。"以前',
        '楼下的小卖部，老板会跟你聊几句天，现在只有机器。"',
        '针对这个问题，店里每天上午九点到十一点会安排一名工作人员，',
        '帮老年人办理会员卡，以后刷卡就能进门。此外，店里还在门口放',
        '了一块大字的使用说明。'
      ],
      groups: [
        { instr: '根据第1–3行，回答下面的问题。', instrEn: 'Using lines 1–3, answer the questions.',
          questions: [
            { id: 't3u1rsq1', type: 'short', q: '1. 顾客怎样进便利店？', accept: ['扫码'], model: '用手机扫码进门。' },
            { id: 't3u1rsq2', type: 'short', q: '2. 顾客拿了东西以后怎么付钱？', accept: ['自动', '扣钱'], model: '直接走出去，系统自动识别商品，从手机账户里扣钱。' },
            { id: 't3u1rsq3', type: 'short', q: '3. 整个购物过程要多长时间？', accept: ['不到一分钟', '一分钟'], model: '不到一分钟' }
          ] },
        { instr: '根据第4–9行，回答下面的问题。', instrEn: 'Using lines 4–9, answer the questions.',
          questions: [
            { id: 't3u1rsq4', type: 'table', rows: [
              { label: '4. 最喜欢这家店的人', accept: ['夜班', '学生'], model: '上夜班的人和学生' },
              { label: '5. 刘护士常常几点下班', accept: ['凌晨两点', '两点'], model: '凌晨两点' }
            ] },
            { id: 't3u1rsq6', type: 'short', q: '6. 张爷爷第一次去的时候遇到了什么问题？', accept: ['进不去', '不会用手机'], model: '他不会用手机付钱，连门都进不去。' }
          ] },
        { instr: '根据第10–12行，判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'Lines 10–12: true or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't3u1rstf', type: 'tf', items: [
            { n: 7, stem: '店里全天都有工作人员。', answer: false, accept: ['九点到十一点'], model: '每天上午九点到十一点会安排一名工作人员。' },
            { n: 8, stem: '老年人办了会员卡以后，可以刷卡进门。', answer: true, accept: ['刷卡'], model: '以后刷卡就能进门。' },
            { n: 9, stem: '店门口有一块大字的使用说明。', answer: true, accept: ['大字'], model: '店里还在门口放了一块大字的使用说明。' },
            { n: 10, stem: '张爷爷很喜欢跟机器聊天。', answer: false, accept: ['只有机器'], model: '"以前……老板会跟你聊几句天，现在只有机器。"' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading HL
    {
      id: 'read-hl', kind: 'exam', level: 'HL',
      label: '阅读', labelEn: 'Reading (HL)',
      title: '人与机器的边界在哪里？',
      textType: '专栏 Column',
      lines: [
        '一位因为脊髓受伤而瘫痪多年的病人，在头部装上了一个小小的芯',
        '片以后，只靠"想"，就能让电脑屏幕上的光标移动，甚至打出一句',
        '完整的话。这项被称为"脑机接口"的技术，正在从实验室慢慢走向',
        '医院。',
        '对于失去行动能力的人来说，这无疑是巨大的希望。研究人员相信，',
        '将来这项技术还能帮助失明的人重新"看见"，帮助失去手臂的人控',
        '制机械手。在这些例子中，机器不再是身体之外的工具，而成了身',
        '体的一部分。',
        '然而，技术越进步，问题也越复杂。如果芯片可以读取大脑的信号，',
        '这些信息归谁所有？公司能不能用它们来研究人们的喜好，甚至推',
        '销商品？如果有一天，健康的人也可以通过植入芯片来提高记忆力，',
        '那些买不起的人，会不会在学习和工作中被远远甩在后面？',
        '也有哲学家提出更根本的问题：当我们身体里的机器越来越多，我',
        '们还是原来的"我们"吗？一个人用了别人的眼镜，没有人觉得他变',
        '了；可是如果他的一部分想法是由芯片处理的，答案就没有那么简单。',
        '科学家常说，技术本身是中立的。但技术会被谁使用、为谁服务，却',
        '离不开整个社会的选择。在规则还没有跟上之前，我们至少应该多问',
        '一句：这样做，是为了让人活得更好，还是只是因为我们做得到？'
      ],
      groups: [
        { instr: '根据第1–8行，回答下面的问题。', instrEn: 'Using lines 1–8, answer the questions.',
          questions: [
            { id: 't3u1rhq1', type: 'short', q: '1. 装上芯片以后，病人能做什么？写出一点。', accept: ['光标', '打出', '移动'], model: '让光标移动 / 打出一句完整的话' },
            { id: 't3u1rhq2', type: 'short', q: '2. 这项技术叫什么？', accept: ['脑机接口'], model: '脑机接口' },
            { id: 't3u1rhq3', type: 'short', q: '3. 研究人员相信这项技术将来还能做什么？写出一点。', accept: ['看见', '失明', '机械手'], model: '帮助失明的人重新"看见" / 帮助失去手臂的人控制机械手' }
          ] },
        { instr: '根据第9–15行，回答下面的问题。', instrEn: 'Using lines 9–15, answer the questions.',
          questions: [
            { id: 't3u1rhq4', type: 'short', q: '4. 作者担心公司会怎样使用大脑的信号？写出一点。', accept: ['喜好', '推销'], model: '研究人们的喜好 / 推销商品' },
            { id: 't3u1rhq5', type: 'short', q: '5. 如果健康的人也植入芯片，作者担心什么？', accept: ['买不起', '甩在后面'], model: '买不起的人会在学习和工作中被远远甩在后面。' },
            { id: 't3u1rhq6', type: 'short', q: '6. 作者为什么用"眼镜"作例子？', accept: ['没有人觉得他变了', '不一样', '芯片'], model: '用眼镜没有人觉得他变了，可是芯片处理想法就不一样了，用来比较。' }
          ] },
        { instr: '根据第16–18行，回答下面的问题。', instrEn: 'Using lines 16–18, answer the question.',
          questions: [{ id: 't3u1rhq7', type: 'short', q: '7. 作者认为在规则跟上之前，我们应该问什么？', accept: ['活得更好', '做得到'], model: '这样做是为了让人活得更好，还是只是因为我们做得到？' }] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't3u1rhtf', type: 'tf', items: [
            { n: 8, stem: '脑机接口技术已经在所有医院普遍使用。', answer: false, accept: ['慢慢走向', '实验室'], model: '正在从实验室慢慢走向医院。' },
            { n: 9, stem: '作者认为技术越进步，问题越简单。', answer: false, accept: ['越复杂'], model: '技术越进步，问题也越复杂。' },
            { n: 10, stem: '作者认为技术怎样使用，取决于社会的选择。', answer: true, accept: ['社会的选择'], model: '技术会被谁使用、为谁服务，却离不开整个社会的选择。' }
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
          { id: 't3u1-w-sl-1', text: '你的家人吃饭时总是看手机。请从下面的文本类型中选择一个，谈谈这个问题，并提出你的建议。', types: ['博客', '信', '帖子'] },
          { id: 't3u1-w-sl-2', text: '你们学校的科技小组发明了一个有用的东西。请从下面的文本类型中选择一个，介绍这个发明和它的意义。', types: ['博客', '采访', '演讲'] },
          { id: 't3u1-w-sl-3', text: '学校打算在课堂上使用机器人助教。请从下面的文本类型中选择一个，表达你的看法。', types: ['信', '帖子', '演讲'] }
        ]
      },
      hl: {
        range: [540, 720],
        instr: '从下面的题目中任选一题作答。字数为540–720之间。',
        prompts: [
          { id: 't3u1-w-hl-1', text: '人工智能会写文章、画画、作曲。有人说："人类的创造力已经不重要了。"请从下面的文本类型中选择一个，发表你的看法。', types: ['专栏', '演讲', '辩论'] },
          { id: 't3u1-w-hl-2', text: '智能设备记录了我们越来越多的个人数据。请从下面的文本类型中选择一个，讨论它带来的好处和风险。', types: ['专栏', '演讲', '博客'] },
          { id: 't3u1-w-hl-3', text: '有人认为，科技让人与人之间的距离更近了；也有人认为更远了。请从下面的文本类型中选择一个，表达你的观点。', types: ['辩论', '专栏', '演讲'] }
        ]
      }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
