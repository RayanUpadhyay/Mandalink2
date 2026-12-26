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

    // ---------------------------------------------------------------- Listening SL
    {
      id: 'listen-sl', kind: 'listening', level: 'SL',
      label: '听力', labelEn: 'Listening (SL)',
      title: '校友回校：从篮球队员到消防员',
      textType: '校园广播 School radio',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.2 }, '刘磊': { pitch: 0.85 } },
      script: [
        ['主持人', '同学们好！今天的"校友回校"节目，我们请来了二〇一六届的校友刘磊。他现在是一名消防员。刘磊师兄，欢迎回来！'],
        ['刘磊', '谢谢！十年没回来了，学校变化真大，只有操场边的那棵大树没变。'],
        ['主持人', '你在学校的时候是什么样的学生？'],
        ['刘磊', '说实话，成绩一般，但是我很喜欢体育，是校篮球队的。那时候我也不知道以后要做什么。'],
        ['主持人', '后来为什么当了消防员？'],
        ['刘磊', '高二那年，我们家楼下的饭店着火了。我看见消防员一个一个冲进去，十几分钟就把火扑灭了，楼里没有一个人受伤。那天以后，我就想：我也要做这样的人。'],
        ['主持人', '消防员的工作是什么样的？'],
        ['刘磊', '很多人以为我们只救火，其实我们做的事情很多：救被困在电梯里的人，帮忘了带钥匙的老人开门，还会去学校和社区教大家怎么预防火灾。去年一年，我们队出警八百多次，真正的火灾只有一百多次。'],
        ['主持人', '这份工作最难的是什么？'],
        ['刘磊', '是随时准备着。我们二十四小时值班，吃饭吃到一半，警铃一响，一分钟之内就要出发。还有就是家人的担心，我妈妈到现在听到消防车的声音还会紧张。'],
        ['主持人', '最后，你想对学弟学妹们说什么？'],
        ['刘磊', '如果你现在还不知道自己想做什么，别着急。多看看身边的人，总有一天，你会遇到让你心动的事情。'],
        ['主持人', '谢谢师兄！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't2u3lsq1', type: 'short', q: '1. 刘磊现在做什么工作？', accept: ['消防员'], model: '消防员' },
            { id: 't2u3lsq2', type: 'short', q: '2. 刘磊多少年没回学校了？', accept: ['十年', '10年'], model: '十年' },
            { id: 't2u3lsq3', type: 'short', q: '3. 在学校的时候，刘磊是什么队的？', accept: ['篮球'], model: '校篮球队' }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't2u3lsq4', type: 'table', rows: [
            { label: '4. 刘磊想当消防员的原因', accept: ['饭店', '着火', '火'], model: '高二时看到消防员扑灭了楼下饭店的火，没有人受伤。' },
            { label: '5. 去年他们队一共出警多少次', accept: ['八百', '800'], model: '八百多次' },
            { label: '6. 其中真正的火灾有多少次', accept: ['一百', '100'], model: '一百多次' }
          ] }] },
        { instr: '根据听力片段的内容，选出最合适左边句子的结尾。', instrEn: 'Choose the best ending for each sentence.',
          questions: [{ id: 't2u3lsmatch', type: 'match',
            options: { A: '一分钟之内就要出发。', B: '听到消防车的声音还会紧张。', C: '你会遇到让你心动的事情。', D: '只负责救火。', E: '每天只工作八个小时。' },
            items: [
              { n: 7, stem: '警铃一响，消防员……', answer: 'A' },
              { n: 8, stem: '刘磊的妈妈到现在……', answer: 'B' },
              { n: 9, stem: '刘磊说，总有一天，……', answer: 'C' }
            ] }] }
      ]
    },

    // ---------------------------------------------------------------- Listening HL
    {
      id: 'listen-hl', kind: 'listening', level: 'HL',
      label: '听力', labelEn: 'Listening (HL)',
      title: '你敢写一份"失败简历"吗？',
      textType: '播客 Podcast',
      instructions: '你即将听到一个听力片段。请先阅读题目。你可以自由重复听力片段，在播放的过程中可以随时回答问题或记下讯息。请用中文回答问题。注意自己掌握好时间。',
      speakers: { '主持人': { pitch: 1.0 }, '苗苗': { pitch: 1.3 }, '郑教授': { pitch: 0.85 } },
      script: [
        ['主持人', '欢迎收听《成长课》。我们平时写简历，都写自己的成功。但有人提出，每个人还应该写一份"失败简历"，把失败的经历也记下来。今天我们请来了高三学生苗苗，还有研究教育心理学的郑教授。苗苗，听说你真的写了一份？'],
        ['苗苗', '对。老师布置这个作业的时候，我觉得很奇怪。可是写着写着，我发现我的失败比成功多多了：竞选班长落选了两次，申请交换生没被录取，学了三年钢琴，考级考了两次才过。'],
        ['主持人', '写完以后有什么感觉？'],
        ['苗苗', '一开始很难为情，好像在把自己的缺点给别人看。但写完以后，我反而轻松了。因为我发现，那些失败并没有毁掉我。比如落选班长以后，我去了学生会做宣传，现在我很喜欢做设计。'],
        ['郑教授', '苗苗说的正是"失败简历"的意义。我们在社交媒体上看到的，往往只是别人最好的一面，好像别人的人生都一帆风顺。这会让很多年轻人觉得，只有自己在失败。'],
        ['主持人', '所以写失败，是为了让大家看到真实的人生？'],
        ['郑教授', '对。另外，一个人怎么讲自己的故事，也会影响他怎么面对未来。如果你只把失败看成"我不行"，就很容易放弃；如果你把它看成"我学到了什么"，失败就成了故事的一部分，而不是结局。'],
        ['苗苗', '我现在每次失败，都会在旁边写一行字：这件事教会了我什么。'],
        ['郑教授', '这是一个很好的习惯。不过我也要提醒，写失败简历不是为了沉浸在痛苦里，更不是比谁更惨。它的目的是让我们更诚实，也更勇敢。'],
        ['主持人', '谢谢两位！']
      ],
      groups: [
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions based on the recording.',
          questions: [
            { id: 't2u3lhq1', type: 'short', q: '1. 什么是"失败简历"？', accept: ['失败的经历', '失败'], model: '把自己失败的经历记下来的简历。' },
            { id: 't2u3lhq2', type: 'short', q: '2. 苗苗为什么写了一份失败简历？', accept: ['老师', '作业'], model: '老师布置了这个作业。' },
            { id: 't2u3lhq3', type: 'short', q: '3. 苗苗有哪些失败的经历？写出两个。', parts: [
              { label: '(i)', accept: ['班长', '交换生', '钢琴', '考级'], model: '竞选班长落选了两次' },
              { label: '(ii)', accept: ['班长', '交换生', '钢琴', '考级'], model: '申请交换生没被录取 / 钢琴考级考了两次才过' }
            ] }
          ] },
        { instr: '根据听力片段的内容，填写下面的表格。', instrEn: 'Complete the table.',
          questions: [{ id: 't2u3lhq4', type: 'table', rows: [
            { label: '4. 苗苗刚开始写的时候的感觉', accept: ['难为情'], model: '很难为情' },
            { label: '5. 写完以后的感觉', accept: ['轻松'], model: '反而轻松了' },
            { label: '6. 班长落选以后，苗苗做了什么', accept: ['学生会', '宣传', '设计'], model: '去学生会做宣传，喜欢上了做设计' }
          ] }] },
        { instr: '根据听力片段的内容，回答下面的问题。', instrEn: 'Answer the questions.',
          questions: [
            { id: 't2u3lhq7', type: 'short', q: '7. 郑教授认为，社交媒体会让很多年轻人怎么想？', accept: ['只有自己在失败', '一帆风顺'], model: '觉得别人的人生都一帆风顺，只有自己在失败。' },
            { id: 't2u3lhq8', type: 'short', q: '8. 怎样看失败，才不容易放弃？', accept: ['学到了什么'], model: '把它看成"我学到了什么"。' },
            { id: 't2u3lhq9', type: 'short', q: '9. 苗苗现在有什么习惯？', accept: ['教会了我什么', '写一行字'], model: '每次失败，都在旁边写下"这件事教会了我什么"。' },
            { id: 't2u3lhq10', type: 'short', q: '10. 郑教授提醒，写失败简历不是为了什么？写出一点。', accept: ['痛苦', '惨'], model: '不是为了沉浸在痛苦里 / 不是比谁更惨' }
          ] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading SL
    {
      id: 'read-sl', kind: 'exam', level: 'SL',
      label: '阅读', labelEn: 'Reading (SL)',
      title: '八十二岁的"大学新生"',
      textType: '新闻报道 News report',
      lines: [
        '九月一日，市老年大学迎来了新学期。在三百多名新生里，八十二',
        '岁的周秀英奶奶特别显眼：她背着书包，第一个走进了国画班的教室。',
        '周奶奶年轻时在邮局工作，一直很喜欢画画，可是家里孩子多，工',
        '作又忙，根本没有时间。"那时候，能吃饱饭就不错了，哪有空画',
        '画？"退休以后，她又要帮着带孙子，画画的事就一直放着。',
        '今年春天，最小的孙女也上了大学。周奶奶说，她终于有了属于自',
        '己的时间。在孙女的帮助下，她在网上报了名，成了国画班年龄最',
        '大的学生。',
        '开学第一天，老师教大家画竹子。周奶奶的手有点儿抖，画了五六',
        '张才满意。下课以后，她把作品拍下来，发到了家里的微信群。孙',
        '女马上回复："奶奶，你比我画得好！"',
        '老年大学的校长说，这几年报名的人越来越多，热门的课一开放就',
        '被抢光。除了国画，书法、摄影、智能手机使用和合唱也很受欢迎。'
      ],
      groups: [
        { instr: '根据第1–2行，回答下面的问题。', instrEn: 'Using lines 1–2, answer the questions.',
          questions: [
            { id: 't2u3rsq1', type: 'short', q: '1. 周奶奶今年多大？', accept: ['八十二', '82'], model: '八十二岁' },
            { id: 't2u3rsq2', type: 'short', q: '2. 周奶奶上的是什么班？', accept: ['国画'], model: '国画班' },
            { id: 't2u3rsq3', type: 'short', q: '3. 第2行中哪个词的意思是"很容易被人看到，很引人注意"？', accept: ['显眼'], model: '显眼' }
          ] },
        { instr: '根据第3–8行，回答下面的问题。', instrEn: 'Using lines 3–8, answer the questions.',
          questions: [
            { id: 't2u3rsq4', type: 'table', rows: [
              { label: '4. 周奶奶年轻时没时间画画的原因', accept: ['孩子多', '工作', '忙'], model: '家里孩子多，工作又忙。' },
              { label: '5. 退休以后，她忙着做什么', accept: ['带孙子'], model: '帮着带孙子' }
            ] },
            { id: 't2u3rsq6', type: 'short', q: '6. 谁帮周奶奶在网上报了名？', accept: ['孙女'], model: '她的孙女' }
          ] },
        { instr: '根据第9–13行，判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'Lines 9–13: true or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't2u3rstf', type: 'tf', items: [
            { n: 7, stem: '开学第一天，周奶奶画的第一张就很满意。', answer: false, accept: ['五六张'], model: '周奶奶的手有点儿抖，画了五六张才满意。' },
            { n: 8, stem: '周奶奶把作品发到了家里的微信群。', answer: true, accept: ['微信群'], model: '她把作品拍下来，发到了家里的微信群。' },
            { n: 9, stem: '老年大学热门的课很容易报上。', answer: false, accept: ['抢光'], model: '热门的课一开放就被抢光。' },
            { n: 10, stem: '老年大学也有教用智能手机的课。', answer: true, accept: ['智能手机'], model: '书法、摄影、智能手机使用和合唱也很受欢迎。' }
          ] }] }
      ]
    },

    // ---------------------------------------------------------------- Exam reading HL
    {
      id: 'read-hl', kind: 'exam', level: 'HL',
      label: '阅读', labelEn: 'Reading (HL)',
      title: '你的人生故事，是谁写的？',
      textType: '专栏 Column',
      lines: [
        '打开社交媒体，每个人的生活好像都很精彩：有人在海边看日出，',
        '有人拿到了名校的录取通知书，有人在健身房练出了漂亮的肌肉。',
        '我们一边点赞，一边忍不住拿自己跟他们比，越比越觉得自己的生',
        '活平淡无奇。',
        '可是我们看到的，真的是别人的人生吗？一位写了二十年传记的作',
        '家说，写一个人的一生，最难的不是记录他成功的时刻，而是写出',
        '那些没有人看见的日子：失眠的夜晚、被拒绝的信、犹豫了很久才',
        '做出的决定。"正是这些日子，才让一个人成为他自己。"',
        '社交媒体上的故事却恰恰相反。它们往往只有"高光时刻"，没有过',
        '程。人们把这种经过挑选的自我展示叫做"人设"。人设本身并不',
        '一定是坏事，每个人都希望给别人留下好印象。问题在于，当我们',
        '把别人的人设当成真实的人生，又按照人设来要求自己的时候，我',
        '们就把写自己故事的笔，交给了别人。',
        '那么，怎样才能把笔拿回来？也许可以从一些小事做起：每天写几',
        '行只给自己看的日记，记下当天真实的心情；跟朋友聊天的时候，',
        '不只说好消息，也说说最近的烦恼。人生的故事不需要每一页都精',
        '彩，但每一页都应该是自己写的。'
      ],
      groups: [
        { instr: '根据第1–4行，回答下面的问题。', instrEn: 'Using lines 1–4, answer the questions.',
          questions: [
            { id: 't2u3rhq1', type: 'short', q: '1. 在社交媒体上，别人的生活看起来怎么样？', accept: ['精彩'], model: '好像都很精彩。' },
            { id: 't2u3rhq2', type: 'short', q: '2. 跟别人比以后，我们会觉得自己的生活怎么样？', accept: ['平淡无奇'], model: '平淡无奇' }
          ] },
        { instr: '根据第5–8行，回答下面的问题。', instrEn: 'Using lines 5–8, answer the questions.',
          questions: [
            { id: 't2u3rhq3', type: 'short', q: '3. 作家认为，写一个人的一生，最难的是什么？', accept: ['没有人看见的日子'], model: '写出那些没有人看见的日子。' },
            { id: 't2u3rhq4', type: 'short', q: '4. "没有人看见的日子"包括什么？写出两个例子。', parts: [
              { label: '(i)', accept: ['失眠', '被拒绝', '犹豫'], model: '失眠的夜晚' },
              { label: '(ii)', accept: ['失眠', '被拒绝', '犹豫'], model: '被拒绝的信 / 犹豫了很久才做出的决定' }
            ] }
          ] },
        { instr: '根据第9–13行，回答下面的问题。', instrEn: 'Using lines 9–13, answer the questions.',
          questions: [
            { id: 't2u3rhq5', type: 'short', q: '5. 社交媒体上的故事有什么特点？', accept: ['高光时刻', '没有过程'], model: '往往只有"高光时刻"，没有过程。' },
            { id: 't2u3rhq6', type: 'short', q: '6. 文中哪个词指"经过挑选的自我展示"？', accept: ['人设'], model: '人设' },
            { id: 't2u3rhq7', type: 'short', q: '7. 作者认为，什么时候我们就把写自己故事的笔交给了别人？', accept: ['当成真实', '要求自己'], model: '把别人的人设当成真实的人生，又按照人设来要求自己的时候。' }
          ] },
        { instr: '根据第14–17行，回答下面的问题。', instrEn: 'Using lines 14–17, answer the question.',
          questions: [{ id: 't2u3rhq8', type: 'short', q: '8. 作者建议怎样把笔拿回来？写出一种做法。', accept: ['日记', '烦恼', '好消息'], model: '每天写几行只给自己看的日记 / 聊天时也说说最近的烦恼' }] },
        { instr: '判断下面叙述的对错，并以文章内容说明理由。两个部分都答对才能得分。', instrEn: 'True or false? Justify. Both parts are needed to score.',
          questions: [{ id: 't2u3rhtf', type: 'tf', items: [
            { n: 9, stem: '作者认为人设一定是坏事。', answer: false, accept: ['并不一定是坏事', '不一定'], model: '人设本身并不一定是坏事。' },
            { n: 10, stem: '作者认为人生的每一页都应该很精彩。', answer: false, accept: ['不需要每一页都精彩', '不需要'], model: '人生的故事不需要每一页都精彩。' },
            { n: 11, stem: '作者认为人生的故事应该由自己来写。', answer: true, accept: ['自己写的'], model: '每一页都应该是自己写的。' }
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
          { id: 't2u3-w-sl-1', text: '请从下面的文本类型中选择一个，向十年后的自己介绍你现在的生活、烦恼和梦想。', types: ['信', '日记', '博客'] },
          { id: 't2u3-w-sl-2', text: '你身边有一个默默帮助别人的人（例如保安、清洁工、邻居）。请从下面的文本类型中选择一个，讲讲他/她的故事。', types: ['演讲', '博客', '帖子'] },
          { id: 't2u3-w-sl-3', text: '你经历过一次失败，但从中学到了很多。请从下面的文本类型中选择一个，记录这次经历。', types: ['日记', '博客', '邮件'] }
        ]
      },
      hl: {
        range: [540, 720],
        instr: '从下面的题目中任选一题作答。字数为540–720之间。',
        prompts: [
          { id: 't2u3-w-hl-1', text: '有人说："成功的故事比失败的故事更值得分享。"你同意吗？请从下面的文本类型中选择一个，发表你的看法。', types: ['演讲', '专栏', '辩论'] },
          { id: 't2u3-w-hl-2', text: '你家里有一位老人，他/她的人生经历很特别。请从下面的文本类型中选择一个，讲述他/她的故事，并谈谈你的感受。', types: ['博客', '专栏', '演讲'] },
          { id: 't2u3-w-hl-3', text: '社交媒体上的"人设"让年轻人更自信，还是更焦虑？请从下面的文本类型中选择一个，表达你的观点。', types: ['专栏', '辩论', '演讲'] }
        ]
      }
    },

    // ---------------------------------------------------------------- New characters
    { id: 'characters', kind: 'characters', level: 'SL/HL', label: '生字', labelEn: 'New characters', title: '生字 New characters' }
  ]
}
