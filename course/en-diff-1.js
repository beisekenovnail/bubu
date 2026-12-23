// course/en-diff-1.js — Exact differences between similar words, part 1 (talk) for Russian and Chinese speakers (df1–df4)
export const UNITS = [
  // ───────────────────────── df1 Not only "scare"
  {
    id: "df1",
    field: "talk",
    level: "B1",
    icon: "😨",
    title: { en: "Not only \"scare\"", ru: "Не только scare", zh: "不只是 scare" },
    tip: {
      ru: "• scare — напугать, любой случай; startle — вздрогнул, и через секунду прошло.\n• intimidate — рядом с ним чувствуешь себя маленьким; threaten — обещает сделать плохо.\n• nervous — перед событием; worried — мысли о проблеме; anxious — долго, порой без причины.\n• persuade — убедил честно; pressure — додавил; manipulate — сыграл на чувствах.\n• afraid OF, но nervous / anxious / worried ABOUT.",
      zh: "• scare 泛指吓到；startle 是突然吓一跳，一秒就过去。\n• intimidate 是让你觉得自己渺小；threaten 是说要伤害你。\n• nervous 是事前紧张；worried 是担心某件事；anxious 是长时间焦虑，有时没有原因。\n• persuade 是讲道理说服；pressure 是逼；manipulate 是利用感情操控。\n• afraid 后面用 OF，nervous / anxious / worried 后面用 ABOUT。",
    },
    lessons: [
      {
        id: "df1l1",
        title: { en: "Scare, startle, intimidate", ru: "Напугать, застать врасплох, подавить", zh: "吓到、吓一跳、使人胆怯" },
        words: [
          ["scare", "пугать, напугать (самое обычное слово)", "吓，吓到（最常用）", "", "Общее слово: кто угодно, что угодно, слегка или сильно. You scared me! Бояться чего-то — be scared OF.", "最通用：谁吓谁、轻重都能用。You scared me! “害怕某物”是 be scared OF。", 0],
          ["startle", "заставить вздрогнуть от неожиданности", "使（人）突然吓一跳", "", "Всего одна секунда: резкий звук или движение, и ты дёрнулся. Настоящего страха, как при scare, может и не быть. be startled BY.", "只有一秒钟：突然的声音或动作让你一哆嗦，不一定像 scare 那样真的害怕。be startled BY。", 0],
          ["frighten", "внушать страх (чуть книжнее, чем scare)", "使害怕（比 scare 正式一点）", "", "Смысл как у scare, но звучит серьёзнее: новости, книги, разговор с врачом. Дома чаще говорят scare. be frightened OF / BY.", "意思和 scare 一样，但更正式：新闻、书里、和医生谈话时。在家里多说 scare。be frightened OF / BY。", 0],
          ["intimidate", "подавлять, внушать робость; запугивать", "使胆怯、不敢开口；恐吓", "", "Человек чувствует себя маленьким и слабым: из-за чужого статуса, силы, уверенности или нарочно. Угрожать словами не обязательно, в отличие от threaten. feel intimidated BY.", "因为对方的地位、气势或故意施压，你觉得自己又小又弱。不一定开口威胁，这点和 threaten 不同。feel intimidated BY。", 0],
          ["threaten", "угрожать", "威胁，扬言要", "", "Сказать, что сделаешь плохо: threaten TO sue, threaten someone WITH a knife. Если человек просто выглядит грозно, это intimidate.", "明确说要做对你不利的事：threaten TO sue，threaten someone WITH a knife。只是气势吓人是 intimidate。", 0],
          ["terrify", "приводить в ужас", "使极度恐惧，吓坏", "", "Самое сильное слово в этой группе: scare, умноженное на десять. be terrified OF flying — панически бояться летать.", "这组里最强的词，相当于十倍的 scare。be terrified OF flying = 怕坐飞机怕得要命。", 0],
        ],
        sents: [
          ["Don't scare the baby with that mask.|Do not scare the baby with that mask.", "Не пугай малыша этой маской.|Не пугай ребёнка этой маской.", "别 用 那 个 面具 吓 宝宝 。"],
          ["The doorbell startled the sleeping cat.", "Спящая кошка вздрогнула от дверного звонка.|От дверного звонка спящая кошка вздрогнула.", "门铃 把 睡着 的 猫 吓 了 一 跳 。"],
          ["The news frightened many people in town.", "Эта новость напугала многих в городе.|Новость напугала многих жителей города.", "这 条 消息 让 镇上 很多 人 感到 害怕 。"],
          ["Her perfect English intimidates me.", "Я робею перед её идеальным английским.|Её идеальный английский меня подавляет.", "她 完美 的 英语 让 我 不 敢 开口 。"],
          ["The landlord threatened to call the police.", "Хозяин квартиры пригрозил вызвать полицию.|Хозяин квартиры угрожал вызвать полицию.", "房东 威胁 说 要 报警 。"],
          ["Flying terrifies my husband.", "Мой муж до ужаса боится летать.|Полёты приводят моего мужа в ужас.", "我 丈夫 坐 飞机 怕 得 要命 。"],
        ],
        talk: [
          ["A", "Did your new boss yell at you?", "Новая начальница на тебя накричала?", "你 的 新 老板 冲 你 大喊 了 吗 ？"],
          ["B", "No, but she intimidates me.", "Нет, но я перед ней робею.", "没有 ， 但是 她 让 我 很 胆怯 。"],
          ["A", "Why? What does she do?", "Почему? Что она делает?", "为什么 ？ 她 做 什么 了 ？"],
          ["B", "She reads my emails and says nothing.", "Она читает мои письма и молчит.", "她 看 了 我 的 邮件 ， 什么 也 不 说 。"],
        ],
        grammar: [
          ["He threatened ___ my parents about the party.", "to tell", ["telling", "tell"], "Threaten + to + глагол: threatened to tell = пригрозил рассказать.", "threaten + to + 动词原形：threatened to tell 是“威胁说要告诉”。"],
          ["I was ___ by a loud bang outside.", "startled", ["startling", "startle"], "Be startled by = вздрогнуть от чего-то. Startling — «поразительный», это о самом звуке.", "be startled by = 被……吓一跳。startling 形容的是那个声音本身。"],
          ["Many new students feel ___ by the professor's awards.", "intimidated", ["intimidating", "intimidate"], "Кто робеет, тот intimidated. Intimidating — тот, перед кем робеют.", "感到胆怯的人用 intimidated；让人胆怯的人或事才是 intimidating。"],
        ],
        pick: [
          ["Кто-то громко чихнул у вас за спиной. Вы подпрыгнули, а через секунду уже смеялись.", "有人在你背后大声打了个喷嚏，你一哆嗦，一秒后就笑了。", "Your sneeze startled me.", ["Your sneeze threatened me.", "Your sneeze intimidated me."], "Вздрогнул на секунду = startle. Threaten — угрожать словами, intimidate — внушать робость.", "突然吓一跳、马上就过去是 startle；threaten 是威胁，intimidate 是让人胆怯。"],
          ["Коллега вежлив и никому не угрожает. Но у него три диплома, и при нём вы стесняетесь открыть рот.", "同事很有礼貌，也从不威胁人，但他有三个学位，在他面前你都不敢开口。", "He intimidates me.", ["He threatens me.", "He startles me."], "Чувствуешь себя маленьким рядом с кем-то = intimidate. Threaten значило бы, что он обещает вам навредить.", "在某人面前觉得自己渺小是 intimidate；threaten 则表示他说要伤害你。"],
          ["Сосед сказал: «Если ваша собака ещё раз залает ночью, я подам на вас в суд».", "邻居说：“你们家的狗晚上再叫，我就去告你们。”", "Our neighbor threatened to sue us.", ["Our neighbor was scared to sue us.", "Our neighbor was terrified of suing us."], "Пообещал сделать плохо = threatened to. Scared to и terrified of — это он сам боится.", "扬言要做对你不利的事是 threatened to；scared to 和 terrified of 是他自己害怕。"],
          ["Увидев паука, муж кричит, дрожит и час не заходит в комнату.", "丈夫一看到蜘蛛就尖叫、发抖，一个小时都不敢进房间。", "Spiders terrify my husband.", ["Spiders startle my husband.", "Spiders threaten my husband."], "Сильный ужас = terrify. Startle — вздрогнуть на секунду, а не дрожать час; threaten — угрожать.", "强烈的恐惧是 terrify；startle 只是一秒钟的惊吓，threaten 是威胁。"],
        ],
        fix: [
          ["Our math teacher is so intimidated that nobody dares to ask her questions.", "intimidated", "intimidating", "Робеют ученики, а учительница внушает робость: она intimidating. На -ed — кто чувствует, на -ing — кто вызывает чувство.", "胆怯的是学生，老师是让人胆怯的那个，所以用 intimidating：-ed 是自己有感觉，-ing 是引起感觉。"],
        ],
        para: [
          [["One night, a loud crash in the kitchen startled me.", "I was sure it was a thief, so I grabbed an umbrella.", "With the umbrella in my hand, I slowly opened the kitchen door.", "There stood my husband, terrified, with my birthday cake on his shirt."], "Сначала шум, потом an umbrella (впервые), дальше уже the umbrella и дверь, а за дверью — развязка.", "先听到响声，再第一次提到 an umbrella，然后是 the umbrella 和开门，最后才看到门后的人。"],
        ],
      },
      {
        id: "df1l2",
        title: { en: "Afraid, nervous, or worried?", ru: "Боюсь, волнуюсь или переживаю?", zh: "害怕、紧张还是担心？" },
        words: [
          ["afraid", "боящийся (be afraid — бояться)", "害怕的", "", "Страх перед чем-то конкретным: afraid OF dogs, afraid TO ask. Перед существительным не ставится: a scared child, а не an afraid child.", "怕具体的东西：afraid OF dogs，afraid TO ask。不能放在名词前：说 a scared child，不说 an afraid child。", 0],
          ["nervous", "волнующийся, на нервах (перед событием)", "紧张的（事情发生前）", "", "Перед экзаменом, свиданием, речью: дрожат руки, потом проходит. Worried — это мысли о проблеме. nervous ABOUT.", "考试、约会、演讲之前：手发抖，过后就好。worried 则是心里惦记某个问题。nervous ABOUT。", 0],
          ["anxious", "тревожный, в постоянной тревоге", "焦虑的", "", "Сильнее и дольше, чем nervous; бывает без ясной причины. Это слово говорят и врачи (anxiety). anxious ABOUT.", "比 nervous 更强、更久，有时没有明确原因，医生也用这个词（anxiety）。anxious ABOUT。", 0],
          ["worried", "обеспокоенный: переживает за кого-то, о чём-то", "担心的", "", "Голова занята конкретной проблемой: деньги, здоровье, ребёнок не звонит. Afraid — страх, worried — мысли. worried ABOUT.", "脑子里总想着具体的问题：钱、健康、孩子没来电话。afraid 是怕，worried 是操心。worried ABOUT。", 0],
          ["uneasy", "чувствующий, что что-то не так (не по себе)", "心里不踏实的，隐隐不安的", "", "Слабое неприятное чувство: что-то не так, а что — непонятно. Слабее, чем anxious. feel uneasy ABOUT.", "淡淡的不舒服：总觉得哪里不对，又说不清。比 anxious 弱。feel uneasy ABOUT。", 0],
          ["panic", "паниковать, терять голову", "惊慌失措，慌了神", "", "Страх, при котором уже не думаешь и делаешь глупости. Nervous человек ещё владеет собой. Формы: panicked, panicking (с k).", "怕得不会思考、乱来。nervous 的人还能控制自己。变化时加 k：panicked、panicking。", 0],
        ],
        sents: [
          ["I'm afraid of the dentist's bill.|I am afraid of the dentist's bill.", "Я боюсь счёта от стоматолога.", "我 怕 看到 牙医 的 账单 。"],
          ["She was nervous about her first interview.", "Она волновалась перед первым собеседованием.|Перед первым собеседованием она волновалась.", "第一 次 面试 前 ， 她 很 紧张 。"],
          ["Reading the news all day makes me anxious.", "Когда я весь день читаю новости, мне тревожно.|Мне тревожно, когда я весь день читаю новости.", "整天 看 新闻 让 我 很 焦虑 。"],
          ["We're worried about Grandma's health.|We are worried about Grandma's health.", "Мы переживаем за здоровье бабушки.|Мы беспокоимся о здоровье бабушки.", "我们 很 担心 奶奶 的 身体 。"],
          ["The empty street made me feel uneasy.", "На пустой улице мне стало не по себе.|Мне стало не по себе на пустой улице.", "空荡荡 的 街道 让 我 心里 不 踏实 。"],
          ["Don't panic, your phone is in your hand.|Do not panic, your phone is in your hand.", "Не паникуй, телефон у тебя в руке.|Не паникуй, твой телефон у тебя в руке.", "别 慌 ， 手机 就 在 你 手里 。"],
        ],
        talk: [
          ["A", "Are you nervous about the driving test?", "Волнуешься перед экзаменом по вождению?", "要 考 驾照 了 ， 你 紧张 吗 ？"],
          ["B", "A little. I'm mostly worried about parallel parking.|A little. I am mostly worried about parallel parking.", "Немного. Больше всего переживаю из-за параллельной парковки.", "有点儿 。 我 主要 担心 侧方 停车 。"],
          ["A", "Just don't panic, and you'll be fine.|Just do not panic, and you will be fine.", "Главное — не паникуй, и всё будет хорошо.", "只要 别 慌 ， 就 没 问题 。"],
          ["B", "Last time, the examiner panicked, not me.", "В прошлый раз запаниковал экзаменатор, а не я.", "上 次 慌 的 是 考官 ， 不 是 我 。"],
        ],
        grammar: [
          ["My son is afraid ___ the dark.", "of", ["from", "with"], "Afraid всегда с of: afraid of the dark.", "afraid 后面固定用 of：afraid of the dark。"],
          ["When the lights went out, he ___ and ran outside.", "panicked", ["panic", "panicking"], "Прошедшее время, как ran: panic → panicked, с буквой k.", "和 ran 一样用过去式：panic → panicked，要加 k。"],
          ["The ___ child hid behind his mother.", "scared", ["afraid", "scare"], "Afraid не стоит перед существительным: the child was afraid, но the scared child.", "afraid 不能放在名词前：可以说 the child was afraid，但要说 the scared child。"],
        ],
        pick: [
          ["Дочь опаздывает на час и не берёт трубку. Вы думаете: вдруг с ней что-то случилось?", "女儿晚了一个小时还没回来，也不接电话，你怕她出事。", "I'm worried about her.", ["I'm afraid of her.", "I'm nervous around her."], "Переживать за кого-то = worried about. Afraid of her — бояться её саму, nervous around her — робеть при ней.", "为某人担心是 worried about；afraid of her 是怕她这个人，nervous around her 是在她面前紧张。"],
          ["Перед каждым выступлением у вас немного дрожат руки, но говорите вы спокойно и хорошо.", "每次演讲前你的手都有点抖，但讲的时候很镇定，也讲得很好。", "I get nervous before speeches.", ["I panic during speeches.", "I'm afraid of speakers."], "Лёгкое волнение перед событием = nervous. Panic — потерять голову, afraid of speakers — бояться ораторов.", "事前有点紧张是 nervous；panic 是慌得失控，afraid of speakers 是怕演讲的人。"],
          ["Вам тревожно уже много месяцев, почти каждый день, и без ясной причины.", "好几个月了，你几乎每天都心慌焦虑，又说不出原因。", "I feel anxious most of the time.", ["I'm nervous about tomorrow's test.", "I'm afraid of my neighbor."], "Долгая тревога без причины = anxious. Nervous — перед одним событием, afraid of — перед чем-то конкретным.", "长期、说不清原因的焦虑是 anxious；nervous 针对某件要发生的事，afraid of 针对具体的人或物。"],
          ["Новый сосед вежлив, но что-то в нём не так. Вы спокойны, просто немного не по себе.", "新邻居很客气，但总觉得哪里不对。你并不慌，只是心里有点不踏实。", "He makes me feel uneasy.", ["He makes me panic.", "He is worried about me."], "Смутное «что-то не так» = uneasy. Panic — потеря контроля; третий вариант — это он переживает за вас.", "隐隐觉得不对劲是 uneasy；panic 是惊慌失控；第三句是他在担心你。"],
        ],
        fix: [
          ["I'm nervous from my first day at work.", "from", "about", "Волноваться перед чем-то = nervous about: my first day, the exam.", "为某事紧张是 nervous about：my first day、the exam。"],
        ],
      },
      {
        id: "df1l3",
        title: { en: "Persuade, pressure, manipulate", ru: "Убедить, додавить, манипулировать", zh: "说服、施压、操控" },
        words: [
          ["bully", "травить, издеваться (снова и снова)", "霸凌，长期欺负", "", "Сильный обижает слабого, и не один раз. Tease может быть по-доброму, bully — никогда. bully someone; a bully — обидчик.", "强的反复欺负弱的。tease 可以是善意的，bully 绝不是。bully someone；名词 a bully 是欺负人的人。", 0],
          ["pressure", "давить на кого-то, вынуждать", "给（人）施压，逼", "", "Настаивать, торопить, не принимать «нет», но открыто. Manipulate — то же самое исподтишка. pressure someone INTO doing.", "公开地催、逼，不接受拒绝；manipulate 是暗地里来。pressure someone INTO doing。", 0],
          ["manipulate", "манипулировать, управлять кем-то через чувства", "（利用感情）操控", "", "Скрытно: через вину, слёзы, полуправду. Человек не замечает, что им управляют. manipulate someone INTO doing.", "暗中操控：利用内疚、眼泪、半真半假的话，对方往往没察觉。manipulate someone INTO doing。", 0],
          ["persuade", "убедить, уговорить (доводами)", "（讲道理）说服", "", "Честные доводы, и человек соглашается сам. При pressure он уступает против воли. persuade someone TO do.", "用道理打动人，对方自愿同意；pressure 是对方不情愿地让步。persuade someone TO do。", 0],
          ["warn", "предупреждать (об опасности)", "提醒（有危险），警告", "", "Хочет помочь: «осторожно!» Threaten — наоборот, сам обещает навредить. warn someone ABOUT, warn someone NOT TO do.", "出于好意提醒“小心”；threaten 则是自己要害你。warn someone ABOUT，warn someone NOT TO do。", 0],
          ["tease", "поддразнивать, подшучивать", "逗，开玩笑地取笑", "", "Шутки над другом или братом, обычно без злобы. Если человеку плохо и это повторяется, это уже bully. tease someone ABOUT.", "对朋友、兄弟姐妹开玩笑，一般没有恶意。如果反复伤人，就成了 bully。tease someone ABOUT。", 0],
        ],
        sents: [
          ["Older boys bullied him at school.", "В школе его травили старшие мальчишки.|Старшие мальчишки травили его в школе.", "他 上学 时 被 大 男孩 欺负 。"],
          ["Don't pressure me into buying a truck.|Do not pressure me into buying a truck.", "Не дави на меня с покупкой пикапа.", "别 逼 我 买 皮卡 。"],
          ["He uses tears to manipulate people.", "Он манипулирует людьми с помощью слёз.|С помощью слёз он манипулирует людьми.", "他 用 眼泪 来 操控 别人 。"],
          ["I persuaded my wife to adopt a dog.", "Я уговорил жену взять собаку из приюта.|Я убедил жену взять собаку из приюта.", "我 说服 妻子 领养 了 一 只 狗 。"],
          ["The sign warns drivers about deer.", "Знак предупреждает водителей об оленях.", "这 个 牌子 提醒 司机 小心 鹿 。"],
          ["My sister teases me about my accent.", "Сестра подшучивает над моим акцентом.|Моя сестра подшучивает над моим акцентом.", "我 姐姐 总 拿 我 的 口音 开玩笑 。"],
        ],
        talk: [
          ["A", "Mom says she'll be all alone on Christmas.|Mom says she will be all alone on Christmas.", "Мама говорит, что на Рождество будет совсем одна.", "妈妈 说 圣诞节 她 会 孤零零 的 。"],
          ["B", "Is she trying to persuade us or manipulate us?", "Она нас уговаривает или нами манипулирует?", "她 是 想 说服 我们 ， 还是 想 操控 我们 ？"],
          ["A", "She sent a photo of an empty chair.", "Она прислала фото пустого стула.", "她 发 来 了 一 张 空 椅子 的 照片 。"],
          ["B", "She's good. When do we leave?|She is good. When do we leave?", "Умеет же! Когда выезжаем?", "她 真 厉害 。 我们 什么 时候 出发 ？"],
        ],
        grammar: [
          ["She persuaded me ___ the job.", "to take", ["taking", "take"], "Persuade someone + to + глагол: persuaded me to take.", "persuade + 人 + to + 动词原形：persuaded me to take。"],
          ["They pressured him into ___ the contract.", "signing", ["sign", "to sign"], "После into нужна форма на -ing: pressured him into signing.", "介词 into 后面用 -ing：pressured him into signing。"],
          ["The doctor warned us ___ that water.", "not to drink", ["don't drink", "not drink"], "Warn someone + not to + глагол = предупредить, чтобы не делал.", "warn + 人 + not to + 动词原形 = 警告某人不要做。"],
        ],
        pick: [
          ["Каждый день старшеклассники бьют мальчика и отбирают у него деньги на обед.", "高年级学生每天打这个男孩，还抢他的午饭钱。", "They bully him at school.", ["They tease him at school.", "They warn him at school."], "Бьют и отбирают деньги изо дня в день = bully. Tease — лёгкие шутки, warn — предупреждать.", "天天打人、抢钱是 bully；tease 只是开玩笑，warn 是提醒。"],
          ["Подруга спокойно и честно объяснила плюсы переезда, не торопила, и вы сами с радостью решились.", "朋友平静、诚实地讲了搬家的好处，没有催你，你高高兴兴地自己做了决定。", "She persuaded me to move.", ["She pressured me into moving.", "She manipulated me into moving."], "Честные доводы и ваше решение = persuade. Pressure — вынудила, manipulate — обманула чувствами.", "讲道理、你自愿决定是 persuade；pressure 是逼你，manipulate 是操控你。"],
          ["Сосед по-доброму сказал: «Осторожно, у вас на ступеньках лёд».", "邻居好心地说：“小心，你家台阶上有冰。”", "He warned me about the ice.", ["He threatened me on the ice.", "He teased me about the ice."], "Предупредил об опасности, чтобы помочь = warn. Threaten — угрожал, tease — подшучивал.", "好心提醒有危险是 warn；threaten 是威胁，tease 是取笑。"],
          ["Он делает вид, что обижен: «Если бы ты меня любила, ты бы отдала мне зарплату». Она чувствует вину и отдаёт.", "他装作很受伤：“你要是爱我，就会把工资给我。”她觉得内疚，就给了。", "He's manipulating her.", ["He's warning her.", "He's teasing her."], "Играет на чувстве вины ради выгоды = manipulate. Warn — предупреждает об опасности, tease — шутит.", "利用对方的内疚得好处是 manipulate；warn 是提醒危险，tease 是开玩笑。"],
        ],
        fix: [
          ["My boss pressured on me to stay late.", "on", "", "Pressure someone — без предлога, хотя по-русски «давить НА кого-то».", "pressure 是及物动词，直接接人，不要加 on。"],
        ],
      },
    ],
  },

  // ───────────────────────── df2 Slipped, tripped, fell
  {
    id: "df2",
    field: "talk",
    level: "B1",
    icon: "🤸",
    title: { en: "Slipped, tripped, fell", ru: "Поскользнулся, споткнулся, упал", zh: "滑倒、绊倒、摔倒" },
    tip: {
      ru: "• slip — нога поехала (лёд); trip — нога зацепилась (провод).\n• Человек slips, машина skids, стул tips over.\n• lose your balance — качнуло всё тело; lose your footing — нога сорвалась с опоры.\n• bruise — синяк; bump — шишка; scrape — содранная кожа.\n• slip ON ice, trip OVER a toy, fall OUT OF bed, но fall OFF a bike.",
      zh: "• slip 是脚打滑（冰）；trip 是脚被绊住（电线）。\n• 人滑倒用 slip，车打滑用 skid，椅子翻倒用 tip over。\n• lose your balance 是身体不稳；lose your footing 是脚没踩住。\n• bruise 是淤青，bump 是鼓包，scrape 是擦破皮。\n• slip ON ice，trip OVER a toy，fall OUT OF bed，但 fall OFF a bike。",
    },
    lessons: [
      {
        id: "df2l1",
        title: { en: "Why did you fall?", ru: "Почему ты упал?", zh: "你是怎么摔的？" },
        words: [
          ["slip on", "поскользнуться на", "在……上滑倒，踩到……打滑", "", "Нога едет по скользкому: slip ON ice, on a wet floor. При trip нога, наоборот, застревает. Ещё slip on = быстро надеть (обувь).", "脚在滑的东西上滑出去：slip ON ice、on a wet floor。trip 正相反，是脚被挡住。slip on 还有“快速穿上（鞋）”的意思。", 0, "pv"],
          ["trip over", "споткнуться о", "被……绊倒，绊到", "", "Нога зацепилась за предмет: trip OVER a toy, over a cord. Можно и trip ON. Поскользнуться — slip.", "脚碰到东西被绊：trip OVER a toy、over a cord，也可以说 trip ON。脚打滑是 slip。", 0, "pv"],
          ["lose your balance", "потерять равновесие", "失去平衡，站不稳", "", "Тело качнулось: на лестнице, на велосипеде, на одной ноге. Упадёшь или нет — ещё неизвестно. Всегда my / his / her balance.", "身体晃了：在梯子上、骑车、单脚站着时，不一定真的摔倒。要说 my / his / her balance。", 0, "set"],
          ["lose your footing", "оступиться: нога сорвалась с опоры", "一脚没踩稳，脚下踩空", "", "Дело в ноге: склон, камни, ступеньки. Lose your balance — дело во всём теле, даже если ноги стоят. Lose my / his / her footing ON.", "问题在脚下：山坡、石头、台阶。lose your balance 是整个身体不稳，脚可能没动。lose my / his / her footing ON。", 0, "set"],
          ["faint", "упасть в обморок", "晕倒，昏过去", "", "Потерять сознание: жара, голод, вид крови. Не споткнулся и не поскользнулся. В разговоре чаще pass out. faint FROM hunger.", "失去知觉：太热、太饿、见到血。不是绊倒也不是滑倒。口语里更常说 pass out。faint FROM hunger。", 0],
          ["knock down", "сбить с ног, повалить", "把……撞倒", "", "Кто-то другой виноват в твоём падении: a dog knocked me down. Если упал сам — fall down. knock someone DOWN.", "是别人让你倒的：a dog knocked me down。自己摔倒是 fall down。knock someone DOWN。", 0, "pv"],
        ],
        sents: [
          ["I slipped on the wet floor at the store.", "Я поскользнулся на мокром полу в магазине.|Я поскользнулась на мокром полу в магазине.", "我 在 商店 的 湿 地板 上 滑倒 了 。"],
          ["He tripped over his own shoelaces.", "Он споткнулся о собственные шнурки.", "他 被 自己 的 鞋带 绊倒 了 。"],
          ["She lost her balance on the ladder.", "Она потеряла равновесие на стремянке.|На стремянке она потеряла равновесие.", "她 在 梯子 上 失去 了 平衡 。"],
          ["The hiker lost his footing on the loose rocks.", "Турист оступился на шатких камнях.", "登山者 在 松动 的 石头 上 没 踩稳 。"],
          ["My husband fainted in the delivery room.", "Мой муж упал в обморок в родильной палате.|В родильной палате мой муж упал в обморок.", "我 丈夫 在 产房 里 晕倒 了 。"],
          ["Our dog knocked down the mailman.|Our dog knocked the mailman down.", "Наша собака сбила с ног почтальона.|Наша собака сбила почтальона с ног.", "我们 家 的 狗 把 邮递员 撞倒 了 。"],
        ],
        talk: [
          ["A", "Why are you on the floor? Did you faint?", "Почему ты на полу? Ты в обморок упал?", "你 怎么 躺 在 地上 ？ 晕倒 了 吗 ？"],
          ["B", "No, I tripped over the cat.", "Нет, я споткнулся о кошку.", "没有 ， 我 被 猫 绊倒 了 。"],
          ["A", "Oh no! Is she hurt?", "О нет! Она не ушиблась?", "天哪 ！ 她 受伤 了 吗 ？"],
          ["B", "She's fine. I'm not, but thanks.|She is fine. I am not, but thanks.", "Она в порядке. Я нет, но спасибо.", "她 没 事 。 我 有 事 ， 不过 谢谢 。"],
        ],
        grammar: [
          ["I tripped ___ a toy in the hallway.", "over", ["about", "from"], "Споткнуться О что-то = trip over.", "“被某物绊倒”是 trip over。"],
          ["She slipped ___ a banana peel.", "on", ["about", "with"], "Поскользнуться НА чём-то = slip on.", "“踩到某物滑倒”是 slip on。"],
          ["He lost ___ balance and sat on the cake.", "his", ["the", "a"], "Lose your balance — всегда с притяжательным словом: my, his, her.", "lose your balance 里要用物主代词：my、his、her。"],
        ],
        pick: [
          ["Вы шли по сухому полу, нога зацепилась за провод пылесоса, и вы полетели вперёд.", "地板是干的，你的脚被吸尘器的电线绊住，人往前栽了出去。", "I tripped over the vacuum cord.", ["I slipped on the vacuum cord.", "I knocked down the vacuum cord."], "Нога зацепилась = trip over. Slip on — нога поскользнулась, knock down — повалить что-то.", "脚被绊住是 trip over；slip on 是脚打滑，knock down 是把东西撞倒。"],
          ["Пол только что помыли. Нога поехала вперёд, и вы сели на пол.", "地刚拖过，你的脚往前一滑，一屁股坐在地上。", "I slipped on the wet floor.", ["I tripped over the wet floor.", "I fainted on the wet floor."], "Нога поехала = slip on. Trip over — зацепиться за предмет, faint — потерять сознание.", "脚打滑是 slip on；trip over 是被东西绊到，faint 是失去知觉。"],
          ["В комнате душно. Подруга стояла спокойно, вдруг побледнела и на минуту потеряла сознание.", "屋里很闷，朋友好好地站着，突然脸色发白，昏过去了一分钟。", "She fainted.", ["She tripped.", "She slipped."], "Потеряла сознание = faint. Trip и slip — это про ноги, сознание при этом не теряют.", "失去知觉是 faint；trip 和 slip 说的是脚，人是清醒的。"],
          ["Велосипедист налетел на прохожего. Прохожий упал, а велосипедист усидел.", "骑车的人撞上了路人，路人倒了，骑车的人没倒。", "The cyclist knocked him down.", ["The cyclist tripped over him.", "The cyclist fell down."], "Повалил другого = knock down. Trip over и fall down значили бы, что упал сам велосипедист.", "把别人撞倒是 knock down；trip over 和 fall down 说的是骑车的人自己绊倒、摔倒。"],
        ],
        fix: [
          ["My uncle fell down from the stairs last night.", "from", "", "Упасть с лестницы = fall down the stairs, без from.", "“从楼梯上摔下来”是 fall down the stairs，不加 from。"],
        ],
        para: [
          [["Last winter, I slipped on the ice right outside our house.", "My husband ran out to help me, but he slipped too.", "Then our neighbor came over to help both of us.", "A minute later, all three of us were lying there, laughing."], "Сначала падает один (I), потом второй (he slipped too), затем приходят помочь both of us, и вот лежат all three.", "先是我一个人摔倒，然后 he slipped too，接着邻居来帮 both of us，最后 all three 都躺在地上。"],
        ],
      },
      {
        id: "df2l2",
        title: { en: "Tumble, skid, tip over", ru: "Кубарем, юзом, набок", zh: "翻滚、打滑、翻倒" },
        words: [
          ["fall out of", "выпасть из", "从……里面掉出来", "", "Был внутри и выпал: out of bed, a window, a tree, my pocket. С поверхности — fall OFF: off a bike, off the table.", "原来在“里面”：out of bed、a window、a tree、my pocket。从表面上掉下来是 fall OFF：off a bike、off the table。", 0, "pv"],
          ["tumble", "полететь кувырком, кубарем", "翻滚着跌落", "", "Падать, переворачиваясь: tumble DOWN the stairs. Fall — любое падение, tumble — с переворотами.", "一边翻滚一边往下掉：tumble DOWN the stairs。fall 泛指摔、掉，tumble 强调翻滚。", 0],
          ["land on", "приземлиться на, упасть прямо на", "落在……上，（摔下时）……着地", "", "Важен конец падения, а не причина: где или на что упал. land ON my back, on the couch.", "说的是最后落在哪里，不是为什么掉：land ON my back、on the couch。", 0, "pv"],
          ["skid", "идти юзом: заносит (о машине)", "（车辆）打滑，侧滑", "", "Скользят колёса: the car skidded ON the ice. О человеке чаще slip. Формы: skidded, skidding.", "轮子在地上滑：the car skidded ON the ice。人滑倒一般用 slip。变化：skidded、skidding。", 0],
          ["tip over", "опрокинуться, завалиться набок", "翻倒，倒向一边", "", "Предмет стоял и завалился: стул, ваза, коляска, лодка. Он не падал с высоты, как при fall off.", "原本立着的东西倒了：椅子、花瓶、婴儿车、小船。不是从高处掉下来（那是 fall off）。", 0, "pv"],
          ["bump into", "налететь на; случайно встретить", "不小心撞上；偶然碰见", "", "Два смысла: удариться о дверь или встретить знакомого. Удар обычно слабый; сильный — crash into. bump INTO, не with.", "两个意思：碰到门，或偶遇熟人。撞得一般不重，重的是 crash into。用 INTO，不用 with。", 0, "pv"],
        ],
        sents: [
          ["The toddler fell out of bed and kept sleeping.", "Малыш выпал из кровати и продолжил спать.|Малыш выпал из кровати и спал дальше.", "小 宝宝 从 床上 掉 下来 ， 还 接着 睡 。"],
          ["The boxes tumbled down the stairs.", "Коробки кубарем полетели вниз по лестнице.|Коробки кубарем скатились по лестнице.", "箱子 从 楼梯 上 翻滚 着 掉 了 下来 。"],
          ["He fell off the roof and landed on a mattress.", "Он упал с крыши и приземлился на матрас.", "他 从 屋顶 上 掉 下来 ， 落 在 了 床垫 上 。"],
          ["The car skidded on the icy road.", "Машину занесло на обледенелой дороге.|На обледенелой дороге машину занесло.", "汽车 在 结冰 的 路上 打滑 了 。"],
          ["The shopping cart tipped over in the parking lot.", "Тележка опрокинулась на парковке.|На парковке тележка опрокинулась.", "购物车 在 停车场 翻倒 了 。"],
          ["I bumped into a glass door at the mall.", "Я налетел на стеклянную дверь в торговом центре.|Я налетела на стеклянную дверь в торговом центре.", "我 在 商场 撞 上 了 一 扇 玻璃门 。"],
        ],
        talk: [
          ["A", "Did the car skid on the ice?", "Машину занесло на льду?", "车 在 冰 上 打滑 了 吗 ？"],
          ["B", "Yes, and we bumped into a snowman.", "Да, и мы въехали в снеговика.", "对 ， 我们 还 撞 上 了 一 个 雪人 。"],
          ["A", "Is everyone okay?", "Все целы?", "大家 都 没 事 吧 ？"],
          ["B", "The snowman tipped over. We apologized.", "Снеговик опрокинулся. Мы извинились.", "雪人 翻倒 了 。 我们 道歉 了 。"],
        ],
        grammar: [
          ["My phone fell ___ my pocket on the bus.", "out of", ["off", "away"], "Телефон был ВНУТРИ кармана → out of. Off — с поверхности: off the table.", "手机原来在口袋“里面”，用 out of；off 是从表面掉下：off the table。"],
          ["The truck ___ on the ice and hit a fence.", "skidded", ["skid", "skidding"], "Прошедшее время, как hit: skid → skidded.", "和 hit 一样是过去式：skid → skidded。"],
          ["The tall vase tipped ___ and broke.", "over", ["on", "with"], "Опрокинуться = tip over: over показывает, что предмет завалился набок.", "“翻倒”是 tip over：over 表示东西倒向一边。"],
        ],
        pick: [
          ["Вы повесили тяжёлую сумку на ручку коляски. Коляска стояла на месте и завалилась назад.", "你把重包挂在婴儿车把手上，车原地往后倒了。", "The stroller tipped over.", ["The stroller skidded.", "The stroller fell off."], "Стояла и завалилась = tip over. Skid — скользить на колёсах, fall off — упасть с чего-то.", "原地倒下是 tip over；skid 是轮子打滑，fall off 是从某物上掉下来。"],
          ["Водитель затормозил на мокрой дороге. Машину протащило боком, но она осталась на колёсах.", "司机在湿路上刹车，车横着滑了出去，但没有翻。", "The car skidded.", ["The car tumbled.", "The car tipped over."], "Колёса скользят = skid. Tumble — кувыркаться, tip over — перевернуться набок.", "轮子打滑是 skid；tumble 是翻滚，tip over 是翻倒。"],
          ["В аэропорту вы совершенно случайно встретили подругу из колледжа.", "你在机场偶然遇见了大学时的朋友。", "I bumped into an old friend.", ["I landed on an old friend.", "I fell out with an old friend."], "Случайно встретить = bump into. Land on — свалиться на неё, fall out with — поссориться.", "偶然遇见是 bump into；land on 是掉到她身上，fall out with 是闹翻。"],
          ["Кошка упала с дерева прямо на капот вашей машины.", "猫从树上掉下来，正好落在你的车盖上。", "The cat landed on my car.", ["The cat fell off my car.", "The cat bumped into my car."], "Куда упала = land on. Fell off my car — упала С машины, bumped into — налетела сбоку.", "落在哪里是 land on；fell off my car 是从车上掉下去，bumped into 是撞上。"],
        ],
        fix: [
          ["I bumped with a stranger on the subway.", "with", "into", "Налететь на кого-то = bump into, не with.", "撞到某人是 bump into，不用 with。"],
        ],
      },
      {
        id: "df2l3",
        title: { en: "Bruise, bump, twisted ankle", ru: "Синяк, шишка, подвёрнутая нога", zh: "淤青、鼓包、崴脚" },
        words: [
          ["twist your ankle", "подвернуть ногу", "崴脚，扭到脚踝", "", "Стопа резко повернулась вбок. Sprain — то же, но серьёзнее, слово врача: растяжение связок. Twist MY / HIS / HER ankle.", "脚突然歪了一下。sprain 更严重，是医生说的“扭伤（韧带）”。要说 MY / HIS / HER ankle。", 0, "set"],
          ["scrape your knee", "ободрать колено", "擦破膝盖（的皮）", "", "Содрал верхний слой кожи об асфальт. Cut — порез от острого. Scrape MY knee ON the sidewalk.", "在地上蹭掉一层皮。cut 是被锋利的东西割伤。scrape MY knee ON the sidewalk。", 0, "set"],
          ["bruise", "синяк", "淤青", "", "Пятно под кожей: синее, потом жёлтое. Кожа цела. Bump — это бугор, а bruise — цвет. a bruise ON my arm; глагол: I bruise easily.", "皮下的一块青紫，皮没破。bump 是鼓起来的包，bruise 是颜色。a bruise ON my arm；动词：I bruise easily。", 0],
          ["bump", "шишка (после удара)", "（撞出来的）包", "", "Место после удара вздулось, его можно нащупать, чаще на голове. Bruise видно, bump чувствуешь пальцем. a bump ON my head.", "撞了以后鼓起来，用手能摸到，多在头上。bruise 是看得见的青，bump 是摸得到的包。a bump ON my head。", 0],
          ["land on your feet", "приземлиться на ноги; удачно выйти из беды", "双脚着地；逢凶化吉", "", "Прямо — о кошке. Переносно — потерял работу и быстро нашёл лучше. Land on MY / HIS / HER feet. Get back on your feet — встать на ноги медленно, после болезни.", "本义说猫；比喻义是丢了工作却很快找到更好的。用 MY / HIS / HER feet。get back on your feet 是病后或困境后慢慢恢复。", 0, "set"],
          ["catch yourself", "удержаться, не упасть; вовремя себя остановить", "及时稳住自己；及时打住", "", "Начал падать, но схватился и не упал. А если lose your balance, можно и упасть. Ещё: I caught myself before I said it.", "快摔倒时扶住了，没有摔。lose your balance 之后则可能真摔倒。还可以说：I caught myself before I said it（话到嘴边打住）。", 0, "set"],
        ],
        sents: [
          ["I twisted my ankle in these heels.", "Я подвернула ногу на этих каблуках.|На этих каблуках я подвернула ногу.", "我 穿 这 双 高跟鞋 崴 了 脚 。"],
          ["She scraped her knee on the sidewalk.", "Она ободрала колено о тротуар.|Она ободрала колено об асфальт.", "她 在 人行道 上 擦破 了 膝盖 。"],
          ["He has a huge bruise on his arm.", "У него на руке огромный синяк.|У него огромный синяк на руке.", "他 胳膊 上 有 一 大 块 淤青 。"],
          ["The baby got a bump on her forehead.", "У малышки на лбу появилась шишка.|На лбу у малышки появилась шишка.", "宝宝 额头 上 起 了 一 个 包 。"],
          ["Cats almost always land on their feet.", "Кошки почти всегда приземляются на лапы.|Кошки почти всегда падают на лапы.", "猫 几乎 总是 四 脚 着地 。"],
          ["I slipped, but I caught myself just in time.", "Я поскользнулся, но вовремя удержался.|Я поскользнулась, но вовремя удержалась.", "我 滑 了 一下 ， 但 及时 稳住 了 自己 。"],
        ],
        talk: [
          ["A", "Where did you get that bump?", "Откуда у тебя эта шишка?", "你 头上 的 包 是 怎么 来 的 ？"],
          ["B", "I slipped, but I caught myself.", "Я поскользнулся, но удержался.", "我 滑 了 一下 ， 但是 稳住 了 。"],
          ["A", "So why is there a bump?", "Тогда откуда шишка?", "那 怎么 会 有 包 ？"],
          ["B", "I caught myself with my forehead.", "Я удержался лбом.", "我 是 用 额头 稳住 的 。"],
        ],
        grammar: [
          ["She twisted ___ ankle during the game.", "her", ["the", "hers"], "О своих частях тела говорят с my, his, her: twisted her ankle.", "说自己的身体部位用 my、his、her：twisted her ankle。"],
          ["He slipped but ___ himself on the railing.", "caught", ["catch", "catching"], "Прошедшее время, как slipped: catch → caught.", "和 slipped 一样用过去式：catch → caught。"],
          ["My grandmother ___ easily, so please be gentle.", "bruises", ["bruise", "bruising"], "Bruise бывает и глаголом: she bruises easily = у неё легко появляются синяки.", "bruise 也可以作动词：she bruises easily = 她很容易淤青。"],
        ],
        pick: [
          ["Вы ударились о стол. Кожа цела и ровная, но на ноге большое синее пятно.", "你撞到桌子，皮没破，也没肿，但腿上青了一大块。", "I have a bruise on my leg.", ["I have a bump on my leg.", "I have a scrape on my leg."], "Синее пятно = bruise. Bump — вздутие, scrape — содранная кожа.", "青紫的一块是 bruise；bump 是鼓包，scrape 是擦破皮。"],
          ["Вы стукнулись о дверцу шкафа. Цвет кожи обычный, но пальцем чувствуется твёрдый бугор.", "你的头撞到了柜门，肤色正常，但能摸到一个硬硬的鼓包。", "I have a bump on my head.", ["I have a bruise on my head.", "I have a scrape on my head."], "Бугор = bump. Bruise — это изменение цвета, scrape — содранная кожа.", "鼓起来的包是 bump；bruise 是颜色变青，scrape 是擦破皮。"],
          ["Вы сошли с тротуара, стопа резко подвернулась. Кожа цела, но наступать больно.", "你走下人行道时脚一歪，皮没破，但一踩地就疼。", "I twisted my ankle.", ["I scraped my ankle.", "I cut my ankle."], "Стопа подвернулась = twist. Scrape — содрать кожу, cut — порезать.", "脚歪了一下是 twist；scrape 是擦破皮，cut 是割伤。"],
          ["Сестру уволили, а через месяц она нашла работу лучше прежней. И так каждый раз.", "姐姐被裁了，一个月后找到了更好的工作，每次都这样。", "She always lands on her feet.", ["She's always on her feet.", "She always catches herself."], "Удачно выходит из беды = land on your feet. Always on her feet — весь день на ногах, catch yourself — удержаться от падения.", "每次都逢凶化吉是 land on your feet；always on her feet 是整天站着忙，catch yourself 是稳住没摔倒。"],
        ],
        fix: [
          ["He walked into a door, and now he has a blue eye.", "blue", "black", "Синяк под глазом = a black eye. A blue eye — просто голубой глаз.", "眼睛被撞青是 a black eye；a blue eye 是蓝眼睛。"],
        ],
      },
    ],
  },

  // ───────────────────────── df3 Arbitrary, subjective, contradictory
  {
    id: "df3",
    field: "talk",
    level: "B2",
    icon: "⚖️",
    title: { en: "Arbitrary, subjective, contradictory", ru: "Произвольно, субъективно, противоречиво", zh: "武断、主观、自相矛盾" },
    tip: {
      ru: "• subjective — дело вкуса; objective — факты; biased — заранее «за» или «против».\n• inconsistent — сегодня так, завтра иначе; contradictory — одно исключает другое.\n• vague — мало деталей; unclear — не понять; misleading — поймёшь неверно.\n• questionable — подозрительно; debatable — есть о чём спорить.\n• random — без всякой системы; arbitrary — кто-то так решил без причины.",
      zh: "• subjective 看个人感受；objective 看事实；biased 是事先就偏向或排斥。\n• inconsistent 是今天这样明天那样；contradictory 是两种说法不能同时成立。\n• vague 是细节太少；unclear 是看不懂；misleading 是让人误会。\n• questionable 是可疑；debatable 是有得争。\n• random 是毫无规律；arbitrary 是有人毫无理由地这样定。",
    },
    lessons: [
      {
        id: "df3l1",
        title: { en: "Subjective, biased, random", ru: "Субъективно, предвзято, случайно", zh: "主观、偏心、随机" },
        words: [
          ["subjective", "субъективный: зависит от вкуса и чувств", "主观的", "", "У каждого своё мнение, и это нормально: вкус, красота, музыка. Biased — уже упрёк в нечестности. Beauty is subjective.", "每个人感受不同，这很正常：口味、美、音乐。biased 则是批评人不公正。Beauty is subjective.", 0],
          ["objective", "объективный: опирается на факты", "客观的", "", "Противоположность subjective: цифры и факты, а не чувства. be objective ABOUT. Существительное an objective — цель.", "和 subjective 相反：看数据和事实，不看感情。be objective ABOUT。名词 an objective 是“目标”。", 0],
          ["biased", "предвзятый, пристрастный", "有偏见的，偏心的", "", "Заранее за кого-то или против. Biased AGAINST us — против нас, biased TOWARD / IN FAVOR OF — в пользу. Не путай: bias — существительное.", "事先就偏向或排斥某一方。biased AGAINST 是对……有偏见，biased TOWARD / IN FAVOR OF 是偏向。bias 是名词，别混用。", 0],
          ["random", "случайный, без системы", "随机的，没有规律的", "", "Никто не выбирал: порядок, числа. Arbitrary — выбрал человек, но без причины: an arbitrary rule. At random — наугад.", "没有人挑选、没有规律：顺序、数字。arbitrary 是有人决定，但没有理由：an arbitrary rule。at random = 随机地。", 0],
          ["inconsistent", "непоследовательный: то так, то иначе", "前后不一的，时好时坏的", "", "Меняется со временем: правила, оценки, качество. Contradictory — две мысли прямо исключают друг друга. inconsistent WITH.", "随时间变来变去：规矩、成绩、质量。contradictory 是两种说法直接冲突。inconsistent WITH。", 0],
          ["contradictory", "противоречивый: одно исключает другое", "（互）相矛盾的", "", "Два утверждения не могут быть верны вместе: «вход бесплатный, вход 10 долларов». Глагол: A contradicts B, без предлога.", "两种说法不可能同时为真：“免费入场，门票十美元”。动词直接接宾语：A contradicts B。", 0],
        ],
        sents: [
          ["Taste in music is subjective.", "Музыкальный вкус субъективен.|Музыкальный вкус — дело субъективное.", "音乐 品味 是 主观 的 。"],
          ["We need an objective opinion, not your mother's.", "Нам нужно объективное мнение, а не мнение твоей мамы.", "我们 需要 客观 的 意见 ， 不 是 你 妈妈 的 意见 。"],
          ["The referee was biased against our team.", "Судья был предвзят к нашей команде.", "裁判 对 我们 队 有 偏见 。"],
          ["My phone plays songs in random order.", "Мой телефон включает песни в случайном порядке.|Телефон включает мне песни в случайном порядке.", "我 的 手机 按 随机 顺序 放 歌 。"],
          ["The food here is good but inconsistent.", "Еда здесь хорошая, но раз на раз не приходится.|Еда тут хорошая, но раз на раз не приходится.", "这里 的 菜 不错 ， 但是 不 稳定 ， 时 好 时 坏 。"],
          ["The two witnesses gave contradictory answers.", "Два свидетеля дали противоречивые ответы.|Ответы двух свидетелей противоречили друг другу.", "两 个 证人 的 回答 互相 矛盾 。"],
        ],
        talk: [
          ["A", "Be objective. Is my soup good?", "Скажи объективно: мой суп вкусный?", "客观 地 说 ， 我 做 的 汤 好喝 吗 ？"],
          ["B", "I'm your husband. I'm biased.|I am your husband. I am biased.", "Я твой муж. Я пристрастен.", "我 是 你 老公 ， 我 会 偏心 的 。"],
          ["A", "So it's bad?|So it is bad?", "Значит, невкусный?", "那 就 是 不 好喝 ？"],
          ["B", "Taste is subjective, honey.", "Вкус — дело субъективное, милая.", "亲爱 的 ， 口味 是 主观 的 。"],
        ],
        grammar: [
          ["He hates small restaurants. He's biased ___ them.", "against", ["from", "for"], "Предвзят против кого-то = biased against. Он их ненавидит, значит, против.", "对……有偏见是 biased against；他讨厌它们，所以是“反对”的方向。"],
          ["The two reports ___ each other.", "contradict", ["contradictory", "contradiction"], "Нужен глагол: A and B contradict each other. Contradictory — прилагательное, с are.", "这里缺动词：contradict each other。contradictory 是形容词，要和 are 连用。"],
          ["We chose the winner ___ random.", "at", ["by", "in"], "Наугад, случайным образом = at random. По-английски это готовое выражение.", "“随机地”固定说 at random。"],
        ],
        pick: [
          ["В понедельник учитель разрешает телефоны, во вторник запрещает, в среду снова разрешает.", "老师周一允许用手机，周二不许，周三又允许了。", "The teacher is inconsistent.", ["The teacher is biased.", "The teacher is objective."], "Каждый день по-разному = inconsistent. Biased — кого-то любит больше, objective — судит по фактам.", "一天一个样是 inconsistent；biased 是偏心某个人，objective 是按事实判断。"],
          ["На двери написано: «Вход свободный», а ниже: «Вход — 10 долларов».", "门上写着“免费入场”，下面又写着“门票十美元”。", "The sign is contradictory.", ["The sign is subjective.", "The sign is biased."], "Две фразы исключают друг друга = contradictory. Subjective — дело вкуса, biased — предвзятый.", "两句话不能同时成立是 contradictory；subjective 是个人感受，biased 是有偏见。"],
          ["На конкурсе пирогов судит мама участницы и ставит дочери десять из десяти, даже не попробовав.", "馅饼比赛的评委是一位选手的妈妈，她尝都没尝就给女儿打了十分。", "The judge is biased.", ["The judge is objective.", "The judge is contradictory."], "Заранее за свою дочь = biased. Objective — наоборот, contradictory — говорит вещи, которые исключают друг друга.", "事先就偏向自己女儿是 biased；objective 正相反，contradictory 是说法自相矛盾。"],
          ["Друзья спорят, какой цвет красивее: синий или зелёный. Правильного ответа нет.", "朋友们争论蓝色好看还是绿色好看，这没有标准答案。", "It's subjective.", ["It's objective.", "It's contradictory."], "Дело вкуса = subjective. Objective значило бы, что ответ можно доказать фактами.", "看个人喜好是 subjective；objective 表示可以用事实证明。"],
        ],
        fix: [
          ["My mother-in-law is bias, so her vote doesn't count.", "bias", "biased", "Человек biased (прилагательное). Bias — существительное «предвзятость»: she has a bias.", "形容人要用形容词 biased；bias 是名词“偏见”：she has a bias。"],
        ],
      },
      {
        id: "df3l2",
        title: { en: "Vague, misleading, far-fetched", ru: "Расплывчато, обманчиво, притянуто за уши", zh: "含糊、误导、牵强" },
        words: [
          ["far-fetched", "неправдоподобный, притянутый за уши", "牵强的，离谱得难以相信的", "", "Об истории, отговорке, теории: в такое трудно поверить. Questionable — мягче: просто есть сомнения. a far-fetched excuse.", "说故事、借口、理论：很难让人相信。questionable 语气轻一些，只是有疑问。a far-fetched excuse。", 0],
          ["questionable", "сомнительный, подозрительный", "可疑的，靠不住的", "", "Возможно, нечестно, небезопасно или плохо: questionable meat, a questionable decision. Debatable — нейтрально: можно спорить.", "可能不对、不安全或不诚实：questionable meat、a questionable decision。debatable 是中性的“可以讨论”。", 0],
          ["unclear", "непонятный, неясный", "不清楚的，让人看不懂的", "", "Не понять, что имеется в виду или что будет. Vague — смысл ясен, но мало деталей. It's unclear WHETHER / WHO / WHY…", "看不懂，或不知道会怎样。vague 是意思大概懂，但细节太少。It's unclear WHETHER / WHO / WHY…", 0],
          ["vague", "расплывчатый, без подробностей", "含糊的，笼统的", "", "«Скоро», «как-нибудь», «где-то там»: слишком общо, часто нарочно. be vague ABOUT the date.", "“过几天”“改天”“在那边”：说得太笼统，常常是故意的。be vague ABOUT the date。", 0],
          ["misleading", "вводящий в заблуждение", "误导人的", "", "Каждое слово может быть правдой, но человек поймёт неверно: реклама, заголовок, фото. False — просто неправда.", "每个字可能都是真的，却让人误会：广告、标题、照片。false 则是完全不真实。", 0],
          ["one-sided", "односторонний: слышна только одна сторона", "片面的，只说一方的", "", "О статье, споре, матче: второй стороне не дали слова или шанса. Biased — о человеке и его отношении, one-sided — о рассказе.", "说文章、争论、比赛：另一方没有机会说话或反击。biased 多说人的态度，one-sided 多说内容。", 0],
        ],
        sents: [
          ["Your story about aliens sounds a little far-fetched.", "Твоя история про инопланетян звучит малоправдоподобно.", "你 那 个 外星人 的 故事 听起来 有点 离谱 。"],
          ["This gas station sushi looks questionable.", "Эти суши с заправки выглядят сомнительно.", "加油站 的 这 份 寿司 看起来 很 可疑 。"],
          ["It's unclear who ate the last piece of cake.|It is unclear who ate the last piece of cake.", "Неясно, кто съел последний кусок торта.|Непонятно, кто съел последний кусок торта.", "不 清楚 是 谁 吃 了 最后 一 块 蛋糕 。"],
          ["He was vague about his plans for the weekend.", "О планах на выходные он говорил расплывчато.|Он говорил о планах на выходные расплывчато.", "说到 周末 的 计划 ， 他 很 含糊 。"],
          ["The price is misleading because the fries cost extra.", "Цена вводит в заблуждение: картошка фри идёт за отдельную плату.", "这 个 价格 很 误导 人 ， 因为 薯条 要 另外 付钱 。"],
          ["That article is one-sided and ignores the tenants.", "Та статья односторонняя, жильцов в ней игнорируют.", "那 篇 文章 很 片面 ， 完全 没 提 租客 的 看法 。"],
        ],
        talk: [
          ["A", "When are you going to fix the sink?", "Когда ты починишь раковину?", "你 打算 什么 时候 修 水槽 ？"],
          ["B", "Soon.", "Скоро.", "快 了 。"],
          ["A", "That's a little vague.|That is a little vague.", "Как-то расплывчато.", "这 有点 含糊 吧 。"],
          ["B", "Okay. Before we sell the house.", "Ладно. До того, как продадим дом.", "好 吧 。 卖 房子 之前 。"],
        ],
        grammar: [
          ["The photo was ___. The room is actually tiny.", "misleading", ["misled", "mislead"], "Фото вводит в заблуждение — misleading. Misled — это тот, кого обманули: I was misled.", "照片让人误会，用 misleading；misled 是被误导的人：I was misled。"],
          ["It's ___ whether the store is open today.", "unclear", ["vague", "one-sided"], "«Неясно, открыт ли…» = It's unclear whether. С vague и one-sided так не говорят.", "“不清楚是否……”是 It's unclear whether；vague 和 one-sided 没有这种用法。"],
          ["She was vague ___ her reasons for leaving.", "about", ["from", "to"], "Говорить расплывчато О чём-то = be vague about.", "“对某事说得含糊”是 be vague about。"],
        ],
        pick: [
          ["Коллега подробно рассказывает, что опоздал, потому что медведь съел его ключи от машины. Вы не верите.", "同事绘声绘色地说他迟到是因为熊吃了他的车钥匙，你根本不信。", "That excuse is far-fetched.", ["That excuse is vague.", "That excuse is one-sided."], "Не верится = far-fetched. Vague — мало подробностей, а тут их полно; one-sided — слышна только одна сторона.", "让人没法相信是 far-fetched；vague 是缺少细节，这里细节很多；one-sided 是只说一方。"],
          ["Вы спросили, когда придёт мастер. Ответ: «Ну, как-нибудь на днях, наверное».", "你问维修工什么时候来，对方说：“嗯，大概这几天吧。”", "His answer was vague.", ["His answer was far-fetched.", "His answer was one-sided."], "Слишком общо, без точного дня = vague. Far-fetched — неправдоподобно, one-sided — однобоко.", "太笼统、没有具体日子是 vague；far-fetched 是难以置信，one-sided 是片面。"],
          ["На соке чётко написано «без добавленного сахара». Это правда, но своего сахара в нём очень много, а люди думают, что его нет.", "果汁上清楚地写着“未添加糖”。这是真的，但果汁本身含糖很多，大家却以为没有糖。", "The label is misleading.", ["The label is vague.", "The label is far-fetched."], "Правда, но поймёшь неверно = misleading. Vague — нечётко, а здесь написано чётко; far-fetched — неправдоподобно.", "话是真的却让人误会是 misleading；vague 是写得不清楚，far-fetched 是难以置信。"],
          ["В подробной статье о разводе журналист поговорил только с мужем, а жену даже не спросил.", "一篇很详细的离婚报道，记者只采访了丈夫，根本没问妻子。", "The article is one-sided.", ["The article is vague.", "The article is far-fetched."], "Слышна только одна сторона = one-sided. Vague — без подробностей, far-fetched — трудно поверить.", "只有一方的说法是 one-sided；vague 是没有细节，far-fetched 是难以相信。"],
        ],
        fix: [
          ["Her directions were so unclearly that we ended up in Canada.", "unclearly", "unclear", "После were нужно прилагательное: directions were unclear. На -ly — наречие: she explained it unclearly.", "were 后面用形容词 unclear；unclearly 是副词：she explained it unclearly。"],
        ],
        para: [
          [["My husband says that he never loses his keys.", "This morning, however, he spent an hour looking for them.", "First, he blamed a thief, which was a little far-fetched.", "Next, he blamed the cat, who is clearly biased against him.", "Finally, I found the keys in his other hand."], "However спорит с первым предложением, дальше First, Next, Finally, а развязка с ключами в конце.", "however 与第一句形成转折，然后依次是 First、Next、Finally，最后才找到钥匙。"],
        ],
      },
      {
        id: "df3l3",
        title: { en: "Fair, valid, debatable", ru: "Справедливо, обоснованно, спорно", zh: "公平、有道理、有争议" },
        words: [
          ["logical", "логичный", "合乎逻辑的", "", "Одно вытекает из другого. Довод бывает logical, но не valid, если факты в нём неверны. a logical explanation FOR.", "一步推出下一步。如果事实不对，说法可以 logical 但不 valid。a logical explanation FOR。", 0],
          ["fair", "справедливый", "公平的", "", "Всем поровну, по одним правилам: a fair price. Honest — говорит правду, fair — поступает справедливо. fair TO everyone.", "大家一样对待、规则相同：a fair price。honest 是说真话，fair 是处事公平。fair TO everyone。", 0],
          ["consistent", "последовательный, стабильный", "始终如一的，稳定的", "", "Всегда одинаково: каждый день, без сюрпризов. Противоположность — inconsistent. consistent WITH the facts — совпадает с фактами.", "一直都一样，没有意外。反义词是 inconsistent。consistent WITH the facts = 与事实相符。", 0],
          ["valid", "обоснованный, веский; действительный", "站得住脚的；（证件）有效的", "", "О доводе — есть основания: a valid point, a valid reason. О паспорте и билете — ещё действует. valid UNTIL May.", "说理由：有根据，a valid point、a valid reason。说护照、车票：还没过期。valid UNTIL May。", 0],
          ["irrelevant", "не относящийся к делу", "不相干的，与此无关的", "", "Может быть и правдой, но не о том разговор. Invalid — неверно по сути, irrelevant — мимо темы. irrelevant TO.", "也许是真的，但和话题无关。invalid 是不成立，irrelevant 是跑题。irrelevant TO。", 0],
          ["debatable", "спорный: есть доводы за и против", "可争论的，尚无定论的", "", "Нейтрально: умные люди могут не согласиться. Questionable — с подозрением: тут что-то не так. That's debatable = не факт.", "中性：聪明人也会意见不同。questionable 带怀疑：好像有问题。That's debatable = 那可不一定。", 0],
        ],
        sents: [
          ["There must be a logical explanation for this smell.", "У этого запаха должно быть логичное объяснение.|Должно быть логичное объяснение этому запаху.", "这 个 味道 一定 有 合乎 逻辑 的 解释 。"],
          ["It's not fair that he got two cookies.|It isn't fair that he got two cookies.|It is not fair that he got two cookies.", "Несправедливо, что ему досталось два печенья.|Нечестно, что ему досталось два печенья.", "他 拿到 了 两 块 饼干 ， 这 不 公平 。"],
          ["Kids need consistent rules at home.", "Детям дома нужны постоянные правила.|Детям нужны дома постоянные правила.", "孩子 在 家里 需要 始终 一致 的 规矩 。"],
          ["You made a valid point about the budget.", "Ты привёл веский довод насчёт бюджета.|Вы привели веский довод насчёт бюджета.|Ты привела веский довод насчёт бюджета.", "关于 预算 ， 你 说 得 很 有 道理 。"],
          ["His age is irrelevant to this job.", "Его возраст не имеет отношения к этой работе.|К этой работе его возраст не имеет отношения.", "他 的 年龄 跟 这 份 工作 无关 。"],
          ["Whether pineapple belongs on pizza is debatable.", "Место ли ананасу на пицце — вопрос спорный.", "菠萝 该 不 该 放 在 披萨 上 ， 还 有得 争论 。"],
        ],
        talk: [
          ["A", "Why do I always take out the trash?", "Почему мусор всегда выношу я?", "为什么 总是 我 倒 垃圾 ？"],
          ["B", "Because you're taller.|Because you are taller.", "Потому что ты выше ростом.", "因为 你 比较 高 。"],
          ["A", "My height is irrelevant.", "Мой рост тут ни при чём.", "我 的 身高 跟 这 事 无关 。"],
          ["B", "Okay, that's a valid point.|Okay, that is a valid point.", "Ладно, это веский довод.", "好 吧 ， 你 说 得 有 道理 。"],
        ],
        grammar: [
          ["We divided the pizza ___, so nobody complained.", "fairly", ["fair", "fairness"], "Как разделили? Справедливо — наречие fairly. Fair — прилагательное: a fair price.", "怎么分的？用副词 fairly；fair 是形容词：a fair price。"],
          ["Your story is consistent ___ the video.", "with", ["to", "from"], "Совпадает с чем-то = consistent with.", "“与……一致”是 consistent with。"],
          ["The color of the car is irrelevant ___ the accident.", "to", ["from", "with"], "Не относится к чему-то = irrelevant to.", "“与……无关”是 irrelevant to。"],
        ],
        pick: [
          ["Вы решаете, кому мыть посуду, а муж вдруг говорит: «Зато твоя сестра плохо водит».", "你们在商量谁洗碗，丈夫突然说：“可你妹妹开车很差。”", "That's irrelevant.", ["That's logical.", "That's consistent."], "Не о том разговор = irrelevant. Logical — вытекает одно из другого, consistent — всегда одинаково.", "跟话题无关是 irrelevant；logical 是合乎逻辑，consistent 是前后一致。"],
          ["Двое детей одинаково помогали в саду. Одному дали 5 долларов, другому 50.", "两个孩子在花园里干了一样的活，一个得到 5 美元，另一个得到 50 美元。", "That's not fair.", ["That's not valid.", "That's not relevant."], "Не поровну за одинаковую работу = not fair. Not valid — не имеет силы, not relevant — не по теме.", "同样的活报酬不同是 not fair；not valid 是无效、不成立，not relevant 是无关。"],
          ["Сосед пять лет бегает каждый день ровно в шесть утра и ни разу не пропустил.", "邻居五年来每天早上六点准时跑步，一次都没落下。", "He's very consistent.", ["He's very fair.", "He's very logical."], "Всегда одинаково, без пропусков = consistent. Fair — справедливый, logical — мыслит логично.", "一直坚持、从不间断是 consistent；fair 是公平，logical 是有逻辑。"],
          ["Где лучше растить детей: в городе или в пригороде? У обеих сторон хорошие доводы.", "在城里还是郊区养孩子更好？双方都有很好的理由。", "It's debatable.", ["It's irrelevant.", "It's illogical."], "Есть доводы за и против = debatable. Irrelevant — не относится к делу, illogical — нелогично.", "双方都有理由是 debatable；irrelevant 是无关，illogical 是不合逻辑。"],
        ],
        fix: [
          ["I can't fly tomorrow because my passport isn't actual anymore.", "actual", "valid", "Действительный документ = valid. Actual значит «фактический, настоящий», а не «актуальный».", "证件“有效”是 valid；actual 是“实际的、真正的”。"],
        ],
      },
    ],
  },

  // ───────────────────────── df4 Cunning or clever?
  {
    id: "df4",
    field: "talk",
    level: "B2",
    icon: "🦊",
    title: { en: "Cunning or clever?", ru: "Хитрый или умный?", zh: "狡猾还是聪明？" },
    tip: {
      ru: "• clever — умно придумал; cunning — умно обманул.\n• shrewd — чует выгоду (похвала); sneaky — делает тайком.\n• wise — жизненный опыт; gifted — талант; witty — шутки; resourceful — найдёт выход.\n• greedy — хочет ещё и ещё; cheap — жалко тратить.\n• honest WITH me, loyal TO her friends.",
      zh: "• clever 是点子巧妙；cunning 是用聪明来骗人。\n• shrewd 是精明，算夸奖；sneaky 是偷偷摸摸。\n• wise 靠阅历，gifted 靠天赋，witty 会说笑，resourceful 会想办法。\n• greedy 是总想要更多；cheap 是舍不得花钱。\n• honest WITH me，loyal TO her friends。",
    },
    lessons: [
      {
        id: "df4l1",
        title: { en: "Six ways to be clever", ru: "Шесть видов хитрости", zh: "六种“聪明”" },
        words: [
          ["cunning", "коварный, хитрый (продумывает обман)", "狡猾的，诡计多端的", "", "Умён и обманывает по плану: вор, злодей, политик. Слово серьёзное, чаще книжное. Хвалить ребёнка так нельзя: скажи clever.", "聪明又会设计骗人：小偷、反派、政客。偏书面、偏负面。夸孩子别用它，要说 clever。", 0],
          ["sly", "лукавый, себе на уме", "狡黠的，暗自得意的", "", "Знает секрет и не говорит: a sly smile, a sly look. Легче, чем cunning: часто игриво. On the sly — тайком.", "心里有鬼却不说：a sly smile、a sly look。比 cunning 轻，常带点调皮。on the sly = 偷偷地。", 0],
          ["clever", "сообразительный; остроумно придуманный", "聪明的，巧妙的", "", "Похвала без обмана: a clever idea, a clever trick. Об уме человека вообще американцы чаще говорят smart. It's clever OF you.", "是夸奖，没有骗人的意思：a clever idea、a clever trick。说一个人聪明，美国人更常用 smart。It's clever OF you.", 0],
          ["shrewd", "проницательный, с деловой хваткой", "精明的，有眼光的", "", "Хорошо понимает людей и деньги: a shrewd investor, a shrewd move. Обычно похвала; обмана нет, в отличие от cunning.", "看人看钱都很准：a shrewd investor、a shrewd move。多为褒义，不像 cunning 那样骗人。", 0],
          ["sneaky", "хитренький: всё делает тайком", "偷偷摸摸的，鬼鬼祟祟的", "", "Разговорное: прячет, подсматривает, съел тайком. О детях и котах часто с улыбкой. Глагол: sneak OUT, прошедшее snuck.", "口语：偷偷藏、偷看、偷吃。说孩子和猫时常带笑意。动词 sneak OUT，过去式 snuck。", 0],
          ["manipulative", "манипулирующий людьми", "爱操控别人的，有心机的", "", "Давит на вину и жалость, чтобы получить своё. Всегда плохо. Sneaky прячет дела, manipulative играет чувствами.", "利用别人的内疚和同情达到目的，永远是贬义。sneaky 是偷着做事，manipulative 是玩弄感情。", 0],
        ],
        sents: [
          ["The cunning thief dressed as a police officer.", "Коварный вор переоделся полицейским.|Хитрый вор переоделся полицейским.", "那 个 狡猾 的 小偷 装扮 成 了 警察 。"],
          ["He gave me a sly smile and hid the cards.", "Он лукаво улыбнулся мне и спрятал карты.", "他 冲 我 狡黠 地 一 笑 ， 把 牌 藏 了 起来 。"],
          ["What a clever way to open a bottle!", "Какой остроумный способ открыть бутылку!|Какой хитроумный способ открыть бутылку!", "这 个 开 瓶子 的 办法 真 巧妙 ！"],
          ["She's a shrewd buyer who never pays full price.|She is a shrewd buyer who never pays full price.", "Она покупает с умом и никогда не платит полную цену.", "她 是 个 精明 的 买家 ， 从来 不 付 全价 。"],
          ["Our sneaky cat steals food when we look away.", "Наша хитрая кошка ворует еду, когда мы отворачиваемся.|Когда мы отворачиваемся, наша хитрая кошка ворует еду.", "我们 家 的 猫 鬼鬼祟祟 的 ， 趁 我们 不 注意 就 偷 吃 的 。"],
          ["My manipulative aunt cries when she wants money.", "Моя тётя — манипуляторша: плачет, когда ей нужны деньги.", "我 那 个 爱 操控 人 的 姑姑 ， 一 想 要 钱 就 哭 。"],
        ],
        talk: [
          ["A", "Where are the cookies I hid?", "Где печенье, которое я спрятала?", "我 藏 的 饼干 呢 ？"],
          ["B", "What cookies?", "Какое печенье?", "什么 饼干 ？"],
          ["A", "You're so sneaky! There are crumbs on your shirt.|You are so sneaky! There are crumbs on your shirt.", "Ах ты хитрюга! У тебя крошки на рубашке.", "你 真 会 偷偷摸摸 ！ 你 衬衫 上 有 饼干渣 。"],
          ["B", "A clever man would change his shirt.", "Умный бы переоделся.", "聪明 人 会 换 件 衬衫 。"],
        ],
        grammar: [
          ["She is too ___ to sign a bad contract.", "shrewd", ["shrewdly", "shrewdness"], "После is нужно прилагательное: she is shrewd.", "is 后面用形容词：she is shrewd。"],
          ["He's so ___. He makes everyone feel guilty.", "manipulative", ["manipulated", "manipulate"], "Он сам управляет другими → manipulative. Manipulated — тот, кем управляют.", "是他操控别人，用 manipulative；manipulated 是被操控的人。"],
          ["The kids ___ out of the house last night.", "snuck", ["sneaky", "sneaks"], "Нужен глагол в прошедшем: sneak → snuck (американская форма). Sneaky — прилагательное.", "需要过去式动词：sneak → snuck（美式）；sneaky 是形容词。"],
        ],
        pick: [
          ["Друг сделал подставку для телефона из вилки. Все в восторге.", "朋友用叉子做了个手机支架，大家都赞不绝口。", "That's a clever idea!", ["That's a sneaky idea!", "That's a manipulative idea!"], "Остроумная придумка без обмана = clever. Sneaky — тайком, manipulative — играть чувствами людей.", "巧妙又没骗人是 clever；sneaky 是偷偷摸摸，manipulative 是操控别人。"],
          ["Сын делает вид, что спит, а ночью на цыпочках идёт на кухню за мороженым.", "儿子装睡，半夜踮着脚去厨房偷吃冰淇淋。", "He's so sneaky.", ["He's so shrewd.", "He's so manipulative."], "Всё тайком = sneaky. Shrewd — о деловой хватке, manipulative — давит на чувства.", "偷偷摸摸是 sneaky；shrewd 是做生意精明，manipulative 是操控感情。"],
          ["Тётя заметила, что продавец дома спешит, открыто предложила меньше и сэкономила 40 тысяч долларов.", "姑姑看出卖房的人很着急，就大大方方地出了低价，省了四万美元。", "She's a shrewd buyer.", ["She's a sneaky buyer.", "She's a manipulative buyer."], "Верно поняла ситуацию и выиграла честно = shrewd. Sneaky — тайком, а она предложила открыто; manipulative — давила бы на чувства.", "看得准又光明正大是 shrewd；sneaky 是偷偷摸摸，而她是公开出价的；manipulative 是玩弄感情。"],
          ["Стоит вам собраться к друзьям, он вздыхает: «Конечно, бросай меня одного». И вам стыдно уходить.", "你一要去见朋友，他就叹气：“去吧，把我一个人扔下。”让你觉得内疚。", "He's manipulative.", ["He's clever.", "He's shrewd."], "Давит на чувство вины = manipulative. Clever и shrewd — это похвала уму.", "利用你的内疚是 manipulative；clever 和 shrewd 都是夸人聪明。"],
        ],
        fix: [
          ["Your little girl is so cunning! She finished the puzzle in a minute.", "cunning", "clever", "Это похвала, значит, clever (или smart). Cunning — «коварная», родители обидятся.", "这是夸奖，要用 clever（或 smart）；cunning 是“狡猾”，父母会不高兴。"],
        ],
        para: [
          [["My daughter asked for a puppy, and I said no.", "The next day, she asked for a horse instead.", "I laughed and said that a horse was far too big.", "\"Okay,\" she said with a sly smile, \"then a puppy is fine.\"", "We named the puppy Horse."], "Сначала отказ, на следующий день — лошадь, ответ про лошадь, лукавое then a puppy, и только потом имя щенку.", "先被拒绝，第二天改要马，我说马太大，她才说 then a puppy，最后给小狗取名。"],
        ],
      },
      {
        id: "df4l2",
        title: { en: "Wise, witty, resourceful", ru: "Мудрый, остроумный, находчивый", zh: "有智慧、风趣、会想办法" },
        words: [
          ["wise", "мудрый", "有智慧的，明智的", "", "Опыт и верные решения, а не быстрый ум. Smart можно быть и в 10 лет, wise — обычно с годами. It's wise TO save money.", "靠阅历、判断对，不是反应快。十岁也可以 smart，wise 一般要靠年纪。It's wise TO save money.", 0],
          ["witty", "остроумный", "风趣的，说话机智的", "", "Умные и быстрые шутки. Funny — смешной как угодно, даже если просто упал. a witty comment.", "玩笑又快又聪明。funny 是怎么好笑都行，摔一跤也算。a witty comment。", 0],
          ["gifted", "одарённый", "有天赋的", "", "Талант от рождения: музыка, математика, спорт. Hardworking — берёт трудом. gifted AT math; a gifted child.", "天生有才：音乐、数学、体育。hardworking 是靠努力。gifted AT math；a gifted child。", 0],
          ["street-smart", "знающий жизнь, такого не проведёшь", "有社会经验的，不容易上当的", "", "Учила улица, а не школа: чует опасность и обман. Противоположность — book-smart: умён по книгам.", "社会教出来的，不是学校：能看出危险和骗局。相反的是 book-smart（书读得好）。", 0],
          ["brilliant", "блестящий, гениальный", "才华横溢的，极其出色的", "", "Намного сильнее, чем smart: выдающийся ум или идея. Британцы говорят Brilliant! в смысле «отлично», американцы — Great!", "比 smart 强得多：头脑或点子非常出众。英国人说 Brilliant! 表示“太好了”，美国人说 Great!", 0],
          ["resourceful", "находчивый", "善于想办法的，能就地取材的", "", "Найдёт выход с тем, что есть под рукой: скотч, верёвка, ложка. Clever — умная идея, resourceful — справится в беде.", "用手边的东西就能解决问题：胶带、绳子、勺子。clever 是点子好，resourceful 是遇到困难有办法。", 0],
        ],
        sents: [
          ["My grandmother was wise and never gave unwanted advice.", "Моя бабушка была мудрой и никогда не давала непрошеных советов.", "我 奶奶 很 有 智慧 ， 从不 乱 给 建议 。"],
          ["Her witty text made me laugh out loud.", "От её остроумного сообщения я рассмеялся вслух.|От её остроумного сообщения я рассмеялась вслух.|Её остроумное сообщение рассмешило меня.", "她 那 条 风趣 的 短信 让 我 笑 出 了 声 。"],
          ["Their son is a gifted piano player.", "Их сын — одарённый пианист.", "他们 的 儿子 弹 钢琴 很 有 天赋 。"],
          ["She's street-smart, so nobody can cheat her.|She is street-smart, so nobody can cheat her.", "Она знает жизнь, поэтому её никто не обманет.|Она знает жизнь, поэтому никто её не обманет.", "她 社会 经验 很 足 ， 谁 也 骗 不 了 她 。"],
          ["He's a brilliant scientist, but he can't cook rice.|He is a brilliant scientist, but he cannot cook rice.", "Он блестящий учёный, но не умеет варить рис.|Он гениальный учёный, но не умеет варить рис.", "他 是 个 才华横溢 的 科学家 ， 却 不 会 煮 米饭 。"],
          ["My resourceful wife fixed the mirror with tape.", "Моя находчивая жена починила зеркало скотчем.", "我 妻子 很 会 想 办法 ， 用 胶带 修好 了 镜子 。"],
        ],
        talk: [
          ["A", "The power is out, and we have no candles.", "Света нет, и свечей у нас нет.", "停电 了 ， 我们 也 没有 蜡烛 。"],
          ["B", "Put your phone light under this water bottle.", "Подложи фонарик телефона под эту бутылку воды.", "把 手机 的 手电筒 放 在 这 个 水瓶 下面 。"],
          ["A", "Wow, a lamp! You're so resourceful.|Wow, a lamp! You are so resourceful.", "Ого, лампа! Какая ты находчивая.", "哇 ， 一 盏 灯 ！ 你 真 会 想 办法 。"],
          ["B", "A wise woman would have bought candles.", "Мудрая женщина купила бы свечи.", "明智 的 女人 早就 买 蜡烛 了 。"],
        ],
        grammar: [
          ["It was ___ of you to save some money.", "wise", ["wisely", "wisdom"], "It was + прилагательное + of you: it was wise of you.", "It was + 形容词 + of you：it was wise of you。"],
          ["My niece is gifted ___ math.", "at", ["on", "to"], "Способный к чему-то = gifted at (как good at).", "“在某方面有天赋”是 gifted at，和 good at 一样。"],
          ["He is the ___ person I have ever met.", "wittiest", ["wittier", "witty"], "The + превосходная степень + I have ever met: witty → the wittiest.", "the + 最高级 + I have ever met：witty → the wittiest。"],
        ],
        pick: [
          ["Она рано бросила школу, выросла в большом городе и сразу видит мошенника.", "她很早就不上学了，在大城市长大，一眼就能看出骗子。", "She's street-smart.", ["She's book-smart.", "She's witty."], "Учила жизнь = street-smart. Book-smart — наоборот, по книгам; witty — остроумно шутит.", "靠社会经验是 street-smart；book-smart 正相反，是书读得好；witty 是说话风趣。"],
          ["На любой вопрос за столом он мгновенно отвечает тонкой шуткой.", "饭桌上不管问什么，他都能马上回一句巧妙的玩笑。", "He's so witty.", ["He's so wise.", "He's so resourceful."], "Быстрая умная шутка = witty. Wise — мудрый, resourceful — найдёт выход.", "反应快、玩笑巧妙是 witty；wise 是有智慧，resourceful 是会想办法。"],
          ["В походе забыли кастрюлю. Подруга молча вскипятила воду в банке из-под фасоли.", "露营忘了带锅，朋友二话不说，用装豆子的空罐头盒烧了水。", "She's resourceful.", ["She's witty.", "She's gifted."], "Справилась тем, что было под рукой = resourceful. Witty — шутит, gifted — талант от природы.", "用手边的东西解决问题是 resourceful；witty 是会说笑，gifted 是天生有才。"],
          ["Дядя многое пережил. Он говорит серьёзно и мало, но его советы всегда помогают.", "叔叔经历过很多事，话少又严肃，但他的建议总是管用。", "He's a wise man.", ["He's a witty man.", "He's a sneaky man."], "Опыт и хорошие советы = wise. Witty — шутник, sneaky — всё делает тайком.", "阅历丰富、建议管用是 wise；witty 是爱说笑，sneaky 是偷偷摸摸。"],
        ],
        fix: [
          ["My cousin is a very gift singer.", "gift", "gifted", "Нужно прилагательное gifted. Gift — существительное: «подарок» или «дар».", "这里要用形容词 gifted；gift 是名词“礼物、天赋”。"],
        ],
      },
      {
        id: "df4l3",
        title: { en: "Loyal, greedy, two-faced", ru: "Верный, жадный, двуличный", zh: "忠诚、贪心、两面派" },
        words: [
          ["honest", "честный, говорящий правду", "诚实的，说真话的", "", "Не врёт и не ворует. Fair — о справедливости, а не о правде. Be honest WITH me ABOUT it. Буква h молчит: an honest man.", "不撒谎、不偷。fair 说的是公平，不是真话。Be honest WITH me ABOUT it. h 不发音：an honest man。", 0],
          ["loyal", "верный, преданный", "忠诚的，靠得住不变心的", "", "Остаётся рядом и в плохие времена: друг, собака, клиент. О супруге, который не изменяет, чаще faithful. loyal TO.", "困难时也不离开：朋友、狗、老顾客。说夫妻不出轨多用 faithful。loyal TO。", 0],
          ["selfish", "эгоистичный", "自私的", "", "Думает только о себе. Greedy — хочет больше денег или еды, selfish — не думает о других. It's selfish OF you.", "只想着自己。greedy 是想要更多钱或吃的，selfish 是不顾别人。It's selfish OF you.", 0],
          ["greedy", "жадный (всё мало)", "贪心的，贪婪的", "", "Хочет больше, чем нужно. Кому жалко тратить, тот cheap или stingy: по-русски это тоже «жадный»! greedy FOR money.", "想要的比需要的多。舍不得花钱是 cheap 或 stingy，别弄混。greedy FOR money。", 0],
          ["charming", "обаятельный", "迷人的，讨人喜欢的", "", "Легко всем нравится: улыбка, манеры. Nice — просто добрый, charming — очаровывает. Бывает и с подвохом: too charming.", "笑容和谈吐让人一见就喜欢。nice 只是人好，charming 是有魅力。有时也让人起疑：too charming。", 0],
          ["two-faced", "двуличный", "两面派的，当面一套背后一套", "", "В глаза хвалит, за спиной ругает. Dishonest — шире: любой обман. Обидное слово, в лицо лучше не говорить.", "当面夸你，背后骂你。dishonest 范围更广，指任何不诚实。这个词很伤人，别当面说。", 0],
        ],
        sents: [
          ["Be honest with me about this haircut.", "Скажи мне честно про эту стрижку.|Скажи мне честно об этой стрижке.", "跟 我 说 实话 ， 这 个 发型 怎么样 ？"],
          ["Our dog is loyal to anyone with bacon.", "Наша собака верна любому, у кого есть бекон.|Наша собака предана любому, у кого есть бекон.", "谁 有 培根 ， 我们 的 狗 就 对 谁 忠诚 。"],
          ["It was selfish of him to eat everything.", "С его стороны было эгоистично всё съесть.|Было эгоистично с его стороны всё съесть.", "他 把 东西 全 吃 了 ， 真 自私 。"],
          ["The greedy landlord raised the rent again.", "Жадный хозяин квартиры снова поднял аренду.|Жадный хозяин квартиры опять поднял аренду.", "贪心 的 房东 又 涨 房租 了 。"],
          ["The waiter was so charming that we ordered dessert twice.", "Официант был так обаятелен, что мы дважды заказали десерт.", "服务员 太 迷人 了 ， 我们 点 了 两 次 甜点 。"],
          ["He's two-faced and talks behind my back.|He is two-faced and talks behind my back.", "Он двуличный и обсуждает меня за спиной.|Он двуличный и говорит обо мне за спиной.", "他 是 个 两面派 ， 总 在 背后 说 我 。"],
        ],
        talk: [
          ["A", "Your brother said he loved my pie.", "Твой брат сказал, что мой пирог ему очень понравился.", "你 弟弟 说 他 很 喜欢 我 做 的 派 。"],
          ["B", "He told me it tasted like soap.", "А мне он сказал, что пирог на вкус как мыло.", "他 跟 我 说 吃 起来 像 肥皂 。"],
          ["A", "Wow, he's so two-faced!|Wow, he is so two-faced!", "Ничего себе, какой он двуличный!", "哇 ， 他 真 是 个 两面派 ！"],
          ["B", "No, he's polite. I'm the honest one.|No, he is polite. I am the honest one.", "Нет, он вежливый. Честный тут я.", "不 ， 他 是 有 礼貌 。 诚实 的 是 我 。"],
        ],
        grammar: [
          ["He is ___ honest man, and people trust him.", "an", ["a", "any"], "Буква h в honest не читается, слово начинается с гласного звука → an.", "honest 的 h 不发音，以元音开头，所以用 an。"],
          ["She has always been loyal ___ her friends.", "to", ["for", "with"], "Верный кому-то = loyal to.", "“对……忠诚”是 loyal to。"],
          ["My roommate is so ___. He never thinks about anyone else.", "selfish", ["selfishly", "selfishness"], "После is нужно прилагательное: he is selfish. Selfishly — наречие, selfishness — существительное.", "is 后面用形容词 selfish；selfishly 是副词，selfishness 是名词。"],
        ],
        pick: [
          ["Он легко тратит деньги, у него три дома, но ему всё мало: хочет ещё и ещё.", "他花钱大方，有三栋房子，却永远不满足，总想要更多。", "He's greedy.", ["He's cheap.", "He's loyal."], "Всегда хочет больше = greedy. Cheap — жалеет деньги, а он тратит легко; loyal — верный.", "总想要更多是 greedy；cheap 是舍不得花钱，而他很大方；loyal 是忠诚。"],
          ["Коллега хвалит вас в лицо, а за спиной смеётся над вами.", "同事当面夸你，背后却笑话你。", "She's two-faced.", ["She's selfish.", "She's greedy."], "В глаза одно, за спиной другое = two-faced. Selfish — думает о себе, greedy — всё мало.", "当面一套背后一套是 two-faced；selfish 是自私，greedy 是贪心。"],
          ["Вы потеряли работу и дом. Все ушли, а он остался рядом и помогал.", "你丢了工作和房子，别人都走了，只有他留下来帮你。", "He's a loyal friend.", ["He's a two-faced friend.", "He's a selfish friend."], "Не бросил в беде = loyal. Two-faced — двуличный, selfish — эгоист.", "患难时不离开是 loyal；two-faced 是两面派，selfish 是自私。"],
          ["Незнакомец нашёл ваш кошелёк с деньгами, молча отдал его до цента и ушёл.", "陌生人捡到你的钱包，一分不少地还给你，没说话就走了。", "What an honest man!", ["What a charming man!", "What a greedy man!"], "Не взял чужого = honest. Charming — очаровывает улыбкой и речью, а он и слова не сказал.", "不拿别人的东西是 honest；charming 靠笑容和谈吐，而他一句话都没说。"],
        ],
        fix: [
          ["My neighbor is very egoist and always takes two parking spots.", "egoist", "selfish", "«Эгоистичный» = selfish. Egoist — редкое существительное, как прилагательное не используется.", "“自私的”是 selfish；egoist 是少见的名词，不能当形容词用。"],
        ],
      },
    ],
  },
];
