// course/en-swear-3.js — Swearing and rude language, part 3 (field "swear") for Russian and Chinese speakers. Adults only.
// A plain glossary: body, sex, insults, "went crazy / crashed / fed up". Each word: meaning, how rude it is (0-5), who says it, the safer word.
// The two rudeness-5 words in sw17l3 are there for recognition only; their notes say never to use them.
export const UNITS = [
  // ───────────────────────────── Unit 15 ─────────────────────────────
  {
    id: "sw15",
    field: "swear",
    level: "B1",
    icon: "🩺",
    title: { en: "Body: polite and rude", ru: "Тело: прилично и грубо", zh: "身体部位：文明说法和粗话" },
    tip: {
      ru: "• У каждой «такой» части тела минимум два слова: для врача и для приятелей.\n• Врачу говори penis, testicles, vagina, vulva, breasts: это не стыдно и не грубо (0).\n• Русское «член» — это penis. Английское member в обычной речи — «участник».\n• Не знаешь слова — выручит private parts («интимные места»), его поймут все.\n• pussy — это и «пизда», и «трус»; в обоих случаях грубость 3. А pussycat — просто «киска».\n• Шуточные willy, wiener, junk (1) звучат по-детски или по-дружески, но не для кабинета врача.",
      zh: "• 每个“敏感”部位至少有两种说法：一种跟医生说，一种跟哥们儿说。\n• 看医生就说 penis、testicles、vagina、vulva、breasts：不丢人，也不粗俗（0）。\n• 日常英语里 member 是“成员”，别拿它当“阳具”用。\n• 不知道该用哪个词，就说 private parts（私处），谁都听得懂。\n• pussy 既是女性下体的粗话，又是“怂包”，两个意思粗俗度都是3。pussycat 只是“小猫咪”。\n• 开玩笑的 willy、wiener、junk（1）像小孩话或哥们儿话，不适合在诊室里说。",
    },
    lessons: [
      {
        id: "sw15l1",
        title: { en: "At the doctor's", ru: "На приёме у врача", zh: "看医生时怎么说" },
        words: [
          ["penis", "пенис; половой член", "阴茎", "", "Медицинское слово, грубость 0: врач, учебник, новости. Читается «пи́нис». Русскому «хуй» соответствуют dick (2) и cock (3).", "医学用语，粗俗度0：医生、课本、新闻都用。读作 /ˈpiːnɪs/。粗话“鸡巴”对应 dick（2）和 cock（3）。", 0],
          ["testicles", "яички", "睾丸", "", "Грубость 0, слово врача; одно яичко — testicle. В разговоре мужчины скажут balls (2) или nuts (1).", "粗俗度0，医生用的词；单数是 testicle。男人平时说 balls（2）或 nuts（1），相当于“蛋蛋”。", 0],
          ["vagina", "влагалище; вагина", "阴道", "", "Грубость 0. Читается «вэджа́йна». Строго говоря, это только внутренняя часть, снаружи — vulva. Грубое слово — pussy (3).", "粗俗度0。读作 /vəˈdʒaɪnə/。严格说只指里面的部分，外面叫 vulva。粗话是 pussy（3）。", 0],
          ["vulva", "вульва; наружные женские половые органы", "外阴", "", "Грубость 0: то, что видно снаружи. Говорят врачи и авторы статей о здоровье; многие в быту называют всё vagina.", "粗俗度0：指外面看得见的部分。医生和健康文章常用；日常里很多人统统叫 vagina。", 0],
          ["breasts", "грудь (женская); молочные железы", "乳房", "", "Грубость 0: у врача и в новостях (breast cancer — рак груди). Среди друзей — boobs (1), грубее tits (2). chest — грудная клетка у всех.", "粗俗度0：看病和新闻里用（breast cancer 乳腺癌）。朋友之间说 boobs（1），更粗的是 tits（2）。chest 是男女都有的“胸部、胸腔”。", 0],
          ["nipple", "сосок; соска (на бутылочке)", "乳头；奶嘴", "", "Грубость 0, обычное слово для мужчин и женщин. В США nipple — ещё и соска на бутылочке.", "粗俗度0，普通用词，男女都可以用。在美国也指奶瓶上的奶嘴。", 0],
        ],
        sents: [
          ["The doctor asked about the rash on his penis.", "Врач спросил про сыпь у него на пенисе.|Врач спросил о сыпи на его члене.", "医生 问 了 他 阴茎 上 的 皮疹 。"],
          ["See a doctor if your testicles hurt or swell.", "Если яички болят или опухают, идите к врачу.|Идите к врачу, если яички болят или опухают.", "如果 睾丸 疼 或者 肿 了 ， 就 去 看 医生 。"],
          ["This cream helps with dryness in the vagina.", "Этот крем помогает при сухости во влагалище.|Этот крем помогает от сухости влагалища.", "这 种 药膏 可以 缓解 阴道 干涩 。"],
          ["Use only warm water to wash the vulva.", "Мойте вульву только тёплой водой.|Для мытья вульвы используйте только тёплую воду.", "清洗 外阴 只 用 温水 就 好 。"],
          ["My breasts have been sore all week, doctor.", "Доктор, у меня всю неделю болит грудь.|У меня всю неделю болит грудь, доктор.", "医生 ， 我 的 乳房 疼 了 整整 一 周 。"],
          ["The nurse put a sensor near his left nipple.", "Медсестра прикрепила датчик возле его левого соска.", "护士 把 感应器 贴 在 他 左边 乳头 旁边 。"],
        ],
        talk: [
          ["A", "Good morning. What brings you in today?", "Доброе утро. Что вас беспокоит?", "早上 好 。 您 今天 哪里 不 舒服 ？"],
          ["B", "I found a small lump on one testicle.", "Я нашёл небольшое уплотнение на одном яичке.", "我 发现 一 边 睾丸 上 有 个 小 肿块 。"],
          ["A", "Does it hurt when you touch it?", "Болит, когда трогаете?", "碰 它 的 时候 疼 吗 ？"],
          ["B", "No, but my wife made me come in.", "Нет, но жена заставила меня прийти.", "不 疼 ， 是 我 老婆 非 让 我 来 的 。"],
        ],
        pick: [
          ["У тебя болят яички. Как сказать об этом врачу?", "你的睾丸疼。怎样跟医生说？", "My testicles hurt.", ["My balls are killing me.", "My nipples hurt."], "testicles — слово для врача (0). balls — то же самое, но грубо (2), а nipples — соски.", "testicles 是跟医生说的词（0）。balls 意思一样但粗俗（2），nipples 是乳头。"],
          ["Каким словом врач назовёт только наружные женские половые органы?", "医生用哪个词专指女性外面看得见的部位？", "vulva", ["vagina", "breasts"], "vulva — снаружи, vagina — внутренняя часть (влагалище), breasts — грудь.", "vulva 是外阴，vagina 是里面的阴道，breasts 是乳房。"],
          ["Гинеколог хочет осмотреть грудь пациентки. Что он скажет?", "妇科医生要给病人检查乳房。他会怎么说？", "I'd like to do a breast exam.", ["I'd like to do a boob exam.", "I'd like to do a chest X-ray."], "breast exam — осмотр груди. boob — слово для подруг, chest X-ray — рентген грудной клетки.", "breast exam 是乳房检查。boob 是闺蜜之间说的，chest X-ray 是胸部X光。"],
        ],
        fix: [
          ["The doctor found a lump on one of his testicle.", "testicle", "testicles", "one of his + множественное число: один из двух.", "one of his 后面要用复数：两个中的一个。"],
        ],
        grammar: [
          ["My left nipple ___ sore for a week.", "has been", ["is", "are"], "for a week = уже неделю и до сих пор → Present Perfect.", "for a week 表示持续到现在，用现在完成时。"],
        ],
      },
      {
        id: "sw15l2",
        title: { en: "Jokes about men's parts", ru: "Шуточки про мужское хозяйство", zh: "拿男性部位开玩笑" },
        words: [
          ["boner", "стояк", "勃起（俗话：硬了）", "", "Грубость 2: шутки друзей, комедии. Врачу говори erection (0): get an erection.", "粗俗度2：朋友开玩笑、喜剧片里常听到。跟医生要说 erection（0）：get an erection。", 2],
          ["willy", "писюн; пиписька", "小鸡鸡", "", "Британское, детски-шутливое, грубость 1. В США чаще скажут wiener. Врачу — penis. Willy бывает и просто именем.", "英式，像小孩话，带玩笑，粗俗度1。美国人多说 wiener。看医生说 penis。Willy 也可以只是人名。", 1],
          ["wiener", "сосиска; писюн", "小香肠；小鸡鸡", "🌭", "Американское. Сначала это сосиска (0), wiener dog — такса. В шутках — писюн, грубость 1. Врачу — penis.", "美式。本来是热狗香肠（0），wiener dog 是腊肠犬。开玩笑时指“小鸡鸡”，粗俗度1。看医生说 penis。", 1],
          ["schlong", "хер; елда; болт", "大屌；那话儿", "", "Смешное слово из идиша, грубость 2: мужские шутки, стендап; обычно намёк на размер. Прилично — penis.", "来自意第绪语的滑稽说法，粗俗度2：男人之间的玩笑、脱口秀，常暗示尺寸大。文明说法是 penis。", 2],
          ["nutsack", "мошонка; мешок с яйцами", "阴囊（俗称“蛋皮”）", "", "Грубость 2: мужчины между собой, часто про удар мячом. Врачу — scrotum (0), прилично вообще — groin (пах).", "粗俗度2：男人之间说，常讲被球打中。跟医生说 scrotum（0），一般场合说 groin（腹股沟）。", 2],
          ["junk", "хозяйство; причиндалы; (обычно) хлам", "（男性）下面那套家伙；（平常）破烂", "", "Обычное значение — хлам (0). В шутку — мужские гениталии, грубость 1, США. Прилично — private parts.", "平常的意思是“破烂、垃圾”（0）。开玩笑时指男性下体，粗俗度1，美式。文明说法是 private parts。", 1],
        ],
        sents: [
          ["Viagra is basically a boner pill.", "Виагра — это, по сути, таблетка для стояка.|По сути, виагра — это таблетка для стояка.", "伟哥 说白了 就是 让 人 硬 起来 的 药 。"],
          ["The sea was so cold my willy disappeared.", "Море было такое холодное, что мой писюн исчез.", "海水 太 冷 了 ， 我 的 小鸡鸡 都 缩 没 了 。"],
          ["Our neighbor has a fat old wiener dog.", "У нашего соседа толстая старая такса.|У нашей соседки толстая старая такса.", "我们 邻居 有 一 只 又 胖 又 老 的 腊肠犬 。"],
          ["Some idiot drew a giant schlong on the whiteboard.", "Какой-то идиот нарисовал на доске огромный хер.|Какой-то идиот нарисовал огромный хер на доске.", "哪个 白痴 在 白板 上 画 了 一 根 大屌 。"],
          ["The tennis ball hit him right in the nutsack.", "Теннисный мяч попал ему прямо по яйцам.|Теннисный мяч прилетел ему прямо по яйцам.", "网球 正好 打中 了 他 的 蛋 。"],
          ["Cover your junk, the curtains are open!", "Прикрой хозяйство, шторы открыты!|Прикрой причиндалы, шторы открыты!", "把 你 下面 遮 一下 ， 窗帘 开 着 呢 ！"],
        ],
        talk: [
          ["A", "Who drew a schlong on my dusty car?", "Кто нарисовал хер на моей пыльной машине?", "谁 在 我 落灰 的 车 上 画 了 根 屌 ？"],
          ["B", "Your forty-year-old brother. He says it's a rocket.", "Твой сорокалетний брат. Он говорит, это ракета.", "你 那个 四十 岁 的 哥哥 。 他 说 那 是 火箭 。"],
          ["A", "A rocket with a nutsack?", "Ракета с яйцами?", "带 蛋 的 火箭 ？"],
          ["B", "I asked him the same thing.", "Я спросила его о том же.", "我 也 是 这么 问 他 的 。"],
        ],
        pick: [
          ["Врач спрашивает мужчину о проблемах с эрекцией. Что он скажет?", "医生询问男病人的勃起问题。他会怎么说？", "Do you have trouble getting an erection?", ["Do you have trouble getting a boner?", "Do you have trouble getting an election?"], "erection — медицинское слово, boner — «стояк» для друзей. election через l — это выборы!", "erection 是医学用语，boner 是朋友间的粗话。election（字母 l）是“选举”！"],
          ["Тебе попали мячом между ног. Как прилично рассказать об этом тёще?", "你被球打中了裆部。怎样文明地讲给岳母听？", "The ball hit me in the groin.", ["The ball hit me in the nutsack.", "The ball hit the junk drawer."], "groin — пах, прилично. nutsack грубо (2), а junk drawer — просто ящик со всяким хламом.", "groin 是腹股沟，很文明。nutsack 很粗（2），junk drawer 只是装杂物的抽屉。"],
          ["В какой фразе junk — просто старые вещи?", "哪句话里的 junk 只是“旧东西”？", "There's a lot of junk in the garage.", ["He got kicked in the junk.", "Dude, cover your junk."], "В гараже лежит хлам. «Пнули в junk» и «прикрой свой junk» — про мужское хозяйство.", "车库里堆的是破烂。kicked in the junk 和 cover your junk 说的都是男性下体。"],
        ],
        fix: [
          ["He took a baseball to the nutsacks on Sunday.", "nutsacks", "nutsack", "Мошонка у одного человека одна → единственное число.", "一个人只有一个阴囊，所以用单数。"],
          ["Let's throw out all these old junk.", "these", "this", "junk («хлам») неисчисляемое: this junk, без множественного числа.", "junk（破烂）不可数，要说 this junk。"],
        ],
      },
      {
        id: "sw15l3",
        title: { en: "Women's parts and polite words", ru: "Женское и общее", zh: "女性部位和文明说法" },
        words: [
          ["pussy", "пизда; трус, ссыкло", "屄（女性下体的粗话）；怂包", "", "Два значения, оба с грубостью 3: женские гениталии и «трус» (мужчины мужчине). Мягче — vagina и coward. pussycat — безобидная «киска».", "两个意思，粗俗度都是3：女性下体；“怂包”（男人骂男人）。文明说法分别是 vagina 和 coward。pussycat 只是“小猫咪”，没问题。", 3],
          ["tits", "сиськи", "奶子；咪咪", "", "Грубость 2: мужские разговоры, кино. Женщине о ней самой — оскорбительно. Мягче — boobs (1), нейтрально — breasts (0).", "粗俗度2：男人之间、电影里常听到；当面这样说女性很冒犯。温和些说 boobs（1），中性词是 breasts（0）。", 2],
          ["clit", "клитор (разговорно)", "阴蒂（口语简称）", "", "Сокращение от clitoris. Грубость 2: откровенный разговор, стендап. Врачу и в статье — clitoris (0).", "clitoris 的简称。粗俗度2：私密聊天、脱口秀里说。看医生、写文章用 clitoris（0）。", 2],
          ["cleavage", "ложбинка между грудями; декольте", "乳沟；“事业线”", "", "Грубость 0: слово из журналов о моде. Но замечание о чьём-то cleavage всё равно личное, на работе его не делают.", "粗俗度0：时尚杂志常用。但评论别人的 cleavage 仍然很私人，工作场合别说。", 0],
          ["buttocks", "ягодицы", "臀部", "", "Грубость 0: врач, учебник, полицейский отчёт. Одна ягодица — buttock. В быту — butt (1), грубее ass (2).", "粗俗度0：医生、课本、警方报告用。一边叫 buttock。平时说 butt（1），更粗的是 ass（2）。", 0],
          ["private parts", "интимные места; половые органы", "私处；隐私部位", "", "Грубость 0, самое удобное вежливое слово: подходит всем и везде. В шутку — privates.", "粗俗度0，最保险的礼貌说法：男女通用，什么场合都行。开玩笑可以说 privates。", 0, "set"],
        ],
        sents: [
          ["Don't be a pussy, just call her.", "Не ссы, просто позвони ей.|Не будь ссыклом, просто позвони ей.", "别 怂 ， 直接 给 她 打 电话 。"],
          ["This movie shows tits every five minutes.", "В этом фильме каждые пять минут показывают сиськи.|В этом фильме сиськи каждые пять минут.", "这 部 电影 每 五 分钟 就 露 一 次 奶子 。"],
          ["Clit is just short for clitoris.", "Clit — это просто сокращение от clitoris.", "clit 就是 clitoris 的 简称 。"],
          ["That dress shows too much cleavage for the office.", "Для офиса у этого платья слишком глубокое декольте.|У этого платья слишком глубокое декольте для офиса.", "这 条 裙子 露 太 多 乳沟 ， 不 适合 上班 穿 。"],
          ["The nurse gave me a shot in the buttock.", "Медсестра сделала мне укол в ягодицу.", "护士 在 我 的 臀部 打 了 一 针 。"],
          ["The hospital gown barely covered his private parts.", "Больничная рубашка едва прикрывала его интимные места.", "病号服 勉强 遮住 了 他 的 私处 。"],
        ],
        talk: [
          ["A", "What does pussy mean in this movie?", "Что значит pussy в этом фильме?", "这 部 电影 里 pussy 是 什么 意思 ？"],
          ["B", "Here it means a coward, but it's very rude.", "Здесь это «трус», но слово очень грубое.", "在 这里 是 “ 怂包 ” ， 不过 很 粗俗 。"],
          ["A", "So it has nothing to do with cats?", "То есть кошки тут ни при чём?", "所以 跟 猫 没有 关系 ？"],
          ["B", "Pussycat is about cats. Pussy alone is risky.", "Pussycat — это про кошек. А просто pussy — рискованно.", "pussycat 才 是 说 猫 。 单独 说 pussy 很 危险 。"],
        ],
        pick: [
          ["В боевике один солдат кричит другому: «Don't be a pussy!» Что он имеет в виду?", "动作片里一个士兵对另一个喊：“Don't be a pussy!” 他是什么意思？", "Don't be a coward!", ["Don't be so rude!", "Don't be so loud!"], "О человеке pussy = «трус, ссыкло». Мягкая замена — coward или chicken.", "用来说人时 pussy 是“胆小鬼、怂包”。温和的说法是 coward 或 chicken。"],
          ["Болит ягодица. Что скажешь врачу?", "屁股一边疼。你怎样跟医生说？", "I have a pain in my left buttock.", ["My left ass cheek hurts like hell.", "My boss is a pain in the ass."], "buttock — слово для врача. ass cheek — то же место, но грубо, а a pain in the ass — «заноза в заднице», о человеке.", "buttock 适合跟医生说。ass cheek 是同一部位，但很粗；a pain in the ass 是说人“烦死了”。"],
          ["Подруга просит честно оценить её блузку перед собеседованием: вырез слишком глубокий. Как сказать спокойно?", "朋友面试前让你评价她的上衣：领口太低。怎样平和地说？", "That top shows a lot of cleavage.", ["Your tits are falling out.", "That top shows a lot of patience."], "cleavage — нейтральное слово о вырезе. tits — грубо, а patience — «терпение», тут ни к чему.", "cleavage 是中性词，说领口低。tits 很粗俗，patience 是“耐心”，不沾边。"],
        ],
        fix: [
          ["He fell off his bike and bruised his left buttocks.", "buttocks", "buttock", "Только левая, то есть одна ягодица → buttock без -s.", "只有左边一侧，用单数 buttock，不加 -s。"],
        ],
        grammar: [
          ["Don't be such ___ pussy, the water is warm.", "a", ["an", "the"], "such + a + существительное; an — только перед гласным звуком.", "such + a + 名词；an 只用在元音前。"],
        ],
        para: [
          [["My grandmother named her new cat Pussy.", "On the very first evening, the cat ran out the door.", "So Grandma walked down our street, shouting its name.", "By the time I caught up with her, every neighbor was at the window."], "Сначала имя, потом побег, So — следствие побега, By the time… — финал.", "先起名字，再是猫跑了，So 引出结果，By the time… 是结尾。"],
        ],
      },
    ],
  },

  // ───────────────────────────── Unit 16 ─────────────────────────────
  {
    id: "sw16",
    field: "swear",
    level: "B1",
    icon: "🛏️",
    title: { en: "Sex: polite and rude", ru: "Секс: прилично и грубо", zh: "性：文明说法和粗话" },
    tip: {
      ru: "• Нейтрально — have sex, мягко — sleep with, нежно — make love. Все три с грубостью 0.\n• Грубо — screw, bang, shag (2) и fuck (3) = «трахать», «ебать».\n• Глагол fuck без предлога: fuck someone. А fuck with someone — «издеваться, связываться», это не про секс.\n• «Сперма» у врача — semen (жидкость) и sperm (клетки). cum и jizz — грубые (3).\n• come = «приходить» и «кончать». Обычно всё ясно из контекста: I'm coming! чаще всего «Уже иду!»\n• О беременности говори pregnant, а не knocked up («залетела»).",
      zh: "• 中性：have sex；委婉：sleep with；温柔：make love。三个粗俗度都是0。\n• 粗话：screw、bang、shag（2）和 fuck（3）=“干、操”。\n• 表示性关系时 fuck 后面不加介词：fuck someone。fuck with someone 是“耍人、惹人”，跟性无关。\n• 医生说 semen（精液）和 sperm（精子）。cum、jizz 是粗话（3）。\n• come 既是“来”，也是“高潮”。看语境就行：I'm coming! 多半是“马上来！”\n• 说怀孕用 pregnant，别用 knocked up（被搞大肚子）。",
    },
    lessons: [
      {
        id: "sw16l1",
        title: { en: "Neutral words", ru: "Нейтральные слова", zh: "中性说法" },
        words: [
          ["have sex", "заниматься сексом", "做爱；发生性关系", "", "Грубость 0, прямое и нейтральное: врач, новости, разговор супругов. Именно have, а не do или make.", "粗俗度0，直接而中性：医生、新闻、夫妻之间都用。动词用 have，不用 do 或 make。", 0, "set"],
          ["sleep with", "спать с кем-то; переспать", "和……上床；和……睡", "", "Грубость 0, мягкий намёк: He slept with her = переспал. Подходит для сплетен без грубости.", "粗俗度0，委婉说法：He slept with her = 他和她上床了。聊八卦时用它不粗俗。", 0, "pv"],
          ["make love", "заниматься любовью", "做爱（带感情）", "❤️", "Грубость 0, нежно и немного старомодно: песни, романы, влюблённые. Врач так не скажет, он скажет have sex.", "粗俗度0，温柔，有点老派：歌曲、小说、恋人之间。医生不会这么说，会说 have sex。", 0, "set"],
          ["orgasm", "оргазм", "性高潮", "", "Грубость 0: врач, психолог, журнал. have an orgasm. В разговоре — come (2).", "粗俗度0：医生、心理师、杂志用。搭配 have an orgasm。口语里说 come（2）。", 0],
          ["condom", "презерватив", "避孕套；安全套", "", "Грубость 0, так и спрашивай в аптеке. Сленг США — rubber (1), но в Британии rubber — ластик.", "粗俗度0，在药店就这么问。美国俚语叫 rubber（1），但在英国 rubber 是橡皮。", 0],
          ["birth control", "контрацепция; противозачаточные", "避孕；避孕药具", "💊", "Грубость 0. be on birth control = принимать противозачаточные. Врачи говорят и contraception.", "粗俗度0。be on birth control = 正在吃避孕药或采取避孕措施。医生也说 contraception。", 0, "set"],
        ],
        sents: [
          ["The doctor asked when they last had sex.", "Врач спросил, когда они в последний раз занимались сексом.|Врач спросила, когда они последний раз занимались сексом.", "医生 问 他们 上 一 次 性生活 是 什么 时候 。"],
          ["She found out he slept with his ex.", "Она узнала, что он переспал со своей бывшей.|Она узнала, что он переспал с бывшей.", "她 发现 他 跟 前女友 上床 了 。"],
          ["Make love, not war, said the hippies.", "Занимайтесь любовью, а не войной, говорили хиппи.", "嬉皮士 说 ： 要 做爱 ， 不要 作战 。"],
          ["Some antidepressants make it hard to have an orgasm.", "Из-за некоторых антидепрессантов трудно достичь оргазма.|Некоторые антидепрессанты мешают достичь оргазма.", "有些 抗抑郁药 会 让 人 很 难 达到 性高潮 。"],
          ["We need condoms and toothpaste from the pharmacy.", "Нам нужно купить в аптеке презервативы и зубную пасту.|Нам нужны презервативы и зубная паста из аптеки.", "我们 得 去 药店 买 避孕套 和 牙膏 。"],
          ["Which birth control has the fewest side effects?", "У каких противозачаточных меньше всего побочных эффектов?|Какие противозачаточные дают меньше всего побочных эффектов?", "哪 种 避孕 方式 副作用 最 少 ？"],
        ],
        talk: [
          ["A", "We don't want a baby yet. What can we do?", "Мы пока не хотим ребёнка. Что можно сделать?", "我们 暂时 不 想 要 孩子 。 有 什么 办法 ？"],
          ["B", "Condoms, the pill, or another kind of birth control.", "Презервативы, таблетки или другой вид контрацепции.", "避孕套 、 避孕药 ， 或者 别的 避孕 方式 。"],
          ["A", "Will the pill change my mood?", "Таблетки повлияют на моё настроение?", "避孕药 会 影响 我 的 情绪 吗 ？"],
          ["B", "It can. Tell me if you notice anything.", "Могут. Скажите мне, если что-то заметите.", "有 可能 。 发现 什么 变化 就 告诉 我 。"],
        ],
        pick: [
          ["Ты в американской аптеке и ищешь презервативы. Что спросить?", "你在美国的药店里找避孕套。怎样问？", "Excuse me, where are the condoms?", ["Excuse me, where are the condos?", "Excuse me, where are the condiments?"], "condoms — презервативы. condos — квартиры, condiments — кетчуп и горчица.", "condoms 是避孕套。condos 是公寓，condiments 是番茄酱、芥末之类的调料。"],
          ["Сплетня: он переспал с коллегой. Как сказать без грубости?", "八卦：他跟同事上床了。怎样说不粗俗？", "He slept with a coworker.", ["He fucked a coworker.", "He slept through a meeting."], "sleep with — мягко (0), fuck — грубо (3), sleep through — «проспать» (совещание).", "sleep with 委婉（0），fuck 粗俗（3），sleep through 是“睡过去”（错过会议）。"],
          ["Больно во время секса. Как сказать врачу?", "做爱时会疼。怎样跟医生说？", "It hurts when we have sex.", ["It hurts when we bang.", "It hurts when we argue."], "have sex — нормальное слово для врача. bang — «трахаться» (2), argue — «ссориться».", "跟医生说 have sex 很正常。bang 是粗话（2），argue 是“吵架”。"],
        ],
        fix: [
          ["They did sex for the first time on their honeymoon.", "did", "had", "С sex работает глагол have: have sex, had sex.", "sex 搭配动词 have：have sex，过去式 had sex。"],
        ],
        grammar: [
          ["She has been ___ birth control since college.", "on", ["in", "at"], "be on + лекарство = «принимать»: on birth control, on antibiotics.", "be on + 药物 =“在服用”：on birth control、on antibiotics。"],
        ],
        para: [
          [["Dan went to the pharmacy to buy condoms.", "At the counter, he saw his mother-in-law in line.", "He panicked and grabbed some cough drops instead.", "That evening, she called to ask how his cough was."], "Цель → встреча → паника из-за встречи (instead) → звонок про кашель.", "目的 → 碰见岳母 → 因此慌了（instead）→ 岳母来电问咳嗽。"],
        ],
      },
      {
        id: "sw16l2",
        title: { en: "Rude verbs for sex", ru: "Грубо: трахать и компания", zh: "粗话：“干、操”一家" },
        words: [
          ["bang", "трахать; трахаться", "干；上（某人）", "", "Грубость 2: мужские разговоры, комедии. Прилично — sleep with. Обычное bang — «бах!», удар.", "粗俗度2：男人闲聊、喜剧里常见。文明说法是 sleep with。平常 bang 是“砰”的一声。", 2],
          ["shag", "трахать; трахаться (брит.)", "上床；打炮（英式）", "", "Британское, грубость 2, чуть веселее, чем fuck. В США shag — ковёр с длинным ворсом или стрижка. Прилично — sleep with.", "英式，粗俗度2，比 fuck 轻松一些。在美国 shag 是长毛地毯或一种发型。文明说法是 sleep with。", 2],
          ["screw someone", "трахать кого-то; кинуть, надуть", "睡某人；坑某人", "", "Грубость 2 о сексе. Второе значение — «обмануть», чаще screw someone over (1). Прилично — sleep with; cheat.", "说性关系时粗俗度2。另一个意思是“坑人”，多说 screw someone over（1）。文明说法分别是 sleep with 和 cheat。", 2],
          ["fuck someone", "ебать, трахать кого-то", "操；肏；干（某人）", "", "Грубость 3, самое прямое и грубое. Без предлога: fuck someone. Для сравнения: have sex with — нейтрально, sleep with — мягко.", "粗俗度3，最直接、最粗。不加介词：fuck someone。对比：have sex with 中性，sleep with 委婉。", 3],
          ["quickie", "быстрый секс; перепихон", "速战速决的一炮；快速了事", "⏱️", "Грубость 1, игриво, между своими. Бывает и невинно: a quickie divorce — быстрый развод. В официальной речи — quick.", "粗俗度1，俏皮，熟人之间说。也有无害用法：a quickie divorce 是“闪电离婚”。正式场合说 quick。", 1],
          ["knock someone up", "обрюхатить; сделать ребёнка", "把……肚子搞大", "🤰", "Грубость 2, о незапланированной беременности; get knocked up — «залететь». Прилично — get someone pregnant, she's pregnant.", "粗俗度2，指意外怀孕；get knocked up 是“被搞大肚子”。文明说法：get someone pregnant、she's pregnant。", 2, "pv"],
        ],
        sents: [
          ["Everyone at work thinks those two are banging.", "Все на работе думают, что эти двое трахаются.", "公司 里 人人 都 觉得 那 两 个 人 有 一 腿 。|公司 里 人人 都 觉得 那 两 个 人 在 搞 。"],
          ["Apparently, he shagged his ex last summer.", "Говорят, прошлым летом он трахнул свою бывшую.|Говорят, он трахнул свою бывшую прошлым летом.", "听说 他 去年 夏天 跟 前女友 上床 了 。"],
          ["The tabloids say the mayor was screwing his driver.", "Жёлтая пресса пишет, что мэр трахал свою водительницу.|Таблоиды пишут, что мэр трахал свою водительницу.", "小报 说 市长 睡 了 他 的 女 司机 。"],
          ["His wife screamed, \"Did you fuck her?\"", "Его жена заорала: «Ты её трахал?»|Его жена закричала: «Ты её трахнул?»", "他 老婆 大喊 ： “ 你 是不是 操 了 她 ？ ”"],
          ["They got a quickie divorce in Las Vegas.", "Они по-быстрому развелись в Лас-Вегасе.|Они быстренько развелись в Лас-Вегасе.", "他们 在 拉斯维加斯 闪电 离婚 了 。"],
          ["He knocked up his girlfriend and then proposed.", "Он обрюхатил свою девушку, а потом сделал предложение.|Он обрюхатил девушку, а потом сделал ей предложение.", "他 把 女朋友 肚子 搞 大 了 ， 然后 才 求婚 。"],
        ],
        talk: [
          ["A", "Kim says she got knocked up. Who hit her?", "Ким говорит, что она knocked up. Кто её ударил?", "Kim 说 她 被 knocked up 了 。 谁 打 她 了 ？"],
          ["B", "Nobody! It means she's pregnant.", "Никто! Это значит, что она беременна.", "没 人 打 她 ！ 意思 是 她 怀孕 了 。"],
          ["A", "Oh. So she doesn't need this bag of ice?", "А-а. Значит, этот пакет со льдом ей не нужен?", "哦 。 那 她 不 需要 这 袋 冰块 了 ？"],
          ["B", "No. And please just say pregnant.", "Нет. И говори, пожалуйста, просто pregnant.", "不 需要 。 还有 ， 你 就 说 pregnant 吧 。"],
        ],
        pick: [
          ["Коллега ждёт ребёнка. Как сказать об этом в офисе?", "女同事怀孕了。在办公室怎样说？", "Did you hear? Kim is pregnant!", ["Did you hear? Kim got knocked up!", "Did you hear? Kim got knocked out!"], "pregnant — нейтрально. knocked up — «залетела» (2), knocked out — «её вырубили».", "pregnant 是中性词。knocked up 是“被搞大肚子”（2），knocked out 是“被打晕”。"],
          ["Какое выражение со смыслом «переспать» самое мягкое?", "表示“上床”，哪个说法最委婉？", "sleep with someone", ["bang someone", "fuck someone"], "sleep with — мягкий намёк (0), bang — «трахать» (2), fuck — «ебать» (3).", "sleep with 委婉（0），bang 是粗话（2），fuck 最粗（3）。"],
          ["Продавец в Техасе говорит: «This is a shag carpet». Что он продаёт?", "得州的店员说：“This is a shag carpet.” 他卖的是什么？", "a carpet with long, soft threads", ["a carpet with rude pictures", "a carpet from a cheap hotel"], "В США shag carpet — просто ковёр с длинным ворсом. «Трахаться» — британское значение.", "在美国 shag carpet 就是长毛地毯。“上床”是英式意思。"],
        ],
        fix: [
          ["Everybody says they are banging each others.", "others", "other", "each other всегда без -s.", "each other 后面永远不加 -s。"],
        ],
        grammar: [
          ["In the film, she gets ___ up by a famous musician.", "knocked", ["knock", "knocking"], "get + третья форма: get knocked up = «залететь».", "get + 过去分词：get knocked up =“被搞大肚子”。"],
        ],
      },
      {
        id: "sw16l3",
        title: { en: "Semen, sperm, cum, come", ru: "Сперма и «кончить»", zh: "精液和“高潮”" },
        words: [
          ["semen", "сперма (жидкость); семенная жидкость", "精液", "", "Грубость 0, слово врача: semen sample — анализ спермы. Звучит как seaman («моряк»). Грубо — cum (3).", "粗俗度0，医生用的词：semen sample 是精液样本。发音和 seaman（水手）一样。粗话是 cum（3）。", 0],
          ["sperm", "сперматозоид(ы); сперма", "精子；精液", "", "Грубость 0: клетки, а в быту и вся жидкость. Множественное обычно тоже sperm: millions of sperm.", "粗俗度0：指精子，日常也指精液。复数通常还是 sperm：millions of sperm。", 0],
          ["cum", "сперма, конча; кончать", "精液（粗话）；射；高潮", "", "Грубость 3: порно, пошлые шутки, интимная переписка. Так пишут come в сексуальном смысле. Врачу — semen.", "粗俗度3：色情片、黄色笑话、私密聊天里用，是 come 表示性高潮时的写法。跟医生说 semen。", 3],
          ["come", "кончать, кончить; (обычно) приходить", "高潮；射；（平常）来", "", "Обычный глагол «приходить» (0). О сексе — «кончить», грубость 2, между близкими. Врачу — have an orgasm, ejaculate.", "平常是“来”（0）。说性时是“高潮、射”，粗俗度2，伴侣之间说。跟医生说 have an orgasm、ejaculate。", 2],
          ["jizz", "малафья; конча", "精液（粗俗俚语）", "", "Грубость 3: шутки взрослых парней, комедии. Женщине или врачу так не говорят. Прилично — semen.", "粗俗度3：男人之间的黄色笑话、喜剧片。别对女士或医生说。文明说法是 semen。", 3],
          ["jerk off", "дрочить", "打飞机；撸管", "", "Американское, грубость 2: мужские шутки, стендап. Врачу — masturbate (0). a jerk-off — «придурок».", "美式，粗俗度2：男人开玩笑、脱口秀。跟医生说 masturbate（0）。a jerk-off 是“混蛋、废物”。", 2, "pv"],
        ],
        sents: [
          ["Please bring the semen sample within one hour.", "Пожалуйста, принесите образец спермы в течение часа.", "请 在 一 小时 内 把 精液 样本 送 来 。"],
          ["The test showed a low sperm count.", "Анализ показал низкое количество сперматозоидов.|Анализ показал мало сперматозоидов.", "检查 结果 显示 精子 数量 偏 低 。"],
          ["They always bleep the word cum on TV.", "Слово cum на телевидении всегда запикивают.|По телевизору слово cum всегда запикивают.", "电视 上 总是 把 cum 这个 词 消音 。"],
          ["Relax, \"I'm coming\" usually just means \"on my way.\"", "Спокойно, «I'm coming» обычно значит просто «уже иду».", "别 紧张 ， “ I'm coming ” 一般 就是 “ 马上 到 ” 的 意思 。"],
          ["That's yogurt on my shirt, not jizz!|That is yogurt on my shirt, not jizz!", "У меня на рубашке йогурт, а не конча!|Это йогурт у меня на рубашке, а не конча!", "我 衬衫 上 是 酸奶 ， 不 是 那 玩意儿 ！"],
          ["The comedian told a long joke about jerking off.", "Комик рассказал длинную шутку про дрочку.|Комик рассказал длинный анекдот про дрочку.", "那个 喜剧演员 讲 了 一 个 关于 打飞机 的 长 段子 。"],
        ],
        talk: [
          ["A", "The form says \"semen sample.\" What's semen?", "В бланке написано «semen sample». Что такое semen?", "表格 上 写 着 “ semen sample ” 。 semen 是 什么 ？"],
          ["B", "It's the medical word for cum.", "Это медицинское слово вместо cum.", "就是 cum 的 医学 说法 。"],
          ["A", "Got it. So I shouldn't write cum here?", "Понял. Значит, писать здесь cum не надо?", "明白 了 。 那 我 不 该 在 这里 写 cum ？"],
          ["B", "Please don't. A nurse will read it.", "Пожалуйста, не надо. Это прочтёт медсестра.", "千万 别 。 护士 会 看 的 。"],
        ],
        pick: [
          ["Клиника просит мужчину сдать сперму на анализ. Что напишет медсестра?", "诊所需要男病人提供精液样本。护士会怎么写？", "We need a semen sample.", ["We need a jizz sample.", "We need a seaman today."], "semen — медицинское слово. jizz — грубый сленг (3), а seaman звучит так же, но это моряк.", "semen 是医学用语。jizz 是粗俗俚语（3）。seaman 发音一样，但意思是水手。"],
          ["Жена пишет: «Ужин готов!» Как ответить «Уже иду»?", "老婆发消息：“吃饭啦！” 怎样回“马上来”？", "I'm coming!", ["I'm cumming!", "I'm becoming!"], "«Иду» пишется coming. cumming — только «кончаю», а become — «становиться».", "“马上来”写 coming。cumming 只表示“要射了”，become 是“变成”。"],
          ["Врач спрашивает о мастурбации. Как ответить нормальным словом?", "医生问到自慰的情况。怎样用正常的词回答？", "I masturbate about once a week.", ["I jerk off about once a week.", "I act like a jerk once a week."], "masturbate — нейтрально, jerk off — «дрочить» (2), act like a jerk — «вести себя как козёл».", "masturbate 是中性词，jerk off 是粗话（2），act like a jerk 是“像个混蛋一样”。"],
        ],
        fix: [
          ["My husband always cums home late on Fridays.", "cums", "comes", "«Приходит домой» — comes home. cum бывает только про секс.", "“回家”是 comes home。cum 只用于性方面。"],
        ],
        grammar: [
          ["Millions of sperm ___ in a single drop.", "are", ["is", "be"], "Millions of… — множественное число, хотя у sperm нет -s.", "Millions of… 是复数，虽然 sperm 不加 -s。"],
        ],
      },
    ],
  },

  // ───────────────────────────── Unit 17 ─────────────────────────────
  {
    id: "sw17",
    field: "swear",
    level: "B2",
    icon: "🚫",
    title: { en: "Insults to understand, not to use", ru: "Оскорбления: понимать, но не говорить", zh: "听得懂就好，千万别说" },
    tip: {
      ru: "• Этот раздел — чтобы понимать кино, драку на парковке и новости. Самому говорить это незачем.\n• suck my dick и cocksucker — не про секс, а злость: «отсоси», «мудак» (3).\n• sucker безобиден: «лох», «леденец» или I'm a sucker for… — «обожаю…».\n• slut, whore, ho, skank (3) бьют по женщине. Стыдить за секс и одежду — slut-shame.\n• Нейтральные слова: gay, lesbian, sex worker, oral sex.\n• faggot и fag — слёрс (slur, оскорбление целой группы людей), грубость 5. Только узнавать, никогда не произносить: могут уволить или ударить. Есть слёрс и против других групп; их тоже не говорят, даже в шутку.",
      zh: "• 这一单元是为了听懂电影、停车场吵架和新闻。自己没必要说。\n• suck my dick 和 cocksucker 跟性关系不大，是在发火骂人（3）。\n• sucker 无伤大雅：“冤大头”、“棒棒糖”，I'm a sucker for… 是“我最喜欢……”。\n• slut、whore、ho、skank（3）专门攻击女性。拿私生活和穿着羞辱人叫 slut-shame。\n• 中性词：gay、lesbian、sex worker、oral sex。\n• faggot 和 fag 是歧视性蔑称（5）。只要认得，绝不要说：可能丢工作、挨打。针对其他群体的蔑称同样不能说，开玩笑也不行。",
    },
    lessons: [
      {
        id: "sw17l1",
        title: { en: "From blow job to sucker", ru: "От минета до лоха", zh: "从“口交”到“冤大头”" },
        words: [
          ["blow job", "минет", "口交（对男性；俗称“吹箫”）", "", "Грубость 2: разговоры друзей, кино, шутки. Врачу и в статье — oral sex (0).", "粗俗度2：朋友闲聊、电影、笑话里用。看医生、写文章说 oral sex（0）。", 2],
          ["suck someone off", "отсосать кому-то", "给某人口交（很粗）", "", "Грубость 3: прямо и грубо, мужская похвальба, порно. Нейтрально — have oral sex.", "粗俗度3：非常直白，男人吹牛、色情片里用。中性说法是 have oral sex。", 3, "pv"],
          ["go down on", "ласкать кого-то ртом (делать куни или минет)", "给……口交（较委婉）", "", "Грубость 2, но мягче остальных: песни, сериалы, разговор подруг. Без on это просто «спускаться»: go down the stairs. Врачу — oral sex.", "粗俗度2，但比别的说法委婉：歌词、美剧、闺蜜聊天。没有 on 时只是“下去”：go down the stairs。跟医生说 oral sex。", 2, "pv"],
          ["suck my dick", "отсоси!; пошёл на хуй", "去你妈的；吃屎去吧（字面：舔我的屌）", "", "Грубость 3: злой ответ в ссоре, не приглашение. Может кончиться дракой. Мягче — get lost (1).", "粗俗度3：吵架时的狠话，不是真的邀请，可能引发打架。温和些说 get lost（1）。", 3, "set"],
          ["cocksucker", "хуесос; мудак", "王八蛋；傻屌", "", "Грубость 3: злое ругательство мужчине, с гомофобным корнем. Самому не говорить. Мягче — jerk (1).", "粗俗度3：恶狠狠骂男人的话，来源带有恐同色彩。自己别说。温和些说 jerk（1）。", 3],
          ["sucker", "лох, простак; леденец", "冤大头；棒棒糖", "🍭", "Грубость 1 о человеке, леденец — 0. a sucker for = «питаю слабость к…». Мягче — easy to fool.", "说人时粗俗度1，指棒棒糖时是0。a sucker for =“对……毫无抵抗力”。更温和：easy to fool。", 1],
        ],
        sents: [
          ["There's a cocktail called a Blow Job.|There is a cocktail called a Blow Job.", "Есть коктейль под названием «Минет».|Существует коктейль под названием «Минет».", "有 一 款 鸡尾酒 名字 就 叫 “ 口交 ” 。"],
          ["He was suspended for joking about getting sucked off.", "Его отстранили от работы за шутку о том, как ему отсосали.", "他 因为 开 口交 的 玩笑 被 停职 了 。"],
          ["That whole song is about going down on someone.", "Вся эта песня — про оральный секс.|Вся эта песня про оральный секс.", "那 首 歌 从头到尾 说 的 都 是 口交 。"],
          ["He told the referee to suck his dick.", "Он сказал судье, чтобы тот отсосал.|Он сказал судье отсосать.", "他 骂 裁判 ， 让 他 去 舔 屌 。"],
          ["The driver called me a cocksucker and sped off.", "Водитель обозвал меня хуесосом и умчался.", "那个 司机 骂 我 王八蛋 ， 然后 开车 跑 了 。"],
          ["I'm a sucker for cheap plane tickets.|I am a sucker for cheap plane tickets.", "Не могу устоять перед дешёвыми авиабилетами.|Я не могу устоять перед дешёвыми авиабилетами.", "我 对 便宜 机票 毫无 抵抗力 。"],
        ],
        talk: [
          ["A", "A guy in a truck just yelled, \"Suck my dick!\"", "Мужик в пикапе только что крикнул: «Отсоси!»", "刚才 有 个 开 皮卡 的 冲 我 喊 “ Suck my dick ！ ”"],
          ["B", "Charming. What did you do?", "Очаровательно. А ты что?", "真 有 素质 。 你 怎么 做 的 ？"],
          ["A", "I smiled and waved. He looked confused.", "Улыбнулась и помахала. Он растерялся.", "我 笑 着 挥 了 挥 手 。 他 一 脸 懵 。"],
          ["B", "Perfect. Never fight with people in traffic.", "Идеально. Никогда не ругайся на дороге.", "太 棒 了 。 千万 别 在 路 上 跟 人 吵架 。"],
        ],
        pick: [
          ["Ты спрашиваешь врача, передаётся ли болезнь при минете. Какая фраза подходит?", "你想问医生这种病会不会通过口交传染。哪句合适？", "Can I catch this from oral sex?", ["Can I catch this from a blow job?", "Can I catch this from a sucker?"], "oral sex — нейтрально (0), blow job — грубовато (2), а sucker — леденец или лох.", "oral sex 是中性词（0），blow job 粗俗（2），sucker 是棒棒糖或冤大头。"],
          ["Друг купил «Ролекс» за двадцать долларов. Как по-дружески сказать «Ну ты и лох»?", "朋友花二十美元买了块“劳力士”。怎样善意地笑他是冤大头？", "You're such a sucker!", ["You're such a cocksucker!", "You're such a snob!"], "sucker — «простак» (1). cocksucker — тяжёлое оскорбление (3), snob — «сноб».", "sucker 是“冤大头”（1）。cocksucker 是很重的辱骂（3），snob 是“势利眼”。"],
          ["В ссоре тебе крикнули «Suck my dick!» Что это значит?", "吵架时有人冲你喊“Suck my dick!” 这是什么意思？", "It's a crude way to say \"get lost.\"", ["It's a real invitation to a date.", "It's a crude way to say \"well done.\""], "Это злость, а не приглашение: «отсоси», «иди на хуй». Лучший ответ — уйти.", "这是发火骂人，不是邀请，相当于“滚你妈的”。最好的回应是走开。"],
        ],
        fix: [
          ["As they say, there's a sucker born every minutes.", "minutes", "minute", "every + единственное число. Поговорка: «Лохов на наш век хватит».", "every 后面用单数。这句俗语的意思是“世上永远不缺冤大头”。"],
        ],
        grammar: [
          ["My wife is a sucker ___ sad movies.", "for", ["of", "to"], "a sucker for something = «не может устоять перед чем-то».", "a sucker for something =“对某物毫无抵抗力”。"],
        ],
        para: [
          [["A man at a gas station offered me a laptop for fifty dollars.", "I felt very smart and paid him in cash.", "At home, I opened the box and found two bricks.", "Since then, my wife has called me a sucker every single day."], "Предложение → оплата → открытие коробки дома → Since then подводит итог.", "对方推销 → 付钱 → 回家开箱 → Since then 总结后果。"],
        ],
      },
      {
        id: "sw17l2",
        title: { en: "Insults aimed at women", ru: "Оскорбления про «лёгкое поведение»", zh: "“荡妇”一类的侮辱" },
        words: [
          ["slut", "шлюха; потаскуха", "荡妇；骚货", "", "Грубость 3: оскорбляет женщину за секс или одежду. Некоторые подруги шутят так между собой, но ты не повторяй. Спокойно: she dates a lot.", "粗俗度3：拿私生活或穿着侮辱女性。有些闺蜜之间会这样开玩笑，你别学。平和的说法：she dates a lot。", 3],
          ["whore", "шлюха, блядь; (устар.) проститутка", "婊子；（旧）妓女", "", "Грубость 3. Читается «хор», w не слышно. О профессии нейтрально — sex worker.", "粗俗度3。读作 /hɔːr/，w 不发音。说职业时中性词是 sex worker。", 3],
          ["ho", "шалава", "婊子；骚货", "", "Грубость 3: рэп и уличный сленг, от whore; множественное — hoes. Не путай с hoe — «тяпка». Замена — просто woman.", "粗俗度3：说唱和街头俚语，来自 whore；复数 hoes。hoe 本身是“锄头”。正常说法就是 woman。", 3],
          ["skank", "грязная шалава; потасканная девка", "脏兮兮的骚货；烂女人", "", "Грубость 3: «распутная и неопрятная», злые сплетни. Замены нет: лучше промолчать или сказать I don't like her.", "粗俗度3：意思是“又浪又邋遢”，恶意八卦时说。最好别说，换成 I don't like her。", 3],
          ["man-whore", "кобель; блядун", "种马；到处睡的渣男", "", "Грубость 2: о мужчине, который спит со всеми; часто полушутя. Мягче — player, womanizer (0–1).", "粗俗度2：说到处跟人上床的男人，常半开玩笑。更温和：player、womanizer（0到1）。", 2],
          ["slut-shame", "стыдить (женщину) за секс или одежду", "荡妇羞辱（拿私生活、穿着羞辱人）", "", "Грубость 1: внутри грубое слово, но сам термин обычен в СМИ и спорах. Нейтрально — shame someone for their sex life.", "粗俗度1：里面有个粗词，但这个说法在媒体和讨论中很常见。中性：shame someone for their sex life。", 1],
        ],
        sents: [
          ["He called her a slut, so she dumped him.", "Он обозвал её шлюхой, и она его бросила.|Он назвал её шлюхой, поэтому она его бросила.", "他 骂 她 荡妇 ， 她 就 把 他 甩 了 。"],
          ["Never call a woman a whore, even in anger.", "Никогда не называй женщину шлюхой, даже в гневе.|Никогда не называй женщину блядью, даже со злости.", "永远 别 骂 女人 婊子 ， 生气 时 也 不 行 。"],
          ["This rapper says ho in every other line.", "Этот рэпер через строчку говорит ho.|Этот рэпер говорит ho через строчку.", "这个 说唱歌手 每 隔 一 句 就 说 一 次 ho 。"],
          ["She called her ex's new girlfriend a skank.", "Она обозвала новую девушку своего бывшего шалавой.|Она назвала новую девушку бывшего грязной шалавой.", "她 骂 前男友 的 新 女朋友 是 骚货 。"],
          ["My cousin was a man-whore before he met Lisa.", "Мой двоюродный брат был тем ещё кобелём, пока не встретил Лизу.|До встречи с Лизой мой двоюродный брат был тем ещё кобелём.", "我 表哥 遇到 Lisa 之前 是 个 到处 睡 的 渣男 。"],
          ["Reporters slut-shamed the singer because of her past.", "Журналисты стыдили певицу за её прошлое.|Репортёры стыдили певицу за её прошлое.", "记者 拿 那 位 女 歌手 的 过去 羞辱 她 。"],
        ],
        talk: [
          ["A", "My uncle called that actress a whore for her dress.", "Мой дядя назвал ту актрису шлюхой из-за платья.", "我 叔叔 因为 那 位 女 演员 的 裙子 骂 她 婊子 。"],
          ["B", "Wow. That's plain slut-shaming.", "Ого. Это самый настоящий слат-шейминг.", "哇 。 这 就是 赤裸裸 的 荡妇羞辱 。"],
          ["A", "I told him so. He said it was a joke.", "Я ему так и сказала. А он: это шутка.", "我 也 这么 说 他 。 他 说 只是 开玩笑 。"],
          ["B", "Next time, ask him to explain the joke.", "В следующий раз попроси его объяснить шутку.", "下次 让 他 解释 一下 笑点 在 哪儿 。"],
        ],
        pick: [
          ["Кто-то ругает твою подругу за короткую юбку. Как спокойно заступиться?", "有人因为短裙说你朋友的坏话。怎样冷静地替她说话？", "What she wears is her business.", ["She's a slut, but she's nice.", "She does look like a skank."], "Первая фраза защищает. Две другие повторяют оскорбление (3), даже если сказаны «по-доброму».", "第一句是在维护她。另外两句都在重复侮辱（3），语气再“善意”也一样。"],
          ["Ты пишешь статью о проститутках. Какое слово нейтральное?", "你在写关于性工作者的文章。哪个词是中性的？", "sex worker", ["whore", "skank"], "sex worker — нейтрально, о профессии. whore и skank — оскорбления (3).", "sex worker 是中性词，指职业。whore 和 skank 都是侮辱（3）。"],
          ["Приятель спит со всеми подряд. Как грубовато сказать «он тот ещё кобель»?", "哥们儿到处跟人上床。怎样粗一点地说“他就是个种马”？", "He's a total man-whore.", ["He's a total gentleman.", "He's in his man cave."], "man-whore — «кобель» (2). gentleman — наоборот, а man cave — мужская берлога дома.", "man-whore 是“种马”（2）。gentleman 正好相反，man cave 是家里的“男人窝”。"],
        ],
        fix: [
          ["Please stop slut-shame your own sister.", "slut-shame", "slut-shaming", "stop + глагол на -ing = «перестать что-то делать».", "stop + 动词 -ing =“停止做某事”。"],
        ],
        grammar: [
          ["She was slut-shamed ___ wearing a short skirt.", "for", ["of", "to"], "shame someone for + -ing = «стыдить за что-то».", "shame someone for + -ing =“因为某事羞辱某人”。"],
        ],
      },
      {
        id: "sw17l3",
        title: { en: "Slurs: recognize, never repeat", ru: "Слёрс: узнавать, не повторять", zh: "歧视性蔑称：认得，但绝不说" },
        words: [
          ["gay", "гей; гомосексуальный", "同性恋（的）；男同性恋（的）", "🏳️‍🌈", "Грубость 0, нормальное нейтральное слово, лучше как прилагательное: he's gay. А That's so gay в смысле «отстой» — обидно, так не говори.", "粗俗度0，正常的中性词，最好当形容词：he's gay。但用 That's so gay 表示“真烂”很冒犯，别说。", 0],
          ["lesbian", "лесбиянка; лесбийский", "女同性恋（的）", "", "Грубость 0, нейтрально. Многие говорят о себе и просто gay: she's gay.", "粗俗度0，中性词。很多人也直接说自己 gay：she's gay。", 0],
          ["slur", "оскорбительное слово о группе людей", "（针对某一群体的）侮辱性蔑称", "", "Само слово slur нейтральное, грубость 0. Так называют слова ненависти к народу, расе, ориентации. slur your words — говорить невнятно.", "slur 这个词本身是中性的，粗俗度0。指针对种族、民族、性取向的仇恨词。slur your words 是“口齿不清”。", 0],
          ["faggot", "пидорас; пидор", "死基佬；死同性恋（极度侮辱）", "", "Грубость 5, слёрс. Только узнавать, никогда не говорить, даже в шутку: можно потерять работу или получить драку. Нейтральное слово — gay.", "粗俗度5，歧视性蔑称。只要认得，绝对不要说，开玩笑也不行：可能丢工作、引发打架。中性词是 gay。", 5],
          ["fag", "пидор; (брит.) сигарета", "死基佬（蔑称）；（英式）香烟", "", "Грубость 5 в США: сокращение от faggot, никогда не говорить. В Британии fag — ещё и сигарета (0), но в Америке скажи cigarette. О человеке — gay.", "在美国粗俗度5：faggot 的简称，绝对不要说。英国人也用 fag 指香烟（0），但在美国请说 cigarette。说人用 gay。", 5],
          ["homophobic", "гомофобный", "恐同的；歧视同性恋的", "", "Грубость 0, нейтральный термин: homophobic joke, comment. Существительное — homophobia.", "粗俗度0，中性词：homophobic joke、homophobic comment。名词是 homophobia。", 0],
        ],
        sents: [
          ["My boss is gay, and his husband is a chef.", "Мой начальник — гей, а его муж — повар.", "我 老板 是 同性恋 ， 他 丈夫 是 厨师 。"],
          ["A lesbian couple with three dogs lives upstairs.", "Над нами живёт лесбийская пара с тремя собаками.|Наверху живёт лесбийская пара с тремя собаками.", "楼上 住 着 一 对 女同性恋 ， 养 了 三 条 狗 。"],
          ["He shouted a slur, so the bar threw him out.", "Он выкрикнул оскорбление, и его вышвырнули из бара.", "他 喊 了 一 句 歧视性 的 脏话 ， 被 酒吧 赶 了 出去 。"],
          ["He got fired for calling a coworker a faggot.", "Его уволили за то, что он назвал коллегу пидорасом.|Его уволили за то, что он обозвал коллегу пидорасом.", "他 因为 骂 同事 “ 死基佬 ” 被 开除 了 。"],
          ["In London, a fag can simply be a cigarette.", "В Лондоне fag может быть просто сигаретой.", "在 伦敦 ， fag 可能 只是 香烟 的 意思 。"],
          ["The senator apologized for his homophobic comment.", "Сенатор извинился за своё гомофобное высказывание.|Сенатор извинился за гомофобный комментарий.", "那 位 参议员 为 自己 的 恐同 言论 道歉 了 。"],
        ],
        talk: [
          ["A", "Some fan yelled \"faggot\" at the goalkeeper.", "Какой-то болельщик крикнул вратарю «faggot».", "有 个 球迷 冲 守门员 喊 “ faggot ” 。"],
          ["B", "That's a slur. Did security do anything?", "Это слёрс. Охрана что-нибудь сделала?", "这 是 歧视性 蔑称 。 保安 管 了 吗 ？"],
          ["A", "Yes, they threw him out in two minutes.", "Да, его вывели через две минуты.", "管 了 ， 两 分钟 就 把 他 赶 出去 了 。"],
          ["B", "Good. Homophobic fans should stay home.", "Правильно. Гомофобным болельщикам лучше сидеть дома.", "做 得 好 。 恐同 的 球迷 就 该 待 在 家里 。"],
        ],
        pick: [
          ["Коллега сам рассказывает о своём муже. Каким словом нейтрально сказать о его ориентации?", "男同事自己常提起他的丈夫。怎样中性地说他的性取向？", "He's gay.", ["He's a fag.", "He's homophobic."], "gay — нейтрально (0). fag — слёрс (5), а homophobic — тот, кто не любит геев.", "gay 是中性词（0）。fag 是蔑称（5），homophobic 是指歧视同性恋的人。"],
          ["Лондонец спрашивает прохожего: «Can I bum a fag?» Чего он хочет?", "伦敦人问路人：“Can I bum a fag?” 他想要什么？", "He wants a cigarette.", ["He wants directions.", "He wants a fight."], "По-британски fag — сигарета, bum — «стрельнуть». В США так не говори: там это слёрс.", "英式英语里 fag 是香烟，bum 是“蹭、讨”。在美国别这么说，那是蔑称。"],
          ["При тебе знакомый сказал faggot. Как спокойно его остановить?", "熟人当着你的面说了 faggot。怎样冷静地制止他？", "That's a slur. Please don't use it.", ["That's a mild word. Don't worry.", "That's a compliment. Thank you."], "Это слёрс (5): не мягкое слово и не комплимент. Коротко и спокойно — лучший ответ.", "这是蔑称（5），不是温和的词，更不是夸奖。简短冷静地回应最好。"],
        ],
        fix: [
          ["My brother came out like gay at thirty.", "like", "as", "come out as gay = «открыто сказать, что ты гей»: только as.", "come out as gay =“出柜”，固定用 as。"],
          ["The host apologized of his homophobic joke.", "of", "for", "apologize for something — «извиниться за что-то».", "apologize for something =“为某事道歉”。"],
        ],
      },
    ],
  },

  // ───────────────────────────── Unit 18 ─────────────────────────────
  {
    id: "sw18",
    field: "swear",
    level: "B2",
    icon: "🤯",
    title: { en: "Went crazy, crashed, fed up", ru: "Ёбнулся, грохнулся, достало", zh: "疯了、摔了、受够了" },
    tip: {
      ru: "• Русское «ёбнулся» — это два разных английских: «сошёл с ума» (lose your mind) и «упал» (wipe out, bust your ass).\n• Без мата: Are you out of your mind? С матом: …out of your fucking mind? (3).\n• «Заебал» = I'm sick of your shit (2). Прилично: I'm tired of this.\n• «Пиздец» = We're fucked (нам конец) или That's fucked up (это жесть).\n• «Охуеть!» от восторга = It blew my mind (0) — можно говорить где угодно.\n• psycho, nutjob и wacko обидны для людей с психическими болезнями: на работе не говори.",
      zh: "• 英语里“疯了”和“摔了”是两回事：lose your mind 是疯了，wipe out、bust your ass 是摔了。\n• 不带脏字：Are you out of your mind? 带脏字：…out of your fucking mind?（3）。\n• “受够你了”= I'm sick of your shit（2）。文明说法：I'm tired of this。\n• “完蛋了”= We're fucked；“太操蛋了”= That's fucked up。\n• “太震撼了”= It blew my mind（0），什么场合都能说。\n• psycho、nutjob、wacko 会伤害有精神疾病的人，工作中别说。",
    },
    lessons: [
      {
        id: "sw18l1",
        title: { en: "Are you out of your mind?", ru: "Ты что, ёбнулся?", zh: "你疯了吧？" },
        words: [
          ["lose your mind", "сойти с ума; свихнуться, ёбнуться", "疯了；抓狂", "🤯", "Грубость 0, говорят все: Have you lost your mind? — «Ты с ума сошёл?» Грубее — lose your shit (2).", "粗俗度0，谁都能说：Have you lost your mind? =“你疯了吗？”更粗的说法是 lose your shit（2）。", 0, "set"],
          ["out of your fucking mind", "ёбнулся; охуел", "他妈的疯了", "", "Грубость 3: злость или шок, только с очень близкими. Убери fucking — и станет прилично: out of your mind (0).", "粗俗度3：愤怒或震惊时说，只跟很熟的人。去掉 fucking 就文明了：out of your mind（0）。", 3, "set"],
          ["nutjob", "псих; ненормальный", "神经病；疯子", "", "Грубость 1: о странном или опасном человеке, за глаза. В лицо обидно. Мягче — a strange person.", "粗俗度1：背后说奇怪或危险的人。当面说很伤人。更温和：a strange person。", 1],
          ["wacko", "чокнутый; чудик", "疯疯癫癫的（人）；怪人", "🤪", "Грубость 1, американское, скорее смешное: чудак со странными идеями. Мягче — eccentric.", "粗俗度1，美式，偏搞笑：想法古怪的人。更温和：eccentric。", 1],
          ["have a screw loose", "винтика не хватает; не все дома", "脑子缺根弦", "🔩", "Грубость 1, шутливо о ком-то за глаза. К сексу и к screw (трахать) отношения не имеет. Мягче — a bit odd.", "粗俗度1，背后开玩笑说人。跟表示“上床”的 screw 没关系。更温和：a bit odd。", 1, "set"],
          ["psycho", "псих; психопат", "变态；神经病", "", "Грубость 2: о злом, опасном человеке, часто о бывших. Обидно для больных людей. Мягче — unstable, scary.", "粗俗度2：说凶狠危险的人，常用来说前任。对有精神疾病的人很冒犯。更温和：unstable、scary。", 2],
        ],
        sents: [
          ["I'm losing my mind in this traffic.|I am losing my mind in this traffic.", "Я схожу с ума в этой пробке.|Я с ума схожу в этой пробке.", "堵 在 这 路 上 ， 我 要 疯 了 。"],
          ["You must be out of your fucking mind!", "Ты, наверное, совсем ёбнулся!|Да ты совсем ёбнулся!", "你 他妈 一定 是 疯 了 ！"],
          ["Some nutjob is yelling at the pigeons.", "Какой-то псих орёт на голубей.", "有 个 神经病 在 冲 鸽子 大喊大叫 。"],
          ["My wacko aunt reads Latin poems to her plants.", "Моя чокнутая тётя читает своим растениям стихи на латыни.", "我 那个 疯疯癫癫 的 姨妈 给 她 的 花草 念 拉丁语 诗 。"],
          ["I think our landlord has a screw loose.", "По-моему, у нашего хозяина квартиры не все дома.|По-моему, у нашего арендодателя винтика не хватает.", "我 觉得 我们 房东 脑子 缺 根 弦 。"],
          ["His psycho ex slashed all four tires.", "Его бывшая-психопатка порезала все четыре колеса.|Его чокнутая бывшая проколола все четыре шины.", "他 那个 变态 前女友 把 四 个 轮胎 全 划破 了 。"],
        ],
        talk: [
          ["A", "Honey, I bought a crocodile on the internet.", "Дорогая, я купил в интернете крокодила.", "亲爱的 ， 我 在 网上 买 了 一 条 鳄鱼 。"],
          ["B", "Are you out of your fucking mind?", "Ты что, ёбнулся?", "你 他妈 疯 了 吗 ？"],
          ["A", "Calm down. It's still very small.", "Успокойся. Он ещё совсем маленький.", "别 激动 。 它 还 很 小 。"],
          ["B", "Great. My husband has completely lost his mind.", "Отлично. Мой муж окончательно свихнулся.", "好 极 了 。 我 老公 彻底 疯 了 。"],
        ],
        pick: [
          ["Друг хочет нырнуть в ледяное озеро. Как без мата сказать «Ты с ума сошёл?»", "朋友要跳进冰湖。怎样不带脏字地说“你疯了吗？”", "Are you out of your mind?", ["Are you out of your fucking mind?", "Are you out of breath?"], "Без fucking фраза прилична (0), с ним — 3. out of breath — «запыхался».", "去掉 fucking 就文明了（0），加上是3。out of breath 是“喘不过气”。"],
          ["Как шутливо сказать про соседа «У него не все дома»?", "怎样开玩笑说邻居“脑子缺根弦”？", "He has a screw loose.", ["He screwed up again.", "He isn't at home."], "have a screw loose — «винтика не хватает». screw up — «накосячить», а isn't at home — буквально «его нет дома».", "have a screw loose 是“脑子缺根弦”。screw up 是“搞砸”，isn't at home 是真的“不在家”。"],
          ["Коллега ведёт себя пугающе. Что безопасно сказать начальнику?", "同事的行为让人害怕。怎样跟上司说才稳妥？", "His behavior worries me.", ["He's a complete psycho.", "He's a total nutjob."], "Говори о поведении, а не ставь диагноз: psycho (2) и nutjob (1) — оскорбления.", "说行为，别给人贴标签：psycho（2）和 nutjob（1）都是侮辱。"],
        ],
        fix: [
          ["Have you completely lost your minds, Peter?", "minds", "mind", "Питер один, и разум у него один → mind.", "Peter 只有一个人，所以用单数 mind。"],
        ],
        grammar: [
          ["That guy on TV ___ a screw loose.", "has", ["is", "have"], "have a screw loose: с that guy глагол have → has.", "have a screw loose：主语是 that guy，have 变成 has。"],
        ],
      },
      {
        id: "sw18l2",
        title: { en: "Falls, hits and fights", ru: "Грохнулся и получил", zh: "摔跤、挨打" },
        words: [
          ["wipe out", "грохнуться; навернуться", "重重摔倒；翻车", "🏄", "Грубость 0: упасть с доски, лыж, велосипеда, на льду. wipe something out — «уничтожить», be wiped out — «вымотаться».", "粗俗度0：从滑板、雪板、自行车上摔下来或在冰上滑倒。wipe something out 是“消灭”，be wiped out 是“累瘫”。", 0, "pv"],
          ["faceplant", "шлёпнуться лицом вниз; упасть мордой", "脸朝下摔；摔个狗啃泥", "", "Грубость 0, весёлое слово: глагол и существительное (do a faceplant). Нейтрально — fall on your face.", "粗俗度0，好笑的说法：可作动词和名词（do a faceplant）。中性：fall on your face。", 0],
          ["bust your ass", "ёбнуться, грохнуться; пахать", "狠狠摔一跤；拼命干", "", "Американское, грубость 2. Два значения: сильно упасть и работать на износ. Мягче — fall hard; work hard.", "美式，粗俗度2。两个意思：狠狠摔一跤；拼命干活。更温和：fall hard；work hard。", 2, "set"],
          ["smack", "врезать, шлёпнуть; стукнуться", "扇；拍；撞上", "👋", "Грубость 0: удар ладонью или удариться чем-то (smack your head). Сленг: smack — ещё и героин.", "粗俗度0：用手掌打，或撞到（smack your head）。俚语里 smack 也指海洛因。", 0],
          ["beat the shit out of", "отпиздить; избить до полусмерти", "把……往死里揍", "👊", "Грубость 2: рассказ о драке или угроза. Полиции скажи beat someone up (0). В спорте в шутку: «разгромить».", "粗俗度2：讲打架或威胁人时说。跟警察说 beat someone up（0）。体育里开玩笑时是“大胜对手”。", 2, "set"],
          ["knock someone out", "вырубить; нокаутировать", "把……打昏；使……昏睡", "🥊", "Грубость 0: удар или лекарство, от которого спишь. Не путай: knock someone up — «обрюхатить»!", "粗俗度0：把人打昏，或药让人昏睡。别混淆：knock someone up 是“把肚子搞大”！", 0, "pv"],
        ],
        sents: [
          ["I wiped out on the ice this morning.", "Сегодня утром я грохнулся на льду.|Я сегодня утром навернулся на льду.", "今天 早上 我 在 冰 上 重重 摔 了 一 跤 。"],
          ["She faceplanted in front of the whole office.", "Она шлёпнулась лицом вниз на глазах у всего офиса.|Она упала мордой вниз на глазах у всего офиса.", "她 当 着 全 办公室 的 面 摔 了 个 狗啃泥 。"],
          ["Slow down or you'll bust your ass!", "Помедленнее, а то ёбнешься!|Не гони, а то грохнешься!", "慢 点儿 ， 不然 你 会 摔 个 大 跟头 ！"],
          ["I smacked my head on the cabinet door.", "Я стукнулся головой о дверцу шкафа.|Я ударился головой о дверцу шкафа.", "我 的 头 撞 在 柜门 上 了 。"],
          ["Two guys beat the shit out of him last night.", "Вчера вечером его отпиздили двое.|Вчера вечером двое мужиков избили его до полусмерти.", "昨晚 两 个 家伙 把 他 往 死 里 揍 了 一 顿 。"],
          ["This cold medicine knocks me out in minutes.", "Это лекарство от простуды вырубает меня за считаные минуты.", "这 种 感冒药 几 分钟 就 能 让 我 昏睡 过去 。"],
        ],
        talk: [
          ["A", "Why are you walking like a penguin?", "Почему ты ходишь как пингвин?", "你 走路 怎么 像 企鹅 一样 ？"],
          ["B", "I busted my ass on the stairs last night.", "Я вчера вечером ёбнулся на лестнице.", "我 昨晚 在 楼梯 上 狠狠 摔 了 一 跤 。"],
          ["A", "Ouch! Did you smack your head, too?", "Ай! Ты ещё и головой стукнулся?", "哎呀 ！ 头 也 撞 到 了 吗 ？"],
          ["B", "No. I only hurt my butt and my pride.", "Нет. Пострадали только попа и гордость.", "没有 。 只 伤 了 屁股 和 自尊心 。"],
        ],
        pick: [
          ["Ты опоздал, потому что упал на льду. Что сказать начальнице?", "你在冰上摔了一跤，所以迟到了。怎样跟女上司说？", "Sorry, I slipped and fell on the ice.", ["Sorry, I busted my ass on the ice.", "Sorry, I smacked my boss on the ice."], "slip and fall — нейтрально. bust your ass — то же, но с грубостью 2, а smack my boss — «врезал начальнице».", "slip and fall 是中性说法。bust your ass 意思一样但粗俗度2，smack my boss 是“打了老板”。"],
          ["Ты рассказываешь полиции, что друга избили. Какая фраза подходит?", "你向警察说明朋友被打了。哪句合适？", "They beat him up badly.", ["They beat the shit out of him.", "They beat him at chess."], "beat someone up — «избить» без мата. beat the shit out of — 2, beat at chess — «обыграть в шахматы».", "beat someone up 是“打了一顿”，不带脏字。beat the shit out of 是2，beat at chess 是“下棋赢了他”。"],
          ["Боксёр вырубил соперника. Как это сказать?", "拳击手把对手打昏了。怎样说？", "He knocked him out in round two.", ["He knocked him up in round two.", "He knocked on wood in round two."], "knock out — вырубить, knock up — обрюхатить, knock on wood — постучать по дереву, чтобы не сглазить.", "knock out 是打昏，knock up 是搞大肚子，knock on wood 是“敲木头”求好运。"],
        ],
        fix: [
          ["That low door almost knocked me up cold.", "up", "out", "«Вырубить» — knock out; knock me out cold = «отправить в отключку». knock up — про беременность.", "“打昏”是 knock out；knock me out cold =“把我撞得不省人事”。knock up 是搞大肚子。"],
        ],
        grammar: [
          ["Tom wiped ___ on his new skateboard yesterday.", "out", ["off", "up"], "wipe out — грохнуться. wipe off и wipe up — «вытереть».", "wipe out 是摔倒。wipe off 和 wipe up 是“擦掉、擦干”。"],
        ],
        para: [
          [["Last winter, I wanted to impress my wife on ice skates.", "At first, everything went well, and I even did a turn.", "Then I waved at her and wiped out.", "When I finally got up, she was still filming me."], "At first → Then → When I finally got up: сначала успех, потом падение, потом подъём.", "At first → Then → When I finally got up：先顺利，再摔倒，最后爬起来。"],
        ],
      },
      {
        id: "sw18l3",
        title: { en: "Fed up, doomed, amazed", ru: "Заебал, пиздец, охуеть", zh: "受够了、完蛋了、太震撼了" },
        words: [
          ["sick of someone's shit", "кто-то заебал, достал", "受够了某人的破事", "😤", "Грубость 2: I'm sick of your shit = «Ты меня заебал». Говорят в ссоре. Прилично — I'm tired of this.", "粗俗度2：I'm sick of your shit =“我受够你了”。吵架时说。文明说法：I'm tired of this。", 2, "set"],
          ["we're fucked", "нам пиздец", "我们他妈完蛋了", "", "Грубость 3: всё пропало, среди своих. Мягче — we're screwed (1), прилично — we're in trouble (0).", "粗俗度3：彻底没戏了，熟人之间说。温和些 we're screwed（1），文明的说法是 we're in trouble（0）。", 3, "set"],
          ["fucked up", "пиздец какой; ёбнутый; в хлам", "操蛋的；变态的；喝得烂醉", "", "Грубость 3. О ситуации — «жесть, пиздец», о человеке — «поломанный» или «в хлам пьяный». Прилично — awful, disturbing.", "粗俗度3。说事情是“太操蛋了”，说人是“心理扭曲”或“喝大了”。文明说法：awful、disturbing。", 3],
          ["blow someone's mind", "потрясти; снести крышу («охуеть!»)", "让人震撼；惊掉下巴", "🤩", "Грубость 0, восторг: It blew my mind! Можно и друзьям, и на работе: по смыслу «охуеть!», но без мата.", "粗俗度0，表示惊叹：It blew my mind! 工作中、朋友间都能说。意思像“我操，太牛了”，但用词文明。", 0, "set"],
          ["FML", "пиздец моя жизнь; ну за что мне это", "我这倒霉人生；老子太惨了", "", "Fuck my life. Грубость 2: в чатах, о мелких неудачах, полушутя. Мягче — just my luck.", "即 Fuck my life。粗俗度2：聊天时抱怨小倒霉事，半开玩笑。更温和：just my luck。", 2],
          ["talk out of your ass", "нести хуйню; пиздеть", "满嘴放屁；瞎扯", "", "Грубость 2: уверенно говорить о том, чего не знаешь. В лицо — обидно. Прилично — You don't know what you're talking about.", "粗俗度2：不懂装懂地乱说。当面说很冒犯。文明说法：You don't know what you're talking about。", 2, "set"],
        ],
        sents: [
          ["Everybody here is sick of Kevin's shit.", "Кевин тут всех заебал.|Кевин здесь всех достал.", "这里 人人 都 受够 了 Kevin 的 破事 。"],
          ["If the boss sees this, we're fucked.|If the boss sees this, we are fucked.", "Если шеф это увидит, нам пиздец.|Нам пиздец, если шеф это увидит.", "要是 老板 看到 这个 ， 我们 就 他妈 完蛋 了 。"],
          ["The end of that movie was really fucked up.", "Конец этого фильма — просто пиздец.|Концовка этого фильма — полный пиздец.", "那 部 电影 的 结局 真 他妈 变态 。"],
          ["The northern lights completely blew my mind.", "Северное сияние меня просто потрясло.|От северного сияния у меня снесло крышу.", "北极光 彻底 把 我 震撼 到 了 。"],
          ["I dropped my phone in the toilet again, FML.", "Я опять уронил телефон в унитаз, ну пиздец.|Я снова уронил телефон в унитаз, ну пиздец.", "我 又 把 手机 掉 进 马桶 了 ， 真 他妈 倒霉 。"],
          ["Ignore him, he's talking out of his ass.|Ignore him, he is talking out of his ass.", "Не слушай его, он несёт хуйню.|Не обращай внимания, он несёт хуйню.", "别 理 他 ， 他 满嘴 放屁 。"],
        ],
        talk: [
          ["A", "That was the last train. We're fucked.", "Это был последний поезд. Нам пиздец.", "那 是 最后 一 班 火车 。 我们 他妈 完蛋 了 。"],
          ["B", "Relax. There are buses all night.", "Расслабься. Автобусы ходят всю ночь.", "别 急 。 公交车 整 晚 都 有 。"],
          ["A", "You're talking out of your ass. This is a village!", "Хуйню ты несёшь. Это же деревня!", "你 瞎扯 什么 ！ 这里 是 村子 ！"],
          ["B", "Then I hope you like walking.", "Тогда, надеюсь, ты любишь ходить пешком.", "那 希望 你 喜欢 走路 。"],
        ],
        pick: [
          ["Сосед по офису тебя «заебал». Как сказать об этом начальнику?", "同办公室的人让你忍无可忍。怎样跟上司说？", "I'm really tired of his behavior.", ["I'm really sick of his shit.", "His talent really blew my mind."], "tired of his behavior — тот же смысл, но прилично. sick of his shit — 2, а blew my mind — восторг.", "tired of his behavior 意思一样但文明。sick of his shit 是2，blew my mind 是惊叹、佩服。"],
          ["Фокусник показал невероятный трюк. Как выразить восторг без мата?", "魔术师表演了不可思议的戏法。怎样不带脏字地表示惊叹？", "That trick blew my mind!", ["That trick was fucked up!", "That trick blew a fuse!"], "blow my mind — восторг (0). fucked up — «жесть», плохо и с матом. blow a fuse — «выбить пробки».", "blow my mind 是惊叹（0）。fucked up 是“太操蛋”，又粗又负面。blow a fuse 是“烧断保险丝”。"],
          ["Подруга пишет: «Locked my keys in the car, FML.» Что она чувствует?", "朋友发来：“Locked my keys in the car, FML.” 她是什么心情？", "She's annoyed about her bad luck.", ["She's proud of her new car.", "She's angry with you."], "FML = Fuck my life: жалоба на невезение, а не злость на тебя.", "FML = Fuck my life：抱怨自己倒霉，不是冲你发火。"],
        ],
        fix: [
          ["You're talking out of you ass, as always.", "you", "your", "Чья задница? Твоя → your. Фраза: talk out of your ass.", "谁的屁股？“你的”→ your。固定说法：talk out of your ass。"],
        ],
        grammar: [
          ["My wife is sick ___ her manager's shit.", "of", ["for", "to"], "sick of = «достало, надоело».", "sick of =“受够了、厌烦”。"],
        ],
      },
    ],
  },
];
