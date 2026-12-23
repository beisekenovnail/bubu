// course/en-more-2.js — more everyday words by theme, part 2 (talk) for Russian and Chinese speakers (vx6–vx10)
// words: [en, ru, zh, emoji, note ru, note zh, rudeness, mark]
export const UNITS = [
  // ───────────────────────── vx6 Things at home
  {
    id: "vx6",
    field: "talk",
    level: "B1",
    icon: "🏠",
    title: { en: "Things at home", ru: "Вещи в доме", zh: "家里的东西" },
    tip: {
      ru: "• Скрепка бывает разная: paper clip не дырявит бумагу, staple (из степлера) прокалывает.\n• Thermostat задаёт температуру, thermometer только показывает.\n• Blinds (жалюзи) — всегда множественное число: the blinds are closed.\n• Dryer — сушильная машина, drying rack — складная сушилка.\n• Немая k: doorknob читается «дóрноб».",
      zh: "• paper clip（回形针）不扎洞，staple（订书钉）会穿透纸。\n• thermostat 是调温度的，thermometer 只是显示温度。\n• blinds（百叶窗）总用复数：the blinds are closed。\n• dryer 是烘干机，drying rack 是晾衣架。\n• doorknob 里的 k 不发音：/ˈdɔːrnɑːb/。",
    },
    lessons: [
      {
        id: "vx6l1",
        title: { en: "Furniture and office things", ru: "Мебель и канцелярия", zh: "家具和文具" },
        words: [
          ["dresser", "комод", "五斗柜", "", "Невысокий, с рядами выдвижных ящиков (drawers), стоит в спальне. Встроенный шкаф для одежды — closet.", "卧室里带好几层抽屉（drawers）的矮柜。挂衣服的壁橱是 closet。"],
          ["countertop", "кухонная столешница, рабочая поверхность", "厨房台面", "", "Поверхность, на которой режут и готовят. Говорят и просто counter. Обеденный стол — table.", "切菜、做饭的那块台面，也常简称 counter。吃饭的桌子是 table。"],
          ["fireplace", "камин", "壁炉", "", "Сам камин. Огонь в нём — a fire: light a fire in the fireplace = разжечь камин. Полка над камином — mantel.", "指壁炉本身，里面的火是 a fire：light a fire in the fireplace = 生火。壁炉上方的台子叫 mantel。"],
          ["apron", "фартук", "围裙", "", "Читается «эйпрон». Начинается с гласного звука, поэтому an apron. Put on / wear an apron.", "读 /ˈeɪprən/，元音开头，所以说 an apron。搭配：put on / wear an apron。"],
          ["stapler", "степлер", "订书机", "", "Это сам прибор. Скобки в нём — staples, скрепить им листы — to staple. Он прокалывает бумагу.", "指机器本身。里面的钉子是 staples，动词“订起来”是 to staple，会在纸上留洞。"],
          ["paper clip", "канцелярская скрепка", "回形针", "📎", "Гнутая проволочка: держит листы и не дырявит их, легко снять. Проволочка из степлера — staple.", "弯好的小铁丝，夹住纸但不扎洞，随时能取下。订书机的钉子是 staple。"],
        ],
        sents: [
          ["Your socks are in the top drawer of the dresser.", "Твои носки в верхнем ящике комода.|Твои носки лежат в верхнем ящике комода.", "你 的 袜子 在 五斗柜 最 上面 的 抽屉 里 。"],
          ["The cat is sleeping on the countertop again.", "Кошка опять спит на кухонной столешнице.|Кот опять спит на кухонной столешнице.", "猫 又 在 厨房 台面 上 睡觉 。"],
          ["We sat by the fireplace and ate marshmallows.", "Мы сидели у камина и ели маршмеллоу.", "我们 坐 在 壁炉 边 吃 棉花糖 。"],
          ["He puts on an apron even when he orders pizza.", "Он надевает фартук, даже когда заказывает пиццу.", "他 连 点 披萨 外卖 都 要 系 上 围裙 。"],
          ["The stapler is out of staples again.", "В степлере опять кончились скобы.", "订书机 又 没 钉子 了 。"],
          ["Use a paper clip so you don't make holes.|Use a paper clip so you do not make holes.", "Возьми канцелярскую скрепку, чтобы не делать дырок.", "用 回形针 吧 ， 这样 不 会 扎 出 洞 。"],
        ],
        talk: [
          ["A", "Have you seen the stapler?", "Ты не видел степлер?|Ты не видела степлер?", "你 看见 订书机 了 吗 ？"],
          ["B", "It's on the countertop, next to the eggs.|It is on the countertop, next to the eggs.", "Он на кухонной столешнице, рядом с яйцами.", "在 厨房 台面 上 ， 鸡蛋 旁边 。"],
          ["A", "Why is it in the kitchen?", "Почему он на кухне?", "它 怎么 在 厨房 里 ？"],
          ["B", "I was trying to fix my apron.", "Я пытался починить свой фартук.|Я пыталась починить свой фартук.", "我 想 修 一下 我 的 围裙 。"],
        ],
        grammar: [
          ["It's freezing. Let's ___ a fire in the fireplace.", "light", ["open", "turn on"], "Огонь разжигают: light a fire. Turn on — о приборах и свете.", "生火是 light a fire。turn on 用于电器和灯。"],
          ["Could you ___ these three pages together?", "staple", ["stapler", "staples"], "После could нужен глагол в начальной форме: staple. Stapler — это прибор.", "could 后面用动词原形 staple。stapler 是订书机。"],
        ],
        pick: [
          ["Вы купили в спальню невысокую мебель с рядами выдвижных ящиков, чтобы складывать футболки и носки.", "你给卧室买了一件矮家具，上面是一排排抽屉，用来放T恤和袜子。", "I bought a new dresser.", ["I bought a new closet.", "I bought a new bookcase."], "Ящики для одежды — dresser. Closet — встроенный шкаф с вешалками, bookcase — для книг.", "带抽屉放衣服的是 dresser。closet 是挂衣服的壁橱，bookcase 是书架。"],
          ["Листы надо скрепить на время и не проколоть: дырки в документах запрещены.", "要把几页文件临时夹在一起，但文件上不能有洞。", "Do you have a paper clip?", ["Do you have a stapler?", "Do you have a hole punch?"], "Не дырявит бумагу только paper clip. Stapler и hole punch (дырокол) оставляют дырки.", "只有 paper clip 不会留洞。stapler 和 hole punch（打孔器）都会扎洞。"],
          ["Вы жарите рыбу в чистой рубашке. Нужна вещь, которую завязывают на поясе от брызг.", "你穿着干净衬衫煎鱼，需要系在腰上挡油的那个东西。", "Where's my apron?", ["Where's my napkin?", "Where's my raincoat?"], "Для готовки завязывают apron. Napkin — салфетка за столом.", "做饭时系的是 apron。napkin 是吃饭用的餐巾。"],
          ["Гость хочет поставить раскалённую сковороду прямо на рабочую поверхность, где вы режете овощи.", "客人想把滚烫的锅直接放在你切菜的台面上。", "Please don't put that on the countertop.", ["Please don't put that on the stove.", "Please don't put that in the sink."], "Рабочая поверхность на кухне — countertop. Stove — плита, sink — раковина.", "厨房切菜的台面是 countertop。stove 是炉灶，sink 是水槽。"],
        ],
        fix: [
          ["My husband always cooks in a apron.", "a", "an", "Apron начинается с гласного звука «эй» → an apron.", "apron 以元音 /eɪ/ 开头，所以用 an。"],
        ],
      },
      {
        id: "vx6l2",
        title: { en: "Around the apartment", ru: "По квартире", zh: "公寓里的设施" },
        words: [
          ["thermostat", "термостат, регулятор температуры", "温控器", "", "Прибор на стене: set it to 70 = поставь на 70 °F (21 °C). Прибор, который только измеряет, — thermometer.", "墙上调室温的装置：set it to 70 = 调到 70 °F（约 21 °C）。只测温度的是 thermometer。"],
          ["baseboard", "плинтус", "踢脚线", "", "Планка внизу стены, у самого пола. Это американское слово, британцы говорят skirting board.", "墙脚贴着地板的那条板。这是美式说法，英国叫 skirting board。"],
          ["blinds", "жалюзи", "百叶窗", "", "Планки, которые поворачивают. Всегда мн. число: open / close the blinds. Шторы из ткани — curtains.", "可以转动叶片的那种，用复数：open / close the blinds。布做的窗帘是 curtains。"],
          ["drying rack", "складная сушилка (рама для белья или посуды)", "晾衣架；沥水架", "", "Рама, на которой вещи сохнут сами. Сушильная машина — dryer.", "让衣服或碗碟自然晾干的架子。用电烘干的机器是 dryer。"],
          ["deadbolt", "врезной засов, дополнительный замок", "（门上的）保险锁", "", "Второй замок над ручкой: толстый стержень входит в стену. Lock the deadbolt = закрыть на него.", "门把手上方的第二道锁，粗锁舌直接插进门框。搭配 lock the deadbolt。"],
          ["garbage disposal", "измельчитель отходов в раковине", "厨余粉碎机", "", "Мотор под кухонной раковиной, мелет остатки еды. Сначала включи воду. Никогда не суй туда руку!", "装在厨房水槽下面，把剩菜打碎冲走。先开水再开机，千万别把手伸进去！"],
        ],
        sents: [
          ["Who set the thermostat to eighty degrees?", "Кто поставил термостат на восемьдесят градусов?", "谁 把 温控器 调 到 八十 度 了 ？"],
          ["There's dust on every baseboard in this house.|There is dust on every baseboard in this house.", "В этом доме пыль на каждом плинтусе.", "这 房子 里 每 条 踢脚线 上 都 有 灰 。"],
          ["Close the blinds. The neighbors are watching.", "Закрой жалюзи. Соседи смотрят.", "把 百叶窗 关 上 ， 邻居 在 看 。"],
          ["My sweaters are still on the drying rack.", "Мои свитеры ещё на сушилке.|Мои свитера ещё на сушилке.", "我 的 毛衣 还 在 晾衣架 上 。"],
          ["Don't forget to lock the deadbolt at night.|Do not forget to lock the deadbolt at night.", "Не забывай на ночь закрывать дверь на засов.", "晚上 别 忘 了 锁 上 保险锁 。"],
          ["The garbage disposal just ate my spoon.", "Измельчитель в раковине только что съел мою ложку.", "厨余 粉碎机 刚刚 吃掉 了 我 的 勺子 。"],
        ],
        talk: [
          ["A", "Why is it so cold in here?", "Почему здесь так холодно?", "这里 怎么 这么 冷 ？"],
          ["B", "I turned down the thermostat to save money.", "Я убавил температуру на термостате, чтобы сэкономить.|Я убавила температуру на термостате, чтобы сэкономить.", "为了 省钱 ， 我 把 温控器 调 低 了 。"],
          ["A", "I can see my breath!", "У меня пар изо рта идёт!", "我 都 能 看见 自己 哈 出 的 白气 了 ！"],
          ["B", "Your sweater is on the drying rack.", "Твой свитер на сушилке.", "你 的 毛衣 在 晾衣架 上 。"],
        ],
        grammar: [
          ["The blinds ___ closed, so the room was dark.", "were", ["was", "is"], "Blinds — множественное число, а рассказ о прошлом → were.", "blinds 是复数，又说的是过去 → were。"],
          ["It's too hot in here. Please turn the thermostat ___.", "down", ["up", "over"], "Слишком жарко → убавить: turn down. Turn up — прибавить.", "太热了要调低：turn down。turn up 是调高。"],
          ["Set the thermostat ___ 65 before we leave.", "to", ["in", "of"], "Выставить на значение: set … to 65.", "调到某个数值：set … to 65。"],
        ],
        pick: [
          ["В квартире холодно. На стене висит прибор, на котором выставляют нужную температуру.", "屋里很冷，墙上有个用来设定室温的装置。", "Can you turn up the thermostat?", ["Can you turn up the thermometer?", "Can you turn up the volume?"], "Thermostat управляет отоплением. Thermometer только показывает градусы, его нельзя «прибавить».", "thermostat 控制暖气。thermometer 只显示度数，不能“调高”。"],
          ["Шерстяной свитер нельзя сушить в машине. Он должен высохнуть сам, на складной раме.", "羊毛衫不能用机器烘，要放在折叠架上自然晾干。", "Put it on the drying rack.", ["Put it in the dryer.", "Put it in the dresser."], "Drying rack — рама, где вещи сохнут сами. Dryer — машина, dresser — комод.", "drying rack 是自然晾干的架子。dryer 是烘干机，dresser 是五斗柜。"],
          ["Очистки попали в слив кухонной раковины. Под ней есть мотор, который их перемелет.", "菜皮掉进了厨房水槽的下水口，下面有个能打碎它们的机器。", "Turn on the garbage disposal.", ["Take out the garbage.", "Turn on the dishwasher."], "Мелет остатки в раковине garbage disposal. Take out the garbage — вынести мусор.", "水槽里打碎剩菜的是 garbage disposal。take out the garbage 是倒垃圾。"],
          ["Ложитесь спать. Кроме обычного замка в ручке, на двери есть отдельный толстый засов. Закрыт ли он?", "要睡觉了。门上除了把手里的普通锁，还有一道粗锁舌的锁。你问锁了没有。", "Did you lock the deadbolt?", ["Did you close the blinds?", "Did you lock the dresser?"], "Отдельный засов на входной двери — deadbolt.", "大门上单独的那道保险锁是 deadbolt。"],
        ],
        fix: [
          ["I was cold, so I turned the thermometer up to 72.", "thermometer", "thermostat", "Регулирует тепло thermostat. Thermometer лишь показывает температуру.", "调节温度的是 thermostat，thermometer 只会显示温度。"],
        ],
      },
      {
        id: "vx6l3",
        title: { en: "Tools and keys", ru: "Инструменты и ключи", zh: "工具和钥匙" },
        words: [
          ["laundry detergent", "средство для стирки, стиральный порошок", "洗衣液；洗衣粉", "", "Жидкое или порошок, только для одежды. Для посуды — dish soap. Неисчисляемое: some, a bottle of.", "液体或粉状都行，只用来洗衣服。洗碗的是 dish soap。不可数：some、a bottle of。"],
          ["sandpaper", "наждачная бумага, наждачка", "砂纸", "", "Ею шлифуют дерево и стены. Неисчисляемое: some sandpaper, a sheet of sandpaper.", "用来打磨木头和墙面。不可数：some sandpaper、a sheet of sandpaper。"],
          ["chainsaw", "цепная пила, бензопила", "链锯；电锯", "", "С мотором и движущейся цепью, очень громкая. Ручная пила — просто saw.", "带马达和转动链条，声音很大。普通手锯是 saw。"],
          ["rope", "верёвка, канат", "绳子（粗的）", "🪢", "Толстая и крепкая: тянуть, привязывать, лазить. Тонкая для посылок — string.", "又粗又结实，用来拉、捆、攀爬。捆包裹的细绳是 string。"],
          ["spare key", "запасной ключ", "备用钥匙", "🔑", "Spare — лишний, про запас: spare tire, spare room. Ключ «от» чего-то — key to: a spare key to the car.", "spare = 备用的：spare tire、spare room。“……的钥匙”用 key to：a spare key to the car。", 0, "set"],
          ["doorknob", "круглая дверная ручка", "（圆形）门把手", "", "Её поворачивают. Ручка-рычаг — door handle. Буква k не читается: «дóрноб».", "圆的、要拧的那种。横杆式的是 door handle。k 不发音：/ˈdɔːrnɑːb/。"],
        ],
        sents: [
          ["We're out of laundry detergent and clean socks.|We are out of laundry detergent and clean socks.", "У нас кончились средство для стирки и чистые носки.|У нас кончились стиральный порошок и чистые носки.", "我们 的 洗衣液 和 干净 袜子 都 没 了 。"],
          ["Rub the table with sandpaper until it's smooth.|Rub the table with sandpaper until it is smooth.", "Три стол наждачной бумагой, пока он не станет гладким.", "用 砂纸 把 桌子 磨 到 光滑 为止 。"],
          ["Our neighbor started his chainsaw at six in the morning.", "Наш сосед завёл бензопилу в шесть утра.", "我们 的 邻居 早上 六 点 就 开动 了 链锯 。"],
          ["He tied the mattress to the car with a rope.", "Он привязал матрас к машине верёвкой.", "他 用 绳子 把 床垫 绑 在 车 上 。"],
          ["Our neighbor has a spare key to our apartment.", "У нашей соседки есть запасной ключ от нашей квартиры.|У нашего соседа есть запасной ключ от нашей квартиры.", "我们 的 邻居 有 我们 公寓 的 备用 钥匙 。"],
          ["The doorknob came off in my hand.", "Дверная ручка осталась у меня в руке.", "门把手 掉 在 我 手 里 了 。"],
        ],
        talk: [
          ["A", "We're locked out. Where's the spare key?|We are locked out. Where is the spare key?", "Мы не можем войти. Где запасной ключ?", "我们 被 锁 在 外面 了 。 备用 钥匙 在 哪儿 ？"],
          ["B", "Inside, on the dresser.", "Внутри, на комоде.", "在 屋 里 ， 五斗柜 上 。"],
          ["A", "Great. Any other ideas?", "Отлично. Ещё идеи есть?", "真 棒 。 还 有 别的 主意 吗 ？"],
          ["B", "The neighbor has a chainsaw.", "У соседа есть бензопила.", "邻居 有 一 把 链锯 。"],
        ],
        grammar: [
          ["I need ___ sandpaper for this old shelf.", "some", ["a", "many"], "Sandpaper неисчисляемое: some sandpaper или a sheet of sandpaper.", "sandpaper 不可数：some sandpaper 或 a sheet of sandpaper。"],
          ["He cut down the tree ___ a chainsaw.", "with", ["by", "from"], "Инструмент в руках → with a chainsaw.", "用手里的工具做事 → with a chainsaw。"],
        ],
        pick: [
          ["Деревянная полка шершавая, об неё можно занозить палец. Вы хотите сделать её гладкой.", "木架子很粗糙，会扎手，你想把它磨光滑。", "I need some sandpaper.", ["I need some wrapping paper.", "I need some toilet paper."], "Шершавое дерево шлифуют sandpaper — бумагой с песком.", "把粗糙的木头磨平用 sandpaper（砂纸）。"],
          ["Вы загрузили футболки в стиральную машину, а средство для неё закончилось.", "你把T恤放进了洗衣机，才发现洗衣服用的东西没了。", "We're out of laundry detergent.", ["We're out of dish soap.", "We're out of shampoo."], "Для одежды — laundry detergent. Dish soap — для посуды.", "洗衣服的是 laundry detergent，dish soap 是洗碗的。"],
          ["Вы уезжаете. Соседка будет поливать цветы, и ей нужно самой входить в квартиру.", "你要出门旅行，邻居来帮忙浇花，她需要能自己开门进来。", "Here's a spare key to our place.", ["Here's a new doorknob for our place.", "Here's a key chain from our trip."], "Второй ключ про запас — spare key. Key chain — только брелок.", "多配的那把是 spare key。key chain 只是钥匙扣。"],
          ["Машина друга застряла в грязи. Чтобы её вытащить, нужно что-то толстое и крепкое, за что тянуть.", "朋友的车陷在泥里，需要又粗又结实的东西把它拉出来。", "Do you have a strong rope?", ["Do you have a piece of string?", "Do you have some tape?"], "Толстая и крепкая — rope. String порвётся сразу, tape — клейкая лента.", "又粗又结实的是 rope。string 一拉就断，tape 是胶带。"],
        ],
        fix: [
          ["My sister has a spare key of our car.", "of", "to", "Ключ от машины = a key to the car.", "车钥匙是 a key to the car，不用 of。"],
        ],
        para: [
          [["Last Saturday, I locked myself out of the house in my pajamas.", "So I looked for the spare key under the flowerpot.", "It wasn't there, because I had already used it in May.", "In the end, I climbed in through the kitchen window.", "Only then did I see that the back door was open."], "So — следствие первой фразы, It = the spare key, затем In the end и Only then.", "So 承接第一句，It 指 the spare key，然后是 In the end 和 Only then。"],
        ],
      },
    ],
  },

  // ───────────────────────── vx7 Food words
  {
    id: "vx7",
    field: "talk",
    level: "B1",
    icon: "🥣",
    title: { en: "Food words", ru: "Слова про еду", zh: "和吃有关的词" },
    tip: {
      ru: "• Lard — это топлёный свиной жир (смалец), а не сало!\n• Filling — о еде (сытная), full и stuffed — о человеке (сытый, объевшийся).\n• Yeast (дрожжи), broth, mustard неисчисляемые: the yeast is old.\n• Condiments — соусы, которые добавляют за столом. Spices кладут при готовке.\n• Немая t: chestnut («чеснат»).",
      zh: "• lard 是熬好的猪油，不是肥肉。\n• filling 说食物（管饱的），full 和 stuffed 说人（饱了、撑了）。\n• yeast、broth、mustard 都不可数：the yeast is old。\n• condiments 是上桌后自己加的酱料，spices 是做菜时放的香料。\n• chestnut 中间的 t 不发音：/ˈtʃesnʌt/。",
    },
    lessons: [
      {
        id: "vx7l1",
        title: { en: "Vegetables and spices", ru: "Овощи и приправы", zh: "蔬菜和香料" },
        words: [
          ["radish", "редис, редиска", "樱桃萝卜；小红萝卜", ":radish", "Маленький, красный снаружи, белый внутри, хрустит и щиплет. Длинная белая редька — daikon.", "小个儿、外红里白、脆而微辣。又长又白的大萝卜叫 daikon。"],
          ["mustard", "горчица", "黄芥末酱", "", "Жёлтый соус к хот-догу. В США обычно мягкая, не как русская! Неисчисляемое, ударение на первый слог: «мáстерд».", "配热狗的黄色酱，美国的一般不太辣，也不是寿司用的 wasabi。不可数。"],
          ["lentils", "чечевица", "小扁豆", "", "Почти всегда во мн. числе: lentils are cheap. Крупнее и другой формы — beans (фасоль).", "几乎总用复数：lentils are cheap。个头更大的豆子是 beans。"],
          ["dill", "укроп", "莳萝", ":dill", "Зелень с листьями-ниточками. В США его знают в основном по солёным огурцам: dill pickles. Неисчисляемое.", "叶子细得像线，外形像茴香。美国人多在 dill pickles（莳萝腌黄瓜）里吃到。不可数。"],
          ["chestnut", "каштан", "栗子", "🌰", "Roasted chestnuts — жареные каштаны, рождественская еда. Первая t не читается: «чеснат».", "roasted chestnuts = 烤栗子，圣诞节的小吃。中间的 t 不发音：/ˈtʃesnʌt/。"],
          ["turmeric", "куркума", "姜黄", "", "Ярко-жёлтый порошок, красит карри, пальцы и одежду. Ударение на первый слог. Неисчисляемое.", "亮黄色的粉，会把咖喱、手指和衣服都染黄。重音在第一个音节。不可数。"],
        ],
        sents: [
          ["These radishes are small but really spicy.", "Эти редиски маленькие, но очень острые.|Этот редис мелкий, но очень острый.", "这些 樱桃萝卜 个头 小 ， 但是 很 辣 。"],
          ["I'd like a hot dog with extra mustard.|I would like a hot dog with extra mustard.", "Мне хот-дог, и побольше горчицы.", "我 要 一 个 热狗 ， 多 加 点 芥末酱 。"],
          ["Lentils cook faster than beans.", "Чечевица варится быстрее фасоли.|Чечевица варится быстрее, чем фасоль.", "小扁豆 比 豆子 熟 得 快 。"],
          ["My husband puts dill on everything, even pizza.", "Мой муж кладёт укроп во всё, даже в пиццу.", "我 丈夫 吃 什么 都 放 莳萝 ， 连 披萨 也 放 。"],
          ["We roasted chestnuts and burned only half of them.", "Мы жарили каштаны и сожгли всего половину.", "我们 烤 了 栗子 ， 只 烤焦 了 一半 。"],
          ["The turmeric turned my fingers yellow.", "От куркумы у меня пожелтели пальцы.|У меня от куркумы пожелтели пальцы.", "姜黄 把 我 的 手指 染 黄 了 。"],
        ],
        talk: [
          ["A", "What's this yellow stuff on the couch?|What is this yellow stuff on the couch?", "Что это за жёлтое пятно на диване?", "沙发 上 这 黄色 的 东西 是 什么 ？"],
          ["B", "Either mustard or turmeric.", "Либо горчица, либо куркума.", "不是 芥末酱 就是 姜黄 。"],
          ["A", "Does it matter which?", "А есть разница?", "是 哪 个 有 区别 吗 ？"],
          ["B", "Yes. Turmeric means we need a new couch.", "Да. Если куркума, нам нужен новый диван.", "有 。 如果 是 姜黄 ， 我们 就 得 换 新 沙发 了 。"],
        ],
        grammar: [
          ["How ___ mustard do you want on your sandwich?", "much", ["many", "few"], "Mustard неисчисляемое → how much.", "mustard 不可数 → how much。"],
          ["The lentils ___ ready. Turn off the stove.", "are", ["is", "be"], "Lentils — множественное число → are.", "lentils 是复数 → are。"],
        ],
        pick: [
          ["Вы берёте хот-дог и хотите жёлтый острый соус.", "你买了热狗，想加那种黄色的、有点冲的酱。", "Can I get some mustard?", ["Can I get some mayo?", "Can I get some turmeric?"], "Жёлтый соус к хот-догу — mustard. Turmeric — порошок-приправа, mayo — майонез.", "配热狗的黄酱是 mustard。turmeric 是香料粉，mayo 是蛋黄酱。"],
          ["Подруга удивляется, почему рис ярко-жёлтый. Вы добавили порошок из жёлтого корня.", "朋友问米饭为什么这么黄，因为你放了一种黄色根茎磨成的粉。", "I put turmeric in the rice.", ["I put dill in the rice.", "I put mustard in the rice."], "Жёлтый порошок из корня — turmeric. Dill зелёный, mustard — соус.", "黄色根茎磨的粉是 turmeric。dill 是绿的，mustard 是酱。"],
          ["В салате с огурцами зелень с листьями, тонкими как ниточки. Та же, что в солёных огурцах.", "黄瓜沙拉里有种叶子细得像线的香草，腌黄瓜里放的也是它。", "The green stuff is dill.", ["The green stuff is basil.", "The green stuff is cilantro."], "Листья-ниточки и солёные огурцы → dill. Basil — базилик, cilantro — кинза.", "叶子像细线、用来腌黄瓜 → dill。basil 是罗勒，cilantro 是香菜。"],
          ["На рынке маленькие хрустящие овощи: снаружи красные, внутри белые, на вкус островатые.", "市场上有种小蔬菜，外红里白，又脆又有点辣。", "These radishes look fresh.", ["These beets look fresh.", "These cherries look fresh."], "Красные снаружи, белые и острые внутри — radishes. Beets (свёкла) красные и внутри.", "外红里白、带辣味的是 radishes。beets（甜菜）里面也是红的。"],
        ],
        fix: [
          ["There are too much radishes in this salad.", "much", "many", "Radishes можно посчитать → too many.", "radishes 可数 → too many。"],
        ],
      },
      {
        id: "vx7l2",
        title: { en: "Cooking and leftovers", ru: "Готовка и остатки", zh: "做饭和打包" },
        words: [
          ["broth", "бульон", "肉汤；清汤", "", "Прозрачный, без кусочков: chicken broth. Неисчисляемое. Соус-подлива к мясу — gravy.", "清的、没有料：chicken broth = 鸡汤底。不可数。浇在肉上的浓汁是 gravy。"],
          ["casserole", "запеканка", "焗烤菜（整盘进烤箱）", "", "Всё смешали в глубокой форме и запекли в духовке: tuna casserole. Кастрюля — pot!", "把食材混在深烤盘里进烤箱烤，如 tuna casserole。不是砂锅，砂锅是 clay pot。"],
          ["porridge", "каша", "粥", "🥣", "В США овсяную кашу обычно называют oatmeal, а porridge звучит по-британски или как в сказке. Рисовая — rice porridge.", "美国人把燕麦粥叫 oatmeal，porridge 听着像英国话或童话。白粥是 rice porridge 或 congee。"],
          ["yeast", "дрожжи", "酵母", "", "Без мн. числа: the yeast is old. Читается «йист». Разрыхлитель — baking powder.", "不可数：the yeast is old。读 /jiːst/。泡打粉是 baking powder。"],
          ["condiments", "соусы и добавки к еде", "（佐餐的）调料、酱料", "", "Кетчуп, горчица, майонез: их добавляют сами, уже за столом. Специи при готовке — spices.", "番茄酱、芥末酱、蛋黄酱这类上桌后自己加的。做菜放的香料是 spices。"],
          ["doggy bag", "коробка с остатками еды из ресторана", "（餐馆的）打包袋", "🥡", "Еда для себя, не для собаки. Сейчас чаще просят a box или a to-go box.", "名字里有狗，其实是自己吃。现在更常说 a box 或 a to-go box。"],
        ],
        sents: [
          ["This broth needs a little salt.", "В этом бульоне не хватает соли.|Этому бульону не хватает соли.", "这 汤 要 再 加 一点 盐 。"],
          ["Grandma brought her tuna casserole again.", "Бабушка опять принесла свою запеканку с тунцом.", "奶奶 又 带 来 了 她 的 金枪鱼 焗烤菜 。"],
          ["I always want rice porridge when I'm sick.|I always want rice porridge when I am sick.", "Когда я болею, мне всегда хочется рисовой каши.|Мне всегда хочется рисовой каши, когда я болею.", "我 生病 的 时候 总 想 喝 白粥 。"],
          ["The bread is flat because the yeast was old.", "Хлеб плоский, потому что дрожжи были старые.", "面包 是 扁 的 ， 因为 酵母 太 旧 了 。"],
          ["The condiments are next to the napkins.", "Соусы рядом с салфетками.|Соусы стоят рядом с салфетками.", "调料 在 餐巾纸 旁边 。"],
          ["Could we get a doggy bag for this?", "Можно нам это завернуть с собой?|Можно нам завернуть это с собой?", "这个 可以 帮 我们 打包 吗 ？"],
        ],
        talk: [
          ["A", "I can't finish this casserole.|I cannot finish this casserole.", "Я не могу доесть эту запеканку.", "这 份 焗烤菜 我 吃 不 完 了 。"],
          ["B", "Let's ask for a doggy bag.", "Давай попросим завернуть с собой.", "我们 让 服务员 打包 吧 。"],
          ["A", "But we don't have a dog.|But we do not have a dog.", "Но у нас нет собаки.", "可是 我们 没 有 狗 。"],
          ["B", "It's for me. I get hungry at midnight.|It is for me. I get hungry at midnight.", "Это для меня. В полночь мне хочется есть.", "是 给 我 的 。 我 半夜 会 饿 。"],
        ],
        grammar: [
          ["How much yeast ___ there in this dough?", "is", ["are", "do"], "Дрожжи по-английски — ед. число: how much yeast is there.", "yeast 不可数，动词用单数：how much yeast is there。"],
          ["There ___ any broth left in the pot.", "isn't", ["aren't", "doesn't"], "Broth неисчисляемое → there isn't any broth.", "broth 不可数 → there isn't any broth。"],
          ["The casserole has been baking ___ the oven for an hour.", "in", ["on", "at"], "Внутри духовки → in the oven.", "在烤箱里面 → in the oven。"],
        ],
        pick: [
          ["В ресторане вы съели полпорции и хотите забрать остальное домой.", "你在餐馆只吃了一半，想把剩下的带回家。", "Could I get a doggy bag, please?", ["Could I get a refill, please?", "Could I get a trash bag, please?"], "Остатки домой — doggy bag или to-go box. Refill — долить напиток, trash bag — мусорный пакет.", "打包回家说 doggy bag 或 to-go box。refill 是续杯，trash bag 是垃圾袋。"],
          ["Барбекю, бургеры готовы. Вы ищете, где стоят кетчуп, горчица и майонез.", "烧烤会上汉堡好了，你在找番茄酱、芥末酱和蛋黄酱。", "Where are the condiments?", ["Where are the spices?", "Where are the leftovers?"], "Кетчуп, горчица и майонез вместе — condiments. Spices — сухие специи, leftovers — остатки.", "番茄酱、芥末酱、蛋黄酱统称 condiments。spices 是香料，leftovers 是剩菜。"],
          ["Хлеб получился плоским. В тесто забыли положить то живое, от чего оно поднимается.", "面包烤出来是扁的，你忘了放那种活的、让面团发起来的东西。", "I forgot to add the yeast.", ["I forgot to add the sugar.", "I forgot to add the broth."], "Тесто поднимает yeast.", "让面团发起来的是 yeast（酵母）。"],
          ["Курица сварилась. В кастрюле остался прозрачный отвар, вы хотите сделать на нём суп.", "鸡煮好了，锅里剩下清清的汤，你想留着做汤。", "Don't throw out the broth!", ["Don't throw out the gravy!", "Don't throw out the yeast!"], "Прозрачный отвар — broth. Gravy — густая подлива из мясного сока и муки.", "清汤是 broth。gravy 是用肉汁加面粉做的浓汁。"],
        ],
        fix: [
          ["Can you put this leftovers in a doggy bag?", "this", "these", "Leftovers — множественное число → these leftovers.", "leftovers 是复数 → these leftovers。"],
        ],
      },
      {
        id: "vx7l3",
        title: { en: "Hungry or stuffed?", ru: "Голоден или объелся?", zh: "饿了还是撑了？" },
        words: [
          ["savory", "несладкий, солёный или пряный", "咸味的；咸香的", "", "Противоположность sweet: пирог с мясом — savory pie. Если соли слишком много, говорят salty.", "和 sweet 相对：肉馅饼是 savory pie。盐放多了才说 salty。"],
          ["succulent", "сочный и нежный (о мясе)", "鲜嫩多汁的", "", "Слово из меню и рекламы. В разговоре проще: juicy. Ещё succulent — растение суккулент.", "菜单和广告爱用，平时说 juicy 就行。作名词是“多肉植物”。"],
          ["filling", "сытный", "管饱的；顶饿的", "", "О еде, не о человеке: a filling soup. Существительное filling — начинка или пломба в зубе.", "形容食物，不形容人：a filling soup。作名词是“馅儿”或“补牙的填料”。"],
          ["appetite", "аппетит", "胃口", "", "Lose your appetite, have a big appetite. Вместо «Приятного аппетита» в США говорят Enjoy!", "搭配：lose your appetite、have a big appetite。请人开吃，美国人说 Enjoy!"],
          ["lard", "смалец, топлёный свиной жир", "猪油", "", "Ложный друг: это НЕ сало! Белый мягкий жир для жарки и теста. Неисчисляемое.", "白色软膏状，用来炸东西、做酥皮。泛指的脂肪是 fat。不可数。"],
          ["stuffed", "объевшийся; фаршированный", "吃撑了的；塞了馅的", "", "О человеке сильнее, чем full: I'm stuffed. Stuffed peppers — фаршированный перец, stuffed animal — мягкая игрушка.", "说人时比 full 更撑：I'm stuffed。stuffed peppers 是酿青椒，stuffed animal 是毛绒玩具。"],
        ],
        sents: [
          ["Do you want something sweet or savory?", "Ты хочешь что-нибудь сладкое или солёное?|Хочешь чего-нибудь сладкого или солёного?", "你 想 吃 甜 的 还是 咸 的 ？"],
          ["The turkey was succulent for the first time ever.", "Индейка впервые в жизни получилась сочной.", "火鸡 有史以来 第一 次 做 得 鲜嫩 多汁 。"],
          ["Lentil soup is cheap and very filling.", "Чечевичный суп дешёвый и очень сытный.", "扁豆汤 又 便宜 又 管饱 。"],
          ["I lost my appetite when I saw the bill.", "Я потерял аппетит, когда увидел счёт.|Я потеряла аппетит, когда увидела счёт.", "我 一 看到 账单 就 没 胃口 了 。"],
          ["Her secret to perfect pie crust is lard.", "Её секрет идеального теста для пирога — смалец.", "她 做 完美 派皮 的 秘诀 是 猪油 。"],
          ["No more cake for me. I'm stuffed.|No more cake for me. I am stuffed.", "Мне больше не надо торта. Я объелся.|Мне больше не надо торта. Я объелась.", "别 再 给 我 蛋糕 了 ， 我 吃 撑 了 。"],
        ],
        talk: [
          ["A", "Are you ready for dessert?", "Готов к десерту?|Готова к десерту?", "准备 好 吃 甜点 了 吗 ？"],
          ["B", "No, thanks. That casserole was so filling.", "Нет, спасибо. Запеканка была такая сытная.", "不 了 ， 谢谢 。 那 份 焗烤菜 太 管饱 了 。"],
          ["A", "But it's chocolate cake.|But it is chocolate cake.", "Но это шоколадный торт.", "可是 这 是 巧克力 蛋糕 。"],
          ["B", "Wait, my appetite just came back.", "Погоди, ко мне вернулся аппетит.", "等等 ， 我 的 胃口 又 回来 了 。"],
        ],
        grammar: [
          ["I ate three burgers. I'm so ___ that I can't move.", "stuffed", ["filling", "stuffing"], "О человеке — stuffed. Filling — о еде: a filling meal.", "说人用 stuffed。filling 形容食物：a filling meal。"],
          ["Don't eat cookies before dinner. You'll spoil your ___.", "appetite", ["hungry", "stomachache"], "Перебить аппетит = spoil your appetite.", "“坏了胃口”= spoil your appetite。"],
        ],
        pick: [
          ["Хозяйка в третий раз предлагает добавку. Вы съели столько, что больше не можете.", "女主人第三次劝你再吃点，你已经撑得吃不下了。", "It was delicious, but I'm stuffed.", ["It was delicious, but I'm filling.", "It was delicious, but I'm starving."], "Объелся — I'm stuffed. Filling говорят о еде, starving — умираю от голода.", "吃撑了是 I'm stuffed。filling 形容食物，starving 是饿坏了。"],
          ["Гость спрашивает про пирожки. Они с сыром и луком, без сахара.", "客人问这些小馅饼是什么味的，里面是奶酪和洋葱，不放糖。", "These are savory, not sweet.", ["These are sweet, not savory.", "These are bitter, not sweet."], "Несладкая выпечка — savory. Bitter — горький, как чёрный кофе.", "不甜的点心是 savory。bitter 是苦，像黑咖啡。"],
          ["Вы съели маленькую тарелку супа и не хотите есть до самого вечера.", "你只喝了一小碗汤，结果到晚上都不饿。", "That soup is really filling.", ["That soup is really light.", "That soup is really stuffed."], "Сытная еда — filling. Stuffed — человек, который объелся.", "吃一点就饱的食物是 filling。stuffed 说的是吃撑的人。"],
          ["В рецепте теста нужен топлёный свиной жир: белый и мягкий, как масло.", "做酥皮的菜谱里要用熬好的猪油，白白软软的。", "The recipe calls for lard.", ["The recipe calls for bacon.", "The recipe calls for butter."], "Топлёный свиной жир — lard. Bacon — ломтики мяса, butter делают из молока.", "熬好的猪油是 lard。bacon 是培根，butter 是牛奶做的黄油。"],
        ],
        fix: [
          ["One bowl of this soup is very filled.", "filled", "filling", "Еда насыщает → filling (сытная).", "食物让人饱 → filling（管饱的）。"],
        ],
        para: [
          [["On Friday, we went to a restaurant famous for its huge steaks.", "Before the food came, I ate two baskets of free bread.", "As a result, I was stuffed after one bite of steak.", "So we took both steaks home in a doggy bag.", "Now our dog can't wait for next Friday."], "Сначала хлеб до еды, As a result — итог, So — решение, Now — чем всё кончилось.", "先是上菜前吃面包，As a result 是结果，So 是办法，Now 是结尾。"],
        ],
      },
    ],
  },

  // ───────────────────────── vx8 Body and health
  {
    id: "vx8",
    field: "talk",
    level: "B1",
    icon: "🩹",
    title: { en: "Body and health", ru: "Тело и здоровье", zh: "身体和健康" },
    tip: {
      ru: "• Болезни и приступы «имеют»: have a concussion, have a seizure, have a heart attack.\n• Sprain — растянута связка, break — сломана кость.\n• Birthmark — пятно с рождения, bruise — синяк, rash — сыпь.\n• Rabies выглядит как мн. число, но глагол в единственном: rabies is dangerous.\n• Hand — кисть, wrist — запястье (w не читается).\n• Слова для разговора с врачом. Если что-то беспокоит, иди к врачу.",
      zh: "• 得病、发作多用 have：have a concussion、have a seizure、have a heart attack。\n• sprain 是扭伤韧带，break 是骨折。\n• birthmark 是生来就有的胎记，bruise 是磕青的，rash 是疹子。\n• rabies 看着像复数，动词却用单数：rabies is dangerous。\n• hand 是手，wrist 是手腕（w 不发音）。\n• 这些词是和医生沟通用的，不舒服请去看医生。",
    },
    lessons: [
      {
        id: "vx8l1",
        title: { en: "Injuries and body parts", ru: "Травмы и тело", zh: "受伤和身体部位" },
        words: [
          ["concussion", "сотрясение мозга", "脑震荡", "🤕", "После удара головой. Исчисляемое: have / get a concussion. Лёгкое — mild. После такого удара иди к врачу.", "头部受撞击之后。可数：have / get a concussion，轻微的说 mild。撞到头要去看医生。"],
          ["sprain", "растяжение связок", "扭伤（韧带）", "", "Кость цела. И глагол: I sprained my ankle. Растянутая мышца — strain, перелом — break.", "骨头没事。也作动词：I sprained my ankle。拉伤肌肉是 strain，骨折是 break。"],
          ["cramps", "судороги, спазмы", "抽筋；绞痛", "", "Мышца сама сжимается и болит: leg cramps, stomach cramps. Просто cramps часто значит боль при месячных.", "肌肉自己缩紧而疼：leg cramps、stomach cramps。单说 cramps 常指痛经。"],
          ["wrist", "запястье", "手腕", "", "Место, где носят часы, между hand и arm. Буква w не читается: «рист». On my wrist.", "戴手表的地方，在 hand 和 arm 之间。w 不发音：/rɪst/。戴在手腕上用 on。"],
          ["vertigo", "вертиго: кажется, что всё вращается", "眩晕症（天旋地转）", "😵‍💫", "Сильнее, чем dizzy: комната крутится, даже когда ты лежишь. Боязнь высоты — fear of heights. Без артикля.", "比 dizzy 严重：躺着也觉得房间在转。恐高是 fear of heights。不加冠词。"],
          ["birthmark", "родимое пятно", "胎记", "", "Есть с рождения. Маленькая тёмная родинка — mole, синяк — bruise.", "生下来就有。小黑痣是 mole，淤青是 bruise。"],
        ],
        sents: [
          ["The doctor says it's only a mild concussion.|The doctor says it is only a mild concussion.", "Врач говорит, что это всего лишь лёгкое сотрясение.|Врач говорит, это всего лишь лёгкое сотрясение.", "医生 说 只是 轻微 的 脑震荡 。"],
          ["It's just a sprain, so nothing is broken.|It is just a sprain, so nothing is broken.", "Это просто растяжение, ничего не сломано.", "只是 扭伤 ， 没有 骨折 。"],
          ["I get leg cramps after long runs.", "После долгих пробежек у меня сводит ноги.|У меня сводит ноги после долгих пробежек.", "我 长跑 以后 腿 会 抽筋 。"],
          ["My wrist hurts after typing all day.", "У меня болит запястье, потому что я весь день печатаю.|Запястье болит после целого дня печати.", "打 了 一 天 字 ， 我 手腕 疼 。"],
          ["She stays off ladders because of her vertigo.", "Она не лазит на лестницы из-за вертиго.|Из-за вертиго она не лазит на лестницы.", "她 有 眩晕症 ， 所以 不 爬 梯子 。"],
          ["He has a birthmark shaped like Texas.", "У него родимое пятно в форме Техаса.", "他 有 一 块 形状 像 得州 的 胎记 。"],
        ],
        talk: [
          ["A", "What happened to your wrist?", "Что у тебя с запястьем?", "你 的 手腕 怎么 了 ？"],
          ["B", "It's just a sprain. I fell off the couch.|It is just a sprain. I fell off the couch.", "Просто растяжение. Я упал с дивана.|Просто растяжение. Я упала с дивана.", "只是 扭伤 。 我 从 沙发 上 摔 下来 了 。"],
          ["A", "How do you fall off a couch?", "Как можно упасть с дивана?", "怎么 会 从 沙发 上 摔 下来 ？"],
          ["B", "My team won the game.", "Моя команда выиграла матч.", "我 的 球队 赢 了 比赛 。"],
        ],
        grammar: [
          ["I ___ my wrist playing tennis last week.", "sprained", ["have sprained", "sprain"], "Last week — законченное время → Past Simple.", "last week 是过去的时间 → 一般过去时。"],
          ["She wears her watch ___ her left wrist.", "on", ["in", "at"], "Часы, браслет → on your wrist.", "手表、手镯戴在手腕上 → on your wrist。"],
        ],
        pick: [
          ["Муж подвернул ногу. На снимке кость цела, но связка растянута.", "丈夫崴了脚，片子显示骨头没事，只是韧带拉伤了。", "He sprained his ankle.", ["He broke his ankle.", "He sprained his wrist."], "Связка без перелома — sprain. Ankle — у стопы, wrist — у кисти.", "韧带受伤、没骨折是 sprain。ankle 是脚踝，wrist 是手腕。"],
          ["Сын сильно ударился головой, его тошнит. Врач осмотрел его и назвал травму мозга.", "儿子狠狠撞到了头，觉得恶心。医生检查后说是脑部受了伤。", "He has a concussion.", ["He has a sprain.", "He has a birthmark."], "Травма мозга от удара — concussion. Sprain — о связках.", "撞头造成的脑损伤是 concussion。sprain 是韧带扭伤。"],
          ["Вы говорите врачу: вы лежите неподвижно, а комната всё равно кружится, и так уже не первый раз.", "你告诉医生：躺着不动也觉得房间在转，而且不是第一次了。", "I think I have vertigo.", ["I think I have cramps.", "I'm afraid of heights."], "Всё вращается без причины — vertigo. Боязнь высоты — другое дело.", "没动也天旋地转是 vertigo。恐高是另一回事。"],
          ["У дочки на спине коричневое пятно, оно было уже в роддоме. Воспитательница думает, что это синяк.", "女儿背上有块棕色的印子，一出生就有。老师以为是磕青的。", "It's not a bruise. It's a birthmark.", ["It's not a birthmark. It's a bruise.", "It's not a bruise. It's a scratch."], "Пятно с рождения — birthmark, синяк — bruise, царапина — scratch.", "生来就有的是 birthmark，bruise 是淤青，scratch 是抓痕。"],
        ],
        fix: [
          ["He did a concussion when he fell off his bike.", "did", "got", "Сотрясение «получают»: get или have a concussion.", "脑震荡用 get 或 have a concussion，不用 do。"],
        ],
      },
      {
        id: "vx8l2",
        title: { en: "Diseases and skin", ru: "Болезни и кожа", zh: "疾病和皮肤" },
        words: [
          ["contagious", "заразный", "会传染的", "", "И о болезни, и о человеке: I'm not contagious anymore. Шутя — о смехе и зевоте: yawning is contagious.", "病和人都能说：I'm not contagious anymore。也可以说笑声、哈欠会传染。"],
          ["rabies", "бешенство", "狂犬病", "", "Передаётся через укус животного. На -s, но глагол в ед. числе: rabies is. Читается «рэйбиз». Укусил зверь — сразу к врачу.", "被动物咬伤会传染。以 s 结尾却用单数动词：rabies is。读 /ˈreɪbiːz/。被咬了马上去看医生。"],
          ["seizure", "судорожный приступ, припадок", "（癫痫等的）抽搐发作", "", "Тело дёргается, человек не отвечает. Have a seizure. Читается «сúжер». Судорога в ноге — cramp.", "全身抽动、叫不应。搭配 have a seizure，读 /ˈsiːʒər/。腿抽筋只是 cramp。"],
          ["heart attack", "сердечный приступ, инфаркт", "心脏病发作", "", "Have a heart attack. В шутку об испуге: You almost gave me a heart attack!", "搭配 have a heart attack。被吓到时开玩笑：You almost gave me a heart attack!"],
          ["wart", "бородавка", "疣；瘊子", "", "Маленький твёрдый бугорок на коже. Читается «уорт», как port, а не как part.", "皮肤上的小硬疙瘩。读 /wɔːrt/，和 port 押韵，不和 part 押韵。"],
          ["rash", "сыпь", "皮疹", "", "Много красных точек или пятен, часто чешется. Get a rash, break out in a rash. Не путай с rush (спешка).", "一片红点，常常发痒。搭配 get a rash、break out in a rash。别和 rush（匆忙）弄混。"],
        ],
        sents: [
          ["Please stay home if you're contagious.|Please stay home if you are contagious.", "Пожалуйста, оставайтесь дома, если вы заразны.|Пожалуйста, оставайся дома, если ты заразный.", "如果 你 会 传染 别人 ， 请 待 在 家里 。"],
          ["Our dog hates the vet but needs his rabies shot.", "Наша собака ненавидит ветеринара, но ей нужна прививка от бешенства.", "我们 的 狗 讨厌 兽医 ， 但是 得 打 狂犬病 疫苗 。"],
          ["He had a seizure, so we called 911.", "У него случился приступ, и мы позвонили в 911.|У него начался приступ, поэтому мы позвонили в 911.", "他 突然 抽搐 发作 ， 我们 就 打 了 911 。"],
          ["His uncle had a heart attack last spring.", "У его дяди прошлой весной был инфаркт.|Прошлой весной у его дяди был инфаркт.", "他 叔叔 去年 春天 心脏病 发作 了 。"],
          ["The witch in the movie has a wart on her nose.", "У ведьмы в фильме бородавка на носу.", "电影 里 的 女巫 鼻子 上 有 一 个 疣 。"],
          ["This new soap gave me a rash.", "От этого нового мыла у меня появилась сыпь.|От этого нового мыла у меня сыпь.", "这 款 新 肥皂 让 我 起 了 疹子 。"],
        ],
        talk: [
          ["A", "Is your rash contagious?", "Твоя сыпь заразная?", "你 的 疹子 会 传染 吗 ？"],
          ["B", "No, it's from the new laundry detergent.|No, it is from the new laundry detergent.", "Нет, это от нового средства для стирки.|Нет, это от нового стирального порошка.", "不 会 ， 是 新 洗衣液 引起 的 。"],
          ["A", "Good. I just used your towel.", "Хорошо. Я только что вытерся твоим полотенцем.|Хорошо. Я только что вытерлась твоим полотенцем.", "那 就 好 。 我 刚 用 了 你 的 毛巾 。"],
          ["B", "Now I'm worried about you.|Now I am worried about you.", "Теперь меня беспокоишь ты.|А теперь меня беспокоишь ты.", "现在 我 开始 担心 你 了 。"],
        ],
        grammar: [
          ["Rabies ___ a serious disease, so vaccinate your dog.", "is", ["are", "have"], "Rabies — название одной болезни, глагол в единственном числе.", "rabies 是一种病的名称，动词用单数。"],
          ["My uncle ___ a heart attack two years ago.", "had", ["has had", "did"], "Two years ago → Past Simple, а инфаркт сочетается с have.", "two years ago → 一般过去时，heart attack 搭配 have。"],
        ],
        pick: [
          ["Коллега вернулся после гриппа и всё ещё кашляет. Спросите, можно ли от него заболеть.", "同事流感后回来上班，还在咳。你想问他会不会把病传给你。", "Are you still contagious?", ["Are you still allergic?", "Are you still dizzy?"], "Может заразить других — contagious. Allergic — с аллергией, dizzy — кружится голова.", "会传染别人是 contagious。allergic 是过敏，dizzy 是头晕。"],
          ["Прохожий упал, не отвечает, всё тело сильно дёргается. Вы звоните 911.", "一个路人倒在地上，叫不应，全身剧烈抽动。你打 911。", "I think he's having a seizure!", ["I think he's getting a rash!", "I think he has the flu!"], "Дёргается всё тело, человек не отвечает — a seizure.", "全身抽动、没有反应是 a seizure。"],
          ["После нового крема всё лицо в мелких красных точках, и они чешутся.", "用了新面霜，脸上起了一片小红点，很痒。", "I have a rash on my face.", ["I have a wart on my face.", "I have a birthmark on my face."], "Много красных зудящих точек — rash. Wart — один твёрдый бугорок.", "一片发痒的红点是 rash。wart 是一个硬疙瘩。"],
          ["Жена выпрыгнула из-за двери с криком «Бу!». Вы жалуетесь в шутку.", "妻子从门后跳出来大喊一声，把你吓坏了，你开玩笑地抱怨。", "You almost gave me a heart attack!", ["You almost broke my heart!", "You almost made my day!"], "Об испуге — give someone a heart attack. Break my heart — разбить сердце, make my day — порадовать.", "被吓到说 give someone a heart attack。break my heart 是让我心碎，make my day 是让我很开心。"],
        ],
        fix: [
          ["Poison ivy gave me a rush on both legs.", "rush", "rash", "Сыпь — rash. Rush — спешка.", "疹子是 rash，rush 是匆忙。"],
        ],
      },
      {
        id: "vx8l3",
        title: { en: "Getting better", ru: "Поправляемся", zh: "慢慢好起来" },
        words: [
          ["quit smoking", "бросить курить", "戒烟", "🚭", "После quit — глагол с -ing. Прошедшее тоже quit: He quit last year.", "quit 后面接 -ing。过去式还是 quit：He quit last year。", 0, "set"],
          ["be on a diet", "сидеть на диете", "在节食", "🥗", "Предлог on и артикль a. Начать диету — go on a diet. My diet — ещё и просто то, что я ем.", "用介词 on，还要加 a。开始节食是 go on a diet。my diet 也可以只指平时的饮食。", 0, "set"],
          ["Band-Aid", "пластырь", "创可贴", "🩹", "Это марка, но так называют любой пластырь. По-британски — plaster. Длинный бинт — bandage.", "本是品牌名，美国人用来叫所有创可贴。英国说 plaster。长长的绷带是 bandage。"],
          ["Get well soon!", "Выздоравливай скорее!", "早日康复！", "💐", "Говорят и пишут на открытках тому, кто болеет. Чихнувшему говорят Bless you!", "对病人说，也写在卡片上。别人打喷嚏时说的是 Bless you!", 0, "set"],
          ["cough drop", "леденец от кашля", "润喉糖；止咳糖", "", "Его рассасывают. Продаётся без рецепта в любой аптеке. Жидкий сироп — cough syrup.", "含在嘴里的，药店不用处方就能买。喝的糖浆是 cough syrup。"],
          ["checkup", "профилактический осмотр", "体检；例行检查", "🩺", "Когда ничего не болит: a yearly checkup, a dental checkup. Get / have a checkup.", "没有不舒服也去做的检查：a yearly checkup、a dental checkup。搭配 get / have。"],
        ],
        sents: [
          ["My dad quit smoking ten years ago.", "Мой папа бросил курить десять лет назад.|Папа бросил курить десять лет назад.", "我 爸爸 十 年 前 戒烟 了 。"],
          ["I'm on a diet, but only on Mondays.|I am on a diet, but only on Mondays.", "Я на диете, но только по понедельникам.|Я сижу на диете, но только по понедельникам.", "我 在 节食 ， 不过 只 在 星期一 。"],
          ["Do you have a Band-Aid? I cut my finger.", "У тебя есть пластырь? Я порезал палец.|У тебя есть пластырь? Я порезала палец.", "你 有 创可贴 吗 ？ 我 切 到 手指 了 。"],
          ["Get well soon! Your plants miss you.", "Выздоравливай скорее! Твои цветы скучают по тебе.", "早日 康复 ！ 你 的 花草 想 你 了 。"],
          ["You can have my last cough drop.", "Можешь взять мой последний леденец от кашля.", "我 最后 一 颗 润喉糖 给 你 吧 。"],
          ["I have a dental checkup on Thursday.", "В четверг у меня осмотр у стоматолога.|У меня в четверг осмотр у стоматолога.", "我 星期四 要 做 牙科 检查 。"],
        ],
        talk: [
          ["A", "How was your checkup?", "Как прошёл осмотр?", "你 的 体检 怎么样 ？"],
          ["B", "Fine, but now I'm on a diet.|Fine, but now I am on a diet.", "Нормально, но теперь я на диете.", "还 行 ， 不过 我 现在 得 节食 了 。"],
          ["A", "Then why are you eating cake?", "Тогда почему ты ешь торт?", "那 你 怎么 在 吃 蛋糕 ？"],
          ["B", "We're saying goodbye to each other.|We are saying goodbye to each other.", "Мы с ним прощаемся.", "我们 在 告别 。"],
        ],
        grammar: [
          ["My brother is trying to quit ___.", "smoking", ["to smoke", "smoked"], "После quit ставят форму на -ing.", "quit 后面接 -ing 形式。"],
          ["No bread for me, thanks. I'm ___ a diet.", "on", ["in", "at"], "Сидеть на диете = be on a diet.", "节食 = be on a diet。"],
        ],
        pick: [
          ["Вы резали лук и чуть-чуть порезали палец. Нужно просто заклеить ранку.", "切洋葱时划了个小口子，贴一下就行。", "I just need a Band-Aid.", ["I just need a cough drop.", "I just need a checkup."], "Маленькую ранку заклеивают Band-Aid. Cough drop — от кашля.", "小伤口贴 Band-Aid。cough drop 是润喉糖。"],
          ["Коллега дома с гриппом. Что написать на открытке?", "同事得了流感在家休息，卡片上写什么？", "Get well soon!", ["Stay healthy!", "Bless you!"], "Больному желают Get well soon! Stay healthy! говорят здоровым, Bless you! — чихнувшему.", "对病人说 Get well soon!。stay healthy 对健康的人说，bless you 对打喷嚏的人说。"],
          ["Вы чувствуете себя отлично, но раз в год врач просто проверяет, всё ли в порядке.", "你身体很好，只是每年让医生例行检查一次。", "I'm going in for a checkup.", ["I'm going in for surgery.", "I'm going to the ER."], "Плановый осмотр — checkup. Surgery — операция, ER — неотложка.", "例行检查是 checkup。surgery 是手术，ER 是急诊。"],
          ["Друг курил десять лет, а с января не курит совсем.", "朋友抽了十年烟，从一月起一根都不抽了。", "He quit smoking in January.", ["He stopped to smoke in January.", "He started smoking in January."], "Бросил курить = quit smoking. Stopped to smoke — остановился, чтобы покурить.", "戒烟 = quit smoking。stopped to smoke 是停下来去抽一根。"],
        ],
        fix: [
          ["My wife gets a checkup once the year.", "the", "a", "Раз в год = once a year.", "每年一次 = once a year。"],
        ],
        para: [
          [["On Monday, my husband cut his finger while slicing a radish.", "The cut was tiny, but he yelled for help from the kitchen floor.", "So I ran in and put a Band-Aid on it.", "Ten minutes later, he asked for soup, tea, and a blanket.", "By dinnertime, his mother had already sent him a get-well card."], "The cut ссылается на cut his finger, So I ran in — ответ на крик, дальше время: Ten minutes later → By dinnertime.", "The cut 指前面的 cut his finger，So I ran in 回应喊叫，之后按时间：Ten minutes later → By dinnertime。"],
        ],
      },
    ],
  },

  // ───────────────────────── vx9 Animals, nature, small actions
  {
    id: "vx9",
    field: "talk",
    level: "B1",
    icon: "🐿️",
    title: { en: "Animals, nature, small actions", ru: "Животные, природа, мелкие действия", zh: "动物、自然和小动作" },
    tip: {
      ru: "• Wink — один глаз и нарочно, blink — оба глаза и само собой.\n• Hail (град) и quicksand неисчисляемые: there was hail.\n• Landslide — сползает земля, avalanche — снег.\n• Pond — маленький водоём, где вода всегда. Puddle — лужа после дождя.\n• Peek (подглядеть) звучит как peak (вершина), но это разные слова.",
      zh: "• wink 是故意眨一只眼，blink 是两只眼自然地眨。\n• hail（冰雹）和 quicksand 不可数：there was hail。\n• landslide 是山体滑坡，avalanche 是雪崩。\n• pond 是一直有水的小池塘，puddle 是雨后的水坑。\n• peek（偷看）和 peak（山峰）同音，意思不同。",
    },
    lessons: [
      {
        id: "vx9l1",
        title: { en: "Small animals", ru: "Мелкие животные", zh: "小动物" },
        words: [
          ["squirrel", "белка", "松鼠", "🐿️", "В американских парках они обычно серые и совсем не боятся людей. Читается примерно «скуóрэл».", "美国公园里多是灰色的，一点也不怕人。读 /ˈskwɜːrəl/，中间的 r 要卷舌。"],
          ["grasshopper", "кузнечик", "蚱蜢", "🦗", "Grass + hop: прыгает в траве днём. Ночью стрекочет сверчок — cricket.", "grass（草）+ hop（跳）：白天在草里蹦。夜里叫的蟋蟀是 cricket。"],
          ["cockroach", "таракан", "蟑螂", "🪳", "В разговоре часто коротко: roach. Во множественном числе: cockroaches.", "口语里常简称 roach。复数是 cockroaches。"],
          ["caterpillar", "гусеница", "毛毛虫", "🐛", "Потом становится бабочкой: turn into a butterfly. Дождевой червь без ножек — worm.", "以后会变成蝴蝶：turn into a butterfly。没有脚的蚯蚓是 worm。"],
          ["mantis", "богомол", "螳螂", "", "Полное имя — praying mantis, «молящийся»: передние лапки сложены, как в молитве.", "全名 praying mantis（“祈祷的”螳螂），因为前腿像在合掌祈祷。"],
          ["sloth", "ленивец", "树懒", "🦥", "Очень медленный зверь, живёт на деревьях. Читается «слос» с th на конце. Ещё это грех лени.", "住在树上、动作极慢的动物。结尾是 th 音。这个词也指“懒惰”这种罪。"],
        ],
        sents: [
          ["A squirrel stole my sandwich in the park.", "В парке белка украла мой сэндвич.|Белка украла мой сэндвич в парке.", "公园 里 有 只 松鼠 偷 了 我 的 三明治 。"],
          ["The grasshopper jumped right into my coffee.", "Кузнечик прыгнул прямо в мой кофе.", "蚱蜢 直接 跳 进 了 我 的 咖啡 里 。"],
          ["There's a cockroach in the bathtub!|There is a cockroach in the bathtub!", "В ванне таракан!", "浴缸 里 有 一 只 蟑螂 ！"],
          ["This caterpillar will be a butterfly soon.", "Эта гусеница скоро станет бабочкой.|Скоро эта гусеница станет бабочкой.", "这 条 毛毛虫 很快 就 会 变成 蝴蝶 。"],
          ["The mantis turned its head and stared at me.", "Богомол повернул голову и уставился на меня.", "螳螂 转过 头 来 盯 着 我 看 。"],
          ["On Sundays, I move like a sloth.", "По воскресеньям я двигаюсь как ленивец.", "一 到 星期天 ， 我 就 慢 得 像 树懒 。"],
        ],
        talk: [
          ["A", "There's a cockroach in the kitchen!|There is a cockroach in the kitchen!", "На кухне таракан!", "厨房 里 有 蟑螂 ！"],
          ["B", "Are you sure it's not a grasshopper?|Are you sure it is not a grasshopper?", "Ты уверен, что это не кузнечик?|Ты уверена, что это не кузнечик?", "你 确定 不 是 蚱蜢 ？"],
          ["A", "It's brown, and it ran under the fridge.|It is brown, and it ran under the fridge.", "Он коричневый и убежал под холодильник.", "它 是 棕色 的 ， 跑 到 冰箱 下面 去 了 。"],
          ["B", "Okay, then the kitchen belongs to him now.", "Ладно, значит, теперь кухня его.", "好 吧 ， 那 厨房 现在 归 它 了 。"],
        ],
        grammar: [
          ["Look! The squirrel ___ up the tree.", "is running", ["runs", "run"], "Look! — действие идёт прямо сейчас → Present Continuous.", "Look! 表示正在发生 → 现在进行时。"],
          ["The caterpillar turned ___ a butterfly last week.", "into", ["at", "off"], "Превратиться в кого-то = turn into.", "变成某物 = turn into。"],
        ],
        pick: [
          ["По листу медленно ползёт мягкое, длинное существо со множеством ножек. Потом оно станет бабочкой.", "叶子上有条软软长长、好多脚的小虫慢慢爬，以后会变成蝴蝶。", "Look, a caterpillar!", ["Look, a grasshopper!", "Look, a mantis!"], "Будущая бабочка — caterpillar. Grasshopper прыгает, mantis охотится.", "将来变蝴蝶的是 caterpillar。grasshopper 会跳，mantis 会捕猎。"],
          ["У вас во дворе зверёк с пушистым хвостом закапывает орехи и взбегает на дерево.", "院子里有只尾巴蓬松的小动物在埋坚果，然后蹿上了树。", "A squirrel is burying nuts in our yard.", ["A rabbit is burying nuts in our yard.", "A sloth is burying nuts in our yard."], "Пушистый хвост, орехи, дерево — squirrel. Rabbit — кролик, sloth — медленный ленивец.", "蓬松尾巴、坚果、爬树 → squirrel。rabbit 是兔子，sloth 是慢吞吞的树懒。"],
          ["Зелёное насекомое замерло на ветке, передние лапы сложены, как в молитве.", "树枝上一只绿色昆虫一动不动，前腿合在一起像在祈祷。", "That's a praying mantis.", ["That's a cockroach.", "That's a caterpillar."], "Лапы, как в молитве, — praying mantis.", "前腿像在祈祷 → praying mantis。"],
          ["Вы пишете хозяину квартиры: ночью включаете свет, и коричневые насекомые разбегаются по щелям.", "你给房东写信：半夜一开灯，棕色的虫子就四处钻进缝里。", "We have cockroaches in the kitchen.", ["We have grasshoppers in the kitchen.", "We have squirrels in the kitchen."], "Ночью на кухне по щелям разбегаются cockroaches.", "夜里在厨房钻缝的是 cockroaches。"],
        ],
        fix: [
          ["Sloths sleeps a lot and move very slowly.", "sleeps", "sleep", "Sloths — множественное число, глагол без -s.", "sloths 是复数，动词不加 -s。"],
        ],
      },
      {
        id: "vx9l2",
        title: { en: "Outside", ru: "На улице", zh: "户外" },
        words: [
          ["hail", "град", "冰雹", "", "Шарики льда с неба. Неисчисляемое. Идёт град — it's hailing. В Техасе бывает с мяч для гольфа!", "天上掉下来的冰球，不可数。“下冰雹”是 it's hailing。在得州能有高尔夫球那么大！"],
          ["lawn", "газон", "草坪", "", "Подстриженная трава у дома: mow the lawn = стричь газон. Весь двор — yard.", "房前屋后修剪过的草地：mow the lawn = 割草。整个院子是 yard。"],
          ["branch", "ветка, сук", "树枝", "", "Растёт из ствола. Совсем тонкая веточка — twig. Ещё branch — филиал банка.", "从树干长出来的。细小的枝条是 twig。branch 还指银行的分行。"],
          ["pond", "пруд", "池塘", "", "Меньше озера (lake), и вода в нём всегда. Лужа после дождя — puddle.", "比湖（lake）小，常年有水。下雨后的水坑是 puddle。"],
          ["quicksand", "зыбучий песок", "流沙", "", "Мокрый песок, в котором вязнут ноги. Не «быстрый песок»! Неисчисляемое.", "又湿又软、会陷进去的沙子。不是“快的沙子”！不可数。"],
          ["landslide", "оползень", "山体滑坡", "", "По склону сползают земля и камни. Снег — avalanche. Win by a landslide = победить с огромным отрывом.", "泥土和石头从山坡滑下。雪滑下来是 avalanche。win by a landslide = 大比分获胜。"],
        ],
        sents: [
          ["The hail was the size of golf balls.", "Град был размером с мячи для гольфа.|Град был размером с мяч для гольфа.", "冰雹 有 高尔夫球 那么 大 。"],
          ["Our neighbor mows his lawn twice a week.", "Наш сосед стрижёт газон два раза в неделю.|Наш сосед дважды в неделю стрижёт газон.", "我们 的 邻居 一 周 割 两 次 草坪 。"],
          ["A branch fell on our car during the storm.", "Во время бури на нашу машину упала ветка.|Во время грозы на нашу машину упала ветка.", "暴风雨 的 时候 ， 一 根 树枝 砸 在 我们 车 上 。"],
          ["The ducks in this pond expect free bread.", "Утки в этом пруду ждут бесплатного хлеба.", "这个 池塘 里 的 鸭子 等 着 吃 免费 面包 。"],
          ["In old movies, someone always falls into quicksand.", "В старых фильмах кто-нибудь всегда попадает в зыбучий песок.", "老 电影 里 总 有 人 掉 进 流沙 。"],
          ["A landslide closed the mountain road for a week.", "Из-за оползня горную дорогу закрыли на неделю.", "山体 滑坡 让 山路 封 了 一 个 星期 。"],
        ],
        talk: [
          ["A", "What happened to your car?", "Что случилось с твоей машиной?", "你 的 车 怎么 了 ？"],
          ["B", "First the hail, then a branch.", "Сначала град, потом ветка.", "先是 冰雹 ， 然后 是 树枝 。"],
          ["A", "At least there was no landslide.", "Хорошо хоть оползня не было.", "至少 没有 山体 滑坡 。"],
          ["B", "Well, it's only Tuesday.|Well, it is only Tuesday.", "Ну, ещё только вторник.", "今天 才 星期二 呢 。"],
        ],
        grammar: [
          ["There ___ a lot of hail last night.", "was", ["were", "is"], "Hail неисчисляемое, last night — прошлое → was.", "hail 不可数，last night 是过去 → was。"],
          ["An owl is sitting ___ a branch above the pond.", "on", ["at", "to"], "Птица сидит на ветке → on a branch.", "鸟停在树枝上 → on a branch。"],
        ],
        pick: [
          ["Июль, жара, и вдруг по крыше машины застучали шарики льда.", "七月大热天，突然有冰球砸在车顶上。", "It's hailing!", ["It's snowing!", "It's drizzling!"], "Падают шарики льда — it's hailing. Drizzling — моросит.", "掉冰球是 it's hailing。drizzling 是下毛毛雨。"],
          ["После недели дождей часть холма с землёй и камнями сползла на шоссе.", "下了一周的雨，山坡上的泥土和石头滑到了公路上。", "There was a landslide on the highway.", ["There was an avalanche on the highway.", "There was quicksand on the highway."], "Земля и камни — landslide. Avalanche — снежная лавина.", "泥石滑下来是 landslide。avalanche 是雪崩。"],
          ["Трава перед домом выросла до колен. Вы собираетесь её подстричь.", "门前的草长到膝盖了，你打算去剪一剪。", "I need to mow the lawn.", ["I need to water the lawn.", "I need to rake the leaves."], "Стричь траву — mow the lawn. Water — поливать, rake — сгребать граблями.", "割草是 mow the lawn。water 是浇水，rake 是用耙子耙。"],
          ["В парке есть маленький водоём с утками, он не высыхает. Вокруг него можно обойти за три минуты.", "公园里有个养鸭子的小水塘，常年有水，三分钟就能绕一圈。", "Let's walk around the pond.", ["Let's walk around the puddle.", "Let's walk around the ocean."], "Маленький постоянный водоём — pond. Puddle — лужа после дождя.", "常年有水的小水塘是 pond。puddle 是雨后的水坑。"],
        ],
        fix: [
          ["The hails broke two windows in our kitchen.", "hails", "hail", "Hail неисчисляемое, без -s.", "hail 不可数，不加 -s。"],
        ],
      },
      {
        id: "vx9l3",
        title: { en: "Small actions", ru: "Мелкие действия", zh: "小动作" },
        words: [
          ["whistle", "свистеть; свисток", "吹口哨；哨子", "", "Буква t не читается: «уисл». Whistle a tune = насвистывать мелодию. Предмет у судьи — тоже whistle.", "t 不发音：/ˈwɪsəl/。whistle a tune = 吹个小曲。裁判用的哨子也叫 whistle。"],
          ["blink", "моргать (обоими глазами)", "眨眼（两只眼，自然的）", "", "Само собой, оба глаза сразу. О лампочке: мигать. Нарочно одним глазом — wink.", "两只眼一起、不由自主地眨。灯一闪一闪也用 blink。故意眨一只眼是 wink。"],
          ["wink", "подмигивать (одним глазом)", "使眼色；眨一只眼", "😉", "Нарочно, как тайный знак: «это шутка». Подмигнуть кому-то — wink at someone.", "故意的，像暗号：“我在开玩笑”。对某人使眼色是 wink at someone。"],
          ["clap", "хлопать в ладоши", "拍手；鼓掌", "👏", "Clap your hands. После концерта — то же, но официальнее: applaud. Прошедшее: clapped, две p.", "clap your hands = 拍手。更正式的“鼓掌”是 applaud。过去式 clapped，双写 p。"],
          ["hatch", "вылупляться", "孵化；破壳而出", "🐣", "И птенец hatches, и яйцо hatches. Hatch a plan = тайно придумать план.", "小鸡和蛋都能作主语：the chick / the egg hatches。hatch a plan = 暗中谋划。"],
          ["peek", "подглядывать, взглянуть украдкой", "偷看；瞄一眼", "🫣", "Быстро и тайком. Take a peek = глянуть одним глазком. Долго и в упор — stare.", "又快又偷偷的。take a peek = 瞄一眼。一直盯着看是 stare。"],
        ],
        sents: [
          ["He always whistles while he washes the dishes.", "Он всегда свистит, когда моет посуду.|Когда он моет посуду, он всегда свистит.", "他 洗碗 的 时候 总是 吹 口哨 。"],
          ["Don't blink, or you'll miss it.|Do not blink, or you will miss it.", "Не моргай, а то пропустишь.", "别 眨眼 ， 不然 你 会 错过 的 。"],
          ["She winked at me, so I knew it was a joke.", "Она мне подмигнула, и я понял, что это шутка.|Она мне подмигнула, и я поняла, что это шутка.", "她 对 我 使 了 个 眼色 ， 我 就 知道 是 玩笑 。"],
          ["Everyone clapped when the plane finally landed.", "Все захлопали, когда самолёт наконец приземлился.|Когда самолёт наконец приземлился, все захлопали.", "飞机 终于 降落 的 时候 ， 大家 都 鼓掌 了 。"],
          ["The eggs should hatch any day now.", "Птенцы должны вылупиться со дня на день.", "这些 蛋 这 几 天 就 该 孵化 了 。"],
          ["No peeking! It's your birthday present.|No peeking! It is your birthday present.", "Не подглядывать! Это твой подарок на день рождения.", "不许 偷看 ！ 这 是 你 的 生日 礼物 。"],
        ],
        talk: [
          ["A", "Are you peeking at my cards?", "Ты подглядываешь в мои карты?", "你 在 偷看 我 的 牌 吗 ？"],
          ["B", "No, I just blinked.", "Нет, я просто моргнул.|Нет, я просто моргнула.", "没有 ， 我 只是 眨 了 下 眼 。"],
          ["A", "You blinked with one eye?", "Ты моргнул одним глазом?|Ты моргнула одним глазом?", "你 只 眨 了 一 只 眼 ？"],
          ["B", "Okay, then I was winking at you.", "Ладно, значит, я тебе подмигивал.|Ладно, значит, я тебе подмигивала.", "好 吧 ， 那 我 是 在 对 你 使 眼色 。"],
        ],
        grammar: [
          ["She winked ___ him across the table.", "at", ["to", "on"], "Подмигнуть кому-то = wink at someone.", "对某人使眼色 = wink at someone。"],
          ["Close your eyes, and don't ___!", "peek", ["to peek", "peeking"], "После don't — глагол в начальной форме.", "don't 后面用动词原形。"],
          ["The whole neighborhood hears it when he ___ in the shower.", "whistles", ["whistle", "whistling"], "He → глагол с -s.", "主语是 he，动词加 -s。"],
        ],
        pick: [
          ["Друг рассказывает небылицу и незаметно закрывает вам один глаз: мол, не выдавай.", "朋友在编故事，偷偷朝你闭了一下一只眼，意思是别拆穿他。", "He winked at me.", ["He blinked at me.", "He whistled at me."], "Один глаз, нарочно, как знак — wink. Blink — моргнуть обоими.", "故意眨一只眼当暗号是 wink。blink 是两只眼一起眨。"],
          ["На общем фото у вас закрыты оба глаза: вспышка, и вы не удержались. Просите переснять.", "合影时闪光灯一亮，你两只眼睛都闭上了，想重拍。", "Sorry, I blinked!", ["Sorry, I winked!", "Sorry, I peeked!"], "Оба глаза, само собой — blink. Wink — нарочно одним.", "两只眼不由自主地闭是 blink。wink 是故意眨一只。"],
          ["Вы прячете подарок. Сын должен стоять с закрытыми глазами, но смотрит сквозь пальцы.", "你在藏礼物，儿子本该闭着眼，却从指缝里看。", "Hey, no peeking!", ["Hey, no clapping!", "Hey, no whistling!"], "Смотреть тайком — peek. Clap — хлопать, whistle — свистеть.", "偷偷看是 peek。clap 是拍手，whistle 是吹口哨。"],
          ["Скорлупа треснула, и из яйца выбирается мокрый цыплёнок.", "蛋壳裂了，一只湿漉漉的小鸡正往外钻。", "Look, the egg is hatching!", ["Look, the egg is boiling!", "Look, the egg is melting!"], "Птенец выходит из яйца — hatch. Boil — вариться, melt — таять.", "小鸡破壳而出是 hatch。boil 是煮，melt 是融化。"],
        ],
        fix: [
          ["She closed one eye and blinked at me.", "blinked", "winked", "Одним глазом — wink. Blink — всегда оба глаза.", "一只眼是 wink，blink 是两只眼。"],
        ],
        para: [
          [["One morning, we found three eggs in a nest by our bedroom window.", "For two weeks, we watched them and waited.", "Then, one Sunday, all three finally hatched.", "The chicks were so loud that we couldn't sleep anymore.", "Now we wear earplugs and call ourselves grandparents."], "Нашли яйца → ждали две недели → Then hatched → птенцы шумят → Now.", "先发现蛋 → 等了两周 → Then 孵化 → 小鸟太吵 → Now 是结局。"],
        ],
      },
    ],
  },

  // ───────────────────────── vx10 Work and e-mail
  {
    id: "vx10",
    field: "talk",
    level: "B1",
    icon: "📧",
    title: { en: "Work and e-mail", ru: "Работа и почта", zh: "工作和邮件" },
    tip: {
      ru: "• Обещаешь сделать прямо сейчас, в разговоре → I'll: I'll print it out.\n• By then = к тому времени (срок), until then = всё время до того момента.\n• On + день недели: on Friday.\n• Upload — на сайт или в облако, download — к себе.\n• Enforce — следить, чтобы закон соблюдали. Reinforce — укрепить. Похожи, но это разные слова.",
      zh: "• 当场答应做某事用 I'll：I'll print it out。\n• by then = 到那时之前完成（期限），until then = 一直到那时。\n• 星期几前面用 on：on Friday。\n• upload 是传到网上，download 是下到自己电脑。\n• enforce 是执行法规，reinforce 是加固，长得像，意思不同。",
    },
    lessons: [
      {
        id: "vx10l1",
        title: { en: "Short work replies", ru: "Короткие рабочие ответы", zh: "工作中的简短回复" },
        words: [
          ["I'll add it later.", "Добавлю это позже.", "我晚点再加上。", "", "Когда чего-то пока не хватает: строки, фото, ссылки. Добавить в файл — add it to the file.", "还缺点什么（一行字、照片、链接）时用。加进文件是 add it to the file。", 0, "set"],
          ["I'll print it out.", "Я это распечатаю.", "我把它打印出来。", "", "Out — из экрана на бумагу. Местоимение в середине: print it out, не print out it.", "out 表示从屏幕变成纸。代词放中间：print it out，不说 print out it。", 0, "set"],
          ["I'll fix it by then.", "К тому времени я это исправлю.", "到那时我会弄好。", "", "By then — срок: не позже того момента, о котором шла речь. Until then — «до тех пор, всё это время».", "by then 指刚说到的那个时间之前完成。until then 是“在那之前一直”。", 0, "set"],
          ["My subscription expired.", "Моя подписка закончилась.", "我的订阅过期了。", "", "Срок вышел сам. Так же о паспорте, визе, купоне, молоке. Отменить самому — cancel.", "自己到期的。护照、签证、优惠券、牛奶也这样说。自己主动取消是 cancel。", 0, "set"],
          ["See you on Friday, then.", "Тогда до пятницы.", "那就星期五见。", "", "Then в конце = «значит, договорились». Так заканчивают разговор, когда день выбран. Можно и без on: See you Friday.", "句末的 then = “那就这么定了”，约好时间后结束谈话用。口语可省略 on：See you Friday。", 0, "set"],
          ["I'll take a look now.", "Сейчас посмотрю.", "我现在就看一下。", "", "Быстро проверить файл, проблему, черновик. На что именно — take a look at the file.", "快速看看文件、问题或草稿。说明看什么用 at：take a look at the file。", 0, "set"],
        ],
        sents: [
          ["The photo is missing, but I'll add it later.|The photo is missing, but I will add it later.", "Фото не хватает, но я добавлю его позже.", "还 缺 照片 ， 不过 我 晚点 再 加上 。"],
          ["Send me the form, and I'll print it out.|Send me the form, and I will print it out.", "Пришли мне бланк, и я его распечатаю.|Пришлите мне бланк, и я его распечатаю.", "把 表格 发 给 我 ， 我 把 它 打印 出来 。"],
          ["The meeting is at three? I'll fix it by then.|The meeting is at three? I will fix it by then.", "Встреча в три? К тому времени я это исправлю.", "三点 开会 ？ 到 那时 我 会 弄好 。"],
          ["I can't read the article because my subscription expired.|I cannot read the article because my subscription expired.", "Я не могу прочитать статью, потому что моя подписка закончилась.", "我 看 不 了 这 篇 文章 ， 因为 我 的 订阅 过期 了 。"],
          ["Noon works for me. See you on Friday, then.", "Полдень мне подходит. Тогда до пятницы.", "中午 我 可以 。 那 就 星期五 见 。"],
          ["Thanks for the draft. I'll take a look now.|Thanks for the draft. I will take a look now.", "Спасибо за черновик. Сейчас посмотрю.", "谢谢 你 的 草稿 。 我 现在 就 看 一下 。"],
        ],
        talk: [
          ["A", "The printer is broken, and the meeting is at four.", "Принтер сломан, а встреча в четыре.", "打印机 坏 了 ， 四点 还要 开会 。"],
          ["B", "Don't worry. I'll fix it by then.|Do not worry. I will fix it by then.", "Не волнуйся. К тому времени я его починю.|Не волнуйтесь. К тому времени я его починю.", "别 担心 。 到 那时 我 会 修好 。"],
          ["A", "Have you ever fixed a printer?", "Ты когда-нибудь чинил принтер?|Ты когда-нибудь чинила принтер?", "你 以前 修 过 打印机 吗 ？"],
          ["B", "No, but I'll take a look now.|No, but I will take a look now.", "Нет, но сейчас посмотрю.", "没有 ， 不过 我 现在 就 看 一下 。"],
        ],
        grammar: [
          ["The tickets are in my e-mail. I'll print ___.", "them out", ["out them", "it out"], "Местоимение между print и out, а tickets — мн. число → them.", "代词放在 print 和 out 中间，tickets 是复数 → them。"],
          ["I'll finish the report ___ Thursday morning, not later.", "by", ["until", "since"], "Срок «не позже» → by. Until — действие длится до этого момента.", "“不晚于”用 by。until 表示一直持续到那时。"],
        ],
        pick: [
          ["Коллега просит посмотреть его файл. Вы открываете его сразу, пока говорите.", "同事请你看看他的文件，你边说边马上打开。", "I'll take a look now.", ["I'll take a look tomorrow.", "I'll take a nap now."], "Прямо сейчас — now. Take a nap — вздремнуть.", "马上看用 now。take a nap 是打个盹。"],
          ["Презентация в пять. Начальница в три нашла ошибку. Вы обещаете, что к пяти её уже не будет.", "五点要做演示，三点时老板发现一个错误。你保证五点前改好。", "I'll fix it by then.", ["I'll fix it after that.", "I'll leave it until then."], "К сроку — by then. Leave it until then — не трогать до того момента.", "在期限前完成 → by then。leave it until then 是到那时之前都不动它。"],
          ["Газета онлайн больше не открывается. Вы ничего не отменяли, просто оплаченный год закончился.", "网上的报纸打不开了。你没取消过，只是买的一年到期了。", "My subscription expired.", ["I canceled my subscription.", "I renewed my subscription."], "Срок вышел сам — expired. Cancel — отменить самому, renew — продлить.", "自己到期是 expired。cancel 是主动取消，renew 是续订。"],
          ["Вы с клиентом выбрали день: пятница. Вежливо заканчиваете звонок.", "你和客户定好了星期五见面，礼貌地结束通话。", "See you on Friday, then.", ["Have a good weekend, then.", "See you in an hour, then."], "See you on + день, а then в конце = «значит, договорились».", "See you on + 星期几，句末 then 表示“那就这么定了”。"],
        ],
        fix: [
          ["Great, see you in Friday, then.", "in", "on", "С днями недели — on: on Friday.", "星期几前用 on：on Friday。"],
        ],
      },
      {
        id: "vx10l2",
        title: { en: "Files and plans", ru: "Файлы и планы", zh: "文件和计划" },
        words: [
          ["time-consuming", "отнимающий много времени", "费时间的", "", "Не обязательно трудный, просто долгий. Пишется через дефис. О задаче, не о человеке.", "不一定难，就是花时间。中间有连字符。说事情，不说人。"],
          ["doable", "выполнимый, реальный", "做得到的；可行的", "", "Разговорное, от do + able: «ду-абл». Официальнее — feasible.", "口语词，do + able，读 /ˈduːəbəl/。正式场合说 feasible。"],
          ["provisional", "предварительный, пока не окончательный", "暂定的；临时的", "", "Действует, но может измениться: a provisional schedule. О планах в США часто говорят и tentative.", "现在有效，但以后可能改：a provisional schedule。说计划时美国人也常用 tentative。"],
          ["overcomplicate", "слишком усложнять", "把事情搞得太复杂", "", "Over- = чересчур. Don't overcomplicate it = будь проще. Есть и прилагательное: overcomplicated.", "over- = 过分。Don't overcomplicate it = 别想太复杂。形容词是 overcomplicated。"],
          ["upload", "загружать (на сайт, в облако)", "上传", "📤", "От тебя в интернет: upload a photo to the site. Обратно, к себе, — download.", "从自己这边传到网上：upload a photo to the site。反过来是 download（下载）。"],
          ["rename", "переименовать", "重命名", "", "Re- = заново: дать другое имя. Просто назвать впервые — name.", "re- = 重新，换个名字。第一次起名字是 name。"],
        ],
        sents: [
          ["Scanning old family photos is really time-consuming.", "Сканировать старые семейные фото очень долго.|Сканирование старых семейных фото отнимает очень много времени.", "扫描 家里 的 老 照片 特别 费 时间 。"],
          ["Two pages by Friday? That's doable.|Two pages by Friday? That is doable.", "Две страницы к пятнице? Это реально.|Две страницы к пятнице? Это выполнимо.", "星期五 之前 写 两 页 ？ 做 得 到 。"],
          ["This is a provisional schedule, so it may change.", "Это предварительное расписание, оно может измениться.|Это предварительное расписание, так что оно может измениться.", "这 是 暂定 的 时间表 ， 可能 会 改 。"],
          ["Let's not overcomplicate it. It's just a picnic.|Let's not overcomplicate it. It is just a picnic.", "Давай не усложнять. Это всего лишь пикник.", "我们 别 搞 得 太 复杂 ， 只是 野餐 而已 。"],
          ["Please upload the file as a PDF.", "Пожалуйста, загрузите файл в формате PDF.|Загрузите, пожалуйста, файл в формате PDF.", "请 以 PDF 格式 上传 文件 。"],
          ["I renamed the folder, and now nobody can find it.", "Я переименовал папку, и теперь её никто не может найти.|Я переименовала папку, и теперь её никто не может найти.", "我 把 文件夹 重命名 了 ， 现在 谁 也 找 不 到 。"],
        ],
        talk: [
          ["A", "Did you upload the report?", "Ты загрузил отчёт?|Ты загрузила отчёт?", "你 上传 报告 了 吗 ？"],
          ["B", "Yes. It's called Final Final Three.|Yes. It is called Final Final Three.", "Да. Он называется Финал Финал Три.", "传 了 ， 文件名 叫 最终 最终 三 。"],
          ["A", "Could you rename it, please?", "Можешь его переименовать, пожалуйста?", "你 能 重命名 一下 吗 ？"],
          ["B", "Sure. How about Final Four?", "Конечно. Может, Финал Четыре?", "行 。 叫 最终 四 怎么样 ？"],
        ],
        grammar: [
          ["Filling out these forms ___ time-consuming.", "is", ["are", "be"], "Подлежащее — filling (одно действие), не forms → is.", "主语是 filling（一件事），不是 forms → is。"],
          ["Can you upload the photos ___ the shared folder?", "to", ["at", "by"], "Загрузить куда-то = upload to.", "上传到某处 = upload to。"],
        ],
        pick: [
          ["Работа совсем не сложная, но на неё уходит целый день.", "这活儿一点也不难，但要花整整一天。", "It's easy but time-consuming.", ["It's hard but quick.", "It's easy and quick."], "Долго делать — time-consuming, даже если это легко.", "费时间就是 time-consuming，哪怕很简单。"],
          ["Файл есть только на вашем ноутбуке. Вы обещаете положить его в общую папку в облаке.", "文件只在你的笔记本电脑里，你答应把它放到云端的共享文件夹。", "I'll upload it to the shared folder.", ["I'll download it from the shared folder.", "I'll delete it from the shared folder."], "С компьютера в облако — upload. Из облака к себе — download.", "从电脑传到云端是 upload，从云端下到自己电脑是 download。"],
          ["Для пикника на четверых друг сделал таблицу на двенадцать листов. Вы просите быть проще.", "四个人野餐，朋友做了个有十二张表的计划。你想让他简单点。", "You're overcomplicating this.", ["You're underestimating this.", "You're forgetting about this."], "Слишком усложнять — overcomplicate. Underestimate — недооценивать.", "搞得太复杂是 overcomplicate。underestimate 是低估。"],
          ["Дата встречи выбрана, но её ещё могут поменять. Предупредите коллег.", "会议日期选好了，但还可能改。你提醒同事。", "The date is provisional.", ["The date is final.", "The date was yesterday."], "Пока так, но может измениться — provisional. Final — окончательно.", "暂时定下、还可能改 → provisional。final 是最终确定。"],
        ],
        fix: [
          ["This job is very time-consumed, so let's start early.", "time-consumed", "time-consuming", "Работа сама «съедает» время → форма на -ing.", "是工作本身在“吃”时间 → 用 -ing 形式。"],
        ],
      },
      {
        id: "vx10l3",
        title: { en: "Strong work verbs", ru: "Сильные рабочие глаголы", zh: "有力的动词" },
        words: [
          ["strengthen", "делать сильнее, укреплять", "增强；加强", "", "Strong → strength → strengthen. Общее слово: мышцы, отношения, команду. Наоборот — weaken.", "strong → strength → strengthen。用得最广：肌肉、关系、团队。反义词 weaken。"],
          ["devote", "посвящать (время, силы)", "把（时间、精力）投入到", "", "Devote time to something. После to — существительное или -ing: devote an hour to reading.", "devote time to something。to 后面接名词或 -ing：devote an hour to reading。"],
          ["distribute", "раздавать, распространять", "分发；分配", "", "Одно и то же многим: листовки, еду, ключи. В разговоре проще: hand out.", "把同样的东西发给很多人：传单、食物、钥匙。口语说 hand out。"],
          ["reinforce", "укреплять (добавив опору)", "加固", "", "Добавить металл, доски, слой: reinforce a wall, a shelf. Ещё «закрепить» знания.", "加上金属、木板或一层材料：reinforce a wall / a shelf。也说“巩固”所学。"],
          ["enforce", "следить за соблюдением (закона, правила)", "执行（法规）；强制遵守", "", "Полиция не просто знает закон, а наказывает нарушителей: enforce the law, a rule, a ban.", "不只是有规定，还要管、要罚：enforce the law / a rule / a ban。"],
          ["withdraw", "снимать (деньги со счёта); отзывать", "取（钱）；撤回", "🏧", "Withdraw – withdrew – withdrawn. Наоборот — deposit. Ещё: withdraw an application = отозвать заявку.", "withdraw – withdrew – withdrawn。反义词 deposit（存）。withdraw an application = 撤回申请。"],
        ],
        sents: [
          ["Laughing at the same jokes strengthens a marriage.", "Смеяться над одними и теми же шутками — это укрепляет брак.|Смех над одними и теми же шутками укрепляет брак.", "为 同样 的 笑话 一起 笑 能 增进 夫妻 感情 。"],
          ["He devotes every Sunday to his barbecue.", "Каждое воскресенье он посвящает своему барбекю.|Он посвящает каждое воскресенье своему барбекю.", "他 把 每 个 星期天 都 投入 到 烤肉 上 。"],
          ["Volunteers distributed free meals after the storm.", "После бури волонтёры раздавали бесплатную еду.|Волонтёры раздавали бесплатную еду после бури.", "暴风雨 后 ， 志愿者 分发 了 免费 餐食 。"],
          ["We reinforced the old shelf with metal.", "Мы укрепили старую полку металлом.", "我们 用 金属 加固 了 旧 架子 。"],
          ["Nobody enforces the no-pets rule here.", "Здесь никто не следит за запретом на животных.", "这里 没 人 执行 禁止 养 宠物 的 规定 。"],
          ["I need to withdraw forty dollars.", "Мне нужно снять сорок долларов.", "我 要 取 四十 美元 。"],
        ],
        talk: [
          ["A", "There's a new rule: no food at your desk.|There is a new rule: no food at your desk.", "Новое правило: никакой еды за рабочим столом.", "有 个 新 规定 ： 不许 在 办公桌 上 吃 东西 。"],
          ["B", "Who's going to enforce it?|Who is going to enforce it?", "А кто будет следить за его соблюдением?|И кто будет за этим следить?", "谁 来 执行 啊 ？"],
          ["A", "Me. Starting at noon.", "Я. Начиная с полудня.", "我 。 从 中午 开始 。"],
          ["B", "Then I'll distribute these donuts right now.|Then I will distribute these donuts right now.", "Тогда я прямо сейчас раздам эти пончики.", "那 我 现在 就 把 这些 甜甜圈 分 了 。"],
        ],
        grammar: [
          ["She devoted ten years to ___ this school.", "building", ["build", "built"], "Devote … to: здесь to — предлог, поэтому -ing.", "devote … to 里的 to 是介词，后面接 -ing。"],
          ["He ___ fifty dollars from the ATM yesterday.", "withdrew", ["withdrawn", "withdraws"], "Yesterday → Past Simple: withdrew. Withdrawn — третья форма.", "yesterday → 过去式 withdrew。withdrawn 是过去分词。"],
          ["These exercises will ___ your back.", "strengthen", ["strength", "strong"], "После will нужен глагол: strengthen. Strength — сила (существительное).", "will 后面要用动词 strengthen。strength 是名词“力量”。"],
        ],
        pick: [
          ["Парковаться здесь запрещено, знак висит, но штрафов никто не выписывает.", "这里禁止停车，牌子也挂着，可是从来没人开罚单。", "The city doesn't enforce this rule.", ["The city doesn't have this rule.", "The city has canceled this rule."], "Правило есть, но за ним не следят — not enforce.", "规定还在，只是没人管 → not enforce。"],
          ["Вы в банке, вам нужны сто долларов наличными со своего счёта.", "你在银行，想从自己账户里拿一百美元现金。", "I'd like to withdraw a hundred dollars.", ["I'd like to deposit a hundred dollars.", "I'd like to borrow a hundred dollars."], "Снять со счёта — withdraw. Deposit — положить, borrow — занять.", "从账户取钱是 withdraw。deposit 是存，borrow 是借。"],
          ["Полка шаталась. Вы прикрутили к ней металлические уголки, и теперь она держится крепко.", "架子晃来晃去，你装上了金属角铁，现在很结实。", "We reinforced the shelf.", ["We enforced the shelf.", "We replaced the shelf."], "Добавить опору — reinforce. Enforce — только о законах и правилах, replace — заменить.", "加上支撑是 reinforce。enforce 只用于法规，replace 是更换。"],
          ["Перед собранием нужно, чтобы каждый получил по листу с планом.", "开会前，要让每个人都拿到一张议程。", "Please distribute these handouts.", ["Please collect these handouts.", "Please throw out these handouts."], "Раздать всем — distribute. Collect — собрать обратно.", "发给每个人是 distribute。collect 是收回来。"],
        ],
        fix: [
          ["The police must reinforce the speed limit on this street.", "reinforce", "enforce", "Заставить соблюдать закон — enforce. Reinforce — укрепить, например стену.", "让人遵守法规是 enforce。reinforce 是加固，比如墙。"],
        ],
        para: [
          [["Last spring, our boss announced a new rule: no personal calls at work.", "To enforce it, he put a big glass jar on his desk.", "Everyone who broke the rule had to drop in a dollar.", "By Friday, the jar was full, and most of the money was his.", "The following Monday, he quietly withdrew the rule."], "Новое правило → To enforce it → банка → By Friday банка полна → The following Monday он отменил правило.", "先宣布规定 → To enforce it → 罐子 → By Friday 罐子满了 → The following Monday 撤回规定。"],
        ],
      },
    ],
  },
];
