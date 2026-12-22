// course/en-daily-1.js — Daily life English (talk) for Russian and Chinese speakers (dl1–dl6)
export const UNITS = [
  // ───────────────────────── dl1 At the doctor and pharmacy
  {
    id: "dl1",
    field: "talk",
    level: "B1",
    icon: "🩺",
    title: { en: "At the doctor and pharmacy", ru: "У врача и в аптеке", zh: "看病和买药" },
    tip: {
      ru: "• Опасно для жизни → звони 911 или в ER. Срочно, но не опасно → urgent care. Остальное → приём у своего врача.\n• Перед визитом спроси: Do you take my insurance?\n• Температуру меряют по Фаренгейту: 100.4 °F = 38 °C, 102 °F ≈ 39 °C.\n• Лекарство «принимают»: take medicine (не drink и не eat).\n• Аптека: pharmacy или drugstore (амер.), chemist's (брит.).",
      zh: "• 有生命危险 → 打 911 或去 ER；着急但不危险 → urgent care；其他情况 → 预约自己的医生。\n• 去之前先问：Do you take my insurance?\n• 美国用华氏度：100.4 °F = 38 °C，102 °F ≈ 39 °C。\n• “吃药”是 take medicine，不说 eat 或 drink。\n• 药店：pharmacy 或 drugstore（美），chemist's（英）。",
    },
    lessons: [
      {
        id: "dl1l1",
        title: { en: "What's wrong?", ru: "Что болит?", zh: "哪里不舒服？" },
        words: [
          ["sore throat", "больное горло", "嗓子疼", "", "I have a sore throat = у меня болит горло. Sore ещё говорят о мышцах после спорта.", "I have a sore throat = 我嗓子疼。运动后肌肉酸痛也用 sore。"],
          ["runny nose", "насморк (течёт нос)", "流鼻涕", "🤧", "Если нос, наоборот, заложен — a stuffy nose.", "如果是鼻塞，说 a stuffy nose。"],
          ["cough", "кашель; кашлять", "咳嗽", "", "Читается «коф». И существительное, и глагол: I have a cough. / I'm coughing.", "读音像 /kɔːf/。名词和动词同形：I have a cough. / I'm coughing."],
          ["fever", "температура, жар", "发烧", "🤒", "В США говорят have a fever. В Британии чаще have a temperature.", "美国说 have a fever，英国更常说 have a temperature。"],
          ["dizzy", "чувствующий головокружение", "头晕的", "😵‍💫", "I feel dizzy = у меня кружится голова.", "I feel dizzy = 我头晕。"],
          ["throw up", "рвать (о рвоте)", "呕吐", "🤮", "Обычное разговорное слово: He threw up = его вырвало. У врача можно сказать и vomit.", "最常用的口语说法：He threw up = 他吐了。对医生也可以说 vomit。"],
        ],
        sents: [
          ["I have a sore throat and a runny nose.|I've got a sore throat and a runny nose.", "У меня болит горло и течёт нос.|У меня болит горло и насморк.", "我 嗓子 疼 ， 还 流 鼻涕 。"],
          ["I've had this cough for two weeks.|I have had this cough for two weeks.", "Этот кашель у меня уже две недели.|У меня этот кашель уже две недели.", "我 咳嗽 已经 两 个 星期 了 。"],
          ["Do you have a fever?", "У вас есть температура?|У вас температура?", "你 发烧 吗 ？"],
          ["I feel dizzy when I stand up.", "У меня кружится голова, когда я встаю.|Когда я встаю, у меня кружится голова.", "我 站 起来 的 时候 头晕 。"],
          ["He threw up twice last night.", "Ночью его дважды вырвало.|Вчера вечером его дважды вырвало.", "他 昨晚 吐 了 两 次 。"],
          ["It hurts when I swallow.", "Мне больно глотать.|Больно глотать.", "我 咽 东西 的 时候 会 疼 。"],
        ],
        talk: [
          ["A", "What brings you in today?", "Что вас беспокоит?", "您 今天 哪里 不 舒服 ？"],
          ["B", "I have a bad cough and a fever.|I've got a bad cough and a fever.", "У меня сильный кашель и температура.", "我 咳嗽 很 厉害 ， 还 发烧 。"],
          ["A", "How long have you been sick?", "Давно вы болеете?", "您 病 了 多久 了 ？"],
          ["B", "Since my husband gave me his cold.", "С тех пор, как муж заразил меня простудой.", "从 我 丈夫 把 感冒 传染 给 我 那天 起 。"],
        ],
        grammar: [
          ["My throat ___ when I talk.", "hurts", ["is hurt", "hurting"], "«Болит» = hurts. Is hurt значит «травмирован».", "“疼”用 hurts；is hurt 是“受了伤”。"],
          ["I've had a headache ___ Monday.", "since", ["for", "ago"], "Since + момент начала (Monday), for + длительность (three days).", "since + 起点（Monday），for + 一段时间（three days）。"],
        ],
        pick: [
          ["Врач спрашивает: «What brings you in today?» Что ответить?", "医生问：“What brings you in today?”怎么回答？", "I've had a high fever for three days.", ["My car brought me here.", "I'm fine, thanks. And you?"], "Так врач спрашивает о причине визита, а не о транспорте. Сразу назови симптом.", "医生问的是看病的原因，不是交通工具。直接说症状。"],
          ["Вас сильно тошнит, и вы чувствуете: сейчас вырвет.", "你很恶心，感觉马上要吐了。", "I think I'm going to throw up.", ["I think I'm going to throw it away.", "I think I'm going to give up."], "throw up — о рвоте, throw away — выбросить, give up — сдаться.", "throw up 是呕吐，throw away 是扔掉，give up 是放弃。"],
          ["У мужа 39 °C. Вы звоните врачу в США.", "丈夫烧到 39 °C，你在美国给医生打电话。", "My husband has a fever of 102.", ["My husband is really hot.", "My husband has a fever of 39 Fahrenheit."], "39 °C ≈ 102 °F. А my husband is hot поймут как «мой муж — красавчик».", "39 °C ≈ 102 °F。说 my husband is hot，别人会以为你在夸他性感。"],
        ],
        fix: [
          ["My son threw out twice after lunch.", "out", "up", "О рвоте — throw up. Throw out значит «выбросить».", "呕吐是 throw up；throw out 是“扔掉”。"],
        ],
      },
      {
        id: "dl1l2",
        title: { en: "Appointment and insurance", ru: "Запись и страховка", zh: "预约和保险" },
        words: [
          ["make an appointment", "записаться на приём", "预约", "📅", "К врачу, юристу, парикмахеру. Встреча с друзьями — не appointment, а plans.", "用于看医生、见律师、理发。和朋友见面不叫 appointment，说 plans。"],
          ["primary care doctor", "терапевт, «свой» лечащий врач", "家庭医生；全科医生", "👩‍⚕️", "Врач, к которому идут в первую очередь. В Британии — GP.", "有问题先去看的医生。英国叫 GP。"],
          ["urgent care", "клиника срочного приёма (без записи)", "紧急诊所（不是急诊室）", "", "Порез, растяжение, сильная простуда. Обычно быстрее и гораздо дешевле, чем ER.", "割伤、扭伤、重感冒时去，不用预约。通常比 ER 快，也便宜得多。"],
          ["ER", "отделение неотложной помощи в больнице", "（医院的）急诊室", "🚑", "Emergency room. Для опасных случаев. В Британии — A&E.", "emergency room 的缩写，用于危急情况。英国叫 A&E。"],
          ["insurance", "страховка", "保险", "", "Health insurance — медицинская, car insurance — на машину. Без множественного числа.", "health insurance 是医疗保险，car insurance 是车险。不可数。"],
          ["copay", "доплата пациента за визит", "（看病的）定额自付费", "", "Фиксированная сумма, которую платишь ты, например $30. Остальное считает страховая.", "每次看病自己付的固定金额，比如 $30，其余由保险公司结算。"],
        ],
        sents: [
          ["I'd like to make an appointment for Friday.|I would like to make an appointment for Friday.", "Я хочу записаться на приём на пятницу.|Я хочу записаться на пятницу.", "我 想 预约 星期五 的 门诊 。|我 想 预约 星期五 。"],
          ["Do you take my insurance?", "Вы принимаете мою страховку?", "你们 接受 我 的 保险 吗 ？"],
          ["The copay is thirty dollars.", "Доплата за визит — тридцать долларов.", "自付费 是 三十 美元 。"],
          ["It's not an emergency, so let's go to urgent care.|It is not an emergency, so let's go to urgent care.", "Это не экстренный случай, поэтому давай поедем в клинику срочного приёма.", "这 没有 生命 危险 ， 我们 去 紧急 诊所 吧 。"],
          ["He spent six hours in the ER.", "Он провёл шесть часов в отделении неотложной помощи.", "他 在 急诊室 待 了 六 个 小时 。"],
          ["My primary care doctor is booked until March.", "К моему терапевту нет записи до марта.", "我 的 家庭 医生 三月 之前 都 约 满 了 。"],
        ],
        talk: [
          ["A", "Dr. Lee's office. How can I help you?", "Приёмная доктора Ли. Чем могу помочь?", "李 医生 诊所 ， 请问 有 什么 可以 帮 您 ？"],
          ["B", "I'd like to make an appointment. My back is killing me.|I would like to make an appointment. My back is killing me.", "Я хочу записаться на приём. Спина просто убивает.", "我 想 预约 。 我 的 背 疼 死 了 。"],
          ["A", "We have an opening in two months.", "Есть свободное время через два месяца.", "两 个 月 以后 有 空位 。"],
          ["B", "Two months? I'll try urgent care.|Two months? I will try urgent care.", "Через два месяца? Попробую клинику срочного приёма.", "两 个 月 ？ 我 还是 去 紧急 诊所 吧 。"],
        ],
        grammar: [
          ["I need to ___ an appointment with a dentist.", "make", ["do", "take"], "Устойчивое сочетание: make an appointment.", "固定搭配：make an appointment。"],
          ["The doctor will ___ you in ten minutes.", "see", ["look", "watch"], "О приёме врача говорят see: врач «видит» пациента, пациент — врача.", "看病用 see：医生 see 病人，病人也 see 医生。"],
        ],
        pick: [
          ["Два часа ночи. У мужа боль в груди, ему трудно дышать.", "凌晨两点，丈夫胸口疼，呼吸困难。", "I'm calling 911 right now.", ["I'll make an appointment for next week.", "Let's wait until urgent care opens."], "Боль в груди и одышка — это экстренный случай: 911, а не запись и не urgent care.", "胸痛加呼吸困难属于急症，要打 911，不能等预约或 urgent care。"],
          ["Во вторник прийти не получится, нужен другой день.", "星期二来不了，想改到别的日子。", "Can I reschedule my Tuesday appointment?", ["Can I cancel all my appointments?", "Can I come on Tuesday?"], "reschedule = перенести на другой день, cancel = отменить совсем.", "reschedule 是改期，cancel 是彻底取消。"],
          ["У вас страховка Blue Cross. Узнайте, работает ли с ней клиника.", "你的保险是 Blue Cross，问诊所收不收。", "Do you take Blue Cross?", ["Do you sell Blue Cross?", "Can you take away my Blue Cross?"], "Do you take…? = «Вы принимаете…?» — так спрашивают и о страховке, и о картах.", "Do you take…? = “你们收……吗？”，问保险和银行卡都这样说。"],
        ],
        fix: [
          ["Do you have an appointment to Dr. Lee?", "to", "with", "Приём «к врачу» = an appointment with a doctor.", "约医生用 with：an appointment with a doctor。"],
        ],
      },
      {
        id: "dl1l3",
        title: { en: "At the pharmacy", ru: "В аптеке", zh: "在药店" },
        words: [
          ["prescription", "рецепт (от врача)", "处方", "", "Кулинарный рецепт — recipe. Не путай: по recipe варят суп!", "菜谱是 recipe，别弄混：照着 recipe 是做汤的！"],
          ["over-the-counter", "без рецепта", "非处方的", "", "Сокращённо OTC. Лекарства, которые можно просто взять с полки.", "缩写 OTC，指不用处方、可以直接买的药。"],
          ["side effect", "побочный эффект", "副作用", "", "Например, сонливость (sleepiness) или тошнота (nausea).", "比如犯困（sleepiness）或恶心（nausea）。"],
          ["refill", "повторная выдача лекарства по рецепту", "续药；续配", "", "На этикетке пишут, сколько раз можно повторить: 2 refills. В кафе refill — бесплатная добавка напитка.", "药瓶上会写还能续几次：2 refills。在餐馆 refill 是免费续杯。"],
          ["painkiller", "обезболивающее", "止痛药", "💊", "В аптеке чаще говорят pain reliever.", "药店里更常写 pain reliever。"],
          ["dose", "доза", "剂量；一次的药量", "", "Miss a dose — пропустить приём лекарства.", "miss a dose = 漏服一次药。"],
        ],
        sents: [
          ["Do I need a prescription for this?", "На это нужен рецепт?|Мне нужен рецепт на это?", "这个 药 需要 处方 吗 ？"],
          ["Is there anything over-the-counter for allergies?", "Есть что-нибудь от аллергии без рецепта?", "有 没有 不用 处方 的 过敏 药 ？"],
          ["Does it have any side effects?", "У него есть побочные эффекты?", "这个 药 有 副作用 吗 ？"],
          ["I need a refill before our trip.", "Мне нужно ещё раз получить лекарство по рецепту до поездки.", "我们 旅行 前 我 需要 续 药 。"],
          ["Take a painkiller and go to bed.", "Прими обезболивающее и ложись спать.|Выпей обезболивающее и ложись спать.", "吃 一 片 止痛药 ， 去 睡觉 吧 。"],
          ["Don't take a double dose.|Do not take a double dose.", "Не принимайте двойную дозу.", "不要 吃 双倍 的 剂量 。"],
        ],
        talk: [
          ["A", "Hi, I'm here to pick up a prescription.|Hi, I am here to pick up a prescription.", "Здравствуйте, мне надо забрать лекарство по рецепту.", "你好 ， 我 来 取 处方药 。"],
          ["B", "Here you are. Take one pill a day with food.", "Пожалуйста. Принимайте по одной таблетке в день во время еды.", "给 您 。 每天 一 片 ， 吃饭 时 服用 。"],
          ["A", "Are there any side effects?", "Есть побочные эффекты?", "有 副作用 吗 ？"],
          ["B", "It can make you sleepy, so don't drive.|It can make you sleepy, so do not drive.", "От него может клонить в сон, так что не садитесь за руль.", "可能 会 犯困 ， 所以 别 开车 。"],
        ],
        grammar: [
          ["___ this medicine twice a day.", "Take", ["Drink", "Eat"], "Лекарство по-английски «берут»: take medicine, take a pill.", "英语里“吃药”是 take medicine、take a pill。"],
          ["These pills ___ me sleepy.", "make", ["do", "give"], "make + человек + прилагательное: «вызывать состояние».", "make + 人 + 形容词：“使人……”。"],
        ],
        pick: [
          ["Таблетки кончаются, а рецепт ещё действует.", "药快吃完了，处方还有效。", "Can I get a refill on this?", ["Can I get a refund on this?", "Can I get a discount on this?"], "refill = ещё одна порция по тому же рецепту, refund = возврат денег.", "refill 是按原处方续药，refund 是退钱。"],
          ["Фармацевт: «Any allergies?» У вас аллергия на пенициллин.", "药剂师问：“Any allergies?”你对青霉素过敏。", "Yes, I'm allergic to penicillin.", ["Yes, I'd like some penicillin.", "No, I just don't like penicillin."], "I'm allergic to… — чёткая фраза, которую медики не поймут неправильно.", "I'm allergic to… 是最清楚的说法，医护人员不会误解。"],
          ["Болит голова, рецепта нет. Что спросить у фармацевта?", "头疼，没有处方。怎么问药剂师？", "What can I take for a headache?", ["How can I get a headache?", "Who gave you a headache?"], "take something for + проблема = принять что-то от неё.", "take something for + 症状 = 吃点治……的药。"],
        ],
        fix: [
          ["Do you have anything from a sore throat?", "from", "for", "Лекарство «от горла» = medicine for a sore throat.", "治什么病的药用 for：medicine for a sore throat。"],
        ],
        para: [
          [["First, my husband caught a slight cold.", "So I went to the pharmacy and bought him some medicine.", "Before taking it, he read the long list of side effects.", "By dinner, he was sure he had all of them."], "First начинает, So — следствие простуды, it — лекарство, them — побочные эффекты.", "First 开头，So 表示感冒的结果，it 指药，them 指副作用。"],
        ],
      },
    ],
  },

  // ───────────────────────── dl2 Renting a home
  {
    id: "dl2",
    field: "talk",
    level: "B1",
    icon: "🏠",
    title: { en: "Renting a home", ru: "Снимаем жильё", zh: "租房" },
    tip: {
      ru: "• Квартира: apartment (амер.), flat (брит.).\n• Перед подписанием спроси: Are utilities included? How much is the deposit?\n• В день заезда сфотографируй все царапины: так легче вернуть залог.\n• О поломках пиши письменно (сайт, почта), чтобы остался след.\n• Соседи: roommate — в твоей квартире, neighbor — за стеной.",
      zh: "• 公寓：apartment（美），flat（英）。\n• 签约前问：Are utilities included? How much is the deposit?\n• 入住当天把所有划痕拍下来，以后容易要回押金。\n• 报修最好用书面形式（网站、邮件），留下记录。\n• roommate 是同屋的室友，neighbor 是隔壁邻居。",
    },
    lessons: [
      {
        id: "dl2l1",
        title: { en: "Signing the lease", ru: "Договор аренды", zh: "签租约" },
        words: [
          ["rent", "арендная плата; снимать жильё", "房租；租（房）", "", "И деньги, и действие: pay the rent, rent an apartment.", "既是名词也是动词：pay the rent，rent an apartment。"],
          ["landlord", "арендодатель, хозяин жилья", "房东", "", "Женщину тоже можно назвать landlord. Квартирант — tenant.", "女房东也可以叫 landlord。租客是 tenant。"],
          ["lease", "договор аренды", "租约", "📝", "Обычно на год: a one-year lease. Break the lease — расторгнуть досрочно.", "一般签一年：a one-year lease。break the lease 是提前解约。"],
          ["security deposit", "залог", "押金", "", "Часто равен месячной плате. Возвращают после выезда, если всё цело.", "常常等于一个月房租，搬走时没有损坏就退还。"],
          ["utilities", "коммунальные услуги", "水电煤等费用", "", "Вода, электричество, газ, иногда интернет. Обычно во множественном числе.", "包括水、电、煤气，有时还有网费。通常用复数。"],
          ["furnished", "с мебелью", "带家具的", "🛋️", "Без мебели — unfurnished. Так сдают большинство квартир в США.", "不带家具是 unfurnished，美国大多数公寓都这样出租。"],
        ],
        sents: [
          ["The rent is due on the first.", "Аренду нужно платить первого числа.|Аренду надо платить первого числа.", "房租 每 月 一 号 交 。"],
          ["Are utilities included in the rent?", "Коммунальные услуги включены в аренду?|Коммуналка включена в аренду?", "房租 包 水电费 吗 ？"],
          ["Read the lease before you sign it.", "Прочитай договор аренды, прежде чем подписать.|Прочитай договор, прежде чем его подписывать.", "签 租约 之前 要 先 看 一 遍 。"],
          ["Will I get my security deposit back?", "Мне вернут залог?", "押金 会 退 给 我 吗 ？"],
          ["Our landlord never answers the phone.", "Наш арендодатель никогда не берёт трубку.|Наш хозяин никогда не берёт трубку.", "我们 的 房东 从来 不 接 电话 。"],
          ["The apartment is furnished, but there's no bed.|The apartment is furnished, but there is no bed.", "Квартира с мебелью, но кровати нет.", "这 套 公寓 带 家具 ， 但是 没有 床 。"],
        ],
        talk: [
          ["A", "Hi, is the apartment still available?", "Здравствуйте, квартира ещё свободна?", "你好 ， 那 套 公寓 还 在 出租 吗 ？"],
          ["B", "Yes. It's twelve hundred a month plus utilities.|Yes. It is twelve hundred a month plus utilities.", "Да. Тысяча двести в месяц плюс коммуналка.", "在 。 每 月 一千 二 ， 水电费 另 算 。"],
          ["A", "How much is the security deposit?", "А какой залог?", "押金 是 多少 ？"],
          ["B", "One month's rent. The view of the parking lot is free.", "Месячная плата. А вид на парковку — бесплатно.", "一 个 月 的 房租 。 停车场 的 风景 免费 送 。"],
        ],
        grammar: [
          ["We signed a one-___ lease.", "year", ["years", "yearly"], "Число + существительное перед другим словом — без -s: a one-year lease, a two-year lease.", "“数字-名词”作定语时用单数：a one-year lease、a two-year lease。"],
          ["The rent is due ___ the first of the month.", "on", ["in", "at"], "С датами — on: on the first, on May 5.", "具体日期前用 on：on the first、on May 5。"],
        ],
        pick: [
          ["У вас кот. Спросите, можно ли с животными.", "你有一只猫，问能不能养宠物。", "Are pets allowed?", ["Are pets included?", "Do you have any pets for rent?"], "allowed = разрешены, included = включены в цену (кот в подарок!).", "allowed 是“允许”，included 是“包含在内”（送你一只猫！）。"],
          ["В объявлении: «Water included. Electricity separate.» Что это значит?", "广告写着：“Water included. Electricity separate.”是什么意思？", "You pay for electricity yourself.", ["You pay for water yourself.", "Water and electricity are both free."], "included — уже в цене аренды, separate — платишь отдельно.", "included 是已含在房租里，separate 是另外付。"],
          ["Возможно, придётся съехать раньше срока. Узнайте о штрафе.", "你可能要提前搬走，想问违约金。", "Is there a fee for breaking the lease?", ["Is there a fee for reading the lease?", "Is there a fee for breaking the window?"], "break the lease = расторгнуть договор аренды досрочно.", "break the lease = 提前解除租约。"],
        ],
        fix: [
          ["Is utilities included in the price?", "Is", "Are", "utilities — множественное число, поэтому are.", "utilities 是复数，要用 are。"],
        ],
      },
      {
        id: "dl2l2",
        title: { en: "Something broke", ru: "Что-то сломалось", zh: "东西坏了" },
        words: [
          ["leak", "протечка; протекать", "漏水；漏", "💧", "The faucet is leaking — кран течёт. Кран: faucet (амер.), tap (брит.).", "The faucet is leaking：水龙头漏水。水龙头：faucet（美）、tap（英）。"],
          ["clogged", "засорившийся", "堵住的", "🚽", "О раковине, унитазе, трубе. В Британии скажут blocked.", "用于水槽、马桶、管道。英国说 blocked。"],
          ["heater", "обогреватель, отопление", "暖气；取暖器", "", "Water heater — водонагреватель. Вся система отопления — the heat или heating.", "water heater 是热水器；整个供暖系统叫 the heat 或 heating。"],
          ["AC", "кондиционер", "空调", "❄️", "Читается по буквам: «эй-си». Полностью — air conditioner.", "按字母读：A-C，全称 air conditioner。"],
          ["maintenance request", "заявка на ремонт", "报修（单）", "🛠️", "В больших домах её подают на сайте или в приложении. Глагол: submit.", "大公寓一般在网站或 App 上提交，动词用 submit。"],
          ["plumber", "сантехник", "水管工", "🪠", "Буква b не читается: «пламер».", "字母 b 不发音：/ˈplʌmər/。"],
        ],
        sents: [
          ["The kitchen faucet is leaking.", "На кухне течёт кран.|Кран на кухне течёт.|Кухонный кран течёт.", "厨房 的 水龙头 漏水 了 。"],
          ["The toilet is clogged again.", "Унитаз опять засорился.|Унитаз снова засорился.", "马桶 又 堵 了 。"],
          ["The heater isn't working, and it's freezing in here.|The heater is not working, and it is freezing in here.", "Отопление не работает, и здесь жуткий холод.", "暖气 坏 了 ， 屋里 冷 死 了 。"],
          ["Did you submit a maintenance request?", "Вы подали заявку на ремонт?", "你 提交 报修单 了 吗 ？"],
          ["The plumber is coming between eight and five.", "Сантехник придёт между восемью и пятью.|Сантехник придёт с восьми до пяти.", "水管工 八 点 到 五 点 之间 来 。"],
          ["The AC died on the hottest day of the year.", "Кондиционер сломался в самый жаркий день года.", "空调 在 一 年 里 最 热 的 那天 坏 了 。"],
        ],
        talk: [
          ["A", "Maintenance. How can I help you?", "Служба ремонта. Чем могу помочь?", "维修部 ， 请问 有 什么 事 ？"],
          ["B", "Water is leaking from our ceiling.", "У нас течёт с потолка.", "我们 家 天花板 在 漏水 。"],
          ["A", "Is it a small leak or a big one?", "Протечка маленькая или большая?", "漏 得 小 还是 漏 得 大 ？"],
          ["B", "My husband is watching TV under an umbrella.", "Муж смотрит телевизор под зонтом.", "我 丈夫 正 打 着 伞 看 电视 。"],
        ],
        grammar: [
          ["The heater ___ working last night.", "stopped", ["finished", "ended"], "«Перестал работать» = stopped working. Finish + -ing значит «закончил дело».", "“不工作了”是 stopped working；finish + -ing 是“做完了某事”。"],
          ["The sink needs ___.", "to be fixed", ["to fix", "be fixed"], "Раковину чинят другие, поэтому пассив: need to be fixed.", "水槽是“被修”，用被动：need to be fixed。"],
        ],
        pick: [
          ["Вода в раковине стоит и не уходит.", "水槽里的水下不去。", "The sink is clogged.", ["The sink is closed.", "The sink is leaking."], "clogged = засор, вода не уходит. leaking = вода течёт туда, куда не надо.", "clogged 是堵了，水下不去；leaking 是漏水。"],
          ["Заявке уже неделя, никто не пришёл. Напишите вежливо.", "报修一个星期了没人来，礼貌地催一下。", "I'm following up on my request from last Monday.", ["I'm following you home from last Monday.", "Why is everybody there so lazy?"], "follow up on = вежливо напомнить о деле. Follow you home — это уже слежка.", "follow up on = 礼貌地跟进、催问；follow you home 就成跟踪了。"],
          ["Дома пахнет газом. Вы вышли на улицу и звоните 911.", "家里有煤气味，你跑到外面打 911。", "I smell gas in my apartment.", ["I smell like gas in my apartment.", "I need some gas in my apartment."], "I smell gas = чувствую запах газа. I smell like gas = от меня пахнет газом.", "I smell gas = 我闻到煤气味；I smell like gas = 我身上有煤气味。"],
        ],
        fix: [
          ["The shower doesn't works again.", "works", "work", "После doesn't — глагол без -s.", "doesn't 后面用动词原形，不加 -s。"],
        ],
      },
      {
        id: "dl2l3",
        title: { en: "Neighbors and moving", ru: "Соседи и переезд", zh: "邻居和搬家" },
        words: [
          ["roommate", "сосед по квартире", "室友", "", "В США — и по квартире, и по комнате. В Британии сосед по квартире — flatmate.", "美国同屋或同房间都叫 roommate；英国合租的叫 flatmate。"],
          ["neighbor", "сосед (по дому, улице)", "邻居", "", "Британцы пишут neighbour. Next-door neighbor — сосед за стеной.", "英式拼写 neighbour。next-door neighbor 是隔壁邻居。"],
          ["keep it down", "вести себя потише", "小声一点", "🤫", "Самый вежливый способ попросить не шуметь: Could you keep it down?", "请人别吵的礼貌说法：Could you keep it down?"],
          ["chores", "домашние дела, обязанности по дому", "家务", "🧹", "Do the chores. Посуда, мусор, уборка — всё это chores.", "do the chores。洗碗、倒垃圾、打扫都算 chores。"],
          ["pack", "упаковывать, собирать вещи", "打包；收拾行李", "📦", "Pack a suitcase, pack boxes. Распаковать — unpack.", "pack a suitcase、pack boxes。反义词 unpack。"],
          ["move out", "съезжать (с квартиры)", "搬走", "", "Въезжать — move in. Просто «переезжать» — move.", "搬进来是 move in，单说“搬家”是 move。"],
        ],
        sents: [
          ["Could you keep it down, please?", "Можно потише, пожалуйста?|Не могли бы вы потише?", "麻烦 你 小声 一点 ， 好 吗 ？"],
          ["My roommate never does his chores.", "Мой сосед по квартире никогда не делает свою часть работы по дому.", "我 室友 从来 不 做 自己 的 家务 。"],
          ["Our neighbors play the drums at midnight.", "Наши соседи играют на барабанах в полночь.", "我们 的 邻居 半夜 打鼓 。"],
          ["We're moving out at the end of May.|We are moving out at the end of May.", "Мы съезжаем в конце мая.", "我们 五月底 搬走 。"],
          ["I still have to pack the books.", "Мне ещё надо упаковать книги.|Мне ещё нужно упаковать книги.", "我 还 得 把 书 打包 。"],
          ["Who wants to help us move?", "Кто хочет помочь нам с переездом?|Кто хочет помочь нам переехать?", "谁 想 帮 我们 搬家 ？"],
        ],
        talk: [
          ["A", "Hi, I'm your neighbor from upstairs.|Hi, I am your neighbor from upstairs.", "Здравствуйте, я ваш сосед сверху.", "你好 ， 我 是 你 楼上 的 邻居 。"],
          ["B", "Oh, so you're the one with the drums.|Oh, so you are the one with the drums.", "А, так это у вас барабаны.", "哦 ， 原来 打鼓 的 就是 你 。"],
          ["A", "Sorry! I'll keep it down.|Sorry! I will keep it down.", "Извините! Буду играть потише.", "对不起 ！ 我 会 小声 一点 。"],
          ["B", "Thanks. You're getting better, by the way.|Thanks. You are getting better, by the way.", "Спасибо. Кстати, у вас получается всё лучше.", "谢谢 。 对了 ， 你 打 得 越来越 好 了 。"],
        ],
        grammar: [
          ["Would you mind ___ the music down?", "turning", ["to turn", "turn"], "После Would you mind — глагол с -ing.", "Would you mind 后面接动词 -ing。"],
          ["It's your turn ___ the bathroom.", "to clean", ["clean", "cleaned"], "your turn + to + глагол: «твоя очередь что-то сделать».", "your turn + to + 动词：“轮到你做……”。"],
        ],
        pick: [
          ["Час ночи, у соседей музыка. Попросите вежливо.", "凌晨一点，邻居放音乐。礼貌地提出来。", "Hi! Could you keep it down a little?", ["Hi! Keep it up, please.", "Hey! Shut up, or you'll be sorry."], "keep it down = потише. А keep it up = «так держать!» — и они прибавят звук.", "keep it down 是小声点；keep it up 是“继续加油”，他们会更来劲。"],
          ["Сосед по квартире третий день не моет посуду. Скажите без ссоры.", "室友三天没洗碗了，不吵架地提醒他。", "Hey, could you do your dishes tonight?", ["You're the dirtiest person I know.", "Hey, could you buy some dishes tonight?"], "do the dishes = мыть посуду. Просьба с could работает лучше, чем обида.", "do the dishes = 洗碗。用 could 提要求比指责管用。"],
          ["Попросите друзей помочь с переездом.", "请朋友帮忙搬家。", "Could you help us move on Saturday?", ["Could you remove us on Saturday?", "Could you move over on Saturday?"], "move = переезжать, remove = удалить, move over = подвинуться.", "move 是搬家，remove 是清除，move over 是“挪一挪”。"],
        ],
        fix: [
          ["My roommate and I shares the kitchen.", "shares", "share", "Roommate and I = we, поэтому без -s.", "roommate and I = we，动词不加 -s。"],
        ],
        para: [
          [["We asked five friends to help us move on Saturday.", "On Saturday morning, only one of them showed up.", "He picked up a small box and hurt his back.", "So in the end, we had to carry the furniture and him."], "Сначала просьба, потом one of them, потом He — этот один друг, в конце So in the end.", "先请朋友，然后 one of them，接着 He 指这个朋友，最后 So in the end。"],
        ],
      },
    ],
  },

  // ───────────────────────── dl3 Money and bank
  {
    id: "dl3",
    field: "talk",
    level: "B1",
    icon: "💳",
    title: { en: "Money and bank", ru: "Деньги и банк", zh: "钱和银行" },
    tip: {
      ru: "• Счёт для повседневных трат: checking account (амер.), current account (брит.).\n• Налоговую декларацию обычно подают до 15 апреля. У многих иностранных студентов особая форма (1040-NR): уточни в университете.\n• Комиссию часто можно отменить вежливым звонком: Could you waive this fee?\n• Незнакомое списание → сразу звони в банк: I'd like to dispute a charge.\n• charge — и «списать деньги», и «зарядить телефон».",
      zh: "• 日常用的账户：checking account（美），current account（英）。\n• 报税截止日一般是 4 月 15 日。很多国际学生用另一种表（1040-NR），请问清学校。\n• 手续费常常可以打电话礼貌地请银行免掉：Could you waive this fee?\n• 看到陌生的扣款，马上打给银行：I'd like to dispute a charge.\n• charge 既是“收费”，也是“给手机充电”。",
    },
    lessons: [
      {
        id: "dl3l1",
        title: { en: "Account and card", ru: "Счёт и карта", zh: "账户和银行卡" },
        words: [
          ["checking account", "текущий счёт (для ежедневных трат)", "支票账户（日常账户）", "🏦", "К нему привязана дебетовая карта. Сберегательный счёт — savings account.", "借记卡连着这个账户。储蓄账户是 savings account。"],
          ["balance", "остаток на счёте, баланс", "余额", "", "Check your balance — проверить, сколько денег на счёте.", "check your balance = 查余额。"],
          ["transfer", "переводить (деньги); перевод", "转账", "", "Transfer money to someone или to an account. Другу говорят и просто «I'll Venmo you».", "transfer money to 某人/账户。朋友之间常说 I'll Venmo you。"],
          ["declined", "отклонён (о карте, платеже)", "（刷卡）被拒", "🚫", "Your card was declined — платёж не прошёл. Причина не всегда в деньгах.", "Your card was declined：付款没通过，不一定是没钱。"],
          ["overdraft", "овердрафт, уход в минус", "透支", "", "Потратили больше, чем было на счёте. Банк может взять overdraft fee.", "花的钱超过余额，银行可能收 overdraft fee。"],
          ["fee", "комиссия, сбор", "手续费；费用", "", "Плата за услугу: late fee — за просрочку, ATM fee — за банкомат.", "服务费：late fee 是滞纳金，ATM fee 是取款手续费。"],
        ],
        sents: [
          ["I'd like to open a checking account.|I would like to open a checking account.", "Я хочу открыть текущий счёт.", "我 想 开 一 个 支票 账户 。"],
          ["My card was declined at the store.", "В магазине моя карта не прошла.|Мою карту отклонили в магазине.", "我 的 卡 在 商店 被 拒 了 。"],
          ["The bank charged me an overdraft fee.", "Банк списал с меня комиссию за овердрафт.", "银行 收 了 我 一 笔 透支费 。"],
          ["Can you transfer the money by Friday?", "Можешь перевести деньги до пятницы?", "你 能 在 星期五 之前 把 钱 转 过来 吗 ？"],
          ["Is there a fee for this?", "За это берут комиссию?|За это есть комиссия?", "这个 要 收 手续费 吗 ？"],
          ["I'm afraid to check my balance after the holidays.|I am afraid to check my balance after the holidays.", "После праздников мне страшно проверять баланс.|Мне страшно проверять баланс после праздников.", "过 完 节 我 都 不敢 查 余额 了 。"],
        ],
        talk: [
          ["A", "I'm sorry, your card was declined.|I am sorry, your card was declined.", "Извините, ваша карта не прошла.", "不好意思 ， 您 的 卡 被 拒 了 。"],
          ["B", "That's strange. Can you try it again?|That is strange. Can you try it again?", "Странно. Можете попробовать ещё раз?", "奇怪 。 能 再 试 一 次 吗 ？"],
          ["A", "Still declined. Do you have another card?", "Опять не проходит. У вас есть другая карта?", "还是 不行 。 您 有 别的 卡 吗 ？"],
          ["B", "Yes, my wife's. Please don't tell her.|Yes, my wife's. Please do not tell her.", "Да, карта жены. Только ей не говорите.", "有 ， 我 妻子 的 。 请 别 告诉 她 。"],
        ],
        grammar: [
          ["The bank ___ me $35 for the overdraft.", "charged", ["paid", "took"], "charge someone $35 = взять с кого-то деньги за услугу. Банк берёт (charges), а платим (pay) мы.", "charge someone $35 = 向某人收费。银行收（charge），我们付（pay）。"],
          ["My card ___ declined twice today.", "was", ["been", "did"], "Карту отклонили — пассив: be + declined.", "卡是“被拒”，用被动：be + declined。"],
        ],
        pick: [
          ["Деньги на счёте есть, а карта не работает. Вы звоните в банк.", "账户里有钱，卡却刷不了。你给银行打电话。", "My card was declined. Could you tell me why?", ["I declined your card. Could you tell me why?", "My card is full. Could you empty it?"], "Карту отклонили — was declined (пассив). I declined = это я отказал.", "卡被拒用被动 was declined；I declined 是“我拒绝了”。"],
          ["Банк взял комиссию. Вежливо попросите её отменить.", "银行收了手续费，礼貌地请他们免掉。", "Could you waive this fee, please?", ["Could you raise this fee, please?", "Could you charge this fee again, please?"], "waive a fee = не взимать комиссию. Raise — повысить.", "waive a fee = 免除费用；raise 是提高。"],
          ["Банкомат спрашивает: «Withdraw cash?» Что это значит?", "取款机问：“Withdraw cash?”是什么意思？", "Do you want to take money out?", ["Do you want to put money in?", "Do you want to open an account?"], "withdraw = снять деньги, deposit = внести.", "withdraw 是取钱，deposit 是存钱。"],
        ],
        fix: [
          ["I want to transfer some money at my savings account.", "at", "to", "Перевод «куда» — transfer money to an account.", "转到哪里用 to：transfer money to an account。"],
        ],
      },
      {
        id: "dl3l2",
        title: { en: "Paycheck and taxes", ru: "Зарплата и налоги", zh: "工资和报税" },
        words: [
          ["paycheck", "зарплата (одна выплата)", "（一次发的）工资", "💵", "Часто раз в две недели. Годовая зарплата — salary. Брит.: pay packet или wages.", "常常两周发一次。年薪是 salary。英式：pay packet 或 wages。"],
          ["W-2", "справка о доходах и удержанных налогах", "W-2 工资税表", "", "Работодатель присылает её до конца января. Читается «дабл-ю ту».", "雇主一般在一月底前寄出，读作 double-u two。"],
          ["file your taxes", "подать налоговую декларацию", "报税", "🧾", "Не путай с pay taxes: декларацию подают, даже если платить нечего.", "和 pay taxes 不同：不用补税时也常常要报税。"],
          ["tax refund", "возврат налога", "退税", "", "Если за год удержали больше, чем нужно, разницу возвращают.", "一年里多扣的税会退给你。"],
          ["owe", "быть должным (деньги)", "欠（钱）", "", "I owe you ten dollars. Переносно: I owe you one — «я твой должник».", "I owe you ten dollars。I owe you one = 我欠你一个人情。"],
          ["deadline", "крайний срок", "截止日期", "⏳", "Meet the deadline — успеть, miss the deadline — опоздать.", "meet the deadline 是赶上，miss the deadline 是错过。"],
        ],
        sents: [
          ["My employer sent me a W-2 in January.", "Работодатель прислал мне форму W-2 в январе.|В январе работодатель прислал мне форму W-2.", "雇主 一月 给 我 寄 了 W-2 表 。"],
          ["Have you filed your taxes yet?", "Вы уже подали налоговую декларацию?|Вы уже подали декларацию?", "你 报税 了 吗 ？"],
          ["The deadline is in the middle of April.", "Крайний срок — середина апреля.", "截止 日期 是 四月 中旬 。"],
          ["We owe two hundred dollars in taxes.", "Мы должны двести долларов налогов.", "我们 欠 两百 美元 的 税 。"],
          ["We spent our tax refund on a new couch.", "Мы потратили возврат налога на новый диван.", "我们 用 退税 买 了 一 张 新 沙发 。"],
          ["Half of my paycheck goes to rent.", "Половина моей зарплаты уходит на аренду.", "我 一半 的 工资 都 交 房租 了 。"],
        ],
        talk: [
          ["A", "Did you get your W-2?", "Тебе прислали W-2?", "你 收到 W-2 表 了 吗 ？"],
          ["B", "Yes, but I don't understand a word of it.|Yes, but I do not understand a word of it.", "Да, но я не понимаю в ней ни слова.", "收到 了 ， 可是 我 一 个 字 也 看 不 懂 。"],
          ["A", "There's a tax workshop on campus. It's free.|There is a tax workshop on campus. It is free.", "На кампусе есть семинар по налогам. Бесплатный.", "校园 里 有 报税 讲座 ， 免费 的 。"],
          ["B", "Free? That's my favorite word in English.|Free? That is my favorite word in English.", "Бесплатный? Это моё любимое английское слово.", "免费 ？ 这 是 我 最 喜欢 的 英语 单词 。"],
        ],
        grammar: [
          ["You have to file your taxes ___ April 15.", "by", ["until", "in"], "by + дата = не позже этого дня. Until = действие длится до этого момента.", "by + 日期 = 不晚于这一天；until 表示动作一直持续到那时。"],
          ["We still ___ the IRS $300.", "owe", ["borrow", "lend"], "owe = быть должным, borrow = брать в долг, lend = давать в долг.", "owe 是欠，borrow 是借入，lend 是借出。"],
        ],
        pick: [
          ["Февраль, а W-2 так и не пришла. Напишите в отдел кадров.", "二月了还没收到 W-2，写信给人事部。", "I haven't received my W-2 yet. Could you resend it?", ["I don't need my W-2. Could you keep it?", "I've already received my W-2. Where is it?"], "haven't received … yet = ещё не пришла, хотя пора.", "haven't received … yet = 到现在还没收到。"],
          ["Говорим о налогах. Друг: «I got a big refund!» Что случилось?", "聊报税，朋友说：“I got a big refund!”怎么了？", "He got some of his tax money back.", ["He has to pay more taxes.", "He never paid any taxes."], "refund = деньги вернулись к тебе. Доплатить — I owe money.", "refund 是钱退回给你；要补税说 I owe money。"],
          ["Зарплата пришла меньше, чем должна быть. Скажите начальнику.", "工资发少了，跟老板说。", "I think there's a mistake in my paycheck.", ["I think you stole my money again.", "I think my paycheck is too big."], "there's a mistake in… — нейтрально: указываешь на ошибку и никого не обвиняешь.", "there's a mistake in… 很中性，只指出错误，不指责人。"],
        ],
        fix: [
          ["I got my first paycheck in last Friday.", "in", "", "Перед last Friday, next week, this month предлога нет.", "last Friday、next week、this month 前面不加介词。"],
        ],
      },
      {
        id: "dl3l3",
        title: { en: "Bills and subscriptions", ru: "Счета и подписки", zh: "账单和订阅" },
        words: [
          ["bill", "счёт (за услуги)", "账单", "📄", "Electric bill, phone bill. А ещё a bill — бумажная купюра (амер.): a twenty-dollar bill.", "electric bill 电费单，phone bill 话费单。美式里 bill 也指纸币：a twenty-dollar bill。"],
          ["autopay", "автоплатёж", "自动付款", "", "Удобно, но следи за балансом: деньги уйдут сами.", "很方便，但要留意余额，钱会自动扣走。"],
          ["subscription", "подписка", "订阅", "", "A subscription to Netflix. Глагол — subscribe to.", "a subscription to Netflix。动词是 subscribe to。"],
          ["free trial", "бесплатный пробный период", "免费试用", "🆓", "Обычно просят карту и потом начинают списывать деньги.", "一般要先绑卡，到期后就开始扣钱。"],
          ["cancel", "отменять", "取消", "", "Cancel a subscription, a flight, an order.", "cancel a subscription / a flight / an order。"],
          ["dispute a charge", "оспорить списание", "对扣款提出异议", "", "Говорят банку, если списали чужое, лишнее или дважды.", "发现陌生、多扣或重复的扣款时，对银行这样说。"],
        ],
        sents: [
          ["Don't forget to cancel the free trial.|Do not forget to cancel the free trial.", "Не забудь отменить бесплатный пробный период.", "别 忘 了 取消 免费 试用 。"],
          ["We pay the electric bill online.", "Мы оплачиваем счёт за электричество онлайн.|Мы платим за электричество онлайн.", "我们 在 网上 交 电费 。"],
          ["I'd like to dispute a charge on my card.|I would like to dispute a charge on my card.", "Я хочу оспорить списание с моей карты.|Я хочу оспорить списание с карты.", "我 想 对 卡 上 的 一 笔 扣款 提出 异议 。"],
          ["How many subscriptions do we have?", "Сколько у нас подписок?", "我们 一共 有 多少 个 订阅 ？"],
          ["Let's put the phone bill on autopay.", "Давай поставим счёт за телефон на автоплатёж.", "我们 把 话费 设 成 自动 付款 吧 。"],
          ["You can't cancel it without calling them.|You cannot cancel it without calling them.", "Без звонка это не отменить.|Это нельзя отменить без звонка.", "不 打 电话 就 取消 不 了 。"],
        ],
        talk: [
          ["A", "What's this charge for forty dollars?|What is this charge for forty dollars?", "Что это за списание на сорок долларов?", "这 笔 四十 美元 的 扣款 是 什么 ？"],
          ["B", "That's our gym membership.|That is our gym membership.", "Это наш абонемент в спортзал.", "那 是 我们 的 健身房 会员费 。"],
          ["A", "But we never go to the gym.", "Но мы же никогда не ходим в спортзал.", "可是 我们 从来 不 去 健身房 。"],
          ["B", "I know. I've been planning to cancel it since January.|I know. I have been planning to cancel it since January.", "Знаю. Я с января собираюсь его отменить.", "我 知道 。 我 从 一月 就 打算 取消 了 。"],
        ],
        grammar: [
          ["If you don't cancel today, they ___ your card tomorrow.", "will charge", ["would charge", "charged"], "Реальное условие о будущем: If + Present, will + глагол.", "真实条件句：If + 一般现在时，主句用 will + 动词。"],
          ["I was charged twice ___ the same order.", "for", ["to", "of"], "charge … for = брать деньги за что-то.", "charge … for = 为某物收费。"],
        ],
        pick: [
          ["В выписке незнакомая покупка. Вы звоните в банк.", "账单上有一笔陌生的消费，你给银行打电话。", "I don't recognize this charge.", ["I'd like to charge my phone.", "I don't have any change."], "charge здесь — списание. Charge a phone — зарядить телефон, change — сдача.", "这里 charge 是扣款；charge a phone 是充电，change 是零钱。"],
          ["Вы отменяете подписку, а оператор предлагает скидку. Ответьте твёрдо, но вежливо.", "你要取消订阅，客服却推荐折扣。坚定而礼貌地回答。", "No, thank you. Please just cancel it.", ["Maybe. Tell me more about it.", "Stop talking and do your job."], "No, thank you + просьба: ясно, спокойно и без лишних объяснений.", "No, thank you + 请求：清楚、平静，不用多解释。"],
          ["Узнайте, берут ли деньги за отмену.", "问取消要不要收费。", "Is there a cancellation fee?", ["Is there a free cancellation gift?", "Can I cancel for the first time?"], "cancellation fee = плата за отмену. Спроси до того, как отменять.", "cancellation fee = 取消费，取消之前先问清楚。"],
        ],
        fix: [
          ["I've paid the internet bill yesterday.", "I've", "I", "Yesterday — законченное время, поэтому Past Simple: I paid.", "有 yesterday 要用一般过去时：I paid。"],
        ],
        para: [
          [["In January, I signed up for a free trial at a gym.", "Of course, I never went and forgot to cancel it.", "By June, they had charged me two hundred dollars.", "So I finally walked there to cancel my membership.", "That walk was my only workout this year."], "Порядок дают In January → By June → So I finally; That walk ссылается на walked there.", "顺序看 In January → By June → So I finally；That walk 指前一句的 walked there。"],
        ],
      },
    ],
  },

  // ───────────────────────── dl4 Shopping and returns
  {
    id: "dl4",
    field: "talk",
    level: "B1",
    icon: "🛍️",
    title: { en: "Shopping and returns", ru: "Покупки и возврат", zh: "购物和退换货" },
    tip: {
      ru: "• Цена на полке обычно без налога: на кассе выйдет больше.\n• On sale = со скидкой (амер.), for sale = продаётся.\n• Стоять в очереди: in line (амер.), in a queue (брит.). Online — это в интернете!\n• Refund = вернут деньги, exchange = обменяют на другую вещь.\n• Чек (receipt): буква p не читается — «рисит».",
      zh: "• 货架上的价格一般不含税，结账时会更贵。\n• on sale = 打折（美），for sale = 出售。\n• 排队：in line（美），in a queue（英）。online 是“在网上”！\n• refund 是退钱，exchange 是换货。\n• receipt（小票）里的 p 不发音：/rɪˈsiːt/。",
    },
    lessons: [
      {
        id: "dl4l1",
        title: { en: "Clothes and sales", ru: "Одежда и скидки", zh: "买衣服和打折" },
        words: [
          ["try on", "примерять", "试穿", "", "Try it on — местоимение в середине. Try it (без on) — попробовать, например еду.", "代词放中间：try it on。只说 try it 是“尝试、尝尝”。"],
          ["fitting room", "примерочная", "试衣间", "🚪", "Или dressing room. В Британии часто changing room.", "也叫 dressing room，英国常说 changing room。"],
          ["tight", "тесный, узкий", "紧的", "", "Мешает дышать после обеда — значит too tight.", "吃完饭喘不过气，就是 too tight。"],
          ["loose", "свободный, просторный (об одежде)", "宽松的", "", "Читается с «с» на конце: «лус». Не путай с lose (терять).", "结尾发 /s/：/luːs/，别和 lose（丢失）弄混。"],
          ["on sale", "со скидкой", "打折", "🏷️", "It's on sale = дешевле обычного. For sale = выставлено на продажу.", "It's on sale = 比平时便宜。for sale = 在出售。"],
          ["clearance", "распродажа остатков", "清仓", "", "Самые большие скидки: магазин избавляется от старого товара.", "折扣最大：商店在清旧货。"],
        ],
        sents: [
          ["Can I try this on?", "Можно это примерить?", "我 可以 试穿 这 件 吗 ？"],
          ["Excuse me, where are the fitting rooms?", "Извините, где примерочные?", "请问 ， 试衣间 在 哪里 ？"],
          ["These jeans are too tight.", "Эти джинсы слишком узкие.|Эти джинсы слишком тесные.", "这 条 牛仔裤 太 紧 了 。"],
          ["This shirt is too loose on me.", "Эта рубашка мне слишком свободна.|Эта рубашка мне велика.", "这 件 衬衫 我 穿 太 松 了 。"],
          ["Is this jacket on sale?", "На эту куртку есть скидка?|Эта куртка со скидкой?", "这 件 夹克 打折 吗 ？"],
          ["I got these boots on clearance.", "Эти ботинки достались мне на распродаже.", "这 双 靴子 是 我 清仓 时 买 的 。"],
        ],
        talk: [
          ["A", "Hi! Can I help you find anything?", "Здравствуйте! Вам что-нибудь подсказать?", "您好 ！ 需要 帮 您 找 什么 吗 ？"],
          ["B", "No, thanks. I'm just looking.|No, thanks. I am just looking.", "Нет, спасибо. Я просто смотрю.", "不用 ， 谢谢 。 我 随便 看看 。"],
          ["A", "All the shoes are half off today.", "Сегодня вся обувь за полцены.", "今天 所有 鞋子 都 半价 。"],
          ["B", "Okay, now I'm not just looking.|Okay, now I am not just looking.", "Так, теперь я уже не просто смотрю.", "好 吧 ， 现在 我 不 只是 看看 了 。"],
        ],
        grammar: [
          ["I like this sweater. Can I ___?", "try it on", ["try on it", "try on"], "Местоимение it стоит между try и on.", "代词 it 要放在 try 和 on 中间。"],
          ["These pants ___ too long for me.", "are", ["is", "was"], "pants, jeans, shorts — всегда множественное число.", "pants、jeans、shorts 永远用复数。"],
        ],
        pick: [
          ["К вам подошёл продавец, но помощь не нужна.", "店员走过来，但你不需要帮忙。", "I'm just looking, thanks.", ["I'm just watching you, thanks.", "Go away, please."], "just looking = просто смотрю товары. Watching you — «слежу за вами», жутковато.", "just looking = 随便看看；watching you 是“盯着你”，有点吓人。"],
          ["Джинсы не застёгиваются. Попросите другие.", "牛仔裤扣不上，想换一条。", "Do you have these in a bigger size?", ["Do you have these in a smaller size?", "Do you have these in a different color?"], "in a bigger size = на размер больше. Перед размером и цветом — in.", "in a bigger size = 大一号的。尺码和颜色前都用 in。"],
          ["Куртка стоит дешевле, чем обычно. Скажите подруге (по-американски).", "夹克比平时便宜，用美式英语告诉朋友。", "This jacket is on sale!", ["This jacket is for sale!", "This jacket is sold out!"], "on sale = со скидкой, for sale = просто продаётся, sold out = распродано.", "on sale 是打折，for sale 是在出售，sold out 是卖光了。"],
        ],
        fix: [
          ["Do you have these shoes on a bigger size?", "on", "in", "Размер и цвет — с in: in a bigger size, in black.", "尺码和颜色用 in：in a bigger size、in black。"],
        ],
      },
      {
        id: "dl4l2",
        title: { en: "Groceries", ru: "Продукты", zh: "买菜" },
        words: [
          ["aisle", "ряд, проход между полками", "货架通道", "", "Буква s не читается: «айл». Ещё проход в самолёте: an aisle seat.", "s 不发音：/aɪl/。飞机上靠走道的座位是 an aisle seat。"],
          ["cart", "тележка", "购物车", "🛒", "В Британии — trolley. Корзинка — basket.", "英国叫 trolley。手提篮是 basket。"],
          ["checkout", "касса", "收银台", "", "Self-checkout — касса самообслуживания.", "self-checkout 是自助结账。"],
          ["bag", "пакет; складывать в пакет", "袋子；装袋", "", "На кассе спросят: Paper or plastic? Кое-где пакеты платные или запрещены.", "收银员会问 Paper or plastic? 有些地方袋子收费，或者禁用塑料袋。"],
          ["cash back", "снятие наличных на кассе", "（结账时）顺便取现金", "💵", "Платишь дебетовой картой и берёшь наличные с того же счёта. У кредиток cash back — возврат процента.", "用借记卡付款时顺便取现金。信用卡的 cash back 则是返现。"],
          ["coupon", "купон на скидку", "优惠券", "🎟️", "Часто лежит в приложении магазина: digital coupon.", "常在商店的 App 里：digital coupon。"],
        ],
        sents: [
          ["Which aisle is the rice in?", "В каком ряду рис?", "大米 在 哪 一 排 货架 ？"],
          ["Let's get a cart, not a basket.", "Давай возьмём тележку, а не корзинку.", "我们 推 购物车 吧 ， 别 拿 篮子 了 。"],
          ["The line at the checkout is huge.", "На кассе огромная очередь.|Очередь на кассе огромная.", "收银台 排队 的 人 好 多 。"],
          ["Would you like cash back?", "Хотите снять наличные?", "您 要 顺便 取 现金 吗 ？"],
          ["I don't need a bag, thanks.|I do not need a bag, thanks.", "Пакет не нужен, спасибо.|Мне не нужен пакет, спасибо.", "我 不 需要 袋子 ， 谢谢 。"],
          ["I have a coupon for this coffee.", "У меня есть купон на этот кофе.", "我 有 这 款 咖啡 的 优惠券 。"],
        ],
        talk: [
          ["A", "Hi, did you find everything okay?", "Здравствуйте, всё нашли?", "您好 ， 东西 都 找到 了 吗 ？"],
          ["B", "We came for milk and found everything else.", "Мы пришли за молоком, а нашли всё остальное.", "我们 来 买 牛奶 ， 结果 别的 都 买 了 。"],
          ["A", "Paper or plastic?", "Бумажный пакет или пластиковый?", "要 纸袋 还是 塑料袋 ？"],
          ["B", "Paper, please. And I have a coupon.", "Бумажный, пожалуйста. И у меня есть купон.", "纸袋 ， 谢谢 。 我 还 有 优惠券 。"],
        ],
        grammar: [
          ["I only need ___ things from the store.", "a few", ["a little", "much"], "things можно посчитать → a few. A little — с неисчисляемыми: a little milk.", "things 可数，用 a few；a little 接不可数名词：a little milk。"],
          ["The eggs are ___ aisle seven.", "in", ["to", "of"], "Где что-то лежит — in aisle seven. To — это направление (go to aisle seven).", "说东西在哪一排用 in；to 表示方向（go to aisle seven）。"],
        ],
        pick: [
          ["Кассир: «Would you like cash back?» Вам наличные не нужны.", "收银员问：“Would you like cash back?”你不需要现金。", "No, thanks. Just the groceries.", ["Yes, I want all my money back!", "No, I gave you my card already."], "На кассе cash back — предложение снять наличные, а не вернуть деньги за покупку.", "结账时的 cash back 是问要不要取现金，不是退款。"],
          ["Непонятно, стоит ли человек в очереди. Спросите.", "不知道那个人是不是在排队，问一下。", "Are you in line?", ["Are you online?", "Are you out of line?"], "in line = в очереди, online = в интернете, out of line = ведёшь себя недопустимо.", "in line 是在排队，online 是在网上，out of line 是太过分。"],
          ["Не можете найти яйца. Спросите сотрудника.", "找不到鸡蛋，问店员。", "Excuse me, where can I find the eggs?", ["Hey, you! Eggs!", "Excuse me, where did you lose the eggs?"], "Excuse me, where can I find…? — готовая вежливая фраза для любого магазина.", "Excuse me, where can I find…? 是在任何商店都能用的礼貌问法。"],
        ],
        fix: [
          ["How much eggs do we need?", "much", "many", "Яйца можно посчитать → how many. Much — для молока, сыра, риса.", "鸡蛋可数，用 how many；much 用于 milk、cheese、rice。"],
        ],
      },
      {
        id: "dl4l3",
        title: { en: "Online orders and returns", ru: "Онлайн-заказы и возврат", zh: "网购和退换货" },
        words: [
          ["delivery", "доставка", "送货；快递", "🚚", "Same-day delivery — в тот же день. Глагол — deliver.", "same-day delivery 是当日达。动词是 deliver。"],
          ["tracking number", "трек-номер", "快递单号", "", "По нему смотрят, где посылка: track a package.", "用它查包裹到哪儿了：track a package。"],
          ["out of stock", "нет в наличии", "缺货", "", "Есть в наличии — in stock. Снова появилось — back in stock.", "有货是 in stock，又有货了是 back in stock。"],
          ["receipt", "чек (о покупке)", "收据；小票", "🧾", "Не путай с check — счётом в ресторане.", "别和 check（餐馆账单）弄混。"],
          ["refund", "возврат денег", "退款", "💸", "Get a refund. Без чека часто дают только store credit — деньги на покупки в этом магазине.", "get a refund。没有小票时常常只给 store credit（店内余额）。"],
          ["exchange", "обмен; обменять", "换货", "🔄", "Exchange this for that — обменять это на то.", "exchange A for B = 用 A 换 B。"],
        ],
        sents: [
          ["Is delivery free?", "Доставка бесплатная?", "免费 送货 吗 ？"],
          ["Can you send me the tracking number?", "Можете прислать мне трек-номер?|Вы можете прислать мне трек-номер?", "能 把 快递 单号 发 给 我 吗 ？"],
          ["Sorry, your size is out of stock.", "К сожалению, вашего размера нет в наличии.|Извините, вашего размера нет в наличии.", "抱歉 ， 您 的 尺码 没 货 了 。"],
          ["I'd like to return this and get a refund.|I would like to return this and get a refund.", "Я хочу вернуть это и получить деньги обратно.", "我 想 把 这个 退 了 ， 拿 回 退款 。"],
          ["Can I exchange this for a bigger size?", "Можно обменять это на больший размер?", "这个 可以 换 大 一 号 的 吗 ？"],
          ["Do you have the receipt?", "У вас есть чек?|Чек у вас есть?", "您 有 小票 吗 ？"],
        ],
        talk: [
          ["A", "Hi, I'd like to return this lamp.|Hi, I would like to return this lamp.", "Здравствуйте, я хочу вернуть эту лампу.", "你好 ， 我 想 退 这 盏 灯 。"],
          ["B", "Is there anything wrong with it?", "С ней что-то не так?", "它 有 什么 问题 吗 ？"],
          ["A", "No, but my wife says it's ugly.|No, but my wife says it is ugly.", "Нет, но жена говорит, что она уродливая.", "没有 ， 不过 我 妻子 说 它 很 丑 。"],
          ["B", "I see. Do you have the receipt?", "Понятно. Чек у вас есть?", "明白 了 。 您 有 小票 吗 ？"],
        ],
        grammar: [
          ["I'd like to exchange this shirt ___ a blue one.", "for", ["to", "on"], "exchange A for B: «обменять на» = for.", "exchange A for B：“换成”用 for。"],
          ["The package should ___ here tomorrow.", "be", ["is", "been"], "После should — глагол в начальной форме.", "should 后面用动词原形。"],
        ],
        pick: [
          ["На сайте пишут «Delivered», а посылки нет. Пожалуйтесь.", "网站显示“Delivered”，但包裹没到。去反映。", "It says it was delivered, but I never got it.", ["It says it was delivered, and I love it.", "It says it's out of stock, but I have it."], "It says… = «там написано…». Never got it = посылка так и не пришла.", "It says… = 上面显示……；never got it = 一直没收到。"],
          ["Вы возвращаете свитер. Нужны деньги, а не другой свитер.", "你退毛衣，要退钱，不要换货。", "I'd like a refund, please.", ["I'd like an exchange, please.", "I'd like a refill, please."], "refund — деньги назад, exchange — другая вещь, refill — добавка напитка.", "refund 是退钱，exchange 是换货，refill 是续杯。"],
          ["Товар закончился. Узнайте, когда он снова появится.", "东西卖完了，问什么时候再有货。", "When will it be back in stock?", ["When will you be back at work?", "When will it be out of stock?"], "back in stock = снова в наличии, out of stock = закончился.", "back in stock = 重新有货，out of stock = 缺货。"],
        ],
        fix: [
          ["My order hasn't arrive yet.", "arrive", "arrived", "hasn't + третья форма: hasn't arrived.", "hasn't 后面用过去分词：hasn't arrived。"],
        ],
        para: [
          [["I found a beautiful desk online for only nine dollars.", "Two weeks later, a tiny box arrived.", "Inside it was the same desk, but only four inches tall.", "Then I read the description again: it was for a dollhouse."], "Two weeks later — после заказа, Inside it — в коробке, Then … again — развязка.", "Two weeks later 在下单之后，Inside it 指盒子里，Then … again 是结局。"],
        ],
      },
    ],
  },

  // ───────────────────────── dl5 Food and restaurants
  {
    id: "dl5",
    field: "talk",
    level: "B1",
    icon: "🍽️",
    title: { en: "Food and restaurants", ru: "Еда и рестораны", zh: "吃饭和餐馆" },
    tip: {
      ru: "• Счёт в ресторане: check (амер.), bill (брит.).\n• Чаевые там, где обслуживают за столом: обычно 15–20 %. В чеке для больших компаний они могут быть уже включены (gratuity).\n• Заказывая, говори I'll have… или Could I get…? (I want… звучит резко).\n• Entrée в США — основное блюдо, а не закуска.\n• Недоеденное забирать нормально: Can I get a box?",
      zh: "• 餐馆账单：check（美），bill（英）。\n• 有服务员上菜的餐馆，小费一般是 15–20%。人多时账单里可能已含小费（gratuity）。\n• 点菜说 I'll have… 或 Could I get…?（I want… 听起来生硬）。\n• entrée 在美国是主菜，不是前菜。\n• 打包剩菜很正常：Can I get a box?",
    },
    lessons: [
      {
        id: "dl5l1",
        title: { en: "Ordering", ru: "Делаем заказ", zh: "点菜" },
        words: [
          ["order", "заказывать; заказ", "点（菜）；订单", "", "Официант спросит: Are you ready to order?", "服务员会问：Are you ready to order?"],
          ["I'll have…", "мне, пожалуйста… (заказ)", "我要……（点菜）", "", "Главная фраза в ресторане. Так же вежливо: Could I get…?", "点菜最常用的说法。同样礼貌的还有 Could I get…?"],
          ["appetizer", "закуска (перед основным блюдом)", "开胃菜；前菜", "", "В Британии — starter.", "英国叫 starter。"],
          ["entrée", "основное блюдо", "主菜", "🍛", "Читается «онтрэй». В Британии — main course.", "读音 /ˈɑːntreɪ/。英国叫 main course。"],
          ["be allergic to", "иметь аллергию на", "对……过敏", "", "Скажи до заказа: I'm allergic to nuts.", "点菜前就说：I'm allergic to nuts。"],
          ["come with", "подаваться с (чем-то)", "配有；附带", "🍟", "It comes with fries or a salad — на выбор, уже в цене.", "It comes with fries or a salad：二选一，已含在价格里。"],
        ],
        sents: [
          ["Are you ready to order?", "Вы готовы сделать заказ?|Готовы сделать заказ?", "您 准备 好 点菜 了 吗 ？"],
          ["I'll have the chicken soup, please.|I will have the chicken soup, please.", "Мне куриный суп, пожалуйста.", "我 要 一 份 鸡汤 ， 谢谢 。"],
          ["Let's share an appetizer.", "Давай возьмём одну закуску на двоих.", "我们 合 点 一 份 开胃菜 吧 。"],
          ["I'm allergic to peanuts.|I am allergic to peanuts.", "У меня аллергия на арахис.", "我 对 花生 过敏 。"],
          ["Does the burger come with fries?", "К бургеру подают картошку фри?|Бургер подают с картошкой фри?", "汉堡 配 薯条 吗 ？"],
          ["One entrée here is enough for two people.|One entree here is enough for two people.", "Одного основного блюда здесь хватит на двоих.", "这里 一 份 主菜 够 两 个 人 吃 。"],
        ],
        talk: [
          ["A", "Hi there! What can I get you?", "Здравствуйте! Что будете заказывать?", "您好 ！ 想 吃 点 什么 ？"],
          ["B", "I'll have the salad, please.|I will have the salad, please.", "Мне салат, пожалуйста.", "我 要 沙拉 ， 谢谢 。"],
          ["A", "Sure. Anything else?", "Конечно. Что-нибудь ещё?", "好 的 。 还 要 别的 吗 ？"],
          ["B", "Yes, an extra fork. I'll be eating his fries.|Yes, an extra fork. I will be eating his fries.", "Да, лишнюю вилку. Я буду есть его картошку.", "要 ， 多 拿 一 把 叉子 。 我 会 吃 他 的 薯条 。"],
        ],
        grammar: [
          ["My wife is allergic ___ shrimp.", "to", ["on", "from"], "Аллергия «на» = allergic to.", "对……过敏 = allergic to。"],
          ["\"Are you ready?\" \"Yes, ___ the pasta, please.\"", "I'll have", ["I have", "I had"], "Решение в момент заказа → will: I'll have…", "点菜时当场决定用 will：I'll have…。"],
        ],
        pick: [
          ["Закажите лосося вежливо.", "礼貌地点一份三文鱼。", "Could I get the salmon, please?", ["Give me the salmon. Now.", "Could I be the salmon, please?"], "Could I get…, please? — вежливый заказ. Голый приказ Give me… звучит грубо.", "Could I get…, please? 是礼貌的点菜方式；Give me… 像在命令人。"],
          ["У сына аллергия на орехи. Спросите про торт.", "儿子对坚果过敏，问一下蛋糕。", "Does this cake have nuts in it?", ["Is this cake nuts?", "Can you add nuts to this cake?"], "have nuts in it = содержит орехи. Nuts о ком-то или о чём-то — «сумасшедший».", "have nuts in it = 里面有坚果；说某人某事 nuts 是“疯了”。"],
          ["Вам принесли рыбу, а заказ был на курицу.", "你点的是鸡肉，上来的却是鱼。", "Excuse me, I ordered the chicken.", ["Excuse me, I am the chicken.", "Are you blind? This is fish!"], "Excuse me, I ordered… — спокойно и понятно, официант сразу всё исправит.", "Excuse me, I ordered… 平静又清楚，服务员会马上换。"],
        ],
        fix: [
          ["Do this dish come with rice?", "Do", "Does", "This dish = it (единственное число) → Does.", "this dish 是第三人称单数，用 Does。"],
        ],
      },
      {
        id: "dl5l2",
        title: { en: "Paying and taking it home", ru: "Счёт и еда с собой", zh: "买单和打包" },
        words: [
          ["check", "счёт (в ресторане)", "（餐馆的）账单", "🧾", "Check, please! В Британии просят the bill.", "Check, please! 英国说 the bill。"],
          ["split the check", "разделить счёт", "分开付；AA", "", "Поровну — split it evenly. Каждый за себя — separate checks.", "平分是 split it evenly，各付各的是 separate checks。"],
          ["tip", "чаевые; давать чаевые", "小费；给小费", "🪙", "Leave a tip. Другое значение — полезный совет.", "leave a tip。另一个意思是“小建议”。"],
          ["to go", "с собой (о еде)", "带走；外带", "🥡", "For here or to go? В Британии — to take away.", "For here or to go? 英国说 to take away。"],
          ["leftovers", "остатки еды", "剩菜", "", "Почти всегда во множественном числе. Готовый обед на завтра.", "一般用复数，就是明天的午饭。"],
          ["It's on me.", "Я угощаю.", "我请客。", "", "Или My treat. Подвох: It's on you = платишь ты.", "也可以说 My treat。小心：It's on you = 你付钱。"],
        ],
        sents: [
          ["Could we get the check, please?", "Можно нам счёт, пожалуйста?|Можно счёт, пожалуйста?", "麻烦 给 我们 买单 ， 谢谢 。"],
          ["Can we split the check?", "Можно разделить счёт?|Мы можем разделить счёт?", "我们 可以 分开 付 吗 ？|我们 可以 AA 吗 ？"],
          ["How much should we tip?", "Сколько оставить чаевых?|Сколько чаевых нам оставить?", "我们 应该 给 多少 小费 ？"],
          ["Who ate my leftovers?", "Кто съел мои остатки?", "谁 把 我 的 剩菜 吃 了 ？"],
          ["Is that for here or to go?", "Здесь или с собой?|Вам здесь или с собой?", "在 这里 吃 还是 带走 ？"],
          ["Put your wallet away. It's on me.|Put away your wallet. It's on me.|Put your wallet away. It is on me.", "Убери кошелёк. Я угощаю.", "把 钱包 收 起来 ， 我 请客 。"],
        ],
        talk: [
          ["A", "Should we split the check?", "Разделим счёт?", "我们 分开 付 吗 ？"],
          ["B", "No, it's on me tonight.|No, it is on me tonight.", "Нет, сегодня я угощаю.", "不用 ， 今晚 我 请客 。"],
          ["A", "Really? What's the occasion?|Really? What is the occasion?", "Правда? А какой повод?", "真 的 ？ 有 什么 喜事 吗 ？"],
          ["B", "Your birthday. Sorry I'm a week late.|Your birthday. Sorry I am a week late.", "Твой день рождения. Извини, что с опозданием на неделю.", "你 的 生日 。 对不起 ， 晚 了 一 个 星期 。"],
        ],
        grammar: [
          ["Two coffees ___ go, please.", "to", ["for", "at"], "to go = с собой. Но здесь — for here.", "to go = 带走；在这里吃是 for here。"],
          ["There ___ some leftovers in the fridge.", "are", ["is", "be"], "leftovers — множественное число → there are.", "leftovers 是复数，用 there are。"],
        ],
        pick: [
          ["Вы с подругой хотите заплатить каждая за себя.", "你和朋友想各付各的。", "Could we have separate checks, please?", ["Could we have separate tables, please?", "Could you pay our check, please?"], "separate checks = каждому свой счёт. Лучше сказать это до заказа.", "separate checks = 每人一张账单，最好点菜前就说。"],
          ["Половина пиццы осталась. Вы хотите забрать её домой.", "披萨剩了一半，你想带回家。", "Could I get a box for this?", ["Could you throw this out for me?", "Could I get another one of these?"], "a box = контейнер для еды с собой. Просить его совершенно нормально.", "a box = 打包盒。要打包盒在美国完全正常。"],
          ["Кассир: «For here or to go?» Вы поедите в кафе.", "收银员问：“For here or to go?”你在店里吃。", "For here, please.", ["To go, please.", "I'm already here, thanks."], "for here = съем здесь, to go = заберу с собой.", "for here 是在这里吃，to go 是带走。"],
        ],
        fix: [
          ["Dinner is by me tonight, so order anything!", "by", "on", "It's on me = я угощаю.", "It's on me = 我请客，用 on。"],
        ],
      },
      {
        id: "dl5l3",
        title: { en: "Cooking and taste", ru: "Готовка и вкус", zh: "做饭和味道" },
        words: [
          ["chop", "нарезать, рубить (кусочками)", "切碎；切块", "🔪", "Тонкими ломтиками — slice, мелкими кубиками — dice.", "切片是 slice，切丁是 dice。"],
          ["stir", "мешать, помешивать", "搅拌", "🥄", "Ложкой в кастрюле или чашке. Stir-fry — быстро жарить, помешивая, как в воке.", "用勺子搅。stir-fry 就是中式“炒”。"],
          ["fry", "жарить (на масле)", "煎；炸；炒", "🍳", "В духовке — не fry, а bake или roast.", "用烤箱不是 fry，而是 bake 或 roast。"],
          ["simmer", "томить, варить на слабом огне", "小火慢炖", "🍲", "Чуть-чуть булькает. Кипеть вовсю — boil.", "微微冒泡；大火煮沸是 boil。"],
          ["bland", "пресный, безвкусный", "淡而无味的", "", "Не хватает соли или специй. Больничная еда — классика.", "缺盐少调料，医院的饭就是典型。"],
          ["spicy", "острый", "辣的", "🌶️", "О еде говорят и hot, но hot — ещё и «горячий».", "食物辣也可以说 hot，但 hot 还有“烫”的意思。"],
        ],
        sents: [
          ["Chop the onion and try not to cry.", "Нарежь лук и постарайся не плакать.|Порежь лук и постарайся не плакать.", "把 洋葱 切碎 ， 尽量 别 哭 。"],
          ["Fry the garlic for one minute.", "Обжарь чеснок одну минуту.|Жарь чеснок одну минуту.", "把 大蒜 炒 一 分钟 。"],
          ["Let the soup simmer for an hour.", "Пусть суп час потомится на слабом огне.|Пусть суп потомится час на слабом огне.", "让 汤 用 小火 炖 一 个 小时 。"],
          ["Keep stirring, or it will burn.|Keep stirring, or it'll burn.", "Продолжай помешивать, а то пригорит.|Всё время помешивай, а то пригорит.", "要 不停 地 搅拌 ， 不然 会 糊 。"],
          ["It's a little bland. Add some salt.|It is a little bland. Add some salt.", "Немного пресно. Добавь соли.", "有点 淡 ， 加 点 盐 吧 。"],
          ["Is it too spicy for you?", "Для тебя это слишком остро?|Для вас это слишком остро?", "你 觉得 太 辣 吗 ？"],
        ],
        talk: [
          ["A", "So, how's the soup?|So, how is the soup?", "Ну, как суп?", "怎么样 ， 汤 好喝 吗 ？"],
          ["B", "Honestly? It's a bit bland.|Honestly? It is a bit bland.", "Честно? Немного пресный.", "说 实话 ？ 有点 淡 。"],
          ["A", "It's your mother's recipe.|It is your mother's recipe.", "Это рецепт твоей мамы.", "这 是 你 妈妈 的 菜谱 。"],
          ["B", "I mean, it's perfect. Can I have more?|I mean, it is perfect. Can I have more?", "То есть он идеальный. Можно добавки?", "我 是 说 ， 太 完美 了 。 能 再 来 一 碗 吗 ？"],
        ],
        grammar: [
          ["This sauce tastes ___.", "delicious", ["deliciously", "deliciousness"], "После taste, smell, look — прилагательное, не наречие.", "taste、smell、look 后面用形容词，不用副词。"],
          ["Could you pass me ___ salt, please?", "the", ["a", "an"], "Конкретная соль на столе → the. С a нельзя: salt неисчисляемое.", "桌上那瓶盐是特指，用 the；salt 不可数，不能用 a。"],
        ],
        pick: [
          ["В гостях дали очень острое блюдо. Скажите вежливо.", "在朋友家吃饭，菜太辣了。礼貌地说。", "It's delicious, but a bit too spicy for me.", ["It's delicious, but a bit too bland for me.", "It's awful. Who made this?"], "Похвала + a bit too… for me — мягко. Bland — наоборот, пресный.", "先夸再说 a bit too… for me，比较委婉；bland 正相反，是太淡。"],
          ["В рецепте: «Bring to a boil, then simmer.» Что делать?", "菜谱写着：“Bring to a boil, then simmer.”怎么做？", "Let it boil, then turn the heat down.", ["Boil it on high heat the whole time.", "Let it boil, then put it in the fridge."], "simmer = варить на слабом огне, значит, огонь надо убавить.", "simmer 是小火慢炖，所以水开后要把火调小。"],
          ["Муж готовит ужин. Предложите помощь.", "丈夫在做晚饭，你想帮忙。", "Do you need a hand with dinner?", ["Do you need hands for dinner?", "Do you need to wash your hands?"], "need a hand = нужна помощь (не «рука» буквально).", "need a hand = 需要帮忙，不是真的要一只手。"],
        ],
        fix: [
          ["Cook the rice during twenty minutes.", "during", "for", "Сколько по времени → for + период. During + событие: during dinner.", "多长时间用 for + 时段；during 接事件：during dinner。"],
        ],
        para: [
          [["First, I put the soup on low heat to simmer.", "Then I sat down to watch just one episode.", "Three episodes later, I smelled smoke.", "In the end, we ordered pizza and never talked about the soup."], "First → Then → Three episodes later → In the end: слова времени задают порядок.", "First → Then → Three episodes later → In the end：时间词决定顺序。"],
        ],
      },
    ],
  },

  // ───────────────────────── dl6 Driving and getting around
  {
    id: "dl6",
    field: "talk",
    level: "B1",
    icon: "🚗",
    title: { en: "Driving and getting around", ru: "За рулём и в дороге", zh: "开车和出行" },
    tip: {
      ru: "• Бензин: gas (амер.), petrol (брит.). Шина: tire (амер.), tyre (брит.).\n• Направо на красный обычно можно после полной остановки, если нет знака No Turn on Red.\n• Остановила полиция: съезжай вправо, оставайся в машине, руки на руле.\n• Школьный автобус с мигающими красными огнями — стой: обгонять нельзя.\n• Скорость — в милях: 60 mph ≈ 97 км/ч.",
      zh: "• 汽油：gas（美），petrol（英）。轮胎：tire（美），tyre（英）。\n• 红灯右转一般可以，但要先完全停车，而且没有 No Turn on Red 的牌子。\n• 被警察拦下：靠右停车，留在车里，手放在方向盘上。\n• 校车闪红灯时要停车，不能超车。\n• 速度用英里：60 mph ≈ 97 公里/小时。",
    },
    lessons: [
      {
        id: "dl6l1",
        title: { en: "On the road", ru: "На дороге", zh: "在路上" },
        words: [
          ["gas", "бензин", "汽油", "⛽", "Get gas — заправиться, gas station — заправка. В Британии — petrol.", "get gas 是加油，gas station 是加油站。英国说 petrol。"],
          ["lane", "полоса (движения)", "车道", "🛣️", "Change lanes — перестроиться. Самая левая — для обгона.", "change lanes 是变道。最左边的车道用来超车。"],
          ["merge", "вливаться в поток", "并入车流；并线", "", "Когда въезжаешь на шоссе или две полосы сходятся в одну.", "上高速或两条车道合成一条时用。"],
          ["pull over", "остановиться у обочины", "靠边停车", "🚓", "Полиция тоже pulls you over — останавливает тебя.", "警察拦车也说：The police pulled me over。"],
          ["ticket", "штраф (за нарушение)", "罚单", "", "Speeding ticket — за скорость, parking ticket — за парковку. Get a ticket.", "speeding ticket 是超速罚单，parking ticket 是违停罚单。动词用 get。"],
          ["parking spot", "место для парковки", "停车位", "🅿️", "Вся стоянка — parking lot (амер.), car park (брит.).", "整个停车场是 parking lot（美）、car park（英）。"],
        ],
        sents: [
          ["We need to get gas.", "Нам надо заправиться.|Нам нужно заправиться.", "我们 得 去 加油 。"],
          ["Stay in the left lane.", "Держись левой полосы.|Оставайся в левой полосе.", "一直 走 左边 的 车道 。"],
          ["Let him merge, he's signaling.|Let him merge, he is signaling.", "Пропусти его, он включил поворотник.", "让 他 并 过来 吧 ， 他 打灯 了 。"],
          ["Can you pull over? I feel sick.", "Можешь остановиться у обочины? Меня тошнит.", "能 靠边 停 一下 吗 ？ 我 想 吐 。"],
          ["I got a ticket for parking here.", "Мне выписали штраф за парковку здесь.", "我 在 这里 停车 被 开 了 罚单 。"],
          ["There's never a parking spot on campus.|There is never a parking spot on campus.", "На кампусе никогда нет места для парковки.", "校园 里 永远 找 不到 停车位 。"],
        ],
        talk: [
          ["A", "Do you know why I pulled you over?", "Знаете, почему я вас остановил?", "知道 我 为什么 拦 您 吗 ？"],
          ["B", "No, officer. Was I in the wrong lane?", "Нет, офицер. Я не в той полосе?", "不 知道 ， 警官 。 我 走 错 车道 了 吗 ？"],
          ["A", "There's a cup of coffee on your roof.|There is a cup of coffee on your roof.", "У вас на крыше стакан кофе.", "您 的 车顶 上 有 一 杯 咖啡 。"],
          ["B", "So that's where it is! Thank you!|So that is where it is! Thank you!", "Так вот он где! Спасибо!", "原来 在 那儿 ！ 谢谢 您 ！"],
        ],
        grammar: [
          ["Turn right ___ the next light.", "at", ["to", "of"], "Точка на маршруте → at: at the light, at the corner.", "路线上的一个点用 at：at the light、at the corner。"],
          ["The speed limit is 30 miles ___ hour.", "an", ["a", "in"], "В час = an hour: буква h не читается, поэтому an.", "“每小时”是 an hour：h 不发音，所以用 an。"],
        ],
        pick: [
          ["Сзади полиция с мигалкой. Что сказать водителю?", "后面有警车闪着灯，你对开车的人说什么？", "That's for us. Pull over.", ["That's for us. Speed up.", "That's for us. Take over."], "pull over = остановиться у обочины, take over = взять на себя управление, speed up = ускориться.", "pull over 是靠边停车，take over 是接手，speed up 是加速。"],
          ["На заправке надо заплатить внутри. Вы у колонки номер четыре.", "加油要进店付钱，你的车在四号油泵。", "Twenty dollars on pump four, please.", ["Four dollars for the pump, please.", "I'd like to buy pump four, please."], "Формула: сумма + on pump + номер колонки.", "固定说法：金额 + on pump + 油泵号。"],
          ["Подруга едет слишком быстро. Попросите её вежливо.", "朋友开得太快，礼貌地提醒她。", "Could you slow down a little?", ["Could you calm down a little?", "Could you break down a little?"], "slow down = сбавить скорость, calm down = успокоиться, break down = сломаться.", "slow down 是减速，calm down 是冷静，break down 是抛锚、崩溃。"],
        ],
        fix: [
          ["Be careful, you're driving too fastly.", "fastly", "fast", "fast — и прилагательное, и наречие. Слова fastly в обычной речи нет.", "fast 既是形容词也是副词，日常英语没有 fastly。"],
        ],
      },
      {
        id: "dl6l2",
        title: { en: "Car trouble", ru: "Проблемы с машиной", zh: "车坏了" },
        words: [
          ["break down", "сломаться (о машине)", "抛锚；出故障", "", "О машинах и технике. О человеке — не выдержать и расплакаться.", "用于汽车和机器；说人是“情绪崩溃”。"],
          ["flat tire", "спущенное колесо", "轮胎没气；爆胎", "🛞", "I have a flat. Брит.: a flat tyre или puncture.", "口语常说 I have a flat。英国：flat tyre 或 puncture。"],
          ["dead battery", "севший аккумулятор", "电瓶没电", "🪫", "И в машине, и в телефоне: My phone is dead.", "汽车和手机都能用：My phone is dead。"],
          ["jump start", "запуск от чужого аккумулятора («прикурить»)", "搭电启动", "", "Нужны провода — jumper cables. Коротко: Can you give me a jump?", "需要 jumper cables（搭电线）。口语：Can you give me a jump?"],
          ["tow truck", "эвакуатор", "拖车", "", "Tow читается «тоу». My car got towed — машину увезли.", "tow 读 /toʊ/。My car got towed = 我的车被拖走了。"],
          ["mechanic", "автомеханик", "修车师傅；汽车修理工", "🧑‍🔧", "Сначала спроси цену: Can I get an estimate?", "修之前先问价：Can I get an estimate?"],
        ],
        sents: [
          ["Our car broke down on the highway.", "Наша машина сломалась на шоссе.|У нас сломалась машина на шоссе.", "我们 的 车 在 高速 上 抛锚 了 。"],
          ["I have a flat tire and no spare.", "У меня спустило колесо, а запаски нет.", "我 的 车胎 没气 了 ， 又 没有 备胎 。"],
          ["The car won't start. It's a dead battery.|The car will not start. It is a dead battery.", "Машина не заводится. Сел аккумулятор.", "车 打 不 着 火 ， 是 电瓶 没电 了 。"],
          ["Could you give me a jump start?", "Поможете завести машину от вашего аккумулятора?|Дадите прикурить?", "您 能 帮 我 搭电 启动 一下 吗 ？"],
          ["The tow truck will be here in an hour.", "Эвакуатор будет здесь через час.|Эвакуатор приедет через час.", "拖车 一 个 小时 后 到 。"],
          ["The mechanic found three more problems.", "Автомеханик нашёл ещё три проблемы.|Механик нашёл ещё три проблемы.", "修车 师傅 又 发现 了 三 个 问题 。"],
        ],
        talk: [
          ["A", "My car is making a strange noise.", "Моя машина издаёт странный звук.", "我 的 车 有 奇怪 的 声音 。"],
          ["B", "What kind of noise?", "Какой именно?", "什么样 的 声音 ？"],
          ["A", "I think it's an expensive one.|I think it is an expensive one.", "Кажется, дорогой.", "我 觉得 是 很 贵 的 那种 。"],
          ["B", "You're right. It'll be eight hundred dollars.|You are right. It will be eight hundred dollars.", "Вы правы. С вас восемьсот долларов.", "您 说 对 了 。 要 八百 美元 。"],
        ],
        grammar: [
          ["It was so cold that my car ___ start.", "wouldn't", ["wasn't", "hadn't"], "wouldn't start = никак не заводилась. После wouldn't — глагол без to.", "wouldn't start = 怎么也打不着火，后面接动词原形。"],
          ["We had the car ___ to a garage.", "towed", ["tow", "to tow"], "have + вещь + третья форма: кто-то сделал это для нас.", "have + 物 + 过去分词：请别人做某事。"],
        ],
        pick: [
          ["Вы звоните в помощь на дороге: спустило колесо.", "车胎没气了，你打电话给道路救援。", "I have a flat tire. Can you send someone?", ["I have a small flat. Can you send someone?", "I feel flat and tired. Can you send someone?"], "flat tire = спущенное колесо. A small flat в Британии — маленькая квартира.", "flat tire 是瘪胎；a small flat 在英国是一套小公寓。"],
          ["Сел аккумулятор. Попросите соседа помочь.", "电瓶没电了，请邻居帮忙。", "Could you give me a jump?", ["Could you jump on my car?", "Could you jump for me?"], "give me a jump = помоги завести от твоего аккумулятора. Прыгать не нужно.", "give me a jump = 帮我搭电启动，不是真的跳。"],
          ["Узнайте цену до начала ремонта.", "修车前先问大概多少钱。", "Can I get an estimate first?", ["Can I get an excuse first?", "Can I pay double first?"], "estimate = предварительная оценка стоимости.", "estimate = 维修估价。"],
        ],
        fix: [
          ["Our car broke up in the middle of nowhere.", "up", "down", "Машина ломается — break down. Break up — это о парах.", "车坏了是 break down；break up 是情侣分手。"],
        ],
      },
      {
        id: "dl6l3",
        title: { en: "At the airport", ru: "В аэропорту", zh: "在机场" },
        words: [
          ["boarding pass", "посадочный талон", "登机牌", "🎫", "Его можно держать в телефоне: mobile boarding pass.", "可以存在手机里：mobile boarding pass。"],
          ["carry-on", "ручная кладь", "随身行李", "🎒", "Багаж, который сдают, — checked bag. Брит.: hand luggage.", "托运的行李是 checked bag。英国说 hand luggage。"],
          ["gate", "выход (на посадку)", "登机口", "", "Your flight leaves from Gate 12.", "Your flight leaves from Gate 12：在 12 号登机口登机。"],
          ["delayed", "задержан", "延误的", "🕒", "Delayed — позже, canceled — рейса не будет совсем.", "delayed 是晚点，canceled 是航班取消。"],
          ["layover", "ожидание между рейсами, пересадка", "（转机）中途停留", "", "Сам второй рейс — connection или connecting flight. Брит.: stopover.", "下一段航班叫 connection 或 connecting flight。英国说 stopover。"],
          ["customs", "таможня", "海关", "🛃", "Всегда с -s. Паспортный контроль — immigration.", "总是带 -s。查护照的入境检查叫 immigration。"],
        ],
        sents: [
          ["May I see your boarding pass?", "Можно ваш посадочный талон?|Можно посмотреть ваш посадочный талон?", "请 出示 一下 您 的 登机牌 。"],
          ["Is this bag okay as a carry-on?", "Эту сумку можно взять в ручную кладь?", "这个 包 可以 当 随身 行李 吗 ？"],
          ["Our flight is delayed by three hours.", "Наш рейс задерживается на три часа.", "我们 的 航班 延误 三 个 小时 。"],
          ["We have a five-hour layover in Istanbul.", "У нас пятичасовая пересадка в Стамбуле.", "我们 在 伊斯坦布尔 转机 ， 要 等 五 个 小时 。"],
          ["It took us an hour to get through customs.", "На таможню у нас ушёл час.|Мы проходили таможню целый час.", "我们 过 海关 花 了 一 个 小时 。"],
          ["They changed our gate at the last minute.", "Наш выход поменяли в последнюю минуту.|Нам поменяли выход в последнюю минуту.", "他们 在 最后 一 刻 换 了 登机口 。"],
        ],
        talk: [
          ["A", "Do you have anything to declare?", "У вас есть что декларировать?", "您 有 东西 要 申报 吗 ？"],
          ["B", "Just some tea and candy for friends.", "Только чай и конфеты для друзей.", "只有 一些 给 朋友 的 茶 和 糖果 。"],
          ["A", "Any meat or fruit?", "Мясо или фрукты есть?", "有 肉类 或 水果 吗 ？"],
          ["B", "Not anymore. We ate the sausage on the plane.", "Уже нет. Колбасу мы съели в самолёте.", "没有 了 。 香肠 我们 在 飞机 上 吃 了 。"],
        ],
        grammar: [
          ["We'll miss our connection if this flight ___ late.", "is", ["will be", "would be"], "После if о будущем — Present, а не will.", "if 从句说将来，用一般现在时，不用 will。"],
          ["We had a ___ layover in Dallas.", "six-hour", ["six-hours", "six hours"], "Число + существительное как определение — через дефис и без -s: six-hour.", "“数字-名词”作定语，加连字符，不加 -s：six-hour。"],
        ],
        pick: [
          ["Рейс задержали, на второй вы не успеете. Подойдите к стойке.", "航班延误，你赶不上下一班了。去柜台说。", "I'm going to miss my connection. Can you rebook me?", ["I'm going to miss you. Can you call me?", "I'm going to miss my connection. Can you hurry up?"], "miss a connection = не успеть на пересадку. Rebook me = пересадите меня на другой рейс.", "miss a connection = 赶不上转机；rebook me = 帮我改签别的航班。"],
          ["Паспортный контроль: «What's the purpose of your visit?» Вы учитесь в США.", "入境检查问：“What's the purpose of your visit?”你在美国读书。", "I'm studying at a university here.", ["I'm just looking, thanks.", "That's none of your business."], "Спрашивают цель поездки: отвечай коротко и по делу. Шутки и грубость здесь лишние.", "问的是入境目的，简短如实回答，别开玩笑，更别顶撞。"],
          ["Чемодан тяжелее нормы. Предложите решение.", "行李箱超重了，想个办法。", "Can I move some things to my carry-on?", ["Can I carry you onto the plane?", "Can I put some more things in it?"], "carry-on = ручная кладь: переложи туда лишнее и не плати за перевес.", "carry-on 是随身行李：把东西挪过去，就不用付超重费。"],
        ],
        fix: [
          ["We arrived to the airport three hours early.", "to", "at", "arrive at + место (аэропорт), arrive in + город или страна. Arrive to не говорят.", "arrive at + 地点（机场），arrive in + 城市或国家，不说 arrive to。"],
        ],
        para: [
          [["Our first flight was delayed by two hours.", "Because of that, we had ten minutes to catch the second one.", "So we ran through the whole airport with our bags.", "When we finally got to the gate, that flight was delayed, too."], "Because of that — из-за первой задержки, So we ran — из-за десяти минут, finally … too — развязка.", "Because of that 指第一次延误，So we ran 因为只剩十分钟，finally … too 是结局。"],
        ],
      },
    ],
  },
];
