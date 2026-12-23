// course/en-favor-1.js — returning kindness (gp13); getting ready, lack of sleep, rehearsing and giving a talk (gp14, gp15) (talk)
// Rows: words [en, ru, zh, emoji, note ru, note zh, rudeness, mark]; sents [en, ru, zh]; talk [A|B, en, ru, zh]
const w = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0];
const v = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'pv'];
const f = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'set'];
export const UNITS = [
  {
    id: 'gp13', field: 'talk', level: 'B2', icon: '🎁',
    title: { en: 'Reciprocate: returning kindness', ru: 'Reciprocate: отплатить добром', zh: 'reciprocate：礼尚往来' },
    tip: {
      ru: '• Reciprocate — ответить тем же. После него сразу предмет или ничего: reciprocate your kindness, I\'d like to reciprocate. Не говорят reciprocate to you.\n• В разговоре проще: I have to return the favor. / I owe you one.\n• Make it up to someone — загладить вину, а return the favor — отблагодарить.\n• Go out of your way — сделать больше, чем просили.\n• The feeling is mutual — взаимно (и о симпатии, и о неприязни).',
      zh: '• reciprocate：以同样的方式回报。后面直接跟宾语，或什么都不加：reciprocate your kindness, I\'d like to reciprocate。不说 reciprocate to you。\n• 口语更简单：I have to return the favor. / I owe you one.\n• make it up to someone 是弥补过错，return the favor 是还人情。\n• go out of your way：特意费心去做。\n• The feeling is mutual：彼此彼此（喜欢或讨厌都行）。',
    },
    lessons: [
      {
        id: 'gp13l1', title: { en: 'Now it\'s my turn', ru: 'Теперь моя очередь', zh: '这次轮到我' },
        words: [
          f('I\'d like to reciprocate', 'я хочу ответить тем же', '我想回报你', '🎁', 'Вежливо, чуть официально. Не добавляй to you: reciprocate your kindness.', '礼貌、略正式。不要加 to you：reciprocate your kindness。'),
          f('return the favor', 'ответить услугой на услугу', '还人情，回报', '🔁', 'Самый обычный способ сказать «отплатить тем же». Бывает и с иронией — о мести.', '最常用的“回报”说法。也可反讽，指报复。'),
          f('make it up to', 'загладить вину перед', '补偿（某人）', '💐', 'Когда подвёл человека: I\'ll make it up to you.', '让人失望以后说：I\'ll make it up to you。'),
          f('go out of your way', 'специально постараться (ради кого-то)', '特意，不怕麻烦', '🛣️', 'Go out of your way TO help. Your меняется: she went out of HER way.', 'go out of your way TO help。your 要变：she went out of HER way。'),
          w('mutual', 'взаимный', '相互的', '🤝', 'The feeling is mutual — взаимно. A mutual friend — общий друг.', 'The feeling is mutual 彼此彼此。a mutual friend 共同的朋友。'),
          f('the least I can do', 'это самое малое, что я могу сделать', '这是我起码能做的', '', 'Ответ на «не стоило»: It\'s the least I can do.', '别人说“不用客气”时回答：It\'s the least I can do。'),
        ],
        sents: [
          ["You cooked last time, so I'd like to reciprocate.|You cooked last time, so I would like to reciprocate.", 'В прошлый раз готовил ты, и я хочу ответить тем же.', '上次 是 你 做饭 ， 所以 我 想 回报 你 。'],
          ['Thanks for driving me. I will return the favor.', 'Спасибо, что подвёз. Я отвечу тем же.', '谢谢 你 开车 送 我 ， 我 会 还 这个 人情 。'],
          ["I forgot your birthday, but I'll make it up to you.|I forgot your birthday, but I will make it up to you.", 'Я забыл про твой день рождения, но я это исправлю.', '我 忘 了 你 的 生日 ， 但 我 会 补偿 你 的 。'],
          ['She went out of her way to find us a hotel.', 'Она очень постаралась, чтобы найти нам гостиницу.', '她 特意 费心 帮 我们 找 酒店 。'],
          ['He respects her, and the feeling is mutual.', 'Он уважает её, и это взаимно.', '他 尊重 她 ， 她 也 一样 尊重 他 。'],
          ['Let me pay for lunch. It is the least I can do.', 'Давай я заплачу за обед. Это самое малое, что я могу сделать.', '午饭 让 我 来 付 吧 ， 这 是 我 起码 能 做 的 。'],
        ],
        talk: [
          ['A', 'You fixed my car! Oh, now I have to reciprocate.', 'Ты починил мне машину! Ох, теперь я должен отплатить тем же.', '你 修好 了 我 的 车 ！ 哎呀 ， 现在 我 得 回报 你 了 。'],
          ['B', "You don't have to.|You do not have to.", 'Не обязательно.', '不用 啦 。'],
          ['A', "It's the least I can do. I'll sing at your wedding.|It is the least I can do. I will sing at your wedding.", 'Это самое малое, что я могу. Спою на твоей свадьбе.', '这 是 我 起码 能 做 的 。 我 在 你 婚礼 上 唱歌 。'],
          ['B', "Really, you don't have to.|Really, you do not have to.", 'Правда, не надо.', '真的 不用 。'],
        ],
        grammar: [
          ['I would like to reciprocate ___ kindness.', 'your', ['to your', 'for you'], 'Reciprocate + сразу предмет, без to и for.', 'reciprocate 后面直接跟宾语，不加 to 或 for。'],
          ['He went out of his way ___ us feel welcome.', 'to make', ['making', 'make'], 'Go out of your way + to + глагол.', 'go out of your way 后面用 to 加动词。'],
        ],
        pick: [
          ['Коллега подменил вас на смене. В следующий раз вы подмените его.', '同事替你值了班，下次你替他。', "I'll return the favor.", ["I'll make it mutual.", "I'll go out of his way."], 'Ответить услугой — return the favor.', '还人情：return the favor。'],
          ['Вы опоздали на ужин и чувствуете вину перед женой.', '你吃饭迟到了，对妻子很内疚。', "I'll make it up to you.", ["I'll reciprocate it up to you.", "I'll return you the lateness."], 'Загладить вину — make it up to.', '补偿：make it up to。'],
        ],
        fix: [['Your family was so kind, and now I want to return the service.', 'service', 'favor', 'Устойчивое выражение: return the FAVOR.', '固定说法：return the FAVOR。']],
      },
      {
        id: 'gp13l2', title: { en: 'Thanks and good manners', ru: 'Благодарность и такт', zh: '感谢与礼貌' },
        words: [
          f('feel obliged to', 'чувствовать себя обязанным', '觉得有义务', '', 'Делаю из чувства долга, не по желанию: Don\'t feel obliged to stay.', '出于义务而不是愿意：Don\'t feel obliged to stay。'),
          v('impose on', 'обременять, злоупотреблять (добротой)', '麻烦，打扰（某人）', '', 'Вежливо в гостях: I don\'t want to impose.', '做客时的客气话：I don\'t want to impose。'),
          f('a kind gesture', 'добрый жест', '善意的举动', '💝', 'Маленький поступок из доброты. Gesture читается с «дж».', '出于好意的小事。gesture 的 g 读 /dʒ/。'),
          f('pay it forward', 'передать добро дальше', '把善意传下去', '➡️', 'Помочь не тому, кто помог тебе, а следующему.', '不是还给帮你的人，而是去帮下一个人。'),
          w('hospitality', 'гостеприимство', '热情款待', '🏡', 'Thank you for your hospitality — в конце визита.', '告别时说：Thank you for your hospitality。'),
          f('be indebted to', 'быть в долгу перед (за помощь)', '感激，欠（某人）人情', '', 'Официально, о благодарности. Буква b не читается: /ɪnˈdetɪd/.', '正式，表示感激。b 不发音：/ɪnˈdetɪd/。'),
        ],
        sents: [
          ['Please stay for dinner, but do not feel obliged to.', 'Оставайся на ужин, но не чувствуй себя обязанным.', '请 留下 吃 晚饭 ， 但 别 觉得 非 留 不可 。'],
          ["We don't want to impose on you for another night.|We do not want to impose on you for another night.", 'Мы не хотим обременять вас ещё одну ночь.', '我们 不想 再 打扰 你们 一 晚 。'],
          ['Leaving soup at her door was a kind gesture.', 'Оставить суп у её двери — это был добрый жест.', '把 汤 放在 她 家门口 是 个 善意 的 举动 。'],
          ['A stranger paid for my coffee, so I paid it forward.', 'Незнакомец заплатил за мой кофе, и я сделал то же для другого.', '一 个 陌生人 帮 我 付 了 咖啡 钱 ， 我 就 也 帮 了 别人 。'],
          ['Thank you for your hospitality.', 'Спасибо за гостеприимство.', '感谢 您 的 热情 款待 。'],
          ['I am deeply indebted to my first teacher.', 'Я в большом долгу перед моей первой учительницей.', '我 非常 感激 我 的 第一 位 老师 。'],
        ],
        talk: [
          ['A', 'Stay another night!', 'Останьтесь ещё на ночь!', '再 住 一 晚 吧 ！'],
          ['B', "We don't want to impose.|We do not want to impose.", 'Мы не хотим вас обременять.', '我们 不想 打扰 你们 。'],
          ['A', 'You are not imposing at all.', 'Вы совсем не в тягость.', '一点 也 不 打扰 。'],
          ['B', 'Great. We already unpacked.', 'Отлично. Мы уже разобрали вещи.', '太 好 了 ， 我们 已经 把 行李 打开 了 。'],
        ],
        pick: [
          ['Вас зовут остаться на ужин, но вы боитесь быть в тягость.', '主人留你吃饭，你怕给人添麻烦。', "I don't want to impose.", ["I don't want to pay it forward.", "I don't want your hospitality."], 'Быть в тягость — impose.', '打扰、添麻烦：impose。'],
          ['Вам помогли, и вы помогли следующему незнакомцу.', '有人帮了你，你又去帮另一个陌生人。', 'I paid it forward.', ['I imposed on him.', 'I felt obliged by him.'], 'Передать добро дальше — pay it forward.', '传递善意：pay it forward。'],
        ],
        fix: [['I am deeply indebted for my parents, who raised five children.', 'for', 'to', 'В долгу перед кем-то — indebted TO.', '感激某人是 indebted TO。']],
      },
      {
        id: 'gp13l3', title: { en: 'When it is not mutual', ru: 'Когда это не взаимно', zh: '单方面付出' },
        words: [
          w('one-sided', 'односторонний', '单方面的', '⚖️', 'О дружбе, споре, матче: a one-sided friendship.', '说友谊、争论、比赛：a one-sided friendship。'),
          v('mooch off', 'жить за чужой счёт, клянчить', '蹭（吃喝）', '🍟', 'Разговорно и с упрёком: mooch off your friends.', '口语，带批评：mooch off your friends。'),
          f('keep score', 'считать, кто кому сколько должен', '斤斤计较（谁欠谁）', '📝', 'В игре — вести счёт; в отношениях — считаться.', '比赛中是记分；关系里是计较得失。'),
          f('call in a favor', 'попросить вернуть услугу', '请人还人情', '📞', 'Ты когда-то помог, теперь просишь в ответ.', '你以前帮过他，现在请他帮忙。'),
          f('no strings attached', 'без всяких условий', '没有附加条件', '🧵', 'О подарке или помощи: ничего не прошу взамен. Ещё — об отношениях без обязательств.', '礼物、帮助不求回报；也指没有承诺的关系。'),
          f('take advantage of', 'пользоваться (чьей-то добротой); использовать', '占便宜；利用', '', 'О человеке — плохо: He took advantage of her kindness. О возможности — хорошо.', '对人是坏事：He took advantage of her kindness；对机会是好事。'),
        ],
        sents: [
          ['The friendship felt one-sided, so I stopped calling.', 'Дружба казалась односторонней, и я перестал звонить.', '这 段 友谊 像 是 单方面 的 ， 我 就 不再 打 电话 了 。'],
          ['He is 35 and still mooches off his parents.', 'Ему 35, а он всё сидит на шее у родителей.', '他 三十五 岁 了 还 在 啃老 。'],
          ['Good friends do not keep score.', 'Хорошие друзья не считаются.', '好 朋友 不会 斤斤计较 。'],
          ['I called in a favor and got us two tickets.', 'Я попросил вернуть услугу и достал нам два билета.', '我 请 人 还 了 个 人情 ， 弄 到 两 张 票 。'],
          ['She lent me the car, no strings attached.', 'Она одолжила мне машину без всяких условий.', '她 把 车 借 给 我 ， 没有 任何 条件 。'],
          ['Do not let them take advantage of you.', 'Не давай им пользоваться тобой.', '别 让 他们 占 你 的 便宜 。'],
        ],
        talk: [
          ['A', 'Here is a free cake, no strings attached.', 'Вот бесплатный торт, без всяких условий.', '送 你 一 个 蛋糕 ， 没有 附加 条件 。'],
          ['B', 'Really? What do you want?', 'Правда? Что тебе нужно?', '真的 ？ 你 想要 什么 ？'],
          ['A', "Nothing! We don't keep score, do we?|Nothing! We do not keep score, do we?", 'Ничего! Мы же не считаемся?', '没什么 ！ 我们 又 不 计较 ， 对 吧 ？'],
          ['B', 'You want me to help you move again.', 'Ты хочешь, чтобы я опять помог с переездом.', '你 是 想 让 我 再 帮 你 搬家 。'],
        ],
        pick: [
          ['Сосед каждый день ест вашу еду и никогда не платит.', '室友每天吃你的东西，从不付钱。', 'He mooches off me.', ['He keeps score with me.', 'He pays it forward to me.'], 'Жить за чужой счёт — mooch off.', '蹭吃蹭喝：mooch off。'],
          ['Вы дарите вещь и ничего не просите взамен.', '你送东西，不求回报。', 'No strings attached.', ['No favors called in.', 'No score kept attached.'], 'Без условий — no strings attached.', '没有附加条件：no strings attached。'],
        ],
        fix: [['Some landlords take advantage from students who are new in town.', 'from', 'of', 'Пользоваться кем-то — take advantage OF.', '固定搭配：take advantage OF。']],
      },
    ],
  },
  {
    id: 'gp14', field: 'talk', level: 'B2', icon: '😴',
    title: { en: 'I need to prepare, but I didn\'t sleep', ru: 'Надо подготовиться, а я не выспался', zh: '要准备，可我没睡好' },
    tip: {
      ru: '• Prepare — готовить, prepare FOR — готовиться к: I need to prepare for my talk.\n• Prep — то же, но короче и разговорнее: I have to prep for class.\n• «Я не выспался» — I didn\'t get enough sleep. Дословное I didn\'t sleep out — ошибка.\n• I slept badly — плохо спал, I couldn\'t sleep — не мог уснуть, I overslept — проспал.\n• Be all set — всё готово: Are you all set? — I\'m all set.',
      zh: '• prepare 是准备某物，prepare FOR 是为……做准备：I need to prepare for my talk。\n• prep 意思相同，更短更口语：I have to prep for class。\n• “我没睡够”是 I didn\'t get enough sleep。\n• I slept badly 睡得不好，I couldn\'t sleep 睡不着，I overslept 睡过头。\n• be all set 都准备好了：Are you all set? — I\'m all set。',
    },
    lessons: [
      {
        id: 'gp14l1', title: { en: 'Getting ready', ru: 'Подготовка', zh: '做准备' },
        words: [
          f('I need to prepare for', 'мне нужно подготовиться к', '我需要为……做准备', '📋', 'Без for — готовить что-то: prepare a report, prepare dinner.', '不加 for 是准备某物：prepare a report, prepare dinner。'),
          f('prep for', 'готовиться к (разг.)', '为……做准备（口语）', '', 'Короткое prepare. Meal prep — готовка впрок.', 'prepare 的口语说法。meal prep 是提前备餐。'),
          v('gear up for', 'настраиваться и готовиться к', '为……做好准备', '⚙️', 'К чему-то большому: gear up for the season.', '为大事做准备：gear up for the season。'),
          f('brace yourself', 'приготовься (к неприятному)', '做好心理准备', '😬', 'Перед плохой новостью или ударом: Brace yourself!', '坏消息或冲击之前说：Brace yourself!'),
          f('be all set', 'быть полностью готовым', '全都准备好了', '✅', 'В кафе I\'m all set — «спасибо, больше ничего не нужно».', '在餐厅说 I\'m all set 是“不用了，谢谢”。'),
          w('procrastinate', 'откладывать дела на потом', '拖延', '🐌', 'Существительное: procrastination. Разговорно — put things off.', '名词 procrastination。口语说 put things off。'),
        ],
        sents: [
          ['I need to prepare for tomorrow\'s interview.', 'Мне нужно подготовиться к завтрашнему собеседованию.', '我 需要 为 明天 的 面试 做 准备 。'],
          ['She is prepping for her first class.', 'Она готовится к своему первому занятию.', '她 在 为 第一 堂 课 做 准备 。'],
          ['Stores are gearing up for the holidays.', 'Магазины готовятся к праздникам.', '商店 正在 为 节日 做 准备 。'],
          ['Brace yourself, the water is freezing.', 'Приготовься, вода ледяная.', '做好 准备 ， 水 冰冷 冰冷 的 。'],
          ['The bags are packed, and we are all set.', 'Сумки собраны, мы полностью готовы.', '行李 收拾 好 了 ， 我们 都 准备 好 了 。'],
          ['I procrastinated until the last night.', 'Я откладывал до последней ночи.', '我 一直 拖 到 最后 一 晚 。'],
        ],
        talk: [
          ['A', 'Are you all set for the exam?', 'Ты готов к экзамену?', '考试 你 都 准备 好 了 吗 ？'],
          ['B', 'I prepped all day.', 'Я весь день готовился.', '我 准备 了 一 整天 。'],
          ['A', 'What did you study?', 'Что ты учил?', '你 复习 了 什么 ？'],
          ['B', 'I made a very beautiful study plan.', 'Я составил очень красивый план занятий.', '我 做 了 一 份 很 漂亮 的 学习 计划 。'],
        ],
        grammar: [['I have to prepare ___ my defense.', 'for', ['to', 'at'], 'Готовиться к чему-то — prepare FOR.', '为……做准备：prepare FOR。']],
        pick: [
          ['Вы сейчас сообщите другу плохую новость.', '你要告诉朋友一个坏消息。', 'Brace yourself.', ['Gear yourself.', 'Procrastinate yourself.'], 'Приготовься к неприятному — brace yourself.', '做好心理准备：brace yourself。'],
          ['Официант спрашивает, нужно ли ещё что-нибудь. Вам ничего не нужно.', '服务员问还要什么，你什么都不要了。', "I'm all set, thanks.", ["I'm geared up, thanks.", "I'm braced, thanks."], 'Больше ничего не нужно — I\'m all set.', '不用了，谢谢：I\'m all set。'],
        ],
        fix: [['We are gearing out for the big move in June.', 'out', 'up', 'Готовиться — gear UP for.', '做准备是 gear UP for。']],
      },
      {
        id: 'gp14l2', title: { en: 'I didn\'t get enough sleep', ru: 'Я не выспался', zh: '我没睡够' },
        words: [
          f('not get enough sleep', 'не высыпаться', '睡眠不足，没睡够', '🥱', '«Я не выспался» — I didn\'t get enough sleep.', '“我没睡够”：I didn\'t get enough sleep。'),
          w('sleep-deprived', 'невыспавшийся, лишённый сна', '睡眠不足的', '', 'Когда не хватает сна долго: sleep-deprived parents.', '长期缺觉：sleep-deprived parents。'),
          f('toss and turn', 'ворочаться всю ночь', '翻来覆去睡不着', '🛏️', 'I tossed and turned all night.', 'I tossed and turned all night。'),
          f('pull an all-nighter', 'не спать всю ночь (работая, учась)', '熬通宵', '🌙', 'Ради дела: перед экзаменом, сдачей. Просто не спал — I was up all night.', '为了学习或工作。只是没睡是 I was up all night。'),
          w('groggy', 'вялый, сонный (после сна)', '昏昏沉沉的', '', 'Сразу после пробуждения или от лекарства.', '刚醒或吃药后的状态。'),
          w('drained', 'выжатый, без сил', '精疲力尽的', '🪫', 'Сил нет, как у севшей батарейки. Бывает и от разговоров.', '像没电的电池；也可以是心累。'),
        ],
        sents: [
          ["I didn't get enough sleep last night.|I did not get enough sleep last night.", 'Я сегодня не выспался.', '我 昨晚 没 睡够 。'],
          ['Sleep-deprived drivers make more mistakes.', 'Невыспавшиеся водители чаще ошибаются.', '睡眠 不足 的 司机 更 容易 出错 。'],
          ['He tossed and turned until three.', 'Он ворочался до трёх.', '他 翻来覆去 ， 到 三点 才 睡着 。'],
          ['We pulled an all-nighter to finish the poster.', 'Мы не спали всю ночь, чтобы закончить постер.', '为了 做完 海报 ， 我们 熬 了 个 通宵 。'],
          ['The cold medicine made me groggy.', 'От лекарства от простуды я стал вялым.', '感冒药 让 我 昏昏沉沉 的 。'],
          ['After three meetings I felt completely drained.', 'После трёх совещаний я был как выжатый лимон.', '开 完 三 个 会 ， 我 觉得 精疲力尽 。'],
        ],
        talk: [
          ['A', 'You look drained.', 'Ты выглядишь выжатым.', '你 看起来 精疲力尽 。'],
          ['B', "I didn't get enough sleep.|I did not get enough sleep.", 'Я не выспался.', '我 没 睡够 。'],
          ['A', 'Did you pull an all-nighter?', 'Всю ночь работал?', '你 熬夜 工作 了 ？'],
          ['B', 'No, I read about how to sleep better.', 'Нет, читал, как лучше спать.', '没有 ， 我 在 看 怎样 睡得 更 好 。'],
        ],
        pick: [
          ['Утром вы сонный: спали только четыре часа.', '早上你很困，只睡了四个小时。', "I didn't get enough sleep.", ["I didn't sleep out.", "I didn't take enough dreams."], 'Не выспаться — not get enough sleep.', '没睡够：not get enough sleep。'],
          ['Вы лежали в постели и никак не могли уснуть.', '你躺在床上怎么也睡不着。', 'I tossed and turned all night.', ['I overslept all night.', 'I pulled the night over.'], 'Ворочаться без сна — toss and turn.', '翻来覆去：toss and turn。'],
        ],
        fix: [['The students made an all-nighter before the final exam.', 'made', 'pulled', 'Устойчивое выражение: PULL an all-nighter.', '固定说法：PULL an all-nighter。']],
      },
    ],
  },
  {
    id: 'gp15', field: 'talk', level: 'B2', icon: '🎤',
    title: { en: 'Let\'s rehearse our presentation', ru: 'Давай отрепетируем выступление', zh: '排练我们的演讲' },
    tip: {
      ru: '• Practice — тренироваться вообще, после него -ing: practice speaking. Rehearse — репетировать конкретное выступление.\n• Нам нужно порепетировать — We need to rehearse. / Let\'s do a run-through.\n• Dry run — пробный прогон целиком, как будто всё по-настоящему.\n• My mind went blank — всё вылетело из головы. Stage fright — страх сцены.\n• Practice в американском английском пишется с c и как глагол.',
      zh: '• practice 是一般的练习，后面用 -ing：practice speaking。rehearse 是排练某次具体的演出或演讲。\n• 我们需要排练：We need to rehearse. / Let\'s do a run-through.\n• dry run：完整试一遍，像真的一样。\n• My mind went blank 脑子一片空白。stage fright 怯场。\n• 美式英语中 practice 作动词也写 c。',
    },
    lessons: [
      {
        id: 'gp15l1', title: { en: 'Rehearsing', ru: 'Репетиция', zh: '排练' },
        words: [
          w('rehearse', 'репетировать', '排练', '🎭', 'Rehearse a talk, a play, a speech. Существительное: rehearsal.', 'rehearse a talk, a play, a speech。名词 rehearsal。'),
          f('do a run-through', 'прогнать целиком', '从头到尾过一遍', '▶️', 'Быстро от начала до конца. Глагол: run through the slides.', '从头到尾快速走一遍。动词：run through the slides。'),
          f('a dry run', 'пробный прогон', '预演，试运行', '🧪', 'Всё как в настоящий день, но без зрителей.', '和正式时一样，只是没有观众。'),
          w('polish', 'довести до блеска, отшлифовать', '润色，打磨', '✨', 'Текст, слайды, выступление. С большой буквы Polish — польский.', '文章、幻灯片、演讲。大写 Polish 是波兰的。'),
          f('from memory', 'по памяти', '凭记忆', '🧠', 'Без бумажки: give the talk from memory.', '不看稿：give the talk from memory。'),
          f('time yourself', 'засечь себе время', '给自己计时', '⏱️', 'Чтобы уложиться в 10 минут. Go over time — выйти за время.', '确保控制在十分钟内。go over time 是超时。'),
        ],
        sents: [
          ['We need to rehearse our presentation together.', 'Нам нужно вместе отрепетировать наше выступление.', '我们 需要 一起 排练 我们 的 演讲 。'],
          ["Let's do a run-through before lunch.|Let us do a run-through before lunch.", 'Давай прогоним всё до обеда.', '我们 午饭 前 从头到尾 过 一遍 吧 。'],
          ['The dry run showed that the video was too long.', 'Пробный прогон показал, что видео слишком длинное.', '预演 发现 视频 太 长 了 。'],
          ['I still have to polish the last two slides.', 'Мне ещё надо довести до ума два последних слайда.', '我 还要 打磨 最后 两 张 幻灯片 。'],
          ['She gave the whole speech from memory.', 'Всю речь она произнесла по памяти.', '她 凭 记忆 讲完 了 整个 演讲 。'],
          ['Time yourself, because we only have ten minutes.', 'Засеки время, ведь у нас только десять минут.', '给 自己 计时 ， 因为 我们 只有 十 分钟 。'],
        ],
        talk: [
          ['A', 'We need to practice and rehearse our talk.', 'Нам нужно потренироваться и отрепетировать доклад.', '我们 需要 练习 ， 排练 一下 演讲 。'],
          ['B', 'Did you time yourself?', 'Ты засекал время?', '你 给 自己 计时 了 吗 ？'],
          ['A', 'Yes, forty minutes.', 'Да, сорок минут.', '计 了 ， 四十 分钟 。'],
          ['B', 'We have five. Start cutting.', 'У нас пять. Начинай сокращать.', '我们 只有 五 分钟 。 开始 精简 吧 。'],
        ],
        grammar: [['We should practice ___ questions from the audience.', 'answering', ['to answer', 'answer'], 'После practice — -ing.', 'practice 后面用 -ing。']],
        pick: [
          ['Завтра выступление. Предложите напарнику отрепетировать.', '明天要演讲，请搭档一起排练。', "Let's rehearse it once more.", ["Let's rehearsal it once more.", "Let's repeat us once more."], 'Репетировать — rehearse. Rehearsal — существительное.', '排练是 rehearse；rehearsal 是名词。'],
          ['Она рассказала всё без бумажки.', '她没看稿就全讲完了。', 'She spoke from memory.', ['She spoke by a dry run.', 'She spoke on time herself.'], 'По памяти — from memory.', '凭记忆：from memory。'],
        ],
        fix: [['The actors have been rehearsal the last scene all week.', 'rehearsal', 'rehearsing', 'Нужен глагол: have been rehearsING.', '这里要用动词：have been rehearsING。']],
      },
      {
        id: 'gp15l2', title: { en: 'On stage', ru: 'На сцене', zh: '台上' },
        words: [
          f('stage fright', 'страх сцены', '怯场', '😰', 'I get stage fright — я боюсь выступать.', 'I get stage fright 我会怯场。'),
          f('go blank', 'всё забыть, отключиться (о памяти)', '（脑子）一片空白', '⬜', 'My mind went blank — всё вылетело из головы.', 'My mind went blank 脑子一片空白。'),
          w('improvise', 'импровизировать', '即兴发挥', '🎷', 'Нейтральнее, чем wing it.', '比 wing it 更中性。'),
          f('make eye contact', 'смотреть в глаза, держать контакт', '进行眼神交流', '👁️', 'Make eye contact WITH the audience.', 'make eye contact WITH the audience。'),
          f('get the point across', 'донести мысль', '把意思讲清楚', '💡', 'Чтобы тебя поняли. Point — главная мысль.', '让别人听懂。point 是重点。'),
          v('hand over to', 'передать слово', '把（话筒）交给', '🎙️', 'Выступая вдвоём: I\'ll hand over to Mia.', '两人演讲时：I\'ll hand over to Mia。'),
        ],
        sents: [
          ['Even famous singers get stage fright.', 'Даже у знаменитых певцов бывает страх сцены.', '连 著名 歌手 也 会 怯场 。'],
          ['He asked a simple question, and my mind went blank.', 'Он задал простой вопрос, и у меня всё вылетело из головы.', '他 问 了 个 简单 的 问题 ， 我 脑子 一片空白 。'],
          ['The projector died, so we had to improvise.', 'Проектор сломался, и пришлось импровизировать.', '投影仪 坏 了 ， 我们 只好 即兴 发挥 。'],
          ['Make eye contact with people in the back row.', 'Смотрите в глаза и тем, кто в последнем ряду.', '也 要 和 后排 的 人 进行 眼神 交流 。'],
          ['One good picture can get the point across.', 'Одна хорошая картинка может донести мысль.', '一 张 好 图 就 能 把 意思 讲清楚 。'],
          ['Now I will hand over to my colleague.', 'А теперь передаю слово моему коллеге.', '现在 我 把 话筒 交给 我 的 同事 。'],
        ],
        talk: [
          ['A', 'My mind went blank up there.', 'У меня на сцене всё вылетело из головы.', '我 在 台上 脑子 一片空白 。'],
          ['B', 'You improvised really well.', 'Ты отлично сымпровизировал.', '你 即兴 发挥 得 真 好 。'],
          ['A', 'I told them about my cat.', 'Я рассказал им про своего кота.', '我 给 他们 讲 了 我 的 猫 。'],
          ['B', 'It got the point across.', 'Мысль дошла.', '意思 传达 到 了 。'],
        ],
        pick: [
          ['Вы закончили свою часть и передаёте слово Анне.', '你讲完了自己的部分，把话交给安娜。', "I'll hand over to Anna.", ["I'll go blank to Anna.", "I'll get across to Anna."], 'Передать слово — hand over to.', '交给下一位：hand over to。'],
          ['Вышли на сцену и забыли всё, что учили.', '一上台就把背的全忘了。', 'My mind went blank.', ['My mind improvised.', 'My mind handed over.'], 'Всё вылетело из головы — go blank.', '一片空白：go blank。'],
        ],
        fix: [['Good speakers always make eye contact to the audience.', 'to', 'with', 'Держать зрительный контакт — make eye contact WITH.', '和某人眼神交流：make eye contact WITH。']],
      },
    ],
  },
];
