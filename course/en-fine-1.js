// course/en-fine-1.js — fine distinctions between look-alike everyday words, part 1 (talk) for Russian and Chinese speakers (fd1–fd5)
// words: [en, ru, zh, emoji, note ru, note zh, rudeness, mark]
export const UNITS = [
  // ───────────────────────── fd1 Wet, damp, soaked
  {
    id: "fd1",
    field: "talk",
    level: "B1",
    icon: "💧",
    title: { en: "Wet, damp, soaked", ru: "Мокрый, влажный, насквозь", zh: "湿、潮、湿透" },
    tip: {
      ru: "• По количеству воды: damp (чуть-чуть) → wet (мокрый) → soaked / soaking wet (насквозь).\n• Moist — приятная влажность (кекс, земля), humid — только воздух и погода.\n• Spill — нечаянно, pour — нарочно. Это главное различие.\n• Drip — по капле, splash — брызги, overflow — через край.\n• Drop — капля, puddle — лужа, stain — пятно, которое не стирается.",
      zh: "• 按水量排：damp（一点点）→ wet（湿）→ soaked / soaking wet（湿透）。\n• moist 是舒服的湿润（蛋糕、泥土），humid 只说空气和天气。\n• spill 是不小心，pour 是有意的，这是最重要的区别。\n• drip 是一滴一滴，splash 是溅，overflow 是从边上溢出来。\n• drop 是一滴，puddle 是一滩，stain 是擦不掉的污渍。",
    },
    lessons: [
      {
        id: "fd1l1",
        title: { en: "How wet is it?", ru: "Насколько мокро?", zh: "到底有多湿？" },
        words: [
          ["damp", "чуть влажный, сыроватый", "微湿的；有点潮的", "", "Воды совсем мало: ткань холодит руку, но не капает. Меньше, чем wet. Часто о полотенце, тряпке, подвале.", "水很少：摸着凉凉的，但不滴水。比 wet 轻。常说毛巾、抹布、地下室。"],
          ["wet", "мокрый", "湿的", "", "Общее слово: вода есть, а сколько — неважно. Wet floor, wet hair, wet paint (свежая краска).", "最普通的说法：有水就行，不管多少。wet floor、wet hair、wet paint（油漆未干）。"],
          ["soaked", "промокший насквозь", "湿透的", "", "Вода прошла внутрь, сухого места нет. Намного сильнее, чем wet. Обычно get soaked = промокнуть.", "水渗到里面，没有一处是干的，比 wet 强得多。常说 get soaked = 淋透。"],
          ["soaking wet", "мокрый, хоть выжимай", "湿得能拧出水的", "", "По силе то же, что soaked, но эмоциональнее: так жалуются или удивляются.", "程度和 soaked 一样，但语气更夸张，多用来抱怨或惊讶。", 0, "set"],
          ["moist", "приятно влажный, не сухой", "湿润的（恰到好处）", "", "Похвала: кекс, мясо, земля в горшке. О полотенце говорят damp. Многих американцев это слово почему-то смешит или раздражает.", "是夸奖：蛋糕、肉、花盆里的土。毛巾要说 damp。很多美国人莫名觉得这个词好笑或别扭。"],
          ["humid", "влажный (о воздухе и погоде)", "（空气）潮湿的", "", "Только воздух, погода, климат. О вещах и людях — никогда.", "只说空气、天气和气候，绝不说东西或人。"],
        ],
        sents: [
          ["The towel is still damp.", "Полотенце ещё чуть влажное.", "毛巾 还 有点 潮 。"],
          ["Careful, the floor is wet.", "Осторожно, пол мокрый.", "小心 ， 地板 是 湿 的 。"],
          ["I forgot my umbrella and got soaked.", "Я забыл зонт и промок насквозь.", "我 忘 了 带 伞 ， 全身 都 湿透 了 。"],
          ["Why are your socks soaking wet?", "Почему у тебя носки такие мокрые, хоть выжимай?", "你 的 袜子 怎么 湿 得 能 拧 出 水 ？"],
          ["This banana bread is so moist!", "Этот банановый кекс такой влажный и мягкий!", "这个 香蕉 蛋糕 真 湿润 ！"],
          ["Houston is hot and humid in August.|In August, Houston is hot and humid.", "В августе в Хьюстоне жарко и влажно.|В Хьюстоне в августе жарко и влажно.", "休斯顿 八月 又 热 又 潮湿 。"],
        ],
        talk: [
          ["A", "Is the laundry dry yet?", "Бельё уже высохло?", "衣服 干 了 吗 ？"],
          ["B", "Almost. The jeans are still damp.", "Почти. Джинсы ещё чуть влажные.", "差不多 了 。 牛仔裤 还 有点 潮 。"],
          ["A", "Then why is my shirt soaking wet?", "Тогда почему моя рубашка мокрая, хоть выжимай?", "那 我 的 衬衫 怎么 湿 得 能 拧 出 水 ？"],
          ["B", "I may have dropped it in the tub.", "Кажется, я уронил её в ванну.", "我 可能 把 它 掉 进 浴缸 里 了 。"],
        ],
        grammar: [
          ["Wipe the screen with a slightly ___ cloth, not a dripping one.", "damp", ["soaked", "humid"], "Slightly + «с неё не капает» → damp. Soaked — полная воды, humid — только о воздухе.", "slightly 加上“不滴水”→ damp。soaked 是吸满水，humid 只说空气。"],
          ["It rained so hard that we got ___ to the skin.", "soaked", ["moist", "humid"], "Промокли до нитки — soaked. Moist — приятно влажный (о кексе), humid — о погоде.", "淋到皮肤都湿了是 soaked。moist 是蛋糕那种湿润，humid 说天气。"],
          ["It's not only the heat. The air is so ___ here.", "humid", ["soaked", "soaking wet"], "О воздухе — humid. Soaked и soaking wet говорят о людях, одежде, вещах.", "说空气用 humid。soaked 和 soaking wet 说人、衣服和东西。"],
        ],
        pick: [
          ["Полотенцем вытирались вчера вечером. Сейчас оно слегка прохладное и сыроватое, но воды в нём почти нет.", "毛巾是昨晚用过的。现在摸着有点凉、有点潮，但几乎没有水了。", "The towel is still a little damp.", ["The towel is soaked.", "The towel is humid."], "Совсем немного влаги — damp. Soaked — насквозь, humid — только о воздухе.", "只有一点点湿气是 damp。soaked 是湿透，humid 只说空气。"],
          ["Вы двадцать минут шли под ливнем без зонта. С одежды ручьями течёт вода.", "你没打伞，在暴雨里走了二十分钟，衣服上的水直往下流。", "I'm soaked!", ["I'm a little damp.", "I'm so humid!"], "Вода течёт с одежды — это soaked. A little damp — едва влажный.", "衣服都在淌水，是 soaked。a little damp 只是有点潮。"],
          ["Вы хвалите кекс подруги: мягкий, сочный, совсем не сухой.", "你夸朋友烤的蛋糕：松软湿润，一点也不干。", "Your cake is so moist!", ["Your cake is so soaked!", "Your cake is so humid!"], "О вкусной выпечке — moist. Soaked cake — будто на него вылили воду.", "夸蛋糕用 moist。soaked cake 像是被水泡了。"],
          ["Дождя нет, но жарко, воздух липкий, и рубашка сразу прилипает к спине.", "没下雨，但又热又黏，衣服一下子就贴在背上。", "It's so humid today.", ["It's soaking wet outside.", "It's nice and dry today."], "Влага в воздухе — humid. Soaking wet outside сказали бы после ливня.", "空气里湿气重是 humid。soaking wet outside 是下完大雨才说的。"],
        ],
        fix: [
          ["I walked home in the rain and got humid.", "humid", "soaked", "Humid — только воздух и погода. Человек под дождём gets wet или soaked.", "humid 只说空气和天气。人淋雨是 get wet 或 get soaked。"],
        ],
      },
      {
        id: "fd1l2",
        title: { en: "Spill or pour?", ru: "Пролить или налить?", zh: "弄洒还是倒？" },
        words: [
          ["spill", "нечаянно пролить или рассыпать", "（不小心）弄洒", "", "Всегда случайно, и о воде, и о сахаре с солью. Spill – spilled – spilled (в Британии бывает spilt).", "总是不小心的，水、糖、盐都可以。spill – spilled – spilled（英国也写 spilt）。"],
          ["splash", "брызгать, забрызгать", "溅；泼水", "💦", "Вода летит во все стороны: в бассейне, в ванне, из лужи. Можно и нарочно, и случайно.", "水花四处飞：泳池、浴缸、水坑。有意无意都可以。"],
          ["drip", "капать", "一滴一滴地往下滴", "", "Медленно, капля за каплей: кран, мокрый зонт, мороженое. Drip – dripped – dripped.", "很慢，一滴接一滴：水龙头、湿雨伞、冰淇淋。drip – dripped – dripped。"],
          ["pour", "наливать, лить струёй", "倒（液体）", "🫗", "Нарочно и туда, куда надо: чай в чашку. Нечаянно — spill. It's pouring = льёт как из ведра.", "有意地倒进该倒的地方，比如倒茶。不小心的是 spill。It's pouring = 下大雨。"],
          ["sprinkle", "посыпать, чуть сбрызнуть", "撒一点；洒一点", "", "Понемногу и равномерно: сыр, соль, пара капель воды. It's sprinkling = чуть моросит.", "少量、均匀地撒：奶酪、盐、几滴水。It's sprinkling = 下毛毛雨。"],
          ["overflow", "перелиться через край", "溢出来", "", "Воды больше, чем вмещает посуда: ванна, раковина, унитаз. Подлежащее — сама ванна: The tub overflowed.", "水太多装不下，从边上流出来：浴缸、水槽、马桶。主语是容器：The tub overflowed."],
        ],
        sents: [
          ["I spilled coffee on my laptop.", "Я пролил кофе на ноутбук.", "我 把 咖啡 洒 在 笔记本 电脑 上 了 。"],
          ["The kids splashed water all over the bathroom.", "Дети забрызгали водой всю ванную.", "孩子们 把 水 溅 得 浴室 里 到处 都 是 。"],
          ["The kitchen faucet drips all night.", "Кран на кухне капает всю ночь.", "厨房 的 水龙头 整 夜 滴水 。"],
          ["Can you pour me some tea?", "Нальёшь мне чаю?|Можешь налить мне чаю?", "你 能 给 我 倒 点 茶 吗 ？"],
          ["Sprinkle some cheese on the pasta.", "Посыпь пасту сыром.", "在 意面 上 撒 点 奶酪 。"],
          ["The bathtub overflowed while I was on the phone.", "Ванна перелилась через край, пока я говорил по телефону.", "我 打 电话 的 时候 ， 浴缸 的 水 溢 出来 了 。"],
        ],
        talk: [
          ["A", "Why is the floor so wet?", "Почему пол такой мокрый?", "地板 怎么 这么 湿 ？"],
          ["B", "I spilled a little water.", "Я пролил немного воды.", "我 洒 了 一点 水 。"],
          ["A", "A little? The sink is overflowing!", "Немного? Из раковины льётся через край!", "一点 ？ 水槽 的 水 都 溢 出来 了 ！"],
          ["B", "Okay, maybe a lot.", "Ладно, может, и много.", "好 吧 ， 可能 是 很多 。"],
        ],
        grammar: [
          ["Oops! I ___ juice on your new rug.", "spilled", ["poured", "sprinkled"], "Oops — это случайность, значит spilled. Poured и sprinkled делают нарочно.", "oops 说明是不小心，用 spilled。poured 和 sprinkled 都是有意的。"],
          ["He jumped into the pool and ___ everyone.", "splashed", ["spilled", "poured"], "От прыжка летят брызги: splash someone = обрызгать кого-то.", "跳水溅起水花：splash someone = 把水溅到别人身上。"],
          ["Turn off the water, or the tub will ___.", "overflow", ["sprinkle", "pour"], "Ванна полная, вода пойдёт через край — overflow.", "浴缸满了，水会从边上流出来：overflow。"],
        ],
        pick: [
          ["Вы задели локтем полный стакан, и вся вода оказалась на столе.", "你的胳膊肘碰倒了满满一杯水，水全洒在桌上。", "Oh no, I spilled my water.", ["Oh no, I poured my water.", "Oh no, my water dripped."], "Нечаянно и сразу весь стакан — spill. Pour — нарочно, drip — по капле.", "不小心打翻一整杯是 spill。pour 是有意倒，drip 是一滴一滴。"],
          ["Кран закрыт, но каждые две секунды падает одна капля.", "水龙头关着，但每隔两秒掉一滴水。", "The faucet is dripping.", ["The faucet is overflowing.", "The faucet is splashing."], "Капля за каплей — drip.", "一滴接一滴是 drip。"],
          ["Вы заткнули раковину, включили воду и ушли. Вода полилась через край на пол.", "你塞住水槽，开着水走了，水从边上流到地上。", "The sink overflowed.", ["The sink dripped.", "The sink splashed me."], "Воды больше, чем вмещает раковина, — overflow.", "水多得水槽装不下，是 overflow。"],
          ["Вы просите добавить поверх капучино совсем чуть-чуть корицы.", "你想在卡布奇诺上面加一点点肉桂粉。", "Could you sprinkle some cinnamon on top?", ["Could you pour some cinnamon on top?", "Could you spill some cinnamon on top?"], "Чуть-чуть и равномерно — sprinkle. Pour — высыпать струёй, spill — нечаянно рассыпать.", "少量均匀地撒是 sprinkle。pour 是大量倒，spill 是不小心弄洒。"],
        ],
        fix: [
          ["She carefully spilled tea into five cups for the guests.", "spilled", "poured", "Наливать гостям — нарочно, значит pour. Spill — только нечаянно.", "给客人倒茶是有意的，用 pour；spill 只表示不小心。"],
        ],
      },
      {
        id: "fd1l3",
        title: { en: "Drops, puddles and crumbs", ru: "Капли, лужи и крошки", zh: "水滴、水滩和碎屑" },
        words: [
          ["a drop of", "капля (чего-то)", "一滴……", "💧", "Самое маленькое количество жидкости: a drop of water. Больше — a puddle.", "最少量的液体：a drop of water。多了就是 a puddle。"],
          ["a puddle", "лужа", "一滩水；水坑", "", "Воды столько, что можно наступить: на улице после дождя или на полу. Stain — только след, воды в нём нет.", "水多到能踩进去：雨后的路面或地板上。stain 只是痕迹，没有水。"],
          ["stain", "въевшееся пятно", "（洗不掉的）污渍", "", "Жидкость высохла, а цвет остался: кофе, вино, жир. И глагол: Coffee stains teeth.", "液体干了，颜色留了下来：咖啡、红酒、油。也可作动词：Coffee stains teeth."],
          ["crumbs", "крошки", "面包屑；碎渣", "", "Сухие кусочки хлеба, печенья, тоста. Одна крошка — a crumb, буква b не читается.", "面包、饼干、吐司掉的干碎屑。单数 a crumb，b 不发音。"],
          ["smear", "размазать; мазок", "抹得到处都是；抹痕", "", "Что-то густое или жирное тянут по поверхности: паста, помада, грязь. О воде так не говорят.", "把黏稠或油腻的东西在表面上抹开：花生酱、口红、泥。不说水。"],
          ["make a mess", "намусорить, устроить бардак", "弄得一团糟", "", "Общее слово обо всём сразу: лужи, крошки, вещи. Только make: make – made – made, не do.", "总的说法，水、碎屑、杂物都算。只用 make：make – made – made，不用 do。", 0, "set"],
        ],
        sents: [
          ["There's a drop of sauce on your chin.|There is a drop of sauce on your chin.", "У тебя на подбородке капля соуса.|У тебя капля соуса на подбородке.", "你 下巴 上 有 一 滴 酱汁 。"],
          ["The dog left a puddle by the door.", "Собака оставила лужу у двери.", "狗 在 门口 留下 了 一 滩 水 。"],
          ["This wine stain won't come out.|This wine stain will not come out.", "Это пятно от вина не отстирывается.", "这 块 红酒 渍 洗 不 掉 。"],
          ["There are toast crumbs in our bed again.", "У нас в постели опять крошки от тоста.|В нашей постели опять крошки от тоста.", "我们 床 上 又 有 面包 屑 了 。"],
          ["He smeared peanut butter all over the fridge.", "Он размазал арахисовую пасту по всему холодильнику.", "他 把 花生酱 抹 得 冰箱 上 到处 都 是 。"],
          ["You cook, and I make a mess.", "Ты готовишь, а я устраиваю бардак.", "你 做饭 ， 我 负责 弄 得 一团糟 。"],
        ],
        talk: [
          ["A", "Who ate toast on the couch?", "Кто ел тосты на диване?", "谁 在 沙发 上 吃 吐司 了 ？"],
          ["B", "How do you know it was toast?", "Откуда ты знаешь, что это были тосты?", "你 怎么 知道 是 吐司 ？"],
          ["A", "There are crumbs everywhere.", "Повсюду крошки.", "到处 都 是 面包 屑 。"],
          ["B", "Fine, but the jam stain isn't mine.|Fine, but the jam stain is not mine.", "Ладно, но пятно от варенья не моё.", "好 吧 ， 但 果酱 渍 不 是 我 弄 的 。"],
        ],
        grammar: [
          ["I stepped in a ___, and now my shoe is full of water.", "puddle", ["crumb", "stain"], "Наступить так, что вода в ботинке, можно только в лужу — puddle.", "踩进去鞋里灌满水的只能是 puddle（水坑）。"],
          ["The baby ___ yogurt across the window with one finger.", "smeared", ["stained", "poured"], "Густое размазали пальцем по стеклу — smeared.", "用手指把黏稠的酸奶在玻璃上抹开：smeared。"],
          ["Every time he bakes, he ___ a huge mess.", "makes", ["does", "puts"], "Устойчивое сочетание: make a mess.", "固定搭配：make a mess。"],
        ],
        pick: [
          ["На столе всего две-три маленькие капли воды.", "桌上只有两三滴水。", "There are a few drops of water on the table.", ["There's a big puddle on the table.", "There are some crumbs on the table."], "Две-три капли — a few drops. Puddle — целая лужа, crumbs — сухие крошки.", "两三滴是 a few drops。puddle 是一大滩，crumbs 是干的碎屑。"],
          ["После завтрака с тостами на столе остались сухие хлебные кусочки. Попросите мужа или жену их убрать.", "早餐吃完吐司，桌上留下干的面包渣。请对方收拾一下。", "Please clean up your crumbs.", ["Please clean up your puddle.", "Please clean up your stains."], "Сухие кусочки хлеба — crumbs.", "干的面包渣是 crumbs。"],
          ["Рубашку постирали два раза, а коричневый след от кофе всё равно остался.", "衬衫洗了两遍，咖啡的褐色印子还在。", "The coffee stain won't come out.", ["The coffee puddle won't come out.", "The coffee crumbs won't come out."], "След, который въелся в ткань, — stain.", "渗进布料、洗不掉的印子是 stain。"],
          ["Холодильник потёк, и на полу столько воды, что вы намочили носки.", "冰箱漏水，地上的水多得把你的袜子都弄湿了。", "There's a puddle in front of the fridge.", ["There's a drop of water in front of the fridge.", "There's a stain in front of the fridge."], "Много воды на полу — puddle. Одна капля носки не намочит.", "地上一滩水是 puddle。一滴水弄不湿袜子。"],
        ],
        fix: [
          ["You did a mess in the kitchen again.", "did", "made", "Только make a mess: made a mess.", "只能说 make a mess，过去式 made a mess。"],
        ],
        para: [
          [["I was filling the bathtub when my mom called.", "We talked for an hour, and I forgot about the water.", "By then, the tub had overflowed and the hallway was wet.", "So I threw every towel we had on the floor.", "Now the floor is dry, but we have no dry towels."], "By then = к концу этого часа. So — что сделал из-за потопа, Now — чем всё кончилось.", "By then 指聊完那一个小时，So 说为此做了什么，Now 是最后的结果。"],
        ],
      },
    ],
  },

  // ───────────────────────── fd2 Wipe, mop, scrub
  {
    id: "fd2",
    field: "talk",
    level: "B1",
    icon: "🧽",
    title: { en: "Wipe, mop, scrub", ru: "Вытереть, протереть, отмыть", zh: "擦、拖、刷" },
    tip: {
      ru: "• Wipe up the milk — убираем саму лужицу. Wipe down the counter — протираем всю поверхность.\n• Wipe it off — стираем грязь с чего-то: с лица, с экрана.\n• Веник → sweep, швабра с водой → mop, пылесос → vacuum.\n• Rinse — просто вода, scrub — трём с силой, soak — оставляем в воде.\n• Dry off — вытереться самому после душа.",
      zh: "• wipe up the milk：把洒的东西擦走；wipe down the counter：把整个台面擦一遍。\n• wipe it off：把脏东西从脸上、屏幕上擦掉。\n• 扫帚 → sweep，湿拖把 → mop，吸尘器 → vacuum。\n• rinse 只用水冲，scrub 要用力刷，soak 是泡着不管。\n• dry off 是洗完澡把自己擦干。",
    },
    lessons: [
      {
        id: "fd2l1",
        title: { en: "Wipe it off, up or down?", ru: "Wipe: off, up или down?", zh: "wipe 加 off、up 还是 down？" },
        words: [
          ["wipe", "вытирать, протирать", "擦", "", "Общее слово: провести тряпкой, салфеткой или рукой, без усилия. Wipe your hands. Тереть с силой — scrub.", "最普通的说法：用布、纸或手轻轻一擦。wipe your hands。用力刷是 scrub。"],
          ["wipe off", "стереть (грязь с чего-то)", "（从表面上）擦掉", "", "Называем то, что убираем: Wipe the sauce off your chin. О столе американцы тоже говорят wipe off the table.", "宾语是要去掉的东西：Wipe the sauce off your chin. 美国人也说 wipe off the table。", 0, "pv"],
          ["wipe up", "собрать тряпкой пролитое", "把洒的（液体）擦走", "", "Называем лужицу: wipe up the milk, the spill. Воды немного, если много — mop up.", "宾语是洒出来的东西：wipe up the milk。量不大；水多时说 mop up。", 0, "pv"],
          ["wipe down", "протереть всю поверхность целиком", "把（整个表面）擦一遍", "", "Называем поверхность: стол, плиту, тренажёр. Часто с чистящим средством.", "宾语是整个表面：台面、炉灶、健身器材，常配清洁剂。", 0, "pv"],
          ["dry off", "вытереться насухо, обсохнуть", "擦干身子；晾干", "", "Обычно о себе или о собаке: после душа, бассейна, дождя. Dry – dried – dried.", "多指自己或小狗：洗澡、游泳、淋雨之后。dry – dried – dried。", 0, "pv"],
          ["mop up", "собрать много воды с пола", "（用拖把、毛巾）吸干大量的水", "", "Воды много: шваброй или полотенцами. А ещё mop up the sauce — собрать соус хлебом. Mopped.", "水很多，用拖把或毛巾吸。也说 mop up the sauce：用面包把酱汁蘸干净。mopped。", 0, "pv"],
        ],
        sents: [
          ["Wipe your feet before you come in.", "Вытри ноги, прежде чем войти.", "进 门 前 先 擦擦 脚 。"],
          ["Wipe that ketchup off your face.", "Сотри этот кетчуп с лица.", "把 脸 上 的 番茄酱 擦 掉 。"],
          ["I wiped up the spilled milk with a napkin.", "Я вытер пролитое молоко салфеткой.", "我 用 餐巾纸 把 洒 的 牛奶 擦 走 了 。"],
          ["Please wipe down the treadmill after your workout.", "Пожалуйста, протрите беговую дорожку после тренировки.", "锻炼 完 请 把 跑步机 擦 一 遍 。"],
          ["Dry off before you sit on the bed.", "Вытрись насухо, прежде чем садиться на кровать.", "先 擦 干 身子 ， 再 坐 床 上 。"],
          ["We mopped up the water with old towels.", "Мы собрали воду с пола старыми полотенцами.", "我们 用 旧 毛巾 把 地 上 的 水 吸 干 了 。"],
        ],
        talk: [
          ["A", "Did you clean the kitchen?", "Кухню убрал?", "厨房 打扫 了 吗 ？"],
          ["B", "Yes, I wiped down all the counters.", "Да, протёр все столешницы.", "打扫 了 ， 台面 我 都 擦 了 一 遍 。"],
          ["A", "And the milk on the floor?", "А молоко на полу?", "那 地 上 的 牛奶 呢 ？"],
          ["B", "The cat wiped it up for me.", "Кошка вытерла его за меня.", "猫 替 我 擦 干净 了 。"],
        ],
        grammar: [
          ["There's jam on your chin. Wipe it ___.", "off", ["down", "over"], "Убрать прочь с подбородка — wipe off.", "把下巴上的东西去掉：wipe off。"],
          ["The washing machine leaked, and we ___ water for an hour.", "mopped up", ["wiped down", "dried off"], "Собирали много воды с пола — mop up. Wipe down говорят о поверхности, dry off — о себе.", "吸地上的大量水是 mop up。wipe down 后面接表面，dry off 说身体。"],
          ["He got out of the pool and ___ with a towel.", "dried off", ["wiped up", "mopped up"], "Вытереться самому после воды — dry off.", "从水里出来把自己擦干：dry off。"],
        ],
        pick: [
          ["Вы пролили на стол немного сока. Сейчас уберёте саму лужицу.", "你在桌上洒了一点果汁，马上把果汁擦走。", "I'll wipe up the juice.", ["I'll wipe down the juice.", "I'll dry off the juice."], "Пролитое — wipe up. Wipe down говорят о поверхности: wipe down the table.", "洒出来的液体用 wipe up。wipe down 接表面：wipe down the table。"],
          ["У мужа на щеке след от помады. Скажите, чтобы он его стёр.", "丈夫脸上有口红印，让他擦掉。", "Wipe that lipstick off your cheek.", ["Wipe that lipstick up your cheek.", "Wipe that lipstick down your cheek."], "Off = прочь с поверхности. Up и down your cheek значило бы размазать вверх или вниз.", "off = 从表面去掉。up / down your cheek 就成了往上抹、往下抹。"],
          ["Правило в спортзале: после занятия протереть всю скамью салфеткой.", "健身房规定：练完把整张凳子用湿巾擦一遍。", "Wipe down the bench when you're done.", ["Mop up the bench when you're done.", "Dry off when you're done."], "Вся поверхность целиком — wipe down. Dry off — вытереться самому, mop up — собрать воду.", "整个表面擦一遍是 wipe down。dry off 是擦干自己，mop up 是吸水。"],
          ["Сын вышел из душа, с него течёт, и он идёт к дивану. Пусть сначала возьмёт полотенце.", "儿子刚洗完澡，浑身滴水就要去坐沙发。让他先用毛巾擦干。", "Dry off first!", ["Wipe up first!", "Mop up first!"], "Вытереть самого себя — dry off. Wipe up и mop up — собрать пролитое.", "擦干自己是 dry off。wipe up 和 mop up 是收拾洒的水。"],
        ],
        fix: [
          ["Please wipe down the milk you spilled.", "down", "up", "Пролитое собирают: wipe up the milk. Протереть стол — wipe down the table.", "收拾洒的东西用 wipe up the milk；擦整张桌子才是 wipe down the table。"],
        ],
      },
      {
        id: "fd2l2",
        title: { en: "Sweep, mop or scrub?", ru: "Подмести, помыть, оттереть", zh: "扫、拖还是刷？" },
        words: [
          ["sweep", "подметать", "扫（地）", "🧹", "Сухая уборка веником или щёткой: крошки, пыль. Sweep – swept – swept.", "用扫帚干扫：碎屑、灰尘。sweep – swept – swept。"],
          ["mop", "мыть пол шваброй", "拖（地）", "", "Мокрая уборка, только пол. Сначала sweep, потом mop. Mop – mopped – mopped.", "用湿拖把，只说地板。先 sweep 再 mop。mop – mopped – mopped。"],
          ["scrub", "оттирать с силой", "用力刷洗", "", "Трёшь щёткой или жёсткой губкой то, что не отмывается: пригар, ванну. Сильнее, чем wipe.", "用刷子或粗海绵使劲刷难去的污垢：锅底、浴缸。比 wipe 用力得多。"],
          ["rinse", "ополоснуть водой", "用清水冲一下", "", "Быстро и только водой, без мыла: смыть пену, крошки, пыль с фруктов.", "很快，只用水不用洗洁精：冲掉泡沫、残渣、水果上的灰。"],
          ["soak", "замачивать", "浸泡", "", "Оставить в воде надолго и ничего не делать: рубашку, фасоль, кастрюлю.", "放在水里泡很久，不用动手：衬衫、豆子、锅。"],
          ["vacuum", "пылесосить", "用吸尘器吸", "", "Ковёр, диван, пол — пылесосом. И сам пылесос — a vacuum. В Британии — hoover.", "用吸尘器吸地毯、沙发、地板。吸尘器也叫 a vacuum。英国说 hoover。"],
        ],
        sents: [
          ["I'll sweep, and you take out the trash.|I will sweep, and you take out the trash.", "Я подмету, а ты вынеси мусор.", "我 扫地 ， 你 去 倒 垃圾 。"],
          ["He mops the kitchen floor every Sunday.", "Каждое воскресенье он моет пол на кухне шваброй.|Он моет пол на кухне шваброй каждое воскресенье.", "他 每个 星期天 都 拖 厨房 的 地 。"],
          ["I scrubbed the burnt pan for twenty minutes.", "Я двадцать минут оттирал пригоревшую сковородку.", "我 把 烧焦 的 锅 刷 了 二十 分钟 。"],
          ["Rinse your plate and put it in the dishwasher.", "Ополосни тарелку и поставь её в посудомойку.", "把 盘子 冲 一下 ， 放 进 洗碗机 。"],
          ["Let the beans soak overnight.", "Оставь фасоль замачиваться на ночь.", "让 豆子 泡 一 夜 。"],
          ["Don't vacuum while the baby is asleep.|Do not vacuum while the baby is asleep.", "Не пылесось, пока малыш спит.", "宝宝 睡觉 的 时候 别 吸尘 。"],
        ],
        talk: [
          ["A", "Are you ever going to wash that pan?", "Ты вообще собираешься мыть эту сковородку?", "那 口 锅 你 到底 洗 不 洗 ？"],
          ["B", "I can't. It's soaking.|I can't. It is soaking.", "Не могу. Она отмокает.", "不 行 ， 它 在 泡 着 呢 。"],
          ["A", "It's been soaking since Thursday!|It has been soaking since Thursday!", "Она отмокает с четверга!", "从 星期四 就 开始 泡 了 ！"],
          ["B", "Great things take time.", "Великие дела требуют времени.", "好事 都 需要 时间 。"],
        ],
        grammar: [
          ["She ___ the floor with a broom.", "swept", ["mopped", "vacuumed"], "Broom = веник → sweep. Mop — шваброй, vacuum — пылесосом.", "broom 是扫帚 → sweep。mop 用拖把，vacuum 用吸尘器。"],
          ["The floor is sticky, so get a bucket of hot water and ___ it.", "mop", ["sweep", "vacuum"], "Вода и ведро — это mop. Sweep и vacuum — сухая уборка.", "有水有桶，是 mop。sweep 和 vacuum 都是干的。"],
          ["He ___ the rug, and the cat hid from the noise.", "vacuumed", ["mopped", "rinsed"], "Ковёр и шум — это пылесос.", "地毯加噪音，说的是吸尘器。"],
        ],
        pick: [
          ["На полу сухие крошки и пыль. У вас в руках веник.", "地上有干的碎屑和灰尘，你手里拿着扫帚。", "I'll sweep the floor.", ["I'll rinse the floor.", "I'll mop the floor."], "Веником — sweep. Mop — мокрой шваброй, rinse — водой.", "用扫帚是 sweep。mop 用湿拖把，rinse 用水冲。"],
          ["К сковороде всё пригорело. Одной водой не смыть, надо тереть щёткой изо всех сил.", "锅底烧焦了，光用水冲不掉，得拿刷子使劲刷。", "You have to scrub it.", ["You just have to rinse it.", "You have to sweep it."], "С силой, щёткой — scrub. Rinse — только водой.", "使劲刷是 scrub。rinse 只是用水冲。"],
          ["Чашка уже вымыта, на ней осталась только пена. Нужно быстро смыть её водой.", "杯子已经洗好了，只剩一点泡沫，用水冲掉就行。", "Just rinse it.", ["Just scrub it.", "Just let it soak."], "Смыть пену водой — rinse. Scrub — тереть с силой, soak — оставить в воде.", "用水冲掉泡沫是 rinse。scrub 是用力刷，soak 是泡着。"],
          ["Пятно засохло. Положите рубашку в таз с водой и час её не трогайте.", "污渍干了。把衬衫放进一盆水里，一个小时别动它。", "Let it soak for an hour.", ["Scrub it for an hour.", "Rinse it for an hour."], "Лежит в воде само — soak. Scrub и rinse — вы работаете руками.", "放在水里不用管是 soak。scrub 和 rinse 都要动手。"],
        ],
        fix: [
          ["Yesterday I sweeped the whole garage.", "sweeped", "swept", "Неправильный глагол: sweep – swept – swept.", "不规则动词：sweep – swept – swept。"],
        ],
      },
      {
        id: "fd2l3",
        title: { en: "Rags, sponges and a clean home", ru: "Тряпки, губки и чистый дом", zh: "抹布、海绵和干净的家" },
        words: [
          ["rag", "тряпка", "旧抹布", "", "Кусок старой ткани, часто бывшая футболка. Его стирают и берут снова, а paper towel выбрасывают.", "旧布块，常是旧T恤剪的。洗了再用；paper towel 用完就扔。"],
          ["paper towel", "бумажное полотенце", "厨房纸巾", "", "Рулон на кухне, одноразовое. Napkin — салфетка за столом, tissue — для носа.", "厨房里一卷一卷的，用完就扔。napkin 是餐桌上的餐巾纸，tissue 是擦鼻子的面巾纸。"],
          ["sponge", "губка", "海绵", "🧽", "Для посуды и раковины: мягкая и впитывает воду. Читается «спандж».", "洗碗、擦水槽用，软而且吸水。读 /spʌndʒ/。"],
          ["dustpan", "совок", "簸箕", "", "В него сметают мусор. Веник отдельно — a broom, маленькая щётка — a brush.", "把扫起来的垃圾装进去。扫帚是 a broom，小刷子是 a brush。"],
          ["wring out", "выжать, скручивая", "拧干", "", "Скрутить двумя руками, чтобы вода вышла: тряпку, полотенце, купальник. Wring – wrung – wrung, w не читается.", "两手一拧，把水挤出来：抹布、毛巾、泳衣。wring – wrung – wrung，w 不发音。", 0, "pv"],
          ["spotless", "безупречно чистый", "一尘不染的", "✨", "Сильнее, чем clean: ни пятнышка. Spot = пятно, -less = без.", "比 clean 更强：一个污点都没有。spot = 污点，-less = 没有。"],
        ],
        sents: [
          ["Use an old rag for the oven.", "Возьми для духовки старую тряпку.", "擦 烤箱 用 旧 抹布 吧 。"],
          ["We're out of paper towels again.|We are out of paper towels again.", "У нас опять закончились бумажные полотенца.", "我们 的 厨房 纸巾 又 用 完 了 。"],
          ["This sponge smells worse than the dirty dishes.", "Эта губка пахнет хуже, чем грязная посуда.", "这 块 海绵 比 脏 碗 还 难闻 。"],
          ["Hold the dustpan while I sweep.", "Подержи совок, пока я подметаю.", "我 扫地 的 时候 ， 你 拿 着 簸箕 。"],
          ["Wring out the mop before you start.", "Выжми швабру, прежде чем начать.", "开始 之前 先 把 拖把 拧 干 。"],
          ["The apartment was spotless when her mom arrived.", "Когда приехала её мама, квартира была безупречно чистой.|Квартира была безупречно чистой, когда приехала её мама.", "她 妈妈 到 的 时候 ， 家 里 一尘不染 。"],
        ],
        talk: [
          ["A", "My parents land in an hour!", "Мои родители прилетают через час!", "我 爸妈 一 个 小时 后 就 落地 了 ！"],
          ["B", "Grab a rag. I'll get the vacuum.|Grab a rag. I will get the vacuum.", "Хватай тряпку, а я достану пылесос.", "你 拿 抹布 ， 我 去 拿 吸尘器 。"],
          ["A", "And where do we put all this stuff?", "А куда деть все эти вещи?", "那 这些 东西 放 哪儿 ？"],
          ["B", "In the closet. It'll look spotless.|In the closet. It will look spotless.", "В шкаф. Будет выглядеть идеально чисто.", "塞 衣柜 里 ， 看 起来 就 一尘不染 了 。"],
        ],
        grammar: [
          ["She ___ out the wet towel and hung it up.", "wrung", ["rang", "wiped"], "Wring – wrung – wrung. Rang — прошедшее от ring (звонить).", "wring – wrung – wrung。rang 是 ring（打电话、响铃）的过去式。"],
          ["He washed the glasses with a soft ___ and soap.", "sponge", ["dustpan", "broom"], "Посуду моют губкой. Dustpan — совок, broom — веник.", "洗杯子用海绵。dustpan 是簸箕，broom 是扫帚。"],
        ],
        pick: [
          ["Вы замели веником весь мусор в кучку. Теперь нужно то, куда его собрать.", "你用扫帚把垃圾扫成一堆，现在需要一个东西把它装起来。", "Can you pass me the dustpan?", ["Can you pass me the sponge?", "Can you pass me the rag?"], "Мусор сметают в совок — dustpan.", "扫起来的垃圾装进簸箕：dustpan。"],
          ["Тряпка в ведре полна воды. Чтобы протереть стол, её надо сначала скрутить и отжать.", "桶里的抹布吸满了水，擦桌子之前得先把水拧掉。", "Wring it out first.", ["Let it soak first.", "Rinse it first."], "Скрутить, чтобы вода вышла, — wring out. Soak и rinse только добавят воды.", "把水拧出来是 wring out。soak 和 rinse 只会让它更湿。"],
          ["Кот что-то срыгнул на пол. Вам нужно одноразовое: вытереть и сразу выбросить.", "猫在地上吐了，你想要一次性的东西，擦完就扔。", "Hand me a paper towel.", ["Hand me a sponge.", "Hand me a rag."], "Paper towel выбрасывают сразу. Rag и sponge моют и берут снова.", "paper towel 用完就扔。rag 和 sponge 洗了还要用。"],
          ["Вы пришли к друзьям: всё блестит, нигде ни пылинки.", "你去朋友家，到处亮闪闪的，一点灰尘都没有。", "Wow, this place is spotless!", ["Wow, this place is a mess!", "Wow, this place is soaked!"], "Ни пятнышка — spotless. A mess — наоборот, бардак.", "一点污渍都没有是 spotless。a mess 正相反，是一团糟。"],
        ],
        fix: [
          ["Sweep the crumbs into the sponge and empty it in the trash.", "sponge", "dustpan", "Крошки сметают в совок — dustpan. Губкой моют посуду.", "碎屑扫进簸箕（dustpan），海绵是洗碗用的。"],
        ],
        para: [
          [["My mother-in-law called to say she was ten minutes away.", "In those ten minutes, we swept, mopped, and hid the dirty dishes in the oven.", "When she walked in, she said the kitchen was spotless.", "Then she turned on the oven to bake us a pie."], "In those ten minutes ссылается на звонок, When she walked in — приезд, Then — развязка.", "In those ten minutes 接电话里的十分钟，When she walked in 是到家，Then 是结局。"],
        ],
      },
    ],
  },

  // ───────────────────────── fd3 Crack, chip, shatter
  {
    id: "fd3",
    field: "talk",
    level: "B1",
    icon: "💥",
    title: { en: "Crack, chip, shatter", ru: "Треснул, откололся, вдребезги", zh: "裂了、磕了、碎了" },
    tip: {
      ru: "• Crack — трещина, но вещь целая. Chip — откололся кусочек. Shatter — вдребезги.\n• Snap — тонкое и сухое ломается с хрустом: ветка, карандаш.\n• Dent — вмятина на металле, scratch — царапина на поверхности.\n• Tear и rip — бумага и ткань, bend — гнём, crumple — комкаем.\n• Squash — расплющить мягкое, crush — раздавить с большой силой, часто в крошку.",
      zh: "• crack 是有裂缝但没散，chip 是磕掉一小块，shatter 是碎成一地。\n• snap 是细而脆的东西啪地断开：树枝、铅笔。\n• dent 是金属上的坑，scratch 是表面的划痕。\n• tear 和 rip 说纸和布，bend 是弄弯，crumple 是揉皱。\n• squash 是把软的压扁，crush 是用大力压碎。",
    },
    lessons: [
      {
        id: "fd3l1",
        title: { en: "How badly is it broken?", ru: "Насколько сильно сломано?", zh: "坏到什么程度？" },
        words: [
          ["crack", "треснуть; трещина", "裂开；裂缝", "", "Появилась линия, но вещь не развалилась: экран, тарелка, стена. Если кусочек отлетел — chip.", "出现一条缝，但东西没散：屏幕、盘子、墙。掉了一小块是 chip。"],
          ["chip", "отколоть кусочек; скол", "磕掉一小块；缺口", "", "Нет маленького кусочка с края: чашка, зуб, лак на ногтях. Chip – chipped – chipped.", "边上少了一小块：杯子、牙、指甲油。chip – chipped – chipped。"],
          ["shatter", "разбиться вдребезги", "摔得粉碎", "", "Сотни осколков, уже не склеить. Обычно стекло. Намного сильнее, чем crack.", "碎成几百片，没法粘。多说玻璃，比 crack 严重得多。"],
          ["snap", "переломиться с хрустом", "啪的一声折断", "", "Тонкое и сухое ломается сразу, со щелчком: ветка, карандаш, резинка. Snapped.", "细而脆的东西一下子断开，带响声：树枝、铅笔、皮筋。snapped。"],
          ["dent", "вмятина; помять", "凹痕；撞瘪", "", "Яма в металле, ничего не отломилось: дверь машины, банка. Краска может быть цела.", "金属上凹进去一块，没有东西掉下来：车门、罐头。漆可能还是好的。"],
          ["scratch", "царапина; поцарапать", "划痕；划伤", "", "Тонкая линия на поверхности от ключей, ногтей, когтей. Ямы нет, иначе это dent.", "钥匙、指甲、爪子在表面留下的细线。没有凹坑，有坑就是 dent。"],
        ],
        sents: [
          ["My phone screen cracked, but it still works.", "Экран телефона треснул, но он ещё работает.", "我 的 手机 屏幕 裂 了 ， 但 还 能 用 。"],
          ["I chipped my favorite mug in the sink.", "Я отколол кусочек от любимой кружки в раковине.", "我 在 水槽 里 把 最 喜欢 的 杯子 磕 掉 了 一 块 。"],
          ["The glass hit the floor and shattered.", "Стакан упал на пол и разбился вдребезги.", "杯子 掉 在 地 上 ， 摔 得 粉碎 。"],
          ["The dry branch snapped under his foot.", "Сухая ветка хрустнула и сломалась у него под ногой.", "干 树枝 在 他 脚 下 啪 地 断 了 。"],
          ["Someone dented my car in the parking lot.", "Кто-то помял мою машину на парковке.", "有人 在 停车场 把 我 的 车 撞 瘪 了 。"],
          ["The cat scratched our new leather couch.", "Кошка поцарапала наш новый кожаный диван.", "猫 把 我们 的 新 皮 沙发 抓 出 了 划痕 。"],
        ],
        talk: [
          ["A", "What happened to the car?", "Что случилось с машиной?", "车 怎么 了 ？"],
          ["B", "Nothing. It's just a tiny scratch.|Nothing. It is just a tiny scratch.", "Ничего. Просто маленькая царапинка.", "没 什么 ， 就 一 道 小 划痕 。"],
          ["A", "A scratch? There's a dent in the door!|A scratch? There is a dent in the door!", "Царапинка? Да на двери вмятина!", "划痕 ？ 车门 上 有 个 坑 ！"],
          ["B", "A shopping cart attacked me.", "На меня напала тележка из супермаркета.", "一 辆 购物车 袭击 了 我 。"],
        ],
        grammar: [
          ["I pressed too hard, and the pencil ___ in two.", "snapped", ["dented", "scratched"], "In two = на две части. Тонкое сломалось с хрустом — snapped.", "in two = 断成两截。细的东西啪地断开：snapped。"],
          ["He dropped a can of beans, and now it has a ___ in its side.", "dent", ["chip", "snap"], "У металлической банки вмятина — dent. Chip — отколотый кусочек у посуды или зуба.", "金属罐头上的坑是 dent。chip 是杯子、牙齿磕掉的一小块。"],
          ["My keys were in the same pocket and ___ my phone screen.", "scratched", ["snapped", "dented"], "Ключи оставляют тонкие линии — scratch. Dent — вмятина, у стекла её не бывает.", "钥匙留下的是细划痕：scratch。dent 是凹坑，玻璃上不会有。"],
        ],
        pick: [
          ["Тарелка целая, из неё можно есть, но с края откололся крошечный кусочек.", "盘子还能用，但边上磕掉了一小块。", "This plate is chipped.", ["This plate is shattered.", "This plate is dented."], "Нет кусочка — chipped. Shattered — вдребезги, dented — о металле.", "缺一小块是 chipped。shattered 是粉碎，dented 说金属。"],
          ["На лобовом стекле появилась длинная тонкая линия. Стекло на месте, ничего не выпало.", "挡风玻璃上出现一条细长的缝，玻璃还在，没有掉下来。", "The windshield is cracked.", ["The windshield is shattered.", "The windshield is dented."], "Линия, но стекло держится — cracked.", "有裂缝但没散：cracked。"],
          ["Ваза упала на плитку, и теперь по всей кухне сотни осколков.", "花瓶掉在瓷砖上，厨房里到处是几百片碎片。", "The vase shattered.", ["The vase chipped.", "The vase got scratched."], "Сотни осколков — shattered. Chipped — откололся один кусочек.", "几百片碎片是 shattered。chipped 只是磕掉一小块。"],
          ["Вы задели столб. На дверце машины яма, но краска цела и ничего не отвалилось.", "你蹭到了柱子，车门凹进去一块，但漆没掉，什么也没断。", "There's a dent in the door.", ["There's a scratch on the door.", "There's a crack in the door."], "Яма в металле — dent. Scratch — линия на краске, а краска цела.", "金属凹下去是 dent。scratch 是漆上的划痕，可漆是好的。"],
        ],
        fix: [
          ["The mirror fell and dented into a thousand tiny pieces.", "dented", "shattered", "Тысяча осколков — shatter. Dent — только вмятина, ничего не разбивается.", "碎成一千片是 shatter。dent 只是凹进去，不会碎。"],
        ],
      },
      {
        id: "fd3l2",
        title: { en: "Tear, crush, bend", ru: "Порвать, раздавить, согнуть", zh: "撕、压、弯" },
        words: [
          ["tear", "рвать, порвать", "撕；撕破", "", "Бумага, ткань. Можно нарочно и аккуратно: tear along the line. Tear – tore – torn, читается «тэр»; слеза (tear) — «тир».", "纸、布。可以是有意、慢慢地撕：tear along the line。tear – tore – torn，读 /ter/；眼泪 tear 读 /tɪr/。"],
          ["rip", "разорвать резко, с треском", "猛地扯破", "", "То же, что tear, но быстрее и грубее. О штанах чаще всего ripped my pants. Rip – ripped – ripped.", "和 tear 意思一样，但更快更猛。裤子破了常说 ripped my pants。rip – ripped – ripped。"],
          ["crush", "раздавить с силой, раздробить", "压碎；碾碎", "", "Большая сила, часто остаются кусочки или порошок: лёд, чеснок, таблетка, банка.", "力气很大，常变成碎块或粉末：冰、蒜、药片、易拉罐。"],
          ["squash", "расплющить (мягкое)", "把（软的东西）压扁", "", "Мягкое становится плоским: банан, хлеб, жук. A squash — ещё и тыква или кабачок.", "软的东西变扁：香蕉、面包、虫子。a squash 还是南瓜类蔬菜。"],
          ["bend", "согнуть", "弄弯", "", "Форма изменилась, но вещь цела: ложка, ключ, колено. Bend – bent – bent.", "形状变了，但没断：勺子、钥匙、膝盖。bend – bent – bent。"],
          ["crumple", "скомкать, смять", "揉成一团；弄皱", "", "Бумага или одежда в складках и комках, но не порвана. Tear — уже на части.", "纸或衣服皱成一团，但没破。tear 是撕开了。"],
        ],
        sents: [
          ["She tore the letter in half.", "Она порвала письмо пополам.", "她 把 信 撕 成 了 两 半 。"],
          ["I ripped my pants at the wedding.", "На свадьбе у меня с треском порвались брюки.|На свадьбе я порвал брюки.", "我 在 婚礼 上 把 裤子 扯 破 了 。"],
          ["Crush two cloves of garlic with the knife.", "Раздави ножом два зубчика чеснока.", "用 刀 压 碎 两 瓣 蒜 。"],
          ["Somebody sat on my sandwich and squashed it.", "Кто-то сел на мой сэндвич и расплющил его.", "有人 坐 在 我 的 三明治 上 ， 把 它 压 扁 了 。"],
          ["He bent the key trying to open the wrong door.", "Он согнул ключ, пытаясь открыть не ту дверь.", "他 开 错 了 门 ， 把 钥匙 弄 弯 了 。"],
          ["I crumpled the receipt and threw it away.", "Я скомкал чек и выбросил его.", "我 把 收据 揉 成 一 团 扔 了 。"],
        ],
        talk: [
          ["A", "Did you put the watermelon on the bread?", "Ты положил арбуз на хлеб?", "你 把 西瓜 放 在 面包 上面 了 ？"],
          ["B", "Maybe. Is the bread okay?", "Возможно. Хлеб в порядке?", "可能 吧 。 面包 没 事 吧 ？"],
          ["A", "It's completely squashed.|It is completely squashed.", "Он совсем расплющен.", "完全 压 扁 了 。"],
          ["B", "Great, we're having flatbread tonight.|Great, we are having flatbread tonight.", "Отлично, сегодня у нас на ужин лепёшки.", "太 好 了 ， 今晚 吃 大饼 。"],
        ],
        grammar: [
          ["This page is ___, and half the recipe is missing.", "torn", ["tore", "bent"], "Половины нет — страница порвана: torn (tear – tore – torn). Bent — только согнута.", "少了一半，是被撕掉的：torn（tear – tore – torn）。bent 只是弯了。"],
          ["My sleeve caught on a nail and ___.", "ripped", ["bent", "crushed"], "Ткань зацепилась и порвалась — ripped. Bend и crush — не про ткань.", "布料被钩住扯破了：ripped。bend 和 crush 不说布。"],
          ["The nail was straight, but it ___ when I hit it.", "bent", ["tore", "crumpled"], "Гвоздь был прямой и согнулся: bend – bent – bent.", "钉子本来是直的，后来弯了：bend – bent – bent。"],
        ],
        pick: [
          ["Вы сели на спелый банан. Теперь он плоский, как блин.", "你一屁股坐在熟香蕉上，它现在扁得像张饼。", "I squashed the banana.", ["I tore the banana.", "I bent the banana."], "Мягкое стало плоским — squash.", "软的东西变扁是 squash。"],
          ["Вилка попала в измельчитель. Она целая, просто кривая.", "叉子掉进了厨余粉碎机，没断，只是弯了。", "The fork is bent.", ["The fork is torn.", "The fork is crumpled."], "Металл изменил форму, но цел — bent. Torn и crumpled — о бумаге и ткани.", "金属变形但没断是 bent。torn 和 crumpled 说纸和布。"],
          ["Письмо не получилось. Вы смяли лист в комок и бросили в корзину. Лист не порван.", "信没写好，你把纸揉成一团扔进垃圾桶，纸没有破。", "I crumpled up the letter.", ["I tore up the letter.", "I ripped up the letter."], "Смять в комок — crumple up. Tear up и rip up — порвать на куски.", "揉成一团是 crumple up。tear up 和 rip up 是撕碎。"],
          ["Для коктейля нужен лёд мелкими кусочками, а у вас большие кубики.", "调酒要碎冰，可你只有大冰块。", "Can you crush the ice?", ["Can you squash the ice?", "Can you bend the ice?"], "Твёрдое раздробить на мелкие кусочки — crush. Squash — расплющить мягкое.", "把硬的东西压成小碎块是 crush。squash 是把软的压扁。"],
        ],
        fix: [
          ["He bended the spoon like a magician.", "bended", "bent", "Неправильный глагол: bend – bent – bent.", "不规则动词：bend – bent – bent。"],
        ],
      },
      {
        id: "fd3l3",
        title: { en: "Old, faded, wobbly", ru: "Старое, выцветшее, шаткое", zh: "旧了、褪色、摇晃" },
        words: [
          ["worn", "потёртый, изношенный", "磨损的；用旧的", "", "Стало тонким или стёртым, потому что долго носили: подошвы, шины, ковёр. Но ещё служит. Wear – wore – worn.", "用久了变薄、磨掉了：鞋底、轮胎、地毯，但还能用。wear – wore – worn。"],
          ["broken", "сломанный, разбитый", "坏了的；破了的", "", "Не работает или на куски: The oven is broken. Break – broke – broken. Если просто старое — worn.", "不能用了或碎了：The oven is broken. break – broke – broken。只是旧了说 worn。"],
          ["wobbly", "шаткий", "摇摇晃晃的", "", "Качается из стороны в сторону, но стоит: стол, стул, зуб, ноги после спортзала.", "左右晃，但没倒：桌子、椅子、牙齿、练完腿的双腿。"],
          ["rusty", "ржавый", "生锈的", "", "Только железо и сталь после воды. В шутку о навыках: My French is rusty = подзабыл.", "只说沾水的铁和钢。也幽默地说技能生疏：My French is rusty。"],
          ["faded", "выцветший", "褪色的", "", "Цвет стал бледным от солнца или стирки, а сама вещь цела.", "被太阳晒或洗多了，颜色变淡，东西本身没坏。"],
          ["shrink", "сесть (уменьшиться)", "缩水；变小", "", "Обычно одежда от горячей воды и сушилки. Shrink – shrank – shrunk. Цвет при этом не меняется.", "多指衣服遇热水或烘干后变小，颜色不变。shrink – shrank – shrunk。"],
        ],
        sents: [
          ["The tires are worn, so drive carefully.", "Шины стёртые, так что веди осторожно.", "轮胎 磨损 了 ， 开车 小心 点 。"],
          ["The dryer is broken again.", "Сушилка опять сломана.|Сушилка опять сломалась.", "烘干机 又 坏 了 。"],
          ["Put some cardboard under that wobbly table.", "Подложи картон под этот шаткий стол.", "在 那 张 摇晃 的 桌子 下面 垫 点 纸板 。"],
          ["The rusty gate wakes up the whole street.", "Ржавая калитка будит всю улицу.", "生锈 的 大门 把 整 条 街 都 吵醒 了 。"],
          ["These jeans are faded, but I love them.", "Эти джинсы выцвели, но я их обожаю.", "这 条 牛仔裤 褪色 了 ， 但 我 很 喜欢 。"],
          ["Wool sweaters shrink in hot water.", "Шерстяные свитера садятся в горячей воде.", "羊毛 衫 在 热水 里 会 缩水 。"],
        ],
        talk: [
          ["A", "Did this sweater shrink?", "Этот свитер сел?", "这 件 毛衣 缩水 了 吗 ？"],
          ["B", "No, I think you grew.", "Нет, по-моему, это ты вырос.", "没有 ， 我 觉得 是 你 长高 了 。"],
          ["A", "I'm thirty-five!|I am thirty-five!", "Мне тридцать пять!", "我 都 三十五 岁 了 ！"],
          ["B", "Okay, it was the dryer.", "Ладно, это всё сушилка.", "好 吧 ， 是 烘干机 干 的 。"],
        ],
        grammar: [
          ["The bike stood in the rain all winter, and now the chain is ___.", "rusty", ["faded", "wobbly"], "Железо и вода — ржавчина: rusty. Faded — о цвете.", "铁碰到水会生锈：rusty。faded 说颜色。"],
          ["My favorite jeans ___ in the wash last night.", "shrank", ["shrink", "shrinking"], "Last night → прошедшее: shrink – shrank – shrunk.", "last night → 过去式：shrink – shrank – shrunk。"],
          ["The carpet by the door is ___ thin from all the shoes.", "worn", ["wear", "wore"], "Is + третья форма: wear – wore – worn. Worn thin = протёрт до тонкости.", "is + 过去分词：wear – wore – worn。worn thin = 磨薄了。"],
        ],
        pick: [
          ["Стол в кафе новый и целый, но качается, когда на него кладёшь руку.", "咖啡馆的桌子是新的，也没坏，但手一放上去就晃。", "This table is wobbly.", ["This table is worn.", "This table is rusty."], "Качается — wobbly. Worn — старый и стёртый, а стол новый.", "会晃是 wobbly。worn 是用旧磨损，可桌子是新的。"],
          ["Синие шторы от солнца стали почти белыми. Ткань цела, размер тот же.", "蓝窗帘被太阳晒得快成白色了，布没破，大小也没变。", "The curtains have faded.", ["The curtains have shrunk.", "The curtains are rusty."], "Ушёл цвет — fade. Shrink — стать меньше.", "颜色变淡是 fade。shrink 是变小。"],
          ["Свитер был вам впору, а после сушилки налезет только на ребёнка.", "毛衣本来正合身，烘干以后只有小孩能穿了。", "My sweater shrank.", ["My sweater faded.", "My sweater is worn."], "Стал меньше — shrank. Faded — выцвел, worn — износился.", "变小是 shrank。faded 是褪色，worn 是磨旧。"],
          ["На улице сорок градусов, а кондиционер не включается совсем.", "外面四十度，空调完全开不了。", "The AC is broken.", ["The AC is worn.", "The AC is wobbly."], "Не работает — broken. Worn — потёртый, wobbly — шатается.", "不能用了是 broken。worn 是磨旧，wobbly 是摇晃。"],
        ],
        fix: [
          ["The sun has rusted our blue curtains, and now they're almost white.", "rusted", "faded", "Ржавеет только железо. Ткань на солнце выцветает — fade.", "只有铁会生锈。布被太阳晒是褪色：fade。"],
        ],
        para: [
          [["My husband put my wool sweater in the dryer.", "It came out small enough for a teddy bear.", "To apologize, he bought me a new sweater.", "Now I do all the laundry, which may have been his plan."], "It — это свитер из первой фразы, a new sweater — взамен севшего, Now — итог истории.", "It 指第一句的毛衣，a new sweater 是赔的新毛衣，Now 是最后的结果。"],
        ],
      },
    ],
  },

  // ───────────────────────── fd4 Hot, warm, freezing
  {
    id: "fd4",
    field: "talk",
    level: "B1",
    icon: "🌡️",
    title: { en: "Hot, warm, freezing", ru: "Горячо, тепло, ледяное", zh: "烫、温、冰" },
    tip: {
      ru: "• От холодного к горячему: freezing → chilly → cool → lukewarm → boiling hot.\n• Cool — приятно, chilly — уже зябко.\n• Lukewarm — о кофе, супе, воде; о погоде так не говорят.\n• Термостат в США — в Фаренгейтах: 60 °F ≈ 16 °C, 72 °F ≈ 22 °C.\n• Sip — по чуть-чуть, gulp — большими глотками, nibble — грызть по крошке.\n• На кухне: slice — ломтики, dice — кубики, mince — мельчайшие кусочки, mash — пюре.",
      zh: "• 从冷到热：freezing → chilly → cool → lukewarm → boiling hot。\n• cool 是舒服的凉，chilly 是有点冷了。\n• lukewarm 说咖啡、汤、水，不说天气。\n• 美国的空调用华氏度：60 °F ≈ 16 °C，72 °F ≈ 22 °C。\n• sip 是小口喝，gulp 是大口灌，nibble 是一点点地啃。\n• 厨房里：slice 切片，dice 切丁，mince 切末，mash 捣成泥。",
    },
    lessons: [
      {
        id: "fd4l1",
        title: { en: "Cool or freezing?", ru: "Прохладно или ледяной холод?", zh: "凉爽还是冻死了？" },
        words: [
          ["lukewarm", "еле тёплый", "温吞的；不冷不热的", "", "О жидкости и еде: кофе, суп, ванна. Обычно это жалоба. О погоде — warm.", "说液体和食物：咖啡、汤、洗澡水，多半是抱怨。天气说 warm。"],
          ["boiling hot", "обжигающе горячий, пышущий жаром", "滚烫的；热得要命的", "🥵", "Самая сильная степень: о чае, супе и о погоде (в шутку: It's boiling hot today). Сильнее, чем hot.", "程度最高：茶、汤，也可夸张地说天气（It's boiling hot today）。比 hot 更强。", 0, "set"],
          ["chilly", "зябкий, неприятно прохладный", "有点冷的；凉飕飕的", "", "Хочется накинуть кофту. Холоднее, чем cool, но до freezing далеко. О погоде и комнате.", "想披件外套的那种冷。比 cool 冷，但远不到 freezing。说天气和房间。"],
          ["freezing", "ледяной, очень холодный", "冻死人的；冰冷的", "🥶", "Очень сильный холод. I'm freezing = я ужасно замёрз, необязательно мороз на улице.", "非常冷。I'm freezing = 我快冻死了，不一定真的在零度以下。"],
          ["cool", "приятно прохладный", "凉爽的", "", "Прохлада, которая нравится: вечер, подвал, простыня. Если неприятно — chilly. Ещё значит «круто».", "让人舒服的凉：傍晚、地下室、床单。不舒服就是 chilly。另外还有“酷”的意思。"],
          ["stuffy", "душный", "闷的；不通风的", "", "Не о температуре, а о том, что нет свежего воздуха. A stuffy nose — заложенный нос.", "说的不是温度，而是没有新鲜空气。a stuffy nose 是鼻塞。"],
        ],
        sents: [
          ["Why is my coffee lukewarm already?", "Почему мой кофе уже еле тёплый?", "我 的 咖啡 怎么 已经 温吞吞 的 了 ？"],
          ["Careful, the soup is boiling hot.", "Осторожно, суп обжигающе горячий.", "小心 ， 汤 滚烫 滚烫 的 。"],
          ["It's chilly tonight, so take a sweater.|It is chilly tonight, so take a sweater.", "Сегодня вечером зябко, так что возьми свитер.", "今晚 有点 冷 ， 带 件 毛衣 吧 。"],
          ["The lake was freezing, but he jumped in.", "Озеро было ледяное, но он прыгнул.", "湖水 冰冷 ， 但 他 还是 跳 了 进去 。"],
          ["The basement is nice and cool in summer.", "Летом в подвале приятно прохладно.|В подвале летом приятно прохладно.", "地下室 夏天 很 凉爽 。"],
          ["The bus was so stuffy that I got off early.", "В автобусе было так душно, что я вышел раньше.", "公交车 里 太 闷 了 ， 我 提前 下车 了 。"],
        ],
        talk: [
          ["A", "Who set the thermostat to sixty?", "Кто поставил термостат на шестьдесят градусов?", "谁 把 空调 调 到 六十 度 了 ？"],
          ["B", "Me. I like it cool.", "Я. Люблю, когда прохладно.", "我 。 我 喜欢 凉爽 。"],
          ["A", "This isn't cool, it's freezing!|This is not cool, it is freezing!", "Это не прохладно, это ледяной холод!", "这 不 是 凉爽 ， 是 冻死人 ！"],
          ["B", "So put on a sweater. Or two.", "Ну надень свитер. Или два.", "那 就 穿 件 毛衣 ， 或者 两 件 。"],
        ],
        grammar: [
          ["Don't touch the pot! It just came off the stove and it's ___.", "boiling hot", ["lukewarm", "chilly"], "Только что с плиты — boiling hot. Lukewarm — еле тёплый, его трогать не страшно.", "刚从炉子上拿下来：boiling hot。lukewarm 不烫，碰了没事。"],
          ["It's a bit ___ in here. Can I borrow your sweater?", "chilly", ["stuffy", "lukewarm"], "Нужен свитер — значит зябко: chilly. Stuffy — нет воздуха, lukewarm — о жидкости.", "要借毛衣，说明有点冷：chilly。stuffy 是闷，lukewarm 说液体。"],
          ["After the hot street, the museum was nice and ___.", "cool", ["freezing", "stuffy"], "Nice and + приятное: cool. Freezing и stuffy — неприятно.", "nice and 后面接舒服的感觉：cool。freezing 和 stuffy 都难受。"],
        ],
        pick: [
          ["Вы забыли про чай на сорок минут. Он уже не горячий, но ещё и не холодный.", "你把茶忘了四十分钟，已经不烫了，但也还没凉透。", "My tea is lukewarm.", ["My tea is boiling hot.", "My tea is freezing."], "Ни горячий, ни холодный — lukewarm.", "不热也不冷是 lukewarm。"],
          ["Вечер, лёгкий ветерок. Не мороз, но без кофты зябко.", "傍晚有点风，不算冰冷，但不穿外套会觉得冷。", "It's a little chilly out.", ["It's a little lukewarm out.", "It's a little stuffy out."], "Зябко, хочется кофту — chilly. Lukewarm — о кофе и супе, не о погоде.", "想披件外套的冷是 chilly。lukewarm 说咖啡和汤，不说天气。"],
          ["На улице минус пятнадцать, вы не чувствуете пальцев.", "外面零下十五度，你的手指都没知觉了。", "I'm freezing!", ["I'm a bit cool.", "I'm lukewarm!"], "Очень сильный холод — freezing.", "冷到极点是 freezing。"],
          ["В комнате весь день закрыты окна, сидят десять человек, нечем дышать.", "房间窗户关了一整天，坐了十个人，都快喘不过气了。", "It's so stuffy in here.", ["It's so cool in here.", "It's so chilly in here."], "Нет свежего воздуха — stuffy.", "没有新鲜空气是 stuffy。"],
        ],
        fix: [
          ["All the windows are shut, and it's so chilly that I can't breathe.", "chilly", "stuffy", "Нечем дышать — stuffy. Chilly — просто зябко, дышать это не мешает.", "闷得喘不过气是 stuffy。chilly 只是有点冷，不影响呼吸。"],
        ],
      },
      {
        id: "fd4l2",
        title: { en: "Sip, gulp, nibble", ru: "Глоток, залпом, по крошке", zh: "抿、灌、啃" },
        words: [
          ["bite", "кусать, откусить", "咬；咬一口", "", "Один раз сжать зубы: яблоко, комар, собака. Дальше — chew. Bite – bit – bitten.", "牙齿咬一下：苹果、蚊子、狗。之后才是 chew。bite – bit – bitten。"],
          ["chew", "жевать", "嚼", "", "Долго работать зубами, пока еда не станет мягкой. Chewing gum — жвачка.", "用牙反复嚼，把食物嚼软。chewing gum 是口香糖。"],
          ["swallow", "глотать, проглотить", "咽下去；吞", "", "Еда или таблетка уходит в горло. Нейтрально: ни быстро, ни медленно. Быстро и жадно — gulp.", "食物或药片进喉咙。中性词，不说快慢。又快又大口是 gulp。"],
          ["sip", "пить маленькими глоточками", "小口抿着喝", "🍵", "Медленно и понемногу: горячий чай, вино. Противоположность gulp. Sip – sipped – sipped.", "慢慢地、一点点喝：热茶、红酒。和 gulp 相反。sip – sipped – sipped。"],
          ["gulp", "глотать большими глотками, залпом", "大口灌", "", "Быстро и много: очень хочется пить или опаздываешь. Часто gulp down.", "又快又多：很渴或赶时间。常说 gulp down。"],
          ["nibble", "грызть по чуть-чуть, отщипывать", "一点一点地啃", "🐹", "Крошечные кусочки, как хомяк: печенье, сыр. Обычно nibble on. Bite — нормальный кусок.", "像仓鼠一样小小地啃：饼干、奶酪。常说 nibble on。bite 是正常的一口。"],
        ],
        sents: [
          ["I bit into the apple and saw half a worm.", "Я откусил яблоко и увидел половину червяка.", "我 咬 了 一 口 苹果 ， 看见 了 半 条 虫子 。"],
          ["Chew your steak well, it's a bit tough.|Chew your steak well, it is a bit tough.", "Хорошо жуй стейк, он жестковат.", "牛排 要 好好 嚼 ， 有点 硬 。"],
          ["The dog swallowed my wedding ring.", "Собака проглотила моё обручальное кольцо.", "狗 把 我 的 结婚 戒指 吞 下去 了 。"],
          ["She slowly sipped her tea and said nothing.", "Она медленно пила чай маленькими глоточками и молчала.", "她 慢慢 地 小口 喝 着 茶 ， 什么 也 没 说 。"],
          ["He gulped down his coffee and ran out.", "Он залпом выпил кофе и выбежал.", "他 大口 灌 下 咖啡 就 跑 出去 了 。"],
          ["I'm not hungry, so I'll just nibble on some cheese.|I am not hungry, so I will just nibble on some cheese.", "Я не голоден, так что просто погрызу немного сыра.", "我 不 饿 ， 就 啃 一点 奶酪 吧 。"],
        ],
        talk: [
          ["A", "Did you eat my pizza?", "Ты съел мою пиццу?", "你 吃 了 我 的 比萨 ？"],
          ["B", "I just nibbled on it a little.", "Я просто чуть-чуть погрыз.", "我 就 啃 了 一点点 。"],
          ["A", "There's only crust left!|There is only crust left!", "Осталась одна корка!", "只 剩 饼边 了 ！"],
          ["B", "I saved you the crunchy part.", "Я оставил тебе хрустящую часть.", "我 把 最 脆 的 部分 留 给 你 了 。"],
        ],
        grammar: [
          ["Our neighbor's dog ___ the mailman yesterday.", "bit", ["bite", "bitten"], "Yesterday → прошедшее: bite – bit – bitten.", "yesterday → 过去式：bite – bit – bitten。"],
          ["This gum has no taste. I've been ___ it for an hour.", "chewing", ["sipping", "swallowing"], "Жвачку жуют: chew gum. Sip — только о напитках.", "口香糖是嚼的：chew gum。sip 只说喝饮料。"],
          ["My throat is so sore that it hurts to ___.", "swallow", ["chew", "nibble"], "Болит горло — больно глотать: swallow. Жуют (chew) зубами.", "嗓子疼，咽东西就疼：swallow。chew 是用牙嚼。"],
        ],
        pick: [
          ["Чай очень горячий, поэтому вы пьёте его осторожно, по капельке.", "茶很烫，所以你小心地一点一点喝。", "I'm sipping my tea.", ["I'm gulping down my tea.", "I'm chewing my tea."], "Понемногу и медленно — sip. Gulp down — большими глотками.", "慢慢地小口喝是 sip。gulp down 是大口灌。"],
          ["После пробежки вы за три секунды большими глотками выпили бутылку воды.", "跑完步，你三秒钟大口喝完了一瓶水。", "I gulped down the whole bottle.", ["I sipped the whole bottle.", "I nibbled on the whole bottle."], "Быстро и большими глотками — gulp down.", "又快又大口是 gulp down。"],
          ["Врач: таблетку нельзя разжёвывать, её надо принять целиком, запив водой.", "医生说：药片不能嚼，要用水整片吞下。", "Swallow it whole with water.", ["Chew it well with water.", "Nibble on it with water."], "Целиком — swallow it whole.", "整片吞下是 swallow it whole。"],
          ["Жена не голодна. Она уже десять минут ест одно печенье крошечными кусочками.", "妻子不饿，一块饼干一小点一小点地吃了十分钟。", "She's nibbling on a cookie.", ["She's gulping down a cookie.", "She's sipping a cookie."], "Крошечными кусочками — nibble on. Sip — только о напитках.", "一小点一小点地吃是 nibble on。sip 只说喝。"],
        ],
        fix: [
          ["The steak was so tough that I had to sip each piece forever.", "sip", "chew", "Жёсткое мясо долго жуют — chew. Sip говорят только о напитках.", "硬的牛排要嚼很久：chew。sip 只说喝东西。"],
        ],
      },
      {
        id: "fd4l3",
        title: { en: "Slice, dice, mash", ru: "Ломтики, кубики, пюре", zh: "切片、切丁、捣泥" },
        words: [
          ["slice", "резать ломтиками", "切片", "", "Плоские тонкие куски: хлеб, помидор, сыр. A slice of pizza — кусок пиццы.", "切成扁平的薄片：面包、番茄、奶酪。a slice of pizza 是一块比萨。"],
          ["dice", "резать кубиками", "切丁", "", "Маленькие кубики, как игральные кости (dice): картошка, морковь в салат.", "切成小方块，像骰子（dice）一样：土豆丁、胡萝卜丁。"],
          ["mince", "мелко-мелко порубить", "切末；剁碎", "", "Мельче, чем dice: чеснок, имбирь, зелень. Но мясной фарш в США — ground beef, а не minced meat.", "比 dice 更细：蒜末、姜末、香菜末。美国的牛肉馅叫 ground beef，不叫 minced meat。"],
          ["peel", "чистить от кожуры", "削皮；剥皮", "", "Снять кожуру ножом или руками: картошку, банан, апельсин. Внутри ничего не режем.", "用刀或手去皮：土豆、香蕉、橙子。只去皮，不切里面。"],
          ["grate", "тереть на тёрке", "擦丝；擦碎", "", "Получается стружка: сыр, морковь, цедра. Тёрка — a grater. Читается как great.", "用擦子擦成细丝：奶酪、胡萝卜、柠檬皮。擦子叫 a grater。和 great 读音一样。"],
          ["mash", "размять в пюре", "捣成泥", "", "Мягкое давим вилкой или толкушкой, кусочков не остаётся: картошка, банан, авокадо.", "用叉子或压泥器把软的东西压成泥：土豆、香蕉、牛油果。"],
        ],
        sents: [
          ["Slice the bread a little thinner, please.", "Режь хлеб чуть тоньше, пожалуйста.", "请 把 面包 切 薄 一点 。"],
          ["Dice the carrots for the fried rice.", "Нарежь морковь кубиками для жареного риса.", "把 胡萝卜 切 成 丁 做 炒饭 。"],
          ["Mince the garlic as finely as you can.", "Поруби чеснок как можно мельче.", "把 蒜 切 成 末 ， 越 细 越 好 。"],
          ["I cry less when you peel the onions.", "Я меньше плачу, когда лук чистишь ты.", "你 剥 洋葱 的 时候 ， 我 哭 得 少 一点 。"],
          ["He grated the cheese and part of his thumb.", "Он натёр на тёрке сыр и кусочек своего пальца.", "他 擦 奶酪 丝 ， 把 大拇指 也 擦 掉 了 一点 。"],
          ["Mash the potatoes with butter and milk.", "Разомни картошку с маслом и молоком.", "把 土豆 加 黄油 和 牛奶 捣 成 泥 。"],
        ],
        talk: [
          ["A", "Did you mash the potatoes?", "Ты размял картошку?", "土豆 捣 成 泥 了 吗 ？"],
          ["B", "No, I diced them.", "Нет, я нарезал её кубиками.", "没有 ， 我 切 成 丁 了 。"],
          ["A", "But we're making mashed potatoes!|But we are making mashed potatoes!", "Но мы же делаем пюре!", "可 我们 要 做 土豆泥 啊 ！"],
          ["B", "Not anymore. We're making soup.|Not anymore. We are making soup.", "Уже нет. Мы варим суп.", "现在 不 做 了 ， 改 做 汤 。"],
        ],
        grammar: [
          ["You don't have to ___ the apple. The skin is good for you.", "peel", ["slice", "dice"], "Речь о кожуре (skin) — peel. Slice и dice — резать.", "说的是皮（skin），用 peel。slice 和 dice 是切。"],
          ["I ___ the avocado with a fork until it was smooth.", "mashed", ["sliced", "grated"], "Вилкой до гладкой массы — mash. Режут ножом, трут на тёрке.", "用叉子压到细滑是 mash。slice 用刀，grate 用擦子。"],
        ],
        pick: [
          ["В салат картошка нужна маленькими ровными кубиками.", "做沙拉要把土豆切成整齐的小方块。", "Dice the potatoes.", ["Mash the potatoes.", "Slice the potatoes."], "Кубики — dice. Slice — плоские ломтики, mash — пюре.", "小方块是 dice。slice 是切片，mash 是捣泥。"],
          ["Чеснок уже очищен. Его надо порубить ножом так мелко, чтобы кусочков почти не было видно.", "蒜已经剥好了，要用刀切得极细，几乎看不出颗粒。", "Mince the garlic.", ["Slice the garlic.", "Peel the garlic."], "Мельче некуда — mince. Slice — ломтики, а peel — почистить, это уже сделано.", "切到最细是 mince。slice 是切片，peel 是剥皮，已经剥好了。"],
          ["Вам нужна сырная стружка на пасту, в руках у вас тёрка.", "你想在意面上加奶酪丝，手里拿着擦子。", "I'll grate some cheese.", ["I'll mash some cheese.", "I'll dice some cheese."], "На тёрке — grate. Тёрка — a grater.", "用擦子擦丝是 grate，擦子叫 a grater。"],
          ["Для бургера нужен помидор тонкими плоскими кружочками.", "做汉堡需要又薄又圆的番茄片。", "Slice the tomato.", ["Dice the tomato.", "Mash the tomato."], "Плоские кружочки — slice. Dice — кубики.", "扁平的圆片是 slice。dice 是小方块。"],
        ],
        fix: [
          ["You have to grate a banana first, because nobody eats the skin.", "grate", "peel", "Снять кожуру — peel. Grate — тереть на тёрке.", "剥皮是 peel。grate 是用擦子擦丝。"],
        ],
        para: [
          [["I decided to cook a romantic dinner for two.", "First, I peeled and diced ten onions.", "By the tenth one, I was crying like a baby.", "Then my wife came home, saw my tears, and ordered pizza."], "By the tenth one — про десятый лук из второй фразы, Then — жена увидела слёзы.", "By the tenth one 指第二句的十个洋葱，Then 说妻子回家看到眼泪。"],
        ],
      },
    ],
  },

  // ───────────────────────── fd5 How exactly did he move?
  {
    id: "fd5",
    field: "talk",
    level: "B2",
    icon: "🚶",
    title: { en: "How exactly did he move?", ru: "Как именно он двигался?", zh: "他到底是怎么动的？" },
    tip: {
      ru: "• Walk почти всегда можно заменить точнее: stroll (не спеша), rush (бегом по делам), sneak (тайком), wander (без цели).\n• Trip — зацепился за предмет, slip — поскользнулся. Trip over a toy, slip on ice.\n• Lean — опереться, crouch — присесть, crawl — на четвереньках.\n• Руками: grab — схватить, squeeze — сжать, pinch — двумя пальцами, pat — ладонью.\n• Toss — легко бросить, shove — грубо толкнуть.",
      zh: "• walk 常可以说得更准确：stroll（悠闲）、rush（赶时间）、sneak（偷偷地）、wander（没有目的）。\n• trip 是脚被绊到，slip 是脚下打滑：trip over a toy，slip on ice。\n• lean 是靠着，crouch 是蹲下，crawl 是手脚并用地爬。\n• 手的动作：grab 抓，squeeze 捏紧，pinch 用两指掐，pat 用手掌轻拍。\n• toss 是轻轻一扔，shove 是粗鲁地推。",
    },
    lessons: [
      {
        id: "fd5l1",
        title: { en: "Stroll, rush, sneak", ru: "Прогуляться, помчаться, прокрасться", zh: "散步、赶路、溜进去" },
        words: [
          ["stroll", "прогуливаться не спеша", "悠闲地散步", "", "Медленно и для удовольствия: вечером, по парку, по пляжу. Есть удовольствие — в отличие от wander, где просто нет цели.", "慢慢走，为了享受：傍晚、公园、海边。重点是惬意；wander 的重点是没有目的。"],
          ["rush", "мчаться, торопиться", "匆忙地赶；冲", "🏃", "Спешка, мало времени: rush to work, rush to the ER. Rush hour — час пик.", "赶时间，很急：rush to work、rush to the ER。rush hour 是高峰期。"],
          ["sneak", "прокрасться тайком", "偷偷地溜", "", "Главное — чтобы никто не узнал. Прошедшее в США: snuck или sneaked, верно и то и другое.", "关键是不让别人知道。美国过去式 snuck 和 sneaked 都对。"],
          ["limp", "хромать", "一瘸一拐地走", "", "Одна нога болит, поэтому идёшь неровно. Ни скорость, ни цель тут не важны.", "一条腿疼，走路不平稳。跟快慢、目的无关。"],
          ["wander", "бродить без цели", "漫无目的地走", "", "Нет плана и маршрута, иногда заблудился. Не путай с wonder (задаваться вопросом).", "没有计划和路线，有时是迷路了。别和 wonder（想知道）混淆。"],
          ["tiptoe", "идти на цыпочках", "踮着脚走", "", "Чтобы не шуметь. Не обязательно тайна: можно просто беречь чей-то сон. Tiptoed.", "为了不出声。不一定是秘密，可能只是怕吵醒别人。过去式 tiptoed。"],
        ],
        sents: [
          ["We strolled along the beach after dinner.", "После ужина мы не спеша прогулялись по пляжу.|Мы не спеша прогулялись по пляжу после ужина.", "晚饭 后 我们 沿着 海滩 悠闲 地 散步 。"],
          ["She rushed to the airport without her passport.", "Она помчалась в аэропорт без паспорта.", "她 急忙 赶 去 机场 ， 却 没 带 护照 。"],
          ["He snuck out of the meeting to eat a donut.|He sneaked out of the meeting to eat a donut.", "Он тайком улизнул с совещания, чтобы съесть пончик.", "他 偷偷 溜 出 会议室 去 吃 甜甜圈 。"],
          ["He hurt his knee and limped back to the car.", "Он ушиб колено и дохромал до машины.", "他 伤 了 膝盖 ， 一瘸一拐 地 走 回 车 里 。"],
          ["We wandered around Ikea for three hours.", "Мы три часа бродили по Икее.", "我们 在 宜家 里 漫无目的 地 逛 了 三 个 小时 。"],
          ["I tiptoed past the sleeping baby.", "Я на цыпочках прошёл мимо спящего малыша.", "我 踮 着 脚 从 熟睡 的 宝宝 身边 走过 。"],
        ],
        talk: [
          ["A", "Are you sneaking out of the gym?", "Ты что, тайком сбегаешь из спортзала?", "你 是 想 偷偷 溜 出 健身房 吗 ？"],
          ["B", "No, I'm strolling to the exit.|No, I am strolling to the exit.", "Нет, я прогуливаюсь к выходу.", "没有 ， 我 在 悠闲 地 走 向 出口 。"],
          ["A", "Then why are you limping?", "Тогда почему ты хромаешь?", "那 你 怎么 一瘸一拐 的 ？"],
          ["B", "The treadmill won.", "Беговая дорожка победила.", "跑步机 赢 了 。"],
        ],
        grammar: [
          ["We ___ out of the room so our steps wouldn't wake the baby.", "tiptoed", ["rushed", "limped"], "Чтобы не было слышно шагов — tiptoe.", "为了不让脚步声吵醒宝宝：tiptoe。"],
          ["I overslept, so I had to ___ to work.", "rush", ["stroll", "wander"], "Проспал — спешишь: rush. Stroll и wander — без спешки.", "睡过头了要赶时间：rush。stroll 和 wander 都不急。"],
          ["He twisted his ankle and ___ to the bench.", "limped", ["strolled", "tiptoed"], "Подвернул ногу — хромает: limp.", "扭了脚，走路一瘸一拐：limp。"],
        ],
        pick: [
          ["Воскресенье, хорошая погода. Вы с кофе медленно гуляете по парку и наслаждаетесь.", "星期天天气很好，你们端着咖啡在公园里慢慢走，很惬意。", "We're strolling through the park.", ["We're rushing through the park.", "We're sneaking through the park."], "Медленно и с удовольствием — stroll. Sneak — тайком.", "慢慢地享受是 stroll。sneak 是偷偷摸摸。"],
          ["Подросток вернулся в три часа ночи и сделал всё, чтобы родители не узнали.", "十几岁的孩子凌晨三点回家，想尽办法不让父母知道。", "He snuck into the house.", ["He rushed into the house.", "He strolled into the house."], "Тайком — sneak (snuck). Stroll — спокойно, не прячась.", "偷偷地是 sneak（snuck）。stroll 是大大方方慢慢走。"],
          ["Друг подвернул ногу и идёт, стараясь на неё не наступать.", "朋友扭了脚，走路时尽量不踩那只脚。", "He's limping.", ["He's tiptoeing.", "He's wandering."], "Одна нога болит — limp. Tiptoe — на носках, чтобы не шуметь.", "一条腿疼是 limp。tiptoe 是踮脚不出声。"],
          ["В новом городе вы ходили по улицам без карты, без плана и без спешки.", "在陌生的城市，你们没有地图、没有计划，也不着急，随便走。", "We wandered around the city.", ["We rushed around the city.", "We limped around the city."], "Без цели и плана — wander.", "没有目的和计划是 wander。"],
        ],
        fix: [
          ["We wondered around the old town without a map.", "wondered", "wandered", "Бродить — wander. Wonder — задаваться вопросом, удивляться.", "闲逛是 wander；wonder 是“想知道、纳闷”。"],
        ],
      },
      {
        id: "fd5l2",
        title: { en: "Trip, slip, crawl", ru: "Споткнуться, поскользнуться, ползти", zh: "绊、滑、爬" },
        words: [
          ["trip", "споткнуться обо что-то", "绊到脚；绊倒", "", "Нога зацепилась за предмет: trip over the cord. Можно упасть, а можно и нет. Trip – tripped – tripped.", "脚被东西钩到：trip over the cord。不一定摔倒。trip – tripped – tripped。"],
          ["slip", "поскользнуться", "滑倒；打滑", "", "Нога уехала на мокром или льду: slip on the ice. Предмет не мешал, в отличие от trip. Slipped.", "脚在湿地或冰上打滑：slip on the ice。没有东西绊脚，这点和 trip 不同。slipped。"],
          ["stumble", "идти спотыкаясь, пошатываясь", "跌跌撞撞地走", "", "Потерял равновесие, но обычно не упал: в темноте, спросонья, от усталости. Причина не важна.", "失去平衡，但一般没摔倒：天黑、没睡醒、太累。不强调原因。"],
          ["lean", "прислониться; наклониться", "倚靠；倾身", "", "Стоишь под наклоном и опираешься: lean against the wall, lean on me. Ноги на месте.", "身体倾斜，靠着东西：lean against the wall、lean on me。脚不动。"],
          ["crouch", "присесть на корточки, пригнуться", "蹲下；弯腰躲着", "", "Колени согнуты, стоишь на ступнях, с места не двигаешься. Часто crouch down.", "膝盖弯曲，脚着地，待在原地不动。常说 crouch down。"],
          ["crawl", "ползти на четвереньках", "（手脚并用地）爬", "", "На руках и коленях, как малыш, и при этом двигаешься. Traffic is crawling = машины еле ползут.", "用手和膝盖往前爬，像婴儿一样。Traffic is crawling = 堵得车慢慢挪。"],
        ],
        sents: [
          ["I tripped over my own shoes.", "Я споткнулся о собственные ботинки.", "我 被 自己 的 鞋 绊 倒 了 。"],
          ["She slipped on the wet bathroom floor.", "Она поскользнулась на мокром полу в ванной.", "她 在 浴室 的 湿 地板 上 滑 倒 了 。"],
          ["Half asleep, he stumbled to the coffee machine.", "В полусне он, спотыкаясь, добрёл до кофеварки.", "他 半睡半醒 ， 跌跌撞撞 地 走 到 咖啡机 前 。"],
          ["Don't lean on the door, it's open.|Do not lean on the door, it is open.", "Не прислоняйся к двери, она открыта.", "别 靠 在 门 上 ， 门 开 着 呢 。"],
          ["He crouched down to pet the cat.", "Он присел на корточки, чтобы погладить кошку.", "他 蹲 下来 摸 猫 。"],
          ["Our baby crawls faster than I walk.", "Наш малыш ползает быстрее, чем я хожу.", "我们 的 宝宝 爬 得 比 我 走 得 还 快 。"],
        ],
        talk: [
          ["A", "Why are you crawling on the floor?", "Почему ты ползаешь по полу?", "你 怎么 在 地 上 爬 ？"],
          ["B", "I dropped my contact lens.", "Я уронил контактную линзу.", "我 的 隐形 眼镜 掉 了 。"],
          ["A", "Did you find it?", "Нашёл?", "找到 了 吗 ？"],
          ["B", "No, but I found your keys.", "Нет, зато нашёл твои ключи.", "没有 ， 不过 找到 了 你 的 钥匙 。"],
        ],
        grammar: [
          ["He stood there ___ against the wall, looking at his phone.", "leaning", ["crawling", "stumbling"], "Against the wall = опираясь на стену: lean against.", "against the wall = 靠着墙：lean against。"],
          ["I didn't see the box in the dark and ___ over it.", "tripped", ["slipped", "leaned"], "Споткнуться о предмет — trip over. Поскользнуться — slip on.", "被东西绊到是 trip over。打滑是 slip on。"],
          ["The sidewalk is icy, so walk slowly or you'll ___.", "slip", ["crawl", "lean"], "Лёд — скользко: slip.", "结冰的路面会打滑：slip。"],
        ],
        pick: [
          ["На тротуаре лёд. Ваши ноги уехали вперёд, и вы сели на асфальт.", "人行道结了冰，你脚下一滑，一屁股坐在地上。", "I slipped on the ice.", ["I tripped over the ice.", "I leaned on the ice."], "Скользко — slip on. Trip over — зацепиться ногой за предмет.", "打滑是 slip on。trip over 是脚被东西绊到。"],
          ["Ваша нога зацепилась за провод от лампы, и вы чуть не упали.", "你的脚被台灯的电线钩住，差点摔倒。", "I tripped over the cord.", ["I slipped on the cord.", "I crouched over the cord."], "Зацепился ногой — trip over.", "脚被钩住是 trip over。"],
          ["Играя в прятки, сын согнул колени и сидит неподвижно за диваном, опираясь на ступни.", "玩捉迷藏时，儿子弯着膝盖、脚踩着地，一动不动地躲在沙发后面。", "He's crouching behind the couch.", ["He's crawling behind the couch.", "He's leaning on the couch."], "На согнутых ногах и на месте — crouch. Crawl — двигаться на четвереньках.", "弯着腿待着不动是 crouch。crawl 是手脚并用往前爬。"],
          ["Дочке восемь месяцев. Ходить она ещё не умеет, но уже быстро движется на руках и коленях.", "女儿八个月，还不会走，但已经能用手和膝盖飞快地移动。", "She's already crawling!", ["She's already crouching!", "She's already stumbling!"], "На руках и коленях — crawl. Stumble — идти на ногах, но спотыкаться.", "用手和膝盖移动是 crawl。stumble 是用脚走但跌跌撞撞。"],
        ],
        fix: [
          ["She crouched her head on my shoulder and fell asleep.", "crouched", "leaned", "Положить, прислонить голову — lean your head on. Crouch — присесть на корточки.", "把头靠在肩上是 lean your head on。crouch 是蹲下。"],
        ],
      },
      {
        id: "fd5l3",
        title: { en: "What the hands do", ru: "Что делают руки", zh: "手上的动作" },
        words: [
          ["grab", "схватить, быстро взять", "一把抓住；赶紧拿", "", "Быстро, без церемоний. Take — нейтрально. Grab a coffee = по-быстрому взять кофе. Grabbed.", "动作快，不讲究。take 是中性的。grab a coffee = 随便买杯咖啡。grabbed。"],
          ["squeeze", "сжать; выжать", "捏紧；挤", "", "Давим всей рукой со всех сторон: лимон, тюбик, чью-то руку. Двумя пальцами — pinch.", "用整只手从四周使劲：柠檬、牙膏、别人的手。用两根手指是 pinch。"],
          ["pinch", "ущипнуть", "掐；用两指捏", "🤏", "Большой и указательный палец: щека, рука. A pinch of salt — щепотка соли.", "用拇指和食指：脸蛋、胳膊。a pinch of salt 是一小撮盐。"],
          ["pat", "похлопать ладонью", "用手掌轻拍", "", "Легко и ласково, открытой ладонью: собаку, друга по спине. Pat – patted – patted.", "手掌张开，轻轻地、友好地拍：小狗、朋友的背。pat – patted – patted。"],
          ["toss", "легко бросить, кинуть", "随手一扔", "", "Слабее, чем throw: ключи, носки, мяч ребёнку. Toss the salad — перемешать салат.", "比 throw 轻：钥匙、袜子、给孩子扔球。toss the salad 是拌沙拉。"],
          ["shove", "грубо толкнуть; запихнуть", "猛推；硬塞", "", "Сильнее и грубее, чем push: толкнуть человека или затолкать вещи в шкаф.", "比 push 更用力、更粗鲁：推人，或把东西硬塞进柜子。"],
        ],
        sents: [
          ["Grab your keys, we're late.|Grab your keys, we are late.", "Хватай ключи, мы опаздываем.", "赶紧 拿 上 钥匙 ， 我们 要 迟到 了 。"],
          ["Squeeze some lemon on the fish.", "Выжми на рыбу немного лимона.|Выжми немного лимона на рыбу.", "往 鱼 上 挤 点 柠檬汁 。"],
          ["Pinch me, I must be dreaming.", "Ущипни меня, я, наверное, сплю.", "掐 我 一下 ， 我 一定 是 在 做梦 。"],
          ["She patted the dog on the head.", "Она похлопала собаку по голове.", "她 轻轻 拍 了 拍 狗 的 头 。"],
          ["Can you toss me the remote?", "Кинешь мне пульт?|Можешь кинуть мне пульт?", "把 遥控器 扔 给 我 好 吗 ？"],
          ["He shoved everything into the closet and smiled.", "Он запихнул всё в шкаф и улыбнулся.", "他 把 所有 东西 都 硬 塞 进 衣柜 ， 然后 笑 了 笑 。"],
        ],
        talk: [
          ["A", "Can you toss me a lemon?", "Кинешь мне лимон?", "扔 个 柠檬 给 我 好 吗 ？"],
          ["B", "Here. What are you making?", "Держи. Что ты готовишь?", "给 。 你 在 做 什么 ？"],
          ["A", "Fish. Actually, can you squeeze it for me?", "Рыбу. Слушай, а выжмешь его мне?", "鱼 。 对 了 ， 你 能 帮 我 挤 一下 吗 ？"],
          ["B", "Squeeze the fish?", "Выжать рыбу?", "挤 鱼 ？"],
        ],
        grammar: [
          ["He ___ his socks onto the chair from across the room.", "tossed", ["squeezed", "patted"], "Издалека, лёгким движением — toss.", "从房间那头随手一扔：toss。"],
          ["The bus was leaving, so I ___ my bag and ran.", "grabbed", ["patted", "pinched"], "Быстро схватить — grab.", "赶紧一把拿起：grab。"],
          ["The suitcase was full, but he ___ one more shoe in.", "shoved", ["patted", "pinched"], "Затолкать с силой — shove in.", "用力硬塞进去：shove in。"],
        ],
        pick: [
          ["В тюбике почти нет зубной пасты. Нужно сильно надавить на него всей рукой.", "牙膏快用完了，得用整只手使劲压牙膏管。", "Squeeze the tube harder.", ["Pat the tube harder.", "Toss the tube harder."], "Давим всей рукой, чтобы что-то вышло, — squeeze.", "用整只手压，让东西出来：squeeze。"],
          ["В метро мужчина грубо и сильно толкнул вас, чтобы пройти.", "地铁里有个男人为了过去，粗鲁地使劲推了你一把。", "He shoved me!", ["He patted me!", "He pinched me!"], "Грубо и сильно толкнуть — shove. Pat — ласково похлопать.", "粗鲁地用力推是 shove。pat 是友好地轻拍。"],
          ["Друг расстроен. Вы пару раз легко и по-доброму хлопнули его ладонью по спине.", "朋友很难过，你用手掌轻轻地在他背上拍了几下安慰他。", "I patted him on the back.", ["I shoved him in the back.", "I pinched him on the back."], "Легко, ладонью, ласково — pat.", "用手掌轻轻地、友好地拍是 pat。"],
          ["Тётя взяла малыша за щёку двумя пальцами и слегка сжала.", "阿姨用两根手指捏了捏宝宝的脸蛋。", "She pinched his cheek.", ["She patted his cheek.", "She grabbed his arm."], "Двумя пальцами — pinch. Pat — ладонью.", "用两根手指是 pinch。pat 是用手掌。"],
        ],
        fix: [
          ["I patted ten lemons to make fresh lemonade.", "patted", "squeezed", "Сок из лимона выжимают — squeeze. Pat — похлопать.", "榨柠檬汁是 squeeze。pat 是轻拍。"],
        ],
        para: [
          [["Last night I decided to eat the last piece of cake in secret.", "So I tiptoed toward the kitchen in the dark.", "Halfway there, I tripped over the cat and grabbed the curtain.", "The noise woke everyone up, and the lights came on.", "That's when we saw the dog, with cake all over his nose."], "So — план в действии, Halfway there — по дороге на кухню, The noise — от падения, That's when — когда зажёгся свет.", "So 是开始行动，Halfway there 是去厨房的路上，The noise 是摔倒的声音，That's when 指灯亮的时候。"],
        ],
      },
    ],
  },
];
