// course/en-diff-2.js — Exact differences between similar words, part 2 (talk) for Russian and Chinese speakers (df5–df8)
export const UNITS = [
  // ───────────────────────── df5 Vivid, lively, magical
  {
    id: "df5",
    field: "talk",
    level: "B2",
    icon: "🌈",
    title: { en: "Vivid, lively, magical", ru: "Красочный, живой, сказочный", zh: "生动、热闹、梦幻" },
    tip: {
      ru: "• vivid — чёткий и сильный (сон, память), colorful — много разных цветов.\n• lively — полон энергии, alive — не мёртв и только после глагола: The fish IS alive.\n• fairy-tale — как из сказки, magical — волшебный, а fabulous — просто «шикарно».\n• picturesque — мило, как на открытке, breathtaking — дух захватывает.\n• gloomy — темно и грустно, drab — серо, monotonous — одно и то же, plain — без украшений.",
      zh: "• vivid 是清晰强烈（梦、记忆），colorful 是颜色多。\n• lively 是有活力，alive 是没死，而且只放在动词后：The fish IS alive.\n• fairy-tale 是童话般的，magical 是梦幻的，fabulous 只是“棒极了”。\n• picturesque 是像明信片一样美，breathtaking 是壮观得让人屏息。\n• gloomy 又暗又让人难过，drab 灰扑扑，monotonous 一成不变，plain 没有装饰。",
    },
    lessons: [
      {
        id: "df5l1",
        title: { en: "Vivid or colorful? Lively or alive?", ru: "Vivid или colorful? Lively или alive?", zh: "vivid 还是 colorful？lively 还是 alive？" },
        words: [
          ["vivid", "яркий, отчётливый (о сне, воспоминании, описании)", "（梦、记忆、描写）清晰生动的", "", "Чёткий и сильный, будто видишь наяву: a vivid dream, memory, imagination. О цвете — насыщенный. Много цветов сразу — это colorful.", "清晰、强烈，像在眼前一样：a vivid dream、memory、imagination。说颜色时指浓烈。颜色多要用 colorful。", 0],
          ["colorful", "разноцветный, красочный", "五颜六色的，色彩丰富的", "🌈", "Много разных цветов: colorful plates, a colorful market. Один сильный цвет — bright или vivid: bright red. Обычно похвала.", "有很多种颜色：colorful plates、a colorful market。只有一种鲜亮的颜色用 bright 或 vivid：bright red。多为褒义。", 0],
          ["lively", "оживлённый, полный энергии", "热闹的，活泼的", "", "О вечеринке, споре, улице, ребёнке: много движения и шума. Похвала. Это прилагательное, хотя кончается на -ly.", "形容聚会、讨论、街道、孩子：有活力、很热闹，是褒义。虽然以 -ly 结尾，却是形容词。", 0],
          ["alive", "живой, не мёртвый", "活着的", "", "Только после глагола: He is alive. Перед существительным — live [лайв]: a live fish. Lively — это уже про энергию, а не про жизнь.", "只放在动词后：He is alive. 名词前用 live（读 /laɪv/）：a live fish。lively 说的是活力，不是死活。", 0],
          ["bright", "яркий, светлый (о свете и цвете)", "明亮的；（颜色）鲜亮的", "☀️", "Много света: a bright lamp, a bright room. Или светлый сильный цвет: bright yellow. О человеке — сообразительный: a bright kid.", "光线强：a bright lamp、a bright room；或颜色亮：bright yellow。形容人是“聪明”：a bright kid。", 0],
          ["vibrant", "кипучий, бьющий жизнью (о городе, культуре)", "充满活力的，生机勃勃的（城市、文化）", "", "Сильнее и «взрослее», чем lively: a vibrant city, community, culture — жизнь кипит постоянно. Lively — чаще про один вечер. О цвете — сочный.", "比 lively 更强、更书面：a vibrant city、community、culture，长期充满活力。lively 多指一次聚会或一场讨论。说颜色时指鲜艳。", 0],
        ],
        sents: [
          ["I had a vivid dream about my old school.", "Мне приснился очень яркий сон о моей старой школе.|Мне приснился яркий сон о моей старой школе.", "我 做 了 一 个 特别 清晰 的 梦 ， 梦见 了 我 以前 的 学校 。"],
          ["Their kitchen is full of colorful plates.", "У них на кухне полно разноцветных тарелок.|Их кухня полна разноцветных тарелок.", "他们 的 厨房 里 全 是 五颜六色 的 盘子 。"],
          ["The party got lively when the karaoke started.|When the karaoke started, the party got lively.", "Вечеринка оживилась, когда началось караоке.|Когда началось караоке, вечеринка оживилась.", "卡拉OK 一 开始 ， 聚会 就 热闹 起来 了 。"],
          ["My plants are still alive after two weeks without water.|After two weeks without water, my plants are still alive.", "Мои цветы всё ещё живы после двух недель без воды.|После двух недель без воды мои цветы всё ещё живы.", "两 个 星期 没 浇水 ， 我 的 植物 还 活着 。"],
          ["The bathroom light is too bright at night.|At night, the bathroom light is too bright.", "Ночью свет в ванной слишком яркий.|Свет в ванной ночью слишком яркий.", "晚上 浴室 的 灯 太 亮 了 。"],
          ["Austin has a vibrant music scene.", "В Остине бурлит музыкальная жизнь.|В Остине кипит музыкальная жизнь.", "奥斯汀 的 音乐 圈 充满 活力 。"],
        ],
        talk: [
          ["A", "How was the street fair?", "Как прошла уличная ярмарка?", "街头 集市 怎么样 ？"],
          ["B", "Lively! Music, food, and a very colorful parade.", "Весело! Музыка, еда и очень красочный парад.", "很 热闹 ！ 有 音乐 ， 有 吃 的 ， 还有 五颜六色 的 游行 。"],
          ["A", "Are the kids tired?", "Дети устали?", "孩子们 累 了 吗 ？"],
          ["B", "The kids are fine. I'm barely alive.|The kids are fine. I am barely alive.", "Дети в порядке. Это я еле живой.|Дети в порядке. Это я еле живая.", "孩子们 没事 。 我 累 得 只 剩 半 条 命 了 。"],
        ],
        grammar: [
          ["Nobody watered this cactus for a year, but it's still ___.", "alive", ["live", "life"], "После глагола be — alive. Live [лайв] ставят перед существительным, life — это «жизнь».", "be 动词后面用 alive；live 放在名词前，life 是名词“生命”。"],
          ["The store sells ___ lobsters. You pick one from the tank.", "live", ["alive", "life"], "Перед существительным — live: live lobsters. Alive перед существительным не ставят.", "名词前用 live：live lobsters。alive 不能放在名词前。"],
          ["She describes people so ___ that you can almost see them.", "vividly", ["vivid", "vividness"], "Описывает как? — наречие: vividly.", "修饰动词 describes，要用副词 vividly。"],
        ],
        pick: [
          ["Прошло пять лет, но вы помните ту аварию до мелочей, будто она была вчера.", "过了五年，你仍然记得那场车祸的每个细节，就像昨天发生的一样。", "I have a vivid memory of the accident.", ["I have a lively memory of the accident.", "I have a colorful memory of the accident."], "Чёткое, как наяву, воспоминание = vivid. Lively — весёлый и энергичный, colorful — разноцветный.", "像在眼前一样清晰的记忆用 vivid；lively 是热闹活泼，colorful 是五颜六色。"],
          ["Бабушка сшила одеяло из лоскутков двадцати разных цветов.", "奶奶用二十种颜色的碎布缝了一条被子。", "What a colorful blanket!", ["What a lively blanket!", "What a gloomy blanket!"], "Много разных цветов = colorful. Lively — полный энергии, это не про одеяло; gloomy — мрачный.", "颜色多就是 colorful；lively 是有活力，不形容被子；gloomy 是阴沉的。"],
          ["Операция закончилась. Дедушка очень слаб, даже сидеть не может, но главное — он не умер.", "手术结束了。爷爷非常虚弱，连坐都坐不起来，但最重要的是他没有死。", "Thank God, he's alive.", ["Thank God, he's lively.", "Thank God, he's vibrant."], "Не умер = alive. Lively и vibrant значат «полон энергии», а он не может даже сидеть.", "没有死是 alive；lively 和 vibrant 是精力充沛，可他连坐都坐不起来。"],
          ["Новая лампа на столе бьёт светом прямо в глаза.", "桌上的新台灯光太强，刺眼睛。", "This lamp is too bright.", ["This lamp is too vivid.", "This lamp is too colorful."], "Сильный свет = bright. Vivid — о сне, памяти, цвете; colorful — о множестве цветов.", "光线强用 bright；vivid 形容梦、记忆、颜色；colorful 是颜色多。"],
        ],
        fix: [
          ["The dream was so lively that I woke up screaming.", "lively", "vivid", "Сон как наяву — vivid dream. Lively говорят о вечеринке, споре, ребёнке.", "像真的一样的梦是 vivid dream；lively 形容聚会、讨论、孩子。"],
        ],
      },
      {
        id: "df5l2",
        title: { en: "Like a fairy tale", ru: "Как в сказке", zh: "像童话一样" },
        words: [
          ["magical", "волшебный (об атмосфере, моменте)", "梦幻的，有魔力的", "✨", "Ощущение чуда: a magical evening, a magical place. Говорит о чувстве, а не о внешности. Большая похвала.", "让人感到奇妙：a magical evening、a magical place。说的是感觉，不是外表。评价很高。", 0],
          ["fabulous", "шикарный, потрясающий (разг.)", "棒极了的，超赞的（口语）", "", "Не «сказочный»! Просто очень хороший: fabulous dinner, You look fabulous! Эмоциональнее, чем great.", "不是“童话般的”，只是“非常好”：fabulous dinner、You look fabulous! 比 great 更热情。", 0],
          ["fairy-tale", "сказочный, как из сказки", "童话般的", "🏰", "Только перед существительным: a fairy-tale wedding, a fairy-tale ending — замок, принцесса, счастливый конец. Сама сказка — a fairy tale, без дефиса.", "只放在名词前：a fairy-tale wedding、a fairy-tale ending，像公主和城堡的故事。名词“童话”是 a fairy tale，不加连字符。", 0],
          ["gorgeous", "очень красивый, роскошный", "美极了的", "", "Сильнее, чем beautiful: человек, платье, дом, погода (a gorgeous day). Чисто про красоту, а fabulous — про «отлично» вообще.", "比 beautiful 更强：人、裙子、房子、天气（a gorgeous day）。只说美；fabulous 则泛指“很棒”。", 0],
          ["breathtaking", "захватывающий дух, потрясающий (о виде)", "令人屏息的，壮观的", "", "На секунду забываешь дышать: горы, каньон, вид с высоты. Самое сильное слово о пейзаже. Не о еде и не о мелочах.", "美得让人忘了呼吸：高山、峡谷、从高处看到的景色。形容风景最强的词，不用来说食物或小东西。", 0],
          ["picturesque", "живописный, как с открытки", "风景如画的", "", "О деревне, улочке, заливе: мило и спокойно, хочется нарисовать. Слабее, чем breathtaking. О людях не говорят.", "形容村庄、小街、海湾：安静漂亮，像一幅画。比 breathtaking 弱。不用来形容人。", 0],
        ],
        sents: [
          ["The first snow made our street look magical.", "От первого снега наша улица стала волшебной.|Из-за первого снега наша улица стала волшебной.", "第一 场 雪 让 我们 的 街道 看起来 很 梦幻 。"],
          ["The food was fabulous, and so was the service.", "Еда была шикарная, и обслуживание тоже.", "菜 棒极了 ， 服务 也 棒极了 。"],
          ["They had a fairy-tale wedding in a real castle.", "У них была сказочная свадьба в настоящем замке.", "他们 在 真正 的 城堡 里 办 了 一 场 童话 般 的 婚礼 。"],
          ["Your sister looked gorgeous in her wedding dress.", "Твоя сестра была невероятно красива в свадебном платье.|В свадебном платье твоя сестра была невероятно красива.", "你 妹妹 穿着 婚纱 美极了 。|你 姐姐 穿着 婚纱 美极了 。"],
          ["The view from the top of the mountain is breathtaking.", "От вида с вершины горы захватывает дух.|С вершины горы открывается захватывающий вид.", "从 山顶 看 到 的 景色 美 得 令人 屏息 。"],
          ["We had lunch in a picturesque fishing village.", "Мы пообедали в живописной рыбацкой деревушке.|Мы пообедали в живописной рыбацкой деревне.", "我们 在 一 个 风景如画 的 渔村 吃 了 午饭 。"],
        ],
        talk: [
          ["A", "How was the cabin?", "Как домик?", "小木屋 怎么样 ？"],
          ["B", "So picturesque! Pine trees, a lake, a little red boat.", "Такой живописный! Сосны, озеро, красная лодочка.", "风景如画 ！ 有 松树 ， 有 湖 ， 还有 一 条 红色 的 小船 。"],
          ["A", "That sounds magical!", "Звучит волшебно!", "听起来 好 梦幻 ！"],
          ["B", "It was, until a bear ate our breakfast.", "Так и было, пока медведь не съел наш завтрак.", "是 啊 ， 直到 一 只 熊 吃掉 了 我们 的 早饭 。"],
        ],
        grammar: [
          ["The movie has a ___ ending: she marries the prince.", "fairy-tale", ["fairy", "fairly"], "Сказочный конец = a fairy-tale ending. Fairy — это фея, fairly — «довольно».", "童话般的结局是 a fairy-tale ending；fairy 是仙女，fairly 是“相当”。"],
          ["The view from the plane took my breath ___.", "away", ["off", "out"], "Устойчиво: take someone's breath away. Отсюда и слово breathtaking.", "固定说法：take someone's breath away，breathtaking 就是这么来的。"],
          ["You look ___ in that coat!", "fabulous", ["fabulously", "fable"], "После look (выглядеть) нужно прилагательное: look fabulous.", "look（看起来）后面用形容词：look fabulous。"],
        ],
        pick: [
          ["Вы были в гостях. Ужин был просто отличный, и вы эмоционально хвалите хозяйку.", "你去朋友家做客，晚饭好极了，你热情地夸奖女主人。", "Dinner was fabulous!", ["Dinner was picturesque!", "Dinner was a fairy tale!"], "Fabulous = «шикарно, отлично». Picturesque — о пейзаже, a fairy tale — сказка, выдуманная история.", "fabulous 就是“棒极了”；picturesque 形容风景，a fairy tale 是童话、编出来的故事。"],
          ["Вы на краю огромного каньона. Какая фраза говорит, что у вас буквально перехватило дыхание?", "你站在巨大峡谷的边上。哪句话说明你震撼得忘了呼吸？", "The view is breathtaking!", ["The view is picturesque!", "The view is fabulous!"], "Захватывает дух = breathtaking. Picturesque — всего лишь мило, как на открытке, fabulous — общее «отлично».", "让人屏息的是 breathtaking；picturesque 只是像明信片一样漂亮，fabulous 是笼统的“很棒”。"],
          ["Тихий городок: старые домики, цветы, мостик через ручей. Ничего грандиозного, но мило, как на открытке.", "一个安静的小镇：老房子、鲜花、小溪上的小桥。不壮观，但像明信片一样漂亮。", "It's a picturesque little town.", ["It's a lively little town.", "It's a drab little town."], "Как на открытке = picturesque. Lively — шумный и оживлённый, а он тихий; drab — серый и унылый.", "像明信片一样美是 picturesque；lively 是热闹，可这里很安静；drab 是灰暗乏味。"],
          ["Свечи, тихий снег, вдалеке музыка. Вы говорите не о красоте, а об ощущении чуда.", "烛光、静静的雪、远处的音乐。你想说的不是漂亮，而是一种奇妙的感觉。", "The evening felt magical.", ["The evening felt gorgeous.", "The evening felt picturesque."], "Ощущение чуда = magical. Gorgeous и picturesque описывают внешнюю красоту.", "奇妙的感觉用 magical；gorgeous 和 picturesque 说的是外表美。"],
        ],
        fix: [
          ["My wife looked picturesque in her red dress.", "picturesque", "gorgeous", "Picturesque — о местах: деревня, залив. О красивом человеке — gorgeous.", "picturesque 只形容地方，如村庄、海湾；形容人美用 gorgeous。"],
        ],
      },
      {
        id: "df5l3",
        title: { en: "Dull, drab, gloomy", ru: "Скучно, серо, мрачно", zh: "沉闷、灰暗、阴沉" },
        words: [
          ["dull", "скучный; тусклый; тупой (о ноже)", "沉闷无趣的；暗淡的；（刀）钝的", "", "Общее слово: нет интереса, блеска или остроты. A dull book, dull colors, a dull knife. О боли — тупая: a dull pain.", "泛指没意思、没光泽、不锋利：a dull book、dull colors、a dull knife。a dull pain 是隐隐的疼。", 0],
          ["monotonous", "однообразный, монотонный", "单调的，一成不变的", "", "Скучно, потому что одно и то же снова и снова: работа, голос, дорога. Dull — скучно по любой причине.", "因为总在重复而无聊：工作、说话的声音、路程。dull 则不管什么原因，都是没意思。", 0],
          ["gloomy", "мрачный, унылый", "阴沉的；忧郁的", "", "Темно и от этого грустно: a gloomy day, a gloomy room. И о настроении: Why so gloomy? О скучной книге не говорят.", "又暗又让人难过：a gloomy day、a gloomy room。也形容心情：Why so gloomy? 不用来说书无聊。", 0],
          ["plain", "простой, без украшений и добавок", "朴素的；原味的，不加东西的", "", "Не ругань: a plain white shirt, plain yogurt, plain rice. Но о лице или женщине — обидно: «некрасивая».", "不是贬义：a plain white shirt、plain yogurt、plain rice。但形容人的长相是“不好看”，会伤人。", 0],
          ["drab", "серый и унылый (о цвете, одежде, здании)", "灰扑扑的，土气的（颜色、衣服、楼房）", "", "Скучно именно для глаз: серое, коричневое, выцветшее. Всегда критика, в отличие от plain.", "看着就没劲：灰的、褐色的、褪了色的。总是批评，这点和 plain 不同。", 0],
          ["lifeless", "безжизненный, вялый", "死气沉沉的；没有生命的", "", "Нет ни движения, ни энергии: a lifeless town, lifeless hair, a lifeless voice. Противоположность lively. О теле — «мёртвое».", "没有动静、没有活力：a lifeless town、lifeless hair、a lifeless voice。是 lively 的反义词。形容身体时指“死了的”。", 0],
        ],
        sents: [
          ["This knife is too dull to cut a tomato.", "Этот нож слишком тупой, чтобы разрезать помидор.|Этот нож такой тупой, что не режет помидор.", "这 把 刀 太 钝 了 ， 连 西红柿 都 切 不 动 。"],
          ["Copying numbers all day is monotonous work.", "Весь день переписывать цифры — монотонная работа.|Переписывать цифры весь день — однообразная работа.", "整天 抄 数字 是 很 单调 的 工作 。"],
          ["It was a gloomy morning with heavy gray clouds.", "Было мрачное утро с тяжёлыми серыми тучами.", "那 是 一 个 阴沉 的 早晨 ， 天上 全 是 厚厚 的 乌云 。"],
          ["I like my bagel plain, with nothing on it.", "Я люблю простой бейгл, без всего.|Мне нравится простой бейгл, без всего.", "我 喜欢 吃 原味 的 贝果 ， 上面 什么 都 不 加 。"],
          ["We finally painted over the drab brown walls.", "Мы наконец закрасили унылые коричневые стены.|Мы наконец-то закрасили унылые коричневые стены.", "我们 终于 把 灰暗 的 褐色 墙壁 重新 刷 了 。"],
          ["The beach town looks lifeless in January.|In January, the beach town looks lifeless.", "В январе курортный городок выглядит безжизненным.|Курортный городок в январе выглядит безжизненным.", "一月 的 海滨 小镇 看起来 死气沉沉 。"],
        ],
        talk: [
          ["A", "What's your new office like?|What is your new office like?", "Какой у тебя новый офис?|Как твой новый офис?", "你 的 新 办公室 怎么样 ？"],
          ["B", "Drab. Gray walls, gray carpet, gray coffee.", "Унылый. Серые стены, серый ковёр, серый кофе.", "灰扑扑 的 。 灰 墙 、 灰 地毯 、 灰 咖啡 。"],
          ["A", "Is the work interesting, at least?", "Хоть работа интересная?", "至少 工作 有 意思 吧 ？"],
          ["B", "It's so monotonous that the printer fell asleep.|It is so monotonous that the printer fell asleep.", "Такая однообразная, что принтер уснул.", "单调 得 连 打印机 都 睡着 了 。"],
        ],
        grammar: [
          ["The speaker's voice was so ___ that half the room fell asleep.", "monotonous", ["monotony", "monotonously"], "После was so нужно прилагательное: monotonous. Monotony — «однообразие».", "was so 后面用形容词 monotonous；monotony 是名词。"],
          ["All this rain puts me in a ___ mood.", "gloomy", ["gloom", "gloomily"], "Перед существительным mood — прилагательное: a gloomy mood.", "名词 mood 前用形容词：a gloomy mood。"],
        ],
        pick: [
          ["Вам нужен йогурт без сахара, фруктов и вкусов.", "你想买不加糖、不加水果、没有口味的酸奶。", "Do you have plain yogurt?", ["Do you have dull yogurt?", "Do you have empty yogurt?"], "Без добавок = plain. Dull — скучный или тупой, empty — пустой.", "不加东西的、原味的是 plain；dull 是无聊或钝，empty 是空的。"],
          ["Этот нож не режет даже хлеб: его пора наточить.", "这把刀连面包都切不动，该磨了。", "This knife is dull.", ["This knife is plain.", "This knife is drab."], "Нож, который не режет, — dull. Plain — без украшений, drab — унылого цвета.", "切不动的刀是 dull；plain 是没有装饰，drab 是颜色灰暗。"],
          ["Восемь часов на конвейере вы делаете одно и то же движение.", "你在流水线上八个小时重复同一个动作。", "This job is monotonous.", ["This job is gloomy.", "This job is plain."], "Одно и то же снова и снова = monotonous. Gloomy — мрачный, plain — без украшений.", "一直重复同样的事是 monotonous；gloomy 是阴沉，plain 是没有装饰。"],
          ["В комнате тёмные шторы, почти нет света, и от этого становится грустно.", "房间挂着深色窗帘，几乎没有光，让人心情低落。", "This room is so gloomy.", ["This room is so monotonous.", "This room is so vibrant."], "Темно и тоскливо = gloomy. Monotonous — о том, что повторяется, vibrant — полный жизни.", "又暗又让人难过是 gloomy；monotonous 指一再重复，vibrant 是充满活力。"],
        ],
        fix: [
          ["Just simple water for me, please. No ice, no lemon.", "simple", "plain", "Вода без добавок — plain water. Simple значит «несложный»: a simple question.", "什么都不加的水是 plain water；simple 是“不复杂”：a simple question。"],
        ],
        para: [
          [["Last week, my wife said our living room was too drab.", "So I bought some bright yellow paint and worked all night.", "The next morning, she looked at the walls and put on her sunglasses.", "Now she says she misses the gray."], "Last week начинает рассказ, So — моя реакция на её слова, The next morning — после ночной работы, Now — чем кончилось.", "Last week 开头，So 是我听了之后的反应，The next morning 是熬夜刷墙之后，Now 是结局。"],
        ],
      },
    ],
  },

  // ───────────────────────── df6 How strong is the feeling?
  {
    id: "df6",
    field: "talk",
    level: "B1",
    icon: "😤",
    title: { en: "How strong is the feeling?", ru: "Насколько сильное чувство?", zh: "情绪有多强？" },
    tip: {
      ru: "• Злость по силе: irritated < mad < furious.\n• outraged — из-за несправедливости, bitter — старая обида, fed up — терпение кончилось.\n• amazed — приятно, shocked — чаще неприятно, stunned — нет слов.\n• amusing < hilarious — смешно, ridiculous — нелепо, silly — глупо, но мило.\n• Человек — с -ed, вещь — с -ing: I'm confused. The map is confusing.",
      zh: "• 生气的程度：irritated < mad < furious。\n• outraged 是因为不公平，bitter 是积怨，fed up 是受够了。\n• amazed 多为好事，shocked 多为坏事，stunned 是说不出话。\n• amusing < hilarious 是好笑，ridiculous 是荒唐，silly 是傻得可爱。\n• 人用 -ed，事物用 -ing：I'm confused. The map is confusing.",
    },
    lessons: [
      {
        id: "df6l1",
        title: { en: "From irritated to furious", ru: "От раздражения до ярости", zh: "从有点烦到气炸了" },
        words: [
          ["irritated", "раздражённый", "有点恼火的，不耐烦的", "", "Слабая злость из-за мелочи: шум, глупые вопросы. By или with: irritated by the noise. Mad уже сильнее.", "因为小事有点烦：噪音、蠢问题。用 by 或 with：irritated by the noise。mad 就更生气了。", 0],
          ["mad", "злой, сердитый (разг., США)", "生气的（美式口语）", "😠", "Обычное американское слово вместо angry. Mad AT someone, mad ABOUT something. В Британии mad — «сумасшедший».", "美国人最常用的“生气”，等于 angry。mad AT 某人，mad ABOUT 某事。在英国 mad 多指“疯”。", 0],
          ["furious", "в ярости", "暴怒的，气炸了的", "🤬", "Самая сильная злость, вот-вот закричит. Не говорят very furious, говорят absolutely furious. Furious with или at someone.", "最强烈的愤怒，马上要吼出来。不说 very furious，说 absolutely furious。furious with 或 at 某人。", 0],
          ["outraged", "возмущённый (несправедливостью)", "义愤填膺的，愤慨的", "", "Злость, потому что это несправедливо или аморально: outraged by the decision. Не о бытовых мелочах: там mad.", "因为不公正、不道德而愤怒：outraged by the decision。日常小事不用它，用 mad。", 0],
          ["bitter", "озлобленный, с давней обидой", "心怀怨恨的，耿耿于怀的", "", "Старая обида, которая не прошла: bitter about the divorce. Не крик, а горечь. О вкусе — горький: bitter coffee.", "过了很久还放不下的怨气：bitter about the divorce。不是大吼，而是心里苦。形容味道是“苦”：bitter coffee。", 0],
          ["fed up", "сыт по горло, надоело", "受够了的，忍无可忍的", "", "Долго терпел, и терпение кончилось. Fed up WITH something. Нужен be: I'm fed up. Перед существительным не ставят.", "忍了很久，再也不想忍。fed up WITH 某事，前面要有 be：I'm fed up. 不放在名词前。", 0, "set"],
        ],
        sents: [
          ["I get irritated when people chew loudly.|When people chew loudly, I get irritated.", "Меня раздражает, когда люди громко жуют.|Меня раздражает, когда громко жуют.", "别人 吃 东西 声音 大 ， 我 会 有点 烦 。"],
          ["Are you still mad at me about the dishes?", "Ты всё ещё злишься на меня из-за посуды?|Ты до сих пор злишься на меня из-за посуды?", "你 还 在 为 洗碗 的 事 生 我 的 气 吗 ？"],
          ["Dad was furious when I crashed his new car.|When I crashed his new car, Dad was furious.", "Папа был в ярости, когда я разбил его новую машину.|Папа был в ярости, когда я разбила его новую машину.", "我 撞坏 爸爸 的 新 车 时 ， 他 气炸 了 。"],
          ["Parents were outraged by the plan to close the school.", "Родители были возмущены планом закрыть школу.|Родителей возмутил план закрыть школу.", "家长们 对 关闭 学校 的 计划 感到 愤慨 。"],
          ["He's still bitter about losing his job ten years ago.|He is still bitter about losing his job ten years ago.", "Он до сих пор не может простить, что десять лет назад его уволили.|Он всё ещё не может простить, что десять лет назад его уволили.", "十 年 前 丢 了 工作 ， 他 到 现在 还 耿耿于怀 。"],
          ["I'm fed up with this slow internet.|I am fed up with this slow internet.", "Я сыт по горло этим медленным интернетом.|Мне надоел этот медленный интернет.", "我 受够 了 这么 慢 的 网 。"],
        ],
        talk: [
          ["A", "Is your mom mad at us?", "Твоя мама злится на нас?|Твоя мама на нас злится?", "你 妈妈 生 我们 的 气 吗 ？"],
          ["B", "No, she's not mad. She's furious.|No, she is not mad. She is furious.", "Нет, не злится. Она в ярости.", "不 ， 她 不 是 生气 。 她 是 气炸 了 。"],
          ["A", "Because we forgot her birthday?", "Потому что мы забыли про её день рождения?|Потому что мы забыли о её дне рождения?", "因为 我们 忘 了 她 的 生日 ？"],
          ["B", "Because we forgot it two years in a row.", "Потому что мы забыли о нём два года подряд.", "因为 我们 连续 两 年 都 忘 了 。"],
        ],
        grammar: [
          ["Voters were ___ by the mayor's joke about poor families.", "outraged", ["outrageous", "outrageously"], "Чувство людей — outraged. Outrageous — это сама шутка: возмутительная.", "人的感受用 outraged；outrageous 形容那个玩笑本身“太过分”。"],
          ["I'm fed up ___ your excuses.", "with", ["from", "at"], "Устойчиво: fed up WITH something.", "固定搭配：fed up WITH 某事。"],
        ],
        pick: [
          ["Коллега щёлкает ручкой. Это мелочь, но вас слегка нервирует.", "同事一直按圆珠笔。事情很小，但你有点烦。", "I'm a little irritated.", ["I'm absolutely furious.", "I'm outraged."], "Слабая злость из-за мелочи = irritated. Furious — ярость, outraged — возмущение несправедливостью.", "因小事有点烦是 irritated；furious 是暴怒，outraged 是对不公感到愤慨。"],
          ["Завод отравил реку и не заплатил ни цента. Вас лично это не задело, но это вопиющая несправедливость.", "工厂污染了河流，却一分钱没赔。这和你个人无关，但太不公正了。", "I'm outraged by this story.", ["I'm irritated by this story.", "I'm bitter about this story."], "Сильный гнев из-за несправедливости = outraged. Irritated слишком слабо, bitter — личная давняя обида.", "因不公正而强烈愤怒是 outraged；irritated 太轻，bitter 是个人的旧怨。"],
          ["Она развелась восемь лет назад. Не кричит, но в каждом слове о бывшем глубокая обида.", "她八年前离婚了。她不吵不闹，但一提前夫，话里全是怨气。", "She's still bitter about the divorce.", ["She's still fed up with the divorce.", "She's a little irritated by the divorce."], "Давняя непрощённая обида = bitter. Fed up — надоело то, что продолжается, irritated — мелкое раздражение.", "多年放不下的怨恨是 bitter；fed up 是受够了还在持续的事，irritated 只是有点烦。"],
          ["Собака соседей лает каждую ночь уже третий месяц. Вы долго терпели, и теперь терпение кончилось.", "邻居的狗连着三个月每晚都叫。你忍了很久，现在忍不下去了。", "I'm fed up with that dog.", ["I'm a little irritated by that dog.", "I'm impressed with that dog."], "Долго терпел и больше не могу = fed up with. A little irritated — слишком слабо, impressed — «восхищён».", "忍了很久、受不了了是 fed up with；a little irritated 太轻，impressed 是“佩服”。"],
        ],
        fix: [
          ["My wife is mad on me because I ate her cake.", "on", "at", "По-русски «злится НА меня», по-английски mad AT me.", "生某人的气是 mad AT 某人，不用 on。"],
        ],
      },
      {
        id: "df6l2",
        title: { en: "Amazed, stunned, confused", ru: "Поражён, ошеломлён, запутался", zh: "惊叹、惊呆、糊涂" },
        words: [
          ["amazed", "поражённый (приятно)", "惊叹的，大为惊奇的", "🤩", "Сильное удивление, обычно радостное: amazed by или at something. Сильнее, чем surprised. О плохой новости — shocked.", "非常惊讶，多为好事：amazed by 或 at 某事。比 surprised 强。坏消息用 shocked。", 0],
          ["shocked", "потрясённый, в шоке", "震惊的（多为坏事）", "😱", "Чаще о плохом: смерть, цены, грубость. Shocked by или at. Если сказать это о чужом успехе, выйдет «от тебя не ждали».", "多指坏事：去世、价格、无礼。shocked by 或 at。用它说别人的成功，会像“真没想到你也行”。", 0],
          ["stunned", "ошеломлённый, потерявший дар речи", "惊呆了的，说不出话的", "", "Удивление, от которого застываешь на несколько секунд. И о хорошем, и о плохом. Часто: stunned silence.", "惊得愣住几秒钟，好事坏事都行。常说 stunned silence（全场愣住）。", 0],
          ["puzzled", "озадаченный", "感到纳闷的，想不通的", "🤔", "Одна вещь не сходится, и ты ищешь причину: puzzled by the noise. Голова ясная. Если всё смешалось — confused.", "有一件事说不通，你在想原因：puzzled by the noise。头脑是清楚的；全乱了才是 confused。", 0],
          ["confused", "запутавшийся, сбитый с толку", "糊涂的，被搞晕的", "😵‍💫", "Не понимаешь, что происходит или что делать: слишком много или противоречиво. Человек confused, а карта confusing.", "不明白怎么回事、该怎么做：信息太多或互相矛盾。人是 confused，地图是 confusing。", 0],
          ["impressed", "впечатлённый, под впечатлением (с уважением)", "佩服的，觉得很了不起的", "", "Уважение к чужому умению или результату: impressed with или by your work. Это похвала, а amazed — просто сильное удивление.", "佩服别人的能力或成果：impressed with 或 by your work。是称赞；amazed 只是非常惊讶。", 0],
        ],
        sents: [
          ["I'm amazed that this old car still runs.|I am amazed that this old car still runs.", "Поражаюсь, что эта старая машина ещё ездит.|Я поражаюсь, что эта старая машина ещё ездит.", "这 辆 老 车 居然 还 能 开 ， 我 太 惊讶 了 。"],
          ["We were shocked by the news of his death.", "Мы были потрясены известием о его смерти.|Нас потрясло известие о его смерти.", "听到 他 去世 的 消息 ， 我们 非常 震惊 。"],
          ["She was too stunned to say a word.", "Она была так ошеломлена, что не могла сказать ни слова.|От изумления она не могла сказать ни слова.", "她 惊呆 了 ， 一 句 话 都 说 不 出来 。"],
          ["The doctor was puzzled by my strange rash.", "Врача озадачила моя странная сыпь.|Врач был озадачен моей странной сыпью.", "我 身上 奇怪 的 疹子 让 医生 很 纳闷 。"],
          ["I'm confused by all these tax forms.|I am confused by all these tax forms.", "Я запутался во всех этих налоговых бланках.|Я запуталась во всех этих налоговых бланках.", "这 一 堆 税表 把 我 搞 糊涂 了 。"],
          ["My boss was impressed with your presentation.", "Твоя презентация впечатлила моего начальника.|Мой начальник был впечатлён твоей презентацией.", "我 老板 很 佩服 你 做 的 演示 。"],
        ],
        talk: [
          ["A", "Why do you look so puzzled?", "Почему у тебя такой озадаченный вид?", "你 怎么 一 脸 纳闷 ？"],
          ["B", "There are three socks in the dryer.", "В сушилке три носка.", "烘干机 里 有 三 只 袜子 。"],
          ["A", "So? You lost one.", "И что? Один потерялся.", "那 又 怎么样 ？ 丢 了 一 只 呗 。"],
          ["B", "But I only put in two.", "Но я положил туда только два.|Но я положила туда только два.", "可是 我 只 放 了 两 只 进去 。"],
        ],
        grammar: [
          ["I'm ___. Is the meeting at two or at three?", "confused", ["confusing", "confuse"], "Человек запутался — confused (-ed). Confusing — то, что путает: расписание, письмо.", "人觉得糊涂用 confused；confusing 形容让人糊涂的东西，如时间表、邮件。"],
          ["I'm really impressed ___ your English.", "with", ["from", "on"], "Impressed WITH (или by) something. From и on здесь невозможны.", "impressed WITH（或 by）某事，不能用 from 或 on。"],
          ["We were ___ to hear that our quiet neighbor had robbed a bank.", "shocked", ["shocking", "shock"], "Наше чувство — shocked. Shocking — сама новость.", "我们的感受用 shocked；shocking 形容那条消息。"],
        ],
        pick: [
          ["Коллега за месяц выучил программирование и сделал отличное приложение. Вы хвалите его с уважением.", "同事一个月学会编程，还做了个很棒的应用。你带着敬佩夸他。", "I'm impressed with your work.", ["I'm shocked by your work.", "I'm puzzled by your work."], "Уважение к результату = impressed. Shocked прозвучит как «всё ужасно» или «от тебя не ждали», puzzled — «ничего не сходится».", "佩服成果用 impressed；shocked 听起来像“太糟了”或“没想到你行”，puzzled 是“想不通”。"],
          ["Ключи лежат в холодильнике. Вы спокойно стоите и пытаетесь понять, как они туда попали.", "钥匙在冰箱里。你平静地站着，想弄明白它们是怎么进去的。", "I'm puzzled. How did they get in here?", ["I'm outraged. How did they get in here?", "I'm impressed. How did they get in here?"], "Ищешь причину странной мелочи = puzzled. Outraged — возмущён, impressed — восхищён.", "想找出怪事的原因是 puzzled；outraged 是愤慨，impressed 是佩服。"],
          ["Навигатор говорит «налево», жена — «направо», а знак показывает прямо. Вы не понимаете, куда ехать.", "导航说左转，妻子说右转，路牌却指向前方。你不知道该往哪儿开。", "I'm confused. Where do we go?", ["I'm stunned. Where do we go?", "I'm amazed. Where do we go?"], "Противоречивая информация, не знаю, что делать = confused. Stunned — ошеломлён, amazed — приятно поражён.", "信息互相矛盾、不知道怎么办是 confused；stunned 是惊呆，amazed 是惊叹。"],
          ["Вам сказали, что вы выиграли миллион. Целую минуту вы стояли и не могли вымолвить ни слова.", "有人告诉你中了一百万。你站在那儿，整整一分钟说不出话。", "I was stunned.", ["I was puzzled.", "I was irritated."], "Застыл и потерял дар речи = stunned. Puzzled — ищешь объяснение, irritated — раздражён.", "愣住、说不出话是 stunned；puzzled 是在想原因，irritated 是有点烦。"],
        ],
        fix: [
          ["This map is so confused that I can't find our hotel.", "confused", "confusing", "Карта сама не путается, она путает нас: confusing. Confused — это человек.", "地图不会糊涂，是它让人糊涂：confusing；confused 说的是人。"],
        ],
        para: [
          [["Last Saturday, my husband decided to cut his own hair.", "Ten minutes later, he came out of the bathroom with half of it gone.", "At first, I was too stunned to speak.", "Then I laughed so hard that he got mad at me."], "Last Saturday — начало, Ten minutes later — результат стрижки, At first… Then… — моя реакция по порядку.", "Last Saturday 是开头，Ten minutes later 是剪完的结果，At first… Then… 是我先后的反应。"],
        ],
      },
      {
        id: "df6l3",
        title: { en: "Funny or strange?", ru: "Смешно или странно?", zh: "好笑还是奇怪？" },
        words: [
          ["amusing", "забавный", "有趣的，让人会心一笑的", "", "Улыбнулся, но не хохотал. Слово спокойное, чуть книжное. Hilarious намного сильнее.", "让人微笑，但不会大笑。语气平和，略书面。hilarious 要强得多。", 0],
          ["hilarious", "уморительный, очень смешной", "笑死人的，超级搞笑的", "😂", "Смеёшься до слёз: шутка, видео, комик. Уже значит «очень», поэтому absolutely hilarious, а не very hilarious.", "笑到流泪：笑话、视频、喜剧演员。本身就是“非常”，所以说 absolutely hilarious，不说 very hilarious。", 0],
          ["ridiculous", "нелепый, смехотворный, возмутительный", "荒唐的，离谱的", "", "Чаще критика, а не смех: ridiculous prices, That's ridiculous! О смешной шутке — hilarious.", "多半是批评，不是好笑：ridiculous prices、That's ridiculous! 笑话好笑用 hilarious。", 0],
          ["weird", "странный, чудной (разг.)", "怪异的，怪怪的（口语）", "", "Самое ходовое слово о странном, иногда немного жуткое: a weird smell, a weird dream. Сильнее и разговорнее, чем odd. О человеке — невежливо.", "口语里最常用的“怪”，有时让人发毛：a weird smell、a weird dream。比 odd 更强、更口语。形容人不礼貌。", 0],
          ["odd", "странноватый, необычный", "有点奇怪的，不寻常的", "", "Мягче и вежливее, чем weird: что-то не так, как обычно. It's odd that… О числах — нечётный: an odd number.", "比 weird 温和、礼貌：和平时不一样。It's odd that… 说数字是“奇数”：an odd number。", 0],
          ["silly", "глупенький, дурашливый", "傻乎乎的，傻得可爱的", "🤪", "Мягкое слово: несерьёзный, как ребёнок. Don't be silly! Stupid — уже оскорбление.", "语气轻柔：不正经，像小孩一样。Don't be silly! stupid 就是骂人了。", 0],
        ],
        sents: [
          ["Grandpa told an amusing story about his first date.", "Дедушка рассказал забавную историю о своём первом свидании.", "爷爷 讲 了 一 个 他 第一 次 约会 的 有趣 故事 。"],
          ["The movie was hilarious. I laughed until I cried.", "Фильм уморительный. Я смеялся до слёз.|Фильм был уморительный. Я смеялась до слёз.", "这 部 电影 太 搞笑 了 ， 我 笑 到 流 眼泪 。"],
          ["Thirty dollars for a sandwich is ridiculous!", "Тридцать долларов за сэндвич — это просто смешно!|Тридцать долларов за бутерброд — это просто смешно!", "一 个 三明治 三十 美元 ， 太 离谱 了 ！"],
          ["There's a weird smell coming from the fridge.|There is a weird smell coming from the fridge.", "Из холодильника идёт какой-то странный запах.|Из холодильника странно пахнет.", "冰箱 里 有 一 股 怪怪 的 味道 。"],
          ["It's odd that she hasn't called yet.|It is odd that she has not called yet.", "Странно, что она ещё не позвонила.|Странно, что она до сих пор не позвонила.", "她 还 没 打 电话 来 ， 有点 奇怪 。"],
          ["The kids put on silly hats and danced.", "Дети надели дурацкие шапки и танцевали.|Дети надели смешные шапки и танцевали.", "孩子们 戴上 傻乎乎 的 帽子 跳 起 舞 来 。"],
        ],
        talk: [
          ["A", "Watch this video. It's hilarious!|Watch this video. It is hilarious!", "Посмотри это видео. Оно уморительное!", "看 这 个 视频 ， 笑死 人 了 ！"],
          ["B", "A cat in a hat? That's just silly.|A cat in a hat? That is just silly.", "Кот в шляпе? Это просто глупо.", "戴 帽子 的 猫 ？ 就是 有点 傻 嘛 。"],
          ["A", "Wait. Now the cat is driving a car.", "Подожди. Теперь кот ведёт машину.", "等等 ， 现在 猫 在 开车 。"],
          ["B", "OK, that's weird. Play it again.|OK, that is weird. Play it again.", "Так, это странно. Включи ещё раз.", "好吧 ， 这 太 怪 了 。 再 放 一 遍 。"],
        ],
        grammar: [
          ["Is seven an even number or an ___ number?", "odd", ["oddly", "odds"], "Нечётное число — an odd number. Oddly — «странно» (наречие), odds — «шансы».", "奇数是 an odd number；oddly 是副词，odds 是“可能性”。"],
          ["Don't be ___! You can't wear slippers to a wedding.", "ridiculous", ["ridiculously", "ridicule"], "После be — прилагательное: Don't be ridiculous! Ridicule — «насмешка».", "be 后面用形容词：Don't be ridiculous! ridicule 是“嘲笑”。"],
        ],
        pick: [
          ["Комик выступал час, и вы всё время хохотали до слёз.", "喜剧演员讲了一小时，你一直笑到流眼泪。", "The show was hilarious.", ["The show was mildly amusing.", "The show was a little odd."], "Хохот до слёз = hilarious. Mildly amusing — слегка улыбнуло, odd — странновато.", "笑到流泪是 hilarious；mildly amusing 只是让人微微一笑，odd 是有点怪。"],
          ["Мастер хочет 900 долларов за замену лампочки. Вам не смешно, вы возмущены такой нелепой ценой.", "修理工换个灯泡要九百美元。你不觉得好笑，只觉得价钱荒唐，很气愤。", "That price is ridiculous!", ["That price is amusing!", "That price is a little odd!"], "Нелепо и возмутительно = ridiculous. Amusing значит, что вам забавно, a little odd — «странновато», слишком мягко.", "荒唐得让人生气是 ridiculous；amusing 表示你觉得有趣，a little odd 是“有点怪”，语气太轻。"],
          ["Утром кукла сидит не на той полке, хотя в доме никого не было. Вам не по себе.", "早上洋娃娃换了一个架子，可家里根本没有别人。你心里发毛。", "This is really weird.", ["This is really silly.", "This is really amusing."], "Странно и немного жутко = weird. Silly — дурашливо, amusing — забавно.", "怪得让人发毛是 weird；silly 是傻乎乎，amusing 是有趣。"],
          ["Дочка надела штаны на голову и смеётся. Вы ласково говорите, что она глупышка.", "女儿把裤子套在头上咯咯笑。你疼爱地说她小傻瓜。", "You're so silly!", ["You're so stupid!", "You're so bitter!"], "Ласково о дурачестве = silly. Stupid — оскорбление, bitter — озлобленный.", "疼爱地说人傻用 silly；stupid 是骂人，bitter 是心怀怨恨。"],
        ],
        fix: [
          ["Something in the kitchen smells weirdly.", "weirdly", "weird", "После smell, look, taste, sound — прилагательное: smells weird. По-русски «странно», отсюда ошибка.", "smell、look、taste、sound 后面用形容词：smells weird，不用副词。"],
        ],
      },
    ],
  },

  // ───────────────────────── df7 One exact word instead of three
  {
    id: "df7",
    field: "talk",
    level: "B2",
    icon: "🔁",
    title: { en: "One exact word instead of three", ru: "Одно точное слово вместо трёх", zh: "一个准确的词顶三个" },
    tip: {
      ru: "• huge, starving, filthy уже значат «очень». Усиливай так: absolutely starving, а не very.\n• suggest — мягко, urge — настойчиво, demand — жёстко, beg — умоляя, request — официально.\n• suggest doing, insist on doing, но urge / beg someone TO do.\n• glance — секунда, stare — долго, gaze — с восхищением, glare — со злостью, peer — с трудом.\n• Смотреть — с AT: stare at, glance at. Заметить — без предлога: spot a deer.",
      zh: "• huge、starving、filthy 本身就是“非常”。要加强说 absolutely starving，不用 very。\n• suggest 语气轻，urge 恳切，demand 强硬，beg 哀求，request 正式。\n• suggest doing、insist on doing，但 urge / beg 某人 TO do。\n• glance 看一秒，stare 盯很久，gaze 出神地看，glare 怒视，peer 费力地看。\n• “看”要加 AT：stare at、glance at；“发现”不加介词：spot a deer。",
    },
    lessons: [
      {
        id: "df7l1",
        title: { en: "Drop the word 'very'", ru: "Забудь слово very", zh: "别再用 very 了" },
        words: [
          ["tiny", "крошечный", "极小的，小小的", "🐜", "= very small. О размере: a tiny room, a tiny dog. Часто с умилением. Little тоже «маленький», но слабее.", "= very small。说大小：a tiny room、a tiny dog，常带喜爱。little 也是“小”，但程度轻。", 0],
          ["huge", "огромный", "巨大的，极大的", "🐘", "= very big. И о размере, и о важности: a huge house, a huge mistake, a huge fan. Не very huge, а absolutely huge.", "= very big。既说大小，也说程度：a huge house、a huge mistake、a huge fan。说 absolutely huge，不说 very huge。", 0],
          ["delicious", "очень вкусный", "非常好吃的，美味的", "😋", "= very tasty. Только похвала. В вопросе спроси Is it good?, а не Is it delicious? «Невкусно» — It's not very good.", "= very tasty，只用来夸。提问说 Is it good?，不说 Is it delicious? “不好吃”是 It's not very good。", 0],
          ["starving", "умираю с голоду", "饿坏了，快饿死了", "", "= very hungry. В разговоре шутливое преувеличение: I'm starving! Но о настоящем голоде — всерьёз: starving children.", "= very hungry。口语里是夸张：I'm starving! 但说到真正的饥荒就是字面意思：starving children。", 0],
          ["filthy", "грязнющий, ужасно грязный", "脏极了的，肮脏的", "", "= very dirty. С отвращением: filthy boots, a filthy bathroom. Filthy rich — «неприлично богатый».", "= very dirty，带厌恶：filthy boots、a filthy bathroom。filthy rich 是“富得流油”。", 0],
          ["ancient", "древний", "古老的，古代的", "🏺", "= very old: тысячи лет. В шутку о вещах: My laptop is ancient. О пожилых людях вежливо — elderly.", "= very old，几千年的历史。也可开玩笑说东西旧：My laptop is ancient. 礼貌地说老人用 elderly。", 0],
        ],
        sents: [
          ["They live in a tiny apartment with three cats.", "Они живут в крошечной квартире с тремя кошками.|Они с тремя кошками живут в крошечной квартире.", "他们 和 三 只 猫 住 在 一 套 很 小 很 小 的 公寓 里 。"],
          ["Lending him money was a huge mistake.", "Одолжить ему денег было огромной ошибкой.|Дать ему денег в долг было огромной ошибкой.", "借 钱 给 他 是 个 巨大 的 错误 。"],
          ["Your dumplings are delicious. I ate twelve.", "Твои пельмени очень вкусные. Я съел двенадцать.|У тебя очень вкусные пельмени. Я съела двенадцать.", "你 包 的 饺子 太 好吃 了 ， 我 吃 了 十二 个 。"],
          ["I skipped lunch, so now I'm starving.|I skipped lunch, so now I am starving.", "Я пропустил обед и теперь умираю с голоду.|Я пропустила обед и теперь умираю с голоду.", "我 没 吃 午饭 ， 现在 快 饿死 了 。"],
          ["Take off your boots. They're filthy!|Take off your boots. They are filthy!", "Сними ботинки. Они ужасно грязные!|Сними сапоги. Они ужасно грязные!", "把 靴子 脱掉 ， 脏死 了 ！"],
          ["We visited an ancient temple in Greece.", "Мы побывали в древнем храме в Греции.|В Греции мы побывали в древнем храме.", "我们 参观 了 希腊 的 一 座 古老 神庙 。"],
        ],
        talk: [
          ["A", "I'm starving. What's in that tiny box?|I am starving. What is in that tiny box?", "Умираю с голоду. Что в этой крошечной коробке?|Я умираю с голоду. Что в той крошечной коробке?", "我 快 饿死 了 。 那 个 小小 的 盒子 里 是 什么 ？"],
          ["B", "Cookies. They're delicious.|Cookies. They are delicious.", "Печенье. Очень вкусное.", "饼干 ， 特别 好吃 。"],
          ["A", "But the box is empty.", "Но коробка пустая.", "可是 盒子 是 空 的 。"],
          ["B", "I know. I was starving too.", "Знаю. Я тоже умирал с голоду.|Знаю. Я тоже умирала с голоду.", "我 知道 。 刚才 我 也 快 饿死 了 。"],
        ],
        grammar: [
          ["This soup is ___ delicious. Can I have the recipe?", "absolutely", ["much", "a lot"], "Сильные слова (delicious, huge) усиливают через absolutely. Much и a lot так не ставят.", "delicious、huge 这类强烈的词用 absolutely 加强，不能用 much 或 a lot。"],
          ["When is dinner? I'm ___!", "starving", ["starve", "starvation"], "I'm + starving. Starve — глагол, starvation — «голод».", "I'm 后面用 starving；starve 是动词，starvation 是名词“饥饿”。"],
        ],
        pick: [
          ["Этому храму три тысячи лет.", "这座神庙有三千年的历史。", "This temple is ancient.", ["This temple is elderly.", "This temple is tiny."], "Тысячи лет = ancient. Elderly — только о пожилых людях, tiny — о маленьком размере.", "几千年的历史是 ancient；elderly 只形容老人，tiny 说的是大小。"],
          ["В номере помещается только кровать, даже чемодан поставить некуда.", "房间里只放得下一张床，连行李箱都没地方放。", "Our room is tiny.", ["Our room is minor.", "Our room is short."], "Очень маленький по размеру = tiny. Minor — незначительный (о проблеме), short — короткий или низкий.", "面积极小是 tiny；minor 是不重要的（问题），short 是短的或矮的。"],
          ["Сын вернулся с футбола под дождём: ботинки сплошь в грязи, вам противно их трогать.", "儿子冒雨踢完球回来，鞋上全是泥，你碰都不想碰。", "Those shoes are filthy!", ["Those shoes are a bit dusty.", "Those shoes are delicious!"], "Очень грязный, противно = filthy. A bit dusty — чуть пыльные, delicious — вкусные.", "脏得恶心是 filthy；a bit dusty 只是有点灰，delicious 是好吃。"],
          ["Вы весь день не ели и говорите об этом с шутливым преувеличением.", "你一整天没吃东西，用夸张的口气说自己有多饿。", "I'm starving!", ["I'm a little hungry.", "I'm delicious!"], "Очень голоден = I'm starving. A little hungry — чуть-чуть, а I'm delicious значит «я вкусный».", "饿极了说 I'm starving；a little hungry 是有点饿，I'm delicious 是“我很好吃”。"],
        ],
        fix: [
          ["Let's order pizza right now, I'm very starving.", "very", "absolutely", "Starving уже значит «очень голодный». Усиливают словом absolutely.", "starving 已经是“非常饿”，加强时用 absolutely，不用 very。"],
        ],
      },
      {
        id: "df7l2",
        title: { en: "Ask, beg, or demand?", ru: "Просить, умолять или требовать?", zh: "请求、恳求还是强求？" },
        words: [
          ["beg", "умолять", "恳求，哀求", "🥺", "Просить очень сильно, почти со слезами. Beg someone TO do something, beg FOR something. I'm begging you!", "苦苦请求，几乎要哭。beg 某人 TO do，beg FOR 某物。I'm begging you!", 0],
          ["demand", "требовать", "强烈要求，强硬地要", "", "Жёстко, без «пожалуйста»: demand a refund, demand to know. Нельзя demand someone to do: скажи order или tell.", "强硬，不说“请”：demand a refund、demand to know。不能说 demand someone to do，要用 order 或 tell。", 0],
          ["request", "официально просить, запрашивать", "（正式地）请求，申请", "", "Вежливо и официально: request a refund, request a day off. Глагол без for. В быту говорят ask for.", "礼貌而正式：request a refund、request a day off。作动词时不加 for。日常说 ask for。", 0],
          ["insist", "настаивать", "坚持，坚持要", "", "Не отступать, хотя другие против: insist ON doing, insist that… I insist! — «Нет-нет, я настаиваю» (вежливо платишь).", "别人不同意也不让步：insist ON doing、insist that… I insist! 是客气地说“一定要让我来”。", 0],
          ["urge", "настойчиво советовать, призывать", "力劝，敦促", "", "Сильный совет ради блага человека: врач, полиция, друзья. Urge someone TO do. Сильнее, чем suggest, но без приказа.", "为对方好而极力劝说：医生、警方、朋友。urge 某人 TO do。比 suggest 强，但不是命令。", 0],
          ["suggest", "предлагать, советовать", "建议，提议", "", "Мягкая идея, можно отказаться. Suggest doing или suggest that we do. Нельзя suggest me и suggest to do.", "只是提个主意，对方可以拒绝。suggest doing 或 suggest that we do。不能说 suggest me，也不能说 suggest to do。", 0],
        ],
        sents: [
          ["The kids begged me to get a puppy.", "Дети умоляли меня завести щенка.", "孩子们 求 我 养 一 只 小狗 。"],
          ["An angry customer demanded a refund.", "Разгневанный клиент потребовал вернуть деньги.|Сердитый покупатель потребовал вернуть деньги.", "一 位 愤怒 的 顾客 强烈 要求 退款 。"],
          ["You can request a different seat online.", "Вы можете запросить другое место онлайн.|Другое место можно запросить онлайн.", "您 可以 在 网上 申请 换 座位 。"],
          ["Grandma insisted on paying for dinner.", "Бабушка настояла на том, чтобы заплатить за ужин.|Бабушка настояла, что заплатит за ужин.", "奶奶 坚持 要 付 晚饭 的 钱 。"],
          ["The doctor urged him to quit smoking.", "Врач настойчиво советовал ему бросить курить.|Врач настоятельно советовал ему бросить курить.", "医生 极力 劝 他 戒烟 。"],
          ["My husband suggested taking the earlier train.", "Мой муж предложил поехать на более раннем поезде.|Муж предложил поехать на более раннем поезде.", "我 丈夫 建议 坐 早 一点儿 的 火车 。"],
        ],
        talk: [
          ["A", "Let me pay. I insist.", "Дай я заплачу. Я настаиваю.|Давай я заплачу. Я настаиваю.", "让 我 来 付 ， 一定 要 让 我 付 。"],
          ["B", "No, you paid last time.", "Нет, ты платил в прошлый раз.|Нет, ты платила в прошлый раз.", "不行 ， 上 次 是 你 付 的 。"],
          ["A", "Then I suggest splitting the bill.", "Тогда предлагаю разделить счёт.|Тогда я предлагаю разделить счёт.", "那 我 建议 AA 吧 。"],
          ["B", "Great. Who remembers how to divide?", "Отлично. Кто помнит, как делить?", "太好了 。 谁 还 记得 怎么 做 除法 ？"],
        ],
        grammar: [
          ["My boss suggested ___ the meeting to Friday.", "moving", ["to move", "move"], "После suggest — глагол с -ing: suggested moving. Suggest to do не говорят.", "suggest 后面用 -ing：suggested moving，不说 suggest to do。"],
          ["She insisted on ___ us to the airport.", "driving", ["drive", "to drive"], "Insist ON + -ing: после предлога всегда -ing.", "insist ON 后面用 -ing，因为 on 是介词。"],
          ["Police are urging people ___ home tonight.", "to stay", ["staying", "stay"], "Urge someone TO do something.", "结构是 urge 某人 TO do。"],
        ],
        pick: [
          ["Вы не знаете, где поужинать. Вы мягко подаёте идею, отказаться можно.", "不知道去哪儿吃晚饭。你随口提个主意，别人可以不同意。", "I suggest trying the new Thai place.", ["I demand that we try the new Thai place.", "I'm begging you to try the new Thai place."], "Мягкая идея = suggest. Demand — жёсткое требование, beg — мольба.", "随口提议是 suggest；demand 是强硬要求，beg 是哀求。"],
          ["Вы пишете в отдел кадров вежливое официальное письмо о выходном.", "你给人事部写一封礼貌、正式的邮件，想请一天假。", "I would like to request a day off.", ["I demand a day off.", "I'm begging you for a day off."], "Официально и вежливо = request. Demand — грубо, beg — слишком эмоционально.", "正式而礼貌用 request；demand 很粗鲁，beg 太激动。"],
          ["У него болела грудь. Врачи серьёзно и настойчиво, но без слёз и мольбы советовали ехать в больницу.", "他胸口疼。医生严肃、极力地劝他去医院，但没有哀求。", "Doctors urged him to go to the hospital.", ["Doctors begged him to go to the hospital.", "Doctors demanded to go to the hospital."], "Настойчивый совет ради его блага = urge. Begged — умоляли, demanded to go — сами врачи требовали их отвезти.", "为他好而极力劝说是 urge；begged 是哀求，demanded to go 变成医生自己要去医院。"],
          ["Вы три раза отказались от торта, но хозяйка не отступила и всё-таки дала его с собой.", "你推辞了三次，女主人还是不让步，硬让你把蛋糕带走。", "She insisted on giving us the cake.", ["She suggested giving us the cake.", "She begged us for the cake."], "Не отступила, несмотря на отказ = insist on. Suggest — только предложить, beg for — выпрашивать торт себе.", "对方推辞也不让步是 insist on；suggest 只是提议，beg for 是她求我们给她蛋糕。"],
        ],
        fix: [
          ["The officer demanded the driver to get out of the car.", "demanded", "ordered", "Demand someone to do — нельзя. Приказать кому-то = order someone to do.", "不能说 demand 某人 to do；命令某人做事是 order 某人 to do。"],
        ],
      },
      {
        id: "df7l3",
        title: { en: "Six ways to look", ru: "Шесть способов посмотреть", zh: "六种“看”" },
        words: [
          ["stare", "пялиться, смотреть в упор", "盯着看，目不转睛地看", "👀", "Долго и не отрываясь: от удивления или задумавшись. Stare AT. На людей — невежливо. Gaze — тоже долго, но с восхищением.", "长时间不移开目光，因为惊讶或发呆。stare AT。盯着人看不礼貌。gaze 也是久看，但带着欣赏。", 0],
          ["glance", "взглянуть мельком", "瞥一眼，扫一眼", "", "Одна секунда: glance AT my watch. Противоположность stare. Take a glance — бросить взгляд.", "只看一秒：glance AT my watch。和 stare 正相反。take a glance = 看一眼。", 0],
          ["glare", "смотреть со злостью, сверлить взглядом", "怒视，瞪", "", "Молча, но видно, что злится: She glared AT me. Stare может быть без злости, glare — всегда со злостью.", "不说话，但看得出在生气：She glared AT me. stare 不一定生气，glare 一定生气。", 0],
          ["gaze", "долго смотреть с восхищением, любоваться", "凝视，出神地望着", "", "Долго и с хорошим чувством: на звёзды, море, любимого. Gaze AT, gaze into her eyes. Слово немного книжное.", "带着美好的感情久久地看：星星、大海、爱人。gaze AT、gaze into her eyes。略带文学色彩。", 0],
          ["peer", "всматриваться, вглядываться", "费力地看，眯着眼看", "", "Плохо видно: темно, мелко, далеко. Peer AT the label, INTO the box, THROUGH the window.", "看不清楚：太暗、太小、太远。peer AT the label、INTO the box、THROUGH the window。", 0],
          ["spot", "заметить, углядеть", "发现，一眼认出", "", "Это результат: искал или случайно увидел. Без предлога: spot a mistake, spot a friend in the crowd. Прошедшее — spotted.", "说的是结果：找到了或偶然看到。不加介词：spot a mistake、spot a friend in the crowd。过去式 spotted。", 0],
        ],
        sents: [
          ["It's rude to stare at strangers.|It is rude to stare at strangers.", "Невежливо пялиться на незнакомых людей.|Пялиться на незнакомых людей невежливо.", "盯着 陌生人 看 很 不 礼貌 。"],
          ["He glanced at his watch and kept talking.", "Он мельком взглянул на часы и продолжил говорить.|Он взглянул на часы и продолжил говорить.", "他 瞥 了 一 眼 手表 ， 继续 说话 。"],
          ["My wife glared at me when I mentioned her age.|When I mentioned her age, my wife glared at me.", "Жена гневно посмотрела на меня, когда я упомянул её возраст.|Когда я упомянул её возраст, жена гневно посмотрела на меня.", "我 提到 妻子 的 年龄 时 ， 她 瞪 了 我 一 眼 。"],
          ["We lay on the grass and gazed at the stars.", "Мы лежали на траве и любовались звёздами.|Мы лежали на траве и смотрели на звёзды.", "我们 躺 在 草地 上 ， 出神 地 望着 星星 。"],
          ["She peered through the fog, looking for the road sign.", "Она вглядывалась в туман, ища дорожный знак.|Она всматривалась в туман, ища дорожный знак.", "她 在 雾 里 费力 地 张望 ， 寻找 路牌 。"],
          ["I spotted your car in the parking lot.", "Я заметил твою машину на парковке.|Я заметила твою машину на парковке.", "我 在 停车场 发现 了 你 的 车 。"],
        ],
        talk: [
          ["A", "Why is that man glaring at us?", "Почему тот мужчина так злобно на нас смотрит?|Почему тот мужчина злобно на нас смотрит?", "那 个 男人 为什么 瞪着 我们 ？"],
          ["B", "Don't stare! Just glance at him.|Do not stare! Just glance at him.", "Не пялься! Просто взгляни мельком.", "别 盯着 看 ！ 瞥 一 眼 就 行 。"],
          ["A", "He looks really angry.", "Вид у него очень злой.|Он выглядит очень злым.", "他 看起来 真的 很 生气 。"],
          ["B", "Of course. You're sitting on his hat.|Of course. You are sitting on his hat.", "Конечно. Ты сидишь на его шляпе.", "当然 了 。 你 坐 在 他 的 帽子 上 了 。"],
        ],
        grammar: [
          ["Stop staring ___ your phone and talk to me!", "at", ["on", "in"], "Stare AT something, хотя по-русски «смотреть В телефон».", "盯着某物是 stare AT，不用 on 或 in。"],
          ["I ___ a typo on the first page.", "spotted", ["glanced", "stared"], "Spot — без предлога. Для glance и stare понадобился бы at.", "spot 直接加宾语；glance 和 stare 后面必须有 at。"],
        ],
        pick: [
          ["Телефон загорелся, он посмотрел на него ровно одну секунду и продолжил ужинать.", "手机亮了，他只看了一秒，就继续吃饭。", "He glanced at his phone.", ["He stared at his phone.", "He gazed at his phone."], "Одна секунда = glance. Stare и gaze — смотреть долго.", "只看一秒是 glance；stare 和 gaze 都是看很久。"],
          ["Вы заняли её место на парковке. Она молчит, но смотрит на вас с ненавистью.", "你抢了她的停车位。她没说话，但恨恨地看着你。", "She's glaring at me.", ["She's gazing at me.", "She's glancing at me."], "Со злостью = glare. Gaze — с восхищением, glance — мельком.", "带着怒气看是 glare；gaze 是欣赏地看，glance 是瞥一眼。"],
          ["Молодая мама долго, с любовью смотрит на спящего малыша.", "年轻的妈妈久久地、充满爱意地看着熟睡的宝宝。", "She's gazing at her baby.", ["She's glaring at her baby.", "She's glancing at her baby."], "Долго и с любовью = gaze. Glare — со злостью, glance — одну секунду.", "带着爱意久久地看是 gaze；glare 是怒视，glance 只看一秒。"],
          ["Дедушка без очков наклонился к баночке с таблетками и щурится: буквы слишком мелкие.", "爷爷没戴眼镜，凑近药瓶眯着眼看，字太小了。", "He's peering at the label.", ["He's glaring at the label.", "He's glancing at the label."], "С трудом разглядывает = peer. Glare — смотреть со злостью, glance — мельком.", "看不清、费力地看是 peer；glare 是怒视，glance 是瞥一眼。"],
        ],
        fix: [
          ["The boy glanced at the magician for ten minutes without blinking.", "glanced", "stared", "Glance длится секунду. Десять минут не моргая — это stare.", "glance 只有一秒；十分钟不眨眼地看是 stare。"],
        ],
        para: [
          [["Last night, I heard a strange noise in the backyard.", "I peered through the window, but it was too dark to see anything.", "So I went outside with a flashlight and spotted two tiny eyes.", "They belonged to the neighbor's cat, and she was finishing my burger."], "Last night — начало, потом окно (темно), So… — поэтому вышел с фонарём, They — это те самые two tiny eyes.", "Last night 开头，先从窗户看（太暗），So 所以带手电出去，They 指前一句的 two tiny eyes。"],
        ],
      },
    ],
  },

  // ───────────────────────── df8 Phrases like "the bottom line"
  {
    id: "df8",
    field: "talk",
    level: "B2",
    icon: "🎯",
    mark: "set",
    title: { en: 'Phrases like "the bottom line"', ru: "Фразы вроде the bottom line", zh: "像 the bottom line 这样的说法" },
    tip: {
      ru: "• the catch — подвох, a deal-breaker — причина сразу отказаться.\n• a win-win — хорошо обоим, a raw deal — с кем-то обошлись несправедливо.\n• bear with me — подождите, take my word for it — поверь, give it a shot — попробуй.\n• click with — сошлись сразу, grow on — понравилось не сразу, get along with — ладим.\n• lose touch — нет связи, drift apart — стали чужими без ссоры.",
      zh: "• the catch 是隐藏的条件，a deal-breaker 是让人直接放弃的原因。\n• a win-win 是双赢，a raw deal 是受到不公平对待。\n• bear with me 请稍等，take my word for it 相信我，give it a shot 试一试。\n• click with 一见如故，grow on 越来越喜欢，get along with 处得好。\n• lose touch 失去联系，drift apart 没吵架却渐渐疏远。",
    },
    lessons: [
      {
        id: "df8l1",
        title: { en: "What's the catch?", ru: "В чём подвох?", zh: "有什么猫腻？" },
        words: [
          ["the big picture", "общая картина, главное в целом", "大局，全局", "", "Всё целиком, а не мелочи: see / look at / miss the big picture. The bottom line — это итоговый вывод, а не общий вид.", "看整体，不纠结细节：see / look at / miss the big picture。the bottom line 是最后的结论，不是全貌。", 0],
          ["at the end of the day", "в конечном счёте, в конце концов", "说到底，归根结底", "", "Вводит самое важное после всех «за» и «против». Разговорно, обычно в начале фразы. Буквально тоже бывает: «в конце дня».", "权衡之后说出最重要的一点。口语，多放在句首。也可以是字面意思“一天结束时”。", 0],
          ["the catch", "подвох, скрытое условие", "隐藏的条件，猫腻", "", "Слишком хорошо, значит, что-то скрыли: What's the catch? There's a catch. Deal-breaker — уже то, из-за чего отказываешься.", "好得不真实，一定藏着什么：What's the catch? There's a catch. deal-breaker 则是让你直接拒绝的原因。", 0],
          ["a deal-breaker", "неприемлемое условие, причина отказаться", "一票否决的因素，绝对不能接受的条件", "", "Всё нравится, но из-за одного этого — нет. О работе, квартире, отношениях: Smoking is a deal-breaker for me.", "别的都好，但就因为这一点不行。说工作、房子、恋爱：Smoking is a deal-breaker for me.", 0],
          ["a win-win", "выгодно всем, обе стороны в плюсе", "双赢，对大家都好", "", "Никто не проиграл: It's a win-win. Перед существительным без изменений: a win-win situation.", "谁都不吃亏：It's a win-win. 也可放在名词前：a win-win situation。", 0],
          ["a raw deal", "несправедливое обращение, невыгодная доля", "不公平的待遇", "", "С человеком обошлись хуже, чем он заслужил: get a raw deal. Противоположность fair deal. К сырому мясу отношения не имеет.", "得到的比应得的差：get a raw deal。反义是 fair deal。和生肉没有关系。", 0],
        ],
        sents: [
          ["Forget the details and look at the big picture.", "Забудь о мелочах и посмотри на картину в целом.|Забудь о деталях и посмотри на картину в целом.", "别 管 细节 ， 要 看 大局 。"],
          ["At the end of the day, it's your decision.|At the end of the day, it is your decision.", "В конечном счёте решать тебе.|В конце концов, решать тебе.", "说到底 ， 这 是 你 自己 的 决定 。"],
          ["A free cruise? What's the catch?|A free cruise? What is the catch?", "Бесплатный круиз? В чём подвох?|Бесплатный круиз? А в чём подвох?", "免费 坐 游轮 ？ 有 什么 猫腻 ？"],
          ["I love the house, but the mold is a deal-breaker.", "Дом мне очень нравится, но плесень для меня неприемлема.|Дом мне очень нравится, но плесень — это сразу нет.", "我 很 喜欢 这 栋 房子 ， 但 发霉 我 绝对 不 能 接受 。"],
          ["You cook and I wash the dishes. It's a win-win.|You cook and I wash the dishes. It is a win-win.", "Ты готовишь, а я мою посуду. Выгодно обоим.|Ты готовишь, а я мою посуду. Всем хорошо.", "你 做饭 ， 我 洗碗 ， 这 是 双赢 。"],
          ["The older workers got a raw deal.", "Со старшими работниками обошлись несправедливо.|С пожилыми работниками обошлись несправедливо.", "那些 老 员工 受到 了 不 公平 的 待遇 。"],
        ],
        talk: [
          ["A", "The landlord will cut our rent in half.", "Хозяин снизит нам аренду вдвое.|Хозяин квартиры снизит нам аренду вдвое.", "房东 要 把 我们 的 房租 减 一半 。"],
          ["B", "What's the catch?|What is the catch?", "В чём подвох?", "有 什么 条件 ？"],
          ["A", "His mother moves in with us.", "К нам переезжает его мать.|Его мама переезжает к нам.", "他 妈妈 要 搬 来 跟 我们 住 。"],
          ["B", "That's a deal-breaker. Unless she cooks.|That is a deal-breaker. Unless she cooks.", "Тогда нет. Разве что она готовит.", "那 绝对 不行 。 除非 她 会 做饭 。"],
        ],
        grammar: [
          ["The car is cheap, but there's a ___: it has no engine.", "catch", ["catching", "caught"], "Подвох — существительное: there's a catch.", "“猫腻”是名词：there's a catch。"],
          ["She did all the work and got no money. She got a raw ___.", "deal", ["sale", "trade"], "Устойчиво: get a raw deal. Со словами sale и trade так не говорят.", "固定说法：get a raw deal，不能换成 sale 或 trade。"],
        ],
        pick: [
          ["Вам дают новый телефон бесплатно. Вы подозреваете скрытое условие и хотите узнать какое.", "有人免费送你新手机。你怀疑有隐藏条件，想问清楚。", "OK, what's the catch?", ["OK, what's the big picture?", "OK, what's the win-win?"], "Скрытое условие = the catch. The big picture — общая картина, win-win — выгода обоим.", "隐藏的条件是 the catch；the big picture 是大局，win-win 是双赢。"],
          ["Работа отличная, но надо переехать на Аляску. Только из-за этого вы точно откажетесь.", "工作很好，但必须搬到阿拉斯加。就因为这一点，你肯定会拒绝。", "Moving to Alaska is a deal-breaker.", ["Moving to Alaska is a win-win.", "Moving to Alaska is the big picture."], "Одно условие, из-за которого отказываешься, = deal-breaker. Win-win — хорошо всем, the big picture — общая картина.", "因为一个条件而拒绝是 deal-breaker；win-win 是双赢，the big picture 是大局。"],
          ["Сосед уехал: вы кормите его кота и купаетесь в его бассейне. Довольны оба.", "邻居出门了：你帮他喂猫，还能用他的游泳池。两个人都高兴。", "It's a win-win.", ["It's a raw deal.", "It's a deal-breaker."], "Выгодно обоим = a win-win. A raw deal — кого-то обидели, a deal-breaker — причина отказаться.", "对双方都好是 a win-win；a raw deal 是有人吃亏，a deal-breaker 是拒绝的理由。"],
          ["Команда час спорит о цвете кнопки, а весь проект тем временем проваливается.", "团队为一个按钮的颜色吵了一小时，而整个项目都快失败了。", "We're missing the big picture.", ["We're getting a raw deal.", "We're in a win-win situation."], "За мелочами не видно главного = miss the big picture. A raw deal — несправедливость, win-win — выгода обоим.", "只顾细节、忽略整体是 miss the big picture；a raw deal 是不公平对待，win-win 是双赢。"],
        ],
        fix: [
          ["In the end of the day, health matters more than money.", "In", "At", "Фраза застывшая: AT the end of the day, хотя по-русски «В конце».", "固定说法是 AT the end of the day，不用 in。"],
        ],
        para: [
          [["Yesterday, my brother offered me his sports car for one dollar.", "Of course, I asked him what the catch was.", "He smiled and said there was no catch at all.", "This morning, I found three hundred parking tickets in the trunk."], "Yesterday: предложение → мой вопрос о подвохе → его ответ (He smiled and said) → This morning: подвох нашёлся.", "Yesterday 他提出卖车，我问有没有猫腻，他回答说没有，This morning 真相大白。"],
        ],
      },
      {
        id: "df8l2",
        title: { en: "Bear with me", ru: "Потерпите немного", zh: "请稍等一下" },
        words: [
          ["bear with me", "потерпите немного, подождите", "请稍等，请耐心一下", "", "Вежливо просишь подождать, пока ищешь или объясняешь. По телефону, на работе. Пишется bear, а не bare.", "找东西或解释时，礼貌地请对方耐心等一下。常用于电话和工作。写作 bear，不是 bare。", 0],
          ["take my word for it", "поверь мне на слово", "相信我说的，信我的", "", "Доказательств не даёшь, но уверен. Trust me короче и проще. Обязательно FOR it.", "没有拿出证据，但很肯定。trust me 更简短。必须有 FOR it。", 0],
          ["go with the flow", "плыть по течению, не напрягаться", "顺其自然，随遇而安", "", "Без плана и споров, как получится. В США чаще похвала: спокойный, лёгкий человек. Не «безвольный».", "不做计划、不较劲，怎样都行。在美国多半是夸人随和，不是说没主见。", 0],
          ["give it a shot", "попробовать, рискнуть", "试一试，试试看", "", "Попробовать, даже если не выйдет. Разговорно. То же: give it a try. О выстреле речи нет.", "不一定成功，但试一下。口语，和 give it a try 一样。和开枪没有关系。", 0],
          ["read the room", "почувствовать настроение людей вокруг", "看气氛，察言观色", "", "Понять без слов, что сейчас уместно. Чаще упрёк: Read the room! — шутка не ко времени.", "不用别人说就明白现在适合做什么。多用来批评：Read the room! 意思是“看看场合”。", 0],
          ["no offense", "без обид, не в обиду", "无意冒犯，别介意", "", "Говорят ПЕРЕД критикой: No offense, but… Не спасает от обиды полностью. Ответ: None taken.", "在批评之前说：No offense, but… 对方还是可能不高兴。回答是 None taken。", 0],
        ],
        sents: [
          ["Please bear with me while I find your file.", "Пожалуйста, подождите немного, пока я ищу ваш файл.|Подождите немного, пожалуйста, пока я ищу ваш файл.", "请 稍 等 ， 我 找 一下 您 的 文件 。"],
          ["Don't eat that pepper. Just take my word for it.|Do not eat that pepper. Just take my word for it.", "Не ешь этот перец. Просто поверь мне на слово.", "别 吃 那 个 辣椒 ， 相信 我 就 行 。"],
          ["I never plan vacations. I just go with the flow.", "Я никогда не планирую отпуск. Просто плыву по течению.|Я никогда не планирую отпуск. Я просто плыву по течению.", "我 度假 从来 不 做 计划 ， 顺其自然 。"],
          ["I've never made sushi, but I'll give it a shot.|I have never made sushi, but I will give it a shot.", "Я никогда не делал суши, но попробую.|Я никогда не делала суши, но попробую.", "我 从来 没 做 过 寿司 ， 但 我 会 试一试 。"],
          ["He told jokes at the funeral. He can't read the room.|He told jokes at the funeral. He cannot read the room.", "Он рассказывал анекдоты на похоронах. Совсем не чувствует обстановку.|Он шутил на похоронах. Совсем не чувствует обстановку.", "他 在 葬礼 上 讲 笑话 ， 完全 不 会 看 气氛 。"],
          ["No offense, but your singing scares the dog.", "Без обид, но твоё пение пугает собаку.|Не в обиду, но твоё пение пугает собаку.", "无意 冒犯 ， 但 你 唱歌 把 狗 都 吓着 了 。"],
        ],
        talk: [
          ["A", "No offense, but this soup tastes strange.", "Без обид, но у этого супа странный вкус.|Не в обиду, но у этого супа странный вкус.", "别 介意 ， 不过 这 个 汤 味道 有点 怪 。"],
          ["B", "You only smelled it. Give it a shot!", "Ты его только понюхал. Попробуй!|Ты его только понюхала. Попробуй!", "你 只 闻 了 闻 。 尝 一 口 试试 ！"],
          ["A", "I did. Take my word for it, it's bad.|I did. Take my word for it, it is bad.", "Попробовал. Поверь на слово, он плохой.|Попробовала. Поверь на слово, он плохой.", "我 尝 过 了 。 相信 我 ， 真 的 不 好喝 。"],
          ["B", "OK. Bear with me, I'm ordering pizza.|OK. Bear with me, I am ordering pizza.", "Ладно. Потерпи немного, заказываю пиццу.|Хорошо. Потерпи немного, я заказываю пиццу.", "好吧 。 稍 等 一下 ， 我 点 个 披萨 。"],
        ],
        grammar: [
          ["Please ___ with me. My computer is slow today.", "bear", ["bare", "bearing"], "Bear with me = потерпите. Bare — «голый», читается так же.", "bear with me 是“请耐心一下”；bare 是“光着的”，读音一样。"],
          ["I can't prove it, so you'll have to take my word ___ it.", "for", ["to", "in"], "Устойчиво: take my word FOR it.", "固定说法：take my word FOR it。"],
          ["I've never skied before, but I'll give it a ___.", "shot", ["shoot", "shooting"], "Попытка — a shot: give it a shot. Shoot — глагол «стрелять».", "“尝试”是 a shot：give it a shot。shoot 是动词“射击”。"],
        ],
        pick: [
          ["Клиент ждёт на линии, а вам нужна минута, чтобы найти его заказ.", "客户在电话那头等着，你需要一分钟找他的订单。", "Please bear with me for a minute.", ["Please go with the flow for a minute.", "Please read the room for a minute."], "Просишь подождать = bear with me. Go with the flow — плыть по течению, read the room — почувствовать обстановку.", "请人耐心等是 bear with me；go with the flow 是顺其自然，read the room 是看气氛。"],
          ["Все расстроены увольнениями, а коллега весело рассказывает о своей новой яхте.", "大家正为裁员难过，同事却兴高采烈地聊他的新游艇。", "He really needs to read the room.", ["He really needs to give it a shot.", "He really needs to bear with me."], "Не замечает настроения людей → read the room. Give it a shot — попробовать, bear with me — подождать.", "没注意大家的情绪，应该 read the room；give it a shot 是试一试，bear with me 是请等我。"],
          ["Жена боится серфинга. Вы подбадриваете: пусть хоть раз попробует.", "妻子不敢冲浪。你鼓励她哪怕试一次。", "Come on, give it a shot!", ["Come on, read the room!", "Come on, bear with me!"], "Попробовать = give it a shot. Read the room — почувствовать обстановку, bear with me — подождать меня.", "试一次是 give it a shot；read the room 是看气氛，bear with me 是请等我。"],
          ["Друг спрашивает план поездки. Плана нет, и вас это радует: как пойдёт, так и пойдёт.", "朋友问旅行计划。你没有计划，而且觉得挺好：走到哪儿算哪儿。", "Let's just go with the flow.", ["Let's just read the room.", "Let's just take his word for it."], "Без плана, как пойдёт = go with the flow. Take his word for it — поверить ему на слово.", "没计划、顺其自然是 go with the flow；take his word for it 是相信他的话，read the room 是看气氛。"],
        ],
        fix: [
          ["Not offense, but that shirt is older than me.", "Not", "No", "Фраза застывшая: NO offense, but… Перед существительным — no, а не not.", "固定说法是 NO offense, but…；名词前用 no，不用 not。"],
        ],
      },
      {
        id: "df8l3",
        title: { en: "Close or not anymore?", ru: "Сблизились или отдалились?", zh: "越走越近还是越来越远？" },
        words: [
          ["get along with", "ладить с кем-то", "和……相处得好", "", "Долгие хорошие отношения без ссор: с соседями, свекровью, коллегами. Click with — это про первую встречу.", "长期相处融洽、不吵架：邻居、婆婆、同事。click with 说的是第一次见面。", 0, "pv"],
          ["click with", "сразу сойтись с кем-то", "和……一见如故", "", "С первых минут легко и интересно: I clicked with her right away. То же, что hit it off. Без with: We just clicked.", "一认识就聊得来：I clicked with her right away. 和 hit it off 意思一样。不带 with：We just clicked.", 0, "pv"],
          ["grow on someone", "постепенно начать нравиться кому-то", "让某人越来越喜欢", "", "Сначала не нравилось, теперь нравится. Подлежащее — вещь или человек, который понравился: The song grew on me.", "一开始不喜欢，后来喜欢了。主语是被喜欢的东西或人：The song grew on me.", 0, "pv"],
          ["rub someone the wrong way", "раздражать кого-то (манерой, тоном)", "让某人反感，让人看不顺眼", "", "Ничего плохого не сделал, но чем-то неприятен. Как кошка, которую гладят против шерсти: He rubs me the wrong way.", "没做错什么，但就是让人不舒服，像逆着毛摸猫：He rubs me the wrong way.", 0, "set"],
          ["lose touch", "потерять связь, перестать общаться", "失去联系", "", "Больше не звоните и не пишете. Lose touch WITH someone, без the. Drift apart — про близость: видеться можно, но стали чужими.", "不再打电话、发消息。lose touch WITH 某人，不加 the。drift apart 说的是感情：还见面，但不亲了。", 0, "set"],
          ["drift apart", "постепенно отдалиться друг от друга", "渐渐疏远", "", "Медленно и без ссоры, как две лодки. Подлежащее — оба: We drifted apart. Поссориться — have a falling-out.", "慢慢地、没有吵架地变得不亲，像两条漂开的船。主语是双方：We drifted apart. 闹翻是 have a falling-out。", 0, "pv"],
        ],
        sents: [
          ["I get along with my mother-in-law surprisingly well.", "Я на удивление хорошо лажу со свекровью.|Я на удивление хорошо лажу с тёщей.", "我 跟 婆婆 相处 得 出奇 地 好 。|我 跟 岳母 相处 得 出奇 地 好 。"],
          ["I clicked with my roommate on the first day.|On the first day, I clicked with my roommate.", "Мы с соседом по комнате сошлись в первый же день.|Мы с соседкой по комнате сошлись в первый же день.", "我 和 室友 第一 天 就 一见如故 。"],
          ["I hated this song, but it's growing on me.|I hated this song, but it is growing on me.", "Я терпеть не мог эту песню, но она начинает мне нравиться.|Я терпеть не могла эту песню, но она начинает мне нравиться.", "我 以前 讨厌 这 首 歌 ， 但 现在 越 听 越 喜欢 。"],
          ["His loud jokes rub people the wrong way.", "Его громкие шутки раздражают людей.|Своими громкими шутками он раздражает людей.", "他 大声 开 玩笑 让 人 很 反感 。"],
          ["We lost touch after she changed her number.|After she changed her number, we lost touch.", "Мы потеряли связь, когда она сменила номер.|Когда она сменила номер, мы потеряли связь.", "她 换 了 号码 以后 ， 我们 就 失去 了 联系 。"],
          ["They never fought. They just slowly drifted apart.", "Они никогда не ссорились. Просто постепенно отдалились.|Они никогда не ссорились. Они просто постепенно отдалились.", "他们 从来 没 吵 过 架 ， 只是 渐渐 疏远 了 。"],
        ],
        talk: [
          ["A", "Do you get along with your new boss?", "Ты ладишь с новой начальницей?|Ты ладишь со своей новой начальницей?", "你 跟 新 老板 处 得 好 吗 ？"],
          ["B", "At first, she rubbed me the wrong way.", "Сначала она меня раздражала.|Поначалу она меня раздражала.", "一 开始 ， 我 看 她 不 顺眼 。"],
          ["A", "And now?", "А теперь?|А сейчас?", "现在 呢 ？"],
          ["B", "She's growing on me. She brings donuts.|She is growing on me. She brings donuts.", "Начинает мне нравиться. Она приносит пончики.|Она начинает мне нравиться. Она приносит пончики.", "我 越来越 喜欢 她 了 。 她 会 带 甜甜圈 来 。"],
        ],
        grammar: [
          ["I didn't like this city at first, but it grew ___ me.", "on", ["in", "at"], "Начало нравиться = grow ON someone.", "渐渐喜欢上是 grow ON 某人。"],
          ["We were close in college, but we slowly drifted ___.", "apart", ["part", "separate"], "Врозь, друг от друга = apart: drift apart. Part — «часть».", "彼此分开是 apart：drift apart。part 是“部分”。"],
          ["Do you get ___ with your coworkers?", "along", ["over", "through"], "Ладить = get ALONG with. Get over — пережить, get through — справиться.", "相处融洽是 get ALONG with；get over 是熬过去、放下，get through 是撑过去。"],
        ],
        pick: [
          ["Вы познакомились с ней за кофе и уже через пять минут болтали как старые друзья.", "你们第一次喝咖啡，五分钟就聊得像老朋友。", "I clicked with her right away.", ["She slowly grew on me.", "We slowly drifted apart."], "Сразу = click with. Grow on — понравиться не сразу, drift apart — отдалиться.", "马上就投缘是 click with；grow on 是慢慢才喜欢，drift apart 是疏远。"],
          ["Новый диван сначала показался уродливым, но с каждой неделей он вам нравится всё больше.", "新沙发一开始你觉得很丑，但一周比一周看得顺眼。", "The couch is growing on me.", ["The couch is rubbing me the wrong way.", "I clicked with the couch right away."], "Нравится всё больше = grow on me. Rub the wrong way — раздражать, click right away — сойтись сразу.", "越来越喜欢是 grow on me；rub the wrong way 是让人反感，click right away 是一见如故。"],
          ["Новый коллега вежлив и ничего плохого не сделал, но что-то в его тоне вас раздражает.", "新同事很有礼貌，也没做错什么，但他说话的腔调就是让你不舒服。", "He rubs me the wrong way.", ["He's growing on me.", "I get along with him great."], "Раздражает манерой = rub someone the wrong way. Grow on — начинает нравиться, get along — ладить.", "因为腔调让人反感是 rub someone the wrong way；grow on 是越来越喜欢，get along 是处得好。"],
          ["С другом детства вы не ссорились. Он переехал, сменил номер, и вы не знаете, как его найти.", "你和儿时好友没有吵架。他搬家换了号码，你不知道怎么找到他。", "We lost touch.", ["We had a falling-out.", "We didn't get along."], "Связь оборвалась = lose touch. A falling-out — ссора, didn't get along — не ладили.", "联系断了是 lose touch；had a falling-out 是闹翻了，didn't get along 是合不来。"],
        ],
        fix: [
          ["I lost the touch with most of my school friends.", "the", "", "Lose touch with someone — без артикля.", "lose touch with 某人，中间不加 the。"],
        ],
      },
    ],
  },
];
