// course/en-edu-3.js — Education for Chinese speakers, part 3: family education, school years, teacher–student–parent (edu11–edu13)
// Rows: words [en, ru, zh, emoji, note ru, note zh, rudeness]; sents [en, ru, zh]; talk [A|B, en, ru, zh]
const w = (en, zh, note) => [en, '', zh, '', '', note, 0];
const s = (en, zh) => [en, '', zh];
const d = (who, en, zh) => [who, en, '', zh];
const L = (id, en, zh, words, sents, talk) => ({ id, title: { en, ru: '', zh }, words, sents, talk });
export const UNITS = [
  {
    id: 'edu11', field: 'edu', level: 'B2', icon: '👪',
    title: { en: 'Family education and parenting', ru: '', zh: '家庭教育与教养方式' },
    tip: { ru: '', zh: '• authoritative（权威型）和 authoritarian（专制型）只差几个字母，意思却相反：前者温暖又有规则，后者只有规则。\n• parenting 是“做父母、教养孩子”这件事；upbringing 是一个人“从小受到的教养”。\n• 说 strict with somebody（对某人严格），不说 strict to。' },
    lessons: [
      L('edu11l1', 'Parenting styles', '教养方式', [
        w('parenting style', '教养方式', '固定搭配；研究里常说四种 parenting styles。'),
        w('authoritative', '权威型的（温暖而有规则）', '褒义：讲道理、有界限。重音在 -thor-。'),
        w('authoritarian', '专制型的（只有规则）', '贬义：要求服从，很少解释。别和 authoritative 混淆。'),
        w('permissive', '放任的，纵容的', '指很少说“不”的家长；名词是 permissiveness。'),
        w('nurturing', '关爱的，悉心养育的', '来自动词 nurture（养育）；a nurturing home 充满关爱的家。'),
        w('upbringing', '（从小受到的）教养', '指童年怎样被养大：a strict upbringing。不用复数。'),
      ], [
        s('Authoritative parents explain the reasons behind their rules.', '权威型 家长 会 解释 规则 背后 的 理由 。'),
        s('An authoritarian father expects obedience without questions.', '专制型 的 父亲 要求 孩子 服从 ， 不许 提问 。'),
        s('Her parents were permissive and rarely said no.', '她 的 父母 很 纵容 ， 很少 说 不 。'),
        s('He had a strict upbringing in a small town.', '他 在 一个 小镇 上 受到 严格 的 教养 长大 。'),
        s('Children do well in a warm and nurturing home.', '孩子 在 温暖 、 充满 关爱 的 家里 成长 得 很好 。'),
        s('Parenting styles differ from culture to culture.', '教养 方式 因 文化 而 异 。'),
      ], [
        d('A', 'Would you call your parents strict?', '你 觉得 你 父母 严格 吗 ？'),
        d('B', "Strict but warm. They always told us why.|Strict but warm. They always told us the reason.", '严格 但 温暖 。 他们 总是 告诉 我们 为什么 。'),
        d('A', 'So authoritative, not authoritarian.', '那 是 权威型 ， 不是 专制型 。'),
        d('B', 'Exactly. A few letters can change a childhood.', '没错 。 几个 字母 就 能 改变 一个 童年 。'),
      ]),
      L('edu11l2', 'Involvement and expectations', '参与和期望', [
        w('parental involvement', '家长参与', '学术常用语，常缩写为 PI；involvement in + 名词。'),
        w('expectation', '期望', '常用复数；have high expectations for somebody 对某人期望高。'),
        w('autonomy', '自主性，自主权', '形容词 autonomous；give a child autonomy 给孩子自主权。'),
        w('overprotective', '过度保护的', 'over- 表示“过分”；overprotective of + 人。'),
        w('helicopter parent', '“直升机”家长（过度盯着孩子）', '像直升机一样在孩子头顶盘旋的家长，口语里带批评意味。'),
        w('role model', '榜样', 'a role model for + 人；常说 a positive role model。'),
      ], [
        s('Parental involvement looks different in high school.', '到了 高中 ， 家长 参与 的 方式 就 不同 了 。'),
        s('My mother had high expectations for all of us.', '我 妈妈 对 我们 每个 人 都 期望 很高 。'),
        s('Teenagers need autonomy as well as support.', '青少年 既 需要 支持 ， 也 需要 自主 。'),
        s('He is a helicopter parent who emails the teacher every day.', '他 是 个 直升机 家长 ， 每天 都 给 老师 发 邮件 。'),
        s('Overprotective parents may slow a child\'s growth toward independence.', '过度 保护 的 家长 可能 会 延缓 孩子 的 独立 。'),
        s('Her older sister was her first role model.', '她 姐姐 是 她 的 第一个 榜样 。'),
      ], [
        d('A', 'Am I a helicopter parent?', '我 是 直升机 家长 吗 ？'),
        d('B', 'You called the school three times today.', '你 今天 给 学校 打 了 三次 电话 。'),
        d('A', 'I was worried about his lunch.', '我 担心 他 的 午饭 。'),
        d('B', "He's fifteen. He can find a sandwich.|He is fifteen. He can find a sandwich.", '他 十五 岁 了 ， 自己 能 找到 三明治 。'),
      ]),
      L('edu11l3', 'Discipline and habits at home', '规矩与习惯', [
        w('discipline', '管教；纪律', '动词和名词同形；self-discipline 自律。'),
        w('set boundaries', '设定界限', '固定搭配；set boundaries with + 人。'),
        w('reinforce', '强化，巩固', 'positive reinforcement 正强化：用奖励和表扬巩固好行为。'),
        w('sibling rivalry', '兄弟姐妹间的竞争', 'sibling 指兄弟或姐妹；rivalry 竞争、较劲。'),
        w('chore', '家务活', '常用复数 do chores；assign chores 分配家务。'),
        w('screen time', '屏幕时间', '看手机、电视、平板的时间；不可数。'),
      ], [
        s('Discipline works best when it is calm and consistent.', '管教 在 冷静 而 一贯 时 最 有效 。'),
        s('We set boundaries around phones at dinner.', '我们 给 吃饭 时 用 手机 定 了 界限 。'),
        s('Praise can reinforce good habits.', '表扬 能 强化 好 习惯 。'),
        s('Sibling rivalry is normal, even when it is loud.', '兄弟 姐妹 之间 较劲 很 正常 ， 哪怕 很 吵 。'),
        s('Each child has one chore on Saturday.', '每个 孩子 周六 都 有 一件 家务 。'),
        s('They limit screen time on school nights.', '上学 日 的 晚上 ， 他们 限制 屏幕 时间 。'),
      ], [
        d('A', 'How do you handle screen time?', '你们 怎么 处理 屏幕 时间 ？'),
        d('B', 'One hour, and the timer decides.', '一个 小时 ， 由 计时器 说了算 。'),
        d('A', "And they don't argue?|And they do not argue?", '他们 不 争辩 吗 ？'),
        d('B', "Oh, they argue. The timer doesn't care.|Oh, they argue. The timer does not care.", '哦 ， 会 争辩 。 可 计时器 不 在乎 。'),
      ]),
    ],
  },
  {
    id: 'edu12', field: 'edu', level: 'B2', icon: '🏫',
    title: { en: 'Primary, middle and high school', ru: '', zh: '小学、初中与高中' },
    tip: { ru: '', zh: '• 美国学制常用 K-12：kindergarten 到 12 年级。elementary school（小学）、middle school（初中）、high school（高中）；secondary school 是初中加高中。\n• 高中四年：freshman, sophomore, junior, senior。\n• 美国说 principal（校长）；private school 和 public school 分别是私立和公立。' },
    lessons: [
      L('edu12l1', 'Elementary school', '小学', [
        w('literacy', '读写能力', 'early literacy 早期读写；形容词 literate。'),
        w('numeracy', '计算能力', '和 literacy 成对出现：literacy and numeracy。'),
        w('homeroom teacher', '班主任', '美国中学里负责点名和班级事务的老师；小学常说 classroom teacher。'),
        w('recess', '课间休息（户外活动）', '美国小学在操场玩的那段时间；重音在前后都可以。'),
        w('read aloud', '朗读', '老师或家长读给孩子听；aloud 不能写成 allowed。'),
        w('developmental milestone', '发展里程碑', '孩子在某个年龄通常会做到的事，如走路、说句子。'),
      ], [
        s('Early literacy starts long before the first grade.', '早期 读写 在 一年级 之前 很久 就 开始 了 。'),
        s('Games are a good way to build numeracy.', '游戏 是 培养 计算 能力 的 好 办法 。'),
        s('The homeroom teacher takes attendance at eight.', '班主任 八点 点名 。'),
        s('Rain moved recess into the gym.', '因为 下雨 ， 课间 活动 改 到 体育馆 里 。'),
        s('She reads aloud to her class every afternoon.', '她 每天 下午 都 给 全班 朗读 。'),
        s('Children reach developmental milestones at different ages.', '孩子 达到 发展 里程碑 的 年龄 各 不 相同 。'),
      ], [
        d('A', 'What did you do at school today?', '你 今天 在 学校 做 了 什么 ？'),
        d('B', 'We had recess.', '我们 有 课间 活动 。'),
        d('A', 'And before recess?', '那 课间 之前 呢 ？'),
        d('B', 'We waited for recess.', '我们 在 等 课间 。'),
      ]),
      L('edu12l2', 'Middle school', '初中', [
        w('adolescence', '青春期', '人是 adolescent；early adolescence 青春期早期。'),
        w('peer pressure', '同伴压力', 'give in to peer pressure 屈服于同伴压力。'),
        w('school counselor', '学校辅导员', '负责情绪、学业和升学指导；旧称 guidance counselor。'),
        w('extracurricular', '课外的；课外活动', 'extracurricular activities，如社团、球队；口语常说 extracurriculars。'),
        w('detention', '（放学后）留校', 'get detention 被罚留校。'),
        w('cyberbullying', '网络霸凌', '在网上欺负人；bully 可以是动词，也可以指欺负人的人。'),
      ], [
        s('Early adolescence is hard on everyone in the house.', '青春期 早期 对 家里 每个 人 都 不 容易 。'),
        s('She gave in to peer pressure and skipped class.', '她 屈服 于 同伴 压力 ， 逃 了 课 。'),
        s('The school counselor listens before giving advice.', '学校 辅导员 先 听 ， 再 给 建议 。'),
        s('Extracurricular activities help shy students make friends.', '课外 活动 帮助 害羞 的 学生 交 朋友 。'),
        s('He got detention for sleeping in math class.', '他 因为 在 数学课 上 睡觉 被 罚 留校 。'),
        s('The school took the cyberbullying report seriously.', '学校 认真 对待 了 那份 网络 霸凌 报告 。'),
      ], [
        d('A', 'Why did you get detention?', '你 为什么 被 留校 ？'),
        d('B', 'I corrected the teacher.', '我 纠正 了 老师 。'),
        d('A', 'About what?', '纠正 什么 ？'),
        d('B', 'About when class should end.', '纠正 什么 时候 该 下课 。'),
      ]),
      L('edu12l3', 'High school', '高中', [
        w('graduation rate', '毕业率', '按时毕业的学生比例；反义是 dropout rate 辍学率。'),
        w('drop out', '辍学，退学', 'drop out of school；名词 dropout 指辍学的人。'),
        w('college readiness', '大学准备程度', '指学生是否具备上大学所需的能力。'),
        w('Advanced Placement', '大学先修课程（AP）', '高中开设的大学水平课程，考试通过可换学分。'),
        w('standardized test', '标准化考试', '所有人用同样的题目和评分，如 SAT。'),
        w('tracking', '按能力分班', '也叫 ability grouping；是否公平一直有争论。'),
      ], [
        s('The graduation rate rose for the third year in a row.', '毕业率 连续 第三 年 上升 。'),
        s('Students who feel connected are less likely to drop out.', '有 归属感 的 学生 更 不 容易 辍学 。'),
        s('College readiness is more than a test score.', '大学 准备 程度 不 只是 一个 考试 分数 。'),
        s('She took three Advanced Placement classes in her junior year.', '她 在 高中 第三 年 修 了 三门 大学 先修 课程 。'),
        s('Standardized tests do not measure curiosity.', '标准化 考试 测 不 出 好奇心 。'),
        s('Critics say that tracking widens the gap between students.', '批评者 说 按 能力 分班 会 拉大 学生 之间 的 差距 。'),
      ], [
        d('A', 'Is tracking fair?', '按 能力 分班 公平 吗 ？'),
        d('B', 'It depends on who gets the best teachers.', '要 看 最好 的 老师 教 谁 。'),
        d('A', 'And who usually does?', '通常 是 谁 呢 ？'),
        d('B', "That's my dissertation.|That is my dissertation.", '那 就是 我 的 博士 论文 。'),
      ]),
    ],
  },
  {
    id: 'edu13', field: 'edu', level: 'B2', icon: '🤝',
    title: { en: 'Teacher, student and parent', ru: '', zh: '老师、学生与家长' },
    tip: { ru: '', zh: '• rapport 末尾的 t 不发音，读作 /ræˈpɔːr/；build rapport with somebody 和某人建立融洽关系。\n• parent–teacher conference 是老师和某个孩子的家长单独谈，不是全班家长大会（那更像 back-to-school night）。\n• 谈问题时先说具体的事：He missed four assignments，不说 He is lazy。' },
    lessons: [
      L('edu13l1', 'Teacher and student', '师生关系', [
        w('rapport', '融洽的关系', 't 不发音；build / establish rapport with。'),
        w('engagement', '（学习）投入', 'student engagement：行为、情感、认知三方面的投入。'),
        w('classroom management', '课堂管理', '让课堂有序、让学生专心的一套办法。'),
        w('teacher burnout', '教师职业倦怠', 'burn out 是动词；burnout 是名词。'),
        w('high-achieving', '成绩优异的', '名词是 high achiever；反义 low-achieving / struggling。'),
        w('favoritism', '偏心', 'show favoritism 表现出偏心；也说 have a favorite。'),
      ], [
        s('Good teachers build rapport in the first week.', '好 老师 在 第一 周 就 建立 融洽 的 关系 。'),
        s('Engagement drops when lessons feel pointless.', '课程 让人 觉得 没 意义 时 ， 学习 投入 就 会 下降 。'),
        s('Classroom management is easier with clear routines.', '有 清楚 的 常规 ， 课堂 管理 就 更 容易 。'),
        s('Large classes add to teacher burnout.', '大班 教学 会 加重 教师 的 职业 倦怠 。'),
        s('High-achieving students need support too.', '成绩 优异 的 学生 也 需要 支持 。'),
        s('Students notice favoritism right away.', '学生 马上 就 能 察觉 到 偏心 。'),
      ], [
        d('A', 'How do you build rapport with thirty teenagers?', '你 怎么 和 三十 个 青少年 建立 融洽 关系 ？'),
        d('B', 'I learn their names and one odd fact about each.', '我 记住 他们 的 名字 ， 再 记 每个 人 一个 特别 的 小 细节 。'),
        d('A', 'And if that fails?', '要是 不 管用 呢 ？'),
        d('B', 'Then I bring snacks.', '那 我 就 带 零食 。'),
      ]),
      L('edu13l2', 'Teacher and parent', '家校沟通', [
        w('parent–teacher conference', '家长会谈（单独面谈）', '老师和某个孩子的家长约时间谈孩子的情况。'),
        w('PTA', '家长教师协会', 'Parent-Teacher Association 的缩写，逐个字母读。'),
        w('keep in the loop', '让（某人）随时知情', 'keep me in the loop 有进展随时告诉我。'),
        w('home–school partnership', '家校合作', '也说 family–school partnership。'),
        w('concern', '担忧，关切的事', 'raise a concern 提出担忧；比 problem 委婉。'),
        w('progress report', '（学期中）学习进展报告', '期中发的情况通知；期末的是 report card 成绩单。'),
      ], [
        s('The parent–teacher conference lasted fifteen minutes.', '那次 家长 会谈 持续 了 十五 分钟 。'),
        s('The PTA raised money for new library books.', '家长 教师 协会 为 图书馆 的 新书 筹款 。'),
        s('Please keep me in the loop about his reading.', '他 的 阅读 情况 请 随时 告诉 我 。'),
        s('A strong home–school partnership takes effort on both sides.', '良好 的 家校 合作 需要 双方 努力 。'),
        s('I would like to raise a concern about the schedule.|I\'d like to raise a concern about the schedule.', '关于 日程 安排 ， 我 想 提出 一点 担忧 。'),
        s('The progress report came home in his backpack, folded very small.', '学习 进展 报告 在 他 书包 里 带回家 ， 叠 得 很小 。'),
      ], [
        d('A', 'Thank you for coming. Liam is kind to everyone.', '谢谢 您 来 。 利亚姆 对 每个 人 都 很 友善 。'),
        d('B', "I'm glad. Is there a concern?|I am glad. Is there a concern?", '我 很 高兴 。 有 什么 让 您 担心 的 吗 ？'),
        d('A', 'He missed four assignments this month.', '他 这个 月 少 交 了 四次 作业 。'),
        d('B', 'He told me you had stopped giving them.', '他 跟 我 说 您 不再 布置 作业 了 。'),
      ]),
      L('edu13l3', 'Support and fairness', '支持与公平', [
        w('achievement gap', '学业差距', '不同群体学生之间成绩的差距；close / narrow the gap 缩小差距。'),
        w('socioeconomic status', '社会经济地位', '缩写 SES：收入、受教育程度和职业。'),
        w('under-resourced', '资源不足的', '比 poor school 更委婉、更准确。'),
        w('early intervention', '早期干预', '问题刚出现时就提供帮助。'),
        w('special education', '特殊教育', '口语缩写 special ed；学生的计划叫 IEP。'),
        w('rural', '农村的', '反义 urban 城市的；suburban 郊区的。'),
      ], [
        s('The district wants to close the achievement gap.', '学区 想要 缩小 学业 差距 。'),
        s('Socioeconomic status affects which books are at home.', '社会 经济 地位 会 影响 家里 有 哪些 书 。'),
        s('Under-resourced schools lose teachers faster.', '资源 不足 的 学校 老师 流失 得 更快 。'),
        s('Early intervention can prevent years of struggle.', '早期 干预 可以 避免 多年 的 吃力 。'),
        s('She trained as a special education teacher.', '她 接受 过 特殊 教育 教师 的 培训 。'),
        s('Rural schools often depend on one or two young teachers.', '农村 学校 常常 依靠 一 两位 年轻 老师 。'),
      ], [
        d('A', 'Why do you study rural schools?', '你 为什么 研究 农村 学校 ？'),
        d('B', 'Because they keep losing their best teachers.', '因为 它们 不断 失去 最好 的 老师 。'),
        d('A', 'Can research change that?', '研究 能 改变 这 一点 吗 ？'),
        d('B', 'It can at least make people count them.', '至少 能 让 人们 去 数 一数 。'),
      ]),
    ],
  },
];
