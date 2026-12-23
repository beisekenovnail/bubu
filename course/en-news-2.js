// course/en-news-2.js — News & law (news) for Russian and Chinese speakers in the USA (nw6–nw10)
export const UNITS = [
  // ───────────────────────── nw6 Investigation
  {
    id: "nw6",
    field: "news",
    level: "B2",
    icon: "🕵️",
    title: { en: "Investigation", ru: "Расследование", zh: "调查破案" },
    tip: {
      ru: "• Расследование «чего-то» = an investigation into something. Под следствием = under investigation.\n• Under investigation ещё не значит «виновен»: идёт проверка.\n• Turn yourself in = сдаться самому; turn someone in = сдать другого.\n• Dropped = обвинение сняли; cleared = признали непричастным; released = просто отпустили.\n• Plea deal = сделка: человек признаёт вину и получает более мягкое наказание.",
      zh: "• “对……的调查” = an investigation into something；“正在接受调查” = under investigation。\n• under investigation 不等于有罪，只是还在查。\n• turn yourself in = 自己去自首；turn someone in = 举报、交出别人。\n• dropped = 撤销指控；cleared = 洗清嫌疑；released = 只是被释放。\n• plea deal = 认罪协议：承认有罪，换取较轻的处罚。",
    },
    lessons: [
      {
        id: "nw6l1",
        title: { en: "Clues and motives", ru: "Улики и мотивы", zh: "线索和动机" },
        words: [
          ["investigation", "расследование", "调查", "🔎", "Расследование чего-то — an investigation into the fire. Глагол — investigate, без предлога.", "“对火灾的调查” = an investigation into the fire。动词 investigate 后面不加介词。", 0],
          ["under investigation", "под следствием; расследуется", "正在接受调查", "", "Так говорят и о человеке, и о фирме, и о случае: The crash is under investigation. Это ещё не «виновен».", "可以说人、公司，也可以说事件：The crash is under investigation. 这不等于有罪。", 0, "set"],
          ["clue", "улика, зацепка; подсказка", "线索", "🧩", "В разговоре I have no clue = «понятия не имею».", "口语里 I have no clue = 我完全不知道。", 0],
          ["motive", "мотив (преступления)", "（作案）动机", "", "Предлог for: a motive for the murder. Не путай с motivation — желание что-то делать, например учиться.", "介词用 for：a motive for the murder。别和 motivation（做事的动力）弄混。", 0],
          ["alibi", "алиби", "不在场证明", "", "Читается «Э-ли-бай» (AL-uh-bye), а не «алиби».", "读 AL-uh-bye，最后一个音节像 bye。", 0],
          ["forensic", "судебно-экспертный, криминалистический", "法医的；刑侦鉴定的", "🧪", "Стоит перед существительным: forensic evidence, a forensic expert. Наука — forensics.", "放在名词前：forensic evidence（鉴定证据）、a forensic expert。学科叫 forensics。", 0],
        ],
        sents: [
          ["Police have opened an investigation into the fire.", "Полиция начала расследование пожара.", "警方 已经 对 火灾 展开 调查 。"],
          ["The crash is still under investigation.", "Авария всё ещё расследуется.|Авария до сих пор расследуется.", "这 起 车祸 仍 在 调查 中 。"],
          ["The only clue was a trail of cookie crumbs.", "Единственной уликой была дорожка из крошек печенья.", "唯一 的 线索 是 一 路 的 饼干 屑 。"],
          ["Detectives still don't know the motive.|Detectives still do not know the motive.", "Детективы до сих пор не знают мотива.|Детективы всё ещё не знают мотива.", "警探 仍然 不 知道 作案 动机 。"],
          ["Her alibi is solid: she was at the dentist.", "У неё железное алиби: она была у стоматолога.", "她 的 不在场证明 很 可靠 ： 她 当时 在 看 牙医 。"],
          ["Forensic experts found his DNA on the glass.", "Криминалисты нашли его ДНК на стакане.|Криминалисты нашли на стакане его ДНК.", "法医 专家 在 杯子 上 发现 了 他 的 DNA 。"],
        ],
        talk: [
          ["A", "Someone ate my birthday cake. I'm opening an investigation.|Someone ate my birthday cake. I am opening an investigation.", "Кто-то съел мой торт. Я начинаю расследование.", "有人 吃 了 我 的 生日 蛋糕 。 我 要 展开 调查 。"],
          ["B", "I have an alibi. I was at the gym.", "У меня алиби. Я был в спортзале.", "我 有 不在场证明 。 我 当时 在 健身房 。"],
          ["A", "Then why is there chocolate on your shirt?", "Тогда почему у тебя на рубашке шоколад?", "那 你 衬衫 上 为什么 有 巧克力 ？"],
          ["B", "I want to see the forensic report first.", "Сначала я хочу увидеть отчёт экспертов.", "我 想 先 看看 鉴定 报告 。"],
        ],
        grammar: [
          ["Police opened an investigation ___ the missing money.", "into", ["at", "with"], "Расследование чего-то = an investigation into something.", "“对……的调查”固定用 into：an investigation into something。"],
          ["What was the motive ___ the attack?", "for", ["with", "at"], "Мотив чего-то = a motive for something.", "“……的动机”用 for：a motive for something。"],
        ],
        pick: [
          ["Детектив спрашивает, где вы были в момент кражи. Вы были на работе, и начальник это подтвердит.", "警探问案发时你在哪里。你在上班，老板可以作证。", "I have an alibi. I was at work.", ["I have a motive. I was at work.", "I have a clue. I was at work."], "Alibi = доказательство, что ты был в другом месте. Motive = причина преступления, clue = улика.", "alibi 是不在场证明；motive 是作案动机；clue 是线索。"],
          ["Новости: фирму проверяют следователи, но ничего ещё не доказано.", "新闻：调查人员正在查这家公司，但还没有任何结论。", "The company is under investigation.", ["The company was found guilty.", "The company was cleared of everything."], "Under investigation = проверка ещё идёт. Found guilty и cleared — это уже итог.", "under investigation 表示还在调查；found guilty 和 cleared 都是已经有了结果。"],
          ["Детектив не понимает, ПОЧЕМУ он это сделал.", "警探不明白他“为什么”这么做。", "We still don't know his motive.", ["We still don't know his alibi.", "We still don't know his address."], "Вопрос «почему?» — это motive.", "“为什么”对应的是 motive（动机）。"],
          ["Вы понятия не имеете, где ключи.", "你完全不知道钥匙在哪儿。", "I have no clue where the keys are.", ["I found a clue about the keys.", "I know exactly where the keys are."], "I have no clue = «понятия не имею», очень частая разговорная фраза.", "I have no clue = 我完全不知道，很常用的口语。"],
        ],
        fix: [
          ["The factory is on investigation after the explosion.", "on", "under", "Под следствием = under investigation.", "“正在接受调查”固定说 under investigation。"],
        ],
      },
      {
        id: "nw6l2",
        title: { en: "Catching the suspect", ru: "Поймать подозреваемого", zh: "抓捕嫌疑人" },
        words: [
          ["take into custody", "взять под стражу, задержать", "拘留；羁押", "🚓", "В новостях обычно пассив: He was taken into custody. Custody — ещё и «опека над ребёнком» при разводе.", "新闻里常用被动：He was taken into custody. custody 在离婚案里还指孩子的监护权。", 0, "set"],
          ["be on the run", "быть в бегах", "在逃", "🏃", "Скрываться от полиции. В быту on the run ещё значит «на бегу»: eat lunch on the run.", "躲避警察。日常里 on the run 也指“匆匆忙忙地”：eat lunch on the run。", 0, "set"],
          ["turn yourself in", "сдаться (полиции)", "自首", "🙌", "Yourself меняется: he turned himself in, she turned herself in. Turn someone in = сдать другого.", "yourself 要随主语变：he turned himself in, she turned herself in。turn someone in 是举报、交出别人。", 0, "pv"],
          ["crack down on", "жёстко взяться за, начать строго бороться с", "严厉打击", "🔨", "О власти и полиции: crack down on drunk driving. Существительное — a crackdown on.", "用于政府和警方：crack down on drunk driving。名词是 a crackdown on。", 0, "pv"],
          ["tip off", "тайно предупредить, дать наводку", "（暗中）通风报信；举报", "🤫", "Tip off the police about something. Сама наводка — a tip, телефон для них — a tip line.", "tip off the police about something。举报的消息叫 a tip，举报热线叫 a tip line。", 0, "pv"],
          ["lock up", "посадить за решётку; запереть (здание)", "关进监狱；锁好（门窗）", "🔒", "He was locked up = его посадили. А «I'll lock up» в офисе = я всё закрою на ключ.", "He was locked up = 他被关了起来。在办公室说 I'll lock up = 我来锁门。", 0, "pv"],
        ],
        sents: [
          ["Police took the suspect into custody this morning.", "Сегодня утром полиция задержала подозреваемого.|Полиция задержала подозреваемого сегодня утром.", "警方 今天 早上 拘留 了 嫌疑人 。"],
          ["He was on the run for three weeks.", "Он был в бегах три недели.|Он три недели был в бегах.", "他 在逃 三 个 星期 。"],
          ["The teenager turned himself in to the police.", "Подросток сам сдался полиции.", "那个 少年 向 警方 自首 了 。"],
          ["The city is cracking down on illegal parking.", "Город жёстко взялся за незаконную парковку.", "市政府 正在 严厉 打击 违章 停车 。"],
          ["A neighbor tipped off the police about the stolen cars.", "Сосед сообщил полиции об украденных машинах.", "一 位 邻居 向 警方 举报 了 被盗 的 汽车 。"],
          ["He was locked up for six months.", "Его посадили на шесть месяцев.|Его посадили на полгода.", "他 被 关 了 六 个 月 。"],
        ],
        talk: [
          ["A", "The raccoon is still on the run.", "Енот всё ещё в бегах.", "那 只 浣熊 还 在逃 。"],
          ["B", "The one that stole our pizza?", "Тот, который украл нашу пиццу?", "偷 了 我们 披萨 的 那 只 ？"],
          ["A", "Yes. Somebody tipped off animal control.", "Да. Кто-то навёл на него службу по отлову животных.", "对 。 有人 向 动物 管理 部门 举报 了 它 。"],
          ["B", "I hope he turns himself in.", "Надеюсь, он сдастся сам.", "希望 它 会 自首 。"],
        ],
        grammar: [
          ["After a week on the run, the robber turned ___ in.", "himself", ["itself", "yourself"], "Robber — человек, он → himself.", "robber 是人（he），所以用 himself。"],
          ["The state is cracking ___ on phone scams.", "down", ["up", "out"], "Строго бороться с чем-то = crack down on. Crack up = расхохотаться.", "严厉打击 = crack down on；crack up 是“大笑”。"],
          ["Both men were ___ into custody last night.", "taken", ["caught", "made"], "Устойчивое выражение: take into custody.", "固定搭配：take into custody。"],
        ],
        pick: [
          ["Подозреваемый сам пришёл в участок.", "嫌疑人自己走进了警察局。", "The suspect turned himself in.", ["The suspect turned in early.", "The suspect turned the TV on."], "Turn yourself in = сдаться. Turn in early = рано лечь спать!", "turn yourself in 是自首；turn in early 却是“早早上床睡觉”！"],
          ["Кто-то тайно сообщил полиции о готовящемся ограблении.", "有人暗中把抢劫计划告诉了警方。", "Someone tipped off the police.", ["Someone ripped off the police.", "Someone tipped the police ten dollars."], "Tip off = дать наводку, rip off = обмануть на деньги, tip = дать чаевые.", "tip off 是通风报信，rip off 是坑钱，tip 是给小费。"],
          ["Новости: полиция стала строже к лихачам.", "新闻：警方开始严管超速。", "Police are cracking down on speeding.", ["Police are cracking up over speeding.", "Police are giving up on speeding."], "Crack down on = жёстко бороться. Crack up = хохотать, give up on = махнуть рукой.", "crack down on 是严打；crack up 是大笑；give up on 是放弃不管。"],
          ["Вы уходите из офиса последними и закроете двери.", "你最后一个离开办公室，负责锁门。", "I'll lock up tonight.", ["I'll get locked up tonight.", "I'll turn myself in tonight."], "Lock up = запереть всё. Get locked up = попасть за решётку.", "lock up 是锁好门窗；get locked up 是被关进监狱。"],
        ],
        fix: [
          ["The bank robber has been in the run since Friday.", "in", "on", "В бегах = on the run.", "“在逃”固定说 on the run。"],
        ],
      },
      {
        id: "nw6l3",
        title: { en: "How the case ends", ru: "Чем закончилось дело", zh: "案件的结局" },
        words: [
          ["be released", "быть освобождённым, выйти на свободу", "获释；被释放", "🕊️", "Released from jail / on bail (под залог). Отпустили — ещё не значит оправдали.", "released from jail；released on bail = 保释。放出来不等于无罪。", 0],
          ["be cleared of", "быть признанным непричастным к; быть оправданным", "被洗清（嫌疑、罪名）", "", "Только of: cleared of all charges, cleared of murder. Не from!", "只能用 of：cleared of all charges，cleared of murder，不用 from。", 0],
          ["drop the charges", "снять обвинения", "撤销指控", "", "Это решает прокурор. Предлог against: drop the charges against him. Противоположность — file charges.", "由检察官决定。介词用 against：drop the charges against him。反义是 file charges（提出指控）。", 0, "set"],
          ["wrongfully convicted", "осуждённый по ошибке, невинно осуждённый", "被冤判的", "", "Человека осудили, а он невиновен. Сама ошибка — a wrongful conviction.", "人被定了罪，其实是无辜的。名词：a wrongful conviction（冤案）。", 0, "set"],
          ["plea deal", "сделка о признании вины", "认罪协议", "🤝", "Ещё говорят plea bargain. Take / accept / reject a plea deal. Так заканчивается большинство уголовных дел в США.", "也叫 plea bargain。搭配 take / accept / reject。美国大多数刑事案件都这样了结。", 0, "set"],
          ["cold case", "старое нераскрытое дело, «висяк»", "悬案；陈年旧案", "🧊", "Зацепок не осталось, дело «остыло». Любимая тема подкастов true crime.", "线索断了，案子“凉了”。真实犯罪播客最爱讲这个。", 0, "set"],
        ],
        sents: [
          ["He was released from jail on Monday.", "В понедельник его выпустили из тюрьмы.|Его выпустили из тюрьмы в понедельник.", "他 星期一 从 看守所 获释 。"],
          ["She was cleared of all charges.", "С неё сняли все обвинения.|Её оправдали по всем пунктам.", "她 被 洗清 了 所有 罪名 。"],
          ["Prosecutors dropped the charges against the teacher.", "Прокуратура сняла обвинения с учителя.", "检方 撤销 了 对 那 位 老师 的 指控 。"],
          ["He was wrongfully convicted and spent years in prison.", "Его осудили по ошибке, и он провёл годы в тюрьме.", "他 被 冤判 ， 坐 了 多年 牢 。"],
          ["The driver accepted a plea deal.", "Водитель согласился на сделку о признании вины.", "司机 接受 了 认罪 协议 。"],
          ["A cigarette butt helped solve a thirty-year-old cold case.", "Окурок помог раскрыть дело тридцатилетней давности.", "一 个 烟头 帮忙 破 了 三十 年 的 悬案 。"],
        ],
        talk: [
          ["A", "This podcast is about a cold case from 1985.", "Этот подкаст о нераскрытом деле 1985 года.", "这个 播客 讲 的 是 1985 年 的 一 起 悬案 。"],
          ["B", "Don't tell me how it ends!|Do not tell me how it ends!", "Не говори мне, чем всё закончилось!", "别 告诉 我 结局 ！"],
          ["A", "OK. I'll only say the husband was cleared.|OK. I will only say the husband was cleared.", "Ладно. Скажу только, что мужа оправдали.", "好 。 我 只 说 一 句 ： 丈夫 被 洗清 了 嫌疑 。"],
          ["B", "Great. Forty episodes, and now I know.", "Отлично. Сорок серий, а я уже всё знаю.", "太 好 了 。 四十 集 ， 我 现在 就 知道 了 。"],
        ],
        grammar: [
          ["The nurse was cleared ___ any wrongdoing.", "of", ["from", "off"], "Всегда cleared of something.", "固定搭配：cleared of something。"],
          ["The state dropped the charges ___ both men.", "against", ["at", "with"], "Обвинения против кого-то = charges against someone.", "“对某人的指控” = charges against someone。"],
          ["He took a plea ___ and got two years instead of ten.", "deal", ["sale", "price"], "Сделка о признании вины = plea deal.", "认罪协议 = plea deal。"],
        ],
        pick: [
          ["Он признал вину и за это получил меньший срок.", "他承认有罪，换来了较轻的刑期。", "He took a plea deal.", ["He was cleared of the crime.", "The charges were dropped."], "Plea deal = признание вины в обмен на мягкое наказание. В двух других случаях наказания нет.", "plea deal 是认罪换轻判；另外两句都表示不受处罚。"],
          ["Прокурор решил больше не обвинять вашего соседа.", "检察官决定不再指控你的邻居。", "They dropped the charges.", ["They filed new charges.", "They paid all the charges."], "Drop the charges = снять обвинения. Pay the charges = оплатить сборы: charge бывает и платой.", "drop the charges 是撤销指控；pay the charges 是付费，charge 还有“收费”的意思。"],
          ["Невиновный человек десять лет просидел в тюрьме.", "一个无辜的人坐了十年牢。", "He was wrongfully convicted.", ["He was quickly released.", "He was finally caught."], "Wrongfully convicted = осуждён, хотя не виновен.", "wrongfully convicted = 无辜却被定罪。"],
          ["Убийство 1990 года, зацепок нет, дело давно лежит в архиве.", "1990 年的谋杀案，没有线索，早已归档。", "It's a cold case.", ["It's an open-and-shut case.", "It's a case of cold beer."], "Cold case = старое нераскрытое дело. Open-and-shut case = дело, где всё очевидно.", "cold case 是悬案；open-and-shut case 是一目了然的案子。"],
        ],
        fix: [
          ["The young man was release from jail after two days.", "release", "released", "Пассив: was + третья форма → was released.", "被动语态：was + 过去分词 → was released。"],
        ],
        para: [
          [["Last week, someone stole forty pies from a small bakery.", "At first, the police had no clues at all.", "Then a neighbor tipped them off about a sweet smell from a garage.", "An hour later, the thief turned himself in with a terrible stomachache."], "Last week начинает историю, At first → Then → An hour later ведут её дальше; them = the police.", "Last week 开头，At first → Then → An hour later 依次推进；them 指代 the police。"],
        ],
      },
    ],
  },

  // ───────────────────────── nw7 Law, harder words
  {
    id: "nw7",
    field: "news",
    level: "C1",
    icon: "📜",
    title: { en: "Law, harder words", ru: "Право, слова посложнее", zh: "进阶法律词汇" },
    tip: {
      ru: "• Уголовное дело (criminal): государство против человека; итог — guilty / not guilty, возможна тюрьма.\n• Гражданское дело (civil): истец (plaintiff) против ответчика; итог — liable / not liable, обычно деньги.\n• Grand jury не решает, виновен ли человек: только хватает ли оснований для обвинения.\n• Коварное чтение: indict = in-DITE, subpoena = suh-PEE-nuh, arraignment = uh-RAIN-ment.\n• Damage = ущерб, damages = деньги за ущерб.",
      zh: "• 刑事案件（criminal）：政府起诉个人，结果是 guilty / not guilty，可能坐牢。\n• 民事案件（civil）：原告（plaintiff）告被告，结果是 liable / not liable，通常是赔钱。\n• grand jury（大陪审团）不判断有没有罪，只决定证据够不够起诉。\n• 发音陷阱：indict = in-DITE，subpoena = suh-PEE-nuh，arraignment = uh-RAIN-ment。\n• damage 是损害，damages 是赔偿金。",
    },
    lessons: [
      {
        id: "nw7l1",
        title: { en: "From indictment to verdict", ru: "От обвинения до вердикта", zh: "从起诉到裁决" },
        words: [
          ["indict", "официально предъявить обвинение (решением большого жюри)", "（大陪审团）正式起诉", "", "Читается in-DITE, буква c немая. Indicted on fraud charges, indicted for fraud. Это ещё не приговор.", "读 in-DITE，c 不发音。搭配 indicted on fraud charges / indicted for fraud。还不是定罪。", 0],
          ["arraignment", "предъявление обвинения в суде", "提讯（法庭宣读指控并问被告是否认罪）", "", "uh-RAIN-ment. Обвиняемому зачитывают обвинения, и он говорит guilty или not guilty.", "读 uh-RAIN-ment。法庭宣读指控，被告回答 guilty 或 not guilty。", 0],
          ["subpoena", "повестка в суд (обязательная); вызвать повесткой", "（法院）传票；传唤", "📄", "suh-PEE-nuh, буква b немая. Приказ явиться или отдать документы; игнорировать нельзя. И глагол: She was subpoenaed.", "读 suh-PEE-nuh，b 不发音。命令出庭或交文件，不能不理。也作动词：She was subpoenaed.", 0],
          ["grand jury", "большое жюри", "大陪审团", "👥", "Решает тайно, хватает ли оснований для обвинения. Виновность решает обычное жюри — trial jury.", "秘密开会，决定证据是否足以起诉。有没有罪由普通陪审团（trial jury）决定。", 0, "set"],
          ["perjury", "лжесвидетельство, ложь под присягой", "伪证罪", "🤥", "PUR-juh-ree. Commit perjury = солгать под присягой. Обычная ложь — не perjury.", "读 PUR-juh-ree。commit perjury = 宣誓后撒谎。平时说谎不算 perjury。", 0],
          ["hung jury", "жюри, не пришедшее к единому решению", "无法达成一致裁决的陪审团", "🤷", "Обычно судья объявляет mistrial, и прокурор может начать процесс заново.", "法官通常会宣布 mistrial（审判无效），检方可以重新起诉审理。", 0, "set"],
        ],
        sents: [
          ["A grand jury indicted the former banker on Tuesday.", "Во вторник большое жюри предъявило обвинение бывшему банкиру.", "星期二 ， 大陪审团 正式 起诉 了 那 名 前 银行家 。"],
          ["He pleaded not guilty at his arraignment.", "На предъявлении обвинения он не признал вину.", "他 在 提讯 时 表示 不 认罪 。"],
          ["She got a subpoena to testify in court.", "Она получила повестку: ей нужно дать показания в суде.", "她 收到 了 出庭 作证 的 传票 。"],
          ["The grand jury meets in secret.", "Большое жюри заседает тайно.", "大陪审团 秘密 开会 。"],
          ["If you lie under oath, that's perjury.|If you lie under oath, that is perjury.", "Если ты лжёшь под присягой, это лжесвидетельство.", "宣誓 后 撒谎 就是 伪证罪 。"],
          ["The trial ended in a hung jury.", "Процесс закончился ничем: присяжные не договорились.", "陪审团 无法 达成 一致 ， 审判 没有 结果 。"],
        ],
        talk: [
          ["A", "The trial ended in a hung jury.", "Присяжные так и не пришли к единому решению.", "陪审团 最后 没有 达成 一致 。"],
          ["B", "After three weeks? They couldn't agree?|After three weeks? They could not agree?", "За три недели? Не смогли договориться?", "都 三 个 星期 了 ， 还 没 达成 一致 ？"],
          ["A", "No. It was eleven against one.", "Нет. Было одиннадцать против одного.", "没有 。 十一 比 一 。"],
          ["B", "Sounds like my family choosing a pizza.", "Прямо как моя семья, когда выбирает пиццу.", "真 像 我 家 选 披萨 的 时候 。"],
        ],
        grammar: [
          ["He was indicted ___ three counts of fraud.", "on", ["at", "to"], "Indicted on … counts / charges = обвинён по … пунктам.", "indicted on … counts / charges = 被控……项罪名。"],
          ["She was ___ to testify before the grand jury.", "subpoenaed", ["indicted", "acquitted"], "Свидетеля вызывают повесткой: subpoenaed to testify. Indicted — это об обвиняемом.", "传唤证人用 subpoenaed to testify；indicted 是对被告正式起诉。"],
        ],
        pick: [
          ["С чем рифмуется indict?", "indict 和哪个词押韵？", "It rhymes with night.", ["It rhymes with predict.", "It rhymes with biscuit."], "Indict читается in-DITE: буква c немая.", "indict 读 in-DITE，c 不发音。"],
          ["Вам пришёл приказ суда явиться и дать показания как свидетелю.", "你收到法院命令，必须以证人身份出庭。", "I got a subpoena.", ["I got indicted.", "I got a hung jury."], "Subpoena = обязательная повестка. Indicted = вас самого обвинили.", "subpoena 是传票；indicted 是你自己被起诉。"],
          ["Присяжные спорили неделю и не пришли к единому решению.", "陪审员争论了一周，还是没有一致意见。", "It was a hung jury.", ["The jury found him guilty.", "The jury cleared him of everything."], "Hung jury = решения нет ни «за», ни «против».", "hung jury 表示没有裁决，既不是有罪也不是无罪。"],
          ["Свидетельница поклялась говорить правду и солгала судье.", "证人宣誓说实话，却对法官撒了谎。", "She committed perjury.", ["She committed a robbery.", "She got a subpoena."], "Ложь под присягой = perjury, глагол — commit.", "宣誓后撒谎 = perjury，动词用 commit。"],
        ],
        fix: [
          ["The witness made perjury when she lied under oath.", "made", "committed", "Преступления «совершают»: commit perjury, commit a crime.", "犯罪用 commit：commit perjury，commit a crime。"],
        ],
      },
      {
        id: "nw7l2",
        title: { en: "Suing someone", ru: "Подать в суд", zh: "打官司" },
        words: [
          ["lawsuit", "иск, судебный процесс (гражданский)", "（民事）诉讼；官司", "", "File a lawsuit against someone = подать иск на кого-то. Коротко — a suit.", "file a lawsuit against someone = 对某人提起诉讼。简称 a suit。", 0],
          ["sue", "подать в суд на, судиться с", "起诉；控告（民事）", "⚖️", "Читается «су». Без предлога: sue the company. За что — for: sue them for a million dollars.", "读音同 Sue。直接加宾语：sue the company。原因或金额用 for：sue them for a million dollars。", 0],
          ["settlement", "мировое соглашение; сумма по нему", "和解（协议）；和解金", "🤝", "Reach a settlement = договориться без решения суда. Глагол: settle out of court.", "reach a settlement = 达成和解。动词：settle out of court（庭外和解）。", 0],
          ["plaintiff", "истец", "原告", "", "Тот, кто подал в суд. Другая сторона — defendant. В уголовном деле истца нет: обвиняет прокурор.", "提起诉讼的一方，对方是 defendant。刑事案件没有 plaintiff，由检察官起诉。", 0],
          ["liable", "несущий ответственность (по гражданскому делу)", "（民事上）负有责任的", "", "LIE-uh-bul. Found liable for = признан ответственным за. В уголовном деле говорят guilty of.", "读 LIE-uh-bul。found liable for = 被判对……负责。刑事案件说 guilty of。", 0],
          ["damages", "денежная компенсация, возмещение ущерба", "损害赔偿金", "💵", "Только с -s! Damage = сам ущерб (без множественного числа), damages = деньги за него.", "一定要加 -s！damage 是损害本身（不可数），damages 是赔偿的钱。", 0],
        ],
        sents: [
          ["He filed a lawsuit against his landlord.", "Он подал иск против своего арендодателя.|Он подал в суд на своего арендодателя.", "他 对 房东 提起 了 诉讼 。"],
          ["She sued the airline for losing her cat.", "Она подала в суд на авиакомпанию за потерю кота.", "她 起诉 了 航空 公司 ， 因为 他们 弄 丢 了 她 的 猫 。"],
          ["The two sides reached a settlement last night.", "Вчера вечером стороны заключили мировое соглашение.", "双方 昨晚 达成 了 和解 。"],
          ["The plaintiff is asking for two million dollars.", "Истец требует два миллиона долларов.", "原告 要求 赔偿 两百万 美元 。"],
          ["The court found the hotel liable for the accident.", "Суд признал отель ответственным за несчастный случай.", "法院 判定 酒店 对 事故 负有 责任 。"],
          ["The jury awarded her fifty thousand dollars in damages.", "Присяжные присудили ей пятьдесят тысяч долларов компенсации.", "陪审团 判 给 她 五万 美元 赔偿金 。"],
        ],
        talk: [
          ["A", "My neighbor is suing me over my rooster.", "Сосед судится со мной из-за моего петуха.", "邻居 因为 我 的 公鸡 要 告 我 。"],
          ["B", "Really? What does he want?", "Правда? И чего он хочет?", "真 的 ？ 他 想 要 什么 ？"],
          ["A", "Damages. He says he hasn't slept since May.|Damages. He says he has not slept since May.", "Компенсации. Говорит, что не спит с мая.", "赔偿金 。 他 说 他 从 五月 起 就 没 睡 过 觉 。"],
          ["B", "Offer him a settlement: chicken soup.", "Предложи ему мировую: куриный суп.", "跟 他 和解 吧 ： 送 他 鸡汤 。"],
        ],
        grammar: [
          ["She sued the store ___ $10,000.", "for", ["on", "at"], "Судиться «на сумму» = sue someone for + сумма.", "起诉索赔多少钱用 for：sue someone for + 金额。"],
          ["They settled the case ___ of court.", "out", ["off", "away"], "Без суда = out of court.", "“庭外和解” = settle out of court。"],
        ],
        pick: [
          ["Суд присудил ей деньги за сломанную руку.", "她手臂骨折，法院判对方赔钱给她。", "The court awarded her damages.", ["The court damaged her arm.", "The court repaired the damage."], "Damages (с -s) = деньги за ущерб, damage = сам ущерб или «повреждать».", "damages（带 -s）是赔偿金，damage 是损害或“损坏”。"],
          ["Подрядчик взял деньги и пропал. Вы подаёте гражданский иск.", "装修公司收了钱就消失了，你要打民事官司。", "I'm going to sue the contractor.", ["I'm going to indict the contractor.", "I'm going to sentence the contractor."], "Подать иск может любой: sue. Indict — дело большого жюри, sentence — судьи.", "普通人打民事官司用 sue；indict 是大陪审团的事，sentence（判刑）是法官的事。"],
          ["Стороны договорились о деньгах, суда не будет.", "双方谈好了赔偿，不用开庭了。", "They reached a settlement.", ["They went to trial.", "They reached a verdict."], "Settlement = соглашение сторон. Verdict выносит жюри после суда.", "settlement 是双方和解；verdict 是陪审团审理后的裁决。"],
          ["Гражданское дело: суд решил, что магазин отвечает за падение покупателя.", "民事案件：法院认定商店要对顾客摔伤负责。", "The store was found liable.", ["The store was sentenced to prison.", "The store was the plaintiff."], "В гражданском деле: found liable. Prison бывает только в уголовном, а plaintiff — тот, кто подал иск.", "民事案件说 found liable；坐牢只出现在刑事案件；plaintiff 是原告。"],
        ],
        fix: [
          ["She is suing against her former boss.", "against", "", "Sue — без предлога: sue someone. Против — только в file a lawsuit against someone.", "sue 直接加人：sue someone。against 只用在 file a lawsuit against someone 里。"],
        ],
        para: [
          [["A man sued a gym because he had not lost any weight.", "The gym's lawyer answered with a short video from the treadmill.", "In it, the man was slowly walking and eating a burger.", "After seeing this, the judge had no more questions."], "Сначала иск, потом ответ — видео; In it = в этом видео, After seeing this = увидев это.", "先起诉，再用视频回应；In it 指视频里，After seeing this 指看完视频之后。"],
        ],
      },
      {
        id: "nw7l3",
        title: { en: "Who was involved?", ru: "Кто был замешан?", zh: "谁参与了？" },
        words: [
          ["implicate", "указывать на причастность, впутывать", "牵连；表明（某人）涉案", "", "IM-pluh-kate. Implicate someone in a crime. Чаще пассив: He was implicated in the scandal. Это ещё не доказанная вина.", "读 IM-pluh-kate。implicate someone in a crime。常用被动：He was implicated in the scandal. 不等于已定罪。", 0],
          ["complicit", "соучаствующий, причастный (в т. ч. молчанием)", "同谋的；串通的", "🙈", "Complicit in something. Часто о том, кто знал и ничего не сделал. Не путай с complicated — сложный.", "complicit in something。常指知情却不作为的人。别和 complicated（复杂的）弄混。", 0],
          ["accomplice", "сообщник, соучастник", "同伙；共犯", "👥", "uh-KOM-pliss. Помогал в преступлении: вёл машину, стоял на страже. Не путай с accomplish — достичь.", "读 uh-KOM-pliss。帮忙作案的人，比如开车、望风。别和 accomplish（完成）弄混。", 0],
          ["aid and abet", "пособничать, содействовать преступлению", "协助教唆（犯罪）", "", "Юридическая пара слов, всегда вместе: charged with aiding and abetting. В шутку говорят и дома.", "法律固定搭配，总是一起用：charged with aiding and abetting。日常也可以开玩笑说。", 0, "set"],
          ["exonerate", "полностью оправдать, снять вину", "证明……无罪；洗清罪名", "🕊️", "ig-ZON-uh-rate. Часто о тех, кого осудили по ошибке, а новые улики доказали невиновность.", "读 ig-ZON-uh-rate。常指被冤判的人，后来新证据证明他无罪。", 0],
          ["culpable", "виновный, заслуживающий порицания", "有过错的；应受责备的", "", "KUL-puh-bul. Формальнее, чем guilty: о доле вины, в том числе моральной. Culpable for something.", "读 KUL-puh-bul。比 guilty 更正式，强调应承担的过错，也包括道义上的。culpable for something。", 0],
        ],
        sents: [
          ["The emails implicate two senior managers.", "Письма указывают на причастность двух топ-менеджеров.", "这些 邮件 表明 两 名 高管 涉案 。"],
          ["She helped hide the fraud, so she was complicit.", "Она помогала скрывать мошенничество, а значит, была соучастницей.", "她 帮忙 掩盖 诈骗 ， 所以 也 是 同谋 。"],
          ["The robber's accomplice was waiting in the car.", "Сообщник грабителя ждал в машине.", "劫匪 的 同伙 在 车 里 等 着 。"],
          ["She was charged with aiding and abetting the thieves.", "Её обвинили в пособничестве ворам.", "她 被 控 协助 教唆 那些 小偷 。"],
          ["DNA evidence exonerated him after fifteen years.", "Через пятнадцать лет анализ ДНК доказал его невиновность.", "十五 年 后 ， DNA 证据 证明 了 他 的 清白 。"],
          ["The report says both drivers were culpable.", "В отчёте сказано, что виноваты были оба водителя.", "报告 说 两 名 司机 都 有 过错 。"],
        ],
        talk: [
          ["A", "The dog stole the steak from the table.", "Собака стащила стейк со стола.", "狗 把 桌 上 的 牛排 偷走 了 。"],
          ["B", "Who left the kitchen door open?", "А кто оставил открытой дверь на кухню?", "是 谁 没 关 厨房 的 门 ？"],
          ["A", "Me. Does that make me an accomplice?", "Я. Значит, я теперь сообщник?", "是 我 。 那 我 算 同伙 吗 ？"],
          ["B", "Yes. You aided and abetted him.", "Да. Ты ему пособничал.", "算 。 你 协助 教唆 了 它 。"],
        ],
        grammar: [
          ["The documents implicated him ___ the scandal.", "in", ["on", "at"], "Впутать во что-то = implicate someone in something.", "“牵连进……”用 in：implicate someone in something。"],
          ["The video ___ the nurse: she was not even in the building.", "exonerated", ["implicated", "abetted"], "Её там не было → видео снимает вину: exonerated.", "她根本不在楼里 → 视频洗清了她：exonerated。"],
          ["He was charged with aiding and ___ the smugglers.", "abetting", ["betting", "abet"], "После with — обе формы на -ing: aiding and abetting.", "with 后面两个动词都用 -ing：aiding and abetting。"],
        ],
        pick: [
          ["Новые письма показывают, что директор тоже замешан.", "新邮件显示，经理也涉案。", "The emails implicate the director.", ["The emails exonerate the director.", "The emails bore the director."], "Implicate = указать на причастность, exonerate = снять вину.", "implicate 是表明涉案，exonerate 是证明无罪。"],
          ["Он вёл машину, пока друг грабил банк.", "朋友抢银行时，他负责开车接应。", "He was an accomplice.", ["He was a plaintiff.", "He was an eyewitness."], "Accomplice = сообщник. Plaintiff подаёт иск, eyewitness только видел.", "accomplice 是同伙；plaintiff 是原告；eyewitness 只是目击者。"],
          ["Она знала об обмане, молчала и получала свою долю.", "她知道骗局，不吭声，还分了钱。", "She was complicit in the scam.", ["She was a victim of the scam.", "She was confused by the scam."], "Complicit = соучастница, даже если сама никого не обманывала.", "complicit = 同谋，即使她没有亲手骗人。"],
          ["Анализ ДНК доказал, что осуждённый невиновен.", "DNA 检测证明被定罪的人是无辜的。", "The test exonerated him.", ["The test implicated him.", "The test exhausted him."], "Exonerate = полностью снять вину. Exhaust = утомить.", "exonerate 是洗清罪名；exhaust 是使人筋疲力尽。"],
        ],
        fix: [
          ["Some officials were complicit of the cover-up.", "of", "in", "Соучастник в чём-то = complicit in something.", "“参与、串通……”用 in：complicit in something。"],
        ],
      },
    ],
  },

  // ───────────────────────── nw8 Status and rights
  {
    id: "nw8",
    field: "news",
    level: "B2",
    icon: "🛂",
    title: { en: "Status and rights", ru: "Статус и права", zh: "身份与权利" },
    tip: {
      ru: "• Visa — для въезда, status — твоё положение внутри страны. Это не одно и то же.\n• Green card = постоянное проживание, citizenship = гражданство. Голосовать на федеральных выборах могут только граждане.\n• Interpreter переводит устно, translator — письменно.\n• Public defender — бесплатный адвокат в уголовных делах; legal aid — помощь в гражданских (жильё, семья).\n• В США notary public НЕ юрист: он только удостоверяет подписи.\n• Это урок языка, а не юридический совет: по своему делу спрашивай адвоката.",
      zh: "• visa 用于入境，status 是你在美国境内的身份，两者不是一回事。\n• green card = 永久居民，citizenship = 公民身份。只有公民能在联邦选举中投票。\n• interpreter 做口译，translator 做笔译。\n• public defender 是刑事案件的免费律师；legal aid 帮助民事案件（住房、家庭）。\n• 美国的 notary public 不是律师，只负责公证签名。\n• 这里只教语言，不是法律建议：具体问题请咨询律师。",
    },
    lessons: [
      {
        id: "nw8l1",
        title: { en: "Papers", ru: "Документы", zh: "证件和身份" },
        words: [
          ["visa", "виза", "签证", "🛂", "Student visa, work visa. «Просрочить» пребывание = overstay a visa.", "student visa 学生签证，work visa 工作签证。逾期停留 = overstay a visa。", 0],
          ["green card", "грин-карта (карта постоянного жителя)", "绿卡", "💳", "Официально — permanent resident card. Владелец — a green card holder.", "正式名称是 permanent resident card。持有人叫 a green card holder。", 0, "set"],
          ["work permit", "разрешение на работу", "工作许可；工卡", "🧑‍💼", "В США официально — EAD (Employment Authorization Document). Разрешение нужно не для любой визы.", "美国官方叫 EAD（Employment Authorization Document），不是每种身份都需要它。", 0, "set"],
          ["citizenship", "гражданство", "公民身份；国籍", "🇺🇸", "Apply for citizenship. Человек — a citizen. Процесс получения — naturalization.", "apply for citizenship。人叫 a citizen，入籍过程叫 naturalization。", 0],
          ["legal status", "легальный (правовой) статус", "合法身份", "", "Lose / keep your legal status. В разговоре часто просто status.", "lose / keep your legal status。口语里常简称 status。", 0, "set"],
          ["deport", "депортировать, выслать", "驱逐出境；遣返", "✈️", "dih-PORT. Обычно пассив: be deported from the U.S. to another country. В документах — removal.", "读 dih-PORT。常用被动：be deported from the U.S. to another country。正式文件里叫 removal。", 0],
        ],
        sents: [
          ["My visa expires in June.", "Моя виза истекает в июне.|В июне у меня истекает виза.", "我 的 签证 六月 到期 。"],
          ["She finally got her green card last spring.", "Прошлой весной она наконец получила грин-карту.", "她 去年 春天 终于 拿到 了 绿卡 。"],
          ["He can't start the job without a work permit.|He cannot start the job without a work permit.", "Он не может выйти на работу без разрешения.", "没有 工作 许可 ， 他 不 能 开始 上班 。"],
          ["They are applying for citizenship this year.|They're applying for citizenship this year.", "В этом году они подают на гражданство.", "他们 今年 要 申请 公民 身份 。"],
          ["The form asks about your legal status.", "В анкете спрашивают о вашем легальном статусе.", "表格 上 问 到 你 的 合法 身份 。"],
          ["The judge ruled that he could not be deported.", "Судья постановил, что его нельзя депортировать.", "法官 裁定 不 能 将 他 驱逐 出境 。"],
        ],
        talk: [
          ["A", "My green card finally came in the mail!", "Моя грин-карта наконец пришла по почте!", "我 的 绿卡 终于 寄到 了 ！"],
          ["B", "Congratulations! Is it really green?", "Поздравляю! Она правда зелёная?", "恭喜 ！ 它 真 的 是 绿色 的 吗 ？"],
          ["A", "Yes, but my photo looks terrible.", "Да, но фото ужасное.", "是 的 ， 可是 我 的 照片 太 难看 了 。"],
          ["B", "Relax. It's only for ten years.|Relax. It is only for ten years.", "Расслабься. Это всего на десять лет.", "别 担心 ， 只 用 十 年 而已 。"],
        ],
        grammar: [
          ["She became ___ U.S. citizen in 2020.", "a", ["an", "the"], "U.S. начинается со звука «ю» (согласный) → a. Она стала одной из граждан, поэтому не the.", "U.S. 开头读 /juː/，是辅音音素 → a；“其中一位公民”，不用 the。"],
          ["My visa ___ next month, so I need to act now.", "expires", ["expire", "expiring"], "Visa — it → expires. Present Simple годится для дат по расписанию.", "主语 visa 是单数 → expires；固定日期可用一般现在时。"],
          ["He was deported ___ his home country.", "to", ["at", "on"], "Deported from — откуда, to — куда.", "deported from 表示从哪里，to 表示到哪里。"],
        ],
        pick: [
          ["Работодатель: «Are you allowed to work in the U.S.?»", "雇主问：“Are you allowed to work in the U.S.?”", "Yes, I have a work permit.", ["Yes, my computer works fine.", "No problem, I like to work."], "Спрашивают о праве на работу, а не о технике и не о желании.", "对方问的是有没有合法工作的资格，不是电脑，也不是意愿。"],
          ["Подруга стала постоянной жительницей США.", "朋友成了美国永久居民。", "She got her green card.", ["She got a tourist visa.", "She got a library card."], "Green card = карта постоянного жителя. Туристическая виза — временная.", "green card 是永久居民卡；旅游签证只是短期的。"],
          ["Новости: суд запретил высылать мужчину из страны.", "新闻：法院禁止将该男子遣返。", "A judge blocked his deportation.", ["A judge ordered his deportation.", "A judge delayed his vacation."], "Block = не дать произойти, order = приказать.", "block 是阻止，order 是下令。"],
          ["Вы хотите стать гражданкой США.", "你想成为美国公民。", "I want to apply for citizenship.", ["I want to apply for a visa.", "I want to move to the city."], "Citizenship = гражданство; city тут ни при чём.", "citizenship 是公民身份，和 city（城市）不是一回事。"],
        ],
        fix: [
          ["We applied to citizenship last March.", "to", "for", "Просить что-то = apply for. Apply to — в организацию: apply to a college.", "申请某样东西用 apply for；向机构申请才用 apply to：apply to a college。"],
        ],
      },
      {
        id: "nw8l2",
        title: { en: "Immigration in the news", ru: "Иммиграция в новостях", zh: "新闻里的移民话题" },
        words: [
          ["asylum", "убежище (защита от преследования)", "庇护", "", "uh-SY-lum. Seek / apply for / be granted asylum — без артикля. Человек — an asylum seeker.", "读 uh-SY-lum。seek / apply for / be granted asylum，不加冠词。寻求庇护者 = an asylum seeker。", 0],
          ["undocumented", "без (действующих) документов, без легального статуса", "没有合法身份的；无证的", "", "Undocumented immigrants — частое в новостях слово. В законах встречается alien, но о знакомом так не говорят.", "新闻常说 undocumented immigrants。法律条文里会用 alien，但日常不要这样说人。", 0],
          ["border", "граница", "边境；边界", "🚧", "At the border, cross the border. Служба — Border Patrol. О границе штата чаще state line.", "at the border 在边境，cross the border 过境。边境巡逻队 = Border Patrol。州界常说 state line。", 0],
          ["detention center", "центр содержания под стражей", "拘留中心", "", "Там ждут решения по делу, это не отбывание срока. Be held in a detention center.", "在那里等待案件结果，不是服刑。be held in a detention center。", 0, "set"],
          ["immigration attorney", "иммиграционный адвокат", "移民律师", "💼", "Attorney (uh-TUR-nee) — американское слово, то же, что lawyer, только официальнее.", "attorney（uh-TUR-nee）是美式用词，和 lawyer 意思一样，更正式。", 0, "set"],
          ["hearing", "слушание (в суде)", "听证会；庭审", "👂", "Короче и проще, чем trial: судья слушает стороны по одному вопросу. Hearing ещё значит «слух».", "比 trial 简短：法官就某个问题听取双方意见。hearing 还有“听力”的意思。", 0],
        ],
        sents: [
          ["The family applied for asylum last year.", "В прошлом году семья попросила убежища.|Семья попросила убежища в прошлом году.", "这 家 人 去年 申请 了 庇护 。"],
          ["The clinic treats undocumented workers for free.", "Клиника бесплатно лечит рабочих без документов.", "这 家 诊所 免费 为 无证 工人 看病 。"],
          ["We waited at the border for five hours.", "Мы пять часов ждали на границе.|Мы ждали на границе пять часов.", "我们 在 边境 等 了 五 个 小时 。"],
          ["He was held in a detention center for a month.", "Его месяц держали в центре содержания под стражей.", "他 在 拘留 中心 被 关 了 一 个 月 。"],
          ["Our immigration attorney answers emails at midnight.", "Наш иммиграционный адвокат отвечает на письма в полночь.", "我们 的 移民 律师 半夜 还 回 邮件 。"],
          ["Her hearing was moved to September.", "Её слушание перенесли на сентябрь.", "她 的 庭审 改 到 九月 了 。"],
        ],
        talk: [
          ["A", "Are you nervous about your hearing?", "Волнуешься перед слушанием?", "你 要 出庭 了 ， 紧张 吗 ？"],
          ["B", "A little. My immigration attorney and an interpreter are coming too.", "Немного. Со мной идут иммиграционный адвокат и переводчик.", "有点 。 我 的 移民 律师 和 一 名 口译员 也 会 去 。"],
          ["A", "Why do you need an interpreter? Your English is great.", "Зачем тебе переводчик? Ты отлично говоришь по-английски.", "你 为什么 需要 口译员 ？ 你 的 英语 很 好 。"],
          ["B", "I speak English. I don't speak lawyer.|I speak English. I do not speak lawyer.", "Я говорю по-английски. Но не по-адвокатски.", "我 会 说 英语 ， 但 不 会 说 律师 的 话 。"],
        ],
        grammar: [
          ["Thousands of people are seeking ___ this year.", "asylum", ["an asylum", "asylums"], "Asylum в значении «убежище» — без артикля и без множественного числа.", "asylum 表示“庇护”时不可数：不加冠词，也没有复数。"],
          ["Her hearing is ___ Monday morning.", "on", ["in", "at"], "Есть день недели → on: on Monday morning. Но: in the morning.", "有星期几就用 on：on Monday morning；单说早上才是 in the morning。"],
        ],
        pick: [
          ["Вам нужна помощь с документами на грин-карту.", "你需要有人帮你办绿卡文件。", "I need an immigration attorney.", ["I need a district attorney.", "I need a divorce attorney."], "District attorney — это прокурор, divorce attorney занимается разводами.", "district attorney 是地方检察官，divorce attorney 办离婚案。"],
          ["В пятницу вам нужно быть в суде: судья рассмотрит ваш вопрос.", "星期五你要出庭，法官会处理你的案子。", "I have a hearing on Friday.", ["I have a hearing aid.", "I have trouble hearing."], "Hearing = слушание. Hearing aid = слуховой аппарат, trouble hearing = плохо слышу.", "hearing 是庭审；hearing aid 是助听器；trouble hearing 是听力不好。"],
          ["Новости: люди просят защиты, потому что дома их преследуют.", "新闻：这些人在本国受迫害，请求保护。", "They are seeking asylum.", ["They are seeking a refund.", "They are seeking a divorce."], "Seek asylum = просить убежища.", "seek asylum = 寻求庇护。"],
          ["Как обычно пишут в новостях о людях без легального статуса?", "新闻里通常怎么称呼没有合法身份的移民？", "They are undocumented immigrants.", ["They are unidentified immigrants.", "They are unemployed immigrants."], "Undocumented = без документов, unidentified = личность не установлена, unemployed = без работы.", "undocumented 是无证的，unidentified 是身份不明的，unemployed 是失业的。"],
        ],
        fix: [
          ["Our lawyer asked the court to move the listening to June.", "listening", "hearing", "Слушание в суде = hearing. Listening — навык слушания.", "庭审叫 hearing；listening 是“听力练习”的听。"],
        ],
      },
      {
        id: "nw8l3",
        title: { en: "Your rights in court", ru: "Твои права в суде", zh: "你在法庭上的权利" },
        words: [
          ["constitutional right", "конституционное право", "宪法权利", "📜", "A constitutional right to… : например, право на адвоката или на свободу слова.", "a constitutional right to…：例如请律师的权利、言论自由。", 0, "set"],
          ["due process", "надлежащая правовая процедура", "正当法律程序", "", "Государство не может просто так лишить свободы или имущества: сначала честная процедура по закону. Без артикля.", "政府不能随意剥夺人的自由或财产，必须先走公正的法律程序。不加冠词。", 0, "set"],
          ["interpreter", "устный переводчик", "口译员", "🗣️", "in-TUR-pruh-ter. Переводит речь. Письменный переводчик — translator. Можно попросить: I need an interpreter.", "读 in-TUR-pruh-ter，做口译；笔译员叫 translator。可以说：I need an interpreter.", 0],
          ["legal aid", "бесплатная юридическая помощь", "法律援助", "", "Для людей с низким доходом, обычно в гражданских делах: жильё, семья, долги. Без артикля.", "面向低收入者，一般是民事案件：住房、家庭、债务。不加冠词。", 0, "set"],
          ["public defender", "государственный защитник (бесплатный адвокат)", "公设辩护人", "🧑‍⚖️", "Адвокат от государства в уголовном деле, если нет денег на своего. Не путай: defendant — обвиняемый.", "刑事案件中请不起律师的人，由政府提供的律师。别弄混：defendant 是被告。", 0, "set"],
          ["notarize", "заверить у нотариуса", "公证", "🖋️", "NO-tuh-rize. Have a form notarized. Часто делают в банке или UPS Store. Notary в США — не юрист.", "读 NO-tuh-rize。have a form notarized。银行或 UPS Store 常能办。美国的 notary 不是律师。", 0],
        ],
        sents: [
          ["Free speech is a constitutional right.", "Свобода слова — конституционное право.", "言论 自由 是 宪法 权利 。"],
          ["His lawyers say he was denied due process.", "Его адвокаты говорят, что ему отказали в надлежащей правовой процедуре.", "他 的 律师 说 他 没有 得到 正当 法律 程序 。"],
          ["I would like an interpreter, please.|I'd like an interpreter, please.", "Мне нужен переводчик, пожалуйста.", "我 需要 一 名 口译员 ， 谢谢 。"],
          ["Legal aid helped them keep their apartment.", "Бесплатная юридическая помощь помогла им сохранить квартиру.", "法律 援助 帮 他们 保住 了 公寓 。"],
          ["The public defender had thirty cases that week.", "У государственного защитника было тридцать дел за неделю.", "那 位 公设辩护人 那 周 有 三十 个 案子 。"],
          ["My bank notarized the letter for free.", "Мой банк бесплатно заверил письмо.", "我 的 银行 免费 公证 了 这 封 信 。"],
        ],
        talk: [
          ["A", "Can you notarize my mother-in-law's recipe?", "Вы можете заверить рецепт моей тёщи?", "你 能 公证 我 岳母 的 食谱 吗 ？"],
          ["B", "I can notarize her signature. Why?", "Я могу заверить её подпись. А зачем?", "我 可以 公证 她 的 签名 。 为什么 ？"],
          ["A", "She keeps changing the recipe when I cook it.", "Она меняет рецепт каждый раз, когда я готовлю.", "每 次 我 做 这 道 菜 ， 她 就 改 食谱 。"],
          ["B", "Sir, you don't need a notary. You need a lawyer.|Sir, you do not need a notary. You need a lawyer.", "Сэр, вам нужен не нотариус, а адвокат.", "先生 ， 您 需要 的 不 是 公证员 ， 是 律师 。"],
        ],
        grammar: [
          ["You have the right ___ an attorney.", "to", ["for", "of"], "Право на что-то = the right to something.", "“……的权利”用 to：the right to something。"],
          ["I need to have this letter ___.", "notarized", ["notarize", "notarizing"], "Have something done: кто-то сделает это для тебя → notarized.", "have something done（请人做某事）→ 用过去分词 notarized。"],
          ["She works ___ a court interpreter.", "as", ["like", "by"], "Работать кем-то = work as a…", "“担任……工作” = work as a…。"],
        ],
        pick: [
          ["В суде вы хотите, чтобы вам переводили вслух.", "你希望庭审时有人为你口头翻译。", "I need an interpreter for my hearing.", ["I need a hearing aid for my hearing.", "I need a prosecutor for my hearing."], "Устный перевод делает interpreter. Hearing aid = слуховой аппарат, prosecutor = прокурор.", "口头翻译由 interpreter 来做；hearing aid 是助听器，prosecutor 是检察官。"],
          ["Уголовное дело, у обвиняемого нет денег на адвоката.", "刑事案件，被告没钱请律师。", "The court gave him a public defender.", ["The court gave him a public prosecutor.", "The court gave him a public library."], "Defender защищает, prosecutor обвиняет.", "defender 替你辩护，prosecutor 负责指控你。"],
          ["В анкете просят официально удостоверить подпись.", "表格要求签名经过公证。", "This form must be notarized.", ["This form must be memorized.", "This form must be recycled."], "Notarize = заверить, memorize = выучить наизусть.", "notarize 是公证，memorize 是背下来。"],
          ["«Никого нельзя наказать без честной процедуры по закону».", "“未经公正的法律程序，不能惩罚任何人。”", "Everyone has a right to due process.", ["Everyone has a right to a day off.", "Everyone has to process the forms."], "Due process = честная процедура по закону. To process forms = обрабатывать бланки.", "due process 是正当法律程序；process the forms 是处理表格。"],
        ],
        fix: [
          ["He had no money, so a public defendant represented him.", "defendant", "defender", "Defender = защитник, defendant = обвиняемый.", "defender 是辩护人，defendant 是被告。"],
        ],
        para: [
          [["My uncle asked for an interpreter at his hearing.", "The court found one, and she sat down next to him.", "But he answered every question in English before she could speak.", "Finally, the judge asked him why he needed her.", "He smiled and said she was there for his wife."], "One = an interpreter; потом But, затем Finally и вопрос судьи, а в конце — ответ на него.", "one 指 an interpreter；接着是 But，再到 Finally 法官提问，最后是他的回答。"],
        ],
      },
    ],
  },

  // ───────────────────────── nw9 How news talks
  {
    id: "nw9",
    field: "news",
    level: "B1",
    icon: "📰",
    title: { en: "How news talks", ru: "Как говорят новости", zh: "新闻怎么说话" },
    tip: {
      ru: "• News — единственное число и без a: The news is good. Одна новость = a piece of news.\n• В заголовках опускают артикли и ставят настоящее время: Bear Enters Hotel, Orders Nothing.\n• Claim = утверждает, но не доказал. Announce = официально объявил.\n• According to — о чужих словах. О себе говори in my opinion.\n• Decline to comment = вежливо отказаться отвечать.",
      zh: "• news 是不可数名词，用单数，不加 a：The news is good. 一条新闻 = a piece of news。\n• 标题常省略冠词，用现在时：Bear Enters Hotel, Orders Nothing。\n• claim = 声称（没有证明）；announce = 正式宣布。\n• according to 用来引用别人；说自己的看法用 in my opinion。\n• decline to comment = 礼貌地拒绝回应。",
    },
    lessons: [
      {
        id: "nw9l1",
        title: { en: "Who tells the news", ru: "Кто рассказывает новости", zh: "谁在播新闻" },
        words: [
          ["headline", "заголовок", "（新闻）标题；头条", "🗞️", "Make headlines = попасть в новости. Не путай с deadline — крайний срок.", "make headlines = 上头条。别和 deadline（截止日期）弄混。", 0],
          ["breaking news", "срочные новости", "突发新闻", "🚨", "То, что случилось прямо сейчас. Без артикля a: We have breaking news.", "刚刚发生的新闻。不加 a：We have breaking news.", 0, "set"],
          ["anchor", "ведущий новостей", "新闻主播", "🎙️", "Сидит в студии: a news anchor. Первое значение слова — якорь. (BrE newsreader)", "坐在演播室里的人：a news anchor。本义是“船锚”。（英式：newsreader）", 0],
          ["news source", "источник новостей", "新闻来源", "", "Сайт, газета или канал: a reliable news source. Просто source — ещё и человек, который дал сведения.", "网站、报纸或频道：a reliable news source。单说 source 也可以指提供消息的人。", 0, "set"],
          ["press conference", "пресс-конференция", "新闻发布会；记者会", "🎤", "Глагол hold или give: hold a press conference. Не make и не do.", "动词用 hold 或 give：hold a press conference，不用 make 或 do。", 0, "set"],
          ["spokesperson", "официальный представитель", "发言人", "", "A spokesperson for the company. Есть и spokesman, spokeswoman. Не путай с salesperson — продавец.", "a spokesperson for the company。也说 spokesman / spokeswoman。别和 salesperson（销售员）弄混。", 0],
        ],
        sents: [
          ["The headline was shocking, but the story was boring.", "Заголовок был шокирующий, а статья скучная.", "标题 很 惊人 ， 但 内容 很 无聊 。"],
          ["We interrupt this program for breaking news.", "Мы прерываем программу: срочные новости.", "现在 插播 一 条 突发 新闻 。"],
          ["The anchor laughed during the weather report.", "Ведущая засмеялась во время прогноза погоды.|Ведущий засмеялся во время прогноза погоды.", "主播 在 播 天气 预报 时 笑 了 。"],
          ["Check the news source before you share it.", "Проверь источник новости, прежде чем делиться.", "转发 之前 先 看看 新闻 来源 。"],
          ["The mayor held a press conference this morning.", "Сегодня утром мэр провёл пресс-конференцию.|Мэр провёл пресс-конференцию сегодня утром.", "市长 今天 早上 开 了 记者会 。"],
          ["A spokesperson for the airline apologized to passengers.", "Представитель авиакомпании извинился перед пассажирами.", "航空 公司 的 发言人 向 乘客 道歉 。"],
        ],
        talk: [
          ["A", "Breaking news! The neighbors' cat is back!", "Срочные новости! Кошка соседей вернулась!", "突发 新闻 ！ 邻居 家 的 猫 回来 了 ！"],
          ["B", "What's your news source?|What is your news source?", "Какой у тебя источник?", "你 的 新闻 来源 是 什么 ？"],
          ["A", "The cat. She's eating our tuna right now.|The cat. She is eating our tuna right now.", "Сама кошка. Она прямо сейчас ест нашего тунца.", "就是 那 只 猫 。 她 正在 吃 我们 的 金枪鱼 。"],
          ["B", "Call her owner before she holds a press conference.", "Звони хозяйке, пока она не созвала пресс-конференцию.", "快 给 她 主人 打 电话 ， 别 等 她 开 记者会 。"],
        ],
        grammar: [
          ["The police chief will ___ a press conference at noon.", "hold", ["make", "do"], "Устойчиво: hold a press conference.", "固定搭配：hold a press conference。"],
          ["The news ___ on at six every evening.", "is", ["are", "be"], "News — единственное число, хотя и кончается на -s.", "news 虽然以 -s 结尾，却是单数。"],
          ["A spokesperson ___ the hospital answered questions.", "for", ["to", "on"], "Представитель кого-то = a spokesperson for…", "“……的发言人” = a spokesperson for…。"],
        ],
        pick: [
          ["У вас нет времени читать статьи целиком.", "你没时间看完整篇文章。", "I only read the headlines.", ["I only read the deadlines.", "I only read the guidelines."], "Headline = заголовок, deadline = крайний срок, guidelines = инструкции.", "headline 是标题，deadline 是截止日期，guidelines 是指南。"],
          ["Друг прислал странную новость. Спросите, откуда она.", "朋友发来一条奇怪的新闻，你问他从哪儿看到的。", "What's your news source?", ["What's your favorite sauce?", "What's your news about?"], "Source = источник. Sauce = соус!", "source 是来源，sauce 是酱汁！"],
          ["В студии вечерние новости ведёт новый человек.", "演播室里来了一位新的晚间新闻主持。", "The evening news has a new anchor.", ["The boat has a new anchor.", "The evening news has a new sponsor."], "Anchor в новостях = ведущий, на корабле = якорь.", "anchor 在新闻里是主播，在船上是锚。"],
          ["От имени компании на вопросы ответил её представитель.", "公司派代表回答了记者的问题。", "A spokesperson answered the questions.", ["A salesperson answered the questions.", "A customer answered the questions."], "Spokesperson говорит от имени компании, salesperson продаёт.", "spokesperson 代表公司发言，salesperson 是卖东西的。"],
        ],
        fix: [
          ["I just heard a breaking news about the storm.", "a", "", "News неисчисляемое: breaking news без a.", "news 不可数，breaking news 前面不加 a。"],
        ],
      },
      {
        id: "nw9l2",
        title: { en: "Who said what", ru: "Кто что сказал", zh: "谁说了什么" },
        words: [
          ["according to", "по словам; согласно", "根据；据……说", "", "О чужих словах и данных: according to police. О себе — in my opinion, а не according to me.", "引用别人的话或数据：according to police。说自己的看法用 in my opinion，不说 according to me。", 0, "set"],
          ["claim", "утверждать (без доказательств); утверждение", "声称；说法", "", "Журналист не ручается, что это правда: звучит с бо́льшим сомнением, чем say. Insurance claim — заявление на выплату по страховке.", "记者不保证这是真的，语气比 say 更带怀疑。insurance claim 则是保险理赔申请。", 0],
          ["announce", "официально объявить", "宣布", "📢", "Announce something to someone. Нельзя announce me something. Существительное — announcement.", "announce something to someone，不能说 announce me something。名词是 announcement。", 0],
          ["statement", "официальное заявление", "声明", "📝", "Make / release / issue a statement. В банке statement — выписка по счёту.", "make / release / issue a statement。在银行里 statement 是对账单。", 0],
          ["on condition of anonymity", "на условиях анонимности", "以匿名为条件", "🥸", "Источник говорит, но просит не называть имя. Читается an-uh-NIM-uh-tee.", "消息人士愿意说，但要求不公开姓名。读 an-uh-NIM-uh-tee。", 0, "set"],
          ["decline to comment", "отказаться от комментариев", "拒绝置评", "🤐", "Вежливее, чем refuse. После decline — to + глагол.", "比 refuse 客气。decline 后面接 to + 动词。", 0, "set"],
        ],
        sents: [
          ["According to police, nobody was hurt.", "По данным полиции, никто не пострадал.|По словам полиции, никто не пострадал.", "据 警方 说 ， 没有 人 受伤 。"],
          ["He claims he has never seen the money.", "Он утверждает, что никогда не видел этих денег.", "他 声称 从 没 见过 那 笔 钱 。"],
          ["The company announced plans to hire five hundred people.", "Компания объявила о планах нанять пятьсот человек.", "公司 宣布 计划 招聘 五百 人 。"],
          ["The family released a short statement.", "Семья опубликовала короткое заявление.", "家属 发表 了 简短 的 声明 。"],
          ["The official spoke on condition of anonymity.", "Чиновник говорил на условиях анонимности.", "这 名 官员 以 匿名 为 条件 接受 了 采访 。"],
          ["Her lawyer declined to comment.", "Её адвокат отказался от комментариев.", "她 的 律师 拒绝 置评 。"],
        ],
        talk: [
          ["A", "Who finished the ice cream?", "Кто доел мороженое?", "谁 把 冰淇淋 吃 完 了 ？"],
          ["B", "I decline to comment.", "Я воздержусь от комментариев.", "我 拒绝 置评 。"],
          ["A", "According to your sister, it was you.", "По словам твоей сестры, это был ты.", "据 你 妹妹 说 ， 是 你 吃 的 。"],
          ["B", "She promised to speak on condition of anonymity!", "Она обещала говорить только анонимно!", "她 答应 过 只 匿名 说 的 ！"],
        ],
        grammar: [
          ["___ to the weather service, it will snow tonight.", "According", ["Accordingly", "Accorded"], "Согласно чему-то = according to. Accordingly = соответственно.", "“根据……” = according to；accordingly 是“相应地”。"],
          ["The mayor declined ___ on the report.", "to comment", ["commenting", "comment"], "Decline + to + глагол.", "decline 后面接 to + 动词原形。"],
          ["The store ___ that it will close in May.", "announced", ["told", "spoke"], "Announce that… — верно. Told требует «кому» (told us that), после spoke нет that.", "announce that… 正确；told 后要有人（told us that），spoke 后不接 that。"],
        ],
        pick: [
          ["Он говорит, что выиграл в лотерею, но билет не показывает.", "他说自己中了彩票，却不肯拿出彩票来。", "He claims he won the lottery.", ["He proved he won the lottery.", "He denies he won the lottery."], "Claim = утверждать без доказательств. Prove = доказать, deny = отрицать.", "claim 是声称（没有证据），prove 是证明，deny 是否认。"],
          ["Журналист задаёт вопрос. Вежливо откажитесь отвечать.", "记者提问，你礼貌地拒绝回答。", "I decline to comment.", ["I'd be happy to comment.", "I agree with your comment."], "Decline = вежливо отказаться.", "decline = 礼貌地拒绝。"],
          ["Как сказать «По-моему, фильм слишком длинный»?", "“我觉得这部电影太长了”怎么说？", "In my opinion, the movie is too long.", ["According to me, the movie is too long.", "According to critics, the movie is too long."], "О себе — in my opinion. According to — только о чужих словах, а critics — это не ты.", "自己的看法用 in my opinion；according to 只引用别人，critics 也不是你。"],
          ["Источник рассказал всё, но попросил не называть имени.", "消息人士说了情况，但要求不公开姓名。", "She spoke on condition of anonymity.", ["She gave her full name on camera.", "She declined to speak to reporters."], "Она говорила, но анонимно. Declined to speak = вообще отказалась говорить.", "她说了，只是匿名；declined to speak 是根本没说。"],
        ],
        fix: [
          ["According with the report, the bridge is safe.", "with", "to", "Только according to.", "固定说 according to，不用 with。"],
        ],
      },
      {
        id: "nw9l3",
        title: { en: "On the scene", ru: "С места событий", zh: "现场报道" },
        words: [
          ["coverage", "освещение (в новостях)", "新闻报道", "", "Без множественного числа: a lot of coverage. А insurance coverage — то, что покрывает страховка.", "不可数：a lot of coverage。insurance coverage 则是保险的承保范围。", 0],
          ["footage", "видеозапись, кадры", "录像；视频画面", "📹", "FOOT-ij. Без множественного числа: security footage, drone footage. К ноге отношения не имеет.", "读 FOOT-ij，不可数：security footage 监控录像，drone footage 航拍画面。", 0],
          ["correspondent", "корреспондент", "（驻外、特派）记者", "🎤", "Работает не в студии, а на месте или по одной теме: a foreign correspondent, a war correspondent.", "在现场或专跑某个领域，不在演播室：a foreign correspondent 驻外记者，a war correspondent 战地记者。", 0],
          ["live broadcast", "прямой эфир, прямая трансляция", "直播；现场直播", "🔴", "Live здесь читается «лайв» (как five). Глагол broadcast в прошедшем не меняется.", "这里 live 和 five 押韵。动词 broadcast 的过去式不变。", 0, "set"],
          ["eyewitness", "очевидец", "目击者", "👀", "Тот, кто видел сам. An eyewitness to the crash. Просто witness — ещё и свидетель в суде.", "亲眼看见的人：an eyewitness to the crash。witness 还可以指法庭上的证人。", 0],
          ["aftermath", "последствия, период сразу после (беды)", "（灾难的）后果；余波", "", "AF-ter-math. Только после плохого: in the aftermath of the storm. С математикой не связано.", "读 AF-ter-math，只用于坏事之后：in the aftermath of the storm。和数学无关。", 0],
        ],
        sents: [
          ["The channel offered live coverage of the election.", "Канал вёл прямое освещение выборов.", "这 个 频道 对 选举 进行 了 现场 报道 。"],
          ["Security footage shows a bear in the hotel kitchen.", "На записи с камер видно медведя на кухне отеля.", "监控 录像 显示 酒店 厨房 里 有 一 只 熊 。"],
          ["Our correspondent is reporting from the scene.", "Наш корреспондент ведёт репортаж с места событий.", "本台 记者 正在 现场 报道 。"],
          ["A dog ran onto the stage during the live broadcast.", "Во время прямого эфира на сцену выбежала собака.", "直播 的 时候 ， 一 只 狗 跑 上 了 舞台 。"],
          ["One eyewitness saw two cars racing.", "Один очевидец видел, как две машины гнались наперегонки.", "一 名 目击者 看见 两 辆 车 在 飙车 。"],
          ["Neighbors helped each other in the aftermath of the storm.", "После урагана соседи помогали друг другу.", "暴风雨 过后 ， 邻居们 互相 帮助 。"],
        ],
        talk: [
          ["A", "Did you see the footage of the bear?", "Ты видел запись с медведем?", "你 看 了 那 只 熊 的 视频 吗 ？"],
          ["B", "The one in the hotel pool?", "С тем, что в бассейне отеля?", "酒店 泳池 里 的 那 只 ？"],
          ["A", "Yes. The correspondent ran away during the live broadcast!", "Да. Корреспондент убежал прямо во время эфира!", "对 。 记者 在 直播 的 时候 跑掉 了 ！"],
          ["B", "Smart man. The bear gave a better interview anyway.", "Умный человек. Медведь всё равно дал интервью получше.", "聪明 人 。 反正 熊 的 采访 更 精彩 。"],
        ],
        grammar: [
          ["There ___ a lot of footage of the crash online.", "is", ["are", "were"], "Footage неисчисляемое → is.", "footage 不可数 → 用 is。"],
          ["The game was broadcast ___ on TV.", "live", ["life", "alive"], "Live = в прямом эфире. Alive = живой, life = жизнь.", "live = 直播地；alive = 活着的；life = 生命。"],
          ["In the ___ of the flood, many homes had no power.", "aftermath", ["footage", "headline"], "После беды = in the aftermath of.", "“灾后” = in the aftermath of。"],
        ],
        pick: [
          ["Новости: полиция показала запись с камер магазина.", "新闻：警方公布了商店的监控录像。", "Police released the security footage.", ["Police released the security guard.", "Police released a shoe size."], "Footage = видеозапись. Security guard = охранник: его просто отпустили.", "footage 是录像；security guard 是保安，那句意思是“放了保安”。"],
          ["Вы видели аварию своими глазами.", "你亲眼看到了车祸。", "I was an eyewitness to the crash.", ["I read about the crash online.", "I had an eye exam after the crash."], "Eyewitness = очевидец. Eye exam = проверка зрения.", "eyewitness 是目击者；eye exam 是验光、眼科检查。"],
          ["О пожаре говорили все каналы.", "所有频道都在报道那场火灾。", "The fire got a lot of coverage.", ["The fire got no coverage at all.", "The fire was covered with snow."], "Coverage = освещение в новостях. Covered with snow = покрыт снегом.", "coverage 是新闻报道；covered with snow 是被雪覆盖。"],
          ["Ведущий: корреспондент сейчас в прямом эфире из Майами.", "主播说：记者正在迈阿密为您现场直播。", "Our correspondent is live from Miami.", ["Our correspondent lives in Miami.", "Our correspondent is leaving Miami."], "Is live from = в прямом эфире из. Lives in = живёт в.", "is live from 是从某地现场直播；lives in 是住在某地。"],
        ],
        fix: [
          ["The footages showed a man near the door.", "footages", "footage", "Footage не имеет множественного числа.", "footage 不可数，没有复数形式。"],
        ],
        para: [
          [["Last night, a reporter was covering a storm on live TV.", "Suddenly, a huge wave hit her from behind.", "She got up, fixed her hair, and finished the report.", "By morning, the footage had ten million views."], "Last night начинает, Suddenly прерывает, She got up — после волны, By morning заканчивает.", "Last night 开头，Suddenly 打断，She got up 在被浪打倒之后，By morning 收尾。"],
        ],
      },
    ],
  },

  // ───────────────────────── nw10 Politics
  {
    id: "nw10",
    field: "news",
    level: "B2",
    icon: "🗳️",
    title: { en: "Politics", ru: "Политика", zh: "政治" },
    tip: {
      ru: "• Congress = House (435 членов) + Senate (100 сенаторов, по два от штата).\n• Путь закона: bill → обе палаты принимают один текст → президент подписывает или накладывает вето.\n• Вето можно преодолеть: нужны две трети в каждой палате.\n• Impeach = предъявить обвинение, а не «снять с поста». Палата обвиняет, Сенат судит, нужно две трети.\n• Politics = политика вообще, policy = конкретные правила или курс.",
      zh: "• Congress（国会）= House（众议院 435 人）+ Senate（参议院 100 人，每州两名）。\n• 立法过程：bill → 两院通过同一文本 → 总统签署或否决。\n• 两院各有三分之二多数可以推翻否决。\n• impeach 是“弹劾、提出指控”，不等于下台：众议院弹劾，参议院审判，定罪要三分之二。\n• politics 是政治，policy 是具体的政策、规定。",
    },
    lessons: [
      {
        id: "nw10l1",
        title: { en: "Elections", ru: "Выборы", zh: "选举" },
        words: [
          ["election", "выборы", "选举", "🗳️", "Одни выборы — an election, хотя по-русски множественное число. Election Day — в ноябре, во вторник.", "一次选举 = an election。大选日 Election Day 在十一月的一个星期二。", 0],
          ["candidate", "кандидат", "候选人", "🙋", "A candidate for governor. Так говорят и о работе: a job candidate.", "a candidate for governor。也用于求职：a job candidate。", 0],
          ["vote for", "голосовать за", "投票给；投票支持", "✅", "Предлог for, не to. Против — vote against. Проголосовать вообще — просто vote.", "介词用 for，不用 to。反对 = vote against。只说“投票”就是 vote。", 0],
          ["campaign", "(предвыборная) кампания; вести кампанию", "竞选活动；宣传活动", "📣", "kam-PAYN, буква g немая. Не путай с company — фирма. Бывает и an ad campaign.", "读 kam-PAYN，g 不发音。别和 company（公司）弄混。广告宣传 = an ad campaign。", 0],
          ["poll", "опрос общественного мнения", "民意调查", "📊", "Читается «поул», как pole. А go to the polls = идти голосовать: the polls — избирательные участки.", "和 pole 同音。go to the polls = 去投票，the polls 指投票站。", 0],
          ["win by a landslide", "победить с огромным отрывом", "以压倒性优势获胜", "🏔️", "Landslide — буквально оползень. Можно и win in a landslide. Противоположность — a close race.", "landslide 本义是山体滑坡。也说 win in a landslide。反义：a close race（势均力敌）。", 0, "set"],
        ],
        sents: [
          ["The election is in three weeks.", "Выборы через три недели.", "三 周 后 就 是 选举 。"],
          ["Both candidates promised to fix the roads.", "Оба кандидата обещали починить дороги.", "两 位 候选人 都 承诺 修 路 。"],
          ["I voted for the candidate with the shortest speech.", "Я проголосовал за кандидата с самой короткой речью.|Я проголосовала за кандидата с самой короткой речью.", "我 把 票 投 给 了 演讲 最 短 的 候选人 。"],
          ["Her campaign had almost no money.", "У её кампании почти не было денег.", "她 的 竞选 活动 几乎 没有 钱 。"],
          ["The latest poll shows a close race.", "Последний опрос показывает почти равные шансы.", "最新 的 民调 显示 双方 势均力敌 。"],
          ["The new mayor won by a landslide.", "Новый мэр победил с огромным отрывом.", "新 市长 以 压倒性 优势 获胜 。"],
        ],
        talk: [
          ["A", "My daughter is a candidate for class president.", "Моя дочь — кандидат в старосты класса.", "我 女儿 在 竞选 班长 。"],
          ["B", "Nice! What is her campaign about?|Nice! What's her campaign about?", "Здорово! О чём её кампания?", "真 棒 ！ 她 的 竞选 主张 是 什么 ？"],
          ["A", "Longer lunch breaks and free ice cream.", "Обед подлиннее и бесплатное мороженое.", "午休 更 长 ， 冰淇淋 免费 。"],
          ["B", "She'll win by a landslide.|She will win by a landslide.", "Она победит с огромным отрывом.", "她 会 以 压倒性 优势 获胜 。"],
        ],
        grammar: [
          ["She is running ___ mayor.", "for", ["to", "at"], "Баллотироваться на пост = run for + должность.", "竞选某个职位 = run for + 职位。"],
          ["Only U.S. citizens can vote ___ federal elections.", "in", ["on", "at"], "Голосовать на выборах = vote in an election.", "“在选举中投票” = vote in an election。"],
          ["He won the election ___ a landslide.", "by", ["for", "at"], "С огромным отрывом = by a landslide.", "“以压倒性优势” = by a landslide。"],
        ],
        pick: [
          ["Опросили тысячу человек: большинство «за».", "调查了一千人，多数人赞成。", "The poll shows strong support.", ["The pool looks very clean.", "The election is over."], "Poll = опрос, pool = бассейн. Опрос — это ещё не выборы.", "poll 是民调，pool 是泳池；民调不等于选举。"],
          ["Она получила 80 % голосов.", "她得了 80% 的选票。", "She won by a landslide.", ["She won by one vote.", "She was hit by a landslide."], "Win by a landslide = победить с огромным отрывом. Hit by a landslide = попасть под оползень.", "win by a landslide 是大胜；hit by a landslide 是遭遇山体滑坡。"],
          ["Он хочет стать губернатором и участвует в выборах.", "他想当州长，正在参选。", "He's running for governor.", ["He's running from the governor.", "He's running after the governor."], "Run for = баллотироваться, run from = убегать от, run after = гнаться за.", "run for 是竞选，run from 是逃离，run after 是追赶。"],
          ["Спросите близкого друга, кому он отдал голос.", "问一位好朋友把票投给了谁。", "Who did you vote for?", ["Who voted for you?", "Who did you vote against?"], "Who did you vote for? = за кого ты голосовал. Who voted for you? = кто голосовал за тебя.", "Who did you vote for? 问你投给谁；Who voted for you? 问谁投给你。"],
        ],
        fix: [
          ["I voted to the woman with the best plan.", "to", "for", "Голосовать за кого-то = vote for someone.", "投票给某人 = vote for someone。"],
        ],
        para: [
          [["A small town needed a new mayor, but nobody wanted the job.", "As a joke, someone put a dog's name on the list.", "To everyone's surprise, the dog won by a landslide.", "Since that election, every meeting has ended with a walk."], "Сначала a dog's name, потом the dog; that election — те самые выборы.", "先是 a dog's name，再是 the dog；that election 指刚才那次选举。"],
        ],
      },
      {
        id: "nw10l2",
        title: { en: "How a law is made", ru: "Как принимают закон", zh: "法律是怎么通过的" },
        words: [
          ["Congress", "Конгресс (парламент США)", "（美国）国会", "🏛️", "Обычно без the: Congress voted. Состоит из House и Senate. Человек — a member of Congress.", "一般不加 the：Congress voted. 由 House 和 Senate 组成。成员叫 a member of Congress。", 0],
          ["Senate", "Сенат", "参议院", "", "С артиклем: the Senate. 100 сенаторов, по два от каждого штата, срок — шесть лет.", "要加 the：the Senate。共 100 名参议员，每州两名，任期六年。", 0],
          ["pass a bill", "принять законопроект", "通过法案", "📜", "Bill — ещё не закон. Другие значения bill: счёт (за свет) и купюра.", "bill 还不是法律。bill 还有“账单”和“钞票”的意思。", 0, "set"],
          ["lawmaker", "законодатель", "立法者；议员", "", "Любимое слово новостей для членов Конгресса и парламентов штатов. Не путай с lawyer — адвокат.", "新闻常用词，指国会或州议会的议员。别和 lawyer（律师）弄混。", 0],
          ["veto", "вето; наложить вето", "否决（权）", "🚫", "VEE-toh. Формы: vetoes, vetoed. Конгресс может преодолеть вето: override a veto, нужно две трети.", "读 VEE-toh。变化：vetoes, vetoed。国会三分之二多数可以推翻：override a veto。", 0],
          ["bipartisan", "двухпартийный, поддержанный обеими партиями", "两党共同支持的", "🤝", "by-PAR-tuh-zun. A bipartisan bill = его поддержали члены обеих партий. Partisan = в интересах одной.", "读 by-PAR-tuh-zun。a bipartisan bill = 两党都有人支持。partisan = 偏向一党的。", 0],
        ],
        sents: [
          ["Congress is back in session on Monday.", "В понедельник Конгресс возобновляет заседания.", "国会 星期一 复会 。"],
          ["The Senate has one hundred members.", "В Сенате сто членов.", "参议院 有 一百 名 议员 。"],
          ["The House passed the bill late last night.", "Палата приняла законопроект вчера поздно вечером.", "众议院 昨天 深夜 通过 了 法案 。"],
          ["Lawmakers argued about the budget until midnight.", "Законодатели спорили о бюджете до полуночи.", "议员们 为 预算 争论 到 半夜 。"],
          ["The president is expected to veto the bill.", "Ожидается, что президент наложит вето на законопроект.", "预计 总统 会 否决 这 项 法案 。"],
          ["The bipartisan plan has support from both parties.", "Двухпартийный план поддерживают обе партии.", "这 项 跨党派 计划 得到 了 两党 的 支持 。"],
        ],
        talk: [
          ["A", "Congress passed the bill last night.", "Вчера вечером Конгресс принял законопроект.", "国会 昨晚 通过 了 那 项 法案 。"],
          ["B", "So is it a law now?", "Значит, теперь это закон?", "那 它 现在 是 法律 了 吗 ？"],
          ["A", "Not yet. The president can still veto it.", "Ещё нет. Президент может наложить вето.", "还 不 是 。 总统 还 可以 否决 。"],
          ["B", "Like my wife with my motorcycle plan.", "Прямо как моя жена с моим планом купить мотоцикл.", "就 像 我 妻子 对 我 的 摩托车 计划 一样 。"],
        ],
        grammar: [
          ["The bill passed the Senate ___ a vote of 60 to 40.", "by", ["for", "at"], "Со счётом голосов… = by a vote of…", "“以……票” = by a vote of…。"],
          ["The president ___ the bill, so it did not become law.", "vetoed", ["signed", "passed"], "Не стал законом → вето. Signed = подписал, а принимает (passes) законы Конгресс.", "没有成为法律 → 被否决了。signed 是签署；通过（pass）法案的是国会。"],
        ],
        pick: [
          ["Законопроект одобрили обе палаты.", "两院都批准了这项法案。", "Congress passed the bill.", ["Congress blocked the bill.", "The waiter brought the bill."], "Pass a bill = принять законопроект. У официанта bill — это счёт.", "pass a bill 是通过法案；餐馆里的 bill 是账单。"],
          ["За план голосовали члены обеих партий.", "两党议员都投票支持这个计划。", "It's a bipartisan plan.", ["Only one party likes the plan.", "It's a birthday party plan."], "Bipartisan = от обеих партий: bi- значит «два». Party — ещё и вечеринка.", "bipartisan = 两党的，bi- 表示“二”；party 还有“聚会”的意思。"],
          ["Президент отказался подписать законопроект и вернул его.", "总统拒绝签署法案，把它退了回去。", "The president vetoed the bill.", ["The president signed the bill.", "The president paid the bill."], "Veto = отклонить, sign = подписать, pay the bill = оплатить счёт.", "veto 是否决，sign 是签署，pay the bill 是付账。"],
          ["Кто принимает федеральные законы в США?", "美国的联邦法律由谁通过？", "Congress passes federal laws.", ["The police pass federal laws.", "Judges pass federal laws."], "Законы принимает Конгресс, полиция следит за их исполнением, судьи их толкуют.", "国会通过法律，警察执法，法官解释法律。"],
        ],
        fix: [
          ["The Senate past the bill by two votes.", "past", "passed", "Глагол — passed. Past = прошлое или «мимо», хотя звучит так же.", "动词是 passed；past 是“过去”或“经过”，两个词同音。"],
        ],
      },
      {
        id: "nw10l3",
        title: { en: "The White House and power", ru: "Белый дом и власть", zh: "白宫与权力" },
        words: [
          ["administration", "администрация (президента и его команда)", "（某总统的）政府；行政当局", "🏛️", "The new administration = новый президент и его команда. В вузе administration — руководство.", "the new administration = 新总统和他的团队。在大学里指校方管理层。", 0],
          ["policy", "политика (курс, правила)", "政策；规定", "📋", "Конкретные правила: immigration policy, a refund policy. Politics — политика как борьба за власть.", "具体的政策或规定：immigration policy，a refund policy（退款规定）。politics 是政治。", 0],
          ["executive order", "указ президента", "（总统）行政令", "🖋️", "ig-ZEK-yuh-tiv. Приказ федеральным ведомствам без голосования в Конгрессе. Суд может его остановить.", "读 ig-ZEK-yuh-tiv。总统给联邦机构的命令，不经国会投票；法院可以叫停。", 0, "set"],
          ["government shutdown", "приостановка работы правительства (шатдаун)", "政府停摆", "🔒", "Конгресс вовремя не утвердил деньги, и часть ведомств закрывается. Важнейшие службы работают.", "国会没有按时批准拨款，部分机构关门，关键部门照常工作。", 0, "set"],
          ["resign", "уйти в отставку, уволиться (официально)", "辞职", "👋", "rih-ZINE, буква g немая. Resign from a job, resign as mayor. Не путай с re-sign — подписать заново.", "读 rih-ZINE，g 不发音。resign from a job，resign as mayor。别和 re-sign（续签）弄混。", 0],
          ["impeach", "объявить импичмент (предъявить обвинение)", "弹劾", "", "Это обвинение, а не отставка! Палата представителей обвиняет, Сенат судит и может снять с поста.", "弹劾是提出指控，不等于下台！众议院弹劾，参议院审判，才可能罢免。", 0],
        ],
        sents: [
          ["The administration announced a new plan for schools.", "Администрация объявила новый план для школ.", "政府 宣布 了 新 的 学校 计划 。"],
          ["The new policy starts in January.", "Новые правила вступают в силу в январе.|Новая политика начнёт действовать в январе.", "新 政策 一月 开始 实行 。"],
          ["The president signed an executive order on Friday.", "В пятницу президент подписал указ.", "总统 星期五 签署 了 一 项 行政令 。"],
          ["Some museums close during a government shutdown.", "Во время шатдауна некоторые музеи закрываются.", "政府 停摆 期间 ， 有些 博物馆 会 关门 。"],
          ["The mayor resigned after the parking scandal.", "Мэр ушёл в отставку после скандала с парковкой.", "停车 丑闻 之后 ， 市长 辞职 了 。"],
          ["The House voted to impeach the president.", "Палата проголосовала за импичмент президента.", "众议院 投票 弹劾 总统 。"],
        ],
        talk: [
          ["A", "The museum is closed because of the government shutdown.", "Музей закрыт из-за шатдауна.", "因为 政府 停摆 ， 博物馆 关门 了 。"],
          ["B", "We drove five hours to see the dinosaurs!", "Мы ехали пять часов, чтобы увидеть динозавров!", "我们 开 了 五 个 小时 的 车 来 看 恐龙 ！"],
          ["A", "They've waited millions of years. They can wait another week.|They have waited millions of years. They can wait another week.", "Они ждали миллионы лет. Подождут ещё неделю.", "它们 等 了 几百万 年 ， 再 等 一 周 没 关系 。"],
          ["B", "They can. My kids can't.|They can. My kids cannot.", "Они-то подождут. А мои дети — нет.", "它们 能 等 ， 我 的 孩子 等 不 了 。"],
        ],
        grammar: [
          ["She resigned ___ her job as police chief.", "from", ["off", "out"], "Уйти с должности = resign from a job.", "辞去某职务 = resign from a job。"],
          ["The new rule goes ___ effect on July 1.", "into", ["at", "for"], "Вступить в силу = go into effect.", "“生效” = go into effect。"],
          ["The House ___ the president, and then the Senate held a trial.", "impeached", ["elected", "resigned"], "Палата предъявляет обвинение (impeach), Сенат судит. Resign — уйти самому.", "众议院弹劾（impeach），参议院审判；resign 是自己辞职。"],
        ],
        pick: [
          ["Палата объявила президенту импичмент, суда в Сенате ещё не было.", "众议院通过了对总统的弹劾，参议院还没有审判。", "The president was impeached but is still in office.", ["The president was removed from office.", "The president resigned from office."], "Impeached = обвинён. С поста снимают только после решения Сената.", "impeached 只是被弹劾；要参议院定罪才会被免职。"],
          ["В вашей фирме есть правило о собаках в офисе.", "你们公司对带狗上班有规定。", "We have a policy on dogs.", ["We called the police about the dogs.", "Our dogs are interested in politics."], "Policy = правило, police = полиция, politics = политика.", "policy 是规定，police 是警察，politics 是政治。"],
          ["Мэр города сама ушла с поста.", "这位女市长主动离职了。", "She resigned.", ["She was fired.", "She was elected."], "Resign = уйти самому, be fired = быть уволенным.", "resign 是自己辞职，be fired 是被解雇。"],
          ["Конгресс не утвердил бюджет, часть ведомств закрыта.", "国会没有批准拨款，部分政府机构关门了。", "There's a government shutdown.", ["There's a national holiday.", "The government has too much money."], "Government shutdown — не праздник, а остановка из-за денег.", "government shutdown 不是放假，而是因为没有拨款而停摆。"],
        ],
        fix: [
          ["The airline has a new politics on large bags.", "politics", "policy", "Правила компании = policy. Politics — борьба за власть.", "公司的规定是 policy；politics 是政治。"],
        ],
      },
    ],
  },
];
