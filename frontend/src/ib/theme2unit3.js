// IB Chinese B — Theme 2 Experiences, Unit 3 生活故事 Life Stories.
// Same structure, section order, question formats and word counts as the earlier units (the iChinese 3
// coursebook formula). All passages, scripts and questions are original to Mandalink.
// Question types are documented at the top of unit1.js; TEXT_TYPES (the writing format guides) live there too.

export const T2UNIT3 = {
  id: 't2u3',
  themeNo: 2,
  themeZh: '体验',
  themeEn: 'Experiences',
  no: 3,
  zh: '生活故事',
  en: 'Life Stories',
  intro: '一封写给十年后的信、一个边送外卖边考大学的父亲、一辆旧自行车……本单元通过普通人的故事，探讨经历怎样塑造一个人，以及我们怎样讲述自己的故事。',
  sections: [
    // ---------------------------------------------------------------- Text 1
    {
      id: 'text1', kind: 'text', level: 'SL',
      label: '课文一', labelEn: 'Text 1',
      title: '写给十年后的自己',
      textType: '信 Letter',
      meta: [['收信人', '二十六岁的林晓雨'], ['写信人', '十六岁的林晓雨'], ['日期', '9月1日']],
      paragraphs: [
        '亲爱的二十六岁的我：你好！今天是高一开学的第一天，老师让我们给十年后的自己写一封信。我想了很久，不知道该写什么，就先告诉你现在的我是什么样子吧。',
        '现在的我有点儿胖，戴着厚厚的眼镜，最怕上体育课。我最好的朋友是同桌小月，我们每天放学一起走路回家。我最大的烦恼是数学，上个学期期末只考了六十二分，爸爸为这件事生了一个星期的气。',
        '我的梦想是当一名兽医。这个梦想是从去年冬天开始的。那天，我在路边{{6}}了一只受伤的小狗，它的腿在流血。我{{7}}把它抱到了附近的宠物医院。医生阿姨很快就给它做了手术，还一边做一边{{8}}地告诉我每一步在做什么。{{9}}，小狗被一个好心的家庭收养了。从那时起，我就{{10}}，要成为像医生阿姨那样的人。',
        '十年后的你，当上兽医了吗？如果当上了，请你别忘了当初为什么出发；如果没有，也没关系，我只希望你还像现在一样，看到需要帮助的小动物，会停下来。',
        '最后，我想问你几个问题：你还跟小月是好朋友吗？你的数学学好了吗？你有没有变成一个让自己喜欢的人？我很期待你的答案。\n十六岁的晓雨'
      ],
      words: [
        ['厚', 'hòu', 'thick'], ['同桌', 'tóngzhuō', 'deskmate'], ['期末', 'qīmò', 'end of term'],
        ['梦想', 'mèngxiǎng', 'dream'], ['兽医', 'shòuyī', 'vet'], ['受伤', 'shòushāng', 'to be injured'],
        ['流血', 'liúxuè', 'to bleed'], ['赶紧', 'gǎnjǐn', 'quickly, at once'], ['宠物', 'chǒngwù', 'pet'],
        ['手术', 'shǒushù', 'operation, surgery'], ['收养', 'shōuyǎng', 'to adopt'], ['下定决心', 'xiàdìng juéxīn', 'to make up one\'s mind'],
        ['当初', 'dāngchū', 'at the start, back then'], ['期待', 'qīdài', 'to look forward to']
      ],
      groups: [
        { instr: '根据①，填写下面的表格。', instrEn: 'Using paragraph 1 and the letter heading, complete the table.',
          questions: [{ id: 't2u3t1q1', type: 'table', rows: [
            { label: '1. 写信人现在多大', accept: ['十六', '16'], model: '十六岁' },
            { label: '2. 收信人是谁', accept: ['自己', '二十六'], model: '二十六岁的自己（十年后的自己）' },
            { label: '3. 为什么写这封信', accept: ['老师'], model: '老师让他们给十年后的自己写一封信。' }
          ] }] },
        { instr: '根据②，回答下面的问题。', instrEn: 'Using paragraph 2, answer the questions.',
          questions: [
            { id: 't2u3t1q4', type: 'short', q: '4. 晓雨最怕什么？', accept: ['体育课'], model: '上体育课。' },
            { id: 't2u3t1q5', type: 'short', q: '5. 晓雨最大的烦恼是什么？', accept: ['数学'], model: '数学（期末只考了六十二分）。' }
          ] },
        { instr: '根据③，从下面提供的词汇中选出合适的词填空。', instrEn: 'Using paragraph 3, fill each numbered gap with a word from the box.',
          questions: [{ id: 't2u3t1gap', type: 'gap',
            bank: ['发现', '赶紧', '耐心', '后来', '下定决心', '突然', '偷偷', '已经'],
            gaps: [{ n: 6, answer: '发现' }, { n: 7, answer: '赶紧' }, { n: 8, answer: '耐心' }, { n: 9, answer: '后来' }, { n: 10, answer: '下定决心' }] }] },
        { instr: '根据④和⑤，选出最合适左边句子的结尾。', instrEn: 'Using paragraphs 4–5, choose the best ending for each sentence.',
          questions: [{ id: 't2u3t1match', type: 'match',
            options: { A: '别忘了当初为什么出发。', B: '会停下来。', C: '让自己喜欢的人。', D: '一定要当上兽医。', E: '数学考了一百分。' },
            items: [
              { n: 11, stem: '如果当上了兽医，晓雨希望十年后的自己……', answer: 'A' },
              { n: 12, stem: '晓雨希望十年后的自己看到需要帮助的小动物……', answer: 'B' },
              { n: 13, stem: '晓雨问十年后的自己，有没有变成一个……', answer: 'C' }
            ] }] },
        { instr: '根据③，回答下面的问题。', instrEn: 'Using paragraph 3, answer the question.',
          questions: [{ id: 't2u3t1q14', type: 'short', q: '14. 晓雨为什么想当兽医？', accept: ['小狗', '医生阿姨'], model: '她救过一只受伤的小狗，想成为像给它做手术的医生阿姨那样的人。' }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['生了一个星期的气', 'stayed angry for a whole week'], ['别忘了当初为什么出发', 'do not forget why you set out'], ['变成一个让自己喜欢的人', 'become someone you like']] }
    },

    // ---------------------------------------------------------------- Text 2
    {
      id: 'text2', kind: 'text', level: 'SL',
      label: '课文二', labelEn: 'Text 2',
      title: '外卖骑手的大学梦',
      textType: '采访 Interview',
      meta: [['栏目', '身边的人'], ['采访对象', '外卖骑手 何建']],
      paragraphs: [
        '记者：何建，听说你今年三十二岁，一边送外卖一边复习，考上了一所大学的成人本科。恭喜你！你为什么想去上大学？\n何建：谢谢！我十七岁就出来打工了，没上完高中。这些年做过服务员、快递员，现在送外卖。有一天，女儿问我："爸爸，你会做这道数学题吗？"我答不出来。那一刻，我下决心要重新读书。',
        '记者：送外卖很辛苦，你怎么找时间复习？\n何建：我把时间切成小块。在餐厅等餐的时候背单词，休息的时候做几道题，晚上十点下班以后再学两个小时。手机里存满了网课，吃饭的时候就听一听。',
        '记者：有没有想过放弃？\n何建：想过很多次。去年，我连续考了两次都没过。有一天晚上下大雨，我送完最后一单，坐在路边，觉得自己太傻了。后来，一位常点外卖的老顾客知道了我的事，送给我一套复习书，还在书里写了一句话："你走的每一步都算数。"',
        '记者：你的家人支持你吗？\n何建：特别支持。我妻子把家里的事都包了，让我安心学习。女儿还给我做了一张"学习打卡表"，每天检查我有没有完成任务，比老师还严格。',
        '记者：上大学以后，你有什么打算？\n何建：我读的是物流管理。我送了五年外卖，知道这一行哪里可以做得更好。我希望以后能帮到更多骑手，让他们的工作安全一点儿、轻松一点儿。'
      ],
      words: [
        ['外卖', 'wàimài', 'food delivery'], ['骑手', 'qíshǒu', 'rider'], ['复习', 'fùxí', 'to revise'],
        ['成人本科', 'chéngrén běnkē', 'adult undergraduate degree'], ['打工', 'dǎgōng', 'to work (for a wage)'], ['快递员', 'kuàidìyuán', 'courier'],
        ['下决心', 'xià juéxīn', 'to make up one\'s mind'], ['网课', 'wǎngkè', 'online lessons'], ['放弃', 'fàngqì', 'to give up'],
        ['连续', 'liánxù', 'in a row'], ['算数', 'suànshù', 'to count, to matter'], ['妻子', 'qīzi', 'wife'],
        ['严格', 'yángé', 'strict'], ['物流', 'wùliú', 'logistics']
      ],
      groups: [
        { instr: '根据①，回答下面的问题。', instrEn: 'Using paragraph 1, answer the questions.',
          questions: [
            { id: 't2u3t2q1', type: 'short', q: '1. 何建今年多大？', accept: ['三十二', '32'], model: '三十二岁' },
            { id: 't2u3t2q2', type: 'short', q: '2. 何建以前做过哪些工作？写出两种。', parts: [
              { label: '(i)', accept: ['服务员', '快递员', '外卖'], model: '服务员' },
              { label: '(ii)', accept: ['服务员', '快递员', '外卖'], model: '快递员 / 送外卖' }
            ] },
            { id: 't2u3t2q3', type: 'short', q: '3. 什么事让何建下决心重新读书？', accept: ['女儿', '数学题'], model: '女儿问他会不会做一道数学题，他答不出来。' }
          ] },
        { instr: '根据②和③，回答下面的问题。', instrEn: 'Using paragraphs 2–3, answer the questions.',
          questions: [
            { id: 't2u3t2q4', type: 'short', q: '4. 何建怎样找时间复习？写出两种做法。', parts: [
              { label: '(i)', accept: ['等餐', '单词', '休息', '十点', '两个小时', '网课'], model: '等餐的时候背单词' },
              { label: '(ii)', accept: ['等餐', '单词', '休息', '十点', '两个小时', '网课'], model: '晚上十点下班以后再学两个小时' }
            ] },
            { id: 't2u3t2q5', type: 'short', q: '5. 何建为什么想过放弃？', accept: ['两次', '没过'], model: '他连续考了两次都没过。' },
            { id: 't2u3t2q6', type: 'short', q: '6. 老顾客送给何建什么？', accept: ['复习书'], model: '一套复习书。' }
          ] },
        { instr: '根据④和⑤，填写下面的表格。', instrEn: 'Using paragraphs 4–5, complete the table.',
          questions: [{ id: 't2u3t2q7', type: 'table', rows: [
            { label: '7. 妻子怎样支持何建', accept: ['家里的事'], model: '把家里的事都包了，让他安心学习。' },
            { label: '8. 女儿为何建做了什么', accept: ['打卡表'], model: '一张"学习打卡表"' },
            { label: '9. 何建读的专业', accept: ['物流'], model: '物流管理' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['我把时间切成小块', 'I cut my time into small pieces'], ['你走的每一步都算数', 'every step you take counts'], ['比老师还严格', 'stricter than a teacher']] }
    },

    // ---------------------------------------------------------------- Text 3
    {
      id: 'text3', kind: 'text', level: 'SL',
      label: '课文三', labelEn: 'Text 3',
      title: '谢谢您，李叔叔',
      textType: '演讲 Speech',
      meta: [['场合', '高三毕业典礼'], ['演讲人', '学生代表 宋佳']],
      paragraphs: [
        '尊敬的老师们、亲爱的同学们：大家好！今天是我们的毕业典礼。我想把今天的感谢，送给一位大家每天都见到、却很少注意的人——学校门口的门卫李叔叔。',
        '三年来，不管刮风还是下雨，李叔叔每天早上六点就站在校门口。他记得几乎每个学生的名字，也记得谁的自行车总是忘了锁。高一那年冬天，我发烧了还坚持上学，是李叔叔第一个发现我脸色不对，把我送到了医务室。',
        '李叔叔的小房间里，有一个"失物招领箱"。三年里，他帮同学们找回了几百件东西：雨伞、水杯、钥匙，甚至还有一副假牙——那是一位来开家长会的爷爷落下的。',
        '高考前的最后一个月，很多同学晚上留在学校自习到十点。每天晚上，李叔叔都会打着手电筒，把校园走一遍，看看教室里还有没有人，然后提醒我们："早点儿回家，路上小心。"这句简单的话，陪我们走过了最紧张的日子。',
        '同学们，我们马上要离开这里了。我们会记得老师们的教导，也请大家记得，在我们看不到的地方，有很多像李叔叔这样的人，默默地照顾着我们。最后，请允许我代表全体毕业生说一声：李叔叔，谢谢您！'
      ],
      words: [
        ['毕业典礼', 'bìyè diǎnlǐ', 'graduation ceremony'], ['门卫', 'ménwèi', 'school gatekeeper'], ['注意', 'zhùyì', 'to notice'],
        ['刮风', 'guāfēng', 'to be windy'], ['锁', 'suǒ', 'to lock'], ['发烧', 'fāshāo', 'to have a fever'],
        ['医务室', 'yīwùshì', 'sick bay'], ['失物招领', 'shīwù zhāolǐng', 'lost property'], ['钥匙', 'yàoshi', 'key'],
        ['假牙', 'jiǎyá', 'false teeth'], ['落下', 'làxia', 'to leave behind'], ['自习', 'zìxí', 'to study on one\'s own'],
        ['手电筒', 'shǒudiàntǒng', 'torch'], ['默默', 'mòmò', 'quietly, without fuss'], ['允许', 'yǔnxǔ', 'to allow'],
        ['代表', 'dàibiǎo', 'on behalf of']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't2u3t3q1', type: 'short', q: '1. 这次演讲是在什么场合？', accept: ['毕业典礼'], model: '高三毕业典礼' },
            { id: 't2u3t3q2', type: 'short', q: '2. 宋佳想感谢谁？', accept: ['李叔叔', '门卫'], model: '学校门口的门卫李叔叔。' },
            { id: 't2u3t3q3', type: 'short', q: '3. 李叔叔记得学生的哪些事？写出两点。', parts: [
              { label: '(i)', accept: ['名字', '自行车', '锁'], model: '几乎每个学生的名字' },
              { label: '(ii)', accept: ['名字', '自行车', '锁'], model: '谁的自行车总是忘了锁' }
            ] },
            { id: 't2u3t3q4', type: 'short', q: '4. 高一那年冬天，李叔叔为宋佳做了什么？', accept: ['医务室', '发现'], model: '发现她发烧、脸色不对，把她送到了医务室。' }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 't2u3t3q5', type: 'short', q: '5. "失物招领箱"里有过哪些东西？写出两样。', parts: [
              { label: '(i)', accept: ['雨伞', '水杯', '钥匙', '假牙'], model: '雨伞' },
              { label: '(ii)', accept: ['雨伞', '水杯', '钥匙', '假牙'], model: '水杯 / 钥匙 / 一副假牙' }
            ] },
            { id: 't2u3t3q6', type: 'short', q: '6. 文中哪个词的意思是"忘了带走，留在了某个地方"？', accept: ['落下'], model: '落下' },
            { id: 't2u3t3q7', type: 'short', q: '7. 高考前的晚上，李叔叔每天做什么？', accept: ['手电筒', '走一遍', '提醒'], model: '打着手电筒把校园走一遍，提醒同学们早点儿回家。' }
          ] },
        { instr: '根据⑤，回答下面的问题。', instrEn: 'Using paragraph 5, answer the question.',
          questions: [{ id: 't2u3t3q8', type: 'short', q: '8. 文中哪个词的意思是"不说出来、不让别人知道地（做事）"？', accept: ['默默'], model: '默默' }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['不管刮风还是下雨', 'come rain or shine'], ['陪我们走过了最紧张的日子', 'saw us through the most stressful days'], ['请允许我代表全体毕业生说一声', 'allow me to say, on behalf of every graduate']] }
    },

    // ---------------------------------------------------------------- HL Text
    {
      id: 'texthl', kind: 'text', level: 'HL',
      label: '高级课文', labelEn: 'HL Text',
      title: '父亲的自行车',
      textType: '散文 Personal essay',
      meta: [['作者', '吴念']],
      paragraphs: [
        '我家的阳台上，放着一辆很旧的黑色自行车。车铃早就不响了，车座的皮也裂开了。妈妈好几次想把它卖掉，爸爸都不同意。',
        '这辆车是爸爸二十岁那年买的。那时候他在工厂当学徒，一个月的工资只有几十块钱，为了买它，他省吃俭用存了大半年。他骑着它去上班，骑着它去见我妈妈；结婚那天，还用它把妈妈从外婆家接了回来。妈妈说，那是她坐过的最"风光"的车。',
        '我出生以后，自行车的前面多了一把小竹椅。每天早上，爸爸先送我去幼儿园，再去工厂。冬天风大，他就把我裹在他的大衣里，我只露出一个脑袋。我记得，那时候我最喜欢做的事，就是坐在前面数路边的树。',
        '后来，家里买了汽车，自行车就被放到了阳台上。爸爸越来越忙，我们一家人很少一起出门。上了高中，我跟爸爸的话也越来越少，有时候一个星期都说不上几句。',
        '去年夏天，爸爸生了一场病，医生让他多运动。有一天傍晚，他忽然把那辆旧自行车搬下了楼，修好了链条，打足了气，对我说："陪我骑一圈吧。"那天，我们沿着小时候走过的那条路，骑得很慢。路边的树变高了，有的已经不在了。爸爸骑在前面，我跟在后面，就像当年一样，只是这一次，是我在后面看着他的背影。',
        '我终于明白爸爸为什么不肯卖掉它。那辆车装着他的青春，也装着我的童年。有些东西旧了，却一直是新的。'
      ],
      words: [
        ['阳台', 'yángtái', 'balcony'], ['车铃', 'chēlíng', 'bicycle bell'], ['裂', 'liè', 'to crack, to split'],
        ['学徒', 'xuétú', 'apprentice'], ['工资', 'gōngzī', 'wages'], ['省吃俭用', 'shěngchī jiǎnyòng', 'to scrimp and save'],
        ['结婚', 'jiéhūn', 'to marry'], ['风光', 'fēngguāng', 'grand, impressive'], ['幼儿园', 'yòu\'éryuán', 'kindergarten'],
        ['裹', 'guǒ', 'to wrap'], ['露出', 'lùchū', 'to show, to stick out'], ['傍晚', 'bàngwǎn', 'dusk'],
        ['链条', 'liàntiáo', 'chain'], ['背影', 'bèiyǐng', 'someone seen from behind'], ['青春', 'qīngchūn', 'youth'],
        ['童年', 'tóngnián', 'childhood']
      ],
      groups: [
        { instr: '根据①和②，回答下面的问题。', instrEn: 'Using paragraphs 1–2, answer the questions.',
          questions: [
            { id: 't2u3thq1', type: 'short', q: '1. 这辆自行车现在是什么样子？写出一点。', accept: ['车铃', '不响', '车座', '裂'], model: '车铃早就不响了 / 车座的皮裂开了' },
            { id: 't2u3thq2', type: 'short', q: '2. 爸爸二十岁的时候在做什么工作？', accept: ['学徒'], model: '在工厂当学徒。' },
            { id: 't2u3thq3', type: 'short', q: '3. 文中哪个成语的意思是"吃的、用的都很节省"？', accept: ['省吃俭用'], model: '省吃俭用' },
            { id: 't2u3thq4', type: 'short', q: '4. 结婚那天，爸爸用自行车做了什么？', accept: ['接'], model: '把妈妈从外婆家接了回来。' }
          ] },
        { instr: '根据③和④，回答下面的问题。', instrEn: 'Using paragraphs 3–4, answer the questions.',
          questions: [
            { id: 't2u3thq5', type: 'short', q: '5. 冬天，爸爸怎样让作者不冷？', accept: ['裹', '大衣'], model: '把作者裹在他的大衣里。' },
            { id: 't2u3thq6', type: 'short', q: '6. 小时候，作者坐在车前最喜欢做什么？', accept: ['数', '树'], model: '数路边的树。' },
            { id: 't2u3thq7', type: 'short', q: '7. 上高中以后，作者和爸爸的关系怎么样了？', accept: ['话越来越少', '说不上几句'], model: '话越来越少，有时候一个星期都说不上几句。' }
          ] },
        { instr: '根据⑤和⑥，回答下面的问题。', instrEn: 'Using paragraphs 5–6, answer the questions.',
          questions: [
            { id: 't2u3thq8', type: 'short', q: '8. 爸爸为什么又骑起了自行车？', accept: ['病', '运动'], model: '他生了一场病，医生让他多运动。' },
            { id: 't2u3thq9', type: 'short', q: '9. 作者认为，那辆车里装着什么？', accept: ['青春', '童年'], model: '爸爸的青春和作者的童年。' }
          ] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify with words from the text. Both parts are needed to score.',
          questions: [{ id: 't2u3thtf', type: 'tf', items: [
            { n: 10, stem: '妈妈一直想留着这辆自行车。', answer: false, accept: ['卖掉'], model: '妈妈好几次想把它卖掉。' },
            { n: 11, stem: '那天骑车的时候，作者骑在爸爸前面。', answer: false, accept: ['爸爸骑在前面', '跟在后面'], model: '爸爸骑在前面，我跟在后面。' }
          ] }] }
      ],
      post: { title: '好词好句', titleEn: 'Good words & phrases',
        task: '从课文中找出下面词句，并写出对应的英文意思。',
        items: [['那是她坐过的最"风光"的车', 'it was the grandest ride she ever had'], ['有时候一个星期都说不上几句', 'sometimes we barely spoke all week'], ['有些东西旧了，却一直是新的', 'some things grow old, yet stay new']] }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
