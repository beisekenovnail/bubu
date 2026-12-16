// Extra units for the two main courses, Kazakh and Russian: the alphabet first, and grammar
// units at the end. Items are [word in the language, English]. Letter lessons ("alpha") are
// practised as letter ↔ sound, with example words.

export const EXTRA = {
  kk: {
    before: [
      {
        id: 'k0', icon: '🔤', title: { en: 'Kazakh letters', ru: 'Казахские буквы', kk: 'Қазақ әріптері' },
        lessons: [
          {
            id: 'k0l1', alpha: true, title: { en: 'Vowels ә ө ү ұ і', ru: 'Гласные ә ө ү ұ і', kk: 'Дауыстылар' },
            words: [
              ['Ә ә', 'like "a" in "cat"'],
              ['Ө ө', 'like German "ö", the "u" in "fur"'],
              ['Ү ү', 'like German "ü": say "ee" with round lips'],
              ['Ұ ұ', 'short "u", like "oo" in "book"'],
              ['І і', 'very short "i", like "i" in "bit"'],
              ['Ы ы', 'short "uh", like "a" in "about"'],
            ],
            sents: [['әке', 'father'], ['өте', 'very'], ['үй', 'house|home'], ['ұл', 'son'], ['іні', 'younger brother'], ['қыз', 'girl']],
          },
          {
            id: 'k0l2', alpha: true, title: { en: 'Consonants қ ғ ң һ', ru: 'Согласные қ ғ ң һ', kk: 'Дауыссыздар' },
            words: [
              ['Қ қ', 'a deep "k" from the back of the throat'],
              ['Ғ ғ', 'a soft throaty "g", like French "r"'],
              ['Ң ң', '"ng" as in "sing"'],
              ['Һ һ', '"h" as in "hat" (rare)'],
              ['Ж ж', '"zh", like "s" in "measure"'],
              ['Ш ш', '"sh" as in "ship"'],
            ],
            sents: [['қала', 'city'], ['ағаш', 'tree'], ['таң', 'dawn|morning'], ['жаңа', 'new'], ['шай', 'tea'], ['қаһарман', 'hero']],
          },
        ],
      },
    ],
    after: [
      {
        id: 'k6', icon: '🧩', title: { en: 'Kazakh grammar', ru: 'Грамматика казахского', kk: 'Қазақ грамматикасы' },
        lessons: [
          {
            id: 'k6l1', title: { en: 'Plurals and vowel harmony', ru: 'Множественное число' },
            words: [['кітаптар', 'books'], ['балалар', 'children'], ['үйлер', 'houses'], ['мысықтар', 'cats'], ['иттер', 'dogs'], ['қалалар', 'cities']],
            sents: [
              ['Үйлер үлкен.', 'The houses are big.|The houses are large.'],
              ['Балалар мектепте.', 'The children are at school.'],
              ['Менің кітаптарым жаңа.', 'My books are new.'],
              ['Мысықтар мен иттер ойнап жүр.', 'The cats and dogs are playing.|Cats and dogs are playing.'],
              ['Алматы мен Астана — үлкен қалалар.', 'Almaty and Astana are big cities.|Almaty and Astana are large cities.'],
            ],
          },
          {
            id: 'k6l2', title: { en: 'To, at, from', ru: 'Куда, где, откуда' },
            words: [['үйге', 'to the house|home (to home)'], ['үйде', 'at home'], ['үйден', 'from home'], ['мектепке', 'to school'], ['мектепте', 'at school'], ['мектептен', 'from school']],
            sents: [
              ['Мен үйден келемін.', 'I am coming from home.|I come from home.'],
              ['Ол мектепке барады.', 'She goes to school.|He goes to school.'],
              ['Біз қаладан келдік.', 'We came from the city.'],
              ['Балалар мектептен үйге келді.', 'The children came home from school.|The kids came home from school.'],
              ['Сен қайдан келдің?', 'Where did you come from?'],
            ],
          },
          {
            id: 'k6l3', title: { en: 'My, your, his', ru: 'Мой, твой, его' },
            words: [['кітабым', 'my book'], ['кітабың', 'your book'], ['кітабы', 'his book|her book'], ['анам', 'my mother'], ['анаң', 'your mother'], ['анасы', 'his mother|her mother']],
            sents: [
              ['Менің кітабым қайда?', 'Where is my book?'],
              ['Сенің анаң мұғалім бе?', 'Is your mother a teacher?'],
              ['Оның анасы дәрігер.', 'His mother is a doctor.|Her mother is a doctor.'],
              ['Біздің үйіміз жаңа.', 'Our house is new.'],
              ['Кітабың үстелде.', 'Your book is on the table.'],
            ],
          },
          {
            id: 'k6l4', title: { en: 'Questions', ru: 'Вопросы' },
            words: [['қашан', 'when'], ['неге', 'why'], ['қанша', 'how much|how many'], ['қандай', 'what kind|which'], ['қайдан', 'where from'], ['қалай', 'how']],
            sents: [
              ['Сен қашан келесің?', 'When are you coming?|When will you come?'],
              ['Бұл қанша тұрады?', 'How much does this cost?|How much is this?'],
              ['Бұл қандай кітап?', 'What kind of book is this?|What book is this?'],
              ['Сен неге келмедің?', "Why didn't you come?|Why did you not come?"],
              ['Бұл қазақша қалай болады?', 'How do you say this in Kazakh?|What is this in Kazakh?'],
            ],
          },
        ],
      },
    ],
  },
  ru: {
    before: [
      {
        id: 'r0', icon: '🔤', title: { en: 'Cyrillic alphabet', ru: 'Кириллица' },
        lessons: [
          {
            id: 'r0l1', alpha: true, title: { en: 'Easy letters', ru: 'Простые буквы' },
            words: [
              ['А а', '"a" as in "father"'],
              ['К к', '"k" as in "kite"'],
              ['М м', '"m" as in "map"'],
              ['О о', '"o" when stressed, "a" when not'],
              ['Т т', '"t" as in "top"'],
              ['Е е', '"ye" as in "yes"'],
            ],
            sents: [['мама', 'mom'], ['кот', 'cat|tomcat'], ['там', 'there'], ['атом', 'atom'], ['тема', 'topic']],
          },
          {
            id: 'r0l2', alpha: true, title: { en: 'False friends', ru: 'Ложные друзья' },
            words: [
              ['В в', '"v" — looks like B!'],
              ['Н н', '"n" — looks like H!'],
              ['Р р', 'rolled "r" — looks like P!'],
              ['С с', '"s" — looks like C'],
              ['У у', '"oo" as in "food" — looks like y'],
              ['Х х', '"kh", like "ch" in Scottish "loch"'],
            ],
            sents: [['нос', 'nose'], ['рука', 'hand|arm'], ['сахар', 'sugar'], ['вода', 'water'], ['ухо', 'ear']],
          },
          {
            id: 'r0l3', alpha: true, title: { en: 'New letters', ru: 'Новые буквы' },
            words: [
              ['Ж ж', '"zh", like "s" in "measure"'],
              ['Ш ш', '"sh" as in "ship"'],
              ['Щ щ', 'a long soft "shch"'],
              ['Ц ц', '"ts" as in "cats"'],
              ['Ч ч', '"ch" as in "chair"'],
              ['Ы ы', 'a deep "i", between "i" and "u"'],
              ['Я я', '"ya" as in "yard"'],
              ['Ю ю', '"yu" as in "you"'],
            ],
            sents: [['жук', 'beetle'], ['шапка', 'hat'], ['щи', 'cabbage soup'], ['цирк', 'circus'], ['чай', 'tea'], ['мы', 'we'], ['юг', 'south']],
          },
        ],
      },
    ],
    after: [
      {
        id: 'r6', icon: '🧩', title: { en: 'Russian cases', ru: 'Падежи' },
        lessons: [
          {
            id: 'r6l1', title: { en: 'He, she, it: gender', ru: 'Род' },
            words: [['стол', 'table'], ['книга', 'book'], ['окно', 'window'], ['мой стол', 'my table'], ['моя книга', 'my book'], ['моё окно', 'my window']],
            sents: [
              ['Это мой стол.', 'This is my table.'],
              ['Это моя книга.', 'This is my book.'],
              ['Это моё окно.', 'This is my window.'],
              ['Где моя сумка?', 'Where is my bag?'],
              ['Твой дом большой.', 'Your house is big.'],
            ],
          },
          {
            id: 'r6l2', title: { en: 'Where? (prepositional)', ru: 'Где? Предложный падеж' },
            words: [['в Москве', 'in Moscow'], ['в школе', 'at school|in school'], ['в парке', 'in the park'], ['на работе', 'at work'], ['на улице', 'outside|on the street'], ['дома', 'at home']],
            sents: [
              ['Я живу в Москве.', 'I live in Moscow.'],
              ['Сегодня Аня не в школе, а дома.', 'Today Anya is not at school, she is at home.|Anya is not at school today, she is at home.'],
              ['Мы гуляем в парке.', 'We are walking in the park.|We walk in the park.'],
              ['Папа на работе.', 'Dad is at work.|My dad is at work.'],
              ['Кошка на улице.', 'The cat is outside.|The cat is on the street.'],
            ],
          },
          {
            id: 'r6l3', title: { en: 'What? (accusative)', ru: 'Что? Винительный падеж' },
            words: [['книгу', 'book (as object)'], ['воду', 'water (as object)'], ['маму', 'mom (as object)'], ['я вижу', 'I see'], ['я читаю', 'I read|I am reading'], ['она любит', 'she loves|she likes']],
            sents: [
              ['Я читаю книгу.', 'I am reading a book.|I read a book.'],
              ['Он пьёт воду.', 'He drinks water.|He is drinking water.'],
              ['Я вижу маму.', 'I see mom.|I see my mom.|I see mother.'],
              ['Мы едим хлеб.', 'We eat bread.|We are eating bread.'],
              ['Она любит кофе.', 'She loves coffee.|She likes coffee.'],
            ],
          },
          {
            id: 'r6l4', title: { en: 'Verbs of motion', ru: 'Глаголы движения' },
            words: [['идти', 'to go on foot (now)'], ['ехать', 'to go by transport (now)'], ['ходить', 'to go on foot (often)'], ['ездить', 'to go by transport (often)'], ['я иду', 'I am walking'], ['я еду', 'I am riding|I am driving']],
            sents: [
              ['Я иду в школу.', 'I am going to school.|I am walking to school.'],
              ['Мы едем в Казань.', 'We are going to Kazan.|We are driving to Kazan.'],
              ['Я часто хожу в парк.', 'I often go to the park.'],
              ['Он ездит на работу на автобусе.', 'He goes to work by bus.|He takes the bus to work.|He travels to work by bus.'],
              ['Куда ты едешь?', 'Where are you going?'],
            ],
          },
          {
            id: 'r6l5', title: { en: 'Doing or done: aspect', ru: 'Вид глагола' },
            words: [['читать', 'to read (process)'], ['прочитать', 'to read through (finish)'], ['писать', 'to write (process)'], ['написать', 'to write (finish)'], ['делать', 'to do (process)'], ['сделать', 'to do (finish)']],
            sents: [
              ['Я читал книгу.', 'I was reading a book.|I was reading the book.'],
              ['Я прочитал книгу.', 'I read the book.|I have read the book.|I finished the book.'],
              ['Она пишет письмо.', 'She is writing a letter.|She writes a letter.'],
              ['Она написала письмо.', 'She wrote a letter.|She has written a letter.'],
              ['Что ты делаешь?', 'What are you doing?'],
            ],
          },
        ],
      },
    ],
  },
};

