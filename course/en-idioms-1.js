// course/en-idioms-1.js — American idioms and linking words (talk) for Russian and Chinese speakers (id1–id4)
export const UNITS = [
  // ───────────────────────── id1 Apples and oranges
  {
    id: "id1",
    field: "talk",
    level: "B2",
    icon: "🍊",
    mark: "set",
    title: { en: "Apples and oranges", ru: "Сравнить несравнимое", zh: "没法比的东西" },
    tip: {
      ru: "• Идиома — готовый блок: слова внутри не заменяют и не переставляют.\n• Меняются только глагол и местоимение: wrap my head around, wrapped her head around.\n• Сначала представь картинку (забор, айсберг, банка с червями), потом запомни смысл.\n• Почти все идиомы этого раздела подходят и дома, и на работе. В научную статью их не ставят.\n• Одна идиома в разговоре звучит живо, пять подряд — смешно.",
      zh: "• 习语是固定的整体，里面的词不能换，也不能调顺序。\n• 能变的只有动词和代词：wrap my head around、wrapped her head around。\n• 先想象画面（栅栏、冰山、一罐虫子），再记意思。\n• 这一单元的习语在家里和公司基本都能用，但不要写进学术论文。\n• 说一个习语很生动，连说五个就好笑了。",
    },
    lessons: [
      {
        id: "id1l1",
        title: { en: "Hard and easy choices", ru: "Трудный и лёгкий выбор", zh: "难选的和好选的" },
        words: [
          ["apples and oranges", "несравнимые вещи; всё равно что сравнивать тёплое с мягким", "两码事；没有可比性", "🍊", "Картинка: яблоки и апельсины — разные фрукты, сравнивать их нет смысла. Говорят и дома, и на работе. Целиком: it's like comparing apples and oranges (или apples to oranges).", "画面：苹果和橙子是两种水果，比来比去没有意义。日常和工作都能说。完整说法：it's like comparing apples and oranges（也说 apples to oranges）。"],
          ["on the fence", "в сомнениях, никак не решусь", "犹豫不决；举棋不定", "", "Картинка: сидишь на заборе и не знаешь, в какой двор спрыгнуть. Нейтрально-разговорное. Шаблон: be on the fence about + предмет или -ing.", "画面：骑在栅栏上，不知道往哪边跳。中性偏口语。句型：be on the fence about + 名词或 -ing。"],
          ["the best of both worlds", "лучшее от обоих вариантов, два плюса сразу", "两全其美", "", "Картинка: берёшь лучшее из двух миров. Говорят, когда не нужно ничем жертвовать. Нейтральное. С глаголами get, have, give: it gives me the best of both worlds.", "画面：两个世界的好处你都占了。表示不必二选一。中性。常配 get、have、give：it gives me the best of both worlds。"],
          ["two peas in a pod", "два сапога пара; похожи как две капли воды", "像一个模子刻出来的；一模一样", "🫛", "Картинка: две одинаковые горошины в стручке. О людях, похожих внешностью или характером. Разговорное, тёплое. Шаблон: be like two peas in a pod.", "画面：豆荚里两颗一样的豌豆。指两个人长相或性格很像。口语，语气亲切。句型：be like two peas in a pod。"],
          ["the grass is always greener", "хорошо там, где нас нет", "这山望着那山高", "🌱", "Картинка: у соседа за забором трава кажется зеленее. О тех, кто вечно завидует чужой жизни. Целиком: the grass is always greener on the other side, но конец обычно опускают.", "画面：总觉得邻居家的草更绿。说人老羡慕别人的生活。完整说法是 the grass is always greener on the other side，后半句常省略。"],
          ["a no-brainer", "очевидный выбор, тут и думать нечего", "想都不用想的事；明摆着的选择", "", "Картинка: мозг можно не включать. О лёгком решении, это не оскорбление человека. Разговорное, но на совещаниях тоже говорят. Шаблон: it's a no-brainer.", "画面：连脑子都不用动。指很容易做的决定，不是骂人笨。口语，开会时也常说。句型：it's a no-brainer。"],
        ],
        sents: [
          ["Comparing cats to dogs is apples and oranges.", "Сравнивать кошек с собаками бессмысленно: это совсем разные вещи.", "拿 猫 跟 狗 比 ， 根本 没有 可比性 。"],
          ["I'm still on the fence about buying a house.|I am still on the fence about buying a house.", "Я всё ещё не могу решить, покупать ли дом.|Я до сих пор не решил, покупать ли дом.", "要 不 要 买 房 ， 我 还 在 犹豫 。"],
          ["Two days at home gives me the best of both worlds.", "Два дня из дома — и у меня есть плюсы обоих вариантов.", "每周 两 天 在家 办公 ， 对 我 来说 两全其美 。"],
          ["My husband and his brother are like two peas in a pod.", "Мой муж и его брат похожи как две капли воды.", "我 老公 和 他 弟弟 像 一个 模子 刻 出来 的 。"],
          ["He wants to move again. The grass is always greener!", "Он опять хочет переехать. Хорошо там, где нас нет!", "他 又 想 搬家 了 。 真 是 这 山 望着 那 山 高 ！"],
          ["Free pizza or a long meeting? That's a no-brainer.|Free pizza or a long meeting? That is a no-brainer.", "Бесплатная пицца или долгое совещание? Тут и думать нечего.", "免费 披萨 还是 开 长会 ？ 这 还 用 想 吗 ？"],
        ],
        talk: [
          ["A", "So, are we getting a dog or a cat?", "Ну что, заводим собаку или кошку?", "那 我们 养 狗 还是 养 猫 ？"],
          ["B", "I'm still on the fence.|I am still on the fence.", "Я всё ещё не могу решить.", "我 还 在 犹豫 。"],
          ["A", "This cat plays fetch. It's the best of both worlds!|This cat plays fetch. It is the best of both worlds!", "Эта кошка приносит мячик. Два в одном!", "这 只 猫 会 捡 球 。 两全其美 ！"],
          ["B", "Okay, then it's a no-brainer.|Okay, then it is a no-brainer.", "Ладно, тогда и думать нечего.", "好吧 ， 那 就 不用 想 了 。"],
        ],
        pick: [
          ["Друг сравнивает расходы студента и семьи с тремя детьми. Скажи, что сравнение не имеет смысла.", "朋友拿学生的开销和五口之家的开销比。告诉他这没法比。", "That's apples and oranges.", ["They're two peas in a pod.", "That's a no-brainer."], "apples and oranges = несравнимое. Two peas in a pod — наоборот, почти одинаковые.", "apples and oranges 是没有可比性。two peas in a pod 正好相反，是几乎一样。"],
          ["Та же работа, ближе к дому и за большие деньги. Сомнений нет.", "同样的工作，离家更近，工资更高。你毫不犹豫。", "It's a no-brainer.", ["I'm on the fence about it.", "It's apples and oranges."], "no-brainer = решение очевидно. On the fence — ты ещё сомневаешься.", "no-brainer 是不用想就能决定。on the fence 是还在犹豫。"],
          ["Ты третий день не можешь решить, брать ли отпуск в июле.", "七月要不要休假，你想了三天还没决定。", "I'm on the fence about taking July off.", ["I'm on cloud nine about taking July off.", "I'm all set to take July off."], "on the fence = колеблюсь. On cloud nine = на седьмом небе, all set = полностью готов.", "on the fence 是犹豫不决。on cloud nine 是高兴极了，all set 是一切就绪。"],
          ["Подруга каждый год меняет квартиру: ей кажется, что у других лучше.", "朋友每年都换房子，总觉得别人住得更好。", "For her, the grass is always greener.", ["For her, it's the best of both worlds.", "For her, it's always a no-brainer."], "О том, кому чужое всегда кажется лучше. The best of both worlds — когда человек доволен обоими плюсами.", "说的是总觉得别人的更好。the best of both worlds 是两边的好处都有，心满意足。"],
        ],
        grammar: [
          ["We're still on the fence ___ the new couch.", "about", ["of", "to"], "Сомневаться насчёт чего-то — on the fence about.", "对某事犹豫不决用 on the fence about。"],
          ["The twins are like two ___ in a pod.", "peas", ["pea", "potatoes"], "В стручке (pod) лежат горошины: two peas, множественное число.", "豆荚（pod）里是豌豆：two peas，要用复数。"],
        ],
        fix: [
          ["Living near the city gives us the best of two worlds.", "two", "both", "Блок застыл: the best of both worlds.", "固定说法是 the best of both worlds，用 both。"],
        ],
      },
      {
        id: "id1l2",
        title: { en: "Ideas and hints", ru: "Идеи и намёки", zh: "点子和暗示" },
        words: [
          ["think outside the box", "мыслить нестандартно", "跳出思维定式；打破常规", "📦", "Картинка: мысли не сидят в коробке привычных решений. Любимая фраза начальников, уже слегка избитая. Нейтральное. We need to think outside the box.", "画面：思路不被困在盒子里。老板们最爱说，有点老套。中性。例：We need to think outside the box。"],
          ["wrap your head around", "уложить в голове, осознать", "弄明白；想通", "", "Картинка: обернуть голову вокруг большой мысли. Почти всегда с отрицанием: I can't wrap my head around + предмет или how…. Разговорное.", "画面：用脑袋把一个大想法包住。几乎总用否定：I can't wrap my head around + 名词或 how…。口语。"],
          ["get the ball rolling", "сдвинуть дело с места, начать", "开个头；让事情动起来", "", "Картинка: толкнул мяч, и дальше он катится сам. О первом шаге в общем деле. Подходит для работы. Шаблон: get the ball rolling on + проект.", "画面：推一下球，球就自己滚起来。指迈出第一步。工作中很常用。句型：get the ball rolling on + 项目。"],
          ["a long shot", "шанс маленький, но вдруг", "希望不大，但可以试试", "🎯", "Картинка: выстрел или бросок издалека, попасть трудно. Нейтрально-разговорное. Самый частый шаблон: It's a long shot, but….", "画面：从很远的地方射击或投篮，很难中。中性偏口语。最常用的句型：It's a long shot, but…。"],
          ["the tip of the iceberg", "верхушка айсберга", "冰山一角", "🧊", "Картинка: над водой видна лишь малая часть льда. Обычно о проблемах, часто с just: it's just the tip of the iceberg. Подходит и для новостей.", "画面：露出水面的只是冰山的一小块。多指问题，常加 just：it's just the tip of the iceberg。新闻里也常用。"],
          ["read between the lines", "читать между строк, понимать намёк", "读懂言外之意", "", "Картинка: смысл спрятан не в словах, а между ними. О письмах, намёках, вежливых отказах. Нейтральное. Lines во множественном числе.", "画面：真正的意思不在字面上，而在行与行之间。用于邮件、暗示、委婉的拒绝。中性。lines 用复数。"],
        ],
        sents: [
          ["No flour and two eggs? Think outside the box!", "Муки нет и всего два яйца? Подойди к делу нестандартно!", "没有 面粉 ， 只有 两 个 鸡蛋 ？ 换个 思路 嘛 ！"],
          ["I still can't wrap my head around American taxes.|I still cannot wrap my head around American taxes.", "Я до сих пор не могу понять американские налоги.|Американские налоги до сих пор не укладываются у меня в голове.", "美国 的 税 ， 我 到 现在 都 没 弄 明白 。"],
          ["Let's get the ball rolling on the new kitchen.", "Давай наконец начнём с новой кухней.|Давайте наконец начнём с новой кухней.", "新 厨房 的 事 ， 咱们 先 动 起来 吧 。"],
          ["It's a long shot, but is this your cat?|It is a long shot, but is this your cat?", "Шанс маленький, но вдруг это ваша кошка?", "可能性 不大 ， 不过 这 是 您 的 猫 吗 ？"],
          ["That messy desk is just the tip of the iceberg.", "Этот захламлённый стол — лишь верхушка айсберга.", "那 张 乱 桌子 只是 冰山一角 。"],
          ["She says she's fine, but read between the lines.|She says she is fine, but read between the lines.", "Она говорит, что всё нормально, но читай между строк.", "她 说 没事 ， 但 你 得 听 出 言外之意 。"],
        ],
        talk: [
          ["A", "Why is the car making that noise?", "Почему машина так шумит?", "车子 怎么 会 有 那种 声音 ？"],
          ["B", "Bad brakes. And that's just the tip of the iceberg.|Bad brakes. And that is just the tip of the iceberg.", "Плохие тормоза. И это только верхушка айсберга.", "刹车 坏 了 。 这 还 只是 冰山一角 。"],
          ["A", "Could your brother fix it for free?", "А твой брат не починит бесплатно?", "你 哥哥 能 免费 修 吗 ？"],
          ["B", "It's a long shot, but I'll ask him.|It is a long shot, but I will ask him.", "Вряд ли, но я его спрошу.", "希望 不大 ， 不过 我 问问 他 。"],
        ],
        pick: [
          ["Проект стоит уже месяц. Ты предлагаешь сделать первый шаг.", "项目停了一个月，你提议先迈出第一步。", "Let's get the ball rolling.", ["Let's drop the ball.", "Let's read between the lines."], "get the ball rolling = начать. Drop the ball = оплошать, подвести.", "get the ball rolling 是让事情开始。drop the ball 是把事情搞砸。"],
          ["Босс написал: «Интересная идея, вернёмся к ней когда-нибудь». Объясни коллеге, что это вежливое «нет».", "老板写道：“想法很有意思，以后再说吧。”你告诉同事，这其实是委婉的拒绝。", "You have to read between the lines.", ["You have to think outside the box.", "You have to get the ball rolling."], "Смысл спрятан между строк: это намёк, а не прямой ответ.", "意思藏在字里行间：这是暗示，不是直说。"],
          ["Шансов на стипендию мало, но заявку ты всё-таки подаёшь.", "拿到奖学金的希望很小，但你还是要申请。", "It's a long shot, but I'll apply.", ["It's a piece of cake, but I'll apply.", "It's a done deal, but I'll apply."], "long shot = шанс маленький. Piece of cake = проще простого, done deal = дело решённое.", "long shot 是希望不大。piece of cake 是小菜一碟，done deal 是已成定局。"],
          ["Нашли один неоплаченный счёт, а в ящике их ещё двадцать.", "找到一张没付的账单，结果抽屉里还有二十张。", "This bill is just the tip of the iceberg.", ["This bill is just a long shot.", "This bill is just a no-brainer."], "Видна малая часть большой проблемы — верхушка айсберга.", "看到的只是大问题的一小部分，就是冰山一角。"],
        ],
        grammar: [
          ["I can't wrap my head ___ this lease.", "around", ["into", "from"], "Уложить в голове — wrap your head around something.", "“弄明白某事”是 wrap your head around something。"],
          ["It's a long ___, but maybe they'll refund us.", "shot", ["shoot", "short"], "Shot — существительное «выстрел, бросок». Shoot — глагол.", "shot 是名词“射击、投篮”。shoot 是动词。"],
        ],
        fix: [
          ["Call the bank today and get the ball roll.", "roll", "rolling", "get + предмет + -ing: сделать так, чтобы мяч покатился.", "get + 宾语 + -ing：让球滚起来。"],
        ],
      },
      {
        id: "id1l3",
        title: { en: "Arguments and rumors", ru: "Споры и слухи", zh: "争论和传言" },
        words: [
          ["jump to conclusions", "делать поспешные выводы", "妄下结论；急着下结论", "", "Картинка: прыгнул сразу к выводу, пропустив факты. Чаще всего просьба: Don't jump to conclusions. Нейтральное, conclusions во множественном числе.", "画面：跳过事实，直接跳到结论。最常见的是劝人：Don't jump to conclusions。中性，conclusions 用复数。"],
          ["get to the point", "перейти к сути, ближе к делу", "说重点；切入正题", "", "Картинка: долго шёл и наконец дошёл до точки, до сути. Get to the point! звучит резко; мягче: Could you get to the point?", "画面：绕了半天，终于走到要点上。直接说 Get to the point! 很冲；客气一点：Could you get to the point?"],
          ["play devil's advocate", "быть адвокатом дьявола, спорить нарочно", "故意唱反调（为了检验想法）", "😈", "Картинка: в церкви был человек, который нарочно спорил против нового святого. Споришь, чтобы проверить идею, а не со зла. Для встреч: Let me play devil's advocate.", "画面：教会里曾有人专门负责反对封圣。唱反调是为了检验想法，不是恶意。开会时说：Let me play devil's advocate。"],
          ["take it with a grain of salt", "не принимать за чистую монету, делить на два", "别全信；打个折扣听", "🧂", "Картинка: с крупинкой соли проще проглотить сомнительное. О слухах, рекламе, советах. Вместо it можно назвать вещь: take his stories with a grain of salt. В Британии — a pinch of salt.", "画面：加一粒盐，才咽得下可疑的说法。用于传言、广告、建议。it 可换成具体事物：take his stories with a grain of salt。英国说 a pinch of salt。"],
          ["add fuel to the fire", "подливать масла в огонь", "火上浇油", "🔥", "Картинка: в огонь льют топливо. О словах, от которых ссора становится сильнее. Нейтральное, есть и в новостях. Fuel — «топливо», не oil.", "画面：往火里加燃料。指让争吵更激烈的言行。中性，新闻里也用。英语用 fuel（燃料），不用 oil。"],
          ["open a can of worms", "разворошить осиное гнездо, нажить кучу проблем", "捅马蜂窝；惹出一堆麻烦", "🪱", "Картинка: открыл банку, а черви расползлись, обратно не соберёшь. О теме, которую лучше не трогать. Разговорное. Let's not open that can of worms.", "画面：打开罐子，虫子爬得到处都是，收不回来。指最好别碰的话题。口语。例：Let's not open that can of worms。"],
        ],
        sents: [
          ["Don't jump to conclusions. Maybe the cat ate it.|Do not jump to conclusions. Maybe the cat ate it.", "Не делай поспешных выводов. Может, это съел кот.", "别 急着 下 结论 。 说不定 是 猫 吃 的 。"],
          ["Please get to the point. My pizza is getting cold.", "Пожалуйста, ближе к делу. У меня пицца остывает.", "请 说 重点 。 我 的 披萨 要 凉 了 。"],
          ["Let me play devil's advocate: do we need a boat?", "Побуду адвокатом дьявола: а нам нужна лодка?", "我 来 唱 个 反调 ： 我们 需要 船 吗 ？"],
          ["He loves to exaggerate, so take it with a grain of salt.", "Он любит преувеличивать, так что дели на два.", "他 爱 夸张 ， 所以 听听 就 好 ， 别 全 信 。"],
          ["Don't add fuel to the fire by mentioning her ex.|Do not add fuel to the fire by mentioning her ex.", "Не подливай масла в огонь, вспоминая её бывшего.", "别 提 她 前任 ， 免得 火上浇油 。"],
          ["Asking about his divorce would open a can of worms.", "Спросить про его развод — значит разворошить осиное гнездо.", "问 他 离婚 的 事 ， 等于 捅 马蜂窝 。"],
        ],
        talk: [
          ["A", "There's a red hair on your jacket. Explain.|There is a red hair on your jacket. Explain.", "У тебя на куртке рыжий волос. Объясни.", "你 外套 上 有 根 红 头发 。 解释 一下 。"],
          ["B", "Honey, don't jump to conclusions.|Honey, do not jump to conclusions.", "Дорогая, не делай поспешных выводов.", "亲爱 的 ， 别 急着 下 结论 。"],
          ["A", "Get to the point.", "Ближе к делу.", "说 重点 。"],
          ["B", "Your hair was red last month.", "В прошлом месяце ты сама была рыжая.", "上个月 你 自己 就是 红 头发 。"],
        ],
        pick: [
          ["Продавец десять минут рассказывает историю фирмы, а тебе нужна только цена.", "推销员讲了十分钟公司历史，你只想知道价格。", "Could you get to the point, please?", ["Could you jump to conclusions, please?", "Could you open a can of worms, please?"], "get to the point = перейти к сути. Jump to conclusions = делать поспешные выводы.", "get to the point 是说重点。jump to conclusions 是急着下结论。"],
          ["В интернете пишут, что шоколад лечит всё. Посоветуй подруге не слишком верить.", "网上说巧克力能治百病。劝朋友别太当真。", "Take it with a grain of salt.", ["Take it to heart.", "Take it for granted."], "grain of salt = с сомнением. Take to heart — наоборот, принять всерьёз.", "grain of salt 是半信半疑。take it to heart 正好相反，是放在心上。"],
          ["Двое ссорятся, а третий вспоминает их старую обиду. Скажи ему.", "两个人在吵架，第三个人又翻旧账。你对他说：", "You're adding fuel to the fire.", ["You're thinking outside the box.", "You're reading between the lines."], "От его слов ссора только разгорается: подливает масла в огонь.", "他的话让争吵更厉害：火上浇油。"],
          ["План тебе нравится, но ты нарочно ищешь слабые места, чтобы его проверить.", "你喜欢这个计划，但故意挑毛病来检验它。", "Let me play devil's advocate.", ["Let me add fuel to the fire.", "Let me jump to conclusions."], "devil's advocate спорит ради пользы дела, а не ради ссоры.", "devil's advocate 是为了把事情做好而唱反调，不是为了吵架。"],
        ],
        grammar: [
          ["Don't jump ___ conclusions. Ask him first.", "to", ["on", "for"], "Прыгнуть к выводам — jump to conclusions.", "“急着下结论”是 jump to conclusions，用 to。"],
          ["Please don't ___ fuel to the fire.", "add", ["adding", "added"], "После don't — начальная форма глагола.", "don't 后面用动词原形。"],
        ],
        fix: [
          ["Take his advice with a grain of sugar.", "sugar", "salt", "По-английски сомневаются с крупинкой соли, а не сахара.", "英语里表示“别全信”用的是一粒盐，不是糖。"],
        ],
        para: [
          [["I came home and saw an empty cake box on the floor.", "First, I jumped to conclusions and blamed my husband.", "Then he pointed at our dog, who had cream on his nose.", "Finally, I apologized to one of them, and it wasn't the dog."], "Подсказки: First → Then → Finally. «He» во втором шаге — это муж, а «one of them» — муж или собака.", "线索：First → Then → Finally。he 指前一句的丈夫，one of them 指丈夫和狗中的一个。"],
        ],
      },
    ],
  },

  // ───────────────────────── id2 Cats, butterflies, cold shoulders
  {
    id: "id2",
    field: "talk",
    level: "B2",
    icon: "🐱",
    mark: "set",
    title: { en: "Cats, butterflies, cold shoulders", ru: "Коты, бабочки и холодный приём", zh: "猫、蝴蝶和冷脸" },
    tip: {
      ru: "• Butterflies in my stomach — в первую очередь волнение перед важным делом, а не только любовь, как в русском.\n• Someone и someone's меняются: pull my leg, give him the cold shoulder, let her off the hook.\n• Местоимение стоит в середине: let me off the hook, а не let off the hook me.\n• Hot water, cold shoulder, sweet tooth — всегда в этой форме: a sweet tooth, а не sweet teeth.\n• The ball is in your court, up to speed, learn the ropes — нормальная речь в американском офисе.",
      zh: "• butterflies in my stomach 主要指大事之前的紧张，不只是恋爱心动。\n• someone 和 someone's 要换成具体的人：pull my leg、give him the cold shoulder、let her off the hook。\n• 代词放中间：let me off the hook，不说 let off the hook me。\n• hot water、cold shoulder、sweet tooth 形式固定：a sweet tooth，不说 sweet teeth。\n• the ball is in your court、up to speed、learn the ropes 在美国办公室里天天能听到。",
    },
    lessons: [
      {
        id: "id2l1",
        title: { en: "Secrets and feelings", ru: "Секреты и чувства", zh: "秘密和情绪" },
        words: [
          ["let the cat out of the bag", "проболтаться, выдать секрет", "说漏嘴；泄露秘密", "🐱", "Картинка: кот выскочил из мешка, назад не засунешь. Обычно случайно. Разговорное. Шаблон: let the cat out of the bag about + секрет.", "画面：猫从袋子里跑出来，塞不回去了。多半是无意的。口语。句型：let the cat out of the bag about + 秘密。"],
          ["butterflies in my stomach", "мандраж, волнение (внутри всё трепещет)", "心里七上八下；紧张得心慌", "🦋", "Картинка: в животе порхают бабочки. Перед экзаменом, выступлением, свиданием. Это прежде всего нервы, а не любовь. С глаголами get и have.", "画面：肚子里有蝴蝶在飞。考试、演讲、约会前的紧张，不只指恋爱。配动词 get 和 have。"],
          ["on cloud nine", "на седьмом небе от счастья", "高兴得飘飘然；乐开了花", "☁️", "Картинка: сидишь на облаке. У русских небо седьмое, у американцев облако девятое. Разговорное. Шаблон: be on cloud nine.", "画面：高兴得坐在云上。号码固定是 nine。口语。句型：be on cloud nine。"],
          ["get on my nerves", "действовать мне на нервы", "让我心烦", "😖", "Картинка: кто-то топчется прямо по нервам. О мелком, но постоянном раздражении. Разговорное. Меняется владелец: get on her nerves.", "画面：有人在你的神经上踩来踩去。指不大但没完没了的烦人事。口语。物主代词可换：get on her nerves。"],
          ["give someone the cold shoulder", "демонстративно не замечать, обдавать холодом", "冷落某人；对某人爱答不理", "🥶", "Картинка: к тебе повернулись холодным плечом. Обычно после обиды. Нейтрально-разговорное. Порядок: give him the cold shoulder.", "画面：对方用冷冷的肩膀对着你。通常是因为生气。中性偏口语。语序：give him the cold shoulder。"],
          ["have a sweet tooth", "быть сладкоежкой", "爱吃甜食", "🍬", "Картинка: один зуб требует сладкого. Нейтральное, милое. Всегда a и единственное число: I have a sweet tooth.", "画面：有一颗牙专门爱甜的。中性，可爱。固定用 a 和单数：I have a sweet tooth。"],
        ],
        sents: [
          ["Grandma let the cat out of the bag about the party.", "Бабушка проболталась про вечеринку.", "奶奶 把 派对 的 事 说漏嘴 了 。"],
          ["I always get butterflies in my stomach before a flight.", "Перед полётом у меня всегда внутри всё трепещет.|Я всегда волнуюсь перед полётом.", "每次 坐 飞机 前 ， 我 心里 都 七上八下 的 。"],
          ["She got the job, and now she's on cloud nine.|She got the job, and now she is on cloud nine.", "Она получила работу и теперь на седьмом небе.", "她 拿到 了 那 份 工作 ， 现在 高兴 得 飘飘然 。"],
          ["That barking dog is really getting on my nerves.", "Эта лающая собака очень действует мне на нервы.", "那 只 狗 叫 个 不停 ， 真 让 我 心烦 。"],
          ["He forgot my birthday, so I gave him the cold shoulder.", "Он забыл про мой день рождения, и я перестала его замечать.", "他 忘 了 我 的 生日 ， 所以 我 对 他 爱答不理 。"],
          ["I have a sweet tooth, so please hide the cookies.", "Я сладкоежка, так что спрячь, пожалуйста, печенье.", "我 爱 吃 甜食 ， 所以 请 把 饼干 藏 起来 。"],
        ],
        talk: [
          ["A", "Why is your wife giving you the cold shoulder?", "Почему жена с тобой не разговаривает?", "你 老婆 怎么 对 你 爱答不理 的 ？"],
          ["B", "I let the cat out of the bag.", "Я проболтался.", "我 说漏嘴 了 。"],
          ["A", "About the surprise party for her mom?", "Про вечеринку-сюрприз для её мамы?", "是 给 她 妈妈 办 惊喜 派对 的 事 ？"],
          ["B", "Yes. I invited her mom to it.", "Да. Я пригласил на неё её маму.", "对 。 我 邀请 她 妈妈 来 参加 了 。"],
        ],
        pick: [
          ["Через час собеседование, внутри всё дрожит.", "一小时后面试，你紧张得不行。", "I have butterflies in my stomach.", ["I have a sweet tooth.", "I'm on cloud nine."], "Butterflies = волнение перед важным делом. On cloud nine = полное счастье.", "butterflies 是大事之前的紧张。on cloud nine 是高兴极了。"],
          ["Ты случайно рассказал жене о подарке, который брат для неё готовил.", "你不小心告诉了妻子，弟弟正在给她准备礼物。", "I let the cat out of the bag.", ["I gave her the cold shoulder.", "I got on her nerves."], "Выдать секрет = let the cat out of the bag.", "说漏秘密 = let the cat out of the bag。"],
          ["После ссоры она два дня делает вид, что его нет.", "吵架以后，她两天都当他不存在。", "She's giving him the cold shoulder.", ["She's giving him a hand.", "She's giving him the green light."], "give a hand = помочь, give the green light = дать добро.", "give a hand 是帮忙，give the green light 是开绿灯、同意。"],
          ["Он получил грин-карту и весь день улыбается.", "他拿到绿卡，笑了一整天。", "He's on cloud nine.", ["He's on the fence.", "He's on thin ice."], "on cloud nine = счастлив. On the fence = сомневается, on thin ice = рискует.", "on cloud nine 是高兴极了。on the fence 是犹豫，on thin ice 是处境危险。"],
        ],
        grammar: [
          ["My neighbor's drums get ___ my nerves.", "on", ["at", "in"], "Действовать на нервы — get on someone's nerves.", "“让人心烦”是 get on someone's nerves，用 on。"],
          ["She gave ___ the cold shoulder all evening.", "me", ["to me", "mine"], "give + кому + что: без to, когда человек стоит сразу после глагола.", "give + 人 + 东西：人紧跟动词时不加 to。"],
        ],
        fix: [
          ["My husband has a sweet teeth.", "teeth", "tooth", "В идиоме один зуб: a sweet tooth.", "这个习语里只有一颗牙：a sweet tooth。"],
        ],
      },
      {
        id: "id2l2",
        title: { en: "Trouble and fresh starts", ru: "Неприятности и новое начало", zh: "麻烦和新的开始" },
        words: [
          ["pull someone's leg", "разыгрывать, шутить над кем-то", "逗某人玩；开某人的玩笑", "😜", "Картинка: тебя в шутку дёргают за ногу. О добром розыгрыше. Разговорное. Чаще всего: Are you pulling my leg?", "画面：开玩笑地拽你的腿。指善意的玩笑，不是中文的“拖后腿”。口语。最常说：Are you pulling my leg?"],
          ["cry over spilled milk", "плакать о том, чего не вернёшь", "为无法挽回的事懊恼（覆水难收）", "🥛", "Картинка: молоко уже разлито, слёзы не помогут. Говорят в утешение, часто: There's no use crying over spilled milk. Spilled — американское написание, spilt — британское.", "画面：牛奶已经洒了，哭也没用。安慰人时说，常见：There's no use crying over spilled milk。美国写 spilled，英国写 spilt。"],
          ["in hot water", "в беде, проштрафился", "惹上麻烦；要挨批", "♨️", "Картинка: сел в кипяток. О неприятностях по своей вине. Разговорное, есть и в новостях. Шаблон: be in hot water with + кто, over или for + что.", "画面：掉进热水里。指因自己的错惹了麻烦。口语，新闻也用。句型：be in hot water with + 人，over 或 for + 事。"],
          ["let someone off the hook", "отпустить без наказания, избавить от обязанности", "放某人一马；免了某人的责任", "🪝", "Картинка: рыбу сняли с крючка и отпустили. Простили вину или освободили от неприятного дела. Разговорное. Порядок: let him off the hook.", "画面：把鱼从钩上放走。指不追究，或免去一件苦差事。口语。语序：let him off the hook。"],
          ["turn over a new leaf", "начать с чистого листа, исправиться", "洗心革面；改过自新", "🍃", "Картинка: перевернул страницу; leaf здесь — лист книги. О человеке, который решил вести себя лучше. Нейтральное.", "画面：翻开新的一页，leaf 在这里是书页。指决心改掉坏习惯。中性。"],
          ["rub salt in the wound", "сыпать соль на рану", "在伤口上撒盐", "🧂", "Картинка: втирают соль в рану. Делать больнее тому, кому уже плохо. Нейтральное. Часто вставка: to rub salt in the wound,… («вдобавок ко всему…»).", "画面：往伤口里揉盐。让本来就难受的人更难受。中性。常作插入语：to rub salt in the wound,…（“更惨的是……”）。"],
        ],
        sents: [
          ["Relax, I'm just pulling your leg.|Relax, I am just pulling your leg.", "Расслабься, я просто шучу.|Расслабься, я просто тебя разыгрываю.", "放松 ， 我 只是 逗 你 玩 。"],
          ["The vase is broken. Don't cry over spilled milk.|The vase is broken. Do not cry over spilled milk.", "Ваза разбита. Что сделано, того не вернёшь.", "花瓶 已经 碎 了 。 别 为 挽回 不了 的 事 难过 。"],
          ["He's in hot water with his boss again.|He is in hot water with his boss again.", "У него опять неприятности с начальником.", "他 又 惹 老板 生气 ， 有 麻烦 了 。"],
          ["The officer let me off the hook with a warning.", "Полицейский отпустил меня с предупреждением.", "警察 放 了 我 一 马 ， 只 给 了 警告 。"],
          ["I'm turning over a new leaf: no phone in bed.|I am turning over a new leaf: no phone in bed.", "Начинаю новую жизнь: никакого телефона в постели.", "我 要 洗心革面 ： 上床 不 看 手机 。"],
          ["We lost, and to rub salt in the wound, it rained.", "Мы проиграли, и вдобавок ко всему пошёл дождь.", "我们 输 了 ， 更 惨 的 是 还 下雨 了 。"],
        ],
        talk: [
          ["A", "I washed your wool sweater. It fits the cat now.", "Я постирал твой шерстяной свитер. Теперь он коту впору.", "我 洗 了 你 的 羊毛衫 。 现在 猫 穿 正 合适 。"],
          ["B", "You're pulling my leg, right?|You are pulling my leg, right?", "Ты шутишь, да?", "你 在 逗 我 吧 ？"],
          ["A", "No. Am I in hot water?", "Нет. Мне влетит?", "没有 。 我 是不是 惹 麻烦 了 ？"],
          ["B", "Very hot. Just like my sweater.", "Ещё как. Прямо как моему свитеру.", "麻烦 大 了 。 跟 我 的 毛衣 一样 惨 。"],
        ],
        pick: [
          ["Друг с серьёзным лицом говорит, что купил остров. Ты думаешь, что он шутит.", "朋友一本正经地说他买了一座岛。你觉得他在开玩笑。", "Are you pulling my leg?", ["Are you pulling your weight?", "Are you in hot water?"], "pull my leg = разыгрывать меня. Pull your weight = честно делать свою часть работы.", "pull my leg 是逗我玩。pull your weight 是做好自己那份工作。"],
          ["Он сдал работу на день позже, но учительница его простила.", "他晚交了一天作业，女老师没有追究。", "She let him off the hook.", ["She let him down.", "She let the cat out of the bag."], "let off the hook = простить. Let down = подвести, разочаровать.", "let off the hook 是放他一马。let down 是让人失望。"],
          ["Брат-лентяй с января встаёт в шесть и сам моет посуду.", "懒弟弟从一月起六点起床，还自己洗碗。", "He turned over a new leaf.", ["He turned a blind eye.", "He rubbed salt in the wound."], "a new leaf = новая страница жизни. Turn a blind eye = закрывать глаза на что-то.", "a new leaf 是人生新的一页。turn a blind eye 是睁一只眼闭一只眼。"],
          ["Сестра провалила экзамен, а брат хвастается своей пятёркой. Что ты скажешь брату?", "妹妹考试没过，哥哥却在炫耀自己的 A。你对哥哥说什么？", "Don't rub salt in the wound.", ["Don't let the cat out of the bag.", "Don't let her off the hook."], "Ей уже плохо, а он делает больнее: сыплет соль на рану.", "她已经很难过，他还让她更难受：在伤口上撒盐。"],
        ],
        grammar: [
          ["There's no use crying ___ spilled milk.", "over", ["on", "to"], "Плакать из-за чего-то — cry over something.", "“为某事哭”是 cry over something。"],
          ["Okay, I'll let ___ off the hook this time.", "you", ["your", "yours"], "После let нужен человек: you, him, her, them.", "let 后面接宾格的人：you、him、her、them。"],
        ],
        fix: [
          ["You won the lottery? Stop pulling my arm!", "arm", "leg", "Когда разыгрывают, «тянут» за ногу: pull my leg.", "开玩笑“拽”的是腿：pull my leg。"],
        ],
      },
      {
        id: "id2l3",
        title: { en: "Office talk", ru: "Разговоры в офисе", zh: "办公室里的话" },
        words: [
          ["the ball is in your court", "твой ход, решать тебе", "现在看你的了；轮到你决定", "🎾", "Картинка: в теннисе мяч на твоей половине, бить тебе. Я своё сделал, теперь жду тебя. Подходит для деловых писем. Your можно менять: in their court.", "画面：打网球时球在你那边，该你打了。意思是我做完了，等你行动。商务邮件可用。your 可换：in their court。"],
          ["miss the boat", "упустить шанс", "错失良机", "⛴️", "Картинка: корабль ушёл без тебя. О возможности, а не только о транспорте. Разговорное. Шаблон: miss the boat on + что.", "画面：船没等你就开走了。指错过机会，不只是交通。口语。句型：miss the boat on + 事情。"],
          ["jump on the bandwagon", "делать как все, примкнуть к модной теме", "跟风；赶潮流", "", "Картинка: запрыгнул на праздничную повозку с оркестром, потому что там все. Слегка насмешливое. Есть и в новостях о политике и бизнесе.", "画面：看见大家都在乐队花车上，自己也跳上去。略带讽刺。政治和商业新闻里也常见。"],
          ["cut to the chase", "сразу к главному", "直奔主题；开门见山", "🎬", "Картинка: в кино пропустили скучное и включили погоню (chase). Разговорное. Чаще о себе: I'll cut to the chase. Другому говорить резковато.", "画面：电影跳过无聊部分，直接放追逐戏（chase）。口语。多用来说自己：I'll cut to the chase。对别人说有点冲。"],
          ["learn the ropes", "освоиться, разобраться, что к чему", "摸清门道；熟悉工作", "🪢", "Картинка: новый матрос учит, какой канат для чего. О первых неделях на новой работе. Нейтральное. Показать новичку: show him the ropes.", "画面：新水手学习每根缆绳的用处。指新工作头几周。中性。带新人：show him the ropes。"],
          ["up to speed", "в курсе дела", "了解最新情况；跟上进度", "", "Картинка: набрал ту же скорость, что и остальные. Нейтрально-деловое. Шаблоны: be up to speed on, bring someone up to speed on.", "画面：速度赶上了大家。中性，办公室常用。句型：be up to speed on、bring someone up to speed on。"],
        ],
        sents: [
          ["I made an offer, so the ball is in your court.", "Я сделал предложение, теперь твой ход.|Я сделал предложение, теперь решать вам.", "我 已经 出价 了 ， 现在 看 你 的 了 。"],
          ["Buy the tickets now, or we'll miss the boat.|Buy the tickets now, or we will miss the boat.", "Покупай билеты сейчас, а то упустим шанс.", "现在 就 买 票 ， 不然 就 错过 机会 了 。"],
          ["Everyone plays pickleball, so I jumped on the bandwagon.", "Все играют в пиклбол, вот и я поддался моде.", "大家 都 在 打 匹克球 ， 所以 我 也 跟风 了 。"],
          ["I'll cut to the chase: we need more money.|I will cut to the chase: we need more money.", "Сразу к главному: нам нужно больше денег.", "我 就 开门见山 了 ： 我们 需要 更 多 钱 。"],
          ["It took me a month to learn the ropes.", "Мне понадобился месяц, чтобы освоиться.", "我 花 了 一个月 才 摸清 门道 。"],
          ["Can you bring me up to speed on the project?", "Можешь ввести меня в курс дела по проекту?", "你 能 跟 我 说说 项目 的 最新 情况 吗 ？"],
        ],
        talk: [
          ["A", "Welcome to the team! Still learning the ropes?", "Добро пожаловать в команду! Ещё осваиваешься?", "欢迎 加入 ！ 还 在 熟悉 工作 吗 ？"],
          ["B", "Yes. Can you bring me up to speed?", "Да. Введёшь меня в курс дела?", "是 啊 。 你 能 跟 我 讲讲 最新 情况 吗 ？"],
          ["A", "I'll cut to the chase: the coffee machine is broken.|I will cut to the chase: the coffee machine is broken.", "Сразу к главному: кофемашина сломана.", "我 直接 说 重点 ： 咖啡机 坏 了 。"],
          ["B", "Now that's a real emergency.|Now that is a real emergency.", "Вот это уже настоящее ЧП.", "这 才 是 真正 的 紧急 情况 。"],
        ],
        pick: [
          ["Ты отправил покупателю цену. Теперь решать ему.", "你已经把价格发给买家，现在由他决定。", "The ball is in your court.", ["You dropped the ball.", "You missed the boat."], "in your court = твой ход. Drop the ball = оплошать, miss the boat = упустить шанс.", "in your court 是轮到你了。drop the ball 是搞砸，miss the boat 是错过机会。"],
          ["Коллега вернулась из отпуска, ты хочешь рассказать ей новости проекта.", "同事休假回来，你想告诉她项目的最新进展。", "Let me bring you up to speed.", ["Let me give you the cold shoulder.", "Let me show you the door."], "bring up to speed = ввести в курс. Show someone the door = выставить за дверь.", "bring up to speed 是告知最新情况。show someone the door 是把人赶走。"],
          ["Пока вы думали, дом мечты купили другие.", "你们还在考虑，理想的房子已经被别人买走了。", "We missed the boat.", ["We learned the ropes.", "We cut to the chase."], "miss the boat = упустить возможность.", "miss the boat 就是错失良机。"],
          ["Все вдруг начали печь хлеб на закваске, и он туда же.", "大家突然都在家做酸面包，他也跟着做。", "He jumped on the bandwagon.", ["He jumped to conclusions.", "He jumped the gun."], "bandwagon = делать как все. Jump the gun = начать слишком рано.", "bandwagon 是跟风。jump the gun 是操之过急。"],
        ],
        grammar: [
          ["Our new nurse is still ___ the ropes.", "learning", ["learned", "learns"], "is still + -ing: процесс идёт сейчас. Блок: learn the ropes.", "is still + -ing 表示正在进行。固定搭配：learn the ropes。"],
          ["Are you up ___ speed on the case?", "to", ["in", "with"], "В курсе дела — up to speed on something.", "“了解最新情况”是 up to speed on something。"],
        ],
        fix: [
          ["Let me cut at the chase: who ate my lunch?", "at", "to", "Перейти сразу к погоне — cut to the chase.", "“直接切到追逐戏”是 cut to the chase，用 to。"],
        ],
        para: [
          [["On my first day at work, I wanted to learn the ropes fast.", "So I pressed every button on the coffee machine.", "A minute later, there was coffee all over the floor.", "That's how I met my boss, who had just slipped on it."], "So — следствие желания освоиться, A minute later — после кнопок, on it — на кофе, который уже разлит.", "So 承接“想快点熟悉”，A minute later 在按按钮之后，on it 指已经洒了的咖啡。"],
        ],
      },
    ],
  },

  // ───────────────────────── id3 Birds, eggs and pigs
  {
    id: "id3",
    field: "talk",
    level: "B2",
    icon: "🐦",
    mark: "set",
    title: { en: "Birds, eggs and pigs", ru: "Птицы, яйца и свиньи", zh: "鸟、鸡蛋和猪" },
    tip: {
      ru: "• Пословицы говорят целиком: practice makes perfect, no pain, no gain. Глагол to be туда не добавляют.\n• У многих есть русская пара, но картинка другая: у нас два зайца, у американцев две птицы.\n• Американцы часто говорят только половину: «Well, the early bird…», и все понимают.\n• When pigs fly = никогда. Это шутливый отказ, начальнику так не отвечают.\n• О деньгах: dirt cheap и a rip-off — разговорные, worth every penny и tighten your belt — нейтральные.",
      zh: "• 谚语要整句说：practice makes perfect、no pain, no gain，不要加 be 动词。\n• 很多都有对应的中文：一石二鸟、早起的鸟儿有虫吃、熟能生巧。\n• 美国人常常只说一半：“Well, the early bird…”，大家都懂。\n• when pigs fly = 永远不可能。这是开玩笑的拒绝，不要对老板说。\n• 谈钱：dirt cheap 和 a rip-off 是口语；worth every penny 和 tighten your belt 比较中性。",
    },
    lessons: [
      {
        id: "id3l1",
        title: { en: "Big plans", ru: "Большие планы", zh: "宏伟计划" },
        words: [
          ["kill two birds with one stone", "убить двух зайцев одним выстрелом", "一石二鸟；一举两得", "", "Картинка: один камень, две птицы. Одно действие решает сразу две задачи. Нейтральное, никто не думает о настоящих птицах.", "画面：一块石头打中两只鸟。一个动作解决两件事。中性，和中文完全对应。"],
          ["put all your eggs in one basket", "поставить всё на одну карту", "把鸡蛋放在同一个篮子里；孤注一掷", "🧺", "Картинка: корзина упала — все яйца разбились. Обычно совет с don't: о деньгах, работе, поступлении. Нейтральное.", "画面：篮子一掉，鸡蛋全碎。通常和 don't 连用，劝人分散风险：理财、求职、申请学校。中性。"],
          ["bite off more than you can chew", "взять на себя слишком много", "贪多嚼不烂；揽了做不完的事", "", "Картинка: откусил столько, что не прожевать. О работе и обещаниях не по силам. Разговорное. Прошедшее: I bit off more than I could chew.", "画面：咬了一大口，嚼不动。指承担了超出能力的事。口语。过去时：I bit off more than I could chew。"],
          ["burn the midnight oil", "засиживаться за работой до ночи", "挑灯夜战；开夜车", "🕯️", "Картинка: раньше ночью жгли масляную лампу. Об учёбе и работе, а не о вечеринках. Нейтральное, чуть старомодное.", "画面：从前熬夜要点油灯。指学习或工作到深夜，不指玩通宵。中性，略有老派味道。"],
          ["when pigs fly", "когда рак на горе свистнет", "除非太阳从西边出来", "🐷", "Картинка: свиньи не летают, значит, никогда. Шутливое. Стоит в конце или отдельно: Sure, when pigs fly.", "画面：猪不会飞，所以永远不会发生。开玩笑的口气。放句末或单独说：Sure, when pigs fly。"],
          ["the early bird gets the worm", "кто рано встаёт, тому бог подаёт", "早起的鸟儿有虫吃", "🐦", "Картинка: ранней птице достаётся червяк. О том, кто пришёл первым или встал рано. Нейтральное. Говорят и catches the worm.", "画面：早起的鸟儿抓到虫。指早到或早起的人占便宜。中性。也说 catches the worm。"],
        ],
        sents: [
          ["I bike to work and kill two birds with one stone.", "Я езжу на работу на велосипеде и убиваю двух зайцев.", "我 骑车 上班 ， 一举两得 。"],
          ["Apply to five colleges. Don't put all your eggs in one basket.|Apply to five colleges. Do not put all your eggs in one basket.", "Подай документы в пять колледжей. Не ставь всё на одну карту.", "申请 五 所 大学 吧 。 别 把 鸡蛋 放 在 一个 篮子 里 。"],
          ["Three puppies? You bit off more than you can chew.", "Три щенка? Ты взял на себя слишком много.", "三 只 小狗 ？ 你 这 是 贪多 嚼 不 烂 。"],
          ["She's burning the midnight oil before her final exam.|She is burning the midnight oil before her final exam.", "Она сидит ночами перед последним экзаменом.", "期末 考试 前 ， 她 天天 挑灯夜战 。"],
          ["He'll wash the dishes when pigs fly.|He will wash the dishes when pigs fly.", "Он помоет посуду, когда рак на горе свистнет.", "他 会 洗碗 ？ 除非 太阳 从 西边 出来 。"],
          ["The early bird gets the worm and the parking spot.", "Кто рано встаёт, тому и место на парковке.", "早起 的 鸟儿 有 虫 吃 ， 还 有 停车位 。"],
        ],
        talk: [
          ["A", "Will your cousin ever pay you back?", "Твой двоюродный брат когда-нибудь вернёт тебе деньги?", "你 表弟 会 还 你 钱 吗 ？"],
          ["B", "Sure, when pigs fly.", "Конечно, когда рак на горе свистнет.", "会 啊 ， 等 太阳 从 西边 出来 。"],
          ["A", "Is that why you're working two jobs?|Is that why you are working two jobs?", "Ты поэтому работаешь на двух работах?", "所以 你 才 打 两 份 工 ？"],
          ["B", "Yes, and I bit off more than I can chew.", "Да, и я взял на себя слишком много.", "对 ， 结果 贪多 嚼 不 烂 。"],
        ],
        pick: [
          ["Друг хочет вложить все сбережения в одну криптовалюту. Отговори его.", "朋友想把全部积蓄投进一种加密货币。劝劝他。", "Don't put all your eggs in one basket.", ["Don't kill two birds with one stone.", "Don't burn the midnight oil."], "Все яйца в одной корзине = весь риск в одном месте.", "鸡蛋都在一个篮子里 = 风险全在一处。"],
          ["По дороге в спортзал ты заодно отправишь посылку. Ты доволен планом.", "去健身房的路上顺便寄包裹。你对这个安排很满意。", "I'll kill two birds with one stone.", ["I'll put all my eggs in one basket.", "I'll bite off more than I can chew."], "Один выход из дома, два дела сделаны.", "出一趟门，办两件事。"],
          ["Согласится ли твой кот принять ванну? Никогда в жизни. Скажи «никогда» шутливой идиомой.", "你家猫会愿意洗澡吗？用一个开玩笑的习语说“永远不会”。", "Sure, when pigs fly.", ["Sure, by all means.", "Sure, bright and early."], "when pigs fly = никогда. By all means = да, конечно, bright and early = рано утром.", "when pigs fly 是永远不会。by all means 是当然可以，bright and early 是一大早。"],
          ["Он взял шесть курсов и две работы и уже не справляется.", "他选了六门课，打两份工，已经撑不住了。", "He bit off more than he could chew.", ["He killed two birds with one stone.", "He bit his tongue."], "Взял больше, чем по силам. Bite your tongue = прикусить язык, промолчать.", "揽的事超出了能力。bite your tongue 是忍住不说。"],
        ],
        grammar: [
          ["We burned the midnight ___ to finish the grant.", "oil", ["lamp", "gas"], "Жгли масло в лампе: burn the midnight oil.", "从前点的是灯油：burn the midnight oil。"],
          ["Last year I ___ off more than I could chew.", "bit", ["bite", "bitten"], "Last year → прошедшее время: bite – bit – bitten.", "last year 用过去式：bite – bit – bitten。"],
        ],
        fix: [
          ["He'll say sorry when pigs swim.", "swim", "fly", "Невозможное — это летающие свиньи. Плавать они как раз умеют.", "不可能的事是猪会飞。猪其实会游泳。"],
        ],
        para: [
          [["Last Sunday, I decided to make dumplings for twenty people.", "Two hours later, I had only three dumplings and a very white kitchen.", "That's when I knew I had bitten off more than I could chew.", "So I ordered pizza, and everyone called it my best dish ever."], "Last Sunday → Two hours later → That's when → So: план, провал, вывод, спасение.", "Last Sunday → Two hours later → That's when → So：计划、失败、醒悟、补救。"],
        ],
      },
      {
        id: "id3l2",
        title: { en: "Money, money", ru: "Деньги, деньги", zh: "钱啊钱" },
        words: [
          ["worth every penny", "стоит каждого цента", "每一分钱都花得值", "🪙", "Картинка: ни один цент не потрачен зря. О дорогой, но хорошей вещи. Нейтральное, частое в отзывах: It was worth every penny.", "画面：一分钱都没白花。指贵但值得。中性，买家评价里很常见：It was worth every penny。"],
          ["dirt cheap", "дешевле некуда, за копейки", "便宜得很；白菜价", "", "Картинка: дешёвый, как грязь под ногами. Разговорное, это похвала цене. Very не добавляют: dirt уже значит «очень».", "画面：像泥土一样不值钱。口语，是在夸价格低。前面不加 very，dirt 已经表示“非常”。"],
          ["a rip-off", "обдираловка, грабёж", "宰人；坑钱", "😡", "Картинка: деньги с тебя будто содрали. О слишком высокой цене. Разговорное, в магазине вслух звучит грубовато. What a rip-off! Глагол: rip someone off.", "画面：钱像是被硬扯走的。指价格黑。口语，当着店员说有点冲。What a rip-off! 动词是 rip someone off。"],
          ["tighten your belt", "затянуть пояс, экономить", "勒紧裤腰带；省吃俭用", "", "Картинка: денег на еду меньше, ремень туже. Нейтральное, часто в новостях об экономике. О нескольких людях: tighten our belts.", "画面：吃得少了，腰带要勒紧。中性，经济新闻里常见。说几个人时用复数：tighten our belts。"],
          ["split it fifty-fifty", "разделить пополам", "一人一半；对半分", "", "Картинка: 50 % тебе, 50 % мне. О счёте, расходах, прибыли. Разговорное. Вместо it можно назвать вещь: split the bill fifty-fifty.", "画面：你 50%，我 50%。用于账单、开销、利润。口语。it 可换成具体的东西：split the bill fifty-fifty。"],
          ["money doesn't grow on trees", "деньги на деревьях не растут", "钱不是大风刮来的", "🌳", "Картинка: деньги не сорвёшь с ветки, как яблоки. Любимая фраза родителей. Разговорное, звучит как лёгкая нотация.", "画面：钱不能像苹果那样从树上摘。父母最爱说。口语，带点说教味。"],
        ],
        sents: [
          ["The mattress was expensive but worth every penny.", "Матрас был дорогой, но стоил каждого цента.", "床垫 很 贵 ， 但 每 分 钱 都 花 得 值 。"],
          ["The couch was dirt cheap, and now I know why.", "Диван стоил копейки, и теперь я знаю почему.", "沙发 是 白菜价 ， 现在 我 知道 为什么 了 。"],
          ["Nine dollars for airport water? What a rip-off!", "Девять долларов за воду в аэропорту? Ну и грабёж!", "机场 的 水 九 美元 ？ 太 宰人 了 ！"],
          ["We have to tighten our belts until payday.", "До зарплаты нам придётся затянуть пояса.", "发 工资 前 我们 得 勒紧 裤腰带 。"],
          ["Let's split it fifty-fifty, including the dessert.", "Давай разделим пополам, включая десерт.", "咱们 一人一半 吧 ， 甜点 也 算 。"],
          ["Turn off the lights. Money doesn't grow on trees!|Turn off the lights. Money does not grow on trees!", "Выключи свет. Деньги на деревьях не растут!", "把 灯 关 了 。 钱 不是 大风 刮来 的 ！"],
        ],
        talk: [
          ["A", "Dad, can I get this two-hundred-dollar hoodie?", "Пап, можно мне эту толстовку за двести долларов?", "爸 ， 我 能 买 这 件 两百 美元 的 卫衣 吗 ？"],
          ["B", "Money doesn't grow on trees.|Money does not grow on trees.", "Деньги на деревьях не растут.", "钱 不是 大风 刮来 的 。"],
          ["A", "We could split it fifty-fifty.", "Можем разделить пополам.", "我们 可以 一人一半 。"],
          ["B", "Deal. You pay first.", "Договорились. Ты платишь первым.", "成交 。 你 先 付 。"],
        ],
        pick: [
          ["Парковка стоит 60 долларов за час. Возмутись.", "停车一小时六十美元。你很气愤。", "What a rip-off!", ["It's dirt cheap!", "It's worth every penny!"], "rip-off = обдираловка. Dirt cheap — наоборот, за копейки.", "rip-off 是坑钱。dirt cheap 相反，是便宜得很。"],
          ["Сапоги были дорогие, но ты носишь их десять лет и доволен.", "靴子当时很贵，但穿了十年，你非常满意。", "They were worth every penny.", ["They were a rip-off.", "They were dirt cheap."], "Дорого, но не зря = worth every penny.", "贵但值得 = worth every penny。"],
          ["Зарплата стала меньше, семье надо экономить.", "收入减少了，家里得省着花。", "We need to tighten our belts.", ["We need to break the bank.", "We need to go on a shopping spree."], "tighten our belts = меньше тратить. Break the bank = разориться на покупке.", "tighten our belts 是省着花。break the bank 是花一大笔钱。"],
          ["Ужин на двоих. Ты хочешь, чтобы каждый заплатил половину.", "两个人吃饭，你希望各付一半。", "Let's split it fifty-fifty.", ["It's on me.", "It's on the house."], "It's on me = я угощаю, on the house = за счёт заведения.", "It's on me 是我请客，on the house 是店里请客。"],
        ],
        grammar: [
          ["Everything at the yard sale was ___ cheap.", "dirt", ["dirty", "dirtier"], "Усилитель — существительное dirt. Dirty cheap не говорят.", "用名词 dirt 来加强语气，不说 dirty cheap。"],
          ["Money doesn't ___ on trees, kids.", "grow", ["grows", "growing"], "После doesn't — глагол без -s.", "doesn't 后面用动词原形。"],
        ],
        fix: [
          ["That trip was worth every pennies.", "pennies", "penny", "После every — единственное число: every penny.", "every 后面用单数：every penny。"],
        ],
      },
      {
        id: "id3l3",
        title: { en: "Wise words", ru: "Мудрые слова", zh: "至理名言" },
        words: [
          ["it's not rocket science", "это не высшая математика, ничего сложного", "又不是造火箭；没那么难", "🚀", "Картинка: сложно строить ракеты, а не это. Разговорное. Осторожно: человеку, у которого не получается, звучит обидно.", "画面：造火箭才难，这个不难。口语。小心：对正做不好的人说，会伤人。"],
          ["no pain, no gain", "без труда не вытащишь и рыбку из пруда", "没有付出就没有收获", "💪", "Дословно: нет боли — нет результата. Любимая фраза в спортзале. Разговорное. Две части с no и запятая между ними.", "字面：没有痛苦，就没有收获。健身房名言。口语。两个 no，中间用逗号。"],
          ["it is what it is", "что есть, то есть; ничего не поделаешь", "事已至此；只能这样了", "🤷", "Дословно: это то, что оно есть. Говорят, когда изменить уже ничего нельзя. Разговорное. На чужое горе так не отвечают: холодно.", "字面：它就是这样。事情改变不了时说。口语。别人很伤心时不要说，显得冷漠。"],
          ["actions speak louder than words", "судят по делам, а не по словам", "行动胜于言语", "", "Картинка: поступки «говорят» громче слов. Когда обещаний много, а дела нет. Нейтральное, подходит и для речи, и для эссе.", "画面：行动比语言“说得更响”。用于光说不做的情况。中性，演讲和作文都能用。"],
          ["practice makes perfect", "повторение — мать учения", "熟能生巧", "🎹", "Дословно: практика делает совершенным. Подбадривают того, кто учится. Нейтральное. Practice — единственное число, глагол с -s.", "字面：练习造就完美。鼓励正在学习的人。中性。practice 是单数，动词加 -s。"],
          ["easy come, easy go", "легко пришло, легко ушло", "来得容易，去得也快", "💸", "Говорят спокойно, с пожатием плеч, о потере лёгких денег или вещи. Разговорное. Глаголы без окончаний, через запятую.", "轻松得来的钱或东西丢了，耸耸肩说一句。口语。动词不变形，中间用逗号。"],
        ],
        sents: [
          ["Just press the button. It's not rocket science.|Just press the button. It is not rocket science.", "Просто нажми кнопку. Ничего сложного.", "按 一下 按钮 就 行 。 又 不是 造 火箭 。"],
          ["My legs are shaking, but no pain, no gain.", "Ноги дрожат, но без труда нет результата.", "我 的 腿 在 抖 ， 不过 没有 付出 就 没有 收获 。"],
          ["The flight is canceled. It is what it is.", "Рейс отменён. Ничего не поделаешь.", "航班 取消 了 。 也 只能 这样 了 。"],
          ["Don't promise, just do it. Actions speak louder than words.|Do not promise, just do it. Actions speak louder than words.", "Не обещай, а сделай. Судят по делам, а не по словам.", "别 光 答应 ， 去 做 吧 。 行动 胜于 言语 。"],
          ["Your first pancakes will be ugly. Practice makes perfect.", "Первые блины будут некрасивыми. Повторение — мать учения.", "头 几 张 煎饼 会 很 难看 。 熟能生巧 嘛 。"],
          ["I won fifty dollars and lost it. Easy come, easy go.", "Я выиграл пятьдесят долларов и потерял их. Легко пришло, легко ушло.", "我 赢 了 五十 美元 ， 又 弄丢 了 。 来 得 容易 ， 去 得 也 快 。"],
        ],
        talk: [
          ["A", "How was your first day at the gym?", "Как прошёл первый день в спортзале?", "第一 天 去 健身房 怎么样 ？"],
          ["B", "I can't lift my fork.|I cannot lift my fork.", "Я не могу поднять вилку.", "我 连 叉子 都 举 不 起来 。"],
          ["A", "No pain, no gain!", "Без труда нет результата!", "没有 付出 就 没有 收获 ！"],
          ["B", "No fork, no dinner. Please feed me.", "Нет вилки — нет ужина. Покорми меня, пожалуйста.", "没有 叉子 就 没有 晚饭 。 请 喂 我 吧 。"],
        ],
        pick: [
          ["На свадьбе под открытым небом пошёл дождь. Изменить ничего нельзя, ты смирился.", "户外婚礼下雨了，改变不了，你接受了现实。", "It is what it is.", ["Practice makes perfect.", "No pain, no gain."], "it is what it is = принимаю то, чего не изменить.", "it is what it is 表示接受无法改变的事。"],
          ["Он каждую неделю обещает помочь с уборкой и ни разу не помог.", "他每周都答应帮忙打扫，却一次也没做。", "Actions speak louder than words.", ["Practice makes perfect.", "Easy come, easy go."], "Важны поступки, а не обещания.", "重要的是行动，不是承诺。"],
          ["Ты нашёл двадцать долларов и через минуту их потерял. Ты не расстроен.", "你捡到二十美元，一分钟后又丢了，但不难过。", "Easy come, easy go.", ["No pain, no gain.", "Actions speak louder than words."], "Легко досталось — не жалко потерять.", "来得容易，丢了也不心疼。"],
          ["Дочь только начала играть на скрипке и расстраивается. Подбодри её, чтобы она играла дальше.", "女儿刚学小提琴，很灰心。鼓励她继续练。", "Practice makes perfect.", ["Easy come, easy go.", "It is what it is."], "Чем больше играешь, тем лучше. It is what it is, наоборот, советует смириться.", "越练越好。it is what it is 反而是劝人认命。"],
        ],
        grammar: [
          ["Actions speak ___ than words.", "louder", ["loud", "loudest"], "Перед than — сравнительная форма: louder.", "than 前面用比较级：louder。"],
          ["Keep going! Practice ___ perfect.", "makes", ["make", "making"], "Practice — единственное число, глагол с -s.", "practice 是单数，动词加 -s。"],
        ],
        fix: [
          ["Boiling an egg is not rocket scientist.", "scientist", "science", "Идиома о науке, а не об учёном: rocket science.", "这个习语说的是科学，不是科学家：rocket science。"],
        ],
      },
    ],
  },

  // ───────────────────────── id4 Linking words for smart talk and writing
  {
    id: "id4",
    field: "talk",
    level: "C1",
    icon: "🧵",
    title: { en: "Linking words for smart talk and writing", ru: "Связки для умной речи и письма", zh: "高级表达和写作的连接词" },
    tip: {
      ru: "• Moreover, furthermore, nevertheless, consequently стоят в начале нового предложения или после точки с запятой; после них запятая.\n• Одной запятой две полные фразы не склеить: It rained; nevertheless, we went.\n• После hence часто стоит просто предмет: hence the name. После thus — форма на -ing: thus saving time.\n• Albeit вводит прилагательное или короткую фразу, а не целое предложение: good, albeit salty.\n• Эти слова для статей, писем и докладов. Дома говорят plus, still, so, basically.",
      zh: "• moreover、furthermore、nevertheless、consequently 放在新句开头或分号之后，后面加逗号。\n• 不能只用一个逗号连接两个完整的句子：It rained; nevertheless, we went。\n• hence 后面常直接跟名词：hence the name。thus 后面常跟 -ing：thus saving time。\n• albeit 后面接形容词或短语，不接完整句子：good, albeit salty。\n• 这些词适合论文、邮件和报告。在家聊天说 plus、still、so、basically。",
    },
    lessons: [
      {
        id: "id4l1",
        title: { en: "And, but, so: the formal set", ru: "И, но, поэтому — официально", zh: "正式的“而且、但是、所以”" },
        words: [
          ["moreover", "более того", "此外；而且", "", "Добавляет ещё один, часто более сильный довод в ту же сторону. Официальное: статья, доклад. В начале фразы, потом запятая: Moreover, …. В разговоре скажи plus.", "补充一个同方向、往往更有力的理由。正式：论文、报告。放句首，后面加逗号：Moreover, …。聊天时说 plus。"],
          ["furthermore", "кроме того, к тому же", "此外；再者", "", "Добавляет следующий довод, почти то же, что moreover. Официальное. Стоит в начале фразы или после точки с запятой, затем запятая.", "补充下一个理由，和 moreover 几乎一样。正式。放句首或分号后，后面加逗号。"],
          ["nevertheless", "тем не менее", "尽管如此；然而", "", "Вопреки сказанному: дождь был, но мы пошли. Официальное, пишется одним словом. Nevertheless, …. В разговоре: still или but.", "与前面所说的相反：下雨了，但还是去了。正式，连写成一个词。Nevertheless, …。聊天时说 still 或 but。"],
          ["consequently", "вследствие этого", "因此；结果", "", "Называет результат. Официальное, частое в отчётах. Consequently, + полное предложение. В разговоре: so.", "引出结果。正式，报告里常见。Consequently, + 完整句子。聊天时说 so。"],
          ["hence", "отсюда, вот почему", "因此；由此而来", "", "Официальное, иногда шутливое. Удобно тем, что дальше может стоять просто предмет без глагола: hence the name («отсюда и название»). Перед ним запятая.", "正式，有时带幽默。特点是后面可以只接名词，不用动词：hence the name（“名字由此而来”）。前面加逗号。"],
          ["thus", "таким образом, тем самым", "从而；因此", "", "Официальное, для письма. Частый шаблон: запятая + thus + -ing: thus saving money. В начале предложения: Thus, ….", "正式，多用于书面。常见句型：逗号 + thus + -ing：thus saving money。放句首：Thus, …。"],
        ],
        sents: [
          ["The apartment is tiny. Moreover, it has no windows.", "Квартира крошечная. Более того, в ней нет окон.", "公寓 很 小 。 而且 ， 连 窗户 都 没有 。"],
          ["The plan is expensive. Furthermore, nobody has read it.", "План дорогой. Кроме того, его никто не читал.", "这个 计划 很 贵 。 此外 ， 没有 人 看过 它 。"],
          ["It was pouring. Nevertheless, he wore his white shoes.", "Лило как из ведра. Тем не менее он надел белые туфли.", "外面 下着 大雨 。 尽管如此 ， 他 还是 穿 了 白鞋 。"],
          ["He missed the deadline. Consequently, he lost the grant.", "Он пропустил срок. Вследствие этого он лишился гранта.", "他 错过 了 截止 日期 。 因此 ， 他 失去 了 那 笔 经费 。"],
          ["My cat hates Mondays, hence the broken vase.", "Мой кот ненавидит понедельники, отсюда и разбитая ваза.", "我 的 猫 讨厌 星期一 ， 花瓶 就是 这么 碎 的 。"],
          ["The store cut its prices, thus attracting more customers.", "Магазин снизил цены, тем самым привлекая больше покупателей.|Магазин снизил цены и тем самым привлёк больше покупателей.", "商店 降 了 价 ， 从而 吸引 了 更 多 顾客 。"],
        ],
        talk: [
          ["A", "The budget is tight. Nevertheless, we need a new printer.", "Бюджет скромный. Тем не менее нам нужен новый принтер.", "预算 很 紧 。 尽管如此 ， 我们 需要 一 台 新 打印机 。"],
          ["B", "Is the old one that bad?", "Старый настолько плох?", "旧 的 那么 糟糕 吗 ？"],
          ["A", "It eats paper. Moreover, it prints everything in pink.", "Он жуёт бумагу. Более того, он печатает всё розовым.", "它 老 卡纸 。 而且 ， 什么 都 打 成 粉色 。"],
          ["B", "Even our tax forms? Hence the call from the IRS!", "Даже налоговые формы? Так вот почему звонили из налоговой!", "连 报税表 也 是 ？ 难怪 国税局 打 电话 来 ！"],
        ],
        pick: [
          ["Отчёт: он был болен, но на встречу всё-таки пришёл.", "写报告：他生病了，但还是来开会了。", "He was sick. Nevertheless, he attended the meeting.", ["He was sick. Consequently, he attended the meeting.", "He was sick. Furthermore, he attended the meeting."], "Вопреки болезни → nevertheless. Consequently показал бы, что он пришёл из-за болезни.", "生病却还是来了 → nevertheless。用 consequently 就成了因为生病才来。"],
          ["Отчёт: дорогу закрыли, и из-за этого отменили занятия.", "写报告：道路封闭，因此停课。", "The road was closed. Consequently, classes were canceled.", ["The road was closed. Nevertheless, classes were canceled.", "The road was closed. Likewise, classes were canceled."], "Причина → результат: consequently. Nevertheless = «тем не менее».", "原因 → 结果：consequently。nevertheless 是“尽管如此”。"],
          ["Статья: программа дешёвая, и вот ещё один довод за неё.", "写文章：这个软件便宜，再补充一个优点。", "The software is cheap. Moreover, it saves time.", ["The software is cheap. Nevertheless, it saves time.", "The software is cheap. Consequently, it saves time."], "Второй плюс в ту же сторону → moreover. Дешевизна не причина экономии времени.", "再加一个同方向的优点 → moreover。便宜并不是省时间的原因。"],
          ["Сообщение жене: купи молоко и хлеб. Что звучит по-человечески?", "给妻子发消息：买牛奶和面包。哪句听起来自然？", "Get some milk, and some bread too.", ["Get some milk. Furthermore, get some bread.", "Get some milk. Moreover, bread is required."], "Furthermore и moreover — для статей и докладов. В чате они звучат как приказ суда.", "furthermore 和 moreover 用于论文和报告。发消息时用，就像法院通知。"],
        ],
        grammar: [
          ["She grew up in Texas, ___ the cowboy boots.", "hence", ["because", "although"], "После hence может стоять просто предмет. Because и although требуют полного предложения.", "hence 后面可以只接名词。because 和 although 后面要接完整句子。"],
          ["The app saves your work every minute, thus ___ data loss.", "preventing", ["prevent", "prevented"], "Запятая + thus + -ing: следствие первой части.", "逗号 + thus + -ing，表示前半句带来的结果。"],
          ["The sample was small. ___, the trend was clear.", "Nevertheless", ["Consequently", "For example"], "Маленькая выборка мешает выводу, но тренд всё равно виден: это контраст.", "样本小本来不利，但趋势仍然清楚：这是转折。"],
        ],
        fix: [
          ["The floor is wet, hence of the yellow sign.", "of", "", "После hence предлог не нужен: hence the yellow sign.", "hence 后面不加介词：hence the yellow sign。"],
        ],
      },
      {
        id: "id4l2",
        title: { en: "Conditions and details", ru: "Условия и уточнения", zh: "条件和补充" },
        words: [
          ["regardless", "всё равно, несмотря ни на что", "不管怎样；照样", "", "Одно — в конце фразы: We went regardless. С предметом: regardless of the weather. Нейтральное, для речи и письма. Irregardless считается ошибкой.", "单独用放句末：We went regardless。后接名词：regardless of the weather。中性，口语书面都行。irregardless 被认为是错误用法。"],
          ["likewise", "так же, аналогично; взаимно", "同样；彼此彼此", "🤝", "Do likewise = сделать то же самое. В письме: Likewise, …. В разговоре ответ на Nice to meet you: Likewise! («Взаимно!»). Чуть официальное.", "do likewise = 照着做。书面：Likewise, …。口语里回应 Nice to meet you：Likewise!（“我也是！”）略正式。"],
          ["namely", "а именно", "即；也就是", "", "Называет точно, кто или что. Перед ним запятая, после него обычно без запятой. Официальное. Это не «например»: после namely идёт весь список.", "点明具体是谁、是什么。前面加逗号，后面一般不加。正式。不等于“例如”：namely 后面要列全。"],
          ["provided that", "при условии, что", "前提是；只要", "", "Ставит условие. Чуть официальнее, чем if; есть в договорах. Дальше настоящее время, а не will. That можно опустить. Запятая, если условие стоит первым.", "提出条件。比 if 正式，合同里常见。后面用一般现在时，不用 will。that 可省略。条件放句首时要加逗号。", 0, "set"],
          ["in the meantime", "пока что, тем временем", "在此期间；先", "⏳", "Что делать, пока ждёшь. Нейтральное, для речи и письма. В начале фразы с запятой: In the meantime, …; в конце без неё.", "等待期间做什么。中性，口语书面都行。放句首加逗号：In the meantime, …；放句末不加。", 0, "set"],
          ["albeit", "хотя и, пусть и", "尽管；虽然", "", "Произносится «ол-БИ-ит», три слога. Перед ним запятая, после него прилагательное, наречие или короткая фраза. Официальное, в речи звучит умно.", "读作 all-BE-it，三个音节。前面加逗号，后面接形容词、副词或短语。正式，口语里用显得有学问。"],
        ],
        sents: [
          ["It snowed all night, but we went regardless.", "Всю ночь шёл снег, но мы всё равно поехали.", "下 了 一整夜 雪 ， 但 我们 照样 去 了 。"],
          ["My boss left early, and I did likewise.", "Начальник ушёл пораньше, и я сделал так же.", "老板 提前 走 了 ， 我 也 跟着 走 了 。"],
          ["Only one person can stop him, namely his grandmother.", "Остановить его может только один человек, а именно его бабушка.", "只有 一个 人 能 拦住 他 ， 就是 他 奶奶 。"],
          ["You can borrow my car, provided that you wash it.", "Можешь взять мою машину при условии, что ты её помоешь.", "我 的 车 可以 借 你 ， 前提 是 你 把 它 洗 干净 。"],
          ["Dinner is at eight. In the meantime, have some chips.", "Ужин в восемь. А пока поешь чипсов.|Ужин в восемь. А пока поешьте чипсов.", "八点 吃 晚饭 。 先 吃 点 薯片 吧 。"],
          ["The soup was good, albeit a little salty.", "Суп был вкусный, хотя и немного пересоленный.", "汤 很 好喝 ， 尽管 有点 咸 。"],
        ],
        talk: [
          ["A", "The plumber can't come until Friday.|The plumber cannot come until Friday.", "Сантехник сможет прийти только в пятницу.", "水管工 星期五 才 能 来 。"],
          ["B", "What do we do in the meantime?", "А что нам делать до этого?", "那 在 这 之前 我们 怎么办 ？"],
          ["A", "We can shower at Mom's, provided that we call first.", "Можно мыться у мамы, при условии, что мы сначала позвоним.", "可以 去 妈妈 家 洗澡 ， 前提 是 先 打 电话 。"],
          ["B", "Great plan, albeit a dangerous one.", "Отличный план, хотя и опасный.", "好 主意 ， 尽管 有点 危险 。"],
        ],
        pick: [
          ["Новая соседка говорит: «Nice to meet you!» Ответь «Взаимно!».", "新邻居说：“Nice to meet you!”你回答“我也是！”", "Likewise!", ["Regardless!", "Never mind!"], "Likewise = взаимно. Never mind = забудь, неважно.", "likewise 是“我也是”。never mind 是“算了，没关系”。"],
          ["Квартира просторная, хоть и тёмная.", "公寓很宽敞，虽然有点暗。", "The apartment is big, albeit dark.", ["The apartment is big, hence dark.", "The apartment is big, namely dark."], "Уступка («хоть и») → albeit. Hence = «поэтому», namely = «а именно».", "让步（“虽然”）→ albeit。hence 是“因此”，namely 是“也就是”。"],
          ["Сын может пойти на вечеринку, но с условием: вернуться до десяти.", "儿子可以去派对，条件是十点前回来。", "You can go, provided that you're back by ten.", ["You can go, regardless of when you're back.", "You can go, even if you're not back by ten."], "Условие → provided that. Regardless и even if, наоборот, условие снимают.", "提条件用 provided that。regardless 和 even if 恰恰是不设条件。"],
          ["Стол освободится через полчаса. Пока ждёте, ты предлагаешь прогуляться.", "半小时后才有位子。等位时你提议去散步。", "Let's take a walk in the meantime.", ["Let's take a walk once and for all.", "Let's take a walk at the last minute."], "in the meantime = пока ждём. Once and for all = раз и навсегда.", "in the meantime 是在等待期间。once and for all 是一劳永逸。"],
        ],
        grammar: [
          ["Everyone pays the same, regardless ___ age.", "of", ["to", "from"], "Перед предметом — regardless of.", "后面接名词时用 regardless of。"],
          ["You can stay, provided that you ___ the dishes.", "wash", ["will wash", "washing"], "После provided that говорят о будущем в настоящем времени, как после if.", "provided that 后面和 if 一样，用一般现在时表示将来。"],
          ["I have only one weakness, ___ chocolate.", "namely", ["likewise", "albeit"], "Уточняем, какая именно слабость: namely = «а именно».", "说明具体是什么弱点：namely 是“也就是”。"],
        ],
        fix: [
          ["He finished the marathon, despite very slowly.", "despite", "albeit", "После despite нужен предмет, а slowly — наречие: albeit very slowly.", "despite 后面要接名词，slowly 是副词，所以用 albeit very slowly。"],
        ],
      },
      {
        id: "id4l3",
        title: { en: "Wrapping it up", ru: "Подводим итог", zh: "总结收尾" },
        words: [
          ["in short", "короче говоря", "总之；简而言之", "", "Одной фразой передаёт всё сказанное. Нейтральное, для речи и письма. В начале фразы, потом запятая: In short, ….", "用一句话概括前面的内容。中性，口语书面都行。放句首，后面加逗号：In short, …。", 0, "set"],
          ["all in all", "в общем и целом, если учесть всё", "总的来说", "", "Взвесили хорошее и плохое и дали общую оценку. Нейтрально-разговорное. Обычно в начале, с запятой: All in all, it was fun.", "好坏都算上之后，给出整体评价。中性偏口语。常放句首并加逗号：All in all, it was fun。", 0, "set"],
          ["to put it simply", "проще говоря", "简单来说", "", "Объясняешь сложное простыми словами. Нейтральное, для врачей, учителей, докладов. С запятой. Говорят и simply put.", "用简单的话解释复杂的事。中性，医生、老师、作报告都常用。后面加逗号。也说 simply put。", 0, "set"],
          ["to sum up", "подводя итог", "总结一下", "", "Знак, что ты заканчиваешь: последний слайд, конец письма. Нейтральное, чуть официальное. В начале, с запятой: To sum up, ….", "告诉听众你要收尾了：最后一页幻灯片、邮件结尾。中性略正式。放句首加逗号：To sum up, …。", 0, "set"],
          ["by and large", "по большей части, в целом", "大体上；基本上", "", "Верно почти всегда, но есть исключения. Нейтральное. Выражение моряков о ветре; слово large здесь не о размере. В начале — с запятой.", "多数情况如此，但有例外。中性。原是水手说风向的话，large 在这里不是“大”。放句首要加逗号。", 0, "set"],
          ["so to speak", "так сказать", "可以这么说；打个比方", "", "Предупреждает: это образ, не понимай буквально. Стоит после образного слова, часто в конце, через запятую. Нейтральное. Не «so to say».", "提醒对方：这是比喻，别按字面理解。放在比喻后面，常在句末，用逗号隔开。中性。不要说 so to say。", 0, "set"],
        ],
        sents: [
          ["No sleep, no coffee, no car. In short, a terrible morning.", "Ни сна, ни кофе, ни машины. Короче говоря, ужасное утро.", "没 睡觉 ， 没 咖啡 ， 没 车 。 总之 ， 糟糕 的 早晨 。"],
          ["It rained twice, but all in all, we had fun.", "Дважды шёл дождь, но в целом мы хорошо провели время.", "下 了 两 次 雨 ， 但 总的来说 ， 我们 玩 得 很 开心 。"],
          ["To put it simply, your computer is dead.", "Проще говоря, ваш компьютер умер.|Проще говоря, твой компьютер умер.", "简单来说 ， 你 的 电脑 报废 了 。"],
          ["To sum up, we need more time and more snacks.", "Подводя итог: нам нужно больше времени и больше снеков.", "总结 一下 ， 我们 需要 更 多 时间 和 更 多 零食 。"],
          ["By and large, our neighbors are friendly.", "По большей части наши соседи дружелюбные.|В целом наши соседи дружелюбные.", "大体上 ， 我们 的 邻居 都 很 友好 。"],
          ["The cat is the boss here, so to speak.", "Кошка здесь, так сказать, начальник.", "可以 这么 说 ， 猫 才 是 这里 的 老板 。"],
        ],
        talk: [
          ["A", "So, what's wrong with my laptop?|So, what is wrong with my laptop?", "Ну, что с моим ноутбуком?", "我 的 笔记本 电脑 怎么 了 ？"],
          ["B", "To put it simply, it drank your coffee.", "Проще говоря, он выпил ваш кофе.", "简单来说 ， 它 把 你 的 咖啡 喝 了 。"],
          ["A", "Can you save the patient, so to speak?", "А пациента, так сказать, можно спасти?", "那 这位 病人 还 有救 吗 ？"],
          ["B", "In short, no.", "Короче говоря, нет.", "总之 ， 没救 了 。"],
        ],
        pick: [
          ["Последний слайд доклада. Дай понять, что сейчас будет итог.", "报告的最后一页。告诉大家你要总结了。", "To sum up, sales are growing.", ["So to speak, sales are growing.", "On the other hand, sales are growing."], "to sum up = подводя итог. On the other hand вводит другую сторону вопроса.", "to sum up 是总结。on the other hand 引出另一方面。"],
          ["Ты в шутку называешь кухню своим офисом и смягчаешь образ: «так сказать».", "你开玩笑说厨房是你的办公室，想加一句“可以这么说”。", "The kitchen is my office, so to speak.", ["The kitchen is my office, to sum up.", "The kitchen is my office, in the meantime."], "so to speak показывает, что это образ, а не буквальный офис.", "so to speak 表示这是比喻，不是真的办公室。"],
          ["Объясни ребёнку сложную вещь простыми словами.", "用简单的话给孩子解释复杂的东西。", "To put it simply, the sun is a star.", ["To make matters worse, the sun is a star.", "As a result, the sun is a star."], "to put it simply = проще говоря. To make matters worse = что ещё хуже.", "to put it simply 是简单来说。to make matters worse 是更糟的是。"],
          ["Чемодан потеряли, зато всё остальное понравилось. Дай общую оценку поездке.", "行李丢了，但其他都很好。给这次旅行一个总体评价。", "All in all, it was a great trip.", ["To make matters worse, it was a great trip.", "In the meantime, it was a great trip."], "all in all = если взвесить и плюсы, и минусы.", "all in all 是把好坏都算上，给出总评。"],
        ],
        grammar: [
          ["By and ___, the new system works well.", "large", ["largely", "larger"], "Застывшее выражение: by and large.", "固定说法：by and large。"],
          ["To ___ it simply, we're out of money.", "put", ["make", "take"], "Put здесь — «выразить словами»: to put it simply.", "put 在这里是“表达、说”：to put it simply。"],
          ["He's the captain of this kitchen, so to ___.", "speak", ["talk", "tell"], "Так сказать — so to speak.", "“可以这么说”是 so to speak。"],
        ],
        fix: [
          ["All on all, it was a good year.", "on", "in", "В общем и целом — all in all.", "“总的来说”是 all in all。"],
        ],
        para: [
          [["Last summer, my uncle bought a very old boat.", "It had no engine and, moreover, a big hole in the floor.", "Nevertheless, he taped the hole and took us all for a ride.", "In short, we are now a family of excellent swimmers."], "Сначала лодка и a big hole, потом the hole (уже известная дыра), In short — итог.", "先有船和 a big hole，再说 the hole（已提到的洞），In short 作总结。"],
        ],
      },
    ],
  },
];
