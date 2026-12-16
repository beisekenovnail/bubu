// The shared course: every word and sentence is written in all six languages, so any language
// can be learned from any other. Column order: en, ru, kk, es, zh, ja.
//   "a|b"   alternatives: the first is shown, all are accepted as answers
//   "x~y"   Chinese / Japanese reading (pinyin / romaji) after the tilde
//   Chinese and Japanese words are separated by spaces; the spaces are removed on screen.
export const COLS = ['en', 'ru', 'kk', 'es', 'zh', 'ja'];

const T = (en, ru, kk, es, zh, ja) => ({ en, ru, kk, es, zh, ja });

export const CORE = [
  {
    id: 'u1', icon: '👋', title: T('Hello', 'Привет', 'Сәлем', 'Hola', '你好', 'こんにちは'),
    lessons: [
      {
        id: 'u1l1', title: T('Greetings', 'Приветствия', 'Сәлемдесу', 'Saludos', '问候', 'あいさつ'),
        words: [
          ['hello|hi', 'привет|здравствуйте', 'сәлем|сәлеметсіз бе', 'hola', '你好~nǐ hǎo', 'こんにちは~konnichiwa'],
          ['thank you|thanks', 'спасибо', 'рақмет', 'gracias', '谢谢~xièxie', 'ありがとう~arigatō'],
          ['yes', 'да', 'иә', 'sí', '对~duì', 'はい~hai'],
          ['no', 'нет', 'жоқ', 'no', '不~bù', 'いいえ~iie'],
          ['goodbye|bye', 'до свидания|пока', 'сау болыңыз|сау бол', 'adiós', '再见~zàijiàn', 'さようなら~sayōnara'],
          ['please', 'пожалуйста', 'өтінемін', 'por favor', '请~qǐng', 'おねがいします~onegaishimasu'],
        ],
        sents: [
          ['Hello, Anna!|Hi, Anna!', 'Привет, Анна!|Здравствуйте, Анна!', 'Сәлем, Анна!', '¡Hola, Ana!', '你好 ， 安娜 ！', 'こんにちは 、 アンナ さん 。'],
          ['Thank you!|Thanks!', 'Спасибо!', 'Рақмет!', '¡Gracias!', '谢谢 ！', 'ありがとう 。'],
          ['Yes, thank you.|Yes, thanks.', 'Да, спасибо.', 'Иә, рақмет.', 'Sí, gracias.', '对 ， 谢谢 。', 'はい 、 ありがとう 。'],
          ['No, thank you.|No, thanks.', 'Нет, спасибо.', 'Жоқ, рақмет.', 'No, gracias.', '不 ， 谢谢 。', 'いいえ 、 けっこう です 。'],
          ['Goodbye, Tom!|Bye, Tom!', 'До свидания, Том!|Пока, Том!', 'Сау бол, Том!', '¡Adiós, Tom!', '再见 ， 汤姆 ！', 'さようなら 、 トム さん 。'],
          ['Tea, please.', 'Чай, пожалуйста.', 'Шай, өтінемін.', 'Té, por favor.', '请 给 我 茶 。', 'おちゃ を おねがいします 。'],
        ],
      },
      {
        id: 'u1l2', title: T('Me and you', 'Я и ты', 'Мен және сен', 'Yo y tú', '我和你', 'わたし と あなた'),
        words: [
          ['I', 'я', 'мен', 'yo', '我~wǒ', 'わたし~watashi'],
          ['you', 'ты', 'сен', 'tú', '你~nǐ', 'あなた~anata'],
          ['he', 'он', 'ол', 'él', '他~tā', 'かれ~kare'],
          ['she', 'она', 'ол', 'ella', '她~tā', 'かのじょ~kanojo'],
          ['name', 'имя', 'есім|ат', 'nombre', '名字~míngzi', 'なまえ~namae'],
          ['fine|well', 'хорошо', 'жақсы', 'bien', '好~hǎo', 'げんき~genki'],
        ],
        sents: [
          ['My name is Anna.', 'Меня зовут Анна.', 'Менің атым Анна.', 'Me llamo Ana.', '我 叫 安娜 。', 'わたし の なまえ は アンナ です 。'],
          ['What is your name?', 'Как тебя зовут?', 'Сенің атың кім?', '¿Cómo te llamas?', '你 叫 什么 名字 ？', 'あなた の なまえ は なん です か ？'],
          ['How are you?', 'Как дела?', 'Қалайсың?', '¿Cómo estás?', '你 好 吗 ？', 'お げんき です か ？'],
          ['I am fine, thank you.|I am fine, thanks.|I am good, thank you.|I am good, thanks.|Fine, thank you.|Fine, thanks.', 'Хорошо, спасибо.|У меня всё хорошо, спасибо.', 'Жақсымын, рақмет.', 'Estoy bien, gracias.', '我 很 好 ， 谢谢 。', 'げんき です 、 ありがとう 。'],
          ['I am Tom.', 'Я Том.', 'Мен Томмын.', 'Soy Tom.|Yo soy Tom.', '我 是 汤姆 。', 'わたし は トム です 。'],
          ['She is Anna.', 'Она Анна.', 'Ол — Анна.', 'Ella es Ana.', '她 是 安娜 。', 'かのじょ は アンナ です 。'],
        ],
      },
      {
        id: 'u1l3', title: T('People', 'Люди', 'Адамдар', 'Personas', '人', 'ひと'),
        words: [
          ['student', 'студент', 'студент', 'estudiante', '学生~xuésheng', 'がくせい~gakusei'],
          ['teacher', 'учитель', 'мұғалім', 'profesor', '老师~lǎoshī', 'せんせい~sensei'],
          ['doctor', 'врач', 'дәрігер', 'médico', '医生~yīshēng', 'いしゃ~isha'],
          ['friend', 'друг', 'дос', 'amigo', '朋友~péngyou', 'ともだち~tomodachi'],
          ['who', 'кто', 'кім', 'quién', '谁~shéi', 'だれ~dare'],
          ['this', 'это', 'бұл', 'este|esto', '这~zhè', 'これ~kore'],
        ],
        sents: [
          ['I am a student.', 'Я студент.', 'Мен студентпін.', 'Soy estudiante.|Yo soy estudiante.', '我 是 学生 。', 'わたし は がくせい です 。'],
          ['He is a teacher.', 'Он учитель.', 'Ол — мұғалім.', 'Él es profesor.', '他 是 老师 。', 'かれ は せんせい です 。'],
          ['Who is this?|Who is that?', 'Кто это?', 'Бұл кім?', '¿Quién es?', '这 是 谁 ？', 'この ひと は だれ です か ？'],
          ['This is my friend.', 'Это мой друг.', 'Бұл — менің досым.', 'Es mi amigo.|Este es mi amigo.', '这 是 我 的 朋友 。', 'この ひと は わたし の ともだち です 。'],
          ['I am not a doctor.', 'Я не врач.', 'Мен дәрігер емеспін.', 'No soy médico.', '我 不 是 医生 。', 'わたし は いしゃ では ありません 。'],
          ['Are you a student?', 'Ты студент?', 'Сен студентсің бе?', '¿Eres estudiante?', '你 是 学生 吗 ？', 'あなた は がくせい です か ？'],
        ],
      },
      {
        id: 'u1l4', title: T('Numbers', 'Числа', 'Сандар', 'Números', '数字', 'かず'),
        words: [
          ['one', 'один', 'бір', 'uno', '一~yī', 'いち~ichi'],
          ['two', 'два', 'екі', 'dos', '二~èr', 'に~ni'],
          ['three', 'три', 'үш', 'tres', '三~sān', 'さん~san'],
          ['four', 'четыре', 'төрт', 'cuatro', '四~sì', 'よん~yon'],
          ['five', 'пять', 'бес', 'cinco', '五~wǔ', 'ご~go'],
          ['ten', 'десять', 'он', 'diez', '十~shí', 'じゅう~jū'],
        ],
        sents: [
          ['One, two, three.', 'Один, два, три.', 'Бір, екі, үш.', 'Uno, dos, tres.', '一 ， 二 ， 三 。', 'いち 、 に 、 さん 。'],
          ['I have two friends.', 'У меня два друга.', 'Менің екі досым бар.', 'Tengo dos amigos.', '我 有 两 个 朋友 。', 'わたし は ともだち が ふたり います 。'],
          ['five students', 'пять студентов', 'бес студент', 'cinco estudiantes', '五 个 学生', 'がくせい ごにん'],
          ['Four and five.', 'Четыре и пять.', 'Төрт және бес.', 'Cuatro y cinco.', '四 和 五 。', 'よん と ご 。'],
          ['ten books', 'десять книг', 'он кітап', 'diez libros', '十 本 书', 'じゅっさつ の ほん'],
          ['three teachers', 'три учителя', 'үш мұғалім', 'tres profesores', '三 个 老师', 'せんせい さんにん'],
        ],
      },
    ],
  },
  {
    id: 'u2', icon: '👨‍👩‍👧', title: T('Family', 'Семья', 'Отбасы', 'Familia', '家庭', 'かぞく'),
    lessons: [
      {
        id: 'u2l1', title: T('Family', 'Семья', 'Отбасы', 'La familia', '家人', 'かぞく'),
        words: [
          ['mother|mom', 'мама|мать', 'ана', 'madre|mamá', '妈妈~māma', 'はは|おかあさん~haha'],
          ['father|dad', 'папа|отец', 'әке', 'padre|papá', '爸爸~bàba', 'ちち|おとうさん~chichi'],
          ['older brother', 'старший брат', 'аға', 'hermano mayor', '哥哥~gēge', 'あに|おにいさん~ani'],
          ['older sister', 'старшая сестра', 'әпке', 'hermana mayor', '姐姐~jiějie', 'あね|おねえさん~ane'],
          ['child', 'ребёнок', 'бала', 'niño', '孩子~háizi', 'こども~kodomo'],
          ['family', 'семья', 'отбасы', 'familia', '家人~jiārén', 'かぞく~kazoku'],
        ],
        sents: [
          ['This is my mother.|This is my mom.', 'Это моя мама.|Это моя мать.', 'Бұл — менің анам.', 'Esta es mi madre.|Es mi madre.|Esta es mi mamá.', '这 是 我 妈妈 。', 'こちら は わたし の はは です 。'],
          ['My father is a doctor.|My dad is a doctor.', 'Мой папа врач.|Мой отец врач.', 'Менің әкем — дәрігер.', 'Mi padre es médico.|Mi papá es médico.', '我 爸爸 是 医生 。', 'わたし の ちち は いしゃ です 。'],
          ['I have an older brother.', 'У меня есть старший брат.', 'Менің ағам бар.', 'Tengo un hermano mayor.', '我 有 一 个 哥哥 。', 'わたし は あに が います 。'],
          ['Do you have an older sister?', 'У тебя есть старшая сестра?', 'Сенің әпкең бар ма?', '¿Tienes una hermana mayor?', '你 有 姐姐 吗 ？', 'あなた は おねえさん が います か ？'],
          ['My family is big.|I have a big family.', 'Моя семья большая.|У меня большая семья.', 'Менің отбасым үлкен.', 'Mi familia es grande.', '我 的 家人 很 多 。', 'わたし は かぞく が おおい です 。'],
          ['The child is small.', 'Ребёнок маленький.', 'Бала кішкентай.', 'El niño es pequeño.', '孩子 很 小 。', 'こども は ちいさい です 。'],
        ],
      },
      {
        id: 'u2l2', title: T('Home and pets', 'Дом и питомцы', 'Үй және жануарлар', 'Casa y mascotas', '家和宠物', 'いえ と ペット'),
        words: [
          ['house|home', 'дом', 'үй', 'casa', '家~jiā', 'いえ~ie'],
          ['dog', 'собака', 'ит', 'perro', '狗~gǒu', 'いぬ~inu'],
          ['cat', 'кошка', 'мысық', 'gato', '猫~māo', 'ねこ~neko'],
          ['my', 'мой|моя|моё', 'менің', 'mi', '我的~wǒ de', 'わたしの~watashi no'],
          ['your', 'твой|твоя|твоё', 'сенің', 'tu', '你的~nǐ de', 'あなたの~anata no'],
          ['our', 'наш|наша|наше', 'біздің', 'nuestro|nuestra', '我们的~wǒmen de', 'わたしたちの~watashitachi no'],
        ],
        sents: [
          ['This is my house.', 'Это мой дом.', 'Бұл — менің үйім.', 'Esta es mi casa.', '这 是 我 的 家 。', 'これ は わたし の いえ です 。'],
          ['Your dog is big.', 'Твоя собака большая.', 'Сенің итің үлкен.', 'Tu perro es grande.', '你 的 狗 很 大 。', 'あなた の いぬ は おおきい です 。'],
          ['Our cat is small.', 'Наша кошка маленькая.', 'Біздің мысығымыз кішкентай.', 'Nuestro gato es pequeño.', '我们 的 猫 很 小 。', 'わたしたち の ねこ は ちいさい です 。'],
          ['Is this your cat?', 'Это твоя кошка?', 'Бұл сенің мысығың ба?', '¿Es tu gato?', '这 是 你 的 猫 吗 ？', 'これ は あなた の ねこ です か ？'],
          ['The dog is at home.', 'Собака дома.', 'Ит үйде.', 'El perro está en casa.', '狗 在 家 。', 'いぬ は いえ に います 。'],
        ],
      },
      {
        id: 'u2l3', title: T('Describing things', 'Какой?', 'Қандай?', 'Describir', '描述', 'ようす'),
        words: [
          ['big', 'большой', 'үлкен', 'grande', '大~dà', 'おおきい~ōkii'],
          ['small|little', 'маленький', 'кішкентай', 'pequeño', '小~xiǎo', 'ちいさい~chiisai'],
          ['new', 'новый', 'жаңа', 'nuevo', '新~xīn', 'あたらしい~atarashii'],
          ['old', 'старый', 'ескі', 'viejo', '旧~jiù', 'ふるい~furui'],
          ['beautiful', 'красивый', 'әдемі', 'bonito|hermoso', '漂亮~piàoliang', 'きれい~kirei'],
          ['very', 'очень', 'өте', 'muy', '非常~fēicháng', 'とても~totemo'],
        ],
        sents: [
          ['The house is new.', 'Дом новый.', 'Үй жаңа.', 'La casa es nueva.', '房子 很 新 。', 'いえ は あたらしい です 。'],
          ['My phone is old.', 'Мой телефон старый.', 'Менің телефоным ескі.', 'Mi teléfono es viejo.', '我 的 手机 很 旧 。', 'わたし の スマホ は ふるい です 。'],
          ['The city is very beautiful.', 'Город очень красивый.', 'Қала өте әдемі.', 'La ciudad es muy bonita.', '城市 非常 漂亮 。', 'まち は とても きれい です 。'],
          ['The cat is very small.', 'Кошка очень маленькая.', 'Мысық өте кішкентай.', 'El gato es muy pequeño.', '猫 非常 小 。', 'ねこ は とても ちいさい です 。'],
          ['This is a new book.', 'Это новая книга.', 'Бұл — жаңа кітап.', 'Es un libro nuevo.', '这 是 一 本 新 书 。', 'これ は あたらしい ほん です 。'],
        ],
      },
      {
        id: 'u2l4', title: T('I have', 'У меня есть', 'Менде бар', 'Tengo', '我有', 'もって います'),
        words: [
          ['book', 'книга', 'кітап', 'libro', '书~shū', 'ほん~hon'],
          ['pen', 'ручка', 'қалам', 'bolígrafo', '笔~bǐ', 'ペン~pen'],
          ['phone', 'телефон', 'телефон', 'teléfono', '手机~shǒujī', 'スマホ~sumaho'],
          ['bag', 'сумка', 'сөмке', 'bolso|mochila', '包~bāo', 'かばん~kaban'],
          ['I have', 'у меня есть', 'менде бар', 'tengo', '我有~wǒ yǒu', 'もっています~motte imasu'],
          ['and', 'и', 'және', 'y', '和~hé', 'と~to'],
        ],
        sents: [
          ['I have a book.', 'У меня есть книга.', 'Менде кітап бар.', 'Tengo un libro.', '我 有 一 本 书 。', 'わたし は ほん を もって います 。'],
          ["I don't have a pen.|I do not have a pen.|I have no pen.", 'У меня нет ручки.', 'Менде қалам жоқ.', 'No tengo bolígrafo.', '我 没有 笔 。', 'わたし は ペン を もって いません 。'],
          ['Do you have a phone?', 'У тебя есть телефон?', 'Сенде телефон бар ма?', '¿Tienes teléfono?', '你 有 手机 吗 ？', 'あなた は スマホ を もって います か ？'],
          ['She has a cat and a dog.', 'У неё есть кошка и собака.', 'Оның мысығы мен иті бар.', 'Ella tiene un gato y un perro.', '她 有 一 只 猫 和 一 只 狗 。', 'かのじょ は ねこ と いぬ を かって います 。'],
          ['The book is in the bag.', 'Книга в сумке.', 'Кітап сөмкеде.', 'El libro está en el bolso.', '书 在 包 里 。', 'ほん は かばん の なか に あります 。'],
        ],
      },
    ],
  },
  {
    id: 'u3', icon: '🍎', title: T('Food', 'Еда', 'Тамақ', 'Comida', '食物', 'たべもの'),
    lessons: [
      {
        id: 'u3l1', title: T('Food and drinks', 'Еда и напитки', 'Тамақ пен сусын', 'Comida y bebida', '吃的和喝的', 'たべもの と のみもの'),
        words: [
          ['water', 'вода', 'су', 'agua', '水~shuǐ', 'みず~mizu'],
          ['tea', 'чай', 'шай', 'té', '茶~chá', 'おちゃ~ocha'],
          ['bread', 'хлеб', 'нан', 'pan', '面包~miànbāo', 'パン~pan'],
          ['apple', 'яблоко', 'алма', 'manzana', '苹果~píngguǒ', 'りんご~ringo'],
          ['milk', 'молоко', 'сүт', 'leche', '牛奶~niúnǎi', 'ぎゅうにゅう~gyūnyū'],
          ['meat', 'мясо', 'ет', 'carne', '肉~ròu', 'にく~niku'],
        ],
        sents: [
          ['I drink tea.', 'Я пью чай.', 'Мен шай ішемін.', 'Bebo té.|Yo bebo té.', '我 喝 茶 。', 'わたし は おちゃ を のみます 。'],
          ['He eats bread.', 'Он ест хлеб.', 'Ол нан жейді.', 'Él come pan.', '他 吃 面包 。', 'かれ は パン を たべます 。'],
          ['The apple is tasty.|The apple is delicious.', 'Яблоко вкусное.', 'Алма дәмді.', 'La manzana está rica.|La manzana es deliciosa.', '苹果 很 好吃 。', 'りんご は おいしい です 。'],
          ['Water, please.', 'Воды, пожалуйста.', 'Су, өтінемін.', 'Agua, por favor.', '请 给 我 水 。', 'みず を おねがいします 。'],
          ['Is there milk?|Is there any milk?', 'Есть молоко?', 'Сүт бар ма?', '¿Hay leche?', '有 牛奶 吗 ？', 'ぎゅうにゅう は あります か ？'],
          ["I don't eat meat.|I do not eat meat.", 'Я не ем мясо.', 'Мен ет жемеймін.', 'No como carne.', '我 不 吃 肉 。', 'わたし は にく を たべません 。'],
        ],
      },
      {
        id: 'u3l2', title: T('I want, I like', 'Хочу и люблю', 'Қалаймын, ұнатамын', 'Quiero, me gusta', '想要和喜欢', 'ほしい・すき'),
        words: [
          ['I eat', 'я ем', 'жеймін', 'como', '我吃~wǒ chī', 'たべます~tabemasu'],
          ['I drink', 'я пью', 'ішемін', 'bebo', '我喝~wǒ hē', 'のみます~nomimasu'],
          ['I want', 'я хочу', 'қалаймын', 'quiero', '我想要~wǒ xiǎng yào', 'ほしいです~hoshii desu'],
          ['I like', 'мне нравится|я люблю', 'ұнатамын', 'me gusta', '我喜欢~wǒ xǐhuan', 'すきです~suki desu'],
          ['coffee', 'кофе', 'кофе', 'café', '咖啡~kāfēi', 'コーヒー~kōhī'],
          ['what', 'что', 'не', 'qué', '什么~shénme', 'なに~nani'],
        ],
        sents: [
          ['I like coffee.', 'Я люблю кофе.|Мне нравится кофе.', 'Мен кофені ұнатамын.', 'Me gusta el café.', '我 喜欢 咖啡 。', 'わたし は コーヒー が すき です 。'],
          ['I want water.', 'Я хочу воды.|Я хочу воду.', 'Мен су қалаймын.', 'Quiero agua.', '我 想 喝 水 。', 'みず が ほしい です 。'],
          ['What do you want?', 'Что ты хочешь?', 'Сен не қалайсың?', '¿Qué quieres?', '你 想 要 什么 ？', 'なに が ほしい です か ？'],
          ['She drinks coffee.', 'Она пьёт кофе.', 'Ол кофе ішеді.', 'Ella bebe café.', '她 喝 咖啡 。', 'かのじょ は コーヒー を のみます 。'],
          ['We eat apples.', 'Мы едим яблоки.', 'Біз алма жейміз.', 'Comemos manzanas.', '我们 吃 苹果 。', 'わたしたち は りんご を たべます 。'],
          ['I love tea.', 'Я очень люблю чай.|Я люблю чай.', 'Мен шайды жақсы көремін.', 'Me encanta el té.', '我 很 喜欢 茶 。', 'わたし は おちゃ が だいすき です 。'],
        ],
      },
      {
        id: 'u3l3', title: T('At the café', 'В кафе', 'Кафеде', 'En la cafetería', '在咖啡馆', 'カフェ で'),
        words: [
          ['cup', 'чашка', 'кесе', 'taza', '杯~bēi', 'カップ~kappu'],
          ['sugar', 'сахар', 'қант', 'azúcar', '糖~táng', 'さとう~satō'],
          ['hot', 'горячий', 'ыстық', 'caliente', '热~rè', 'あつい~atsui'],
          ['cold', 'холодный', 'суық', 'frío', '冷~lěng', 'つめたい~tsumetai'],
          ['menu', 'меню', 'мәзір', 'menú', '菜单~càidān', 'メニュー~menyū'],
          ['café', 'кафе', 'кафе', 'cafetería', '咖啡馆~kāfēiguǎn', 'カフェ~kafe'],
        ],
        sents: [
          ['A cup of tea, please.|One cup of tea, please.', 'Чашку чая, пожалуйста.', 'Бір кесе шай, өтінемін.', 'Una taza de té, por favor.', '请 给 我 一 杯 茶 。', 'おちゃ を いっぱい おねがいします 。'],
          ['The tea is hot.', 'Чай горячий.', 'Шай ыстық.', 'El té está caliente.', '茶 很 热 。', 'おちゃ は あつい です 。'],
          ['Cold water, please.', 'Холодную воду, пожалуйста.', 'Суық су, өтінемін.', 'Agua fría, por favor.', '请 给 我 冰 水 。', 'つめたい みず を おねがいします 。'],
          ['Coffee without sugar.', 'Кофе без сахара.', 'Қантсыз кофе.', 'Café sin azúcar.', '咖啡 不 加 糖 。', 'さとう なし の コーヒー 。'],
          ['The menu, please.', 'Меню, пожалуйста.', 'Мәзірді беріңізші.', 'El menú, por favor.', '请 给 我 菜单 。', 'メニュー を おねがいします 。'],
          ['The café is small.', 'Кафе маленькое.', 'Кафе кішкентай.', 'La cafetería es pequeña.', '咖啡馆 很 小 。', 'カフェ は ちいさい です 。'],
        ],
      },
      {
        id: 'u3l4', title: T('Meals', 'Обед', 'Ас', 'Las comidas', '饭菜', 'しょくじ'),
        words: [
          ['soup', 'суп', 'сорпа', 'sopa', '汤~tāng', 'スープ~sūpu'],
          ['fish', 'рыба', 'балық', 'pescado', '鱼~yú', 'さかな~sakana'],
          ['rice', 'рис', 'күріш', 'arroz', '米饭~mǐfàn', 'ごはん~gohan'],
          ['fruit', 'фрукты', 'жеміс', 'fruta', '水果~shuǐguǒ', 'くだもの~kudamono'],
          ['tasty|delicious', 'вкусный', 'дәмді', 'rico|delicioso', '好吃~hǎochī', 'おいしい~oishii'],
          ['guest', 'гость', 'қонақ', 'invitado', '客人~kèrén', 'おきゃくさん~okyakusan'],
        ],
        sents: [
          ['The soup is very tasty.|The soup is very delicious.', 'Суп очень вкусный.', 'Сорпа өте дәмді.', 'La sopa está muy rica.', '汤 很 好喝 。', 'スープ は とても おいしい です 。'],
          ['We eat rice and fish.', 'Мы едим рис и рыбу.', 'Біз күріш пен балық жейміз.', 'Comemos arroz y pescado.', '我们 吃 米饭 和 鱼 。', 'わたしたち は ごはん と さかな を たべます 。'],
          ['The guests drink tea.', 'Гости пьют чай.', 'Қонақтар шай ішеді.', 'Los invitados beben té.', '客人 喝 茶 。', 'おきゃくさん は おちゃ を のみます 。'],
          ['I love fruit.|I like fruit.', 'Я люблю фрукты.', 'Мен жемісті жақсы көремін.', 'Me encanta la fruta.|Me gusta la fruta.', '我 喜欢 水果 。', 'わたし は くだもの が すき です 。'],
          ['Kumis is a Kazakh drink.', 'Кумыс — казахский напиток.', 'Қымыз — қазақтың сусыны.', 'El kumis es una bebida kazaja.', '马奶酒 是 哈萨克 的 饮料 。', 'クミス は カザフ の のみもの です 。'],
        ],
      },
    ],
  },
  {
    id: 'u4', icon: '🏙️', title: T('City', 'Город', 'Қала', 'Ciudad', '城市', 'まち'),
    lessons: [
      {
        id: 'u4l1', title: T('Places', 'Места', 'Орындар', 'Lugares', '地方', 'ばしょ'),
        words: [
          ['city', 'город', 'қала', 'ciudad', '城市~chéngshì', 'まち~machi'],
          ['street', 'улица', 'көше', 'calle', '街~jiē', 'みち~michi'],
          ['school', 'школа', 'мектеп', 'escuela', '学校~xuéxiào', 'がっこう~gakkō'],
          ['shop|store', 'магазин', 'дүкен', 'tienda', '商店~shāngdiàn', 'みせ~mise'],
          ['park', 'парк', 'саябақ', 'parque', '公园~gōngyuán', 'こうえん~kōen'],
          ['where', 'где', 'қайда', 'dónde', '哪里~nǎlǐ', 'どこ~doko'],
        ],
        sents: [
          ['Where is the school?', 'Где школа?', 'Мектеп қайда?', '¿Dónde está la escuela?', '学校 在 哪里 ？', 'がっこう は どこ です か ？'],
          ['The shop is here.|The store is here.', 'Магазин здесь.', 'Дүкен осында.', 'La tienda está aquí.', '商店 在 这里 。', 'みせ は ここ です 。'],
          ['The park is big.', 'Парк большой.', 'Саябақ үлкен.', 'El parque es grande.', '公园 很 大 。', 'こうえん は おおきい です 。'],
          ['This street is long.', 'Эта улица длинная.', 'Бұл көше ұзын.', 'Esta calle es larga.', '这 条 街 很 长 。', 'この みち は ながい です 。'],
          ['Where is the park?', 'Где парк?', 'Саябақ қайда?', '¿Dónde está el parque?', '公园 在 哪里 ？', 'こうえん は どこ です か ？'],
        ],
      },
      {
        id: 'u4l2', title: T('Where I live', 'Где я живу', 'Қайда тұрамын', 'Dónde vivo', '我住在哪里', 'すんで いる ところ'),
        words: [
          ['I live', 'я живу', 'тұрамын', 'vivo', '我住~wǒ zhù', 'すんでいます~sunde imasu'],
          ['at home', 'дома', 'үйде', 'en casa', '在家~zài jiā', 'いえに~ie ni'],
          ['work', 'работа', 'жұмыс', 'trabajo', '工作~gōngzuò', 'しごと~shigoto'],
          ['here', 'здесь', 'осында', 'aquí', '这里~zhèlǐ', 'ここ~koko'],
          ['there', 'там', 'сонда', 'allí', '那里~nàlǐ', 'そこ~soko'],
          ['we', 'мы', 'біз', 'nosotros', '我们~wǒmen', 'わたしたち~watashitachi'],
        ],
        sents: [
          ['I live in Almaty.', 'Я живу в Алматы.', 'Мен Алматыда тұрамын.', 'Vivo en Almaty.', '我 住 在 阿拉木图 。', 'わたし は アルマトイ に すんで います 。'],
          ['Where do you live?', 'Где ты живёшь?', 'Сен қайда тұрасың?', '¿Dónde vives?', '你 住 在 哪里 ？', 'あなた は どこ に すんで います か ？'],
          ['We are at home.', 'Мы дома.', 'Біз үйдеміз.', 'Estamos en casa.', '我们 在 家 。', 'わたしたち は いえ に います 。'],
          ['She is at work.', 'Она на работе.', 'Ол жұмыста.', 'Ella está en el trabajo.', '她 在 上班 。', 'かのじょ は しごと ちゅう です 。'],
          ['The children are at school.', 'Дети в школе.', 'Балалар мектепте.', 'Los niños están en la escuela.', '孩子 们 在 学校 。', 'こどもたち は がっこう に います 。'],
          ['My friend lives there.', 'Мой друг живёт там.', 'Менің досым сонда тұрады.', 'Mi amigo vive allí.', '我 的 朋友 住 在 那里 。', 'わたし の ともだち は そこ に すんで います 。'],
        ],
      },
      {
        id: 'u4l3', title: T('Going places', 'Куда идём', 'Қайда барамыз', '¿Adónde vas?', '去哪儿', 'どこ へ いく'),
        words: [
          ['I go|I am going', 'я иду|я еду', 'барамын', 'voy', '我去~wǒ qù', 'いきます~ikimasu'],
          ['today', 'сегодня', 'бүгін', 'hoy', '今天~jīntiān', 'きょう~kyō'],
          ['tomorrow', 'завтра', 'ертең', 'mañana', '明天~míngtiān', 'あした~ashita'],
          ['to come', 'приходить', 'келу', 'venir', '来~lái', 'くる~kuru'],
          ['now', 'сейчас', 'қазір', 'ahora', '现在~xiànzài', 'いま~ima'],
          ['home (to home)', 'домой', 'үйге', 'a casa', '回家~huí jiā', 'いえに~ie ni'],
        ],
        sents: [
          ['I am going to the shop.|I go to the shop.|I am going to the store.|I go to the store.', 'Я иду в магазин.', 'Мен дүкенге барамын.', 'Voy a la tienda.', '我 去 商店 。', 'わたし は みせ に いきます 。'],
          ['Tomorrow I am going to Astana.|I am going to Astana tomorrow.|Tomorrow I go to Astana.', 'Завтра я еду в Астану.', 'Ертең мен Астанаға барамын.', 'Mañana voy a Astaná.', '明天 我 去 阿斯塔纳 。', 'あした わたし は アスタナ に いきます 。'],
          ['Today we are going to the park.|We are going to the park today.|Today we go to the park.', 'Сегодня мы идём в парк.', 'Бүгін біз саябаққа барамыз.', 'Hoy vamos al parque.', '今天 我们 去 公园 。', 'きょう わたしたち は こうえん に いきます 。'],
          ['He is coming home.|He comes home.', 'Он идёт домой.', 'Ол үйге келеді.', 'Él viene a casa.', '他 回 家 。', 'かれ は いえ に かえります 。'],
          ['Where are you going?', 'Куда ты идёшь?', 'Сен қайда барасың?', '¿Adónde vas?', '你 去 哪里 ？', 'どこ に いきます か ？'],
          ['I am at home now.|Now I am at home.', 'Я сейчас дома.|Сейчас я дома.', 'Мен қазір үйдемін.', 'Ahora estoy en casa.|Estoy en casa ahora.', '我 现在 在 家 。', 'わたし は いま いえ に います 。'],
        ],
      },
      {
        id: 'u4l4', title: T('Transport', 'Транспорт', 'Көлік', 'Transporte', '交通', 'のりもの'),
        words: [
          ['bus', 'автобус', 'автобус', 'autobús', '公交车~gōngjiāochē', 'バス~basu'],
          ['taxi', 'такси', 'такси', 'taxi', '出租车~chūzūchē', 'タクシー~takushī'],
          ['train', 'поезд', 'пойыз', 'tren', '火车~huǒchē', 'でんしゃ~densha'],
          ['plane|airplane', 'самолёт', 'ұшақ', 'avión', '飞机~fēijī', 'ひこうき~hikōki'],
          ['on foot', 'пешком', 'жаяу', 'a pie', '走路~zǒulù', 'あるいて~aruite'],
          ['by bus', 'на автобусе', 'автобуспен', 'en autobús', '坐公交车~zuò gōngjiāochē', 'バスで~basu de'],
        ],
        sents: [
          ['I go by bus.|I travel by bus.', 'Я еду на автобусе.', 'Мен автобуспен барамын.', 'Voy en autobús.', '我 坐 公交车 去 。', 'わたし は バス で いきます 。'],
          ['He walks to school.|He goes to school on foot.', 'Он идёт в школу пешком.', 'Ол мектепке жаяу барады.', 'Él va a la escuela a pie.', '他 走路 去 学校 。', 'かれ は あるいて がっこう に いきます 。'],
          ['Where is the taxi?', 'Где такси?', 'Такси қайда?', '¿Dónde está el taxi?', '出租车 在 哪里 ？', 'タクシー は どこ です か ？'],
          ['The train is new.', 'Поезд новый.', 'Пойыз жаңа.', 'El tren es nuevo.', '火车 很 新 。', 'でんしゃ は あたらしい です 。'],
          ['We are going by plane.|We go by plane.', 'Мы летим на самолёте.', 'Біз ұшақпен барамыз.', 'Vamos en avión.', '我们 坐 飞机 去 。', 'わたしたち は ひこうき で いきます 。'],
        ],
      },
    ],
  },
  {
    id: 'u5', icon: '⏰', title: T('Time', 'Время', 'Уақыт', 'El tiempo', '时间', 'じかん'),
    lessons: [
      {
        id: 'u5l1', title: T('Time of day', 'Время суток', 'Тәулік', 'Las horas', '一天', 'いちにち'),
        words: [
          ['time', 'время', 'уақыт', 'tiempo', '时间~shíjiān', 'じかん~jikan'],
          ['hour', 'час', 'сағат', 'hora', '小时~xiǎoshí', 'いちじかん~ichijikan'],
          ['morning', 'утро', 'таң', 'la mañana', '早上~zǎoshang', 'あさ~asa'],
          ['evening', 'вечер', 'кеш', 'la tarde|la noche', '晚上~wǎnshang', 'よる~yoru'],
          ['day', 'день', 'күн', 'el día', '天~tiān', 'ひ~hi'],
          ['week', 'неделя', 'апта', 'la semana', '星期~xīngqī', 'しゅう~shū'],
        ],
        sents: [
          ['What time is it?', 'Который час?|Сколько времени?', 'Сағат неше?', '¿Qué hora es?', '现在 几 点 ？', 'いま なんじ です か ？'],
          ["It is three o'clock.|It's three o'clock.|Three o'clock.", 'Сейчас три часа.|Три часа.', 'Сағат үш.', 'Son las tres.', '现在 三 点 。', 'さんじ です 。'],
          ['In the morning I drink tea.|I drink tea in the morning.', 'Утром я пью чай.', 'Таңертең мен шай ішемін.', 'Por la mañana bebo té.', '我 早上 喝 茶 。', 'わたし は あさ おちゃ を のみます 。'],
          ['In the evening she reads.|She reads in the evening.', 'Вечером она читает.', 'Кешке ол кітап оқиды.', 'Por la tarde ella lee.', '她 晚上 看书 。', 'かのじょ は よる ほん を よみます 。'],
          ["I have no time.|I don't have time.|I do not have time.", 'У меня нет времени.', 'Менің уақытым жоқ.', 'No tengo tiempo.', '我 没有 时间 。', 'わたし は じかん が ありません 。'],
          ['A week has seven days.|One week has seven days.', 'В неделе семь дней.', 'Аптада жеті күн бар.', 'Una semana tiene siete días.', '一 个 星期 有 七 天 。', 'いっしゅうかん は なのか です 。'],
        ],
      },
      {
        id: 'u5l2', title: T('Every day', 'Каждый день', 'Күн сайын', 'Cada día', '日常', 'まいにち'),
        words: [
          ['I read', 'я читаю', 'оқимын', 'leo', '我看书~wǒ kàn shū', 'よみます~yomimasu'],
          ['I write', 'я пишу', 'жазамын', 'escribo', '我写~wǒ xiě', 'かきます~kakimasu'],
          ['I work', 'я работаю', 'жұмыс істеймін', 'trabajo', '我工作~wǒ gōngzuò', 'はたらきます~hatarakimasu'],
          ['I speak', 'я говорю', 'сөйлеймін', 'hablo', '我说~wǒ shuō', 'はなします~hanashimasu'],
          ['language', 'язык', 'тіл', 'idioma', '语言~yǔyán', 'ことば~kotoba'],
          ['a little', 'немного', 'аздап', 'un poco', '一点儿~yìdiǎnr', 'すこし~sukoshi'],
        ],
        sents: [
          ['I am learning Kazakh.|I study Kazakh.|I am studying Kazakh.|I learn Kazakh.', 'Я учу казахский язык.|Я учу казахский.', 'Мен қазақ тілін үйренемін.', 'Estudio kazajo.|Aprendo kazajo.', '我 学习 哈萨克语 。', 'わたし は カザフご を べんきょう します 。'],
          ['Do you speak Russian?', 'Ты говоришь по-русски?', 'Сен орысша сөйлейсің бе?', '¿Hablas ruso?', '你 会 说 俄语 吗 ？', 'あなた は ロシアご を はなします か ？'],
          ['I speak a little.|I speak a bit.', 'Я говорю немного.|Я немного говорю.', 'Мен аздап сөйлеймін.', 'Hablo un poco.', '我 会 说 一点儿 。', 'すこし はなします 。'],
          ['He works at a bank.|He works in a bank.', 'Он работает в банке.', 'Ол банкте жұмыс істейді.', 'Él trabaja en un banco.', '他 在 银行 工作 。', 'かれ は ぎんこう で はたらいて います 。'],
          ['I am writing a letter.|I write a letter.', 'Я пишу письмо.', 'Мен хат жазып отырмын.|Мен хат жазамын.', 'Escribo una carta.', '我 在 写 信 。', 'わたし は てがみ を かいて います 。'],
          ['She reads every day.', 'Она читает каждый день.', 'Ол күн сайын оқиды.', 'Ella lee todos los días.', '她 每天 看书 。', 'かのじょ は まいにち ほん を よみます 。'],
        ],
      },
      {
        id: 'u5l3', title: T('Weather', 'Погода', 'Ауа райы', 'El clima', '天气', 'てんき'),
        words: [
          ['weather', 'погода', 'ауа райы', 'el clima|el tiempo', '天气~tiānqì', 'てんき~tenki'],
          ['rain', 'дождь', 'жаңбыр', 'la lluvia', '雨~yǔ', 'あめ~ame'],
          ['snow', 'снег', 'қар', 'la nieve', '雪~xuě', 'ゆき~yuki'],
          ['warm', 'тёплый', 'жылы', 'cálido', '暖和~nuǎnhuo', 'あたたかい~atatakai'],
          ['summer', 'лето', 'жаз', 'el verano', '夏天~xiàtiān', 'なつ~natsu'],
          ['winter', 'зима', 'қыс', 'el invierno', '冬天~dōngtiān', 'ふゆ~fuyu'],
        ],
        sents: [
          ['It is cold today.|Today it is cold.', 'Сегодня холодно.', 'Бүгін суық.', 'Hoy hace frío.', '今天 很 冷 。', 'きょう は さむい です 。'],
          ['It is raining.', 'Идёт дождь.', 'Жаңбыр жауып тұр.', 'Está lloviendo.', '下雨 了 。', 'あめ が ふって います 。'],
          ['The weather is good.|The weather is nice.', 'Погода хорошая.', 'Ауа райы жақсы.', 'Hace buen tiempo.', '天气 很 好 。', 'てんき が いい です 。'],
          ['It is warm in summer.|In summer it is warm.', 'Летом тепло.', 'Жазда жылы.', 'En verano hace calor.', '夏天 很 暖和 。', 'なつ は あたたかい です 。'],
          ['There is a lot of snow in winter.|In winter there is a lot of snow.', 'Зимой много снега.', 'Қыста қар көп.', 'En invierno hay mucha nieve.', '冬天 雪 很 多 。', 'ふゆ は ゆき が おおい です 。'],
        ],
      },
      {
        id: 'u5l4', title: T('Yesterday', 'Вчера', 'Кеше', 'Ayer', '昨天', 'きのう'),
        words: [
          ['yesterday', 'вчера', 'кеше', 'ayer', '昨天~zuótiān', 'きのう~kinō'],
          ['I went', 'я ходил|я ходила|я ездил|я ездила', 'бардым', 'fui', '我去了~wǒ qù le', 'いきました~ikimashita'],
          ['I saw', 'я видел|я видела', 'көрдім', 'vi', '我看了~wǒ kàn le', 'みました~mimashita'],
          ['film|movie', 'фильм', 'фильм', 'película', '电影~diànyǐng', 'えいが~eiga'],
          ['came', 'пришёл|пришла', 'келді', 'vino', '来了~lái le', 'きました~kimashita'],
          ['interesting', 'интересный', 'қызық', 'interesante', '有意思~yǒu yìsi', 'おもしろい~omoshiroi'],
        ],
        sents: [
          ['Yesterday I went to the shop.|I went to the shop yesterday.|Yesterday I went to the store.|I went to the store yesterday.', 'Вчера я ходил в магазин.|Вчера я ходила в магазин.', 'Кеше мен дүкенге бардым.', 'Ayer fui a la tienda.', '昨天 我 去 了 商店 。', 'きのう わたし は みせ に いきました 。'],
          ['I saw a film.|I watched a movie.|I saw a movie.|I watched a film.', 'Я посмотрел фильм.|Я посмотрела фильм.', 'Мен фильм көрдім.', 'Vi una película.', '我 看 了 一 部 电影 。', 'わたし は えいが を みました 。'],
          ['The film was interesting.|The movie was interesting.', 'Фильм был интересный.', 'Фильм қызық болды.', 'La película fue interesante.', '电影 很 有意思 。', 'えいが は おもしろかった です 。'],
          ['My friend came yesterday.', 'Мой друг пришёл вчера.', 'Досым кеше келді.', 'Mi amigo vino ayer.', '我 的 朋友 昨天 来 了 。', 'ともだち は きのう きました 。'],
          ['We went to the park.', 'Мы ходили в парк.', 'Біз саябаққа бардық.', 'Fuimos al parque.', '我们 去 了 公园 。', 'わたしたち は こうえん に いきました 。'],
          ['What did you see?', 'Что ты видел?', 'Сен не көрдің?', '¿Qué viste?', '你 看 了 什么 ？', 'なに を みました か ？'],
        ],
      },
    ],
  },
];
