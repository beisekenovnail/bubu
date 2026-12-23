// course/en-everyday-3.js — everyday phrases: meeting people and opinions (gp21), understanding, work, road (gp22), health, children, couple (gp23) (talk)
// Rows: words [en, ru, zh, emoji, note ru, note zh, rudeness, mark]; sents [en, ru, zh]; talk [A|B, en, ru, zh]
const w = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0];
const v = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'pv'];
const f = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'set'];
export const UNITS = [
  {
    id: 'gp21', field: 'talk', level: 'B2', icon: '👋',
    title: { en: 'Every day: meeting and chatting', ru: 'Каждый день: встретились и болтаем', zh: '每天：见面聊天' },
    tip: {
      ru: '• Знакомому говорят Good to see you, а при первой встрече — Nice to meet you.\n• Can\'t complain — «не жалуюсь», то есть всё хорошо.\n• I\'ll let you go — вежливый способ закончить разговор: «не буду задерживать».\n• No kidding — и «да ладно!», и «ещё бы»: решает интонация.\n• For what it\'s worth — «может, это и неважно, но…», перед мнением или утешением.',
      zh: '• 见熟人说 Good to see you，第一次见面说 Nice to meet you。\n• Can\'t complain：没什么可抱怨的，就是“挺好”。\n• I\'ll let you go：礼貌结束谈话，“不耽误你了”。\n• No kidding：可以是“真的吗！”，也可以是“可不是嘛”，看语气。\n• For what it\'s worth：“不知有没有用，不过……”，放在意见或安慰前面。',
    },
    lessons: [
      {
        id: 'gp21l1', title: { en: 'Running into a friend', ru: 'Встретили знакомого', zh: '碰到熟人' },
        words: [
          f('good to see you', 'рад тебя видеть', '见到你真好', '🤗', 'Тому, кого уже знаешь. Незнакомому — Nice to meet you.', '对认识的人说；初次见面说 Nice to meet you。'),
          f('same old, same old', 'всё по-старому', '老样子', '🔁', 'Ответ на How are things?', '回答 How are things?'),
          f('can\'t complain', 'не жалуюсь', '还不错，没什么可抱怨的', '🙂', 'I can\'t complain; I часто опускают.', '完整是 I can\'t complain，常省略 I。'),
          f('say hi to', 'передай привет', '替我向……问好', '👋', 'Say hi to your mom for me.', 'Say hi to your mom for me。'),
          f('I\'ll let you go', 'не буду тебя задерживать', '不耽误你了', '', 'Вежливо закончить разговор, часто по телефону.', '礼貌地结束谈话，打电话时常用。'),
          f('small world', 'мир тесен', '世界真小', '🌍', 'Когда вдруг нашлись общие знакомые.', '发现有共同的朋友时说。'),
        ],
        sents: [
          ["It's good to see you after all these years.|It is good to see you after all these years.", 'Рад тебя видеть после стольких лет.', '这么 多 年 了 ， 见到 你 真 好 。'],
          ['How are things at work? Same old, same old.', 'Как дела на работе? Всё по-старому.', '工作 怎么样 ？ 老样子 。'],
          ["The pay is good, so I can't complain.|The pay is good, so I cannot complain.", 'Платят хорошо, так что не жалуюсь.', '工资 不错 ， 没 什么 可 抱怨 的 。'],
          ['Say hi to your parents for me.', 'Передай от меня привет родителям.', '替 我 向 你 爸妈 问好 。'],
          ["You sound busy, so I'll let you go.|You sound busy, so I will let you go.", 'Ты, похоже, занят, не буду задерживать.', '听起来 你 很 忙 ， 不 耽误 你 了 。'],
          ['You know my cousin? Small world!', 'Ты знаешь моего двоюродного брата? Мир тесен!', '你 认识 我 表哥 ？ 世界 真 小 ！'],
        ],
        talk: [
          ['A', 'Good to see you! How are things?', 'Рад тебя видеть! Как дела?', '见到 你 真 好 ！ 最近 怎么样 ？'],
          ['B', "Can't complain. And you?|I can't complain. And you?", 'Не жалуюсь. А у тебя?', '还 不错 ， 你 呢 ？'],
          ['A', 'Same old, same old. I got married and moved to Peru.', 'Всё по-старому. Женился и переехал в Перу.', '老样子 ， 结 了 婚 ， 搬 去 了 秘鲁 。'],
          ['B', 'That is not same old, same old!', 'Это совсем не по-старому!', '这 可 不 是 老样子 ！'],
        ],
        pick: [
          ['Вы встретили на улице бывшего одноклассника.', '你在街上碰到老同学。', 'Good to see you!', ['Good to meet with you!', 'Good to look at you!'], 'Знакомому — good to see you.', '对熟人说 good to see you。'],
          ['Вы хотите вежливо закончить телефонный разговор.', '你想礼貌地结束通话。', "I'll let you go.", ["I'll make you go.", "I'll leave you go."], 'Не буду задерживать — I\'ll let you go.', '不耽误你了：I\'ll let you go。'],
        ],
        fix: [['When you see your sister, say hi for her from all of us.', 'for', 'to', 'Передать привет кому-то — say hi TO.', '向某人问好是 say hi TO。']],
      },
      {
        id: 'gp21l2', title: { en: 'Telling news', ru: 'Делимся новостями', zh: '分享新鲜事' },
        words: [
          v('fill in', 'ввести в курс дела', '告诉（某人）最新情况', '🗞️', 'Человек в середине: fill me in. Ещё — заполнить бланк.', '人放中间：fill me in。也指填表。'),
          f('guess what', 'угадай что! представляешь', '你猜怎么着', '🎉', 'Начало новости. Ответ — What?', '用来引出新消息，对方答 What?'),
          f('you won\'t believe', 'ты не поверишь', '你肯定不信', '😮', 'You won\'t believe what happened / who I saw.', 'You won\'t believe what happened / who I saw。'),
          f('no kidding', 'да ладно! / ещё бы', '真的吗！／可不是嘛', '', 'Удивление или полное согласие — слушай интонацию.', '表示惊讶或完全同意，听语气。'),
          f('what are the odds', 'надо же, какое совпадение', '怎么会这么巧', '🎲', 'Odds — вероятность, шансы.', 'odds 是几率。'),
          f('don\'t get me started', 'лучше и не начинай', '别提了，一说就来气', '🙄', 'Тема, о которой могу ругаться часами.', '一提就能抱怨半天的话题。'),
        ],
        sents: [
          ['I missed the meeting, so please fill me in.', 'Я пропустил собрание, введи меня в курс дела.', '我 没 参加 会议 ， 请 告诉 我 都 说 了 什么 。'],
          ['Guess what? We got the apartment!', 'Представляешь? Нам сдали ту квартиру!', '你 猜 怎么着 ？ 我们 租到 那 套 公寓 了 ！'],
          ["You won't believe who I saw today.|You will not believe who I saw today.", 'Ты не поверишь, кого я сегодня видел.', '你 肯定 不 信 我 今天 看见 谁 了 。'],
          ['He speaks nine languages? No kidding!', 'Он говорит на девяти языках? Да ладно!', '他 会 说 九 种 语言 ？ 真的 吗 ！'],
          ['We have the same birthday! What are the odds?', 'У нас день рождения в один день! Надо же, какое совпадение!', '我们 同 一 天 生日 ！ 怎么 会 这么 巧 ？'],
          ["Don't get me started on the parking here.|Do not get me started on the parking here.", 'Про парковку здесь лучше и не начинай.', '这儿 的 停车 问题 ， 别提 了 。'],
        ],
        talk: [
          ['A', 'Guess what?', 'Угадай что?', '你 猜 怎么着 ？'],
          ['B', 'You got the job?', 'Тебя взяли на работу?', '你 得到 那 份 工作 了 ？'],
          ['A', 'No, I found my umbrella.', 'Нет, я нашёл свой зонт.', '不 是 ， 我 找到 我 的 伞 了 。'],
          ['B', 'No kidding. What are the odds?', 'Да ладно. Какова вероятность?', '真的 吗 ， 怎么 会 这么 巧 ？'],
        ],
        pick: [
          ['Вы были в отпуске и хотите узнать, что произошло.', '你刚休完假，想知道发生了什么。', 'Fill me in.', ['Fill me up.', 'Fill me out.'], 'Ввести в курс — fill me IN.', '告诉我情况：fill me IN。'],
          ['Спросили про ваш банк, а он вас ужасно злит.', '有人问起你的银行，你一肚子火。', "Don't get me started.", ["Don't guess me what.", "Don't fill the odds."], 'Лучше не начинай — don\'t get me started.', '别提了：don\'t get me started。'],
        ],
        fix: [['We both flew to Rome on the same day! What are the odd?', 'odd', 'odds', 'Вероятность — только во множественном: the ODDS.', '几率总用复数：the ODDS。']],
      },
      {
        id: 'gp21l3', title: { en: 'What I think', ru: 'Моё мнение', zh: '我的看法' },
        words: [
          f('between you and me', 'между нами', '你知我知，私下说', '🤫', 'Прошу никому не говорить.', '请别告诉别人。'),
          f('word of mouth', 'сарафанное радио, из уст в уста', '口口相传，口碑', '🗣️', 'We heard about it by word of mouth.', 'We heard about it by word of mouth。'),
          f('for what it\'s worth', 'если это важно; может, пригодится', '不知有没有用，不过', '', 'Скромно перед мнением: For what it\'s worth, I liked it.', '谦虚地给意见：For what it\'s worth, I liked it。'),
          f('the way I see it', 'как мне кажется, на мой взгляд', '在我看来', '👓', 'Разговорнее, чем in my opinion.', '比 in my opinion 口语。'),
          f('you have a point', 'в этом ты прав', '你说得有道理', '☝️', 'Соглашаюсь с доводом, но не всегда со всем.', '同意这一点，不一定全部同意。'),
          f('I could be wrong', 'могу ошибаться', '我可能说错了', '', 'Смягчает мнение: I could be wrong, but…', '让语气委婉：I could be wrong, but…'),
        ],
        sents: [
          ['Between you and me, the soup was terrible.', 'Между нами, суп был ужасный.', '私下 说 ， 那 汤 真 难喝 。'],
          ['The bakery got famous by word of mouth.', 'Пекарня стала известной благодаря сарафанному радио.', '这 家 面包店 是 靠 口碑 出名 的 。'],
          ["For what it's worth, I think you did well.|For what it is worth, I think you did well.", 'Если это важно, я думаю, ты справился хорошо.', '不 知 有 没有 用 ， 不过 我 觉得 你 做 得 很 好 。'],
          ['The way I see it, we have two options.', 'На мой взгляд, у нас два варианта.', '在 我 看来 ， 我们 有 两 个 选择 。'],
          ['You have a point, it is too expensive.', 'В этом ты прав, это слишком дорого.', '你 说 得 有 道理 ， 是 太 贵 了 。'],
          ['I could be wrong, but the exam is on Monday.', 'Могу ошибаться, но экзамен в понедельник.', '我 可能 说错 了 ， 但 考试 是 在 星期一 。'],
        ],
        talk: [
          ['A', 'The way I see it, we need a bigger car.', 'На мой взгляд, нам нужна машина побольше.', '在 我 看来 ， 我们 需要 一 辆 大 一点 的 车 。'],
          ['B', 'There are only two of us.', 'Нас же всего двое.', '我们 只有 两 个 人 。'],
          ['A', 'You have a point.', 'В этом ты прав.', '你 说 得 有 道理 。'],
          ['B', "Between you and me, you just want a truck.|Between you and me, you only want a truck.", 'Между нами, ты просто хочешь пикап.', '私下 说 ， 你 就是 想要 辆 皮卡 。'],
        ],
        pick: [
          ['Вы делитесь секретом с подругой.', '你和朋友说一个秘密。', "Between you and me, he's leaving.", ["By word of mouth, he's leaving me and you.", "For what it's worth to me and you, he's leaving."], 'Между нами — between you and me.', '私下说：between you and me。'],
          ['Друг привёл хороший довод, и вы это признаёте.', '朋友说得对，你承认。', 'You have a point.', ['You are a point.', 'You make a dot.'], 'Ты прав в этом — you have a point.', '有道理：you have a point。'],
        ],
        fix: [['Most of her clients find her by word of mouths.', 'mouths', 'mouth', 'Только единственное число: word of MOUTH.', '固定用单数：word of MOUTH。']],
      },
    ],
  },
  {
    id: 'gp22', field: 'talk', level: 'B2', icon: '🚙',
    title: { en: 'Every day: did you get it? Work and road', ru: 'Каждый день: понять, работа, дорога', zh: '每天：听懂、上班、路上' },
    tip: {
      ru: '• I didn\'t catch that — я не расслышал. You lost me — я перестал понимать.\n• Don\'t quote me on that — «но это неточно», не ссылайся на меня.\n• Get off work — закончить работу: I get off work at six.\n• Give me a ride — подвези. В США give me a lift говорят реже.\n• I missed my exit — проехал свой съезд. Exit на трассе — съезд.',
      zh: '• I didn\'t catch that 没听清；You lost me 我没听懂，跟不上了。\n• Don\'t quote me on that：我也不确定，别说是我说的。\n• get off work 下班：I get off work at six。\n• Give me a ride 载我一程，美国一般不说 give me a lift。\n• I missed my exit 我错过了出口；高速上的 exit 是出口。',
    },
    lessons: [
      {
        id: 'gp22l1', title: { en: 'Sorry, what?', ru: 'Извини, что?', zh: '不好意思，什么？' },
        words: [
          f('I didn\'t catch that', 'я не расслышал', '我没听清', '👂', 'Вежливее, чем What? Дальше: Could you say it again?', '比 What? 礼貌，接着说 Could you say it again?'),
          f('you lost me', 'я перестал понимать', '我没听懂，跟不上了', '😵‍💫', 'You lost me at «blockchain» — на этом слове я потерял нить.', 'You lost me at “blockchain”：说到这个词我就听不懂了。'),
          f('don\'t quote me on that', 'но это неточно, на меня не ссылайся', '我不敢保证，别说是我说的', '', 'После слов, в которых не уверен.', '说了不太确定的话以后用。'),
          f('here\'s the thing', 'дело вот в чём', '是这样的', '☝️', 'Перед главным или неприятным.', '引出重点或不太好的话。'),
          f('where was I', 'на чём я остановился?', '我说到哪儿了？', '🧵', 'Когда рассказ прервали.', '讲话被打断后说。'),
          f('what\'s it called', 'как это называется?', '那个叫什么来着', '🤔', 'Когда забыл слово. Порядок слов: I forgot what it\'s called.', '忘了词时说。从句语序：I forgot what it\'s called。'),
        ],
        sents: [
          ["Sorry, I didn't catch that. What's your name?|Sorry, I did not catch that. What is your name?", 'Извините, я не расслышал. Как вас зовут?', '不好意思 ， 我 没 听清 ， 您 叫 什么 名字 ？'],
          ['You lost me at the second formula.', 'На второй формуле я перестал понимать.', '讲 到 第二 个 公式 我 就 听 不 懂 了 。'],
          ["It opens at ten, but don't quote me on that.|It opens at ten, but do not quote me on that.", 'Открывается в десять, но это неточно.', '十点 开门 ， 不过 我 不 敢 保证 。'],
          ["Here's the thing: we can't afford both.|Here is the thing: we cannot afford both.", 'Дело вот в чём: на то и другое сразу у нас не хватит денег.', '是 这样 的 ， 我们 的 钱 不 够 两 个 都 买 。'],
          ['Where was I? Oh yes, the wedding.', 'На чём я остановился? Ах да, свадьба.', '我 说到 哪儿 了 ？ 哦 对 ， 婚礼 。'],
          ["I need that tool. What's it called?|I need that tool. What is it called?", 'Мне нужен тот инструмент. Как он называется?', '我 要 那个 工具 ， 叫 什么 来着 ？'],
        ],
        talk: [
          ['A', 'Pass me the, um, what\'s it called?|Pass me the, um, what is it called?', 'Передай мне, э-э, как это называется?', '把 那个 递给 我 ， 呃 ， 叫 什么 来着 ？'],
          ['B', 'The remote?', 'Пульт?', '遥控器 ？'],
          ['A', 'No, the thing for soup.', 'Нет, штуку для супа.', '不 是 ， 喝汤 用 的 那个 。'],
          ['B', 'You mean a spoon?', 'Ты про ложку?', '你 是 说 勺子 ？'],
        ],
        grammar: [["I forgot what ___.", "it's called", ["is it called", 'called it'], 'Внутри предложения порядок слов прямой.', '从句里用陈述语序。']],
        pick: [
          ['Собеседник говорил тихо, вы не расслышали.', '对方声音小，你没听清。', "Sorry, I didn't catch that.", ["Sorry, I didn't quote that.", "Sorry, I didn't get caught."], 'Не расслышал — I didn\'t catch that.', '没听清：I didn\'t catch that。'],
          ['Вы думаете, что музей бесплатный, но не уверены.', '你觉得博物馆免费，但不确定。', "It's free, but don't quote me on that.", ["It's free, but you lost me on that.", "It's free, but where was I on that."], 'Неточно — don\'t quote me on that.', '不敢保证：don\'t quote me on that。'],
        ],
        fix: [['The tickets are probably sold out, but do not quote me at that.', 'at', 'on', 'Устойчиво: quote me ON that.', '固定说法：quote me ON that。']],
      },
      {
        id: 'gp22l2', title: { en: 'The working day', ru: 'Рабочий день', zh: '上班的一天' },
        words: [
          f('get off work', 'закончить работу, уйти с работы', '下班', '🕔', 'What time do you get off work?', 'What time do you get off work?'),
          v('clock out', 'отметить уход, закончить смену', '打卡下班', '⏲️', 'Отметить приход — clock in.', '上班打卡是 clock in。'),
          f('be on a break', 'быть на перерыве', '在休息', '☕', 'О паре — «взяли паузу в отношениях».', '说情侣则是“暂时分开”。'),
          f('work from home', 'работать из дома', '在家办公', '🏠', 'В переписке — WFH.', '聊天里写 WFH。'),
          w('carpool', 'ездить вместе на одной машине', '拼车', '🚐', 'Глагол и существительное. Carpool lane — полоса для машин с пассажирами.', '动词兼名词。carpool lane 是多人车道。'),
          f('be stuck in', 'застрять в (пробке, на совещании)', '被困在，卡在', '🚦', 'Stuck in traffic, stuck in a meeting.', 'stuck in traffic, stuck in a meeting。'),
        ],
        sents: [
          ['What time do you get off work today?', 'Во сколько ты сегодня заканчиваешь работу?', '你 今天 几点 下班 ？'],
          ['She clocked out and ran to the bus.', 'Она отметила уход и побежала на автобус.', '她 打卡 下班 ， 跑 去 赶 公交车 。'],
          ["The cashier is on a break until two.|The cashier's on a break until two.", 'Кассир на перерыве до двух.', '收银员 在 休息 ， 两点 回来 。'],
          ['I work from home on Fridays.', 'По пятницам я работаю из дома.', '我 星期五 在 家 办公 。'],
          ['We carpool to save money on gas.', 'Мы ездим вместе, чтобы экономить на бензине.', '我们 拼车 省 油钱 。'],
          ["I'm stuck in traffic, so eat without me.|I am stuck in traffic, so eat without me.", 'Я застрял в пробке, ешьте без меня.', '我 堵 在 路上 了 ， 你们 先 吃 吧 。'],
        ],
        talk: [
          ['A', 'When do you get off work?', 'Когда ты заканчиваешь работу?', '你 什么 时候 下班 ？'],
          ['B', "I'm stuck in a meeting.|I am stuck in a meeting.", 'Я застрял на совещании.', '我 在 开会 ， 走 不 开 。'],
          ['A', 'You work from home.', 'Ты же работаешь из дома.', '你 是 在 家 办公 的 。'],
          ['B', 'The cat called the meeting.', 'Совещание созвал кот.', '会 是 猫 召集 的 。'],
        ],
        pick: [
          ['Спросите подругу, во сколько она заканчивает работу.', '问朋友几点下班。', 'What time do you get off work?', ['What time do you get out work?', 'What time do you go down work?'], 'Закончить работу — get off work.', '下班：get off work。'],
          ['Вы с коллегой ездите на работу на одной машине.', '你和同事一起坐一辆车上班。', 'We carpool.', ['We clock out.', 'We are on a break.'], 'Ездить вместе — carpool.', '拼车：carpool。'],
        ],
        fix: [['The day before a holiday, everyone gets of work an hour early.', 'of', 'off', 'Закончить работу — get OFF work.', '下班是 get OFF work。']],
      },
      {
        id: 'gp22l3', title: { en: 'In the car', ru: 'В машине', zh: '在车上' },
        words: [
          f('give me a ride', 'подвезти меня', '载我一程', '🚗', 'Can you give me a ride to the airport?', 'Can you give me a ride to the airport?'),
          f('call shotgun', 'занять место рядом с водителем', '抢占副驾驶座', '🥇', 'Кто первый крикнул Shotgun!, тот и сидит впереди.', '谁先喊 Shotgun! 谁坐前面。'),
          f('run out of gas', 'остаться без бензина', '没油了', '⛽', 'Gas — бензин. Британское — petrol.', 'gas 是汽油，英式说 petrol。'),
          f('take a detour', 'поехать в объезд', '绕路', '🚧', 'Из-за ремонта дороги или чтобы заехать куда-то.', '因修路或顺便去别处。'),
          f('miss my exit', 'проехать свой съезд', '错过出口', '🛣️', 'Exit — съезд с шоссе.', 'exit 是高速出口。'),
          f('take a shortcut', 'срезать путь', '抄近路', '↗️', 'Наоборот — take the long way.', '反义：take the long way。'),
        ],
        sents: [
          ['Could you give me a ride home?', 'Не подвезёшь меня домой?', '你 能 载 我 回家 吗 ？'],
          ['My brother always calls shotgun.', 'Брат всегда занимает место впереди.', '我 弟弟 总 抢 副驾驶座 。'],
          ['We ran out of gas in the desert.', 'У нас кончился бензин посреди пустыни.', '我们 的 车 在 沙漠 里 没 油 了 。'],
          ['The bridge was closed, so we took a detour.', 'Мост был закрыт, и мы поехали в объезд.', '桥 封 了 ， 我们 就 绕路 走 。'],
          ['I was talking and missed my exit.', 'Я заболтался и проехал свой съезд.', '我 光顾着 说话 ， 错过 了 出口 。'],
          ["Let's take a shortcut through the park.|Let us take a shortcut through the park.", 'Давай срежем через парк.', '我们 穿过 公园 抄 近路 吧 。'],
        ],
        talk: [
          ['A', 'I know a shortcut.', 'Я знаю короткий путь.', '我 知道 一 条 近路 。'],
          ['B', 'Last time we ran out of gas.', 'В прошлый раз у нас кончился бензин.', '上次 我们 把 油 都 开 没 了 。'],
          ['A', 'We saw a beautiful lake.', 'Зато мы видели красивое озеро.', '我们 看到 了 一 个 漂亮 的 湖 。'],
          ['B', 'We were going to the bank.', 'Мы ехали в банк.', '我们 本来 是 要 去 银行 。'],
        ],
        pick: [
          ['Попросите друга отвезти вас в аэропорт.', '请朋友开车送你去机场。', 'Can you give me a ride?', ['Can you give me a detour?', 'Can you ride me?'], 'Подвезти — give someone a ride.', '载一程：give someone a ride。'],
          ['Дорогу ремонтируют, пришлось ехать другим путём.', '前面修路，只好走别的路。', 'We took a detour.', ['We took a shotgun.', 'We missed a ride.'], 'Объезд — a detour.', '绕路：take a detour。'],
        ],
        fix: [['The gas light was on for an hour, and then we ran off of gas.', 'off', 'out', 'Закончился бензин — run OUT of gas.', '没油了是 run OUT of gas。']],
      },
    ],
  },
  {
    id: 'gp23', field: 'talk', level: 'B2', icon: '🏡',
    title: { en: 'Every day: health, kids, the two of us', ru: 'Каждый день: здоровье, дети, мы вдвоём', zh: '每天：健康、孩子、两个人' },
    tip: {
      ru: '• Fill a prescription — получить лекарство по рецепту в аптеке, а не «заполнить рецепт».\n• Over-the-counter — без рецепта: over-the-counter painkillers.\n• Ground a child — запретить гулять в наказание: You\'re grounded!\n• I\'ve got your back — я тебя прикрою, поддержу.\n• See eye to eye — сходиться во мнениях, чаще с not.',
      zh: '• fill a prescription：凭处方去药店取药，不是“填写处方”。\n• over-the-counter：非处方的，over-the-counter painkillers。\n• ground 孩子：罚孩子不许出去玩：You\'re grounded!\n• I\'ve got your back：我支持你，给你撑腰。\n• see eye to eye：看法一致，多用否定。',
    },
    lessons: [
      {
        id: 'gp23l1', title: { en: 'Not feeling great', ru: 'Самочувствие', zh: '身体不舒服' },
        words: [
          f('pull a muscle', 'потянуть мышцу', '拉伤肌肉', '🏋️', 'I pulled a muscle in my back.', 'I pulled a muscle in my back。'),
          f('get a shot', 'сделать прививку, получить укол', '打针', '💉', 'Get a flu shot — привиться от гриппа.', 'get a flu shot 打流感疫苗。'),
          f('fill a prescription', 'получить лекарство по рецепту', '凭处方取药', '💊', 'В аптеке: I need to fill a prescription.', '在药店说：I need to fill a prescription。'),
          w('over-the-counter', 'безрецептурный', '非处方的', '🏪', 'Сокращают до OTC.', '缩写 OTC。'),
          f('get it checked out', 'показать врачу, проверить', '去检查一下', '🩺', 'О боли, родинке, шуме в машине.', '说疼痛、痣、车里的怪声都行。'),
          f('lose my appetite', 'потерять аппетит', '没胃口', '🍽️', 'От болезни или от неприятного разговора.', '因为生病或不愉快的话。'),
        ],
        sents: [
          ['He pulled a muscle playing tennis.', 'Он потянул мышцу, играя в теннис.', '他 打 网球 拉伤 了 肌肉 。'],
          ['The kids got their flu shots on Monday.', 'Детям сделали прививки от гриппа в понедельник.', '孩子们 星期一 打 了 流感 疫苗 。'],
          ['I need to fill a prescription before six.', 'Мне нужно получить лекарство по рецепту до шести.', '我 六点 前 要 去 取 处方药 。'],
          ['Try an over-the-counter cream first.', 'Сначала попробуй мазь без рецепта.', '先 试试 非处方 的 药膏 。'],
          ['If it still hurts tomorrow, get it checked out.', 'Если завтра ещё будет болеть, покажись врачу.', '明天 还 疼 的话 ， 就 去 检查 一下 。'],
          ['I lost my appetite after that story.', 'После этой истории у меня пропал аппетит.', '听完 那个 故事 我 就 没 胃口 了 。'],
        ],
        talk: [
          ['A', 'I think I pulled a muscle.', 'Кажется, я потянул мышцу.', '我 好像 拉伤 了 肌肉 。'],
          ['B', 'At the gym?', 'В спортзале?', '在 健身房 ？'],
          ['A', 'No, I sneezed.', 'Нет, я чихнул.', '不 是 ， 打 喷嚏 。'],
          ['B', 'You should get it checked out.', 'Тебе стоит показаться врачу.', '你 应该 去 检查 一下 。'],
        ],
        pick: [
          ['Вы в аптеке с рецептом от врача.', '你拿着医生的处方来到药店。', "I'd like to fill a prescription.", ["I'd like to fill in a recipe.", "I'd like to pull a prescription."], 'Рецепт врача — prescription, рецепт блюда — recipe.', '医生的处方是 prescription，菜谱是 recipe。'],
          ['Это лекарство продают без рецепта.', '这种药不用处方就能买。', "It's over-the-counter.", ["It's checked out.", "It's under the counter."], 'Без рецепта — over-the-counter.', '非处方：over-the-counter。'],
        ],
        fix: [['The nurse said I should do a flu shot every fall.', 'do', 'get', 'Сделать прививку (себе) — GET a shot.', '去打针是 GET a shot。']],
      },
      {
        id: 'gp23l2', title: { en: 'With kids', ru: 'С детьми', zh: '带孩子' },
        words: [
          f('throw a tantrum', 'закатить истерику', '（孩子）大发脾气', '😭', 'Обычно о маленьких детях. О взрослом — с насмешкой.', '多说小孩；说大人是讽刺。'),
          f('be grounded', 'быть наказанным (нельзя гулять)', '被罚不许出门', '🚫', 'You\'re grounded for a week!', 'You\'re grounded for a week!'),
          v('tuck in', 'уложить спать, подоткнуть одеяло', '给（孩子）盖好被子', '🛏️', 'Ребёнок в середине: tuck him in.', '孩子放中间：tuck him in。'),
          w('babysit', 'сидеть с чужими детьми', '临时照看孩子', '🍼', 'Прошедшее — babysat. Со своими — watch the kids.', '过去式 babysat。看自己的孩子说 watch the kids。'),
          f('behave yourself', 'вести себя хорошо', '乖一点，守规矩', '😇', 'Behave! — веди себя прилично!', 'Behave! 规矩点！'),
          f('be in trouble', 'попасть в неприятности', '有麻烦，要挨骂了', '😬', 'Детям: You\'re in big trouble!', '对孩子说：You\'re in big trouble!'),
        ],
        sents: [
          ['The boy threw a tantrum in the toy store.', 'Мальчик закатил истерику в магазине игрушек.', '那个 男孩 在 玩具店 里 大 发 脾气 。'],
          ["I can't go out because I'm grounded.|I cannot go out because I am grounded.", 'Я не могу выйти, меня наказали.', '我 不能 出去 ， 我 被 罚 不许 出门 。'],
          ['Dad tucked us in and turned off the light.', 'Папа уложил нас и выключил свет.', '爸爸 给 我们 盖好 被子 ， 关 了 灯 。'],
          ['My niece babysits for the neighbors.', 'Моя племянница сидит с детьми соседей.', '我 侄女 帮 邻居 看 孩子 。'],
          ['Behave yourself at Grandma\'s house.', 'Веди себя хорошо у бабушки.', '在 奶奶 家 要 乖 一点 。'],
          ['She broke the window, and now she is in trouble.', 'Она разбила окно, и теперь ей попадёт.', '她 打破 了 窗户 ， 这 下 有 麻烦 了 。'],
        ],
        talk: [
          ['A', 'Did the kids behave themselves?', 'Дети хорошо себя вели?', '孩子们 乖 吗 ？'],
          ['B', 'The kids were great.', 'Дети были молодцы.', '孩子们 很 乖 。'],
          ['A', 'So who threw a tantrum?', 'А кто закатил истерику?', '那 是 谁 大 发 脾气 了 ？'],
          ['B', 'Grandpa. He lost at cards.', 'Дедушка. Он проиграл в карты.', '爷爷 ， 他 打牌 输 了 。'],
        ],
        pick: [
          ['Подросток вернулся в три ночи. Накажите его.', '孩子凌晨三点才回家，你要罚他。', "You're grounded!", ["You're tucked in!", "You're babysat!"], 'Наказан, нельзя гулять — grounded.', '罚不许出门：grounded。'],
          ['Друзья идут в кино и просят вас посидеть с их дочкой.', '朋友要去看电影，请你照看女儿。', 'Can you babysit tonight?', ['Can you behave tonight?', 'Can you be a tantrum tonight?'], 'Посидеть с ребёнком — babysit.', '照看孩子：babysit。'],
        ],
        fix: [['My son made a tantrum because his banana broke in half.', 'made', 'threw', 'Закатить истерику — THROW a tantrum.', '大发脾气是 THROW a tantrum。']],
      },
      {
        id: 'gp23l3', title: { en: 'The two of us', ru: 'Мы вдвоём', zh: '我们两个人' },
        words: [
          f('have your back', 'поддержать, прикрыть тебя', '支持你，给你撑腰', '🛡️', 'I\'ve got your back — можешь на меня рассчитывать.', 'I\'ve got your back：你可以靠我。'),
          f('be on your side', 'быть на твоей стороне', '站在你这边', '🤝', 'В споре: Whose side are you on?', '争论时问：Whose side are you on?'),
          f('give me some space', 'дай мне побыть одному', '给我一点空间', '↔️', 'Мягче, чем leave me alone.', '比 leave me alone 温和。'),
          f('be proud of', 'гордиться', '为……骄傲', '🏅', 'Не proud for: I\'m so proud OF you.', '不说 proud for：I\'m so proud OF you。'),
          f('date night', 'вечер для двоих', '二人约会之夜', '🕯️', 'Пара идёт куда-то вдвоём, без детей и друзей.', '夫妻二人单独出去，不带孩子和朋友。'),
          f('see eye to eye', 'сходиться во мнениях', '看法一致', '👀', 'Чаще с отрицанием: We don\'t see eye to eye on money.', '多用否定：We don\'t see eye to eye on money。'),
        ],
        sents: [
          ['Whatever happens, I have your back.', 'Что бы ни случилось, я тебя поддержу.', '不管 发生 什么 ， 我 都 支持 你 。'],
          ["I'm on your side, but he has a point.|I am on your side, but he has a point.", 'Я на твоей стороне, но в чём-то он прав.', '我 站在 你 这边 ， 但 他 说 得 也 有 道理 。'],
          ["I'm upset, so please give me some space.|I am upset, so please give me some space.", 'Я расстроена, дай мне, пожалуйста, побыть одной.', '我 很 难过 ， 请 给 我 一点 空间 。'],
          ["I'm so proud of you.|I am so proud of you.", 'Я так тобой горжусь.', '我 真 为 你 骄傲 。'],
          ['Thursday is our date night.', 'Четверг — наш вечер для двоих.', '星期四 是 我们 的 约会 之 夜 。'],
          ["We don't see eye to eye on politics.|We do not see eye to eye on politics.", 'В политике мы не сходимся во мнениях.', '在 政治 上 我们 看法 不 一致 。'],
        ],
        talk: [
          ['A', 'Whose side are you on?', 'Ты на чьей стороне?', '你 站在 谁 那边 ？'],
          ['B', "I'm on your side, always.|I am on your side, always.", 'На твоей, всегда.', '永远 站在 你 这边 。'],
          ['A', 'Then tell your mother.', 'Тогда скажи своей маме.', '那 你 去 跟 你 妈 说 。'],
          ['B', 'Maybe I need some space.', 'Кажется, мне нужно побыть одному.', '我 可能 需要 一点 空间 。'],
        ],
        pick: [
          ['Жена защитила диплом. Скажите, что вы ею гордитесь.', '妻子答辩通过了，说你为她骄傲。', "I'm so proud of you!", ["I'm so proud for you!", "I'm so proud with you!"], 'Гордиться кем-то — proud OF.', '为某人骄傲：proud OF。'],
          ['Друг боится выступать, а вы поможете, если что.', '朋友怕上台，你会帮他。', "I've got your back.", ["I've got your side.", "I've got your eye."], 'Поддержу — I\'ve got your back.', '支持你：I\'ve got your back。'],
        ],
        fix: [['My father and I rarely see eye by eye about music.', 'by', 'to', 'Сходиться во мнениях — see eye TO eye.', '看法一致是 see eye TO eye。']],
      },
    ],
  },
];
