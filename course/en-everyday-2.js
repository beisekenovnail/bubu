// course/en-everyday-2.js — everyday phrases: reactions, quarrels and comfort (gp19); people around, the phone, chances (gp20) (talk)
// Rows: words [en, ru, zh, emoji, note ru, note zh, rudeness, mark]; sents [en, ru, zh]; talk [A|B, en, ru, zh]
const w = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0];
const v = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'pv'];
const f = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'set'];
export const UNITS = [
  {
    id: 'gp19', field: 'talk', level: 'B2', icon: '💬',
    title: { en: 'Every day: reactions and feelings', ru: 'Каждый день: реакции и чувства', zh: '每天：反应和情绪' },
    tip: {
      ru: '• How come — «почему» с удивлением. Порядок слов обычный: How come you\'re here? (не are you).\n• What\'s the point OF waiting? — какой смысл ждать: после of нужен -ing.\n• I didn\'t mean to — я не нарочно. I didn\'t mean it — я сказал это не всерьёз.\n• Don\'t take it personally — не принимай на свой счёт.\n• You\'ve got this — у тебя получится (поддержка перед трудным делом).',
      zh: '• how come 是带惊讶的“为什么”，后面用陈述语序：How come you\'re here?（不说 are you）。\n• What\'s the point OF waiting? 等有什么用：of 后面用 -ing。\n• I didn\'t mean to 我不是故意的；I didn\'t mean it 我说的不是真心话。\n• Don\'t take it personally：别往心里去。\n• You\'ve got this：你能行（难事之前的鼓励）。',
    },
    lessons: [
      {
        id: 'gp19l1', title: { en: 'Quick reactions', ru: 'Быстрые реакции', zh: '快速反应' },
        words: [
          f('beats me', 'понятия не имею', '我也不知道，难倒我了', '🤷', 'Разговорный ответ на вопрос. Подлежащего нет.', '口语回答，前面不加主语。'),
          f('how come', 'как так, почему', '怎么会，为什么', '❓', 'Обычный порядок слов: How come you\'re awake?', '后面用陈述语序：How come you\'re awake?'),
          f('what\'s the point of', 'какой смысл в', '……有什么意义', '', 'Дальше -ing: What\'s the point of arguing?', '后面用 -ing：What\'s the point of arguing?'),
          f('that reminds me', 'кстати, вспомнил', '这倒提醒了我', '💡', 'Чьи-то слова напомнили о деле.', '别人的话让你想起一件事。'),
          f('I take it back', 'беру свои слова обратно', '我收回我的话', '↩️', 'Когда был неправ: You\'re not lazy, I take it back.', '说错了话时：You\'re not lazy, I take it back。'),
          f('you\'re kidding', 'да ты шутишь!', '你开玩笑吧', '😲', 'Удивление или недоверие. Сильнее — You\'ve got to be kidding me.', '惊讶或不信。更强：You\'ve got to be kidding me。'),
        ],
        sents: [
          ['Who ate the last cookie? Beats me.', 'Кто съел последнее печенье? Понятия не имею.', '谁 吃 了 最后 一 块 饼干 ？ 我 也 不 知道 。'],
          ["How come you're still awake?|How come you are still awake?", 'Как так, ты ещё не спишь?', '你 怎么 还 没 睡 ？'],
          ["What's the point of buying it if you never use it?|What is the point of buying it if you never use it?", 'Какой смысл покупать, если ты этим не пользуешься?', '你 从来 不 用 ， 买 它 有 什么 意义 ？'],
          ['That reminds me, I have to call the bank.', 'Кстати, вспомнил: мне надо позвонить в банк.', '这 倒 提醒 了 我 ， 我 得 给 银行 打 电话 。'],
          ['I said he was boring, but I take it back.', 'Я говорил, что он скучный, но беру слова обратно.', '我 说 过 他 无聊 ， 但 我 收回 这 句 话 。'],
          ["You're kidding! They got married?|You are kidding! They got married?", 'Да ты шутишь! Они поженились?', '你 开玩笑 吧 ！ 他们 结婚 了 ？'],
        ],
        talk: [
          ['A', "How come the cat is wet?|How come the cat's wet?", 'Почему кот мокрый?', '猫 怎么 湿 了 ？'],
          ['B', 'Beats me.', 'Понятия не имею.', '我 也 不 知道 。'],
          ['A', 'You are wet too.', 'Ты тоже мокрый.', '你 也 湿 了 。'],
          ['B', 'That reminds me, we need more towels.', 'Кстати, нам нужны ещё полотенца.', '这 倒 提醒 了 我 ， 我们 还 需要 几 条 毛巾 。'],
        ],
        grammar: [["How come ___ home so early?", "you're", ['are you', 'do you'], 'После how come порядок слов как в утверждении.', 'how come 后面用陈述语序。']],
        pick: [
          ['Спросили, где пульт. Вы не знаете.', '有人问遥控器在哪儿，你不知道。', 'Beats me.', ['Reminds me.', 'Takes me back.'], 'Понятия не имею — beats me.', '不知道：beats me。'],
          ['Вы назвали друга жадным, а он всем купил обед.', '你说朋友小气，结果他请了所有人吃饭。', 'I take it back.', ['I give it back.', 'I bring it up.'], 'Беру слова обратно — I take it back.', '收回我的话：I take it back。'],
        ],
        fix: [["What's the point of argue with a machine?", 'argue', 'arguing', 'После of глагол с -ing: the point of ARGUING.', 'of 后面的动词用 -ing：the point of ARGUING。']],
      },
      {
        id: 'gp19l2', title: { en: 'After a quarrel', ru: 'После ссоры', zh: '吵架之后' },
        words: [
          f('I didn\'t mean to', 'я не хотел, я не нарочно', '我不是故意的', '', 'Дальше глагол: I didn\'t mean to hurt you.', '后面接动词：I didn\'t mean to hurt you。'),
          f('it\'s not your fault', 'ты не виноват', '不是你的错', '🤗', 'Утешить того, кто винит себя.', '安慰自责的人。'),
          f('take it personally', 'принимать на свой счёт', '往心里去，觉得是针对自己', '', 'Чаще с don\'t: Don\'t take it personally.', '多用否定：Don\'t take it personally。'),
          f('leave me alone', 'оставь меня в покое', '别烦我', '🚷', 'Звучит резко. Мягче — I need some time alone.', '语气重。温和些：I need some time alone。'),
          f('I\'ve had enough', 'с меня хватит', '我受够了', '😤', 'Терпение кончилось: I\'ve had enough of this noise.', '忍不下去了：I\'ve had enough of this noise。'),
          f('get it off your chest', 'выговориться, облегчить душу', '把心里话说出来', '🫀', 'Рассказать то, что давно мучает.', '说出一直憋着的事。'),
        ],
        sents: [
          ["I didn't mean to wake you up.|I did not mean to wake you up.", 'Я не хотел тебя разбудить.', '我 不是 故意 吵醒 你 的 。'],
          ["The flight was late, so it's not your fault.|The flight was late, so it is not your fault.", 'Рейс задержали, ты не виноват.', '航班 晚点 了 ， 不是 你 的 错 。'],
          ["She is rude to everyone, so don't take it personally.|She is rude to everyone, so do not take it personally.", 'Она грубит всем, не принимай на свой счёт.', '她 对 谁 都 没 礼貌 ， 别 往 心里 去 。'],
          ['Leave me alone, I need to think.', 'Оставь меня в покое, мне нужно подумать.', '别 烦 我 ， 我 需要 想想 。'],
          ["I've had enough of his excuses.|I have had enough of his excuses.", 'С меня хватит его отговорок.', '我 受够 了 他 的 借口 。'],
          ['Tell me what happened and get it off your chest.', 'Расскажи, что случилось, облегчи душу.', '告诉 我 怎么 了 ， 把 心里话 说 出来 。'],
        ],
        talk: [
          ['A', "I've had enough! You never listen.|I have had enough! You never listen.", 'С меня хватит! Ты никогда не слушаешь.', '我 受够 了 ！ 你 从来 不 听 我 说话 。'],
          ['B', "I didn't mean to upset you.|I did not mean to upset you.", 'Я не хотел тебя расстроить.', '我 不是 故意 惹 你 不高兴 的 。'],
          ['A', 'What did I just say?', 'Что я только что сказала?', '我 刚才 说 了 什么 ？'],
          ['B', 'You said yes, we can order pizza.', 'Ты сказала: да, можно заказать пиццу.', '你 说 可以 ， 我们 能 点 披萨 。'],
        ],
        pick: [
          ['Вы случайно наступили человеку на ногу.', '你不小心踩了别人的脚。', "Sorry, I didn't mean to!", ["Sorry, I've had enough!", 'Sorry, leave me alone!'], 'Я не нарочно — I didn\'t mean to.', '不是故意的：I didn\'t mean to。'],
          ['Начальник был груб со всеми, а друг расстроился. Успокойте его.', '老板对谁都凶，朋友很难过，你安慰他。', "Don't take it personally.", ["Don't take it alone.", "Don't take it off your chest."], 'На свой счёт — take it personally.', '往心里去：take it personally。'],
        ],
        fix: [['Talk to someone you trust and get it out your chest.', 'out', 'off', 'Облегчить душу — get it OFF your chest.', '说出心里话是 get it OFF your chest。']],
      },
      {
        id: 'gp19l3', title: { en: 'Comfort and support', ru: 'Поддержать', zh: '安慰和鼓励' },
        words: [
          f('what\'s bothering you', 'что тебя беспокоит?', '你在烦什么？', '😟', 'Мягкий вопрос, когда человек грустный.', '看到别人不开心时温和地问。'),
          f('it could be worse', 'могло быть и хуже', '还不算太糟', '🌧️', 'О себе — нормально. О чужой беде может обидеть.', '说自己没问题；说别人的难处可能伤人。'),
          f('you\'ve got this', 'у тебя всё получится', '你能行', '💪', 'Перед экзаменом, выступлением, собеседованием.', '考试、演讲、面试前说。'),
          f('that\'s a relief', 'какое облегчение, гора с плеч', '真让人松口气', '😮‍💨', 'Когда плохое не случилось.', '担心的事没发生时说。'),
          f('thank goodness', 'слава богу', '谢天谢地', '🙏', 'Нейтрально, без упоминания Бога.', '中性说法，不提上帝。'),
          f('give it some time', 'дай этому время', '给点时间', '🌱', 'Не всё сразу: привыкнешь, заживёт.', '慢慢来，会习惯、会好的。'),
        ],
        sents: [
          ["You're so quiet today. What's bothering you?|You are so quiet today. What is bothering you?", 'Ты сегодня такой тихий. Что тебя беспокоит?', '你 今天 好 安静 ， 在 烦 什么 ？'],
          ['We lost one bag, but it could be worse.', 'Мы потеряли одну сумку, но могло быть и хуже.', '我们 丢 了 一 个 包 ， 但 还 不 算 太 糟 。'],
          ["Take a deep breath, you've got this.|Take a deep breath, you have got this.", 'Вдохни поглубже, у тебя всё получится.', '深呼吸 ， 你 能 行 。'],
          ["The test was negative? That's a relief.|The test was negative? That is a relief.", 'Анализ отрицательный? Какое облегчение.', '检查 是 阴性 ？ 真 让 人 松 口气 。'],
          ['Thank goodness you kept the receipt.', 'Слава богу, ты сохранил чек.', '谢天谢地 ， 你 留 着 收据 。'],
          ['A new city is hard, so give it some time.', 'В новом городе трудно, дай этому время.', '新 城市 不 容易 适应 ， 给 点 时间 吧 。'],
        ],
        talk: [
          ['A', "What's bothering you?|What is bothering you?", 'Что тебя беспокоит?', '你 在 烦 什么 ？'],
          ['B', 'I have my driving test tomorrow.', 'Завтра у меня экзамен по вождению.', '我 明天 考 驾照 。'],
          ['A', "You've got this!|You have got this!", 'У тебя всё получится!', '你 能 行 ！'],
          ['B', "You said that the last four times.|You've said that the last four times.", 'Ты так говорил прошлые четыре раза.', '前 四 次 你 也 是 这么 说 的 。'],
        ],
        pick: [
          ['Подруга сейчас выйдет на сцену и волнуется.', '朋友马上要上台，很紧张。', "You've got this!", ["You've had enough!", "You've been worse!"], 'У тебя получится — you\'ve got this.', '你能行：you\'ve got this。'],
          ['Ключи, которые вы искали час, нашлись.', '找了一个小时的钥匙终于找到了。', "That's a relief!", ["That's a bother!", "That's some time!"], 'Какое облегчение — that\'s a relief.', '松了口气：that\'s a relief。'],
        ],
        fix: [['It is only a small scratch, so it could be worst.', 'worst', 'worse', 'Сравнение: could be WORSE.', '比较级：could be WORSE。']],
      },
    ],
  },
  {
    id: 'gp20', field: 'talk', level: 'B2', icon: '🏙️',
    title: { en: 'Every day: people, phone, chances', ru: 'Каждый день: люди вокруг, телефон, решения', zh: '每天：身边的人、电话、决定' },
    tip: {
      ru: '• I\'m just looking — «я просто смотрю», вежливый ответ продавцу.\n• Cut in line — влезть без очереди. В США очередь — line, а не queue.\n• My phone is about to die — телефон сейчас сядет.\n• You\'re breaking up — связь прерывается. А We\'re breaking up — «мы расстаёмся»!\n• It\'s worth a shot — стоит попробовать. It\'s not my thing — это не моё.',
      zh: '• I\'m just looking：我只是看看，礼貌地回答店员。\n• cut in line 插队。美国说 line，不说 queue。\n• My phone is about to die 我手机快没电了。\n• You\'re breaking up 你的声音断断续续；We\'re breaking up 却是“我们要分手”！\n• It\'s worth a shot 值得一试；It\'s not my thing 不是我的菜。',
    },
    lessons: [
      {
        id: 'gp20l1', title: { en: 'In a store and in line', ru: 'В магазине и в очереди', zh: '商店里和排队时' },
        words: [
          f('I\'m just looking', 'я просто смотрю', '我只是看看', '👀', 'Ответ продавцу. Добавь thanks.', '回答店员，加上 thanks。'),
          f('a good deal', 'выгодная покупка', '很划算', '🏷️', 'Get a good deal ON a car. A good deal of — «много».', 'get a good deal ON a car。a good deal of 是“很多”。'),
          f('hold the door', 'придержать дверь', '帮忙扶着门', '🚪', 'Could you hold the door for me? И о лифте тоже.', 'Could you hold the door for me? 电梯也能说。'),
          f('cut in line', 'влезть без очереди', '插队', '😠', 'He cut in line in front of me.', 'He cut in line in front of me。'),
          v('scoot over', 'подвинуться (на сиденье)', '往旁边挪一挪', '🪑', 'Дружески, на диване или скамейке.', '在沙发、长椅上，语气随和。'),
          f('make room for', 'освободить место для', '给……腾地方', '↔️', 'Для человека или вещи: make room for the stroller.', '给人或物：make room for the stroller。'),
        ],
        sents: [
          ["I'm just looking, thanks.|I am just looking, thanks.", 'Я просто смотрю, спасибо.', '我 只是 看看 ， 谢谢 。'],
          ['She got a good deal on a used bike.', 'Она выгодно купила подержанный велосипед.', '她 买 了 辆 二手 自行车 ， 很 划算 。'],
          ['Could you hold the door for me?', 'Не придержите мне дверь?', '能 帮 我 扶 一下 门 吗 ？'],
          ['A man tried to cut in line at the airport.', 'В аэропорту мужчина пытался влезть без очереди.', '机场 里 有 个 男人 想 插队 。'],
          ['Scoot over, I want to see the screen.', 'Подвинься, я хочу видеть экран.', '往 旁边 挪挪 ， 我 想 看 屏幕 。'],
          ['We sold the desk to make room for the crib.', 'Мы продали стол, чтобы освободить место для кроватки.', '我们 卖 了 书桌 ， 给 婴儿床 腾 地方 。'],
        ],
        talk: [
          ['A', 'Can I help you find anything?', 'Помочь вам что-нибудь найти?', '需要 我 帮 您 找 什么 吗 ？'],
          ['B', "No, thanks. I'm just looking.|No, thanks. I am just looking.", 'Нет, спасибо. Я просто смотрю.', '不用 ， 谢谢 。 我 只是 看看 。'],
          ['A', 'This is the employee kitchen.', 'Это кухня для сотрудников.', '这里 是 员工 厨房 。'],
          ['B', 'It has a very good fridge.', 'Тут очень хороший холодильник.', '这儿 的 冰箱 真 不错 。'],
        ],
        pick: [
          ['Кто-то встал перед вами, хотя вы ждали дольше.', '你排了很久，有人站到你前面。', 'He cut in line.', ['He held the line.', 'He made the line.'], 'Без очереди — cut in line.', '插队：cut in line。'],
          ['Вы хотите сесть на скамейку, друг занял всю.', '你想坐长椅，朋友占满了。', 'Can you scoot over?', ['Can you cut over?', 'Can you hold over?'], 'Подвинуться — scoot over.', '挪一挪：scoot over。'],
        ],
        fix: [['Please move your bags and make a room for this lady.', 'a', '', 'Место вообще — make room, без артикля. A room — комната.', '腾地方是 make room，不加冠词；a room 是房间。']],
      },
      {
        id: 'gp20l2', title: { en: 'On the phone', ru: 'По телефону', zh: '打电话' },
        words: [
          f('my phone is about to die', 'у меня сейчас сядет телефон', '我手机快没电了', '🪫', 'Уже сел — My phone died.', '已经没电：My phone died。'),
          f('you\'re breaking up', 'тебя плохо слышно, связь рвётся', '你的声音断断续续', '📶', 'Только о связи. We\'re breaking up — мы расстаёмся.', '只说信号；We\'re breaking up 是分手。'),
          f('call you back', 'перезвонить тебе', '给你回电话', '📞', 'Местоимение в середине: call me back.', '代词放中间：call me back。'),
          f('put you on speaker', 'включить громкую связь', '开免提', '🔊', 'Предупреди собеседника: I\'m putting you on speaker.', '先告诉对方：I\'m putting you on speaker。'),
          f('get cut off', 'прерваться (о звонке)', '（电话）断了', '✂️', 'Связь оборвалась сама: We got cut off.', '信号自己断了：We got cut off。'),
          f('leave on read', 'прочитать и не ответить', '已读不回', '👁️', 'О сообщениях. Read здесь читается «рэд».', '指短信。read 读作 /red/。'),
        ],
        sents: [
          ['My phone is about to die, so talk fast.', 'У меня сейчас сядет телефон, говори быстрее.', '我 手机 快 没 电 了 ， 快 说 。'],
          ["You're breaking up. Can you go outside?|You are breaking up. Can you go outside?", 'Тебя плохо слышно. Можешь выйти на улицу?', '你 的 声音 断断续续 ， 能 到 外面 去 吗 ？'],
          ["I'm driving, so I'll call you back.|I am driving, so I will call you back.", 'Я за рулём, перезвоню тебе.', '我 在 开车 ， 等 会儿 给 你 回 电话 。'],
          ["I'll put you on speaker so Mom can hear.|I will put you on speaker so Mom can hear.", 'Включу громкую связь, чтобы мама слышала.', '我 开 免提 ， 让 妈妈 也 能 听见 。'],
          ['We got cut off in the tunnel.', 'В туннеле связь прервалась.', '在 隧道 里 电话 断 了 。'],
          ['He left me on read for two days.', 'Он прочитал и два дня не отвечал.', '他 已 读 不 回 两 天 了 。'],
        ],
        talk: [
          ['A', 'Are we breaking up?', 'Мы расстаёмся?', '我们 要 分手 吗 ？'],
          ['B', 'What? No! You are breaking up.', 'Что? Нет! Это связь прерывается.', '什么 ？ 不是 ！ 是 你 的 声音 断断续续 。'],
          ['A', 'So it is my fault?', 'Значит, я виноват?', '所以 是 我 的 错 ？'],
          ['B', "I'll call you back.|I will call you back.", 'Я тебе перезвоню.', '我 给 你 回 电话 。'],
        ],
        pick: [
          ['Слышно только куски слов собеседника.', '只能听到对方的只言片语。', "You're breaking up.", ["You're cutting in.", "You're on speaker."], 'Связь рвётся — you\'re breaking up.', '断断续续：you\'re breaking up。'],
          ['Вы на совещании, пообещайте позвонить позже.', '你在开会，答应待会儿打过去。', "I'll call you back.", ["I'll call back you.", "I'll cut you off."], 'Местоимение в середине: call YOU back.', '代词放中间：call YOU back。'],
        ],
        fix: [['Wait, let me put you in speaker so everyone can hear.', 'in', 'on', 'Громкая связь — put ON speaker.', '开免提是 put ON speaker。']],
      },
      {
        id: 'gp20l3', title: { en: 'Try it or not', ru: 'Пробовать или нет', zh: '试还是不试' },
        words: [
          f('go for it', 'давай, действуй!', '去吧，大胆去做', '🚀', 'Подбодрить: If you want that job, go for it!', '鼓励：If you want that job, go for it!'),
          f('be worth a shot', 'стоить попытки', '值得一试', '🎯', 'Может не выйти, но попробуем.', '不一定成功，但可以试试。'),
          f('not my thing', 'не моё, не по мне', '不是我的菜', '🙃', 'Вежливее, чем I hate it: Opera isn\'t my thing.', '比 I hate it 客气：Opera isn\'t my thing。'),
          f('a close call', 'едва пронесло, чуть не случилось', '好险，差一点', '😅', 'Опасность была рядом: That was a close call!', '差点出事：That was a close call!'),
          f('whatever works for you', 'как тебе удобно', '你方便就行', '👌', 'Дружелюбно. А одно Whatever звучит грубо.', '友好；单说 whatever 很不客气。'),
          f('it\'s not worth it', 'оно того не стоит', '不值得', '🙅', 'О споре, риске, цене. После worth — -ing: worth fixing.', '说争吵、风险、价钱。worth 后用 -ing：worth fixing。'),
        ],
        sents: [
          ['If you like her, go for it.', 'Если она тебе нравится, действуй.', '你 喜欢 她 就 去 追 吧 。'],
          ['The store may be closed, but it is worth a shot.', 'Магазин, может, закрыт, но стоит попробовать.', '商店 可能 关门 了 ， 但 值得 一 试 。'],
          ["Horror movies are not my thing.|Horror movies aren't my thing.", 'Фильмы ужасов — это не моё.', '恐怖片 不是 我 的 菜 。'],
          ['The truck stopped just in time. That was a close call.', 'Грузовик остановился в последний момент. Чуть не случилась беда.', '卡车 及时 停住 了 ， 好 险 。'],
          ['Today or tomorrow, whatever works for you.', 'Сегодня или завтра, как тебе удобно.', '今天 还是 明天 ， 你 方便 就 行 。'],
          ["Don't argue with him, it's not worth it.|Do not argue with him, it is not worth it.", 'Не спорь с ним, оно того не стоит.', '别 跟 他 吵 ， 不 值得 。'],
        ],
        talk: [
          ['A', 'Should I cut my own hair?', 'Может, мне самому подстричься?', '我 要不要 自己 剪 头发 ？'],
          ['B', 'Go for it!', 'Давай!', '剪 吧 ！'],
          ['A', 'Really? What if it looks bad?', 'Правда? А если получится плохо?', '真的 ？ 要是 难看 呢 ？'],
          ['B', 'You have six hats.', 'У тебя шесть шапок.', '你 有 六 顶 帽子 。'],
        ],
        pick: [
          ['Чашка упала со стола, но вы поймали её у самого пола.', '杯子掉下来，你在落地前接住了。', 'That was a close call!', ['That was a call back!', 'That was not my thing!'], 'Едва пронесло — a close call.', '好险：a close call。'],
          ['Вас зовут на йогу, но она вам не нравится.', '朋友约你练瑜伽，你不喜欢。', "Yoga isn't my thing.", ["Yoga isn't my call.", "Yoga isn't my shot."], 'Не моё — not my thing.', '不是我的菜：not my thing。'],
        ],
        fix: [['It may not work, but asking for a discount is worth of a shot.', 'of', '', 'После worth сразу предмет, без of.', 'worth 后面直接跟名词，不加 of。']],
      },
    ],
  },
];
