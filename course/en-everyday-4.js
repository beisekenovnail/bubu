// course/en-everyday-4.js — everyday phrases: money, series, online (gp24); guests, cooking, weather (gp25) (talk)
// Rows: words [en, ru, zh, emoji, note ru, note zh, rudeness, mark]; sents [en, ru, zh]; talk [A|B, en, ru, zh]
const w = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0];
const v = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'pv'];
const f = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'set'];
export const UNITS = [
  {
    id: 'gp24', field: 'talk', level: 'B2', icon: '🍿',
    title: { en: 'Every day: money, series, messages', ru: 'Каждый день: деньги, сериалы, переписка', zh: '每天：花钱、追剧、发消息' },
    tip: {
      ru: '• My treat — я угощаю (платит друг). On the house — за счёт заведения.\n• It\'s a steal — очень дёшево, почти даром, а не «кража».\n• Pay you back — вернуть долг: I\'ll pay you back on Friday.\n• Overrated — перехвалили, underrated — недооценили.\n• Hooked ON a show — подсел на сериал.',
      zh: '• My treat 我请客（朋友付钱）；on the house 店家免费送。\n• It\'s a steal：便宜得像白捡，不是“偷”。\n• pay you back 还你钱：I\'ll pay you back on Friday。\n• overrated 名过其实，underrated 被低估。\n• hooked ON a show：追剧上瘾。',
    },
    lessons: [
      {
        id: 'gp24l1', title: { en: 'Who pays?', ru: 'Кто платит?', zh: '谁付钱？' },
        words: [
          f('my treat', 'я угощаю', '我请客', '💳', 'Put your wallet away, it\'s my treat.', 'Put your wallet away, it\'s my treat。'),
          f('pay you back', 'вернуть тебе деньги', '还你钱', '💵', 'Человек в середине: pay HIM back.', '人放中间：pay HIM back。'),
          f('on the house', 'за счёт заведения', '店家请客，免费', '🎁', 'Бесплатно от кафе или бара.', '餐厅、酒吧免费送的。'),
          f('a steal', 'почти даром, очень выгодно', '便宜得像白捡', '🤑', 'At $20, those boots were a steal.', 'At $20, those boots were a steal。'),
          f('treat yourself', 'побаловать себя', '犒劳自己', '🧁', 'Купить себе приятное: Go on, treat yourself!', '给自己买点好的：Go on, treat yourself!'),
          f('money is tight', 'с деньгами туго', '手头紧', '👛', 'Things are tight this month — то же самое.', '也说 things are tight this month。'),
        ],
        sents: [
          ['Order anything you want, it is my treat.', 'Заказывай что хочешь, я угощаю.', '想 吃 什么 就 点 ， 我 请客 。'],
          ["Can I borrow ten dollars? I'll pay you back tomorrow.|Can I borrow ten dollars? I will pay you back tomorrow.", 'Можно занять десять долларов? Верну завтра.', '能 借 我 十 美元 吗 ？ 明天 还 你 。'],
          ['The waiter said dessert was on the house.', 'Официант сказал, что десерт за счёт заведения.', '服务员 说 甜点 是 店里 送 的 。'],
          ['Forty dollars for that coat is a steal.', 'Сорок долларов за такое пальто — почти даром.', '那 件 大衣 四十 美元 ， 简直 是 白捡 。'],
          ['You passed the exam, so treat yourself.', 'Ты сдал экзамен, побалуй себя.', '你 考试 过 了 ， 犒劳 一下 自己 吧 。'],
          ['Money is tight, so we cook at home.', 'С деньгами туго, поэтому мы готовим дома.', '手头 紧 ， 所以 我们 在 家 做饭 。'],
        ],
        talk: [
          ['A', 'Lunch is my treat.', 'Обед за мой счёт.', '午饭 我 请客 。'],
          ['B', 'Really? Thank you!', 'Правда? Спасибо!', '真的 ？ 谢谢 ！'],
          ['A', 'I forgot my wallet. Can you pay?', 'Я забыл кошелёк. Заплатишь?', '我 忘 带 钱包 了 ， 你 能 付 吗 ？'],
          ['B', 'You already owe me for last week\'s treat.', 'Ты мне ещё за прошлое угощение должен.', '上周 你 请 的 那 顿 ， 钱 还 没 还 我 呢 。'],
        ],
        pick: [
          ['Вы хотите заплатить за друга в кафе.', '你想替朋友付饭钱。', "It's my treat.", ["It's my steal.", "It's my house."], 'Я угощаю — my treat.', '我请客：my treat。'],
          ['Хорошая куртка стоит всего десять долларов.', '一件好外套只要十美元。', "That's a steal!", ["That's tight!", "That's stolen!"], 'Почти даром — a steal.', '白捡：a steal。'],
        ],
        fix: [['The chef knows my uncle, so our coffee was in the house.', 'in', 'on', 'За счёт заведения — ON the house.', '店家免费送是 ON the house。']],
      },
      {
        id: 'gp24l2', title: { en: 'Series and books', ru: 'Сериалы и книги', zh: '电视剧和书' },
        words: [
          w('binge-watch', 'смотреть сериал запоем', '一口气刷剧', '📺', 'Binge — перебор: binge-eat, binge-watch.', 'binge 是过量：binge-eat, binge-watch。'),
          f('no spoilers', 'только без спойлеров', '别剧透', '🙉', 'Spoil the ending — рассказать, чем кончилось.', 'spoil the ending：把结局说出来。'),
          w('overrated', 'переоценённый', '名过其实的', '👎', 'О фильме, ресторане, городе.', '说电影、餐厅、城市。'),
          w('underrated', 'недооценённый', '被低估的', '💎', 'Хорошее, но о нём мало говорят.', '很好，但很少人提。'),
          f('be hooked on', 'подсесть на', '迷上，上瘾', '🪝', 'После первой серии: I\'m hooked!', '看完第一集就说：I\'m hooked!'),
          f('can\'t put it down', 'не могу оторваться (от книги)', '（书）放不下', '📖', 'Только о том, что держат в руках: книга, игра.', '说拿在手里的东西：书、游戏机。'),
        ],
        sents: [
          ['We binge-watched the whole season on Sunday.', 'В воскресенье мы посмотрели весь сезон запоем.', '星期天 我们 一口气 刷完 了 整 季 。'],
          ["No spoilers, please, I'm on episode two.|No spoilers, please, I am on episode two.", 'Только без спойлеров, я на второй серии.', '别 剧透 ， 我 才 看到 第二 集 。'],
          ['I think that restaurant is overrated.', 'По-моему, этот ресторан переоценён.', '我 觉得 那 家 餐厅 名过其实 。'],
          ['She is the most underrated singer in the country.', 'Она самая недооценённая певица в стране.', '她 是 全国 最 被 低估 的 歌手 。'],
          ['My mom is hooked on Korean dramas.', 'Мама подсела на корейские сериалы.', '我 妈 迷上 了 韩剧 。'],
          ["The book is so good I can't put it down.|The book is so good I cannot put it down.", 'Книга такая хорошая, что не могу оторваться.', '这 本 书 太 好看 了 ， 我 放 不 下 。'],
        ],
        talk: [
          ['A', 'I started that detective show.', 'Я начал смотреть тот детектив.', '我 开始 看 那 部 侦探剧 了 。'],
          ['B', 'Great! The butler is so good in it.', 'Здорово! Дворецкий там отличный.', '太 好 了 ！ 里面 那个 管家 演 得 真 好 。'],
          ['A', 'No spoilers!', 'Без спойлеров!', '别 剧透 ！'],
          ['B', 'I said nothing about the knife.', 'Я ничего не сказал про нож.', '我 可 没 说 刀 的 事 。'],
        ],
        pick: [
          ['Все хвалят фильм, а вам он показался слабым.', '大家都夸这部电影，你觉得一般。', "It's overrated.", ["It's underrated.", "It's overrating."], 'Перехвалили — overrated.', '名过其实：overrated。'],
          ['Вы посмотрели десять серий за один день.', '你一天看了十集。', 'I binge-watched it.', ['I hooked it on.', 'I put it down.'], 'Смотреть запоем — binge-watch.', '一口气刷剧：binge-watch。'],
        ],
        fix: [['After one episode, my husband was hooked at the show.', 'at', 'on', 'Подсесть на что-то — hooked ON.', '迷上某物是 hooked ON。']],
      },
      {
        id: 'gp24l3', title: { en: 'Messages and the internet', ru: 'Переписка и интернет', zh: '消息和网络' },
        words: [
          w('typo', 'опечатка', '打错的字', '⌨️', 'Sorry, typo! — пишут сразу после ошибки.', '打错后马上补一句：Sorry, typo!'),
          w('autocorrect', 'автозамена', '自动更正', '🤖', 'Часто во всём виноватый: Stupid autocorrect!', '常被怪罪：Stupid autocorrect!'),
          f('group chat', 'групповой чат', '群聊', '💬', 'Add me to the group chat.', 'Add me to the group chat。'),
          v('scroll through', 'листать, пролистывать', '（在手机上）滑着看', '📱', 'Scroll through photos, news, comments.', 'scroll through photos, news, comments。'),
          f('unsubscribe from', 'отписаться от', '取消订阅', '✋', 'От рассылки или канала. Подписаться — subscribe TO.', '取消邮件或频道；订阅是 subscribe TO。'),
          f('the Wi-Fi is down', 'вай-фай не работает', '无线网断了', '🛜', 'Down — не работает: сайт, система, интернет.', 'down 是出故障：网站、系统、网络。'),
        ],
        sents: [
          ['I found a typo in the first line of my resume.', 'Я нашёл опечатку в первой строке своего резюме.', '我 在 简历 第一 行 发现 了 一 个 错字 。'],
          ['Autocorrect changed your name to Banana.', 'Автозамена изменила твоё имя на «Банан».', '自动 更正 把 你 的 名字 改成 了 香蕉 。'],
          ['Who left the group chat?', 'Кто вышел из группового чата?', '谁 退出 了 群聊 ？'],
          ['I scrolled through my old photos all evening.', 'Я весь вечер листал старые фотографии.', '我 一 晚上 都 在 翻看 以前 的 照片 。'],
          ['How do I unsubscribe from these emails?', 'Как мне отписаться от этих писем?', '我 怎么 取消 订阅 这些 邮件 ？'],
          ['The Wi-Fi is down, so we are playing cards.', 'Вай-фай не работает, поэтому мы играем в карты.', '无线网 断 了 ， 所以 我们 在 打牌 。'],
        ],
        talk: [
          ['A', 'You wrote "I hate you" in the group chat.', 'Ты написал в общий чат «I hate you».', '你 在 群聊 里 写 了 “ 我 恨 你 ” 。'],
          ['B', 'It was autocorrect! I meant "I ate, you?"', 'Это автозамена! Я хотел написать «I ate, you?»', '是 自动 更正 ！ 我 想 说 “ 我 吃 了 ， 你 呢 ？ ”'],
          ['A', 'Your boss is in that chat.', 'В этом чате твой начальник.', '你 老板 也 在 群 里 。'],
          ['B', 'Tell them the Wi-Fi is down.', 'Скажи им, что вай-фай не работает.', '告诉 他们 无线网 断 了 。'],
        ],
        pick: [
          ['Вы нажали не ту букву в сообщении.', '你发消息时按错了一个字母。', 'Sorry, that was a typo.', ['Sorry, that was a scroll.', 'Sorry, that was a chat.'], 'Опечатка — a typo.', '打错字：a typo。'],
          ['Интернет в кафе не работает.', '咖啡馆的网络用不了。', 'The Wi-Fi is down.', ['The Wi-Fi is under.', 'The Wi-Fi is off work.'], 'Не работает — is down.', '出故障：is down。'],
        ],
        fix: [['I get ten ads a day, so I will unsubscribe of that list.', 'of', 'from', 'Отписаться от — unsubscribe FROM.', '取消订阅是 unsubscribe FROM。']],
      },
    ],
  },
  {
    id: 'gp25', field: 'talk', level: 'B2', icon: '🌦️',
    title: { en: 'Every day: guests, cooking, weather', ru: 'Каждый день: гости, кухня, погода', zh: '每天：做客、做饭、天气' },
    tip: {
      ru: '• Make yourself at home — чувствуй себя как дома (не feel yourself!).\n• Thanks for having me — «спасибо, что пригласили», говорят уходя.\n• From scratch — с нуля: и торт, и проект.\n• Have seconds — взять добавку. Portion — порция.\n• It looks like rain — похоже, будет дождь. The rain let up — дождь стих.',
      zh: '• Make yourself at home：别客气，当自己家（不说 feel yourself！）。\n• Thanks for having me：离开时说，“谢谢招待”。\n• from scratch：从头做起，蛋糕和项目都能用。\n• have seconds 再添一份；portion 一份的量。\n• It looks like rain 好像要下雨；The rain let up 雨小了。',
    },
    lessons: [
      {
        id: 'gp25l1', title: { en: 'Visiting', ru: 'В гостях', zh: '去做客' },
        words: [
          f('make yourself at home', 'чувствуй себя как дома', '别客气，当自己家', '🏠', 'Не feel yourself — это неприлично!', '别说 feel yourself，那不雅！'),
          f('come on in', 'проходи, заходи', '快进来', '🚪', 'Теплее, чем просто Come in.', '比 Come in 更热情。'),
          f('take your shoes off', 'разуться', '脱鞋', '👞', 'Гость спрашивает: Should I take my shoes off?', '客人问：Should I take my shoes off?'),
          f('overstay your welcome', 'засидеться в гостях', '待得太久，惹人烦', '🕰️', 'Уйти позже, чем хозяевам удобно.', '待到主人不方便了还没走。'),
          f('thanks for having me', 'спасибо, что пригласили', '谢谢你的招待', '💐', 'Говорят, когда уходят. Вдвоём — thanks for having US.', '离开时说；两个人说 thanks for having US。'),
          w('housewarming', 'новоселье', '乔迁聚会', '🔑', 'A housewarming party, a housewarming gift.', 'a housewarming party, a housewarming gift。'),
        ],
        sents: [
          ['Make yourself at home, the kitchen is over there.', 'Чувствуй себя как дома, кухня вон там.', '当 自己 家 ， 厨房 在 那边 。'],
          ['Come on in, dinner is almost ready.', 'Проходи, ужин почти готов.', '快 进来 ， 晚饭 马上 好 了 。'],
          ['Do you want me to take my shoes off?', 'Мне разуться?', '要 我 脱鞋 吗 ？'],
          ["It's late, and I don't want to overstay my welcome.|It is late, and I do not want to overstay my welcome.", 'Уже поздно, не хочу засиживаться.', '很 晚 了 ， 我 不想 打扰 太 久 。'],
          ['Thanks for having us, the food was great.', 'Спасибо, что пригласили, всё было очень вкусно.', '谢谢 你们 的 招待 ， 菜 很 好吃 。'],
          ['They gave us a plant at our housewarming.', 'На новоселье нам подарили цветок.', '乔迁 聚会 上 他们 送 了 我们 一 盆 植物 。'],
        ],
        talk: [
          ['A', 'Come on in! Make yourself at home.', 'Проходи! Чувствуй себя как дома.', '快 进来 ！ 当 自己 家 。'],
          ['B', 'Thanks. Where is your washing machine?', 'Спасибо. Где у вас стиральная машина?', '谢谢 ， 你家 洗衣机 在 哪儿 ？'],
          ['A', 'Why?', 'Зачем?', '干吗 ？'],
          ['B', 'At home I do laundry on Sundays.', 'Дома я по воскресеньям стираю.', '我 在 家 都 是 星期天 洗 衣服 。'],
        ],
        pick: [
          ['Вы уходите из гостей.', '你做完客要走了。', 'Thanks for having me!', ['Thanks for owning me!', 'Thanks for taking me off!'], 'Спасибо, что пригласили — thanks for having me.', '谢谢招待：thanks for having me。'],
          ['К вам пришёл гость и стесняется.', '客人来了，有点拘束。', 'Make yourself at home.', ['Feel yourself at home.', 'Do yourself a house.'], 'Как дома — make yourself at home.', '当自己家：make yourself at home。'],
        ],
        fix: [['Please sit down and make you at home while I get some tea.', 'you', 'yourself', 'Нужно возвратное слово: make YOURSELF at home.', '要用反身代词：make YOURSELF at home。']],
      },
      {
        id: 'gp25l2', title: { en: 'Cooking and dinner', ru: 'Готовим и ужинаем', zh: '做饭和吃饭' },
        words: [
          f('from scratch', 'с нуля, из простых продуктов', '从头做起', '🥣', 'Торт не из смеси, а из муки и яиц. И проект — start from scratch.', '不用现成材料；做项目也说 start from scratch。'),
          f('set the table', 'накрыть на стол', '摆餐具', '🍴', 'Убрать со стола — clear the table.', '收桌子是 clear the table。'),
          f('have seconds', 'взять добавку', '再添一份', '🍲', 'Seconds — вторая порция, всегда с -s.', 'seconds 是第二份，总带 -s。'),
          w('portion', 'порция', '一份（的量）', '🍛', 'American portions are huge — порции огромные.', 'American portions are huge：美国的分量很大。'),
          w('overcook', 'переварить, пережарить', '煮（煎）过头', '🔥', 'Недоварить — undercook.', '没熟是 undercook。'),
          f('call it a night', 'закончить на сегодня (вечером)', '今晚就到这儿吧', '🌙', 'Вечером после гостей или работы. Днём — call it a day.', '晚上聚会或工作结束时说；白天说 call it a day。'),
        ],
        sents: [
          ['She baked the cake from scratch.', 'Она испекла торт сама, с нуля.', '这个 蛋糕 是 她 从头 自己 做 的 。'],
          ['Can you set the table for six?', 'Накроешь на шестерых?', '你 能 摆 六 个 人 的 餐具 吗 ？'],
          ['The rice was so good that I had seconds.', 'Рис был такой вкусный, что я взял добавку.', '米饭 太 好吃 了 ， 我 又 添 了 一 份 。'],
          ['One portion here is enough for two people.', 'Одной порции здесь хватит на двоих.', '这儿 的 一 份 够 两 个 人 吃 。'],
          ['I overcooked the fish, and now it is dry.', 'Я пережарил рыбу, и теперь она сухая.', '我 把 鱼 煎 过头 了 ， 现在 很 干 。'],
          ["It's almost midnight, so let's call it a night.|It is almost midnight, so let us call it a night.", 'Почти полночь, давайте на сегодня закончим.', '快 半夜 了 ， 今晚 就 到 这儿 吧 。'],
        ],
        talk: [
          ['A', 'Did you make this soup from scratch?', 'Ты сам сварил этот суп, с нуля?', '这 汤 是 你 从头 自己 做 的 吗 ？'],
          ['B', 'Yes. Do you want seconds?', 'Да. Хочешь добавки?', '是 啊 ， 要 再 添 一点 吗 ？'],
          ['A', "There's a price tag in my soup.|There is a price tag in my soup.", 'У меня в супе ценник.', '我 的 汤 里 有 张 价签 。'],
          ['B', "Let's call it a night.|Let us call it a night.", 'Давай на сегодня закончим.', '今晚 就 到 这儿 吧 。'],
        ],
        pick: [
          ['Ужин готов, на столе ещё нет тарелок.', '饭好了，桌上还没有盘子。', 'Can you set the table?', ['Can you cover the table?', 'Can you call the table?'], 'Накрыть на стол — set the table.', '摆餐具：set the table。'],
          ['Гости засиделись, пора расходиться.', '客人坐了很久，该散了。', "Let's call it a night.", ["Let's have seconds of night.", "Let's set the night."], 'На сегодня хватит — call it a night.', '今晚到此为止：call it a night。'],
        ],
        fix: [['The computer crashed, so I had to write the report from a scratch.', 'a', '', 'Без артикля: from scratch.', '不加冠词：from scratch。']],
      },
      {
        id: 'gp25l3', title: { en: 'Weather small talk', ru: 'О погоде', zh: '聊天气' },
        words: [
          f('a heat wave', 'сильная жара (несколько дней)', '热浪，连日高温', '🥵', 'Наоборот — a cold snap.', '反义：a cold snap。'),
          v('cool down', 'похолодать; остыть', '变凉；凉下来', '🌬️', 'О погоде, супе и о человеке после ссоры.', '说天气、汤，也说吵架后的人。'),
          v('let up', 'стихать (о дожде)', '（雨）变小，停', '🌦️', 'The rain finally let up. О давлении — ослабнуть.', 'The rain finally let up。也指压力减轻。'),
          f('get a sunburn', 'обгореть на солнце', '晒伤', '🏖️', 'Загар — a tan, ожог — a sunburn.', '晒黑是 a tan，晒伤是 a sunburn。'),
          f('it looks like rain', 'похоже, будет дождь', '好像要下雨', '☁️', 'Rain здесь существительное. Можно и It looks like it\'s going to rain.', 'rain 是名词；也说 It looks like it\'s going to rain。'),
          f('it gets dark', 'темнеет', '天黑', '🌆', 'It gets dark early in winter. Светает — it gets light.', 'It gets dark early in winter。天亮是 it gets light。'),
        ],
        sents: [
          ['The power went out during the heat wave.', 'Во время жары отключилось электричество.', '热浪 期间 停电 了 。'],
          ['It finally cooled down after sunset.', 'После заката наконец похолодало.', '太阳 下山 后 终于 凉快 了 。'],
          ["Let's wait until the rain lets up.|Let us wait until the rain lets up.", 'Давай подождём, пока дождь стихнет.', '我们 等 雨 小 一点 再 走 吧 。'],
          ['He got a sunburn on the first day of vacation.', 'Он обгорел в первый же день отпуска.', '假期 第一 天 他 就 晒伤 了 。'],
          ['It looks like rain, so take an umbrella.', 'Похоже, будет дождь, возьми зонт.', '好像 要 下雨 ， 带 把 伞 吧 。'],
          ['We should be home before it gets dark.', 'Нам надо быть дома до темноты.', '我们 应该 在 天黑 前 到家 。'],
        ],
        talk: [
          ['A', 'It looks like rain.', 'Похоже, будет дождь.', '好像 要 下雨 。'],
          ['B', 'The forecast says sun.', 'Прогноз обещает солнце.', '预报 说 是 晴天 。'],
          ['A', 'I just washed the car.', 'Я только что помыл машину.', '我 刚 洗 了 车 。'],
          ['B', "Then it's definitely going to rain.|Then it is definitely going to rain.", 'Тогда точно пойдёт дождь.', '那 肯定 会 下雨 了 。'],
        ],
        grammar: [['It looks ___ rain today.', 'like', ['as', 'for'], 'Перед существительным — looks LIKE.', '名词前用 looks LIKE。']],
        pick: [
          ['Льёт сильно, вы ждёте под крышей.', '雨很大，你在屋檐下等。', "Let's wait until it lets up.", ["Let's wait until it lets out.", "Let's wait until it gets a sunburn."], 'Стихнуть — let up.', '雨变小：let up。'],
          ['Неделю стоит сорок градусов.', '连续一周四十度。', "It's a heat wave.", ["It's a hot snap.", "It's a warm cool down."], 'Дни сильной жары — a heat wave.', '连日高温：a heat wave。'],
        ],
        fix: [['In December it makes dark before I leave the office.', 'makes', 'gets', 'Темнеет — it GETS dark.', '天黑是 it GETS dark。']],
      },
    ],
  },
];
