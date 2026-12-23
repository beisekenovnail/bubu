// course/en-everyday-1.js — everyday phrases: leaving home and errands (gp16), plans (gp17), food (gp18) (talk)
// Rows: words [en, ru, zh, emoji, note ru, note zh, rudeness, mark]; sents [en, ru, zh]; talk [A|B, en, ru, zh]
const w = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0];
const v = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'pv'];
const f = (en, ru, zh, pic, nr, nz) => [en, ru, zh, pic, nr, nz, 0, 'set'];
export const UNITS = [
  {
    id: 'gp16', field: 'talk', level: 'B2', icon: '🚪',
    title: { en: 'Every day: out the door and errands', ru: 'Каждый день: из дома и по делам', zh: '每天：出门和办事' },
    tip: {
      ru: '• I\'m running late — я опаздываю (ещё в пути). I\'m late — уже опоздал.\n• Run errands — мотаться по делам: почта, аптека, магазин. Housework — это дела дома.\n• We\'re running low on milk — молоко заканчивается. We\'re out of milk — уже кончилось.\n• While you\'re at it — «заодно, раз уж ты этим занят».\n• It\'s your turn TO do the dishes: после turn нужен to.',
      zh: '• I\'m running late 我要迟到了（还在路上）；I\'m late 已经迟到了。\n• run errands 是出门跑腿：邮局、药店、超市；家里的活是 housework。\n• We\'re running low on milk 牛奶快没了；We\'re out of milk 已经没了。\n• while you\'re at it：你顺便（既然已经在做了）。\n• It\'s your turn TO do the dishes：turn 后面用 to。',
    },
    lessons: [
      {
        id: 'gp16l1', title: { en: 'Running late', ru: 'Опаздываю', zh: '要迟到了' },
        words: [
          f('hit snooze', 'отложить будильник', '按掉闹钟再睡一会儿', '⏰', 'Нажать «ещё пять минут». Snooze — вздремнуть.', '按“再睡五分钟”。snooze 是小睡。'),
          f('be running late', 'опаздывать', '要迟到了', '🏃', 'Пишут в сообщении: Sorry, I\'m running late.', '发短信常用：Sorry, I\'m running late。'),
          f('be in a rush', 'торопиться', '赶时间', '💨', 'То же, что be in a hurry.', '等于 be in a hurry。'),
          w('double-check', 'перепроверить', '再检查一遍', '🔍', 'Проверить второй раз, чтобы не ошибиться.', '为了不出错再查一次。'),
          f('head out the door', 'выходить из дома', '出门', '🚪', 'Прямо сейчас: I\'m heading out the door.', '马上就走：I\'m heading out the door。'),
          f('be good to go', 'быть готовым, всё в порядке', '一切就绪，可以走了', '👍', 'О людях и вещах: The car is good to go.', '人和物都能用：The car is good to go。'),
        ],
        sents: [
          ['I hit snooze three times this morning.', 'Сегодня утром я трижды отложил будильник.', '今天 早上 我 按掉 了 三 次 闹钟 。'],
          ["We're running late, so start without us.|We are running late, so start without us.", 'Мы опаздываем, начинайте без нас.', '我们 要 迟到 了 ， 你们 先 开始 吧 。'],
          ['She was in a rush and forgot her lunch.', 'Она торопилась и забыла обед.', '她 赶 时间 ， 忘 了 带 午饭 。'],
          ['Double-check the address before you leave.', 'Перепроверь адрес, прежде чем выйти.', '出发 前 再 检查 一遍 地址 。'],
          ['I was heading out the door when he called.', 'Я уже выходил из дома, когда он позвонил.', '他 打电话 来 时 我 正 要 出门 。'],
          ['One more signature, and you are good to go.', 'Ещё одна подпись, и всё готово.', '再 签 一 个 字 就 可以 走 了 。'],
        ],
        talk: [
          ['A', "Where are you? We're waiting.|Where are you? We are waiting.", 'Где ты? Мы ждём.', '你 在 哪儿 ？ 我们 在 等 你 。'],
          ['B', "I'm heading out the door.|I am heading out the door.", 'Уже выхожу из дома.', '我 正 要 出门 。'],
          ['A', 'I can hear the shower.', 'Я слышу душ.', '我 听见 淋浴 的 声音 了 。'],
          ['B', "OK, I'm running a little late.|OK, I am running a little late.", 'Ладно, я немного опаздываю.', '好吧 ， 我 会 晚 一点 。'],
        ],
        pick: [
          ['Вы в пути и понимаете, что не успеете вовремя. Пишете другу.', '你在路上，发现赶不上了，给朋友发短信。', "I'm running late.", ["I'm running low.", "I'm running errands."], 'Опаздывать — be running late.', '要迟到：be running late。'],
          ['Механик закончил ремонт: на машине можно ехать.', '师傅修好了车，可以开走了。', 'The car is good to go.', ['The car is in a rush.', 'The car hit snooze.'], 'Всё готово — good to go.', '一切就绪：good to go。'],
        ],
        fix: [['Sorry, I cannot talk now because I am on a rush.', 'on', 'in', 'Торопиться — be IN a rush.', '赶时间是 be IN a rush。']],
      },
      {
        id: 'gp16l2', title: { en: 'Errands', ru: 'По делам', zh: '出门跑腿' },
        words: [
          f('run errands', 'ездить по делам (почта, аптека)', '跑腿办事', '📮', 'Одно дело — run an errand.', '办一件事是 run an errand。'),
          v('swing by', 'заскочить, заехать ненадолго', '顺路去一下', '🚗', 'Разговорнее, чем stop by: swing by the bank.', '比 stop by 更口语：swing by the bank。'),
          f('while you\'re at it', 'заодно, раз уж ты этим занят', '你顺便', '', 'Просьба добавить ещё одно дело.', '请人顺手再做一件事。'),
          f('be running low on', 'заканчиваться (о запасе)', '快用完了', '🥛', 'We\'re running low on milk: ещё чуть-чуть есть.', 'We\'re running low on milk：还剩一点点。'),
          f('get it out of the way', 'сделать, чтобы не висело', '先把它搞定', '✔️', 'О неприятном деле: сделать раньше остальных.', '指不想做的事，先做掉。'),
          f('for now', 'пока что', '暂时，先这样', '', 'Сейчас так, потом может измениться.', '现在先这样，以后可能会变。'),
        ],
        sents: [
          ['I have to run some errands before noon.', 'Мне нужно съездить по делам до полудня.', '我 中午 前 得 出去 办 点 事 。'],
          ['Can you swing by the pharmacy after work?', 'Можешь заскочить в аптеку после работы?', '下班 后 你 能 顺路 去 一下 药店 吗 ？'],
          ["Get some eggs while you're at it.|Get some eggs while you are at it.", 'Заодно купи яиц.', '你 顺便 买 点 鸡蛋 。'],
          ["We're running low on toilet paper.|We are running low on toilet paper.", 'У нас заканчивается туалетная бумага.', '我们 的 卫生纸 快 用 完 了 。'],
          ["Let's do the taxes today and get it out of the way.|Let us do the taxes today and get it out of the way.", 'Давай разберёмся с налогами сегодня, чтобы не висело.', '我们 今天 就 报税 ， 先 把 它 搞定 。'],
          ['Leave the boxes in the hall for now.', 'Пока оставь коробки в коридоре.', '箱子 暂时 先 放在 走廊 里 。'],
        ],
        talk: [
          ['A', "I'm going to swing by the store.|I am going to swing by the store.", 'Я заскочу в магазин.', '我 要 顺路 去 一下 商店 。'],
          ['B', "While you're at it, get some milk.|While you are at it, get some milk.", 'Заодно купи молока.', '你 顺便 买 点 牛奶 。'],
          ['A', 'Anything else?', 'Что-нибудь ещё?', '还 要 别的 吗 ？'],
          ['B', "I'll send you a short list. Forty things.|I will send you a short list. Forty things.", 'Пришлю короткий список. Сорок пунктов.', '我 发 你 一 个 短 清单 ， 四十 样 东西 。'],
        ],
        pick: [
          ['Кофе осталось на один день.', '咖啡只够喝一天了。', "We're running low on coffee.", ["We're running late on coffee.", "We're running errands on coffee."], 'Заканчивается — be running low on.', '快没了：be running low on。'],
          ['Муж уже моет одну машину. Попросите помыть и вторую.', '丈夫正在洗一辆车，请他把另一辆也洗了。', "Wash mine while you're at it.", ['Wash mine for now at it.', 'Wash mine out of the way.'], 'Заодно — while you\'re at it.', '顺便：while you\'re at it。'],
        ],
        fix: [['On Saturdays my wife and I usually make errands downtown.', 'make', 'run', 'Ездить по делам — RUN errands.', '跑腿办事是 RUN errands。']],
      },
      {
        id: 'gp16l3', title: { en: 'Around the house', ru: 'Дела по дому', zh: '家务事' },
        words: [
          f('take out the trash', 'вынести мусор', '倒垃圾', '🗑️', 'В США trash или garbage; rubbish — британское.', '美国说 trash 或 garbage，rubbish 是英式。'),
          f('unload the dishwasher', 'разобрать посудомойку', '把洗碗机里的碗拿出来', '🍽️', 'Загрузить — load the dishwasher.', '放进去是 load the dishwasher。'),
          f('do a load of laundry', 'постирать (одну загрузку)', '洗一桶衣服', '🧺', 'Load — одна загрузка машины.', 'load 是洗衣机的一桶。'),
          f('it\'s your turn to', 'твоя очередь (что-то сделать)', '轮到你（做）了', '👉', 'После to — глагол: It\'s your turn to cook.', 'to 后面用动词：It\'s your turn to cook。'),
          v('tidy up', 'прибраться', '收拾，整理', '🧹', 'Разложить вещи по местам. Clean — именно мыть.', '把东西放好；clean 是清洗。'),
          f('get locked out', 'не попасть домой (забыв ключ)', '被锁在门外', '🔐', 'Дверь закрылась, ключ внутри: I got locked out.', '门关了，钥匙在里面：I got locked out。'),
        ],
        sents: [
          ['Please take out the trash before it smells.', 'Вынеси, пожалуйста, мусор, пока он не запах.', '趁 垃圾 还 没 发臭 ， 请 把 它 倒 了 。'],
          ['He unloads the dishwasher every morning.', 'Он каждое утро разбирает посудомойку.', '他 每天 早上 把 洗碗机 里 的 碗 拿 出来 。'],
          ['I did a load of laundry and forgot about it.', 'Я поставил стирку и забыл о ней.', '我 洗 了 一 桶 衣服 ， 然后 就 忘 了 。'],
          ["It's your turn to walk the dog.|It is your turn to walk the dog.", 'Твоя очередь гулять с собакой.', '轮到 你 遛狗 了 。'],
          ['We tidied up ten minutes before the guests came.', 'Мы прибрались за десять минут до прихода гостей.', '客人 来 之前 十 分钟 我们 才 收拾 好 。'],
          ['I got locked out in my slippers.', 'Дверь захлопнулась, а я стоял снаружи в тапочках.', '我 穿着 拖鞋 被 锁 在 门外 了 。'],
        ],
        talk: [
          ['A', "It's your turn to take out the trash.|It is your turn to take out the trash.", 'Твоя очередь выносить мусор.', '轮到 你 倒 垃圾 了 。'],
          ['B', 'I did it yesterday.', 'Я выносил вчера.', '我 昨天 倒 过 了 。'],
          ['A', 'That was the recycling.', 'Это был мусор на переработку.', '那 是 可 回收 的 。'],
          ['B', 'Trash is trash.', 'Мусор есть мусор.', '垃圾 就是 垃圾 。'],
        ],
        grammar: [["It's your turn ___ the dishes.", 'to do', ['doing', 'do'], 'После turn нужен to + глагол.', 'turn 后面用 to 加动词。']],
        pick: [
          ['Дверь захлопнулась, ключи остались дома.', '门关上了，钥匙在家里。', 'I got locked out.', ['I got tidied up.', 'I unloaded the door.'], 'Остаться за дверью — get locked out.', '被锁在门外：get locked out。'],
          ['Вчера готовили вы, сегодня должен муж.', '昨天是你做饭，今天该丈夫了。', "It's your turn to cook.", ["It's your queue to cook.", "It's your round for cook."], 'Очередь (кому делать) — turn. Очередь людей — line.', '轮到谁是 turn；排队是 line。'],
        ],
        fix: [['She took off the trash and closed the back door.', 'off', 'out', 'Вынести мусор — take OUT the trash.', '倒垃圾是 take OUT the trash。']],
      },
    ],
  },
  {
    id: 'gp17', field: 'talk', level: 'B2', icon: '📅',
    title: { en: 'Every day: making and changing plans', ru: 'Каждый день: планы и как их менять', zh: '每天：约时间和改计划' },
    tip: {
      ru: '• Something came up — вежливая причина отказаться, без подробностей.\n• Does Friday work for you? — Тебе удобно в пятницу? Работает «день», а не человек.\n• Move up — перенести на РАНЬШЕ, push back — на ПОЗЖЕ.\n• Cancel on me — отменил встречу со мной. Flake on me — просто не пришёл, подвёл.\n• Count me in — я с вами. I\'ll pass — я пас.',
      zh: '• Something came up：礼貌的推辞，不用解释原因。\n• Does Friday work for you? 你周五方便吗？主语是时间，不是人。\n• move up 提前，push back 推后。\n• cancel on me 取消了和我的约；flake on me 放我鸽子。\n• Count me in 算我一个；I\'ll pass 我就不参加了。',
    },
    lessons: [
      {
        id: 'gp17l1', title: { en: 'Yes, no, maybe', ru: 'Да, нет, посмотрим', zh: '去，不去，再看吧' },
        words: [
          f('something came up', 'кое-что случилось, возникли дела', '临时有事', '', 'Вежливо отменить: I can\'t come, something came up.', '礼貌推辞：I can\'t come, something came up。'),
          f('does Friday work for you', 'тебе удобно в пятницу?', '你周五方便吗？', '🗓️', 'Вместо Friday — любое время: Does 3 p.m. work for you?', 'Friday 可换成任何时间：Does 3 p.m. work for you?'),
          f('count me in', 'я с вами, я участвую', '算我一个', '🙋', 'Наоборот — count me out.', '反义：count me out。'),
          f('I\'ll pass', 'я пас, спасибо', '我就不了', '🙅', 'Отказ от еды или планов. Чтобы не звучало резко, добавь thanks.', '拒绝食物或邀请，加 thanks 更客气。'),
          f('we\'ll see', 'посмотрим', '再看吧', '🤷', 'Ни да, ни нет. От родителей обычно значит «нет».', '不置可否；父母说时多半是“不行”。'),
          f('any minute now', 'с минуты на минуту', '随时（就到）', '⌛', 'Вот-вот: He\'ll be here any minute now.', '马上：He\'ll be here any minute now。'),
        ],
        sents: [
          ["I can't come tonight, something came up.|I cannot come tonight, something came up.", 'Я не смогу прийти вечером, появились дела.', '我 今晚 来 不了 ， 临时 有事 。'],
          ['Does Friday work for you?', 'Тебе удобно в пятницу?', '你 周五 方便 吗 ？'],
          ["If there is pizza, count me in.|If there's pizza, count me in.", 'Если будет пицца, я с вами.', '有 披萨 的话 ， 算 我 一 个 。'],
          ["Karaoke again? I'll pass, thanks.|Karaoke again? I will pass, thanks.", 'Опять караоке? Я пас, спасибо.', '又 去 唱歌 ？ 我 就 不 了 ， 谢谢 。'],
          ["Maybe we'll get a dog. We'll see.|Maybe we will get a dog. We will see.", 'Может, заведём собаку. Посмотрим.', '也许 会 养 只 狗 ， 再 看 吧 。'],
          ['The bus should be here any minute now.', 'Автобус должен подойти с минуты на минуту.', '公交车 随时 会 到 。'],
        ],
        talk: [
          ['A', "We're going camping. Are you in?|We are going camping. Are you in?", 'Мы идём в поход. Ты с нами?', '我们 要 去 露营 ， 你 来 吗 ？'],
          ['B', 'Count me in!', 'Я с вами!', '算 我 一 个 ！'],
          ['A', 'We leave at 5 a.m.', 'Выезжаем в 5 утра.', '早上 五点 出发 。'],
          ['B', 'Oh no, something just came up.', 'Ой, у меня как раз появились дела.', '哎呀 ， 我 刚好 临时 有事 。'],
        ],
        pick: [
          ['Вы не можете прийти, но не хотите объяснять почему.', '你来不了，但不想解释原因。', 'Something came up.', ['Something came across.', 'Something counted out.'], 'Возникли дела — something came up.', '临时有事：something came up。'],
          ['Спросите коллегу, удобно ли ему в три.', '问同事三点方便不方便。', 'Does three work for you?', ['Do you work for three?', 'Are you comfortable at three?'], 'Удобно по времени — it works for me.', '时间方便：it works for me。'],
        ],
        fix: [['If you are ordering tacos for everyone, count me on.', 'on', 'in', 'Я участвую — count me IN.', '算我一个是 count me IN。']],
      },
      {
        id: 'gp17l2', title: { en: 'Changing the time', ru: 'Меняем время', zh: '改时间' },
        words: [
          v('move up', 'перенести на раньше', '提前', '⏪', 'Move the meeting up to 2. На позже — push back.', 'move the meeting up to 2；推后是 push back。'),
          v('squeeze in', 'втиснуть (в плотный график)', '挤时间安排', '', 'I can squeeze you in at 4 — говорят врачи и парикмахеры.', '医生、理发师常说：I can squeeze you in at 4。'),
          v('cancel on', 'отменить встречу с кем-то', '取消和（某人）的约', '', 'On показывает, кого подвели: He canceled on me.', 'on 后面是被放鸽子的人：He canceled on me。'),
          v('flake on', 'подвести, не прийти', '放（某人）鸽子', '❄️', 'Разговорное. Такой человек — flaky.', '口语。这样的人叫 flaky。'),
          f('no rush', 'не к спеху', '不急', '🐢', 'Send it when you can, no rush.', 'Send it when you can, no rush。'),
          f('fingers crossed', 'держу кулачки, только бы получилось', '但愿如此，祝好运', '🤞', 'Пальцы скрещивают на удачу.', '交叉手指求好运。'),
        ],
        sents: [
          ['They moved the meeting up to nine.', 'Собрание перенесли на девять, пораньше.', '他们 把 会议 提前 到 九点 。'],
          ['The dentist can squeeze you in tomorrow.', 'Стоматолог может втиснуть вас завтра.', '牙医 明天 可以 挤 时间 给 你 看 。'],
          ['My sister canceled on me an hour before dinner.', 'Сестра отменила нашу встречу за час до ужина.', '晚饭 前 一 小时 ， 我 妹妹 取消 了 和 我 的 约 。'],
          ['He flaked on us twice, so we stopped inviting him.', 'Он дважды нас подвёл, и мы перестали его звать.', '他 放 了 我们 两 次 鸽子 ， 我们 就 不再 请 他 了 。'],
          ['Send me the photos when you can, no rush.', 'Пришли фото, когда сможешь, не к спеху.', '有空 时 把 照片 发给 我 ， 不 急 。'],
          ['The results come today, fingers crossed.', 'Сегодня придут результаты, держим кулачки.', '今天 出 结果 ， 但愿 顺利 。'],
        ],
        talk: [
          ['A', 'Can we move dinner up to six?', 'Можем перенести ужин на шесть, пораньше?', '晚饭 能 提前 到 六点 吗 ？'],
          ['B', "Sure. Please don't flake on me again.|Sure. Please do not flake on me again.", 'Конечно. Только не подводи меня опять.', '可以 。 别 再 放 我 鸽子 了 。'],
          ['A', 'I never flake!', 'Я никогда не подвожу!', '我 从来 不 放 人 鸽子 ！'],
          ['B', 'I ate your birthday cake alone.', 'Я ел твой именинный торт один.', '你 的 生日 蛋糕 是 我 一 个 人 吃 的 。'],
        ],
        pick: [
          ['Встреча была в 15:00, теперь она в 14:00.', '会议原来三点，现在改到两点。', 'They moved it up.', ['They pushed it back.', 'They squeezed it off.'], 'На раньше — move up, на позже — push back.', '提前是 move up，推后是 push back。'],
          ['Друг просто не пришёл и не предупредил.', '朋友没来，也没告诉你。', 'He flaked on me.', ['He moved me up.', 'He squeezed me in.'], 'Подвёл, не пришёл — flake on.', '放鸽子：flake on。'],
        ],
        fix: [['Our babysitter canceled to us at the last minute.', 'to', 'on', 'Отменить встречу с кем-то — cancel ON someone.', '取消和某人的约是 cancel ON someone。']],
      },
      {
        id: 'gp17l3', title: { en: 'A quiet evening', ru: 'Спокойный вечер', zh: '安静的晚上' },
        words: [
          v('stay in', 'остаться дома (вечером)', '待在家里不出门', '🛋️', 'Наоборот — go out.', '反义：go out。'),
          f('get some rest', 'отдохнуть, поспать', '好好休息', '😌', 'Говорят больному или усталому.', '对病人或很累的人说。'),
          f('catch my breath', 'перевести дух', '喘口气', '😮‍💨', 'И после бега, и после тяжёлого дня.', '跑步后或忙碌之后都能用。'),
          f('get some fresh air', 'подышать воздухом', '出去透透气', '🌬️', 'Выйти на улицу ненадолго.', '到外面待一会儿。'),
          v('bundle up', 'тепло одеться, укутаться', '穿暖和点', '🧣', 'Перед выходом на холод: Bundle up!', '出门前说：Bundle up!'),
          f('it\'s been a long day', 'день был тяжёлый', '今天可真累', '🌆', 'Не о длине дня, а об усталости.', '不是说时间长，而是说很累。'),
        ],
        sents: [
          ["Let's stay in and watch a movie.|Let us stay in and watch a movie.", 'Давай останемся дома и посмотрим фильм.', '我们 待在 家里 看 电影 吧 。'],
          ['You look pale, so go get some rest.', 'Ты бледный, иди отдохни.', '你 脸色 不好 ， 去 好好 休息 吧 。'],
          ['Give me a second to catch my breath.', 'Дай мне секунду перевести дух.', '让 我 喘 口气 。'],
          ["I'm going outside to get some fresh air.|I am going outside to get some fresh air.", 'Я выйду подышать воздухом.', '我 出去 透透气 。'],
          ["Bundle up, it's freezing outside.|Bundle up, it is freezing outside.", 'Оденься потеплее, на улице мороз.', '穿 暖和 点 ， 外面 冷 极 了 。'],
          ["It's been a long day, so I'm going to bed.|It has been a long day, so I am going to bed.", 'День был тяжёлый, пойду спать.', '今天 可 真 累 ， 我 去 睡 了 。'],
        ],
        talk: [
          ['A', "It's been a long day.|It has been a long day.", 'День был тяжёлый.', '今天 可 真 累 。'],
          ['B', 'Do you want to stay in tonight?', 'Хочешь остаться дома сегодня?', '今晚 想 待在 家里 吗 ？'],
          ['A', 'Yes. Just us and the couch.', 'Да. Только мы и диван.', '想 ， 就 我们 和 沙发 。'],
          ['B', 'Great. I invited eight people.', 'Отлично. Я пригласил восемь человек.', '太 好 了 ， 我 请 了 八 个 人 。'],
        ],
        pick: [
          ['Ребёнок идёт гулять в мороз. Скажите ему одеться теплее.', '孩子要在大冷天出门，叫他穿暖和点。', 'Bundle up!', ['Stay in up!', 'Catch your bundle!'], 'Тепло одеться — bundle up.', '穿暖和：bundle up。'],
          ['Друзья зовут в клуб, а вы хотите побыть дома.', '朋友叫你去夜店，你想待在家。', "I'd rather stay in.", ["I'd rather stay on.", "I'd rather catch in."], 'Остаться дома — stay in.', '待在家里：stay in。'],
        ],
        fix: [['We climbed five flights of stairs, and I had to take my breath at the top.', 'take', 'catch', 'Перевести дух — CATCH my breath.', '喘口气是 CATCH my breath。']],
      },
    ],
  },
  {
    id: 'gp18', field: 'talk', level: 'B2', icon: '🍜',
    title: { en: 'Every day: food at home and out', ru: 'Каждый день: еда дома и в кафе', zh: '每天：在家吃和在外吃' },
    tip: {
      ru: '• I\'m craving ramen — очень хочется рамена (именно его).\n• I\'m in the mood FOR something spicy — хочется чего-то острого.\n• The milk went bad — молоко испортилось. Не «became bad».\n• Hold the onions — «без лука» при заказе.\n• For here or to go? — здесь или с собой? В США не говорят takeaway.',
      zh: '• I\'m craving ramen：特别想吃拉面。\n• I\'m in the mood FOR something spicy：想吃点辣的。\n• The milk went bad 牛奶坏了，不说 became bad。\n• Hold the onions：点菜时说“不要洋葱”。\n• For here or to go? 在这儿吃还是带走？美国不说 takeaway。',
    },
    lessons: [
      {
        id: 'gp18l1', title: { en: 'What\'s for dinner?', ru: 'Что на ужин?', zh: '晚饭吃什么？' },
        words: [
          f('have a craving for', 'очень хотеть (определённой еды)', '特别想吃', '🤤', 'Глагол: I\'m craving chocolate.', '动词：I\'m craving chocolate。'),
          f('be in the mood for', 'хотеть, быть в настроении для', '想要，有兴致（做、吃）', '', 'О еде, фильме, разговоре. Не в настроении — not in the mood.', '说食物、电影、聊天。没心情是 not in the mood。'),
          v('order in', 'заказать еду на дом', '叫外卖', '🛵', 'Еда приедет домой. Get takeout — забрать самому.', '送到家；自己去取是 get takeout。'),
          w('reheat', 'разогреть (готовую еду)', '重新加热', '♨️', 'Reheat the leftovers in the microwave.', 'reheat the leftovers in the microwave。'),
          f('go bad', 'испортиться (о еде)', '（食物）变质，坏了', '🦠', 'Прошедшее: The chicken went bad.', '过去式：The chicken went bad。'),
          f('grab a bite', 'перекусить на бегу', '随便吃点', '🥪', 'Быстро и просто: grab a bite before class.', '简单快速地吃：grab a bite before class。'),
        ],
        sents: [
          ['I have a craving for dumplings.', 'Мне ужасно хочется пельменей.', '我 特别 想 吃 饺子 。'],
          ['Are you in the mood for something spicy?', 'Хочешь чего-нибудь острого?', '你 想 吃 点 辣 的 吗 ？'],
          ["Nobody wants to cook, so let's order in.|Nobody wants to cook, so let us order in.", 'Никто не хочет готовить, давай закажем еду.', '没 人 想 做饭 ， 我们 叫 外卖 吧 。'],
          ['I reheated the soup for lunch.', 'Я разогрел суп на обед.', '我 把 汤 热 了 当 午饭 。'],
          ['Smell the milk, I think it went bad.', 'Понюхай молоко, кажется, оно испортилось.', '闻闻 这 牛奶 ， 我 觉得 坏 了 。'],
          ["Let's grab a bite before the movie.|Let us grab a bite before the movie.", 'Давай перекусим перед фильмом.', '看 电影 前 我们 随便 吃 点 吧 。'],
        ],
        talk: [
          ['A', 'What are you in the mood for?', 'Чего тебе хочется?', '你 想 吃 什么 ？'],
          ['B', 'Anything is fine.', 'Что угодно.', '什么 都 行 。'],
          ['A', 'Great, sushi.', 'Отлично, суши.', '好 ， 那 吃 寿司 。'],
          ['B', 'Anything but sushi.', 'Что угодно, только не суши.', '除了 寿司 都 行 。'],
        ],
        grammar: [["I'm not in the mood ___ a serious talk.", 'for', ['to', 'of'], 'In the mood FOR + предмет.', 'in the mood 后面用 FOR 加名词。']],
        pick: [
          ['Курица стоит неделю и плохо пахнет.', '鸡肉放了一周，有味道了。', 'The chicken went bad.', ['The chicken became angry.', 'The chicken was reheated up.'], 'Испортиться — go bad.', '变质：go bad。'],
          ['Готовить лень, вы хотите, чтобы еду привезли домой.', '不想做饭，想让人把饭送到家。', "Let's order in.", ["Let's go bad.", "Let's reheat out."], 'Заказать домой — order in.', '叫外卖：order in。'],
        ],
        fix: [['Late at night I often have a craving to salty snacks.', 'to', 'for', 'Тяга к еде — a craving FOR.', '特别想吃某物是 a craving FOR。']],
      },
      {
        id: 'gp18l2', title: { en: 'At the table', ru: 'За столом', zh: '餐桌上' },
        words: [
          f('help yourself', 'угощайся, бери сам', '请随便吃，自己拿', '🍪', 'Help yourself TO some cake.', 'help yourself TO some cake。'),
          f('save room for', 'оставить место для (десерта)', '留点肚子给', '🍰', 'Не наедаться, чтобы влез десерт.', '别吃太饱，还有甜点。'),
          f('an acquired taste', 'на любителя, вкус приходит не сразу', '要慢慢习惯的味道', '🧀', 'Вежливо о странной еде: It\'s an acquired taste.', '委婉评价味道特别的食物：It\'s an acquired taste。'),
          f('hit the spot', 'быть в самый раз (о еде)', '正合口味，吃得真舒服', '🎯', 'Именно то, чего хотелось: That soup hit the spot.', '正是想吃的：That soup hit the spot。'),
          f('to die for', 'просто объедение, потрясающий', '好吃得不得了', '😍', 'О еде и вещах: Her cheesecake is to die for.', '说食物或东西：Her cheesecake is to die for。'),
          f('I could eat', 'я бы поел', '我可以吃点', '🍔', 'Не умираю с голоду, но не откажусь.', '不算很饿，但可以吃。'),
        ],
        sents: [
          ['Help yourself to anything in the fridge.', 'Бери всё, что есть в холодильнике.', '冰箱 里 的 东西 随便 吃 。'],
          ['Save room for the apple pie.', 'Оставь место для яблочного пирога.', '留 点 肚子 吃 苹果派 。'],
          ['Blue cheese is an acquired taste.', 'Голубой сыр на любителя.', '蓝纹 奶酪 要 慢慢 才 吃 得 惯 。'],
          ['Hot tea really hit the spot after the hike.', 'Горячий чай после похода был в самый раз.', '徒步 之后 来 杯 热茶 真 舒服 。'],
          ['The ribs at that place are to die for.', 'Рёбрышки там просто объедение.', '那 家 的 排骨 好吃 得 不得了 。'],
          ["I'm not starving, but I could eat.|I am not starving, but I could eat.", 'Я не умираю с голоду, но поел бы.', '我 不 太 饿 ， 但 可以 吃 点 。'],
        ],
        talk: [
          ['A', 'How do you like my soup?', 'Как тебе мой суп?', '你 觉得 我 的 汤 怎么样 ？'],
          ['B', "It's an acquired taste.|It is an acquired taste.", 'Он на любителя.', '这 味道 要 慢慢 习惯 。'],
          ['A', 'Help yourself to more!', 'Бери ещё!', '再 来 点 吧 ！'],
          ['B', "No, thanks. I'm saving room for dessert.|No, thanks. I am saving room for dessert.", 'Нет, спасибо. Оставляю место для десерта.', '不 了 ， 谢谢 。 我 要 留 点 肚子 吃 甜点 。'],
        ],
        pick: [
          ['Гость стесняется взять печенье. Предложите ему.', '客人不好意思拿饼干，你招呼他。', 'Help yourself!', ['Save yourself!', 'Hit yourself!'], 'Угощайся — help yourself.', '请随便吃：help yourself。'],
          ['Вы мечтали о холодной воде, и она была идеальна.', '你正想喝冰水，喝到了，太舒服了。', 'That hit the spot.', ['That saved the room.', 'That was an acquired spot.'], 'Именно то, что нужно — hit the spot.', '正合心意：hit the spot。'],
        ],
        fix: [['The guests helped themselves with coffee and warm cookies.', 'with', 'to', 'Угощаться чем-то — help yourself TO.', '自己拿东西吃是 help yourself TO。']],
      },
      {
        id: 'gp18l3', title: { en: 'At a café', ru: 'В кафе', zh: '在餐馆' },
        words: [
          f('for here or to go', 'здесь или с собой?', '在这儿吃还是带走？', '🥡', 'Ответ: For here, please. / To go, please.', '回答：For here, please. / To go, please。'),
          f('is this seat taken', 'здесь занято?', '这个座位有人吗？', '💺', 'Свободно — ответ No, go ahead.', '没人坐就回答 No, go ahead。'),
          f('hold the onions', 'без лука, пожалуйста', '不要洋葱', '🧅', 'Hold + что не класть: hold the ice, hold the mayo.', 'hold 加不要的东西：hold the ice, hold the mayo。'),
          f('get a box for', 'взять коробку для (остатков)', '要个盒子打包', '📦', 'Забрать недоеденное: Can I get a box for this?', '打包剩菜：Can I get a box for this?'),
          f('keep the change', 'сдачи не надо', '不用找了', '🪙', 'Change здесь — сдача, мелочь.', 'change 在这里是找的零钱。'),
          f('put your name down', 'записаться (в очередь)', '登记名字排队', '✍️', 'Когда нет свободных столиков: put our name down for a table.', '没有空桌时：put our name down for a table。'),
        ],
        sents: [
          ['Is that for here or to go?', 'Это здесь или с собой?', '在 这儿 吃 还是 带走 ？'],
          ['Excuse me, is this seat taken?', 'Извините, здесь занято?', '请问 ， 这个 座位 有人 吗 ？'],
          ['One burger, please, and hold the onions.', 'Один бургер, пожалуйста, без лука.', '请 来 一 个 汉堡 ， 不要 洋葱 。'],
          ['Could we get a box for the noodles?', 'Можно нам коробку для лапши?', '能 给 个 盒子 打包 这 面条 吗 ？'],
          ['Here is a twenty, keep the change.', 'Вот двадцатка, сдачи не надо.', '给 你 二十 ， 不用 找 了 。'],
          ['We put our name down and waited outside.', 'Мы записались в очередь и ждали снаружи.', '我们 登记 了 名字 ， 在 外面 等 。'],
        ],
        talk: [
          ['A', 'For here or to go?', 'Здесь или с собой?', '在 这儿 吃 还是 带走 ？'],
          ['B', 'To go. And hold the pickles.', 'С собой. И без огурцов.', '带走 ， 不要 酸黄瓜 。'],
          ['A', 'You ordered pickles.', 'Вы заказали огурцы.', '您 点 的 就是 酸黄瓜 。'],
          ['B', 'Oh. Then hold the burger.', 'А. Тогда без бургера.', '哦 ， 那 就 不要 汉堡 了 。'],
        ],
        pick: [
          ['Вы не доели и хотите забрать еду домой.', '你没吃完，想带回家。', 'Can I get a box for this?', ['Can I hold this seat?', 'Can I keep this change?'], 'Коробка для остатков — a box.', '打包盒：a box。'],
          ['Закажите колу без льда.', '点一杯不加冰的可乐。', 'A Coke, hold the ice.', ['A Coke, keep the ice.', 'A Coke, put the ice down.'], 'Не класть что-то — hold the…', '不要某样东西：hold the…'],
        ],
        fix: [['Pay with a ten and tell the driver to hold the change.', 'hold', 'keep', 'Сдачи не надо — KEEP the change.', '不用找了是 KEEP the change。']],
      },
    ],
  },
];