// Short grammar notes for each unit, per language learned (in English; the AI can explain more,
// in your own language).
export const TIPS = {
  kk: {
    k0: 'Kazakh uses the Cyrillic alphabet plus 9 letters of its own: ә, ғ, қ, ң, ө, ұ, ү, һ, і.\n• Front vowels: ә, е, ө, ү, і. Back vowels: а, о, ұ, ы.\n• A word usually has only front or only back vowels — this is vowel harmony, and it decides the endings: үйде (at home) but қалада (in the city).\n• Қ and Ғ are pronounced deep in the throat and come with back vowels; К and Г come with front vowels.',
    u1: '• "I am …" is an ending, not a separate word: студентпін (I am a student), Томмын (I am Tom). The ending is -мын/-мін, -пын/-пін or -бын/-бін depending on the last sound and vowel harmony.\n• For "you": -сың/-сің (to a friend, сен) and -сыз/-сіз (polite, сіз).\n• "Not" is емес after the word: дәрігер емеспін = I am not a doctor.\n• Yes/no questions end in ма/ме/ба/бе/па/пе: Сен студентсің бе?\n• After numbers, nouns stay singular: бес студент = five students.\n• There is no "a/the" and no "he/she": ол means both.',
    u2: '• "My, your" are endings: үй → үйім (my house), үйің (your house), үйі (his/her house), үйіміз (our house). Saying менің/сенің in front is optional.\n• "I have" = менде … бар (literally "at me … exists"); "I do not have" = менде … жоқ.\n• "And" between nouns is мен/бен/пен: мысығы мен иті (a cat and a dog). Between sentences use және.',
    u3: '• Verbs go at the end of the sentence: Мен шай ішемін (I tea drink).\n• Present tense endings: ішемін (I drink), ішесің (you drink), ішеді (he/she drinks), ішеміз (we drink).\n• A specific object takes -ны/-ні/-ды/-ді/-ты/-ті: кофені ұнатамын (I like the coffee). A general object has no ending: шай ішемін.\n• "Without" is the ending -сыз/-сіз: қантсыз = without sugar.',
    u4: '• Place endings answer "where?" (-да/-де/-та/-те): Алматыда = in Almaty, мектепте = at school.\n• Direction endings answer "where to?" (-ға/-ге/-қа/-ке): дүкенге = to the shop.\n• "From" is -дан/-ден/-тан/-тен/-нан/-нен: үйден = from home.\n• "By bus" uses -мен/-бен/-пен: автобуспен.',
    u5: '• Past tense: -ды/-ді/-ты/-ті + person: бардым (I went), бардың (you went), барды (he went), бардық (we went).\n• Negative verbs add -ма/-ме/-ба/-бе/-па/-пе before the ending: жемеймін = I do not eat, келмедің = you did not come.\n• Таңертең = in the morning, кешке = in the evening, күн сайын = every day.',
    k6: '• Plural: -лар/-лер after vowels and р, й, у; -дар/-дер after л, м, н, ң, з, ж; -тар/-тер after other consonants.\n• A final к/қ/п becomes г/ғ/б before a vowel ending: кітап → кітабым.\n• Endings stack in a fixed order: noun + plural + possessive + case: кітап-тар-ым-да = in my books.',
  },
  ru: {
    r0: 'Russian uses the Cyrillic alphabet: 33 letters.\n• Some look like Latin letters and sound the same: А, К, М, О, Т, Е.\n• Some are "false friends": В = v, Н = n, Р = r, С = s, У = oo, Х = kh.\n• Unstressed О sounds like "a": молоко = "malakó".\n• Ь (soft sign) has no sound; it makes the consonant before it soft.',
    u1: '• There is no "am/is/are" in the present: Я студент = I (am a) student.\n• There are no articles (a/the).\n• Ты is "you" for friends and family; вы is polite or plural.\n• Questions often keep the same word order; the voice rises: Ты студент?\n• Numbers change the noun: 2–4 take one form (два друга), 5+ take another (пять студентов).',
    u2: '• Every noun has a gender. Masculine usually ends in a consonant (дом), feminine in -а/-я (мама), neuter in -о/-е (окно).\n• "My" agrees: мой дом, моя кошка, моё окно. Adjectives too: большой дом, большая собака.\n• "I have" = у меня есть (literally "at me is"). "I do not have" = у меня нет + genitive: нет ручки.',
    u3: '• Verbs change by person: я пью, ты пьёшь, он пьёт, мы пьём; я ем, ты ешь, он ест, мы едим.\n• "Some water" often uses the genitive: Воды, пожалуйста.\n• "Without" = без + genitive: без сахара.\n• "I like" = мне нравится (it pleases me); "I love" = я люблю.',
    u4: '• "Where?" uses в/на + prepositional: в школе, в Москве, на работе.\n• "Where to?" uses в/на + accusative: в магазин, в школу.\n• Two verbs for "go": идти (on foot) and ехать (by transport): я иду в парк, я еду в Астану.\n• "By bus" = на автобусе.',
    u5: '• The past tense agrees with gender: я ходил (a man speaking), я ходила (a woman speaking).\n• Утром = in the morning, вечером = in the evening, каждый день = every day.\n• "It is cold" has no subject: Холодно. Сегодня холодно.',
    r6: '• Russian has 6 cases: the ending shows the role of a noun.\n• Nominative (who/what): книга. Accusative (object): книгу. Prepositional (where): в книге.\n• Most verbs come in pairs: imperfective (process, repeated: читать) and perfective (finished result: прочитать).\n• Verbs of motion: идти/ехать = one trip now; ходить/ездить = regularly or there and back.',
  },
  es: {
    u1: '• Ser (to be): soy, eres, es, somos. No article before a job: Soy estudiante.\n• The subject is often dropped: Soy Tom = I am Tom.\n• Questions and exclamations open with ¿ and ¡.',
    u2: '• Nouns are masculine (el libro) or feminine (la casa). Adjectives agree: el gato pequeño, la casa pequeña.\n• Tener (to have): tengo, tienes, tiene.\n• Mi/tu = my/your; nuestro/nuestra = our.',
    u3: '• Regular verbs: comer → como, comes, come; beber → bebo, bebes, bebe.\n• Me gusta el café = I like coffee (literally: coffee pleases me).\n• Querer: quiero, quieres, quiere.',
    u4: '• Estar is used for location: ¿Dónde está la escuela?\n• Ir (to go): voy, vas, va, vamos. a + el = al: Vamos al parque.\n• Vivir: vivo, vives, vive.',
    u5: '• Hacer is used for weather: Hace frío, hace calor, hace buen tiempo.\n• Past tense (pretérito): fui (I went), vi (I saw), vino (he came).\n• Telling the time: Son las tres. ¿Qué hora es?',
  },
  en: {
    u1: '• Use "a" before jobs: I am a student.\n• Contractions: I am → I\'m, you are → you\'re.\n• Questions swap the verb: You are a student → Are you a student?',
    u2: '• "Have" and "has": I have, she has.\n• Negatives use "don\'t/doesn\'t": I don\'t have a pen.',
    u3: '• Present simple adds -s for he/she/it: she drinks.\n• Questions and negatives use do/does: What do you want? I don\'t eat meat.',
    u4: '• "In" a city, "at" home/work/school, "to" a place: I go to the shop.\n• "By" for transport: by bus, by plane; but "on foot".',
    u5: '• Past simple: go → went, see → saw, come → came (irregular).\n• "It" for weather and time: It is cold. It is three o\'clock.',
  },
  zh: {
    u1: '• Chinese has four tones; the tone changes the meaning. Tap a word for its pinyin.\n• 是 (shì) links nouns: 我是学生. Add 吗 (ma) to make a yes/no question.\n• Verbs never change: 我是, 你是, 他是.',
    u2: '• 的 (de) shows possession: 我的家 = my home.\n• Adjectives usually take 很: 狗很大 = the dog is big.\n• Measure words go between a number and a noun: 一本书, 一只猫, 一个朋友.',
    u3: '• Word order is subject–verb–object, as in English: 我喝茶.\n• 不 (bù) makes a verb negative: 我不吃肉. For 有, use 没有.',
    u4: '• 在 (zài) means "to be at": 我在家.\n• Time words come early: 明天我去阿斯塔纳.',
    u5: '• 了 (le) after a verb marks a finished action: 我去了公园.\n• 点 (diǎn) is o\'clock: 三点.',
  },
  ja: {
    u1: '• Japanese uses hiragana, katakana and kanji. This course starts in kana; foreign words are in katakana (トム, コーヒー).\n• X は Y です = X is Y. は (topic) is read "wa".\n• か at the end makes a question.',
    u2: '• の links nouns: わたしの いえ = my house.\n• Adjectives come before nouns: あたらしい ほん.\n• います is for people and animals, あります for things.',
    u3: '• The verb goes at the end: わたしは おちゃを のみます.\n• を marks the object. Negative: たべます → たべません.',
    u4: '• に shows a destination or place of existence: みせに いきます, いえに います.\n• で shows the means: バスで = by bus.',
    u5: '• Past: いきます → いきました, みます → みました.\n• Adjective past: おもしろい → おもしろかった.',
  },
};
