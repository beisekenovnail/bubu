// course/en-food-1.js — Less common vegetables, greens and fruit, the produce aisle and cooking (talk) for Russian and
// Chinese speakers (gr1–gr3). Everyday words (carrot, apple, lettuce …) are left out: the learners know them.
// Pictures: an emoji, or our own drawing ':name' (web/art/food.js).
export const UNITS = [
  {
    id: "gr1", field: "talk", level: "B1", icon: "🥬",
    title: {"en":"Vegetables and greens","ru":"Овощи и зелень","zh":"蔬菜和香草"},
    tip: {
      ru: "• Не считаем: asparagus, cauliflower, kale, celery, parsley, cilantro, basil. Без -s и с глаголом is.\n• Считаем: beets, artichokes, leeks, green onions.\n• Zucchini похож на огурец, но его обычно готовят.\n• Cilantro и parsley легко спутать: у кинзы листья округлые и запах резкий, у петрушки листья острые.\n• В Британии другие слова: aubergine = eggplant, courgette = zucchini, beetroot = beet, coriander = cilantro, rocket = arugula.",
      zh: "• 不可数：asparagus、cauliflower、kale、celery、parsley、cilantro、basil，不加 -s，动词用 is。\n• 可数：beets、artichokes、leeks、green onions。\n• zucchini 长得像黄瓜，但一般要做熟吃。\n• cilantro 和 parsley 容易弄混：香菜叶子圆、味道冲；欧芹叶子尖。\n• 英国说法不同：aubergine = eggplant，courgette = zucchini，beetroot = beet，coriander = cilantro，rocket = arugula。",
    },
    lessons: [
      {
        id: "gr1l1",
        title: {"en":"Not the usual vegetables","ru":"Свёкла, спаржа, артишок","zh":"甜菜、芦笋和洋蓟"},
        words: [
          ["zucchini","кабачок цукини","西葫芦",":zucchini","Похож на огурец, но кожица матовая и сухая, а хвостик толстый; обычно его готовят. Читается «зукИни», по-британски courgette.","像黄瓜，但皮不亮、不水，蒂很粗，一般做熟吃。读 /zuːˈkiːni/，英国叫 courgette。"],
          ["eggplant","баклажан","茄子","🍆","Фиолетовый, блестящий, внутри мягкий, как губка. По-британски aubergine; длинный тонкий сорт — Chinese eggplant.","紫色发亮，里面软软的像海绵。英国叫 aubergine；细长的品种叫 Chinese eggplant。"],
          ["beet","свёкла","甜菜根；红菜头",":beet","Тёмно-красный корень, который красит руки и доску. Звук долгий: beet, а короткое bit — «кусочек»; по-британски beetroot.","深红色的根，会把手和菜板染红。元音要读长：beet /biːt/，读短了就成了 bit；英国叫 beetroot。"],
          ["cauliflower","цветная капуста","菜花；白花菜",":cauliflower","По форме как брокколи, но белая и плотная. Не считается; одна штука — a head of cauliflower.","形状像西兰花，但是白色的，更紧实。不可数；一整颗是 a head of cauliflower。"],
          ["asparagus","спаржа","芦笋",":asparagus","Тонкие зелёные побеги с острым кончиком, продаются пучком. Не считается: some asparagus; один побег — a spear.","细长的绿色嫩茎，顶端尖尖的，成把卖。不可数：some asparagus；一根叫 a spear。"],
          ["artichoke","артишок","洋蓟",":artichoke","Похож на зелёную шишку. У листьев съедают мягкое основание, а потом сердцевину — artichoke heart.","样子像绿色的松果。吃叶子根部软的部分，最后吃芯：artichoke heart。"],
        ],
        sents: [
          ["I thought it was a cucumber, but it was a zucchini.","Я думал, что это огурец, но это был кабачок.|Я думала, что это огурец, но это был кабачок.","我 以为 是 黄瓜 ， 结果 是 西葫芦 。"],
          ["This eggplant soaked up all the oil.","Этот баклажан впитал всё масло.","这 个 茄子 把 油 全 吸 进去 了 。"],
          ["The beets turned my hands pink.","От свёклы у меня порозовели руки.|У меня от свёклы порозовели руки.","甜菜根 把 我 的 手 染 成 了 粉色 。"],
          ["This pizza crust is made of cauliflower.","Тесто этой пиццы сделано из цветной капусты.","这 个 披萨 饼底 是 用 菜花 做 的 。"],
          ["Do you want butter on your asparagus?","Тебе спаржу с маслом?|Положить тебе масло на спаржу?","你 的 芦笋 要 加 黄油 吗 ？"],
          ["How do you even eat an artichoke?","Как вообще едят артишок?","洋蓟 到底 怎么 吃 ？"],
        ],
        talk: [
          ["A","Why is this broccoli white?","Почему эта брокколи белая?","这 个 西兰花 怎么 是 白 的 ？"],
          ["B","Because it's cauliflower.|Because it is cauliflower.","Потому что это цветная капуста.","因为 它 是 菜花 。"],
          ["A","And these green sticks?","А эти зелёные палочки?","那 这些 绿色 的 小 棍子 呢 ？"],
          ["B","That's asparagus. Who does the shopping in this house?|That is asparagus. Who does the shopping in this house?","Это спаржа. Кто у нас вообще ходит за продуктами?","那 是 芦笋 。 咱们 家 到底 是 谁 买 菜 ？"],
        ],
        grammar: [
          ["How much ___ do you want?","asparagus",["mushrooms","beets"],"How much — с несчитаемым: asparagus. С mushrooms и beets нужно how many.","how much 接不可数名词 asparagus；mushrooms 和 beets 用 how many。"],
          ["The cauliflower ___ still in the oven.","is",["are","be"],"Cauliflower не считается, поэтому глагол is.","cauliflower 不可数，动词用 is。"],
        ],
        pick: [
          ["Похож на огурец, но кожица матовая, хвостик толстый, и вы собираетесь его пожарить.","长得像黄瓜，但皮不亮，蒂很粗，你准备拿来炒。","zucchini",["cucumber","eggplant"],"Для жарки берут zucchini, а водянистый cucumber едят сырым.","拿来炒的是 zucchini；水分多的 cucumber 一般生吃。"],
          ["Крупный, фиолетовый, блестящий, внутри бледная мякоть, как губка.","个头大，紫色发亮，里面颜色浅，像海绵。","eggplant",["zucchini","cabbage"],"Мякоть-губка и фиолетовая кожица — это eggplant.","紫皮、里面像海绵的是 eggplant。"],
          ["Тёмно-красный круглый корень. Из него варят борщ, и потом красные руки, доска и фартук.","深红色的圆根，俄式红菜汤就用它做，切完手和菜板都是红的。","beet",["tomato","pumpkin"],"Корень, который всё красит, — beet. Tomato — плод, а pumpkin оранжевая.","会把东西染红的根是 beet。tomato 是果实，pumpkin 是橙色的。"],
          ["Форма как у брокколи, но вся головка белая.","形状和西兰花一样，但整颗是白色的。","cauliflower",["broccoli","cabbage"],"Белая — cauliflower, зелёная — broccoli. Cabbage — кочан из листьев.","白的是 cauliflower，绿的是 broccoli；cabbage 是叶子包成的一颗。"],
          ["Прямые зелёные побеги с острым чешуйчатым кончиком, стоят пучком, перетянуты резинкой.","直直的绿色嫩茎，顶端尖，有小鳞片，用皮筋扎成一把。","asparagus",["peas","broccoli"],"Побеги с острым кончиком — asparagus. Peas — круглые горошины.","顶端尖尖的嫩茎是 asparagus；peas 是圆圆的豆子。"],
        ],
        fix: [
          ["How much beets did you put in this soup?","much","many","Beets можно посчитать: how many beets.","beets 可数，所以用 how many。"],
        ],
        para: [
          [["Yesterday my wife asked me to buy a zucchini.","I found a nice long one and proudly brought it home.","She looked inside the bag and started to laugh.","\"That's a cucumber,\" she said, still laughing.","So we had salad instead of fried zucchini."],"A nice long one — про zucchini из просьбы; still laughing — уже после started to laugh; So подводит итог.","a nice long one 指前面要买的 zucchini；still laughing 在 started to laugh 之后；So 引出结果。"],
        ],
      },
      {
        id: "gr1l2",
        title: {"en":"Leafy greens","ru":"Листовая зелень","zh":"绿叶菜"},
        words: [
          ["kale","кейл, листовая кудрявая капуста","羽衣甘蓝",":kale","Жёсткие кудрявые листья с толстым стеблем, который вырезают. Любимец американских смузи и салатов.","叶子又硬又卷，粗梗要去掉。美国人爱拿它打奶昔、做沙拉。"],
          ["arugula","руккола","芝麻菜",":arugula","Узкие вырезные листья с перечным вкусом, а у шпината лист целый и вкус мягкий. По-британски rocket.","叶子窄、边上有缺口，吃起来有点辣；菠菜叶子完整，味道温和。英国叫 rocket。"],
          ["bok choy","бок-чой, китайская листовая капуста","小白菜；青菜",":bok-choy","Толстые белые черешки и тёмные листья, кочана нет. Слово пришло из кантонского; маленькие — baby bok choy.","白色厚梗加深绿叶子，不包心。这个词来自粤语“白菜”；小棵的叫 baby bok choy。"],
          ["celery","сельдерей (стеблевой)","西芹；芹菜",":celery","Длинные сочные хрустящие стебли, внутри жёсткие нити. Один — a stalk of celery; ударение на первый слог.","长长的脆茎，里面有筋。一根是 a stalk of celery；重音在第一个音节 /ˈseləri/。"],
          ["leek","лук-порей","韭葱",":leek","Как огромный зелёный лук: толстая белая ножка и плоские широкие листья; обычно его варят. Звучит точно как leak — «протечка».","像特大号的葱：白色茎很粗，叶子宽而扁，一般做熟吃。发音和 leak（漏水）完全一样。"],
          ["green onion","зелёный лук","小葱；葱",":green-onion","Тонкие полые зелёные перья, внизу маленький белый кончик. То же самое — scallion; по-британски spring onion.","细长空心的绿叶，底下一小截白色。也叫 scallion；英国叫 spring onion。"],
        ],
        sents: [
          ["She hides kale in his morning smoothie.","Она прячет кейл в его утреннем смузи.|Она прячет кейл в его утренний смузи.","她 把 羽衣甘蓝 藏 在 他 早上 的 奶昔 里 。"],
          ["This arugula tastes like black pepper.","Эта руккола на вкус как чёрный перец.","这 个 芝麻菜 吃 起来 像 黑胡椒 。"],
          ["We cook bok choy with garlic every week.","Мы каждую неделю готовим бок-чой с чесноком.|Каждую неделю мы готовим бок-чой с чесноком.","我们 每 周 都 用 大蒜 炒 小白菜 。"],
          ["Celery is too loud for a meeting.","Сельдерей слишком громкий для совещания.","开会 时 吃 西芹 太 响 了 。"],
          ["I made potato leek soup for dinner.","Я приготовил на ужин картофельный суп с пореем.|Я приготовила на ужин картофельный суп с пореем.","我 晚饭 做 了 土豆 韭葱 汤 。"],
          ["Chop two green onions for the noodles.","Нарежь два пера зелёного лука для лапши.","切 两 根 小葱 放 在 面条 里 。"],
        ],
        talk: [
          ["A","Is this spinach?","Это шпинат?","这 是 菠菜 吗 ？"],
          ["B","No, it's arugula. Try a leaf.|No, it is arugula. Try a leaf.","Нет, это руккола. Попробуй листик.","不 是 ， 是 芝麻菜 。 你 尝 一 片 。"],
          ["A","Wow, it's spicy!|Wow, it is spicy!","Ого, острая!","哇 ， 有点 辣 ！"],
          ["B","See? Now you'll never mix them up.|See? Now you will never mix them up.","Видишь? Теперь ты их никогда не перепутаешь.","看 吧 ？ 这 下 你 再也 不会 弄混 了 。"],
        ],
        grammar: [
          ["This kale ___ too tough for me.","is",["are","be"],"Kale — несчитаемое слово, глагол is.","kale 不可数，动词用 is。"],
          ["I need three ___ for this recipe.","green onions",["green onion","greens onions"],"Во множественном числе меняется только onion: green onions.","复数只变 onion：green onions。"],
        ],
        pick: [
          ["Узкие вырезные листья с острым, перечным вкусом. Их часто кладут на готовую пиццу.","叶子窄、边上有缺口，带一点辣味，常撒在烤好的披萨上。","arugula",["spinach","lettuce"],"Перечный вкус — это arugula. У spinach и lettuce вкус нежный.","有胡椒辣味的是 arugula；spinach 和 lettuce 味道都很淡。"],
          ["Длинные светло-зелёные хрустящие стебли с нитями. Американцы макают их в арахисовую пасту.","长长的浅绿色脆茎，里面有筋，美国人喜欢蘸花生酱吃。","celery",["bok choy","kale"],"Сырой стебель с нитями — celery. У bok choy мягкие листья, его готовят.","生吃、有筋的脆茎是 celery；bok choy 带叶子，要做熟。"],
          ["Очень жёсткие кудрявые листья. Толстый стебель вырезают, а из листьев пекут «чипсы».","叶子很硬，边上卷卷的，粗梗要去掉，叶子可以烤成脆片。","kale",["lettuce","spinach"],"Жёсткая и кудрявая — kale. Lettuce и spinach слишком нежные.","又硬又卷的是 kale；lettuce 和 spinach 太嫩了。"],
          ["Как гигантский зелёный лук: толстая белая ножка, широкие плоские листья. Идёт в суп с картошкой.","像巨大的葱，白色的茎有几厘米粗，叶子又宽又扁，常和土豆一起煮汤。","leek",["green onion","celery"],"Толстый и с плоскими листьями — leek. Green onion тонкий, перья внутри пустые.","又粗、叶子扁平的是 leek；green onion 很细，叶子是空心的。"],
          ["Тонкие полые зелёные перья. Их сырыми режут колечками и сыплют на лапшу.","细细的空心绿叶，生着切成葱花撒在面上。","green onion",["leek","green beans"],"Для посыпки берут green onion. Leek толстый, его обычно готовят.","撒在面上的是 green onion；leek 很粗，一般做熟吃。"],
        ],
        fix: [
          ["I cut up a leak for the soup.","leak","leek","Звучит одинаково, но leak — протечка, а овощ пишется leek.","发音一样，但 leak 是漏水，蔬菜写作 leek。"],
        ],
      },
      {
        id: "gr1l3",
        title: {"en":"Fresh herbs","ru":"Свежие травы","zh":"新鲜香草"},
        words: [
          ["parsley","петрушка","欧芹",":parsley","Зубчатые острые листья, запах свежей травы; бывает flat-leaf и curly. С кинзой её путают все.","叶尖有锯齿，闻起来像青草，有平叶和卷叶两种。最容易和香菜弄混。"],
          ["cilantro","кинза","香菜",":cilantro","Листья круглее, чем у петрушки, запах резкий: одним нравится, другим кажется мылом. По-британски coriander.","叶子比欧芹圆，气味很冲，有人爱吃，有人觉得像肥皂。英国叫 coriander。"],
          ["basil","базилик","罗勒",":basil","Крупные гладкие блестящие листья со сладким запахом: песто, пицца «Маргарита». В США чаще говорят «бЕйзл».","叶子大而光滑，香味偏甜，用来做青酱和玛格丽特披萨。美国多读 /ˈbeɪzəl/。"],
          ["rosemary","розмарин","迷迭香",":rosemary","Жёсткая веточка с иголками, пахнет как ёлка. Хорош с картошкой и бараниной; пишется слитно.","硬硬的小枝，叶子像松针，闻着像圣诞树。配土豆和羊肉很香；写成一个词。"],
          ["wilted","увядший, вялый","蔫了的；枯萎的","🥀","О листьях и цветах: потеряли воду и повисли. О побитом яблоке скажут bruised.","说叶子和花：缺水，软塌塌的。碰伤的苹果要说 bruised。"],
          ["a sprig of","веточка (зелени)","一小枝（香草）","","Только о травах: a sprig of rosemary, mint, parsley. Большой пучок — a bunch of.","只用于香草：a sprig of rosemary / mint / parsley。一大把是 a bunch of。"],
        ],
        sents: [
          ["Put some parsley on the potatoes.","Посыпь картошку петрушкой.|Положи на картошку немного петрушки.","在 土豆 上 撒 点 欧芹 。"],
          ["Cilantro tastes like soap to me.","Для меня кинза на вкус как мыло.|Кинза для меня на вкус как мыло.","我 觉得 香菜 有 股 肥皂 味 。"],
          ["Our basil died after one week.","Наш базилик умер через неделю.|Наш базилик засох через неделю.","我们 的 罗勒 一 个 星期 就 死 了 。"],
          ["This rosemary smells like a Christmas tree.","Этот розмарин пахнет рождественской ёлкой.|Этот розмарин пахнет как рождественская ёлка.","这 个 迷迭香 闻 起来 像 圣诞树 。"],
          ["The lettuce looks wilted, but I'll eat it anyway.|The lettuce looks wilted, but I will eat it anyway.","Салат выглядит вялым, но я всё равно его съем.","生菜 看 起来 蔫 了 ， 不过 我 还是 会 吃 。"],
          ["Add a sprig of rosemary to the potatoes.","Добавь к картошке веточку розмарина.|Добавь веточку розмарина к картошке.","在 土豆 里 加 一 小 枝 迷迭香 。"],
        ],
        talk: [
          ["A","Did you get the cilantro?","Ты купил кинзу?","你 买 香菜 了 吗 ？"],
          ["B","Yes, here it is.","Да, вот она.","买 了 ， 在 这儿 。"],
          ["A","Honey, this is parsley.","Дорогой, это петрушка.","亲爱 的 ， 这 是 欧芹 。"],
          ["B","They're twins! It's not my fault.|They are twins! It is not my fault.","Они же близнецы! Я не виноват.","它们 是 双胞胎 ！ 这 不 怪 我 。"],
        ],
        grammar: [
          ["Add ___ parsley to the soup.","a little",["a few","many"],"Parsley не считается → a little. A few и many — только для того, что считают.","parsley 不可数，用 a little；a few 和 many 只修饰可数名词。"],
          ["These herbs look ___. Did you leave them in the car?","wilted",["wilt","wilting up"],"После look нужно прилагательное: wilted — завядшие.","look 后面用形容词 wilted（蔫了的）。"],
        ],
        pick: [
          ["Зелень для тако и супа фо. Листья округлые, запах резкий, а кому-то она кажется мылом.","做墨西哥卷饼和越南河粉用的，叶子偏圆，气味冲，有人觉得像肥皂。","cilantro",["parsley","basil"],"«Мыльный» вкус бывает у cilantro. Parsley пахнет просто свежей травой.","被说像肥皂的是 cilantro；parsley 只有淡淡的青草味。"],
          ["Очень похожа на кинзу, но листья острее, а пахнет просто свежей травой.","和香菜长得很像，但叶子更尖，只有青草味。","parsley",["cilantro","mint"],"Острые листья и спокойный запах — parsley. Mint сразу холодит язык.","叶子尖、味道淡的是 parsley；mint 一吃就觉得凉。"],
          ["Жёсткая веточка с иголками, на кухне пахнет ёлкой.","硬硬的小枝，叶子像针，厨房里一股松树味。","rosemary",["basil","parsley"],"Иголки есть только у rosemary. У basil и parsley мягкие листья.","叶子像针的是 rosemary；basil 和 parsley 的叶子是软的。"],
          ["Крупные гладкие листья: их кладут на пиццу «Маргарита» и делают из них соус песто.","叶子大而光滑，放在玛格丽特披萨上，也用来做经典青酱。","basil",["mint","rosemary"],"Классический песто — из basil. Mint кладут в чай, rosemary — к мясу и картошке.","经典青酱用 basil；mint 泡茶，rosemary 配肉和土豆。"],
          ["Листья салата потеряли воду и повисли, как тряпочка.","生菜叶子缺水，软塌塌地垂下来。","This lettuce is wilted.",["This lettuce is melted.","This lettuce is unripe."],"О вялых листьях — wilted. Melted — растаял (лёд, сыр), unripe — о незрелых плодах.","叶子蔫了是 wilted；melted 是融化（冰、奶酪），unripe 说的是没熟的果实。"],
          ["В мясо кладут одну веточку розмарина с иголками.","炖肉时放一小枝迷迭香。","a sprig of rosemary",["a slice of rosemary","a clove of rosemary"],"Маленькая веточка травы — sprig.","香草的一小枝叫 sprig。"],
        ],
        fix: [
          ["I picked some fresh mints for the tea.","mints","mint","Трава mint не считается. Mints — это мятные конфетки.","香草 mint 不可数；mints 是薄荷糖。"],
        ],
        para: [
          [["My husband wanted to surprise me with homemade tacos.","First, he drove to the store for some cilantro.","An hour later, he came back with a huge bunch of parsley.","I smiled, said nothing, and chopped it for him.","Now he thinks parsley is the secret of real tacos."],"First — начало, An hour later — возвращение, it — это parsley, Now — чем всё кончилось.","First 是开始，An hour later 他回来，it 指 parsley，Now 是最后的结果。"],
        ],
      },
    ],
  },
  {
    id: "gr2", field: "talk", level: "B1", icon: "🫐",
    title: {"en":"Fruit and berries","ru":"Фрукты и ягоды","zh":"水果和浆果"},
    tip: {
      ru: "• Lemon — жёлтый, lime — маленький и зелёный. В рецептах они не заменяют друг друга.\n• Tangerine чистится руками за секунды, orange — труднее.\n• Шкала спелости: unripe → ripe → overripe.\n• Одна большая косточка (персик, вишня, авокадо) — pit, мелкие (яблоко, арбуз) — seeds. Bone — это кость.\n• Too — «слишком» и стоит перед словом (too soft), enough — «достаточно» и стоит после (soft enough).",
      zh: "• lemon 是黄色的，lime 又小又绿，做菜时不能随便互换。\n• tangerine 用手一剥就开，orange 难剥一些。\n• 成熟度：unripe（没熟）→ ripe（熟了）→ overripe（熟过头）。\n• 一个大核（桃子、樱桃、牛油果）叫 pit，小籽（苹果、西瓜）叫 seeds；bone 是骨头。\n• too 放在形容词前（too soft），enough 放在形容词后（soft enough）。",
    },
    lessons: [
      {
        id: "gr2l1",
        title: {"en":"Berries and stone fruit","ru":"Ягоды, слива, абрикос","zh":"浆果、李子和杏"},
        words: [
          ["raspberry","малина","树莓；覆盆子",":raspberry","Мягкая, розово-красная, внутри пустая, как напёрсток. Буква p не читается: «рАзбери».","又软又红，中间是空的，像个小帽子。p 不发音：/ˈræzberi/。"],
          ["blackberry","ежевика","黑莓",":blackberry","Чёрная и блестящая, из мелких шариков, как малина, но внутри не пустая.","又黑又亮，由许多小颗粒组成，像树莓，但中间是实心的。"],
          ["cranberry","клюква","蔓越莓",":cranberry","Маленькая, красная, твёрдая и очень кислая. На День благодарения к индейке подают cranberry sauce.","又小又红又硬，特别酸。感恩节吃火鸡要配 cranberry sauce。"],
          ["apricot","абрикос","杏",":apricot","Меньше персика, оранжевый, бархатистый и не такой сочный. Говорят и «Эприкот», и «Ейприкот».","比桃子小，橙色，皮微微有绒毛，汁水少一些。/ˈæprɪkɑːt/ 和 /ˈeɪprɪkɑːt/ 都对。"],
          ["plum","слива","李子",":plum","Кожица гладкая, часто тёмно-фиолетовая, без пуха. Сушёная слива — уже другое слово: prune.","皮光滑没有毛，多是深紫色。晒干以后换了名字：prune（西梅干）。"],
          ["cantaloupe","дыня канталупа (с оранжевой мякотью)","哈密瓜（网纹甜瓜）",":cantaloupe","Бежевая корка с узором-сеткой, внутри оранжевая. Гладкая светло-зелёная дыня — honeydew.","米色的皮上有网纹，果肉是橙色。皮光滑、果肉浅绿的叫 honeydew。读 /ˈkæntəloʊp/。"],
        ],
        sents: [
          ["The raspberries got moldy in one day.","Малина заплесневела за один день.|Малина за один день заплесневела.","树莓 一 天 就 发霉 了 。"],
          ["The blackberries left stains on my white shirt.","Ежевика оставила пятна на моей белой рубашке.","黑莓 在 我 的 白 衬衫 上 留 下 了 印子 。"],
          ["We always have cranberry sauce on Thanksgiving.","На День благодарения у нас всегда клюквенный соус.|У нас на День благодарения всегда клюквенный соус.","感恩节 我们 总是 吃 蔓越莓 酱 。"],
          ["Apricots look like tiny peaches.","Абрикосы похожи на крошечные персики.","杏 看 起来 像 迷你 桃子 。"],
          ["He ate twelve plums and got a stomachache.","Он съел двенадцать слив, и у него заболел живот.","他 吃 了 十二 个 李子 ， 肚子 疼 了 。"],
          ["This cantaloupe smells sweet, so let's cut it.","Эта дыня сладко пахнет, давай её разрежем.","这 个 哈密瓜 闻 着 很 甜 ， 我们 切 了 吧 。"],
        ],
        talk: [
          ["A","Who ate all the raspberries?","Кто съел всю малину?","谁 把 树莓 都 吃 了 ？"],
          ["B","Not me. Maybe the cat.","Не я. Может, кот.","不 是 我 。 可能 是 猫 。"],
          ["A","Then why are your fingers pink?","Тогда почему у тебя розовые пальцы?","那 你 的 手指 怎么 是 粉色 的 ？"],
          ["B","Okay, the cat and I shared.","Ладно, мы с котом поделились.","好 吧 ， 我 和 猫 一起 吃 的 。"],
        ],
        grammar: [
          ["These apricots ___ from my mom's tree.","are",["is","be"],"Apricots — множественное число, поэтому are.","apricots 是复数，动词用 are。"],
          ["I ate twenty ___ in the car.","raspberries",["raspberry","raspberrys"],"После twenty нужно множественное число: raspberry → raspberries.","twenty 后面用复数：raspberry → raspberries。"],
        ],
        pick: [
          ["Мягкая красно-розовая ягода. Сорвали её — внутри пусто, можно надеть на палец.","又软又红，摘下来中间是空的，可以套在手指上。","raspberry",["strawberry","blackberry"],"Пустая внутри — raspberry. Strawberry и blackberry внутри плотные.","中间空的是 raspberry；strawberry 和 blackberry 都是实心的。"],
          ["Чёрная блестящая ягода из мелких шариков, внутри не пустая.","又黑又亮，由许多小颗粒组成，中间是实心的。","blackberry",["blueberry","raspberry"],"Чёрная из шариков — blackberry. Blueberry синяя и гладкая.","由小颗粒组成的黑色浆果是 blackberry；blueberry 是蓝色的，皮光滑。"],
          ["Маленькая, красная и очень кислая ягода. Из неё делают соус к индейке на День благодарения.","又小又红，特别酸，感恩节用它做酱配火鸡。","cranberry",["strawberry","blueberry"],"К индейке подают cranberry sauce: кислое к мясу.","配火鸡的是 cranberry sauce，酸味正好解腻。"],
          ["Оранжевый, бархатистый, размером с мячик для пинг-понга. Из него делают курагу.","橙色，皮有点绒，只有乒乓球那么大，晒干就是杏干。","apricot",["peach","plum"],"Маленький и оранжевый — apricot. Peach гораздо крупнее, а plum гладкая.","又小又橙的是 apricot；peach 大得多，plum 的皮是光滑的。"],
          ["Гладкая тёмно-фиолетовая кожица без пуха, внутри косточка. Сушёная она называется prune.","皮光滑，深紫色，没有绒毛，里面有核，晒干后叫 prune。","plum",["peach","apple"],"Prune — это сушёная plum. У peach кожица пушистая.","prune 就是晒干的 plum；peach 的皮有绒毛。"],
          ["Круглая бежевая корка с узором-сеткой, внутри сладкая оранжевая мякоть.","圆圆的，米色的皮上有一层网纹，果肉又甜又橙。","cantaloupe",["watermelon","pineapple"],"Сетка на корке — cantaloupe. У watermelon корка зелёная, у pineapple — колючая.","皮上有网纹的是 cantaloupe；watermelon 是绿皮，pineapple 带刺。"],
        ],
        fix: [
          ["We picked fresh raisins from the vine.","raisins","grapes","На лозе растёт виноград — grapes. Raisins — уже высушенный изюм.","藤上长的是葡萄 grapes；raisins 是晒干的葡萄干。"],
        ],
      },
      {
        id: "gr2l2",
        title: {"en":"Exotic fruit","ru":"Экзотические фрукты","zh":"特别的水果"},
        words: [
          ["pomegranate","гранат","石榴",":pomegranate","Твёрдая красная кожура, внутри сотни сочных красных зёрен. Читается «пОмигрэнит»; гранат-камень — другое слово, garnet.","硬硬的红皮，里面有几百颗多汁的红籽。重音在第一个音节：/ˈpɑːmɪɡrænɪt/。"],
          ["persimmon","хурма","柿子",":persimmon","Оранжевая, как гладкий помидор, с сухими листиками сверху. Плоскую Fuyu едят твёрдой, вытянутую Hachiya — только очень мягкой.","橙色，像光滑的西红柿，顶上有干叶子。扁的 Fuyu 可以脆着吃，尖的 Hachiya 要等很软才能吃。"],
          ["fig","инжир","无花果",":fig","Мягкий мешочек, внутри розовая мякоть с крошечными семечками. В США чаще встречается сушёный: dried figs.","软软的小口袋形状，里面粉红色，全是小籽。在美国更常见的是干的：dried figs。"],
          ["dragon fruit","питахайя (драконий фрукт)","火龙果",":dragon-fruit","Ярко-розовая кожура с зелёными «языками пламени», внутри белая или малиновая мякоть с чёрными точками. Вкус совсем слабый.","玫红色的皮，带绿色的“火苗”，果肉白色或紫红，满是黑点。两个词分开写：dragon fruit。"],
          ["lychee","личи","荔枝",":lychee","Тонкая пупырчатая красная скорлупка, внутри белая прозрачная мякоть и одна блестящая косточка. В США обычно «лИчи».","薄薄的红色硬皮，疙疙瘩瘩，里面白色透明，一个发亮的核。美国多读 /ˈliːtʃi/，重音在前。"],
          ["tangerine","мандарин","橘子",":tangerine","Меньше апельсина, чуть сплюснутый, чистится руками. В магазине бывает подписан mandarin или clementine; ударение на конец: «тэнджерИн».","比橙子小，有点扁，用手就能剥。超市里也常标 mandarin 或 clementine；重音在最后：/ˌtændʒəˈriːn/。"],
        ],
        sents: [
          ["After the pomegranate, our kitchen looked like a crime scene.","После граната наша кухня выглядела как место преступления.","吃 完 石榴 ， 我们 的 厨房 像 犯罪 现场 。"],
          ["That persimmon made my mouth feel dry and furry.","От этой хурмы у меня связало рот.|От той хурмы у меня связало рот.","那 个 柿子 让 我 嘴 里 又 干 又 涩 。"],
          ["We wrapped the figs in bacon.","Мы завернули инжир в бекон.","我们 用 培根 把 无花果 包 起来 。"],
          ["Dragon fruit looks wild but tastes like almost nothing.","Питахайя выглядит безумно, но вкуса почти нет.","火龙果 样子 很 夸张 ， 但是 几乎 没 什么 味道 。"],
          ["Lychees remind my wife of her childhood.","Личи напоминают моей жене о детстве.|Личи напоминают моей жене детство.","荔枝 让 我 妻子 想 起 她 的 童年 。"],
          ["Tangerines are much easier to peel than oranges.","Мандарины гораздо легче чистить, чем апельсины.","橘子 比 橙子 好 剥 多 了 。"],
        ],
        talk: [
          ["A","This thing looks like a dragon egg.","Эта штука похожа на яйцо дракона.","这 东西 看 起来 像 龙 蛋 。"],
          ["B","Close. It's called dragon fruit.|Close. It is called dragon fruit.","Почти. Это называется «драконий фрукт».","差不多 。 它 叫 火龙果 。"],
          ["A","Seven dollars? Does it breathe fire?","Семь долларов? Он что, огнём дышит?","七 美元 ？ 它 会 喷 火 吗 ？"],
          ["B","No, and it's not even that sweet.|No, and it is not even that sweet.","Нет, и он даже не особо сладкий.","不会 ， 而且 也 没有 那么 甜 。"],
        ],
        grammar: [
          ["I've never ___ dragon fruit before.","tried",["try","trying"],"I've never + третья форма глагола: tried.","I've never 后面用过去分词 tried。"],
          ["If you ___ that persimmon now, you'll be sorry.","eat",["will eat","eating"],"После if о будущем — простое настоящее, без will.","if 从句谈将来用一般现在时，不用 will。"],
        ],
        pick: [
          ["Твёрдая красная кожура, внутри сотни красных прозрачных зёрен, полных сока.","硬硬的红皮，掰开里面是几百颗透明的红籽，全是汁。","pomegranate",["persimmon","lychee"],"Сотни зёрен — pomegranate. У lychee внутри одна косточка.","里面有几百颗籽的是 pomegranate；lychee 只有一个核。"],
          ["Ярко-розовая кожура с зелёными чешуйками, внутри белая мякоть с чёрными точками, как у киви.","玫红色的皮上有绿色鳞片，果肉白色，布满小黑点。","dragon fruit",["lychee","pomegranate"],"Чешуйки, как у дракона, — dragon fruit. Lychee маленький, и точек внутри нет.","有龙鳞一样鳞片的是 dragon fruit；lychee 很小，里面没有黑点。"],
          ["Размером с орех, тонкая пупырчатая скорлупка, внутри прозрачная белая мякоть и одна блестящая коричневая косточка.","小小一颗，薄皮上全是小疙瘩，果肉白色透明，里面一个发亮的棕色核。","lychee",["fig","coconut"],"Маленький и в скорлупке — lychee. Fig мягкий, без скорлупы, coconut огромный.","小颗、带薄硬皮的是 lychee；fig 软软的没有硬皮，coconut 很大。"],
          ["Оранжевый гладкий плод, похож на помидор, сверху сухие листики. Незрелый вяжет рот.","橙色，光滑，像西红柿，顶上有干叶子，没熟的话吃了嘴里发涩。","persimmon",["tangerine","pomegranate"],"Рот вяжет persimmon. У tangerine снимают кожуру, а внутри дольки.","吃了嘴里发涩的是 persimmon；tangerine 要剥皮，里面是一瓣一瓣的。"],
          ["Небольшой, чуть сплюснутый, оранжевый. Кожура снимается руками за пару секунд.","个头小，有点扁，橙色，用手几秒钟就剥开了。","tangerine",["orange","grapefruit"],"Легко чистится tangerine. У orange и grapefruit кожура толстая и плотная.","一剥就开的是 tangerine；orange 和 grapefruit 的皮又厚又紧。"],
        ],
        fix: [
          ["My wife peel two pounds of lychees yesterday.","peel","peeled","Yesterday → прошедшее время: peeled.","yesterday 要用过去式 peeled。"],
        ],
      },
      {
        id: "gr2l3",
        title: {"en":"Ripe or not?","ru":"Спелый или нет?","zh":"熟了没有？"},
        words: [
          ["grapefruit","грейпфрут","西柚；葡萄柚",":grapefruit","Крупнее апельсина, внутри часто розовый, с горечью. К винограду (grapes) отношения не имеет.","比橙子大，果肉常是粉红色，带苦味。名字里有 grape，但和葡萄没关系。"],
          ["seedless","без косточек, без семечек","无籽的","","Seed + less = «без семян». На ценнике: seedless grapes, seedless watermelon.","seed + less =“没有籽”。价签上常见：seedless grapes, seedless watermelon。"],
          ["unripe","незрелый, неспелый","没熟的；生的","","Твёрдый, кислый или без вкуса. В разговоре чаще говорят not ripe yet.","硬、酸或者没味道。口语里更常说 not ripe yet。"],
          ["overripe","перезрелый","熟过头的","","Слишком мягкий и тёмный, но ещё не гнилой (rotten). Over- = «слишком».","太软、发黑，但还没烂（rotten）。over- 表示“过度”。"],
          ["pit","косточка (одна крупная)","果核","","Персик, вишня, слива, авокадо. Мелкие семечки — seeds; по-британски косточка — stone.","桃子、樱桃、李子、牛油果里的大核。小籽叫 seeds；英国把果核叫 stone。"],
          ["bruised","помятый, побитый (о фруктах)","碰伤的（水果）","","Тёмное мягкое пятно от удара. О человеке — «в синяках»; читается «брузд».","被碰过以后有深色软斑。说人时是“青一块紫一块”；读 /bruːzd/。"],
        ],
        sents: [
          ["This grapefruit is too bitter without sugar.","Без сахара этот грейпфрут слишком горький.|Этот грейпфрут без сахара слишком горький.","这 个 西柚 不 加 糖 太 苦 了 。"],
          ["Are these grapes seedless?","Этот виноград без косточек?","这些 葡萄 是 无籽 的 吗 ？"],
          ["Don't buy unripe strawberries, because they won't get sweeter.|Do not buy unripe strawberries, because they will not get sweeter.","Не покупай незрелую клубнику, потому что слаще она не станет.","别 买 没 熟 的 草莓 ， 因为 它们 不会 变 甜 。"],
          ["Overripe bananas make the best banana bread.","Из перезрелых бананов получается лучший банановый хлеб.|Лучший банановый хлеб получается из перезрелых бананов.","熟 过头 的 香蕉 做 香蕉 面包 最 好吃 。"],
          ["He almost broke a tooth on a cherry pit.","Он чуть не сломал зуб о вишнёвую косточку.","他 差点 被 樱桃 核 磕 掉 一 颗 牙 。"],
          ["The apples are bruised because you dropped the bag.","Яблоки побились, потому что ты уронил пакет.|Яблоки побитые, потому что ты уронил пакет.","苹果 碰伤 了 ， 因为 你 把 袋子 摔 了 。"],
        ],
        talk: [
          ["A","Why are these bananas so cheap?","Почему эти бананы такие дешёвые?","这些 香蕉 怎么 这么 便宜 ？"],
          ["B","They're overripe. Look, they're almost black.|They are overripe. Look, they are almost black.","Они перезрелые. Смотри, почти чёрные.","熟 过头 了 。 你 看 ， 都 快 黑 了 。"],
          ["A","Perfect. I'll make banana bread.|Perfect. I will make banana bread.","Отлично. Испеку банановый хлеб.","太 好 了 ， 我 来 做 香蕉 面包 。"],
          ["B","You said that last week, too.","Ты и на прошлой неделе так говорила.","你 上 周 也 是 这么 说 的 。"],
        ],
        grammar: [
          ["The pears got ___ on the way home.","bruised",["bruise","bruising"],"Got + третья форма: «оказались побитыми».","got + 过去分词，表示“被碰伤了”。"],
          ["This melon is ___ ripe; it already smells like wine.","too",["enough","such"],"Too ripe = слишком спелая. Enough стоит после прилагательного: ripe enough.","too ripe 是“太熟了”；enough 要放在后面：ripe enough。"],
        ],
        pick: [
          ["Крупнее апельсина, внутри розовый, сок с заметной горечью.","比橙子大，果肉粉红，汁带明显的苦味。","grapefruit",["tangerine","lemon"],"Большой и горьковатый — grapefruit. Tangerine маленький и сладкий.","又大又带苦味的是 grapefruit；tangerine 又小又甜。"],
          ["Манго твёрдый как камень, зелёный и кислый.","芒果硬得像石头，又绿又酸。","It's still unripe.",["It's already overripe.","It's really juicy."],"Un- = «ещё не»: unripe. Overripe — наоборот, слишком мягкий.","un- 表示“还没有”：unripe。overripe 正好相反，是软过头了。"],
          ["Банан целиком чёрный, мягкий как каша, но падать он не падал: просто пролежал две недели.","香蕉整根都黑了，软得像泥。没有人碰过它，只是放了两个星期。","It's overripe.",["It's bruised.","It's unripe."],"Пролежал слишком долго — overripe. Bruised — от удара, тёмное пятно в одном месте.","放太久是 overripe；bruised 是被碰出来的，只有一块软斑。"],
          ["Свежее яблоко упало на пол. Теперь на одном боку мягкое коричневое пятно, остальное в порядке.","新鲜的苹果掉在地上，一侧有块棕色软斑，其他地方都好好的。","It's bruised.",["It's overripe.","It's seedless."],"Пятно от удара — bruise, а яблоко — bruised. Overripe был бы мягким весь.","碰出来的软斑是 bruise，苹果就是 bruised；overripe 的话整个都会软。"],
          ["Вы не хотите выплёвывать семечки. Спросите продавца про арбуз.","你不想一直吐籽，问店员这个西瓜有没有籽。","Is this watermelon seedless?",["Is this watermelon juicy?","Is this watermelon bruised?"],"Seedless = без семечек. Juicy — сочный, bruised — побитый.","seedless 是无籽的；juicy 是多汁的，bruised 是碰伤的。"],
        ],
        fix: [
          ["Be careful, there's a big bone in that peach.","bone","pit","У персика — pit. Bone — кость у человека, рыбы или курицы.","桃核是 pit；bone 是人、鱼或鸡的骨头。"],
        ],
        para: [
          [["On Monday, I bought an avocado as hard as a rock.","I put it on the counter and started to wait.","On Tuesday and Wednesday, it was still too hard.","On Thursday, I was busy and forgot to check it.","By Friday morning, it was completely brown inside."],"Дни недели идут по порядку; на стол авокадо положили сразу после покупки, до вторника.","按星期的顺序排列；买回来以后先放在台面上，然后才是星期二。"],
        ],
      },
    ],
  },
  {
    id: "gr3", field: "talk", level: "B1", icon: "🛒",
    title: {"en":"At the market and in the kitchen","ru":"На рынке и на кухне","zh":"买菜和做菜"},
    tip: {
      ru: "• Produce (ударение на первый слог) — овощи и фрукты в магазине. Product — любой товар.\n• 1 фунт (pound, на ценнике lb) ≈ 450 г. $2.99/lb читается two ninety-nine a pound.\n• Each на ценнике = цена за штуку.\n• Для кусков есть свои слова: a clove of garlic, a stalk of celery, a head of lettuce.\n• Воду «кипятят»: boil water, не cook water.\n• Roast — в духовке, boil — в воде, steam — над водой, stir-fry — на сильном огне, помешивая.",
      zh: "• produce（名词，重音在前）指超市里的蔬菜水果；product 是任何产品。\n• 1 磅（pound，价签写 lb）≈ 450 克。$2.99/lb 读作 two ninety-nine a pound。\n• 价签上的 each = 按个卖。\n• 每种东西有自己的量词：a clove of garlic、a stalk of celery、a head of lettuce。\n• 烧水是 boil water，不说 cook water。\n• roast 用烤箱，boil 在水里煮，steam 隔水蒸，stir-fry 大火翻炒。",
    },
    lessons: [
      {
        id: "gr3l1",
        title: {"en":"Buying produce","ru":"Покупаем овощи и фрукты","zh":"买菜"},
        words: [
          ["produce","овощи и фрукты (отдел магазина)","果蔬；农产品","","Не считается. Существительное — «прОдус», глагол «производить» — «продЮс».","不可数。名词重音在前 /ˈproʊduːs/，动词“生产”重音在后 /prəˈduːs/。"],
          ["by the pound","на вес (по цене за фунт)","按磅（卖）","⚖️","Фунт ≈ 450 г. Поштучно — each: 99 cents each.","一磅约 450 克。按个卖说 each：99 cents each。",0,"set"],
          ["farmers market","фермерский рынок","农夫市集","","Обычно раз в неделю на улице, продают сами фермеры. Чаще пишут без апострофа.","一般每周一次，摆在户外，农户自己来卖。通常不写撇号。"],
          ["in season","в сезон, сезонный","当季的；正当季","","Сейчас растёт и созревает, поэтому вкусно и дёшево. Наоборот — out of season; без артикля the.","正是成熟的季节，所以又好吃又便宜。反义是 out of season；不加 the。",0,"set"],
          ["a head of","кочан, головка (чего-то)","一整颗；一头","","Целый овощ: a head of lettuce, cabbage, broccoli, garlic. Два — two heads of lettuce.","指整颗：a head of lettuce / cabbage / broccoli / garlic。两颗是 two heads of lettuce。"],
          ["a clove of","зубчик (чеснока)","一瓣（大蒜）","","Говорят почти только о чесноке. A clove без garlic — ещё и пряность гвоздика.","几乎只用于大蒜。单说 clove 还可以指香料丁香。"],
        ],
        sents: [
          ["The produce section is right by the entrance.","Отдел овощей и фруктов прямо у входа.","果蔬 区 就 在 入口 旁边 。"],
          ["They sell cherries by the pound here.","Здесь продают черешню на вес.|Черешню здесь продают на вес.","这里 的 樱桃 按 磅 卖 。"],
          ["We went to the farmers market and bought only cookies.","Мы пошли на фермерский рынок и купили только печенье.","我们 去 了 农夫 市集 ， 结果 只 买 了 饼干 。"],
          ["Peaches are in season, so they're cheap and sweet.|Peaches are in season, so they are cheap and sweet.","Сейчас сезон персиков, поэтому они дешёвые и сладкие.","桃子 正 当季 ， 所以 又 便宜 又 甜 。"],
          ["Grab a head of lettuce and some tomatoes.","Возьми кочан салата и немного помидоров.|Возьми кочан салата и помидоры.","拿 一 颗 生菜 和 几 个 西红柿 。"],
          ["The recipe calls for a clove of garlic, not ten.","По рецепту нужен один зубчик чеснока, а не десять.","菜谱 上 写 的 是 一 瓣 蒜 ， 不 是 十 瓣 。"],
        ],
        talk: [
          ["A","Excuse me, are these tomatoes organic?","Извините, эти помидоры органические?","请问 ， 这些 西红柿 是 有机 的 吗 ？"],
          ["B","Yes, and they're in season right now.|Yes, and they are in season right now.","Да, и сейчас как раз их сезон.","是 的 ， 而且 现在 正 当季 。"],
          ["A","Great. How much are they?","Отлично. Почём они?|Отлично. Сколько они стоят?","太 好 了 ， 多少 钱 ？"],
          ["B","Four dollars a pound, and the advice is free.","Четыре доллара за фунт, а совет бесплатно.","四 美元 一 磅 ， 建议 免费 。"],
        ],
        grammar: [
          ["Apples are three dollars ___ pound.","a",["the","by"],"Цена за единицу: three dollars a pound. By нужен с the: sold by the pound.","单价说 three dollars a pound；by 要和 the 一起用：sold by the pound。"],
          ["How much ___ these peaches?","are",["is","do"],"Peaches — множественное число: How much are…? С do нужен ещё глагол cost.","peaches 是复数：How much are…? 用 do 的话后面还要有 cost。"],
          ["We go to the farmers market ___ Saturday mornings.","on",["in","at"],"В конкретный день, даже если это утро, — on.","具体某一天的早上用 on。"],
          ["Add three ___ of garlic.","cloves",["clove","stalk"],"Three → множественное число: three cloves of garlic.","three 后面用复数：three cloves of garlic。"],
        ],
        pick: [
          ["В супермаркете вы ищете отдел овощей и фруктов.","在超市里，你想找卖蔬菜水果的区域。","Where is the produce section?",["Where is the product section?","Where is the production section?"],"Овощи и фрукты — produce. Product — любой товар, production — производство.","蔬菜水果是 produce；product 是任何产品，production 是生产。"],
          ["Друг спрашивает, поштучно ли здесь персики. Нет, их взвешивают на весах.","朋友问桃子是不是按个卖。不是，要放在秤上称。","They're sold by the pound.",["They're sold by the piece.","They're sold by the dozen."],"По весу — by the pound, поштучно — by the piece, дюжинами — by the dozen.","称重是 by the pound，按个是 by the piece，按打是 by the dozen。"],
          ["Июнь, клубника созрела на местных фермах. Скажите, что сейчас её время.","六月，本地农场的草莓都熟了，你想说现在正是吃草莓的季节。","Strawberries are in season.",["Strawberries are out of season.","Strawberries are seasoned."],"In season — сейчас сезон. Out of season — наоборот, seasoned — «приправленный».","in season 是正当季；out of season 相反，seasoned 是“加了调料的”。"],
          ["В рецепте чеснок, но нужен всего один маленький зубчик.","菜谱里要放蒜，但只要小小的一瓣。","a clove of garlic",["a head of garlic","a stalk of garlic"],"Зубчик — clove, вся головка — head.","一瓣是 clove，整头是 head。"],
          ["Вам нужен целый кочан салата, а не пакет с листьями.","你要买一整颗生菜，不要袋装的叶子。","a head of lettuce",["a clove of lettuce","a sprig of lettuce"],"Целый кочан — head. Clove — о чесноке, sprig — о веточке трав.","整颗用 head；clove 用于大蒜，sprig 用于香草小枝。"],
        ],
        fix: [
          ["This store sells fresh produces from local farms.","produces","produce","Produce не считается, -s не нужен.","produce 不可数，不加 -s。"],
        ],
        para: [
          [["On Saturday, we went to the farmers market for one head of lettuce.","First, we tried some free peaches and bought five pounds.","Then my husband met a man who sold homemade pies.","An hour later, we drove home with peaches and three pies.","In the kitchen, we finally remembered the lettuce."],"Цель — салат, потом First (персики) и Then (пироги). Домой едут уже с тем и другим, а на кухне вспоминают о салате.","先说目的（生菜），First 买桃子，Then 遇到卖派的人；带着两样东西回家，到了厨房才想起生菜。"],
        ],
      },
      {
        id: "gr3l2",
        title: {"en":"How to cook it","ru":"Как это приготовить","zh":"怎么做"},
        words: [
          ["a stalk of","стебель (сельдерея)","一根（芹菜）","","Одна длинная палочка: a stalk of celery. Буква l не читается: «сток».","一根长长的茎：a stalk of celery。l 不发音：/stɔːk/。"],
          ["a wedge of","долька клином","一角（楔形的一块）","","С одной стороны толстая, с другой острая: a wedge of lime, cheese, watermelon. Дольку выжимают, кружочек — украшение.","一边厚一边尖：a wedge of lime / cheese / watermelon。挤汁用 wedge，装饰用 slice。"],
          ["steam","готовить на пару","蒸","","Еда над водой, воды не касается: steamed dumplings, steamed broccoli. Steam ещё и «пар».","食物在水上面，不碰水：steamed dumplings, steamed broccoli。steam 也是“蒸汽”。"],
          ["roast","запекать в духовке (до корочки)","（用烤箱）烤","","Овощи и мясо с маслом, при высокой температуре. Хлеб и торты — bake, на решётке над огнём — grill.","蔬菜和肉抹油，高温烤到表面焦黄。烤面包、蛋糕用 bake，架在火上烤用 grill。"],
          ["stir-fry","быстро жарить, помешивая (в воке)","（大火快）炒","","Мелкие кусочки, сильный огонь, несколько минут. Прошедшее время: stir-fried.","切小块，大火，几分钟就好。过去式是 stir-fried；中国人说的“炒菜”就是它。"],
          ["drizzle","полить тонкой струйкой","淋上（细细一条）","","Масло, мёд, соус — тонкой струйкой сверху. О погоде drizzle — «моросить».","把油、蜂蜜或酱汁细细地淋在上面。说天气时 drizzle 是“下毛毛雨”。"],
        ],
        sents: [
          ["She dipped a stalk of celery in peanut butter.","Она обмакнула стебель сельдерея в арахисовую пасту.","她 拿 一 根 西芹 蘸 了 点 花生酱 。"],
          ["The tacos come with a wedge of lime.","Тако подают с долькой лайма.","塔可 会 配 一 角 青柠 。"],
          ["I usually steam broccoli in the microwave.","Обычно я готовлю брокколи на пару в микроволновке.|Я обычно готовлю брокколи на пару в микроволновке.","我 平时 用 微波炉 蒸 西兰花 。"],
          ["We roasted the carrots until they were golden brown.","Мы запекали морковь до золотистой корочки.","我们 把 胡萝卜 烤 到 金黄 。"],
          ["My wife can stir-fry anything in five minutes.","Моя жена может за пять минут пожарить в воке что угодно.","我 妻子 五 分钟 就 能 炒 好 任何 东西 。"],
          ["Drizzle some olive oil over the tomatoes.","Полей помидоры оливковым маслом.|Сбрызни помидоры оливковым маслом.","在 西红柿 上 淋 一点 橄榄油 。"],
        ],
        talk: [
          ["A","Should I boil the broccoli?","Сварить брокколи?","西兰花 要 煮 吗 ？"],
          ["B","Please don't. Roast it with some garlic.|Please do not. Roast it with some garlic.","Не надо, пожалуйста. Запеки её с чесноком.","千万 别 。 加 点 蒜 烤 一下 。"],
          ["A","For how long?","Сколько?|Как долго?","烤 多久 ？"],
          ["B","Twenty minutes. And set a timer this time.","Двадцать минут. И на этот раз поставь таймер.","二十 分钟 。 这 次 记得 定 闹钟 。"],
        ],
        grammar: [
          ["Cut the lime ___ wedges.","into",["on","at"],"Разрезать на части = cut into.","切成几块用 cut into。"],
          ["The carrots ___ in the oven right now.","are roasting",["roast","roasted"],"Right now → Present Continuous: are roasting.","right now 用现在进行时 are roasting。"],
          ["She ___ the bok choy last night.","stir-fried",["stir-fry","stir-fries"],"Last night → прошедшее время: fry → fried.","last night 用过去式：fry → fried。"],
        ],
        pick: [
          ["К тако нужен лайм: не тонкий кружок, а толстая долька-клин, которую удобно выжать.","吃塔可要配青柠，不是薄薄的圆片，而是一边厚一边尖、方便挤汁的一块。","a wedge of lime",["a slice of lime","a head of lime"],"Клин — wedge, тонкий кружок — slice.","楔形的是 wedge，薄圆片是 slice。"],
          ["Брокколи лежит в корзинке над кипящей водой и воды не касается.","西兰花放在开水上面的蒸笼里，不碰到水。","Steam the broccoli.",["Boil the broccoli.","Roast the broccoli."],"Над водой — steam, в воде — boil, в духовке — roast.","在水上面是 steam，在水里是 boil，在烤箱里是 roast。"],
          ["Мелко нарезанные овощи, горячий вок, сильный огонь. Всё время помешиваете, три минуты — и готово.","蔬菜切小，锅烧热，大火，不停翻动，三分钟出锅。","Stir-fry the vegetables.",["Roast the vegetables.","Steam the vegetables."],"Вок и быстрое помешивание — stir-fry. Roast — долго и в духовке.","热锅快速翻动是 stir-fry；roast 是在烤箱里慢慢烤。"],
          ["Сверху на блинчики нужно пустить тонкую струйку мёда.","在松饼上面细细地淋一条蜂蜜。","Drizzle some honey on top.",["Dump some honey on top.","Boil some honey on top."],"Тонкой струйкой — drizzle. Dump — вывалить всё разом.","细细地淋是 drizzle；dump 是一下子全倒上去。"],
        ],
        fix: [
          ["I need a whole head of garlics for this sauce.","garlics","garlic","Garlic не считается: считаем головки — heads of garlic.","garlic 不可数，要数的是 heads of garlic。"],
        ],
      },
    ],
  },
];
