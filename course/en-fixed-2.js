// course/en-fixed-2.js — Fixed expressions (talk) for Russian and Chinese speakers, part 2 (fx5–fx8)
export const UNITS = [
  // ───────────────────────── fx5 Pairs and comparisons
  {
    id: "fx5",
    field: "talk",
    level: "B2",
    icon: "⚖️",
    mark: "set",
    title: { en: "Pairs and comparisons", ru: "Парные выражения и сравнения", zh: "成对短语和比较" },
    tip: {
      ru: "• Порядок слов в парах застыл: pros and cons, safe and sound. Наоборот не говорят.\n• Союз тоже не меняется: more or less (не and), give or take (не and).\n• better … than …: better late than never, better safe than sorry. Глагол не нужен.\n• the more, the merrier — «чем…, тем…», перед обоими сравнениями стоит the.\n• as … as — «такой же, как»: as good as new, as soon as possible.",
      zh: "• 成对短语的顺序是固定的：pros and cons、safe and sound，不能颠倒。\n• 连词也不能换：more or less（不用 and）、give or take（不用 and）。\n• better … than …：better late than never、better safe than sorry，不需要动词。\n• the more, the merrier 是“越…越…”，两个比较级前都要有 the。\n• as … as 是“和…一样”：as good as new、as soon as possible。",
    },
    lessons: [
      {
        id: "fx5l1",
        title: { en: "Word pairs", ru: "Слова парами", zh: "成双成对的词" },
        words: [
          ["back and forth", "туда-сюда, взад-вперёд", "来来回回", "↔️", "О движении и о долгих обсуждениях: go back and forth = никак не решить. Не «there and here».", "可指移动，也可指反复讨论：go back and forth = 拿不定主意。"],
          ["pros and cons", "плюсы и минусы, за и против", "利弊", "", "Для решений, подходит и для статьи. С глаголами weigh и list. Порядок не меняется.", "做决定时用，论文也可以。常和 weigh、list 连用。顺序不能颠倒。"],
          ["ups and downs", "взлёты и падения", "起起落落", "🎢", "О жизни, отношениях, карьере. Обычно во множественном числе.", "说人生、感情、事业。通常用复数。"],
          ["safe and sound", "целый и невредимый", "平安无事", "", "О людях и животных после дороги или опасности. Sound здесь — «здоровый», а не «звук».", "人或动物经历旅途或危险之后。sound 在这里是“健康完好”，不是“声音”。"],
          ["peace and quiet", "тишина и покой", "清静", "🧘", "То, о чём мечтают родители и соседи. Quiet здесь существительное; не путай с quite.", "父母和邻居最想要的东西。quiet 在这里是名词，别写成 quite。"],
          ["sick and tired of", "сыт по горло, надоело до смерти", "烦透了；受够了", "😤", "Разговорное, эмоциональное. Дальше предмет или глагол с -ing. Болезнь ни при чём.", "口语，情绪强烈。后面接名词或 -ing。和生病无关。"],
        ],
        sents: [
          ["He drives back and forth between two cities.", "Он ездит туда-сюда между двумя городами.", "他 开车 在 两 个 城市 之间 来回 跑 。"],
          ["Let's list the pros and cons of moving.", "Давай выпишем плюсы и минусы переезда.", "我们 列 一下 搬家 的 利弊 吧 。"],
          ["Every marriage has its ups and downs.", "В каждом браке бывают взлёты и падения.", "每 段 婚姻 都 有 起起落落 。"],
          ["The kids got home safe and sound.", "Дети добрались домой целыми и невредимыми.", "孩子们 平安 到 家 了 。"],
          ["All I want is some peace and quiet.", "Всё, чего я хочу, — это тишина и покой.", "我 只 想 要 一点 清静 。"],
          ["I'm sick and tired of instant noodles.|I am sick and tired of instant noodles.", "Я сыт по горло лапшой быстрого приготовления.|Мне до смерти надоела лапша быстрого приготовления.", "方便面 我 真 是 吃 够 了 。"],
        ],
        talk: [
          ["A", "So, are we moving to Seattle or not?", "Ну что, переезжаем в Сиэтл или нет?", "那 我们 到底 搬 不 搬 去 西雅图 ？"],
          ["B", "We've been going back and forth for a month.|We have been going back and forth for a month.", "Мы уже месяц решаем: то да, то нет.", "我们 来回 纠结 了 一 个 月 了 。"],
          ["A", "Okay, pros and cons. You start.", "Ладно, плюсы и минусы. Начинай ты.", "好 ， 说说 利弊 。 你 先 来 。"],
          ["B", "Pro: peace and quiet. Con: rain, rain and rain.", "Плюс: тишина и покой. Минус: дождь, дождь и дождь.", "好处 ： 清静 。 坏处 ： 下雨 ， 下雨 ， 还是 下雨 。"],
        ],
        pick: [
          ["Кот пропадал три дня и вернулся целым и невредимым.", "猫失踪三天后平安回来了。", "The cat came back safe and sound.", ["The cat came back sound and safe.", "The cat came back safe and loud."], "Порядок застыл: safe and sound. Loud — «громкий», такого блока нет.", "顺序固定：safe and sound。loud 是“大声的”，没有这种搭配。"],
          ["Соседская музыка каждую ночь. Терпение кончилось.", "邻居每晚放音乐，你受够了。", "I'm sick and tired of this music.", ["I'm sick and tired from this music.", "I'm ill and tired of this music."], "Блок целиком: sick and tired of. Ill — это уже настоящая болезнь.", "整体记：sick and tired of。ill 是真的生病。"],
          ["Перед покупкой дома надо взвесить все за и против.", "买房之前要权衡利弊。", "Let's weigh the pros and cons.", ["Let's weigh the cons and pros.", "Let's weigh the for and the against."], "Только pros and cons, и именно в таком порядке.", "只能说 pros and cons，顺序也不能变。"],
          ["Проект шёл неровно: то успех, то провал.", "项目时好时坏。", "The project had its ups and downs.", ["The project had its downs and ups.", "The project was upside down."], "ups and downs = взлёты и падения, upside down = вверх ногами.", "ups and downs 是起起落落，upside down 是上下颠倒。"],
        ],
        grammar: [
          ["The kids are asleep. Finally, some peace and ___.", "quiet", ["quite", "quietly"], "Тишина и покой — peace and quiet. Quite значит «довольно».", "“清静”是 peace and quiet。quite 是“相当”。"],
          ["He walked ___ and forth, waiting for the results.", "back", ["front", "there"], "Взад-вперёд — back and forth.", "“走来走去”是 back and forth。"],
        ],
        fix: [
          ["I'm sick and tired from washing your socks.", "from", "of", "После sick and tired идёт of.", "sick and tired 后面用 of。"],
        ],
      },
      {
        id: "fx5l2",
        title: { en: "Better late than never", ru: "Лучше поздно, чем никогда", zh: "迟到总比不到好" },
        words: [
          ["more or less", "более или менее, почти", "差不多；基本上", "", "Приблизительно или почти готово. Союз or, не and.", "大致如此或基本完成。用 or，不用 and。"],
          ["give or take", "плюс-минус", "上下；左右", "📏", "После числа: an hour, give or take. А give and take — взаимные уступки.", "放在数字之后：an hour, give or take。give and take 则是互相让步。"],
          ["as soon as possible", "как можно скорее", "尽快", "🚀", "В переписке часто ASAP. Начальнику вежливее: at your earliest convenience.", "消息里常写 ASAP。对上级更礼貌的说法是 at your earliest convenience。"],
          ["better safe than sorry", "лучше перестраховаться", "有备无患；小心为妙", "🦺", "Говорят, когда берут зонт, запасной ключ или лишнюю зарядку.", "带伞、备用钥匙时常说。"],
          ["better late than never", "лучше поздно, чем никогда", "迟到总比不到好", "", "Полностью совпадает с русским. Себе говорят в шутку, другому — с лёгким упрёком.", "说自己时是自嘲，说别人时略带责备。"],
          ["first come, first served", "кто первый пришёл, того и обслужили", "先到先得", "🎟️", "Правило очереди: без брони. Served с -d на конце: «обслужен».", "不能预订的规则。served 是过去分词，表示“被接待”。"],
        ],
        sents: [
          ["The report is more or less finished.", "Отчёт более или менее готов.|Отчёт почти готов.", "报告 基本上 写 完 了 。"],
          ["It's fifty miles from here, give or take.|It is fifty miles from here, give or take.", "Отсюда миль пятьдесят, плюс-минус.", "从 这儿 过去 五十 英里 左右 。"],
          ["Please send me the file as soon as possible.", "Пожалуйста, пришлите мне файл как можно скорее.|Пожалуйста, пришли мне файл как можно скорее.", "请 尽快 把 文件 发 给 我 。"],
          ["Take two chargers, better safe than sorry.", "Возьми две зарядки, лучше перестраховаться.", "带 两 个 充电器 吧 ， 有备无患 。"],
          ["He replied in May. Better late than never!", "Он ответил в мае. Лучше поздно, чем никогда!", "他 五月 才 回复 。 迟到 总 比 不到 好 ！"],
          ["Free T-shirts are first come, first served.", "Бесплатные футболки: кто первый пришёл, тот и получил.", "免费 T恤 先到先得 。"],
        ],
        talk: [
          ["A", "Is the paper ready?", "Статья готова?", "论文 写 好 了 吗 ？"],
          ["B", "More or less. Two more pages, give or take.", "Более или менее. Ещё страницы две, плюс-минус.", "差不多 了 。 大概 还 差 两 页 左右 。"],
          ["A", "It was due yesterday! Send it as soon as possible.", "Её надо было сдать вчера! Отправляй как можно скорее.", "昨天 就 该 交 了 ！ 尽快 发 过去 吧 。"],
          ["B", "Well, better late than never.", "Ну, лучше поздно, чем никогда.", "唉 ， 晚 交 总 比 不 交 好 。"],
        ],
        pick: [
          ["Места в зале не бронируют: кто раньше пришёл, тот и сел.", "座位不能预订，先来的先坐。", "Seats are first come, first served.", ["Seats are first things first.", "Seats are at first come."], "first come, first served = в порядке прихода. First things first = сначала главное.", "first come, first served 是先到先得。first things first 是先做最重要的。"],
          ["Дорога займёт часа три, плюс-минус.", "车程大约三小时，上下差一点。", "It's a three-hour drive, give or take.", ["It's a three-hour drive, take it or leave it.", "It's a three-hour drive, give and take."], "give or take = плюс-минус. Take it or leave it = не хочешь — не надо, give and take = взаимные уступки.", "give or take 是上下、左右。take it or leave it 是要不要随你，give and take 是互相让步。"],
          ["Друг поздравил тебя с днём рождения через неделю. Пошути.", "朋友晚了一周才祝你生日快乐。开个玩笑。", "Better late than never!", ["Better later than ever!", "Better than ever!"], "Лучше поздно, чем никогда = better late than never. Better than ever = лучше, чем когда-либо.", "“迟到总比不到好”是 better late than never。better than ever 是“比以往都好”。"],
          ["На небе одно облако. Ты берёшь зонт на всякий случай.", "天上只有一朵云，你还是带了伞。", "Better safe than sorry.", ["Better safe than never.", "Better sorry than safe."], "Лучше перестраховаться, чем потом жалеть: сначала safe, потом sorry.", "宁可小心，免得后悔：先 safe，后 sorry。"],
        ],
        grammar: [
          ["Please call the doctor as ___ as possible.", "soon", ["sooner", "soonest"], "Между as … as стоит простая форма, без -er и -est.", "as … as 中间用原级，不加 -er 或 -est。"],
          ["I locked the door twice. Better safe ___ sorry.", "than", ["then", "that"], "После сравнения — than («чем»). Then — «потом».", "比较用 than（比）。then 是“然后”。"],
        ],
        fix: [
          ["The apartment is more and less clean.", "and", "or", "Более или менее — more or less. More and more — «всё больше».", "“差不多”是 more or less。more and more 是“越来越”。"],
          ["The repair costs 500 dollars, give and take.", "and", "or", "Плюс-минус — give or take.", "“上下、左右”是 give or take。"],
        ],
      },
      {
        id: "fx5l3",
        title: { en: "Comparisons and small steps", ru: "Сравнения и маленькие шаги", zh: "比较和一点一滴" },
        words: [
          ["easier said than done", "легко сказать (да трудно сделать)", "说起来容易做起来难", "", "Ответ на слишком простой совет. No sooner said than done — наоборот, «сказано — сделано».", "回应过于轻巧的建议。no sooner said than done 相反，是“说到做到，立刻办好”。"],
          ["the more, the merrier", "чем больше народу, тем веселее", "人多热闹", "🥳", "Приглашаешь ещё гостей. Merrier — «веселее», слово живёт почти только здесь.", "欢迎更多人加入。merrier 是“更欢乐”，平时很少单独用。"],
          ["as good as new", "как новенький", "跟新的一样", "✨", "О вещи после ремонта или чистки; в шутку — о человеке после болезни.", "指修好或洗净的东西；也可开玩笑说病愈的人。"],
          ["little by little", "мало-помалу, понемногу", "一点一点地", "🌱", "О медленном прогрессе. Не «by little» и не «little to little».", "指缓慢的进步。介词用 by，不用 to。"],
          ["once and for all", "раз и навсегда", "一劳永逸；彻底", "", "Когда устал от проблемы и хочешь закрыть её окончательно.", "厌倦了某个问题，想彻底了结。"],
          ["like night and day", "как небо и земля", "天壤之别", "🌗", "Об огромной разнице. По-английски сравнивают ночь и день, а не небо и землю.", "差别极大。英语比的是夜和昼，不是天和地。"],
        ],
        sents: [
          ["Just relax? That's easier said than done.|Just relax? That is easier said than done.", "Просто расслабиться? Легко сказать!", "放松 一点 ？ 说 起来 容易 做 起来 难 。"],
          ["Bring your friends, the more, the merrier!", "Приводи друзей, чем больше, тем веселее!", "把 朋友 都 带来 吧 ， 人 多 热闹 ！"],
          ["They fixed my bike, and it's as good as new.|They fixed my bike, and it is as good as new.", "Мой велосипед починили, и он как новенький.", "我 的 自行车 修 好 了 ， 跟 新 的 一样 。"],
          ["Little by little, her English is getting better.", "Мало-помалу её английский становится лучше.", "她 的 英语 在 一点 一点 地 进步 。"],
          ["Let's settle this once and for all.", "Давай решим это раз и навсегда.", "我们 把 这 件 事 彻底 解决 了 吧 。"],
          ["My two jobs are like night and day.", "Две мои работы — как небо и земля.|Мои две работы — как небо и земля.", "我 的 两 份 工作 简直 是 天壤之别 。"],
        ],
        pick: [
          ["Друг советует: «Просто вставай в пять утра!» Возрази: сказать-то легко.", "朋友建议：“早上五点起床就行！”你觉得没那么简单。", "That's easier said than done.", ["No sooner said than done.", "That's said and done."], "easier said than done = легко сказать. No sooner said than done = сказано — сделано.", "easier said than done 是说着容易做着难。no sooner said than done 是说完马上就做好。"],
          ["Гости спрашивают, можно ли привести ещё двоих. Ты только за.", "客人问能不能再带两个人，你非常欢迎。", "Sure, the more, the merrier!", ["Sure, the many, the merry!", "Sure, more or less!"], "Чем больше, тем веселее: the + сравнение, the + сравнение.", "“越…越…”：the + 比较级，the + 比较级。"],
          ["После чистки старое пальто выглядит как новое.", "旧大衣洗过之后像新的一样。", "My coat is as good as new.", ["My coat is as new as good.", "My coat is good for new."], "Застывшее сравнение: as good as new.", "固定比较：as good as new。"],
          ["Город до и после ремонта отличается как небо и земля.", "城市改造前后有天壤之别。", "The difference is like night and day.", ["The difference is like sky and ground.", "The difference is day after day."], "По-английски разница — как ночь и день. Day after day = изо дня в день.", "英语说差别像夜与昼。day after day 是日复一日。"],
        ],
        grammar: [
          ["She paid off the loan once and for ___.", "all", ["ever", "every"], "Раз и навсегда — once and for all.", "“一劳永逸”是 once and for all。"],
          ["The ___ you practice, the easier it gets.", "more", ["most", "much"], "«Чем…, тем…» = the + сравнительная степень дважды.", "“越…越…”是两个 the + 比较级。"],
        ],
        fix: [
          ["Little to little, the kitchen turned into a library.", "to", "by", "Мало-помалу — little by little, как step by step.", "“一点一点”是 little by little，和 step by step 一样。"],
        ],
        para: [
          [["Last month I decided to quit sugar once and for all.", "That was easier said than done, because our office is full of cookies.", "So I started small, with one cookie less every day.", "Little by little, it worked, and now I only dream about chocolate."], "That отсылает к решению, So вводит новый план, Little by little — итог.", "That 指那个决定，So 引出新办法，Little by little 是结果。"],
        ],
      },
    ],
  },

  // ───────────────────────── fx6 Collocations
  {
    id: "fx6",
    field: "talk",
    level: "B1",
    icon: "🧲",
    mark: "set",
    title: { en: "Collocations: which word goes with which", ru: "Сочетаемость: какое слово с каким", zh: "词语搭配：哪个词配哪个词" },
    tip: {
      ru: "• Дождь, снег и движение по-английски «тяжёлые»: heavy rain, heavy snow, heavy traffic.\n• Кофе, чай и акцент «сильные»: strong coffee, strong tea, a strong accent.\n• Простуду ловят (catch a cold), таблетки берут (take pills), а не пьют.\n• Обещания ломают (break), секреты держат (keep), доклады дают (give).\n• take an exam — сдавать, pass an exam — сдать успешно.",
      zh: "• 雨、雪、车流都是“重”的：heavy rain、heavy snow、heavy traffic。\n• 咖啡、茶、口音都是“强”的：strong coffee、strong tea、a strong accent。\n• 感冒是 catch a cold；吃药是 take medicine，不用 eat。\n• 违背诺言是 break，保守秘密是 keep，做报告是 give。\n• take an exam 是参加考试，pass an exam 是考试通过。",
    },
    lessons: [
      {
        id: "fx6l1",
        title: { en: "Heavy, strong, light, tight", ru: "Heavy, strong, light, tight", zh: "heavy、strong、light、tight" },
        words: [
          ["heavy rain", "сильный дождь", "大雨", "🌧️", "Не strong и не big rain. Глагол: It's raining heavily (или hard).", "不说 big rain 或 strong rain。动词：It's raining heavily（或 hard）。"],
          ["heavy traffic", "плотное движение, пробки", "交通拥堵", "🚗", "Сама пробка — a traffic jam. Traffic неисчисляемое: не «many traffics».", "具体的一次堵车是 a traffic jam。traffic 不可数，不说 many traffics。"],
          ["strong coffee", "крепкий кофе", "浓咖啡", "☕", "Так же strong tea. Противоположность — weak. Не «hard» и не «thick».", "同样说 strong tea。反义词 weak（淡）。不说 thick。"],
          ["a strong accent", "сильный акцент", "很重的口音", "", "Можно и a heavy / thick accent, но не «big». Лёгкий — a slight accent.", "也可以说 a heavy / thick accent，但不说 big。轻微的是 a slight accent。"],
          ["a light sleeper", "человек, который чутко спит", "睡觉很轻的人", "", "Просыпается от любого звука. Противоположность — a heavy sleeper: такого не разбудишь.", "一点声音就醒。反义：a heavy sleeper，怎么叫都不醒。"],
          ["a tight schedule", "плотный график", "很紧的日程", "🗓️", "Tight — «тугой»: времени впритык. Так же a tight budget. Свободнее — flexible.", "时间排得满满的。同样说 a tight budget（预算紧）。灵活的是 flexible。"],
        ],
        sents: [
          ["The game was canceled because of heavy rain.", "Матч отменили из-за сильного дождя.|Игру отменили из-за сильного дождя.", "比赛 因为 大雨 取消 了 。"],
          ["We left early to avoid heavy traffic.", "Мы выехали пораньше, чтобы не попасть в пробки.", "我们 早早 出发 ， 免得 堵车 。"],
          ["I need strong coffee before this meeting.", "Перед этим совещанием мне нужен крепкий кофе.|Мне нужен крепкий кофе перед этим совещанием.", "开会 前 我 得 来 杯 浓 咖啡 。"],
          ["My uncle speaks English with a strong accent.", "Мой дядя говорит по-английски с сильным акцентом.", "我 叔叔 说 英语 口音 很 重 。"],
          ["Walk quietly, the baby is a light sleeper.", "Ходи тихо, малыш спит очень чутко.", "走路 轻 点 ， 宝宝 睡觉 很 轻 。"],
          ["We have a tight schedule this week.", "На этой неделе у нас плотный график.|У нас на этой неделе плотный график.", "我们 这 周 日程 很 紧 。"],
        ],
        talk: [
          ["A", "You look tired. Bad night?", "Вид у тебя усталый. Плохая ночь?", "你 看起来 很 累 。 没 睡 好 ？"],
          ["B", "I'm a light sleeper, and there was heavy rain.|I am a light sleeper, and there was heavy rain.", "Я сплю чутко, а шёл сильный дождь.", "我 睡觉 很 轻 ， 昨晚 又 下 大雨 。"],
          ["A", "Strong coffee, then?", "Тогда крепкий кофе?", "那 来 杯 浓 咖啡 ？"],
          ["B", "Two, please. I've got a tight schedule today.|Two, please. I have got a tight schedule today.", "Два, пожалуйста. У меня сегодня плотный график.", "来 两 杯 吧 。 我 今天 日程 很 紧 。"],
        ],
        pick: [
          ["За окном льёт как из ведра. Скажи об этом.", "外面下着大雨。", "There's heavy rain outside.", ["There's strong rain outside.", "There's big rain outside."], "С rain и snow — только heavy. А вот ветер strong: strong wind.", "rain 和 snow 用 heavy。风才用 strong：strong wind。"],
          ["Вы опоздали из-за плотного движения.", "你们因为堵车迟到了。", "We're late because of heavy traffic.", ["We're late because of strong traffic.", "We're late because of many traffics."], "Heavy traffic, и слово traffic не имеет множественного числа.", "搭配是 heavy traffic，traffic 没有复数。"],
          ["Попроси в кафе крепкий чай.", "在咖啡馆点一杯浓茶。", "Strong tea, please.", ["Hard tea, please.", "Thick tea, please."], "Крепкий чай — strong tea. Hard tea в США — это чай с алкоголем, thick — густой.", "浓茶是 strong tea。hard tea 在美国是含酒精的茶，thick 是浓稠的。"],
          ["Дни расписаны по минутам, свободного времени нет.", "每天都排得满满的，没有空闲。", "I'm on a tight schedule.", ["I'm on a dense schedule.", "I'm on a flexible schedule."], "Плотный график — tight schedule. Flexible — наоборот, гибкий.", "日程很紧是 tight schedule。flexible 相反，是灵活的。"],
        ],
        grammar: [
          ["He wakes up when a cat walks by. He's a ___ sleeper.", "light", ["heavy", "weak"], "Чутко спит — a light sleeper, крепко — a heavy sleeper.", "睡得轻是 a light sleeper，睡得沉是 a heavy sleeper。"],
          ["The new nurse speaks with a ___ Texas accent.", "strong", ["big", "hard"], "Сильный акцент — strong (ещё heavy или thick), но не big.", "口音重用 strong（也可用 heavy 或 thick），不用 big。"],
        ],
        fix: [
          ["Strong snow closed the airport for two days.", "Strong", "Heavy", "Сильный снег — heavy snow, как и heavy rain.", "大雪是 heavy snow，和 heavy rain 一样。"],
        ],
      },
      {
        id: "fx6l2",
        title: { en: "Colds, promises and lies", ru: "Простуды, обещания и ложь", zh: "感冒、诺言和谎言" },
        words: [
          ["catch a cold", "простудиться", "感冒；着凉", "🤧", "Cold здесь — «простуда», с артиклем a. Get cold — просто замёрзнуть.", "这里 cold 是名词“感冒”，要加 a。get cold 只是觉得冷。"],
          ["take medicine", "принимать лекарство", "吃药", "💊", "По-английски лекарство не «пьют» и не «едят»: take pills, take vitamins.", "英语不说 eat medicine，药片、维生素也用 take。"],
          ["break a promise", "нарушить обещание", "违背诺言；食言", "💔", "Буквально «сломать». Сдержать обещание — keep a promise.", "字面是“打破”。遵守诺言是 keep a promise。"],
          ["keep a secret", "хранить секрет", "保守秘密", "🤫", "Can you keep a secret? — классическое начало сплетни. Не «hold a secret».", "Can you keep a secret? 是八卦的经典开场白。不说 protect a secret。"],
          ["a white lie", "ложь во благо, безобидная ложь", "善意的谎言", "", "Маленькая неправда из вежливости: «Очень вкусно!». Глагол — tell.", "出于礼貌的小谎：“真好吃！”动词用 tell。"],
          ["a big deal", "что-то важное, большое дело", "大事；了不起的事", "", "Чаще в отрицании: It's no big deal = ничего страшного. О торговле речи нет.", "多用于否定：It's no big deal = 没什么大不了。和生意无关。"],
        ],
        sents: [
          ["You'll catch a cold in that T-shirt.|You will catch a cold in that T-shirt.", "Ты простудишься в этой футболке.|В этой футболке ты простудишься.", "穿 这 件 T恤 你 会 感冒 的 。"],
          ["Take your medicine after breakfast.", "Прими лекарство после завтрака.|Принимай лекарство после завтрака.", "早饭 后 记得 吃 药 。"],
          ["She has never broken a promise.", "Она ещё ни разу не нарушила обещание.|Она ни разу не нарушила обещание.", "她 从来 没有 违背 过 诺言 。"],
          ["My brother can't keep a secret for five minutes.|My brother cannot keep a secret for five minutes.", "Мой брат и пяти минут не может хранить секрет.", "我 哥哥 连 五 分钟 都 守 不 住 秘密 。"],
          ["Sometimes a white lie saves the evening.", "Иногда ложь во благо спасает вечер.", "有时候 一 个 善意 的 谎言 能 拯救 整 个 晚上 。"],
          ["Relax, it's not a big deal.|Relax, it is not a big deal.", "Расслабься, ничего страшного.", "放松 点 ， 没 什么 大不了 的 。"],
        ],
        talk: [
          ["A", "Can you keep a secret? Your mug is broken.", "Умеешь хранить секреты? Твоя кружка разбилась.", "你 能 保守 秘密 吗 ？ 你 的 杯子 碎 了 。"],
          ["B", "No big deal. But who broke it?", "Ничего страшного. А кто её разбил?", "没事 。 不过 是 谁 打碎 的 ？"],
          ["A", "Let's say it was the cat.", "Скажем, что это кот.", "就 说 是 猫 干 的 吧 。"],
          ["B", "That's not a white lie. We don't have a cat!|That is not a white lie. We do not have a cat!", "Это не ложь во благо. У нас нет кота!", "这 可 不 是 善意 的 谎言 。 我们 没有 猫 ！"],
        ],
        pick: [
          ["Врач объясняет: таблетки — утром.", "医生说：早上吃药片。", "Take these pills in the morning.", ["Drink these pills in the morning.", "Eat these pills in the morning."], "Лекарства всегда take, хотя запиваем мы их водой.", "吃药一律用 take，不用 eat 或 drink。"],
          ["На улице мороз, а куртки нет. Ты боишься заболеть.", "外面很冷，你没穿外套，怕生病。", "I don't want to catch a cold.", ["I don't want to take a cold.", "I don't want to be a cold."], "Простуду «ловят»: catch a cold.", "感冒是“抓”来的：catch a cold。"],
          ["Он обещал и не сделал.", "他答应了却没做到。", "He broke his promise.", ["He destroyed his promise.", "He broke up with his promise."], "Нарушить обещание — break a promise. Break up with — расстаться с парнем или девушкой.", "食言是 break a promise。break up with 是和恋人分手。"],
          ["Коллега извиняется за опечатку. Успокой его.", "同事为一个错字道歉，安慰他。", "Don't worry, it's no big deal.", ["Don't worry, it's no big business.", "Don't worry, it's a great deal."], "no big deal = ерунда. A great deal — выгодная покупка, big business — крупный бизнес.", "no big deal 是小事一桩。a great deal 是很划算，big business 是大企业。"],
        ],
        grammar: [
          ["It was only a ___ lie: I said I loved the sweater.", "white", ["light", "clean"], "Безобидная ложь по-английски «белая»: a white lie.", "善意的谎言是“白色”的：a white lie。"],
          ["Half of the passengers ___ a cold on the plane.", "caught", ["took", "fell"], "Простудиться — catch a cold, прошедшее caught.", "感冒是 catch a cold，过去式 caught。"],
        ],
        fix: [
          ["I promise to hold your secret forever.", "hold", "keep", "Секрет хранят глаголом keep.", "保守秘密用 keep。"],
          ["Stop apologizing, it's not a large deal.", "large", "big", "В блоке только big: a big deal.", "固定用 big：a big deal。"],
        ],
      },
      {
        id: "fx6l3",
        title: { en: "Deadlines, exams and agreements", ru: "Дедлайны, экзамены и договорённости", zh: "截止日期、考试和协议" },
        words: [
          ["miss a deadline", "пропустить срок, не успеть к дедлайну", "错过截止日期", "⏰", "Успеть — meet a deadline. Не «lose» и не «catch» a deadline.", "按时完成是 meet a deadline。不说 lose 或 catch a deadline。"],
          ["meet the requirements", "соответствовать требованиям", "符合要求", "☑️", "Официальное, для заявок и вакансий. Требования «встречают», а не «отвечают» им.", "正式，用于申请和招聘。动词用 meet，不用 match with。"],
          ["reach an agreement", "прийти к соглашению, договориться", "达成协议", "🤝", "Нейтральное и деловое. Можно и come to an agreement. Дома проще: agree.", "中性或商务用语。也可说 come to an agreement。日常直接说 agree。"],
          ["give a presentation", "делать презентацию, выступать с докладом", "做报告；做演示", "📊", "Так же give a talk, give a speech. Не «tell» и не «read a report».", "同样说 give a talk、give a speech。不说 speak a presentation。"],
          ["gain experience", "набираться опыта", "积累经验", "", "Experience без артикля и без -s: «опыт» неисчисляемый. Просто и разговорно — get experience.", "experience 作“经验”讲时不可数，不加 -s。口语也说 get experience。"],
          ["take an exam", "сдавать экзамен", "参加考试", "📝", "Сам процесс. Pass an exam — уже сдать успешно, fail — провалить.", "指考试的过程。pass an exam 是考过了，fail 是没考过。"],
        ],
        sents: [
          ["If we miss the deadline, we lose the grant.", "Если мы пропустим дедлайн, мы потеряем грант.", "如果 错过 截止日期 ， 我们 就 会 失去 经费 。"],
          ["Does my application meet the requirements?", "Моя заявка соответствует требованиям?", "我 的 申请 符合 要求 吗 ？"],
          ["After three hours, we finally reached an agreement.", "Через три часа мы наконец пришли к соглашению.", "三 个 小时 后 ， 我们 终于 达成 了 协议 。"],
          ["I'm giving a presentation on Friday.|I am giving a presentation on Friday.", "В пятницу я делаю презентацию.|Я делаю презентацию в пятницу.", "我 周五 要 做 一 个 报告 。"],
          ["She wants to gain experience abroad.", "Она хочет набраться опыта за границей.", "她 想 去 国外 积累 经验 。"],
          ["My grandma is taking a driving exam at seventy.", "Моя бабушка сдаёт экзамен по вождению в семьдесят лет.", "我 奶奶 七十 岁 了 还 去 考 驾照 。"],
        ],
        pick: [
          ["Экзамен ещё впереди: завтра ты сидишь и пишешь ответы.", "考试在明天，你是考生。", "I'm taking an exam tomorrow.", ["I'm passing an exam tomorrow.", "I'm giving an exam tomorrow."], "take = сдавать, pass = сдать успешно. В США give an exam говорит преподаватель.", "take 是参加考试，pass 是通过。在美国，give an exam 是老师出题让学生考。"],
          ["Срок был в пятницу, а отчёт не готов и к понедельнику.", "截止日期是周五，到了周一报告还没写完。", "We missed the deadline.", ["We lost the deadline.", "We met the deadline."], "miss = не успеть, meet = успеть. Lose a deadline не говорят.", "miss 是错过，meet 是按时完成。不说 lose a deadline。"],
          ["Диплом подходит под условия вакансии.", "你的学历符合职位条件。", "My degree meets the requirements.", ["My degree answers to the requirements.", "My degree fits to the requirements."], "Соответствовать требованиям — meet the requirements, без предлога to.", "“符合要求”是 meet the requirements，后面没有 to。"],
          ["Ты выступаешь с докладом на конференции.", "你要在会议上做报告。", "I'm giving a talk at the conference.", ["I'm making a report at the conference.", "I'm telling a talk at the conference."], "Доклад «дают»: give a talk, give a presentation. Report — это письменный отчёт.", "做报告用 give：give a talk、give a presentation。report 多指书面报告。"],
        ],
        grammar: [
          ["The two sides finally ___ an agreement.", "reached", ["arrived", "gained"], "reach an agreement без предлога. С arrive нужен at: arrive at an agreement.", "reach an agreement 不加介词。arrive 要加 at：arrive at an agreement。"],
          ["An internship is a good way to ___ experience.", "gain", ["earn", "win"], "Набраться опыта — gain experience. Earn — о деньгах, win — о призах.", "积累经验是 gain experience。earn 用于钱，win 用于奖。"],
        ],
        fix: [
          ["We worked all night to catch the deadline.", "catch", "meet", "Успеть к сроку — meet a deadline. Catch говорят об автобусе и поезде.", "赶上截止日期是 meet a deadline。catch 用于赶公交、火车。"],
        ],
        para: [
          [["On Monday I gave my first presentation at work.", "Halfway through it, the screen went black.", "So I had to explain every graph with my hands.", "After that show, nobody ever missed my presentations again."], "it — это презентация, So — следствие погасшего экрана, After that show — итог.", "it 指演示，So 是黑屏的结果，After that show 是结局。"],
        ],
      },
    ],
  },

  // ───────────────────────── fx7 Everyday idioms
  {
    id: "fx7",
    field: "talk",
    level: "B2",
    icon: "🎭",
    mark: "set",
    title: { en: "Idioms people really say", ru: "Идиомы, которые правда говорят", zh: "真正常用的习语" },
    tip: {
      ru: "• Идиому нельзя понять по словам: hit the road — «в путь», никто никого не бьёт.\n• Слова внутри не меняются: a night owl, но не «a night bird».\n• Большинство — разговорные: с друзьями и коллегами можно, в статье нет.\n• the bottom line и a rule of thumb подойдут и на работе.\n• Одной идиомы на пару минут разговора достаточно, иначе звучит как цирк.",
      zh: "• 习语不能按字面理解：hit the road 是“上路”，没有人打人。\n• 里面的词不能换：a night owl，不能说 a night bird。\n• 大多是口语：跟朋友同事可以说，论文里不用。\n• the bottom line 和 a rule of thumb 在工作场合也合适。\n• 几分钟的谈话用一个就够了，多了会像在演戏。",
    },
    lessons: [
      {
        id: "fx7l1",
        title: { en: "Long story short", ru: "Короче говоря", zh: "长话短说" },
        words: [
          ["play it by ear", "действовать по обстоятельствам", "见机行事；看情况再说", "👂", "Из музыки: играть на слух, без нот. Теперь — жить без точного плана. Ear в единственном числе.", "来自音乐：凭耳朵演奏，不看谱。现在指不做详细计划。ear 用单数。"],
          ["hit the road", "отправляться в путь", "上路；出发", "🛣️", "Разговорное: пора ехать. Похоже, но другое: hit the sack — пойти спать.", "口语：该走了。别和 hit the sack（去睡觉）混淆。"],
          ["long story short", "короче говоря", "长话短说", "", "Пропускаешь подробности и сразу говоришь итог. Полная форма: to make a long story short.", "跳过细节直接说结果。完整形式：to make a long story short。"],
          ["in a nutshell", "в двух словах", "简而言之", "🌰", "Буквально «в ореховой скорлупе». Краткое изложение идеи; подходит и для выступления.", "字面是“在坚果壳里”。概括想法，演讲时也能用。"],
          ["the bottom line", "главное, суть, итог", "关键；归根结底", "", "Из бухгалтерии: нижняя строка с прибылью. The bottom line is… вводит самый важный вывод.", "来自会计：报表最后一行的利润。The bottom line is… 引出最重要的结论。"],
          ["bite the bullet", "стиснуть зубы и сделать", "咬紧牙关；硬着头皮上", "😬", "О неприятном деле, которое нельзя больше откладывать: врач, ремонт, налоги.", "指不能再拖的苦差事：看牙、修车、报税。"],
        ],
        sents: [
          ["Let's not plan anything, let's play it by ear.", "Давай ничего не планировать, решим по обстоятельствам.", "别 做 计划 了 ， 我们 看 情况 再 说 吧 。"],
          ["It's getting late, we should hit the road.|It is getting late, we should hit the road.", "Уже поздно, нам пора в путь.|Уже поздно, нам пора ехать.", "不 早 了 ， 我们 该 上路 了 。"],
          ["Long story short, we adopted three cats.", "Короче говоря, мы взяли трёх кошек.", "长话短说 ， 我们 领养 了 三 只 猫 。"],
          ["That's the whole theory in a nutshell.|That is the whole theory in a nutshell.", "Вот и вся теория в двух словах.", "简而言之 ， 整 个 理论 就 是 这样 。"],
          ["The bottom line is that we can't afford it.|The bottom line is that we cannot afford it.", "Суть в том, что нам это не по карману.", "归根结底 ， 我们 买 不 起 。"],
          ["We finally bit the bullet and did our taxes.", "Мы наконец стиснули зубы и разобрались с налогами.", "我们 终于 硬 着 头皮 把 税 报 了 。"],
        ],
        talk: [
          ["A", "What's the plan for Saturday?|What is the plan for Saturday?", "Какой план на субботу?", "星期六 有 什么 计划 ？"],
          ["B", "We hit the road at six, then play it by ear.", "Выезжаем в шесть, а дальше по обстоятельствам.", "六 点 上路 ， 然后 看 情况 再 说 。"],
          ["A", "Six in the morning? Explain it in a nutshell.", "В шесть утра? Объясни в двух словах.", "早上 六 点 ？ 简单 解释 一下 。"],
          ["B", "Long story short, my mother is coming at seven.", "Короче говоря, в семь приезжает моя мама.", "长话短说 ， 我 妈 七 点 要 来 。"],
        ],
        pick: [
          ["Планов нет. Предложи решить на месте, по настроению.", "没有计划，建议到时候看情况。", "Let's play it by ear.", ["Let's play it by heart.", "Let's listen by ear."], "by ear = по ходу дела, by heart = наизусть.", "by ear 是见机行事，by heart 是背下来。"],
          ["Вы засиделись в гостях, пора ехать.", "在朋友家待了很久，该开车走了。", "It's time to hit the road.", ["It's time to hit the sack.", "It's time to beat the road."], "hit the road = в путь, hit the sack = спать. Beat здесь не работает.", "hit the road 是上路，hit the sack 是去睡觉。这里不能用 beat。"],
          ["Опусти подробности и сразу скажи итог.", "省略细节，直接说结果。", "Long story short, we missed the plane.", ["In a short story, we missed the plane.", "Speaking shortly, we missed the plane."], "Короче говоря = long story short. A short story — рассказ, shortly — вскоре.", "“长话短说”是 long story short。a short story 是短篇小说，shortly 是不久。"],
          ["Тянуть с зубным больше нельзя. Настройся.", "看牙不能再拖了，给自己鼓劲。", "I have to bite the bullet and go.", ["I have to bite my tongue and go.", "I have to squeeze my teeth and go."], "bite the bullet = решиться на неприятное, bite my tongue = прикусить язык, промолчать.", "bite the bullet 是硬着头皮做，bite my tongue 是忍住不说。"],
        ],
        grammar: [
          ["In a ___, the study shows that sleep helps memory.", "nutshell", ["nut", "shell"], "В двух словах — in a nutshell, одним словом.", "“简而言之”是 in a nutshell，写成一个词。"],
          ["The bottom ___ is simple: no money, no project.", "line", ["row", "word"], "Суть, итог — the bottom line.", "“关键”是 the bottom line。"],
        ],
        fix: [
          ["We'll play it by ears and see who shows up.", "ears", "ear", "Только единственное число: play it by ear.", "只用单数：play it by ear。"],
        ],
      },
      {
        id: "fx7l2",
        title: { en: "Nights, secrets and money", ru: "Ночи, секреты и деньги", zh: "熬夜、秘密和钱" },
        words: [
          ["sleep on it", "отложить решение до утра", "睡一觉再决定", "🛌", "Как «утро вечера мудренее». Предлог on. Oversleep — проспать.", "类似“过一夜再说”。介词用 on。oversleep 是睡过头。"],
          ["have your hands full", "быть по горло в делах", "忙得不可开交", "", "Вежливая причина отказа. My hands are tied — другое: не могу по правилам.", "委婉拒绝的理由。My hands are tied 不同，是“受限制，无能为力”。"],
          ["a night owl", "сова, полуночник", "夜猫子", "🦉", "О человеке. Жаворонок по-английски — an early bird.", "指晚睡的人。早起的人是 an early bird。"],
          ["spill the beans", "проболтаться, выдать секрет", "说漏嘴；泄露秘密", "🫘", "Разговорное, с улыбкой: буквально «просыпать бобы».", "口语，语气轻松，字面是“把豆子撒了”。"],
          ["lose track of time", "потерять счёт времени", "忘了时间", "🕰️", "Нейтральное, хорошее извинение за опоздание. Track, а не count.", "中性，是迟到的好借口。用 track，不用 count。"],
          ["break the bank", "стоить целое состояние, разорить", "花大钱；倾家荡产", "🏦", "Почти всегда в отрицании: It won't break the bank = недорого.", "几乎总用于否定：It won't break the bank = 不贵。"],
        ],
        sents: [
          ["Don't decide now, sleep on it.|Do not decide now, sleep on it.", "Не решай сейчас, отложи до утра.", "别 现在 决定 ， 睡 一 觉 再 说 。"],
          ["With twins and a thesis, she has her hands full.", "С двойней и диссертацией она по горло в делах.", "又 带 双胞胎 又 写 论文 ， 她 忙 得 不可开交 。"],
          ["I'm a night owl, but my roommate gets up at five.|I am a night owl, but my roommate gets up at five.", "Я сова, а мой сосед встаёт в пять.", "我 是 夜猫子 ， 我 室友 却 五 点 起床 。"],
          ["Who spilled the beans about the party?", "Кто проболтался про вечеринку?", "派对 的 事 是 谁 说漏嘴 的 ？"],
          ["We lost track of time in the bookstore.", "В книжном мы потеряли счёт времени.|Мы потеряли счёт времени в книжном.", "我们 在 书店 里 忘 了 时间 。"],
          ["A weekend at the lake won't break the bank.|A weekend at the lake will not break the bank.", "Выходные на озере нас не разорят.", "去 湖边 过 个 周末 花 不 了 多少 钱 。"],
        ],
        talk: [
          ["A", "It's three a.m.! Why are you awake?|It is three a.m.! Why are you awake?", "Три часа ночи! Почему ты не спишь?", "凌晨 三 点 了 ！ 你 怎么 还 不 睡 ？"],
          ["B", "I lost track of time. You know I'm a night owl.|I lost track of time. You know I am a night owl.", "Время пролетело незаметно. Ты же знаешь, я сова.", "我 忘 了 时间 。 你 知道 我 是 夜猫子 。"],
          ["A", "Are you buying another lamp? Don't break the bank.|Are you buying another lamp? Do not break the bank.", "Опять покупаешь лампу? Не разори нас.", "你 又 在 买 灯 ？ 别 花 太 多 钱 。"],
          ["B", "Okay, okay. I'll sleep on it.|Okay, okay. I will sleep on it.", "Ладно, ладно. Решу утром.", "好 吧 好 吧 ， 我 睡 一 觉 再 决定 。"],
        ],
        pick: [
          ["Тебе предложили работу. Попроси время подумать до завтра.", "有人给你一份工作，你想考虑到明天。", "Can I sleep on it?", ["Can I sleep with it?", "Can I oversleep it?"], "sleep on it = подумать до утра. Oversleep = проспать.", "sleep on it 是考虑一晚。oversleep 是睡过头。"],
          ["Друг просит помочь с переездом, а у тебя дел по горло.", "朋友请你帮忙搬家，可你忙得不可开交。", "Sorry, I've got my hands full.", ["Sorry, I'm full.", "Sorry, my hands are on it."], "have your hands full = очень занят. I'm full = я наелся.", "have your hands full 是忙得不可开交。I'm full 是我吃饱了。"],
          ["Кто-то раньше времени рассказал о сюрпризе.", "有人提前把惊喜说出去了。", "Someone spilled the beans.", ["Someone spilled the milk.", "Someone dropped the beans."], "Секрет — это именно beans и именно spill. Про молоко говорят в другой идиоме: don't cry over spilled milk.", "泄密是 spill 加 beans。牛奶在另一句习语里：don't cry over spilled milk（覆水难收）。"],
          ["Ноутбук хороший и недорогой.", "这台电脑不错，也不贵。", "It won't break the bank.", ["It won't rob the bank.", "It won't break the wallet."], "Не разорит = won't break the bank. Rob the bank = ограбить банк.", "“花不了多少钱”是 won't break the bank。rob the bank 是抢银行。"],
        ],
        grammar: [
          ["Sorry I'm late, I lost ___ of time.", "track", ["sight", "touch"], "lose track of time — время. Lose sight of — упустить из виду, lose touch — потерять связь.", "忘了时间是 lose track of time。lose sight of 是看不见、忽略，lose touch 是失去联系。"],
          ["He never sleeps before two. He's a real night ___.", "owl", ["bird", "cat"], "Полуночник — a night owl. Bird — в выражении an early bird, и оно про ранних.", "夜猫子是 a night owl，不是 cat。bird 用在 an early bird（早起的人）。"],
        ],
        fix: [
          ["Let me sleep at it and call you tomorrow.", "at", "on", "Подумать до утра — sleep on it.", "“睡一觉再决定”是 sleep on it。"],
        ],
      },
      {
        id: "fx7l3",
        title: { en: "Plans that change", ru: "Когда планы меняются", zh: "计划赶不上变化" },
        words: [
          ["up in the air", "под вопросом, ещё не решено", "悬而未决", "🎈", "О планах и решениях. On the air — уже «в эфире».", "指计划和决定。on the air 是“正在播出”。"],
          ["back to square one", "снова с нуля, на исходную", "回到原点；从头再来", "🎲", "После неудачи, когда работа пропала. Square — клетка настольной игры.", "失败后一切重来。square 是棋盘上的格子。"],
          ["a rule of thumb", "простое практическое правило", "经验法则", "👍", "Примерное правило из опыта, не закон. Подходит и для работы.", "凭经验的大致规则，不是定律。工作场合也能用。"],
          ["get cold feet", "струсить в последний момент", "临阵退缩；打退堂鼓", "🥶", "Перед свадьбой, прыжком, выступлением. С температурой ног не связано.", "婚礼、跳伞、演讲前突然害怕。和脚冷不冷没关系。"],
          ["on the tip of my tongue", "вертится на языке", "话到嘴边（想不起来）", "👅", "О слове или имени, которое вот-вот вспомнишь. Tip — «кончик».", "指马上就要想起来的词或名字。tip 是“尖端”。"],
          ["go the extra mile", "сделать больше, чем требуется", "格外尽心；多付出一份努力", "", "Похвала: в резюме, рекомендации, отзыве. Именно mile, даже в стране с километрами.", "褒义，用于简历、推荐信、评价。固定用 mile，不能换成 kilometer。"],
        ],
        sents: [
          ["Our summer plans are still up in the air.", "Наши планы на лето всё ещё под вопросом.", "我们 的 夏天 计划 还 没 定 下来 。"],
          ["The test failed, so we're back to square one.|The test failed, so we are back to square one.", "Тест провалился, так что начинаем снова с нуля.", "测试 失败 了 ， 我们 又 得 从头 开始 。"],
          ["As a rule of thumb, tip about twenty percent.", "Простое правило: оставляй на чай процентов двадцать.", "按 经验 来 说 ， 小费 给 百分之 二十 左右 。"],
          ["He got cold feet a day before the wedding.", "За день до свадьбы он струсил.|Он струсил за день до свадьбы.", "婚礼 前 一天 他 打 了 退堂鼓 。"],
          ["Wait, the word is on the tip of my tongue!", "Подожди, слово вертится на языке!", "等等 ， 这 个 词 就 在 嘴边 ！"],
          ["Our librarian always goes the extra mile.", "Наш библиотекарь всегда делает больше, чем требуется.", "我们 的 图书 管理员 总是 格外 尽心 。"],
        ],
        pick: [
          ["Имя актёра вот-вот вспомнишь, но никак.", "演员的名字就在嘴边，却想不起来。", "It's on the tip of my tongue.", ["It's on the end of my language.", "It's turning on my tongue."], "Кончик языка — the tip of my tongue. Language — язык, на котором говорят.", "舌尖是 the tip of my tongue。language 是语言。"],
          ["Выступать через час, и вдруг хочется сбежать.", "一小时后要上台，你突然想逃。", "I'm getting cold feet.", ["I'm getting a cold.", "I'm getting out of hand."], "get cold feet = струсить, get a cold = простудиться, get out of hand = выйти из-под контроля.", "get cold feet 是临阵退缩，get a cold 是感冒，get out of hand 是失控。"],
          ["Файл пропал, всё придётся делать заново.", "文件丢了，一切都得重做。", "We're back to square one.", ["We're back in the square.", "We're all square."], "back to square one = снова с нуля. In the square = на площади, we're all square = мы в расчёте.", "back to square one 是从头再来。in the square 是在广场上，we're all square 是两清了。"],
          ["Переезд ещё не решён.", "搬家的事还没定。", "The move is still up in the air.", ["The move is still on the air.", "The move is still under the question."], "up in the air = не решено, on the air = в эфире. Under the question — калька.", "up in the air 是还没定，on the air 是正在播出。under the question 是逐字翻译。"],
        ],
        grammar: [
          ["The staff went the extra ___ to find my lost bag.", "mile", ["way", "road"], "Сделать больше нужного — go the extra mile.", "“格外尽心”是 go the extra mile。"],
          ["A good ___ of thumb: read for twice as long as you write.", "rule", ["law", "sign"], "Практическое правило — a rule of thumb.", "“经验法则”是 a rule of thumb。"],
        ],
        fix: [
          ["She got cool feet and canceled the parachute jump.", "cool", "cold", "Струсить — get cold feet, прилагательное не меняется.", "“临阵退缩”是 get cold feet，形容词不能换。"],
        ],
        para: [
          [["On Friday our trip was still up in the air.", "On Saturday we finally found a cheap room by the sea.", "An hour later, the owner canceled it.", "So we are back to square one, with our bags packed."], "Пятница, суббота, час спустя, итог с So. It — это найденная комната.", "周五、周六、一小时后，最后用 So 说结果。it 指订到的房间。"],
        ],
      },
    ],
  },

  // ───────────────────────── fx8 Study, work and academic chunks
  {
    id: "fx8",
    field: "talk",
    level: "B2",
    icon: "🎓",
    mark: "set",
    title: { en: "Study, work and academic chunks", ru: "Блоки для учёбы, работы и науки", zh: "学习、工作和学术常用语" },
    tip: {
      ru: "• Это кирпичи статей, писем и докладов: их берут готовыми, это не плагиат.\n• Предлоги проверяй каждый раз: a role in, in terms of, on behalf of, subject to.\n• research неисчисляемое: conduct research, без a и без -s.\n• Выводы «тянут»: draw a conclusion; вопросы поднимают: raise a question.\n• Дома так не говорят: вместо with regard to скажи about.",
      zh: "• 这些是论文、邮件和报告的“积木”，可以直接用，不算抄袭。\n• 介词要记牢：a role in、in terms of、on behalf of、subject to。\n• research 不可数：conduct research，不加 a 也不加 -s。\n• 得出结论用 draw：draw a conclusion；提出问题用 raise：raise a question。\n• 日常聊天别这么说：with regard to 换成 about 就好。",
    },
    lessons: [
      {
        id: "fx8l1",
        title: { en: "Building an argument", ru: "Строим рассуждение", zh: "展开论述" },
        words: [
          ["play a role in", "играть роль в", "在…中起作用", "", "Прилагательное внутрь: play a key role in. Предлог in, глагол play, не «make a role».", "形容词放中间：play a key role in。介词用 in，动词用 play。"],
          ["take into account", "учитывать, принимать во внимание", "考虑到；把…考虑在内", "", "Можно в обоих порядках: take the cost into account / take into account the cost. Предлог into.", "两种语序都可以：take the cost into account / take into account the cost。介词用 into。"],
          ["shed light on", "пролить свет на", "阐明；揭示", "💡", "Для статей и новостей: помогает понять неясное. Прошедшее тоже shed.", "用于论文和新闻：帮助弄清不明白的事。过去式也是 shed。"],
          ["in terms of", "с точки зрения, что касается", "在…方面；就…而言", "", "Уточняет, по какому признаку сравниваешь: in terms of size. Terms всегда с -s.", "说明从哪方面比较：in terms of size。terms 一定带 -s。"],
          ["with regard to", "относительно, по поводу", "关于", "✉️", "Официальное, для писем и отчётов. В разговоре — просто about. Regard без -s.", "正式，用于邮件和报告。口语直接说 about。regard 不加 -s。"],
          ["to some extent", "в какой-то мере, отчасти", "在一定程度上", "", "Смягчает согласие или вывод. Сильнее: to a large extent.", "使同意或结论更委婉。更强的说法：to a large extent。"],
        ],
        sents: [
          ["Sleep plays a key role in learning.", "Сон играет ключевую роль в обучении.", "睡眠 在 学习 中 起着 关键 作用 。"],
          ["Did you take the cost into account?|Did you take into account the cost?", "Вы учли стоимость?", "你们 把 成本 考虑 进去 了 吗 ？"],
          ["These letters shed light on her early life.", "Эти письма проливают свет на её ранние годы.", "这些 信件 揭示 了 她 早年 的 生活 。"],
          ["In terms of price, this camera is the best.", "С точки зрения цены эта камера лучшая.|По цене эта камера лучшая.", "就 价格 而言 ， 这 款 相机 最 好 。"],
          ["I'm writing with regard to your job posting.|I am writing with regard to your job posting.", "Пишу вам по поводу вашей вакансии.", "我 写信 是 关于 贵 单位 的 招聘 信息 。"],
          ["The reviewer is right to some extent.|To some extent, the reviewer is right.", "Рецензент в какой-то мере прав.|В какой-то мере рецензент прав.", "审稿人 在 一定 程度 上 是 对 的 。"],
        ],
        talk: [
          ["A", "The reviewer says we ignored the weather.", "Рецензент пишет, что мы не учли погоду.", "审稿人 说 我们 忽略 了 天气 。"],
          ["B", "To some extent, that's true.|To some extent, that is true.", "В какой-то мере это правда.", "在 一定 程度 上 ， 确实 如此 。"],
          ["A", "But weather plays no role in an online survey!", "Но в онлайн-опросе погода не играет никакой роли!", "可是 在 网上 问卷 里 ， 天气 不 起 任何 作用 ！"],
          ["B", "Let's take it into account and get published.", "Давай учтём её, и пусть статью опубликуют.", "还是 考虑 进去 吧 ， 能 发表 就 行 。"],
        ],
        pick: [
          ["Напиши в статье: возраст влияет на результат, он играет роль.", "在论文里写：年龄对结果有作用。", "Age plays a role in the outcome.", ["Age makes a role in the outcome.", "Age plays a roll in the outcome."], "Роль «играют»: play a role in. Roll — булочка или рулон.", "“起作用”是 play a role in。roll 是面包卷或一卷东西。"],
          ["При планировании надо учесть праздники.", "做计划时要考虑到节假日。", "We must take the holidays into account.", ["We must take the holidays on account.", "We must take the holidays into attention."], "Учитывать — take into account. Принять «во внимание» по-английски — не into attention.", "“考虑到”是 take into account。英语不说 take into attention。"],
          ["Новые данные помогают понять причину.", "新数据有助于弄清原因。", "The new data shed light on the cause.", ["The new data turn on the light of the cause.", "The new data make light of the cause."], "shed light on = прояснить. Make light of = отнестись несерьёзно.", "shed light on 是阐明。make light of 是不当回事。"],
          ["Начни официальное письмо: по поводу вашего запроса…", "正式邮件的开头：关于您的请求……", "With regard to your request, we need more details.", ["With best regards to your request, we need more details.", "In regard for your request, we need more details."], "По поводу — with regard to. Best regards — подпись в конце письма.", "“关于”是 with regard to。best regards 是信末的问候语。"],
        ],
        grammar: [
          ["The two cities are similar in ___ of size.", "terms", ["term", "words"], "По какому-то признаку — in terms of, всегда с -s.", "“在…方面”是 in terms of，一定带 -s。"],
          ["To some ___, both sides are right.", "extent", ["extend", "size"], "Extent — существительное «степень», extend — глагол «продлевать».", "extent 是名词“程度”，extend 是动词“延长”。"],
        ],
        fix: [
          ["This study sheds light at an old problem.", "at", "on", "Пролить свет на — shed light on.", "“阐明某事”是 shed light on。"],
        ],
      },
      {
        id: "fx8l2",
        title: { en: "Questions and conclusions", ru: "Вопросы и выводы", zh: "问题与结论" },
        words: [
          ["raise a question", "поднимать вопрос", "提出问题；引发疑问", "🙋", "Данные или статья ставят проблему. Просто спросить — ask a question. Не «rise».", "指数据或论文引出问题。单纯提问是 ask a question。不能写成 rise。"],
          ["draw a conclusion", "сделать вывод", "得出结论", "", "Выводы «вытягивают»: draw, drew, drawn. Draw conclusions from data.", "动词用 draw（drew、drawn）：draw conclusions from data。"],
          ["be subject to", "подлежать, зависеть от, быть подверженным", "受…约束；可能会…", "", "Официальное: subject to change, subject to approval. To — предлог, дальше существительное.", "正式用语：subject to change、subject to approval。to 是介词，后接名词。"],
          ["in line with", "в соответствии с, согласуется с", "与…一致；符合", "", "О результатах, правилах, ожиданиях. Stand in line — совсем другое: стоять в очереди.", "指结果、规定、预期。stand in line 完全不同，是排队。"],
          ["be likely to", "вероятно, скорее всего", "很可能…", "", "Человек или вещь + is likely to + глагол. С глаголом like не связано.", "人或物 + is likely to + 动词原形。和“喜欢”无关。"],
          ["on behalf of", "от имени, от лица", "代表…（说话、行事）", "", "Официальное, для писем и речей. Не «from the name of».", "正式，用于信件和致辞。介词是 on。"],
        ],
        sents: [
          ["Your results raise an interesting question.", "Ваши результаты поднимают интересный вопрос.", "你们 的 结果 引出 了 一 个 有趣 的 问题 。"],
          ["Don't draw conclusions from one experiment.|Do not draw conclusions from one experiment.", "Не делайте выводы из одного эксперимента.|Не делай выводы из одного эксперимента.", "不要 凭 一 次 实验 就 下 结论 。"],
          ["All prices are subject to change.", "Все цены могут измениться.", "所有 价格 都 可能 变动 。"],
          ["Our findings are in line with earlier studies.", "Наши результаты согласуются с более ранними исследованиями.", "我们 的 发现 与 以往 的 研究 一致 。"],
          ["Tired drivers are likely to make mistakes.", "Уставшие водители, скорее всего, будут ошибаться.", "疲劳 的 司机 很 可能 会 出错 。"],
          ["I'm writing on behalf of the whole department.|I am writing on behalf of the whole department.", "Пишу от имени всей кафедры.|Я пишу от имени всей кафедры.", "我 代表 全 系 写 这 封 信 。"],
        ],
        talk: [
          ["A", "On behalf of the committee, thank you for your talk.", "От имени комиссии благодарю вас за доклад.", "我 代表 委员会 感谢 您 的 报告 。"],
          ["B", "Thank you. I'm ready for questions.|Thank you. I am ready for questions.", "Спасибо. Жду ваших вопросов.", "谢谢 。 欢迎 提问 。"],
          ["A", "Your data raise one question: why only six students?", "Ваши данные вызывают один вопрос: почему всего шесть студентов?", "您 的 数据 引出 一 个 问题 ： 为什么 只有 六 名 学生 ？"],
          ["B", "Students are likely to disappear before the holidays.", "Перед праздниками студенты, скорее всего, исчезнут.", "放假 前 ， 学生 很 可能 都 不见 了 。"],
        ],
        pick: [
          ["Напиши в статье: из этих данных нельзя сделать выводы.", "在论文里写：不能根据这些数据下结论。", "We cannot draw conclusions from these data.", ["We cannot do conclusions from these data.", "We cannot draw attention from these data."], "Сделать вывод — draw a conclusion. Draw attention — привлекать внимание.", "下结论是 draw a conclusion。draw attention 是吸引注意。"],
          ["Ты выступаешь от имени всей группы.", "你代表全组发言。", "I'm speaking on behalf of the group.", ["I'm speaking from the name of the group.", "I'm speaking for half of the group."], "От имени — on behalf of. Half — «половина», звучит похоже, а смысл другой.", "“代表”是 on behalf of。half 是一半，看着像，意思不同。"],
          ["Скорее всего, завтра поезд опоздает.", "明天火车很可能晚点。", "The train is likely to be late tomorrow.", ["The train likes to be late tomorrow.", "The train is like to be late tomorrow."], "be likely to = вероятно. Like to = любить что-то делать.", "be likely to 是很可能。like to 是喜欢做某事。"],
          ["На сайте предупреждают: расписание ещё может поменяться.", "网站提示：时间表可能会变动。", "The schedule is subject to change.", ["The schedule is the subject of change.", "The schedule is subjected for change."], "Застывшая формула: subject to change. The subject of — «тема чего-то».", "固定说法：subject to change。the subject of 是“…的主题”。"],
        ],
        grammar: [
          ["These numbers are in ___ with our forecast.", "line", ["row", "level"], "Согласуется с — in line with. In a row — «подряд».", "“与…一致”是 in line with。in a row 是“连续”。"],
          ["The new law is ___ to raise prices.", "likely", ["probably", "maybe"], "Между is и to + глагол стоит прилагательное likely. Probably — наречие: will probably raise.", "is 和 to + 动词之间用形容词 likely。probably 是副词：will probably raise。"],
        ],
        fix: [
          ["The report rises several questions about safety.", "rises", "raises", "Raise что-то — поднимать, rise — подниматься самому.", "raise 是及物动词“提出”，rise 是自己上升。"],
          ["From this graph we can pull a simple conclusion.", "pull", "draw", "Вывод — только draw a conclusion.", "得出结论用 draw a conclusion。"],
        ],
      },
      {
        id: "fx8l3",
        title: { en: "Research talk", ru: "Язык исследований", zh: "研究用语" },
        words: [
          ["conduct research", "проводить исследование", "做研究；开展研究", "🔬", "Research без a и без -s. Проще — do research. Одно исследование — a study.", "research 不加 a，也不加 -s。口语说 do research。一项研究是 a study。"],
          ["fill a gap", "восполнить пробел", "填补空白", "", "Зачем нужна твоя работа: fill a gap in the literature. Не путай fill и feel.", "说明研究的价值：fill a gap in the literature。别把 fill 写成 feel。"],
          ["pose a challenge", "представлять трудность, быть вызовом", "构成挑战", "🧗", "Книжное. В разговоре — it's hard. Так же pose a threat, pose a risk.", "书面语。口语说 it's hard。同样可说 pose a threat、pose a risk。"],
          ["as opposed to", "а не; в отличие от", "而不是；与…相对", "", "Противопоставляет два варианта. To — предлог: as opposed to working alone.", "对比两个选项。to 是介词：as opposed to working alone。"],
          ["at the expense of", "в ущерб, за счёт", "以牺牲…为代价", "", "Одно выигрывает, другое страдает: speed at the expense of quality.", "一方得益，另一方受损：speed at the expense of quality。"],
          ["keep track of", "следить за, вести учёт", "记录；掌握…的情况", "📋", "О расходах, источниках, сроках. Противоположность — lose track of.", "用于开支、文献、期限。反义：lose track of。"],
        ],
        sents: [
          ["She conducts research on how children learn languages.", "Она проводит исследования о том, как дети учат языки.", "她 研究 儿童 如何 学习 语言 。"],
          ["Our study fills a gap in the literature.", "Наше исследование восполняет пробел в литературе.", "我们 的 研究 填补 了 文献 中 的 空白 。"],
          ["Missing data pose a serious challenge.", "Пропущенные данные представляют серьёзную трудность.", "数据 缺失 构成 了 严峻 的 挑战 。"],
          ["We used interviews, as opposed to online surveys.", "Мы проводили интервью, а не онлайн-опросы.", "我们 用 的 是 访谈 ， 而 不 是 网上 问卷 。"],
          ["Don't work at the expense of your health.|Do not work at the expense of your health.", "Не работай в ущерб здоровью.|Не работай в ущерб своему здоровью.", "不要 以 牺牲 健康 为 代价 去 工作 。"],
          ["I keep track of my sources in a spreadsheet.", "Я веду учёт источников в таблице.", "我 用 表格 记录 我 的 文献 来源 。"],
        ],
        pick: [
          ["Напиши в статье: исследование прошло в трёх школах.", "在论文里写：我们在三所学校做了研究。", "We conducted research in three schools.", ["We conducted a research in three schools.", "We made researches in three schools."], "Research неисчисляемое: без a и без -s. С артиклем — a study.", "research 不可数，不加 a，也没有复数。要加冠词就说 a study。"],
          ["Напиши в статье: эту тему ещё никто не изучал, ты закрываешь пробел.", "在论文里写：这个题目没人研究过，你填补了空白。", "This paper fills a gap in the literature.", ["This paper feels a gap in the literature.", "This paper falls into a gap in the literature."], "fill = заполнять, feel = чувствовать, fall into = падать в.", "fill 是填补，feel 是感觉，fall into 是掉进。"],
          ["Он сделал карьеру, но семья от этого пострадала.", "他事业有成，却牺牲了家庭。", "He built his career at the expense of his family.", ["He built his career on behalf of his family.", "He built his career in spite of his family."], "at the expense of = в ущерб. On behalf of = от имени, in spite of = вопреки.", "at the expense of 是以…为代价。on behalf of 是代表，in spite of 是不顾。"],
          ["Расходов так много, что за ними трудно уследить.", "开销太多，很难掌握。", "It's hard to keep track of our expenses.", ["It's hard to keep in touch with our expenses.", "It's hard to lose track of our expenses."], "keep track of = следить. Keep in touch — поддерживать связь с людьми, lose track — наоборот, запутаться.", "keep track of 是掌握、记录。keep in touch 是和人保持联系，lose track 相反，是搞不清。"],
        ],
        grammar: [
          ["Online classes ___ a challenge for shy students.", "pose", ["put", "do"], "Представлять трудность — pose a challenge.", "“构成挑战”是 pose a challenge。"],
          ["I prefer paper books, as opposed ___ screens.", "to", ["from", "of"], "Застывший блок: as opposed to.", "固定搭配：as opposed to。"],
        ],
        fix: [
          ["He is making research on teacher burnout.", "making", "doing", "Исследование проводят глаголами do или conduct, а не make.", "做研究用 do 或 conduct，不用 make。"],
        ],
        para: [
          [["Many studies have looked at how teachers use tablets.", "However, few of them asked the students.", "Our project fills this gap with a survey of 300 teenagers.", "Their answers shed light on one problem: nobody charges the tablets."], "However находит недостаток, this gap на него ссылается, Their answers — ответы подростков.", "However 指出不足，this gap 指这个不足，Their answers 指青少年的回答。"],
        ],
      },
    ],
  },
];
