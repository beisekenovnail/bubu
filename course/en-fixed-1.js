// course/en-fixed-1.js — Fixed expressions (talk) for Russian and Chinese speakers, part 1 (fx1–fx4)
export const UNITS = [
  // ───────────────────────── fx1 Chunks with have / make / take / do / pay / catch
  {
    id: "fx1",
    field: "talk",
    level: "B1",
    icon: "🧩",
    mark: "set",
    title: { en: "Chunks with make, do, take, have, pay, catch", ru: "Готовые блоки с make, do, take, have, pay, catch", zh: "固定搭配：make、do、take、have、pay、catch" },
    tip: {
      ru: "• Устойчивое выражение учат целиком, как одно слово: переводить его по частям нельзя.\n• Глагол в нём почти ничего не значит сам, но заменить его нельзя: do a favor, но make a difference.\n• Меняются только время и лицо: take turns → took turns, make up your mind → made up her mind.\n• Your в словаре — это место для my, his, her…: do your best → I did my best.\n• Запоминай вместе с короткой фразой, а не с переводом глагола.",
      zh: "• 固定搭配要当作一个整体来记，不能逐字翻译。\n• 里面的动词本身意思很虚，但不能随便换：do a favor，但 make a difference。\n• 只变时态和人称：take turns → took turns，make up your mind → made up her mind。\n• 词条里的 your 要换成 my、his、her 等：do your best → I did my best。\n• 最好连同一个短句一起记，不要只记动词的意思。",
    },
    lessons: [
      {
        id: "fx1l1",
        title: { en: "Make and do", ru: "Make и do", zh: "make 和 do" },
        words: [
          ["make a difference", "иметь значение, менять дело", "起作用；带来改变", "", "О том, что реально влияет на результат. Не do a difference. It makes no difference = без разницы.", "指真正影响结果。不说 do a difference。It makes no difference = 没有区别。"],
          ["make up your mind", "решиться, определиться", "拿定主意", "🤔", "Разговорное. Выбрать после сомнений. Не путай с change your mind (передумать).", "口语。犹豫之后做出决定。别和 change your mind（改变主意）混淆。"],
          ["make ends meet", "сводить концы с концами", "勉强维持生计", "", "Денег хватает только на самое нужное. Глагол именно make, а не connect.", "钱只够基本开销。动词固定用 make，不能用 connect。"],
          ["make sure", "убедиться, проверить", "确保；确认", "✅", "Нейтральное, подходит везде. После него сразу идёт предложение: Make sure you lock the door.", "中性，任何场合都能用。后面直接接句子：Make sure you lock the door."],
          ["do someone a favor", "сделать кому-то одолжение", "帮某人一个忙", "", "Do me a favor — просьба к другу или коллеге. Не make a favor.", "Do me a favor 用来请朋友或同事帮忙。不说 make a favor。"],
          ["do your best", "сделать всё возможное, постараться", "尽最大努力", "💪", "Your меняется по лицу: I did my best. Не make your best.", "your 随人称变化：I did my best。不说 make your best。"],
        ],
        sents: [
          ["A good teacher can make a big difference.", "Хороший учитель может многое изменить.", "一 个 好 老师 能 带来 很 大 的 改变 。"],
          ["Make up your mind, the waiter is waiting.", "Решай уже, официант ждёт.", "快 拿 主意 吧 ， 服务员 在 等 呢 。"],
          ["It's hard to make ends meet on one stipend.|It is hard to make ends meet on one stipend.", "Трудно сводить концы с концами на одну стипендию.|На одну стипендию трудно сводить концы с концами.", "靠 一 份 奖学金 很 难 维持 生计 。"],
          ["Make sure the windows are closed.", "Проверь, что окна закрыты.|Убедись, что окна закрыты.", "确认 一下 窗户 都 关 好 了 。"],
          ["Do me a favor and taste this soup.", "Сделай одолжение, попробуй этот суп.", "帮 我 个 忙 ， 尝尝 这 个 汤 。"],
          ["We did our best, but the cake collapsed.", "Мы сделали всё, что могли, но торт осел.", "我们 尽力 了 ， 但 蛋糕 还是 塌 了 。"],
        ],
        talk: [
          ["A", "Have you made up your mind about the couch?", "Ну что, есть решение насчёт дивана?", "沙发 的 事 你 决定 了 吗 ？"],
          ["B", "Almost. Does the color really make a difference?", "Почти. А цвет правда так важен?", "差不多 了 。 颜色 真 的 有 那么 重要 吗 ？"],
          ["A", "Yes! And make sure it fits through the door.", "Да! И проверь, что он пройдёт в дверь.", "当然 ！ 还 要 确保 它 能 搬 进 门 。"],
          ["B", "I'll do my best. This time I'll measure first.|I will do my best. This time I will measure first.", "Постараюсь. На этот раз сначала измерю.", "我 尽力 。 这次 我 先 量 好 尺寸 。"],
        ],
        pick: [
          ["Попроси коллегу об одолжении: прочитать твоё письмо.", "请同事帮个忙：看一下你的邮件。", "Could you do me a favor and read this email?", ["Could you make me a favor and read this email?", "Could you give me a service and read this email?"], "Одолжение по-английски «делают» глаголом do: do someone a favor. Service — это обслуживание.", "“帮忙”固定说 do someone a favor。service 指的是服务业的服务。"],
          ["Подруга полчаса выбирает десерт. Поторопи её с решением.", "朋友选甜点选了半小时，催她快点决定。", "Come on, make up your mind!", ["Come on, change your mind!", "Come on, accept a decision!"], "make up your mind = наконец решить, change your mind = передумать. Accept a decision — согласиться с чужим решением.", "make up your mind 是拿定主意，change your mind 是改变主意。accept a decision 是接受别人的决定。"],
          ["Денег едва хватает от зарплаты до зарплаты.", "每个月的钱只能勉强够用。", "We can barely make ends meet.", ["We can barely connect the ends.", "We can barely meet at the end."], "Блок неделимый: make ends meet. Meet at the end — встретиться в конце.", "这是一个整体：make ends meet。meet at the end 是“在结尾处见面”。"],
          ["Перед выходом попроси проверить, что плита выключена.", "出门前，请对方确认炉子关了。", "Make sure the stove is off.", ["Do sure the stove is off.", "Make believe the stove is off."], "make sure = проверить, убедиться. Make believe = притворяться.", "make sure 是确认。make believe 是假装。"],
        ],
        grammar: [
          ["Even a ten-minute walk ___ a difference.", "makes", ["does", "has"], "Устойчиво: make a difference — реально на что-то влиять.", "固定搭配是 make a difference：真的有影响。"],
          ["Don't worry about the grade. Just ___ your best.", "do", ["make", "have"], "Устойчиво: do your best — постараться изо всех сил.", "固定搭配是 do your best：尽力而为。"],
        ],
        fix: [
          ["Could you make me a favor and water my plants?", "make", "do", "Одолжение — это do a favor, хотя по-русски мы его «делаем» так же, как торт.", "“帮忙”是 do a favor，不用 make。"],
          ["I can't do up my mind about the job offer.", "do", "make", "Решиться — make up your mind. Глагол заменить нельзя.", "“拿定主意”是 make up your mind，动词不能换。"],
        ],
      },
      {
        id: "fx1l2",
        title: { en: "Take", ru: "Take", zh: "take" },
        words: [
          ["take turns", "делать по очереди", "轮流", "🔄", "Дальше идёт глагол с -ing: take turns cooking. Не «in queue».", "后面接动词 -ing：take turns cooking。不说 in queue。"],
          ["take for granted", "принимать как должное", "认为理所当然", "", "Предмет стоит в середине: take someone for granted. Не «for given».", "宾语放中间：take someone for granted。不说 for given。"],
          ["take advantage of", "воспользоваться (случаем, скидкой)", "利用；趁（机会）", "", "О возможности — хорошо. О человеке — плохо: использовать кого-то в своих целях.", "说机会时是褒义；说人时是贬义：占某人便宜。"],
          ["take part in", "принимать участие в", "参加", "🙋", "Чуть официальнее, чем join. Не «accept participation».", "比 join 稍正式。part 前面不加冠词。"],
          ["take place", "происходить, проходить (о событии)", "举行；发生", "", "О событии: The meeting takes place on Monday. Без артикля! Take a place — занять место.", "主语是活动：The meeting takes place on Monday。不加冠词！take a place 是占一个位置。"],
          ["take a chance", "рискнуть, попытать счастья", "冒险试一试", "🎲", "Разговорное, с надеждой на удачу. Не «make a risk».", "口语，带着碰运气的希望。不说 make a risk。"],
        ],
        sents: [
          ["We take turns cooking dinner.", "Мы готовим ужин по очереди.", "我们 轮流 做 晚饭 。"],
          ["Don't take my patience for granted.|Do not take my patience for granted.", "Не принимай моё терпение как должное.", "别 把 我 的 耐心 当成 理所当然 。"],
          ["Let's take advantage of the free museum day.", "Давай воспользуемся бесплатным днём в музее.", "我们 好好 利用 博物馆 的 免费 开放 日 吧 。"],
          ["Over fifty students took part in the study.", "В исследовании приняли участие больше пятидесяти студентов.|Больше пятидесяти студентов приняли участие в исследовании.", "有 五十 多 名 学生 参加 了 这 项 研究 。"],
          ["The conference takes place in Boston every spring.|The conference takes place every spring in Boston.", "Конференция проходит в Бостоне каждую весну.|Конференция проходит каждую весну в Бостоне.", "这 个 会议 每年 春天 在 波士顿 举行 。"],
          ["Take a chance and try the spicy one.", "Рискни и попробуй острое.", "冒 个 险 ， 尝尝 辣 的 吧 。"],
        ],
        talk: [
          ["A", "Whose turn is it to do the dishes?", "Чья очередь мыть посуду?", "轮到 谁 洗碗 了 ？"],
          ["B", "Yours. We agreed to take turns, remember?", "Твоя. Мы же договорились мыть по очереди, помнишь?", "轮到 你 。 我们 说 好 轮流 洗 的 ， 记得 吗 ？"],
          ["A", "But I cook every day. You take it for granted!", "Но я готовлю каждый день. А ты принимаешь это как должное!", "可是 我 每天 做饭 ， 你 都 觉得 理所当然 ！"],
          ["B", "Okay, okay. I'll wash them, chef.|Okay, okay. I will wash them, chef.", "Ладно, ладно. Я помою, шеф.", "好 吧 好 吧 ， 我 来 洗 ， 大厨 。"],
        ],
        pick: [
          ["На собрании все говорят одновременно. Предложи говорить по очереди.", "开会时大家同时说话。建议轮流发言。", "Let's take turns speaking.", ["Let's speak in queue.", "Let's turn around and speak."], "По очереди = take turns + -ing. Turn around — обернуться.", "“轮流做”是 take turns + -ing。turn around 是转过身。"],
          ["Свадьба пройдёт в саду.", "婚礼将在花园里举行。", "The wedding will take place in a garden.", ["The wedding will take part in a garden.", "The wedding will take a place in a garden."], "take place = проходить (о событии), take part = участвовать, take a place = занять место.", "take place 是举行，take part 是参加，take a place 是占位置。"],
          ["Ты участвуешь в опросе.", "你正在参加一个问卷调查。", "I'm taking part in a survey.", ["I'm taking place in a survey.", "I'm accepting participation in a survey."], "Люди take part in, а события take place.", "人 take part in（参加），活动 take place（举行）。"],
          ["Второй кофе сегодня бесплатно. Предложи воспользоваться акцией.", "今天第二杯咖啡免费。建议利用这个优惠。", "Let's take advantage of this offer.", ["Let's have an advantage over this offer.", "Let's take care of this offer."], "take advantage of = воспользоваться. Have an advantage over — иметь преимущество над кем-то, take care of — позаботиться.", "take advantage of 是利用机会。have an advantage over 是比某人有优势，take care of 是照顾、处理。"],
        ],
        grammar: [
          ["The interviews will ___ place on Zoom.", "take", ["have", "make"], "Событие «проходит» — take place.", "活动“举行”固定说 take place。"],
          ["He didn't know the answer, but he ___ a chance and guessed.", "took", ["made", "did"], "Рискнуть — take a chance, в прошедшем took a chance.", "“冒险试一试”是 take a chance，过去式 took a chance。"],
        ],
        fix: [
          ["My brother takes his free housing for given.", "given", "granted", "Принимать как должное — только take for granted.", "“认为理所当然”只能说 take for granted。"],
          ["We make turns driving on long trips.", "make", "take", "По очереди — take turns. Make a turn — это повернуть.", "“轮流”是 take turns。make a turn 是转弯。"],
        ],
      },
      {
        id: "fx1l3",
        title: { en: "Pay, have, catch", ru: "Pay, have, catch", zh: "pay、have、catch" },
        words: [
          ["pay attention (to)", "обращать внимание (на)", "注意；专心", "👀", "Внимание по-английски «платят». Attention — существительное, поэтому без pay нельзя: не «attention the car».", "注意力要“付出去”。attention 是名词，前面必须有 pay，不能说 attention the car。"],
          ["have a word (with)", "поговорить пару минут", "跟…说几句话", "", "Вежливо, обычно наедине и о чём-то важном. Осторожно: have words with someone = поругаться.", "礼貌，通常是私下谈要紧事。注意：have words with someone 是吵架。"],
          ["have a lot in common", "иметь много общего", "有很多共同点", "🤝", "Не «have much common». Обратное: have nothing in common.", "不说 have many same points。反义：have nothing in common。"],
          ["have trouble (doing)", "делать что-то с трудом", "做…有困难", "", "После trouble — глагол с -ing: have trouble sleeping, не «to sleep».", "trouble 后面用 -ing：have trouble sleeping，不用 to sleep。"],
          ["catch your breath", "отдышаться, перевести дух", "喘口气", "😮‍💨", "После бега, лестницы или просто в тяжёлый день. Hold your breath — наоборот, задержать дыхание.", "跑步、爬楼或忙累之后。hold your breath 相反，是屏住呼吸。"],
          ["catch someone's eye", "привлечь взгляд, броситься в глаза", "吸引某人的目光", "", "О вещи, которую сразу замечаешь. Eye — в единственном числе. Не «throw into the eyes».", "指一眼就注意到的东西。eye 用单数。"],
        ],
        sents: [
          ["Pay attention to the road, not the phone.", "Следи за дорогой, а не за телефоном.", "注意 看 路 ， 别 看 手机 。"],
          ["Can I have a word with you after class?", "Можно тебя на пару слов после занятия?|Можно вас на пару слов после занятия?", "下课 后 我 能 跟 你 说 几 句 话 吗 ？"],
          ["We have a lot in common, especially laziness.", "У нас много общего, особенно лень.", "我们 有 很 多 共同点 ， 尤其 是 懒 。"],
          ["I have trouble falling asleep before a deadline.", "Перед дедлайном мне трудно уснуть.|Мне трудно уснуть перед дедлайном.", "截止日期 前 我 很 难 入睡 。"],
          ["Stop, let me catch my breath!", "Стой, дай отдышаться!", "停 一下 ， 让 我 喘 口 气 ！"],
          ["That yellow poster really caught my eye.", "Тот жёлтый постер сразу бросился мне в глаза.", "那 张 黄色 海报 一下子 就 吸引 了 我 的 目光 。"],
        ],
        pick: [
          ["Попроси коллегу о коротком разговоре наедине.", "你想私下跟同事说几句话。", "Could I have a word with you?", ["Could I have words with you?", "Could I say you a word?"], "have a word = коротко поговорить, have words = поругаться. Одна буква s меняет всё.", "have a word 是说几句话，have words 是吵架，差一个 s 意思全变。"],
          ["Ты плохо засыпаешь по ночам.", "你晚上很难入睡。", "I have trouble sleeping.", ["I have trouble to sleep.", "I badly sleep."], "have trouble + -ing. Badly ставят после глагола: I sleep badly.", "have trouble 后面接 -ing。badly 不能放在动词前面。"],
          ["Лестница на пятый этаж позади. Нужно отдышаться.", "你刚爬上五楼，需要喘口气。", "Wait, I need to catch my breath.", ["Wait, I need to hold my breath.", "Wait, I need to save my breath."], "catch = отдышаться, hold = задержать дыхание, save your breath = не тратить слов зря.", "catch 是喘口气，hold 是屏住呼吸，save your breath 是别白费口舌。"],
          ["У вас с новым коллегой похожие интересы.", "你和新同事兴趣很像。", "We have a lot in common.", ["We have much common.", "We are very common."], "Блок целиком: have a lot in common, с предлогом in. We are common = мы заурядные.", "整体记：have a lot in common，不能丢 in。We are common 是“我们很普通”。"],
        ],
        grammar: [
          ["Please ___ attention to the safety rules.", "pay", ["make", "put"], "Внимание — только pay attention to.", "“注意”固定用 pay attention to。"],
          ["She had trouble ___ a parking spot.", "finding", ["to find", "find"], "После have trouble глагол стоит в форме -ing.", "have trouble 后面的动词用 -ing 形式。"],
          ["I'll ___ a word with the landlord about the noise.", "have", ["say", "speak"], "Поговорить с кем-то — have a word with.", "“跟某人谈一下”是 have a word with。"],
        ],
        fix: [
          ["A small red car caught my look.", "look", "eye", "Привлечь взгляд — catch someone's eye, слово eye не заменяется.", "“吸引目光”是 catch someone's eye，eye 不能换。"],
        ],
        para: [
          [["My neighbor and I had nothing in common, or so I thought.", "Then one day his T-shirt caught my eye.", "It had my favorite band on it.", "Now we take turns buying concert tickets."], "Then one day меняет ситуацию, It — это футболка, Now — итог.", "Then one day 引出转折，It 指那件 T 恤，Now 是结果。"],
        ],
      },
    ],
  },

  // ───────────────────────── fx2 Preposition chunks
  {
    id: "fx2",
    field: "talk",
    level: "B1",
    icon: "🧷",
    mark: "set",
    title: { en: "Preposition chunks: on purpose, in time", ru: "Блоки с предлогами: on purpose, in time", zh: "介词固定短语：on purpose、in time" },
    tip: {
      ru: "• Предлог в таких блоках не выбирают по логике, его запоминают: on purpose, но by accident.\n• Одна буква меняет смысл: on time — по расписанию, in time — успеть.\n• on the way — по дороге, in the way — мешает на пути.\n• in the end — в итоге, at the end of — в конце чего-то.\n• at first — поначалу (потом стало иначе), first — во-первых, сначала.",
      zh: "• 这些短语里的介词没法推理，只能整体记：on purpose，但 by accident。\n• 一个介词就能改变意思：on time 是准时，in time 是来得及。\n• on the way 是在路上，in the way 是挡路。\n• in the end 是最终，at the end of 是在…的末尾。\n• at first 是起初（后来变了），first 是第一、首先。",
    },
    lessons: [
      {
        id: "fx2l1",
        title: { en: "On purpose or by accident", ru: "Нарочно или случайно", zh: "故意还是不小心" },
        words: [
          ["on purpose", "нарочно, специально", "故意", "", "Нейтральное. Не «specially»: specially значит «именно для этого».", "中性。不说 by purpose。"],
          ["by accident", "случайно, нечаянно", "不小心；偶然", "", "Противоположность on purpose. In an accident — уже «в аварии».", "on purpose 的反义词。in an accident 则是“在事故中”。"],
          ["by heart", "наизусть", "背下来", "", "С глаголами know и learn: learn it by heart. Сердце тут ни при чём: from the heart — от души.", "常和 know、learn 连用：learn it by heart。from the heart 是发自内心。"],
          ["in advance", "заранее", "提前", "📅", "Срок ставят перед ним: two days in advance. Thank you in advance — в письмах.", "时间放在前面：two days in advance。邮件里常写 Thank you in advance。"],
          ["in charge of", "главный, ответственный за", "负责；主管", "", "Именно in, не on. Можно без of: Who's in charge? — Кто здесь главный?", "用 in，不用 on。也可以不带 of：Who's in charge?（谁负责？）"],
          ["for good", "навсегда, насовсем", "永远；彻底", "", "Разговорное. К слову «хорошо» отношения не имеет: He left for good = ушёл насовсем.", "口语。和“好”没有关系：He left for good = 他一去不回。"],
        ],
        sents: [
          ["Sorry, I didn't do it on purpose.|Sorry, I did not do it on purpose.", "Извини, я не нарочно.|Извините, я не нарочно.", "对不起 ， 我 不 是 故意 的 。"],
          ["He called his boss Mom by accident.", "Он случайно назвал начальницу мамой.", "他 不 小心 管 老板 叫 了 妈 。"],
          ["She knows the whole poem by heart.", "Она знает всё стихотворение наизусть.", "整 首 诗 她 都 会 背 。"],
          ["Book the tickets a month in advance.", "Забронируй билеты за месяц вперёд.", "提前 一 个 月 订 票 。"],
          ["Who is in charge of this project?|Who's in charge of this project?", "Кто отвечает за этот проект?", "这 个 项目 由 谁 负责 ？"],
          ["My old laptop has died for good.", "Мой старый ноутбук умер окончательно.", "我 的 旧 笔记本 电脑 彻底 坏 了 。"],
        ],
        talk: [
          ["A", "My file is gone! Was that on purpose?", "Мой файл исчез! Это нарочно?", "我 的 文件 没 了 ！ 是 故意 的 吗 ？"],
          ["B", "No, by accident. The cat was in charge of the keyboard.", "Нет, случайно. За клавиатуру отвечал кот.", "不 是 ， 是 不 小心 。 当时 键盘 归 猫 管 。"],
          ["A", "Is it gone for good?", "Он пропал насовсем?", "彻底 找 不 回来 了 吗 ？"],
          ["B", "No, I always make a copy in advance.", "Нет, я всегда заранее делаю копию.", "不会 ， 我 总是 提前 备份 。"],
        ],
        pick: [
          ["В автобусе тебя толкнули, и ты наступаешь кому-то на ногу. Объясни, что это случайно.", "公交车上你被挤了一下，踩到了别人。说明是不小心的。", "I stepped on your foot by accident, sorry.", ["I stepped on your foot on purpose, sorry.", "I stepped on your foot in an accident, sorry."], "by accident = нечаянно, on purpose = нарочно, in an accident = в аварии.", "by accident 是不小心，on purpose 是故意，in an accident 是在事故中。"],
          ["Родители переехали в Испанию насовсем.", "父母搬去西班牙，不再回来了。", "My parents moved to Spain for good.", ["My parents moved to Spain for the best.", "My parents moved to Spain for goods."], "for good = навсегда, for the best = к лучшему, goods = товары.", "for good 是永远，for the best 是往好处发展，goods 是货物。"],
          ["Ты учишь речь наизусть.", "你在背演讲稿。", "I'm learning the speech by heart.", ["I'm learning the speech from the heart.", "I'm learning the speech on memory."], "by heart = наизусть, from the heart = от души. С memory говорят from memory.", "by heart 是背下来，from the heart 是发自内心。memory 前面用 from。"],
          ["Спроси, кто здесь главный.", "问一下这里谁负责。", "Who's in charge here?", ["Who's on charge here?", "Who's charged here?"], "in charge = главный. Be charged — платить по счёту или получить обвинение.", "in charge 是负责。be charged 是被收费或被起诉。"],
        ],
        grammar: [
          ["Please pay the rent two days ___.", "in advance", ["in front", "at first"], "Заранее на какой-то срок — in advance.", "“提前多久”用 in advance。"],
          ["She broke the ugly vase ___ purpose.", "on", ["by", "in"], "Нарочно — только on purpose, а by идёт с accident.", "“故意”只能是 on purpose，by 和 accident 搭配。"],
        ],
        fix: [
          ["Nobody told me that you were on charge of snacks.", "on", "in", "Отвечать за что-то — be in charge of.", "“负责某事”是 be in charge of。"],
          ["He left the city to good and never came back.", "to", "for", "Насовсем — for good.", "“永远离开”是 for good。"],
        ],
      },
      {
        id: "fx2l2",
        title: { en: "Look-alike pairs", ru: "Пары-двойники", zh: "容易混淆的一对对" },
        words: [
          ["on the way", "по дороге, в пути", "在路上", "🚗", "I'm on the way = уже еду. On the way to work = по пути на работу.", "I'm on the way = 我在路上了。on the way to work = 上班路上。"],
          ["in the way", "мешает, загораживает дорогу", "挡路；碍事", "🚧", "О вещи или человеке на пути: You're in the way = ты мешаешь пройти.", "人或东西挡住通道：You're in the way = 你挡路了。"],
          ["on time", "вовремя, по расписанию", "准时", "🕘", "Ровно в назначенное время, не позже.", "正好在规定的时间，不晚。"],
          ["in time", "вовремя, успеть", "来得及；及时", "", "До того, как станет поздно: in time for dinner, in time to help.", "赶在太晚之前：in time for dinner，in time to help。"],
          ["in the end", "в итоге, в конце концов", "最终；到头来", "", "Чем всё закончилось после споров и сомнений. Без of.", "经过一番周折后的结果。后面不接 of。"],
          ["at the end (of)", "в конце (чего-то)", "在…的末尾", "", "Конец фильма, месяца, улицы: at the end of the month. Не «in the end of».", "电影、月份、街道的末尾：at the end of the month。不说 in the end of。"],
        ],
        sents: [
          ["I'm on the way, don't start without me.|I am on the way, do not start without me.", "Я уже в пути, не начинайте без меня.", "我 在 路上 了 ， 等 我 到 了 再 开始 。"],
          ["Your suitcase is in the way, please move it.", "Твой чемодан мешает пройти, убери его, пожалуйста.", "你 的 行李箱 挡 路 了 ， 请 挪 一下 。"],
          ["This bus is never on time.", "Этот автобус никогда не приходит вовремя.", "这 趟 公交车 从来 不 准时 。"],
          ["We got home just in time for dinner.", "Мы вернулись домой как раз к ужину.", "我们 到家 时 正好 赶上 晚饭 。"],
          ["We argued for an hour, and in the end we ordered pizza.", "Мы спорили целый час и в итоге заказали пиццу.", "我们 争 了 一 个 小时 ， 最后 点 了 披萨 。"],
          ["The best joke is at the end of the movie.", "Лучшая шутка — в конце фильма.", "最 好笑 的 笑话 在 电影 的 结尾 。"],
        ],
        talk: [
          ["A", "Where are you? The concert starts in ten minutes.", "Ты где? Концерт через десять минут.", "你 在 哪儿 ？ 音乐会 十 分钟 后 开始 。"],
          ["B", "I'm on the way, but a truck is in the way.|I am on the way, but a truck is in the way.", "Я еду, но дорогу загородил грузовик.", "我 在 路上 ， 可是 有 辆 卡车 挡 着 路 。"],
          ["A", "Will you be here in time for the first song?", "Успеешь к первой песне?", "你 赶 得 上 第一 首 歌 吗 ？"],
          ["B", "I hope so. Save me a seat at the end of the row.", "Надеюсь. Займи мне место в конце ряда.", "希望 可以 。 给 我 在 那 排 最 边上 留 个 座位 。"],
        ],
        pick: [
          ["Поезд по расписанию в 9:00, и пришёл он ровно в 9:00.", "火车应该九点到，正好九点到了。", "The train arrived on time.", ["The train arrived in time.", "The train arrived at times."], "on time = точно по расписанию, in time = успеть до чего-то, at times = иногда.", "on time 是准点，in time 是赶在某事之前，at times 是有时候。"],
          ["Велосипед стоит в коридоре, и пройти нельзя.", "自行车放在走廊里，过不去。", "The bike is in the way.", ["The bike is on the way.", "The bike is in a way."], "in the way = мешает, on the way = в пути, in a way = в каком-то смысле.", "in the way 是挡路，on the way 是在路上，in a way 是在某种意义上。"],
          ["Вы долго выбирали и в итоге взяли чёрный диван.", "你们选了很久，最终买了黑沙发。", "In the end, we bought the black couch.", ["At the end, we bought the black couch.", "At the ending, we bought the black couch."], "«В итоге» = in the end. At the end требует продолжения: в конце чего?", "“最终”是 in the end。at the end 后面要说明是什么的末尾。"],
          ["Ответы напечатаны на последних страницах книги.", "答案印在书的最后几页。", "The answers are at the end of the book.", ["The answers are in the end of the book.", "In the end, the answers are the book."], "Место «в конце чего-то» = at the end of.", "位置上的“在…末尾”是 at the end of。"],
        ],
        grammar: [
          ["We can stop for coffee ___ to work.", "on the way", ["in the way", "by the way"], "По дороге куда-то — on the way to. By the way — «кстати».", "去某地的路上是 on the way to。by the way 是“顺便说一下”。"],
          ["The ambulance came just ___ to save him.", "in time", ["on time", "at times"], "Успеть что-то сделать — in time to do something.", "“来得及做某事”是 in time to do something。"],
        ],
        fix: [
          ["There's a short quiz in the end of every chapter.", "in", "at", "С of всегда at: at the end of.", "后面有 of 时用 at：at the end of。"],
        ],
      },
      {
        id: "fx2l3",
        title: { en: "At first and out of the blue", ru: "Поначалу и как гром среди ясного неба", zh: "起初与突如其来" },
        words: [
          ["at first", "сначала, поначалу", "起初；一开始", "", "Потом всё изменилось: At first I was shy, but… Не путай с first (во-первых).", "后来情况变了：At first I was shy, but… 别和 first（第一）混淆。"],
          ["first of all", "прежде всего, во-первых", "首先", "☝️", "Начинает список причин или дел. Перемену «сначала так, потом иначе» оно не выражает.", "用来引出一串理由或事情。不表示“起初如此、后来变了”。"],
          ["out of the blue", "как гром среди ясного неба, ни с того ни с сего", "突如其来；毫无预兆", "⚡", "Разговорное, о неожиданном звонке, вопросе, новости. Blue — это ясное голубое небо.", "口语，指意外的电话、问题、消息。blue 指晴朗的蓝天，类似“晴天霹雳”，但好事坏事都能用。"],
          ["in person", "лично, вживую", "当面；亲自", "", "Не по телефону и не онлайн. Не «personally»: personally — «лично я считаю».", "不是打电话或网上。personally 则常表示“我个人认为”。"],
          ["out of order", "не работает, сломан", "出故障", "🛠️", "О лифте, автомате, туалете, часто на табличках. О телефоне или ноутбуке говорят broken.", "用于电梯、自动售货机、厕所，常见于告示牌。手机、电脑坏了说 broken。"],
          ["on second thought", "хотя нет, если подумать", "再想想；转念一想", "💭", "Когда передумываешь прямо в разговоре. Брит. вариант — on second thoughts.", "说话时当场改变主意。英式说 on second thoughts。"],
        ],
        sents: [
          ["At first this city seemed boring to me.", "Поначалу этот город казался мне скучным.|Сначала этот город казался мне скучным.", "起初 我 觉得 这 座 城市 很 无聊 。"],
          ["First of all, don't panic.|First of all, do not panic.", "Прежде всего, без паники.", "首先 ， 别 慌 。"],
          ["An old friend called me out of the blue.", "Мне ни с того ни с сего позвонил старый друг.|Мне вдруг ни с того ни с сего позвонил старый друг.", "一 个 老 朋友 突然 给 我 打 了 电话 。"],
          ["Let's meet in person, not on Zoom.", "Давай встретимся лично, а не в зуме.", "我们 当面 谈 吧 ， 别 用 Zoom 。"],
          ["The elevator is out of order again.", "Лифт опять не работает.", "电梯 又 坏 了 。"],
          ["On second thought, I'll have the dessert.|On second thought, I will have the dessert.", "Хотя нет, я всё-таки возьму десерт.", "我 想 了 想 ， 还是 来 份 甜点 吧 。"],
        ],
        pick: [
          ["Поначалу тебе здесь не нравилось, а теперь нравится.", "起初你不喜欢这里，现在喜欢了。", "At first I didn't like it here, but now I do.", ["First of all I didn't like it here, but now I do.", "At the first I didn't like it here, but now I do."], "Было так, потом стало иначе = at first, без артикля. First of all — «во-первых».", "先这样、后来变了，用 at first，不加冠词。first of all 是“首先”。"],
          ["Человек, о котором ты ничего не слышишь годами, вдруг написал тебе.", "多年没联系的人突然给你发消息。", "He texted me out of the blue.", ["He texted me out of the sky.", "He texted me once in a blue moon."], "out of the blue = неожиданно, once in a blue moon = раз в сто лет.", "out of the blue 是突如其来，once in a blue moon 是千载难逢、极少。"],
          ["На кофейном автомате табличка: не работает.", "咖啡机上贴着告示：故障。", "The coffee machine is out of order.", ["The coffee machine is out of work.", "The coffee machine is out of office."], "out of order = сломан, out of work = без работы (о человеке), out of office = нет на рабочем месте.", "out of order 是出故障，out of work 是失业，out of office 是不在办公室。"],
          ["Ты заказываешь чай и тут же передумываешь.", "你刚点了茶，马上改主意。", "Tea, please. On second thought, make it coffee.", ["Tea, please. For the second time, make it coffee.", "Tea, please. In my second opinion, make it coffee."], "Передумать на ходу = on second thought. For the second time — во второй раз.", "当场改主意用 on second thought。for the second time 是第二次。"],
        ],
        grammar: [
          ["You must pick up the visa ___ person.", "in", ["by", "with"], "Лично — in person. С by говорят by phone, by email.", "“亲自”是 in person。by 用于 by phone、by email。"],
          ["___ first, the baby was scared of the cat.", "At", ["In", "On"], "Поначалу — at first.", "“起初”是 at first。"],
        ],
        fix: [
          ["At second thought, let's stay home tonight.", "At", "On", "Хотя нет, если подумать — on second thought.", "“转念一想”是 on second thought。"],
        ],
        para: [
          [["At first, I wanted to email my neighbor about the noise.", "On second thought, I went downstairs to talk in person.", "As soon as he opened the door, the noise stopped.", "It was his drum lesson, and he invited me to join."], "At first → On second thought показывает перемену плана, he opened the door идёт после «спуститься», It — это шум.", "At first 到 On second thought 表示改变主意；下楼之后他才开门；It 指噪音。"],
        ],
      },
    ],
  },

  // ───────────────────────── fx3 Time and order
  {
    id: "fx3",
    field: "talk",
    level: "B1",
    icon: "⏳",
    mark: "set",
    title: { en: "Time and order", ru: "Время и порядок", zh: "时间和顺序" },
    tip: {
      ru: "• the other day — «на днях», то есть в прошлом. Это не «в другой день».\n• every other day — «через день»; the day after tomorrow — «послезавтра».\n• from now on — с этого момента и дальше. «Since now» не говорят.\n• in the long run — если смотреть далеко вперёд; for the time being — только пока.\n• It's about time you called: после этого блока глагол стоит в прошедшем, хотя речь о настоящем.",
      zh: "• the other day 是“前几天”，指过去，不是“另一天”。\n• every other day 是“每隔一天”；the day after tomorrow 是“后天”。\n• from now on 是“从现在起”。不能说 since now。\n• in the long run 是从长远看；for the time being 是暂时。\n• It's about time you called：后面的动词用过去式，但说的是现在。",
    },
    lessons: [
      {
        id: "fx3l1",
        title: { en: "When it happens", ru: "Когда это бывает", zh: "什么时候" },
        words: [
          ["the other day", "на днях, недавно", "前几天", "", "Несколько дней назад, глагол в прошедшем. Не «another day» и не «these days».", "几天之前，动词用过去式。another day 是“改天”，不一样。"],
          ["at the last minute", "в последний момент", "到最后一刻", "⏱️", "Предлог at, не in. Прилагательное: a last-minute change.", "介词用 at，不用 in。形容词：a last-minute change。"],
          ["from now on", "отныне, с этого момента", "从现在起", "", "Для новых правил и обещаний. «Since now» — ошибка.", "用于新规则和承诺。since now 是错的。"],
          ["sooner or later", "рано или поздно", "迟早", "", "Порядок обратный русскому: сначала «скорее», потом «позже». Не «early or late».", "顺序固定：先 sooner 后 later。不说 early or late。"],
          ["once in a while", "время от времени, изредка", "偶尔", "", "Разговорное. Чаще, чем once in a blue moon. For a while — уже «какое-то время».", "口语。比 once in a blue moon 频繁。for a while 则是“一段时间”。"],
          ["all of a sudden", "вдруг, внезапно", "突然", "❗", "Разговорный вариант suddenly, оживляет рассказ. Не «all of suddenly».", "suddenly 的口语说法，讲故事时更生动。不说 all of suddenly。"],
        ],
        sents: [
          ["Your old professor asked about you the other day.", "На днях твой бывший профессор спрашивал о тебе.", "前 几 天 你 以前 的 教授 问 起 你 了 。"],
          ["He always packs at the last minute.", "Он всегда собирает вещи в последний момент.", "他 总是 到 最后 一 刻 才 收拾 行李 。"],
          ["From now on, no phones at dinner.", "Отныне за ужином никаких телефонов.|С этого дня за ужином никаких телефонов.", "从 现在 起 ， 吃 晚饭 时 不准 看 手机 。"],
          ["Sooner or later she will find out.|Sooner or later she'll find out.", "Рано или поздно она узнает.", "她 迟早 会 知道 的 。"],
          ["Once in a while we eat out.", "Время от времени мы едим не дома.|Изредка мы едим не дома.", "我们 偶尔 出去 吃 饭 。"],
          ["All of a sudden, the lights went out.", "Внезапно погас свет.|Вдруг погас свет.", "突然 ， 灯 全 灭 了 。"],
        ],
        talk: [
          ["A", "Your mom called the other day. She's coming tonight.|Your mom called the other day. She is coming tonight.", "На днях звонила твоя мама. Она приезжает сегодня.", "前 几 天 你 妈妈 打 过 电话 。 她 今晚 过来 。"],
          ["B", "And you tell me at the last minute?", "И ты говоришь мне об этом в последний момент?", "你 怎么 到 最后 一 刻 才 告诉 我 ？"],
          ["A", "I just remembered, all of a sudden.", "Да вот, вспомнилось вдруг.", "我 也 是 刚才 突然 想 起来 的 。"],
          ["B", "From now on, please write things down.", "Отныне, пожалуйста, всё записывай.", "从 现在 起 ， 请 你 把 事情 都 记 下来 。"],
        ],
        pick: [
          ["Пару дней назад тебе попалась реклама этого кафе. Расскажи об этом.", "几天前你看到了这家咖啡馆的广告。说一说。", "I saw an ad for this café the other day.", ["I saw an ad for this café another day.", "I saw an ad for this café every other day."], "the other day = на днях, another day = в другой день, every other day = через день.", "the other day 是前几天，another day 是改天，every other day 是每隔一天。"],
          ["Правда всё равно когда-нибудь выйдет наружу.", "真相早晚会大白。", "The truth will come out sooner or later.", ["The truth will come out early or late.", "The truth will come out more or less."], "Рано или поздно = sooner or later. More or less = более или менее.", "“迟早”是 sooner or later。more or less 是“差不多”。"],
          ["В кино ты ходишь редко, но всё-таки ходишь.", "你不常看电影，但偶尔会去。", "I go to the movies once in a while.", ["I go to the movies for a while.", "I go to the movies all at once."], "once in a while = изредка, for a while = какое-то время, all at once = всё сразу.", "once in a while 是偶尔，for a while 是一阵子，all at once 是一下子全部。"],
          ["Новое правило дома: с сегодняшнего дня обувь снимаем у двери.", "家里的新规矩：从今天起在门口脱鞋。", "From now on, shoes come off at the door.", ["Since now, shoes come off at the door.", "By now, shoes come off at the door."], "С этого момента и дальше = from now on. Since требует точки в прошлом, by now = «к этому моменту».", "“从现在起”是 from now on。since 后面要接过去的时间点，by now 是“到现在为止”。"],
        ],
        grammar: [
          ["All of a ___, everyone stopped talking.", "sudden", ["suddenly", "surprise"], "Блок целиком: all of a sudden.", "整体记：all of a sudden。"],
          ["Once ___ a while, treat yourself to a good cake.", "in", ["at", "for"], "Изредка — once in a while.", "“偶尔”是 once in a while。"],
        ],
        fix: [
          ["Nobody likes guests who cancel in the last minute.", "in", "at", "В последний момент — at the last minute.", "“到最后一刻”是 at the last minute，介词用 at。"],
        ],
      },
      {
        id: "fx3l2",
        title: { en: "Plans, delays and patience", ru: "Планы, задержки и терпение", zh: "计划、拖延和耐心" },
        words: [
          ["it's about time", "давно пора", "早就该…了", "", "С лёгким упрёком: It's about time you called. Глагол после него — в прошедшем.", "带点埋怨：It's about time you called。后面的动词用过去式。"],
          ["for the time being", "пока что, на данный момент", "暂时；眼下", "", "Временно, позже изменится. Чуть солиднее, чем for now.", "临时情况，以后会变。比 for now 稍正式。"],
          ["in the long run", "в конечном счёте, на дистанции", "从长远来看", "", "О пользе или вреде, которые видны не сразу. К бегу отношения не имеет: on a long run — на пробежке.", "指过很久才看得出的好处或坏处。和跑步无关：on a long run 是“长跑时”。"],
          ["on short notice", "срочно, без предупреждения заранее", "临时（通知）", "", "Когда предупредили слишком поздно. Брит. вариант — at short notice.", "通知得太晚。英式说 at short notice。"],
          ["behind schedule", "с отставанием от графика", "进度落后", "🐢", "Срок ставят перед ним: a week behind schedule. Обратное — ahead of schedule.", "时间放前面：a week behind schedule。反义：ahead of schedule。"],
          ["around the clock", "круглые сутки", "昼夜不停", "🕛", "О работе без перерыва, часто вместе с work. Брит. вариант — round the clock.", "指不间断地工作，常和 work 连用。英式说 round the clock。"],
        ],
        sents: [
          ["It's about time you called your parents.|It is about time you called your parents.", "Давно пора позвонить родителям.|Тебе давно пора позвонить родителям.", "你 早 该 给 父母 打 电话 了 。"],
          ["For the time being, we sleep on the floor.", "Пока что мы спим на полу.", "眼下 我们 暂时 睡 在 地板 上 。"],
          ["Good shoes are cheaper in the long run.", "В конечном счёте хорошая обувь обходится дешевле.", "从 长远 来看 ， 好 鞋 更 省钱 。"],
          ["Thanks for coming on such short notice.", "Спасибо, что пришли по такому срочному приглашению.", "谢谢 你 临时 接到 通知 还 赶 过来 。"],
          ["The new library is two months behind schedule.", "Новая библиотека отстаёт от графика на два месяца.", "新 图书馆 的 进度 落后 了 两 个 月 。"],
          ["Nurses work around the clock.", "Медсёстры работают круглые сутки.|Медсёстры работают круглосуточно.", "护士们 昼夜 不停 地 工作 。"],
        ],
        talk: [
          ["A", "It's about time they finished our kitchen.|It is about time they finished our kitchen.", "Давно пора им закончить нашу кухню.", "他们 早 该 把 我们 的 厨房 弄 好 了 。"],
          ["B", "They're three weeks behind schedule.|They are three weeks behind schedule.", "Они отстают от графика на три недели.", "他们 的 进度 落后 了 三 周 。"],
          ["A", "So what do we eat for the time being?", "И что нам пока есть?", "那 我们 暂时 吃 什么 ？"],
          ["B", "Noodles. Around the clock.", "Лапшу. Круглые сутки.", "面条 。 从 早 吃 到 晚 。"],
        ],
        pick: [
          ["Друг наконец вернул книгу, которую взял год назад.", "朋友终于还了一年前借走的书。", "Finally! It's about time!", ["Finally! It's time about!", "Finally! It's on time!"], "It's about time! = давно пора! On time = вовремя, а тут опоздание на год.", "It's about time! 是“早该了！”。on time 是准时，可这里晚了一年。"],
          ["Тебя вызвали на смену всего за два часа.", "提前两小时才叫你来上班。", "They called me in on short notice.", ["They called me in with a short note.", "They called me in for a short time."], "on short notice = почти без предупреждения. Note — записка, for a short time — ненадолго.", "on short notice 是临时通知。note 是便条，for a short time 是短时间。"],
          ["Пока ты живёшь у друзей, потом найдёшь квартиру.", "你暂时住朋友家，以后再找房子。", "For the time being, I'm staying with friends.", ["For the first time, I'm staying with friends.", "By the time, I'm staying with friends."], "for the time being = пока что, for the first time = впервые, by the time = к тому времени как.", "for the time being 是暂时，for the first time 是第一次，by the time 是到…的时候。"],
          ["Учёба стоит дорого, но с годами окупается.", "读书很贵，但长远来看值得。", "A degree pays off in the long run.", ["A degree pays off on a long run.", "A degree pays off for the time being."], "in the long run = в перспективе, on a long run = на долгой пробежке, for the time being = только пока.", "in the long run 是长远来看，on a long run 是长跑时，for the time being 是暂时。"],
        ],
        grammar: [
          ["It's about time you ___ a new phone.", "got", ["getting", "will get"], "После it's about time глагол стоит в прошедшем, хотя речь о настоящем.", "it's about time 后面用过去式，但说的是现在。"],
          ["The lab is open ___ the clock.", "around", ["across", "over"], "Круглые сутки — around the clock.", "“昼夜不停”是 around the clock。"],
        ],
        fix: [
          ["Our train is an hour after schedule.", "after", "behind", "Отставать от графика — be behind schedule.", "“晚于计划”是 be behind schedule。"],
          ["In the long distance, cheap tools cost more.", "distance", "run", "В конечном счёте — in the long run.", "“从长远来看”是 in the long run。"],
        ],
      },
      {
        id: "fx3l3",
        title: { en: "One by one, day by day", ru: "По одному, день за днём", zh: "一个一个来" },
        words: [
          ["one at a time", "по одному, по очереди", "一次一个", "", "Не все сразу. One at a time, please! — просьба к группе. Обратное — all at once.", "不要一起来。对一群人说：One at a time, please! 反义：all at once。"],
          ["in a row", "подряд", "连续", "", "После числа: three days in a row. Не «in a line» и не «in order».", "放在数字后面：three days in a row。不说 in a line。"],
          ["every other day", "через день", "每隔一天", "📆", "Понедельник, среда, пятница. Так же every other week. Не «through a day».", "周一、周三、周五。同样可说 every other week。"],
          ["first things first", "сначала главное", "先说最要紧的", "", "Разговорное, когда наводят порядок в делах. Things во множественном числе.", "口语，用来排优先顺序。things 用复数。"],
          ["right away", "сразу, немедленно", "马上；立刻", "🏃", "Разговорное и вежливое: I'll do it right away. Брит. вариант — straight away.", "口语，也很礼貌：I'll do it right away。英式常说 straight away。"],
          ["the day after tomorrow", "послезавтра", "后天", "", "Одного слова в современном английском нет. Не «after tomorrow». Позавчера — the day before yesterday.", "现代英语没有单独的词。不能只说 after tomorrow。前天是 the day before yesterday。"],
        ],
        sents: [
          ["One at a time, please, I can't hear anyone.|One at a time, please, I cannot hear anyone.", "По одному, пожалуйста, я никого не слышу.", "请 一 个 一 个 说 ， 我 谁 的 都 听 不 清 。"],
          ["It rained five days in a row.", "Дождь шёл пять дней подряд.", "连续 下 了 五 天 雨 。"],
          ["I wash my hair every other day.", "Я мою голову через день.", "我 每 隔 一 天 洗 一 次 头 。"],
          ["First things first: where is the coffee?", "Сначала главное: где кофе?", "先 说 最 要紧 的 ： 咖啡 在 哪儿 ？"],
          ["I need an answer right away.", "Мне нужен ответ немедленно.|Мне нужен ответ прямо сейчас.", "我 需要 马上 得到 答复 。"],
          ["The draft is due the day after tomorrow.", "Черновик надо сдать послезавтра.", "初稿 后天 要 交 。"],
        ],
        pick: [
          ["Ты бегаешь в понедельник, среду, пятницу и воскресенье.", "你周一、周三、周五、周日跑步。", "I run every other day.", ["I run the other day.", "I run through a day."], "Через день = every other day. The other day — «на днях», и глагол был бы в прошедшем.", "“每隔一天”是 every other day。the other day 是“前几天”，动词要用过去式。"],
          ["Дети кричат все сразу. Попроси говорить по одному.", "孩子们同时喊，请他们一个一个说。", "One at a time, please!", ["All at once, please!", "At one time, please!"], "one at a time = по одному, all at once = все сразу, at one time = когда-то.", "one at a time 是一个一个来，all at once 是一起，at one time 是曾经。"],
          ["Сегодня понедельник, встреча в среду.", "今天星期一，会议在星期三。", "The meeting is the day after tomorrow.", ["The meeting is after tomorrow.", "The meeting is the next day tomorrow."], "Послезавтра — целый блок the day after tomorrow, сократить его нельзя.", "“后天”要说完整：the day after tomorrow，不能省略。"],
          ["Команда выиграла четыре раза подряд.", "球队连赢四场。", "We've won four times in a row.", ["We've won four times in a line.", "We've won four times in order."], "Подряд = in a row. In a line — выстроившись в линию, in order — по порядку.", "“连续”是 in a row。in a line 是排成一排，in order 是按顺序。"],
        ],
        grammar: [
          ["Smoke in the kitchen? Leave the building ___ away!", "right", ["fast", "soon"], "Немедленно — right away.", "“马上”是 right away。"],
          ["Let's answer the questions one ___ a time.", "at", ["by", "in"], "one at a time, но one by one: не смешивай два блока.", "one at a time 和 one by one 是两个短语，不要混用。"],
        ],
        fix: [
          ["First thing first, let's find a parking spot.", "thing", "things", "Во множественном числе: first things first.", "用复数：first things first。"],
        ],
        para: [
          [["My cousin bought a gym membership in January.", "The first week, he went five days in a row.", "In February, he went every other day.", "Now he only goes once in a while, for the sauna."], "Порядок по времени: январь, первая неделя, февраль, сейчас.", "按时间顺序：一月、第一周、二月、现在。"],
        ],
      },
    ],
  },

  // ───────────────────────── fx4 Opinions and reactions
  {
    id: "fx4",
    field: "talk",
    level: "B1",
    icon: "💭",
    mark: "set",
    title: { en: "Opinions and reactions", ru: "Мнения и реакции", zh: "观点和反应" },
    tip: {
      ru: "• Такие фразы — готовые реплики. Вставляй их целиком, и речь сразу звучит живее.\n• Tell me about it! — это «и не говори!», а не просьба рассказать.\n• What a shame! — «как жаль!», а не «какой позор!».\n• It depends on (не of и не from), it's up to you = решать тебе.\n• I couldn't care less звучит резко: так говорят с близкими, а не с начальником.",
      zh: "• 这些是现成的整句，直接用，说话立刻更地道。\n• Tell me about it! 是“可不是嘛！”，不是请对方讲。\n• What a shame! 是“真可惜！”，不是“真丢脸！”。\n• It depends on（不用 of 或 from）；it's up to you = 你来定。\n• I couldn't care less 语气很冲，只跟熟人说，别对老板说。",
    },
    lessons: [
      {
        id: "fx4l1",
        title: { en: "Giving your view", ru: "Высказать мнение", zh: "表达看法" },
        words: [
          ["as far as I'm concerned", "по мне, что касается меня", "在我看来；就我而言", "", "Уверенное личное мнение. Не путай с as far as I know (насколько я знаю).", "语气肯定的个人意见。别和 as far as I know（据我所知）混淆。"],
          ["you've got a point", "в этом есть смысл, тут ты прав(а)", "你说得有道理", "👉", "Признаёшь один довод собеседника, даже если в целом не согласен. Get the point — понять суть.", "承认对方某一点说得对，即使总体不同意。get the point 是“明白意思”。"],
          ["it depends (on)", "смотря…; зависит от", "看情况；取决于", "", "Можно ответить просто It depends. Предлог on: не «depends of / from».", "可以单独回答 It depends。介词用 on，不用 from。"],
          ["it's up to you", "решать тебе, как хочешь", "你来定；由你决定", "", "Вежливо отдаёшь выбор. А It's on you — ты платишь или это твоя вина.", "礼貌地把选择权交给对方。It's on you 则是“你付钱”或“怪你”。"],
          ["it's worth it", "оно того стоит", "值得", "", "О времени, силах, деньгах. Отрицание: it's not worth it. Не «it costs it».", "指时间、精力或金钱。否定：it's not worth it。不说 it worths。"],
          ["I'm not a fan of", "я не любитель, мне не очень", "我不太喜欢", "", "Мягкий, вежливый способ сказать «не нравится». Подходит и для еды, и для идей.", "委婉地说“不喜欢”，食物、想法都能用。"],
        ],
        sents: [
          ["As far as I'm concerned, pineapple belongs on pizza.|As far as I am concerned, pineapple belongs on pizza.", "По мне, ананасу на пицце самое место.", "在 我 看来 ， 披萨 上 就 该 放 菠萝 。"],
          ["You've got a point, but it's too expensive.|You have got a point, but it is too expensive.", "В этом есть смысл, но это слишком дорого.", "你 说 得 有 道理 ， 但 这 太 贵 了 。"],
          ["The answer depends on the weather.", "Ответ зависит от погоды.", "答案 要 看 天气 。"],
          ["Sushi or burgers? It's up to you.|Sushi or burgers? It is up to you.", "Суши или бургеры? Решать тебе.", "寿司 还是 汉堡 ？ 你 来 定 。"],
          ["The hike is hard, but it's worth it.|The hike is hard, but it is worth it.", "Поход тяжёлый, но оно того стоит.", "这 条 路 很 难 走 ， 但 很 值得 。"],
          ["I'm not a fan of horror movies.|I am not a fan of horror movies.", "Я не любитель фильмов ужасов.", "我 不 太 喜欢 恐怖 片 。"],
        ],
        talk: [
          ["A", "Should we drive or fly to Chicago?", "Поедем в Чикаго на машине или полетим?", "我们 开车 还是 坐 飞机 去 芝加哥 ？"],
          ["B", "It depends on the price. I'm not a fan of airports.|It depends on the price. I am not a fan of airports.", "Смотря сколько стоит. Аэропорты я не очень люблю.", "看 价钱 。 我 不 太 喜欢 机场 。"],
          ["A", "But sixteen hours in a car? It's not worth it.|But sixteen hours in a car? It is not worth it.", "Но шестнадцать часов в машине? Оно того не стоит.", "可是 开 十六 个 小时 车 ？ 不 值得 。"],
          ["B", "You've got a point. Let's fly.|You have got a point. Let's fly.", "Тоже верно. Летим.", "有 道理 。 那 就 坐 飞机 吧 。"],
        ],
        pick: [
          ["Тебе всё равно, какой фильм смотреть. Пусть выберет другой.", "看什么电影你都行，让对方决定。", "It's up to you.", ["It's on you.", "You're up to it."], "it's up to you = решать тебе. It's on you — платишь ты или вина твоя, be up to it — справиться.", "it's up to you 是你来定。it's on you 是你付钱或怪你，be up to it 是能胜任。"],
          ["Собеседник привёл хороший довод. Признай это.", "对方说得有道理，承认这一点。", "You've got a point.", ["There's no point.", "What's your point?"], "have got a point = довод верный. There's no point = нет смысла, What's your point? = к чему ты клонишь?", "have got a point 是有道理。There's no point 是没意义，What's your point? 是“你到底想说什么？”"],
          ["Спрашивают: сколько ехать? Ответь: смотря какие пробки.", "有人问要开多久。回答：看堵不堵车。", "It depends on the traffic.", ["It depends from the traffic.", "It hangs on the traffic."], "Зависеть от = depend on. Предлог from здесь — калька с русского.", "“取决于”是 depend on，不用 from，也不能直译成 hang。"],
          ["Билет стоит 300 долларов, а группа так себе.", "票要三百美元，乐队也一般。", "It's not worth it.", ["It doesn't cost it.", "It costs nothing."], "Оно того не стоит = it's not worth it. It costs nothing = это бесплатно.", "“不值得”是 it's not worth it。it costs nothing 是“不要钱”。"],
        ],
        grammar: [
          ["As ___ as I'm concerned, the meeting is over.", "far", ["long", "soon"], "Что касается меня — as far as I'm concerned. As long as — «при условии что».", "“就我而言”是 as far as I'm concerned。as long as 是“只要”。"],
          ["I'm not a big fan ___ cold showers.", "of", ["for", "to"], "Fan всегда с of: a fan of something.", "fan 后面固定用 of。"],
        ],
        fix: [
          ["Everything depends of your budget.", "of", "on", "Зависеть от чего-то — depend on.", "“取决于”是 depend on。"],
          ["The long drive was worthy it.", "worthy", "worth", "Оно того стоило — it was worth it. Worthy — «достойный».", "“值得”是 be worth it。worthy 是“配得上的”。"],
        ],
      },
      {
        id: "fx4l2",
        title: { en: "Quick reactions", ru: "Быстрые реакции", zh: "即时反应" },
        words: [
          ["ring a bell", "звучать знакомо, что-то напоминать", "听着耳熟", "🔔", "Об имени или названии: That rings a bell. В отрицании: It doesn't ring a bell.", "用于名字、名称：That rings a bell。否定：It doesn't ring a bell。"],
          ["I couldn't care less", "мне абсолютно всё равно", "我一点也不在乎", "🤷", "Резко, может обидеть. Логика: меньше волноваться уже нельзя. Американцы говорят и I could care less с тем же смыслом.", "语气冲，可能伤人。字面：不可能比现在更不在乎。美国人也说 I could care less，意思一样。"],
          ["Tell me about it!", "И не говори! Мне ли не знать!", "可不是嘛！我太懂了！", "", "Ты согласен, потому что сам с этим мучаешься. Рассказывать никто не просит!", "表示同感，因为自己也深受其苦。并不是请对方讲！"],
          ["What a shame!", "Как жаль!", "真可惜！", "😕", "Сочувствие. То же самое — What a pity, но shame звучит разговорнее. Shame on you! — «Как не стыдно!».", "表示惋惜。What a pity 意思一样，shame 更口语。Shame on you! 才是“真丢人！”"],
          ["Good for you!", "Молодец! Рад(а) за тебя!", "真棒！真为你高兴！", "👏", "Искренняя похвала, но с кислым тоном становится иронией. It's good for you — «это полезно».", "真诚的夸奖；语气酸时就成了讽刺。It's good for you 是“这对你身体好”。"],
          ["you never know", "мало ли, всякое бывает", "说不定；谁知道呢", "", "Советуешь попробовать или подстраховаться. Отвечать на это не нужно.", "劝人试一试或以防万一。不需要回答。"],
        ],
        sents: [
          ["His name rings a bell, but not his face.", "Имя его мне знакомо, а лицо нет.|Его имя мне знакомо, а лицо нет.", "他 的 名字 听着 耳熟 ， 但 脸 没 印象 。"],
          ["I couldn't care less what the neighbors think.|I could not care less what the neighbors think.", "Мне абсолютно всё равно, что думают соседи.", "邻居 怎么 想 ， 我 一点 也 不 在乎 。"],
          ["Parking here is a nightmare? Tell me about it!", "Парковка здесь — кошмар? И не говори!", "这儿 停车 太 难 ？ 可不是 嘛 ！"],
          ["What a shame you can't come tonight!|What a shame you cannot come tonight!", "Как жаль, что ты сегодня не сможешь прийти!", "你 今晚 来 不 了 ， 真 可惜 ！"],
          ["You quit smoking? Good for you!", "Больше не куришь? Молодец!", "你 戒烟 了 ？ 真 棒 ！"],
          ["Take an umbrella, you never know.", "Возьми зонт, мало ли что.", "带 把 伞 吧 ， 说不定 用 得 上 。"],
        ],
        talk: [
          ["A", "I've been stuck on this chapter for a month.|I have been stuck on this chapter for a month.", "Я уже месяц сижу над этой главой.", "这 一 章 我 卡 了 一 个 月 了 。"],
          ["B", "Tell me about it! My draft came back all red.", "И не говори! Мой черновик вернулся весь красный.", "可不是 嘛 ！ 我 的 初稿 被 改 得 满 篇 红 字 。"],
          ["A", "What a shame. Does the Writing Center ring a bell?", "Жаль. Центр письма тебе о чём-нибудь говорит?", "真 可惜 。 写作 中心 你 听 说 过 吗 ？"],
          ["B", "It does. I'll go there, you never know.|It does. I will go there, you never know.", "Говорит. Схожу туда, мало ли, вдруг поможет.", "听 说 过 。 我 去 试试 ， 说不定 有 用 。"],
        ],
        pick: [
          ["Друг жалуется на цены, а у тебя та же беда. Согласись с ним от души.", "朋友抱怨物价，你也深有同感。", "Tell me about it!", ["Tell me more about it!", "Tell it to me!"], "Tell me about it! = и не говори! Со словом more это уже просьба рассказать подробнее.", "Tell me about it! 是“可不是嘛！”。加上 more 就成了“再多讲讲”。"],
          ["Подруга заболела и пропустит концерт. Посочувствуй.", "朋友病了，去不了音乐会。表示惋惜。", "Oh no, what a shame!", ["Oh no, shame on you!", "Oh no, how ashamed!"], "What a shame! = как жаль! Shame on you! = как тебе не стыдно!", "What a shame! 是真可惜。Shame on you! 是“你真丢人！”"],
          ["Коллега выиграл грант. Порадуйся за него.", "同事拿到了经费，为他高兴。", "You got the grant? Good for you!", ["You got the grant? It's good for you!", "You got the grant? You're for good!"], "Good for you! = молодец! It's good for you говорят о пользе: овощи, спорт, сон.", "Good for you! 是真棒！It's good for you 指对健康有益，比如蔬菜、运动、睡眠。"],
          ["Название знакомое, но откуда — не вспомнить.", "这个名字好像听过，但想不起来在哪儿。", "That rings a bell.", ["The bell is ringing.", "That calls me something."], "Звучит знакомо = that rings a bell. The bell is ringing — звонит настоящий звонок.", "“听着耳熟”是 that rings a bell。the bell is ringing 是真的铃在响。"],
        ],
        grammar: [
          ["Honestly, I ___ care less about celebrity gossip.", "couldn't", ["can't", "don't"], "Застывшая форма: I couldn't care less.", "固定形式：I couldn't care less。"],
          ["___ a shame that the café closed!", "What", ["How", "Which"], "Перед a + существительное — What: What a shame! How ставят перед прилагательным: How sad!", "a + 名词前用 What：What a shame! How 后面接形容词：How sad!"],
        ],
        fix: [
          ["Your face calls a bell, have we met?", "calls", "rings", "Bell только ring: it rings a bell.", "bell 只和 ring 搭配：it rings a bell。"],
          ["Apply for the job, you ever know.", "ever", "never", "Мало ли, вдруг получится — you never know.", "“说不定呢”是 you never know。"],
        ],
      },
      {
        id: "fx4l3",
        title: { en: "Arguing nicely", ru: "Спорить мирно", zh: "和气地争论" },
        words: [
          ["if you ask me", "по-моему, если хочешь знать моё мнение", "要我说；依我看", "🗣️", "Разговорное, часто о том, что тебя и не спрашивали. В статье так не пишут.", "口语，常常其实没人问你。论文里不用。"],
          ["the thing is", "дело в том, что…", "问题是；是这样的", "", "Мягко вводит объяснение, отказ или проблему. Не «the deal is in that».", "委婉地引出解释、拒绝或难处。"],
          ["it goes without saying", "само собой разумеется", "不用说；理所当然", "", "Нейтральное, годится и для письма. Дальше that + предложение.", "中性，写作中也可以用。后面接 that + 句子。"],
          ["beside the point", "к делу не относится", "跑题；不是重点", "", "Beside без s! That's beside the point = речь не об этом. Звучит твёрдо.", "beside 不带 s！That's beside the point = 这不是重点。语气比较坚决。"],
          ["agree to disagree", "остаться каждый при своём мнении", "求同存异；各自保留意见", "🕊️", "Мирный конец спора: Let's agree to disagree. Никто никого не переубедил, и ладно.", "和平结束争论：Let's agree to disagree。谁也没说服谁，那就算了。"],
          ["I stand corrected", "признаю, моя ошибка", "我承认说错了", "🙇", "Чуть торжественно, часто с улыбкой, когда тебя поправили.", "略显正式，常带点幽默，被人纠正时说。"],
        ],
        sents: [
          ["If you ask me, this couch is ugly.", "По-моему, этот диван страшный.", "要 我 说 ， 这 张 沙发 真 丑 。"],
          ["The thing is, I don't eat meat.|The thing is, I do not eat meat.", "Дело в том, что я не ем мясо.", "是 这样 的 ， 我 不 吃 肉 。"],
          ["It goes without saying that dinner is on us.", "Само собой разумеется, ужин за наш счёт.", "不用 说 ， 晚饭 当然 是 我们 请客 。"],
          ["He's rich, but that's beside the point.|He is rich, but that is beside the point.", "Он богат, но дело не в этом.|Он богатый, но дело не в этом.", "他 很 有钱 ， 但 这 不 是 重点 。"],
          ["Cats or dogs? Let's agree to disagree.", "Кошки или собаки? Пусть каждый останется при своём мнении.", "猫 好 还是 狗 好 ？ 我们 各自 保留 意见 吧 。"],
          ["I stand corrected: whales are not fish.|I stand corrected: whales aren't fish.", "Признаю свою ошибку: киты не рыбы.", "我 承认 说 错 了 ： 鲸 不 是 鱼 。"],
        ],
        pick: [
          ["Объясни, почему ты сегодня не сможешь прийти: завтра экзамен.", "解释你今晚为什么来不了：明天有考试。", "The thing is, I have an exam tomorrow.", ["The business is, I have an exam tomorrow.", "The deal is in that I have an exam tomorrow."], "Дело в том, что… = The thing is, … Business и deal — это бизнес и сделка.", "“是这样的……”是 The thing is, … business 和 deal 指生意和交易。"],
          ["Спор о политике зашёл в тупик. Закончи его мирно.", "关于政治的争论没有结果。和气地收场。", "Let's agree to disagree.", ["Let's disagree to agree.", "Let's agree with each other."], "agree to disagree = спокойно остаться при своём. Agree with each other — согласиться, а этого не случилось.", "agree to disagree 是各自保留意见。agree with each other 是意见一致，但实际并没有。"],
          ["Тебя поправили. Признай ошибку.", "别人纠正了你，你承认自己错了。", "I stand corrected.", ["I stand by what I said.", "I stand correctly."], "I stand corrected = признаю ошибку. I stand by what I said — наоборот, настаиваю на своём.", "I stand corrected 是承认错误。I stand by what I said 正相反，是坚持原话。"],
          ["Говорили о тормозах машины, а собеседник перешёл на её цвет.", "本来在谈车的刹车，对方却说起颜色。", "The color is beside the point.", ["The color is besides the point.", "The color is exactly the point."], "beside the point = не по делу. Besides с буквой s значит «кроме того».", "beside the point 是跑题。带 s 的 besides 是“此外”。"],
        ],
        grammar: [
          ["If you ___ me, the sequel was better.", "ask", ["tell", "question"], "По-моему — if you ask me.", "“依我看”是 if you ask me。"],
          ["It goes without ___ that we'll split the bill.", "saying", ["telling", "words"], "Само собой разумеется — it goes without saying.", "“不用说”是 it goes without saying。"],
        ],
        fix: [
          ["I stand correct: the exam is on Tuesday.", "correct", "corrected", "Буквально «меня исправили», поэтому форма corrected.", "字面是“我被纠正了”，所以用 corrected。"],
        ],
        para: [
          [["My roommate was sure that a tomato is a vegetable.", "I told her that, in fact, it is a fruit.", "She checked online and said, \"I stand corrected.\"", "Then she put the fruit into the soup anyway."], "it отсылает к tomato, checked — к моим словам, Then завершает историю.", "it 指番茄，checked 是去核实我说的话，Then 是结局。"],
        ],
      },
    ],
  },
];
