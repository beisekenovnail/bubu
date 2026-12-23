// Books for the Reading tab. Each sentence: [original, translation(s) in the order of `to`].
// '¶' starts a new paragraph. `gloss` gives the meaning of each word form (tap a word):
// a string, or an array in the order of `to`. Words not listed are explained by the AI.
// Public-domain texts: Tolstoy "Косточка" (1872), Cervantes "Don Quijote" (1605),
// Carroll "Alice's Adventures in Wonderland" (1865), Kazakh folk proverbs.
// The other stories were written for this app.

import KK from './books-kk.js';
import RU from './books-ru.js';
import ECO from './books-eco.js';
import EDU from './books-edu.js';

export const BOOKS = [
  ...KK,
  ...RU,
  ...ECO,
  ...EDU,
  {
    id: 'es-madrid', lang: 'es', to: ['en'], level: 'A1', title: 'Un día en Madrid', sub: 'A day in Madrid', author: 'Bubu',
    s: [
      ['Me llamo Lucía y vivo en Madrid.', 'My name is Lucía and I live in Madrid.'],
      ['Por la mañana tomo un café con leche.', 'In the morning I have a coffee with milk.'],
      ['Después voy al trabajo en metro.', 'Then I go to work by metro.'],
      ['Trabajo en una librería pequeña.', 'I work in a small bookshop.'],
      ['Me gustan mucho los libros.', 'I really like books.'],
      '¶',
      ['A mediodía como con mis amigos.', 'At midday I have lunch with my friends.'],
      ['Por la tarde paseo por el parque del Retiro.', 'In the afternoon I walk in Retiro Park.'],
      ['Por la noche leo un poco y duermo.', 'At night I read a little and sleep.'],
    ],
    gloss: {
      me: 'me, myself', llamo: 'I call (me llamo = my name is)', lucía: 'Lucía', y: 'and', vivo: 'I live', en: 'in, by', madrid: 'Madrid',
      por: 'in, through, along', la: 'the', mañana: 'morning; tomorrow', tomo: 'I take, I have (food, drink)', un: 'a', café: 'coffee', con: 'with',
      leche: 'milk', después: 'after, then', voy: 'I go', al: 'to the (a + el)', trabajo: 'work; I work', metro: 'metro, subway', una: 'a',
      librería: 'bookshop (not library!)', pequeña: 'small', gustan: 'please (me gustan = I like, for plural things)', mucho: 'a lot, very much',
      los: 'the', libros: 'books', a: 'at, to', mediodía: 'midday, noon', como: 'I eat, I have lunch', mis: 'my (plural)', amigos: 'friends',
      tarde: 'afternoon, evening; late', paseo: 'I walk, I stroll', el: 'the', parque: 'park', del: 'of the (de + el)', retiro: 'Retiro (a park in Madrid)',
      noche: 'night', leo: 'I read', poco: 'little (un poco = a little)', duermo: 'I sleep',
    },
  },
  {
    id: 'es-quijote', lang: 'es', to: ['en'], level: 'C1', title: 'Don Quijote de la Mancha', sub: 'The opening lines', author: 'Miguel de Cervantes (1605)',
    s: [
      ['En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.', 'In a village of La Mancha, whose name I do not care to remember, not long ago there lived a gentleman of the kind with a lance on the rack, an old shield, a skinny nag and a fast greyhound.'],
      ['Una olla de algo más vaca que carnero, salpicón las más noches, duelos y quebrantos los sábados, lentejas los viernes, algún palomino de añadidura los domingos, consumían las tres partes de su hacienda.', 'A stew with more beef than mutton, cold meat salad most nights, eggs and bacon on Saturdays, lentils on Fridays, and a young pigeon as a treat on Sundays used up three quarters of his income.'],
    ],
    gloss: {
      en: 'in', un: 'a', lugar: 'place, village', de: 'of', la: 'the', mancha: 'La Mancha (a region of Spain); also "stain"', cuyo: 'whose',
      nombre: 'name', no: 'not', quiero: 'I want', acordarme: 'to remember', ha: 'has (no ha mucho tiempo = not long ago, old style)', mucho: 'much',
      tiempo: 'time', que: 'that', vivía: 'lived', hidalgo: 'gentleman of the lower nobility', los: 'the (those)', lanza: 'lance', astillero: 'lance rack',
      adarga: 'leather shield', antigua: 'old, ancient', rocín: 'nag, work horse', flaco: 'skinny', y: 'and', galgo: 'greyhound', corredor: 'fast, a runner',
      una: 'a', olla: 'stew pot, stew', algo: 'somewhat', más: 'more', vaca: 'beef (cow)', carnero: 'mutton (ram)', salpicón: 'chopped cold meat salad',
      las: 'the', noches: 'nights (las más noches = most nights)', duelos: 'eggs and bacon (duelos y quebrantos, an old dish)', quebrantos: 'see "duelos"',
      sábados: 'Saturdays', lentejas: 'lentils', viernes: 'Fridays', algún: 'some', palomino: 'young pigeon', añadidura: 'extra (de añadidura = as an extra)',
      domingos: 'Sundays', consumían: 'consumed, used up', tres: 'three', partes: 'parts (las tres partes = three quarters)', su: 'his', hacienda: 'estate, income',
    },
  },
  {
    id: 'en-fox', lang: 'en', to: ['ru', 'zh'], level: 'A2', title: 'The Fox and the Grapes', sub: ['Лиса и виноград', '狐狸和葡萄'], author: 'Aesop, retold',
    s: [
      ['One hot summer day, a fox was walking through a garden.', 'Однажды жарким летним днём лиса гуляла по саду.', '一个炎热的夏日，一只狐狸在花园里散步。'],
      ['She saw a bunch of ripe grapes high on a vine.', 'Высоко на лозе она увидела гроздь спелого винограда.', '她看见葡萄藤高处挂着一串熟透的葡萄。'],
      ['"Just what I need on a day like this," she thought.', '«Как раз то, что нужно в такой день», — подумала она.', '她想：“这样的天气，正需要它。”'],
      ['She jumped, but she could not reach them.', 'Она прыгнула, но не смогла их достать.', '她跳了起来，可是够不着。'],
      ['She tried again and again.', 'Она пробовала снова и снова.', '她试了一次又一次。'],
      '¶',
      ['At last she walked away with her nose in the air.', 'Наконец она ушла, задрав нос.', '最后，她昂着头走开了。'],
      ['"I am sure they are sour anyway," she said.', '«Наверняка он всё равно кислый», — сказала она.', '她说：“反正那些葡萄肯定是酸的。”'],
      ['It is easy to dislike what you cannot have.', 'Легко презирать то, что не можешь получить.', '得不到的东西，人们很容易说它不好。'],
    ],
    gloss: {
      one: ['один; однажды', '一'], hot: ['жаркий', '热的'], summer: ['лето; летний', '夏天'], day: ['день', '天'], a: ['(артикль: один, какой-то)', '一个（不定冠词）'],
      fox: ['лиса', '狐狸'], was: ['был(а)', '是（过去式）'], walking: ['гуляющий; шла', '走，散步'], through: ['через, по', '穿过'], garden: ['сад', '花园'],
      she: ['она', '她'], saw: ['увидела', '看见了'], bunch: ['гроздь, пучок', '一串'], of: ['(родительный падеж)', '的'], ripe: ['спелый', '熟的'],
      grapes: ['виноград', '葡萄'], high: ['высоко', '高'], on: ['на', '在……上'], vine: ['виноградная лоза', '葡萄藤'], just: ['как раз, просто', '正是'],
      what: ['что, то что', '什么'], i: ['я', '我'], need: ['нужно, нуждаюсь', '需要'], like: ['как, подобный; нравиться', '像'], this: ['этот', '这'],
      thought: ['подумала', '想'], jumped: ['прыгнула', '跳'], but: ['но', '但是'], could: ['могла', '能够（过去式）'], not: ['не', '不'], reach: ['достать', '够到'],
      them: ['их', '它们'], tried: ['пробовала', '尝试'], again: ['снова', '再次'], and: ['и', '和'], at: ['в, на', '在'], last: ['последний (at last = наконец)', '最后'],
      walked: ['пошла', '走'], away: ['прочь', '离开'], with: ['с', '带着'], her: ['её', '她的'], nose: ['нос', '鼻子'], in: ['в', '在……里'], the: ['(определённый артикль)', '这个（定冠词）'],
      air: ['воздух (nose in the air = задрав нос)', '空中（翘着鼻子 = 傲慢）'], am: ['есть (я)', '是'], sure: ['уверен(а)', '确定'], they: ['они', '它们'], are: ['есть (они)', '是'],
      sour: ['кислый', '酸的'], anyway: ['всё равно', '反正'], said: ['сказала', '说'], it: ['это', '它'], is: ['есть', '是'], easy: ['легко', '容易'], to: ['(частица инфинитива)', '（不定式标记）'],
      dislike: ['не любить', '不喜欢'], you: ['ты, вы', '你'], cannot: ['не можешь', '不能'], have: ['иметь', '有'],
    },
  },
  {
    id: 'en-alice', lang: 'en', to: ['ru', 'zh'], level: 'B2', title: 'Alice’s Adventures in Wonderland', sub: ['Алиса в Стране чудес', '爱丽丝梦游仙境'], author: 'Lewis Carroll (1865)',
    s: [
      ['Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do:', 'Алисе начинало надоедать сидеть с сестрой на берегу и ничего не делать:', '爱丽丝靠着姐姐坐在河岸上，无事可做，开始觉得很厌烦：'],
      ['once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it,', 'раз или два она заглянула в книгу, которую читала сестра, но в ней не было ни картинок, ни разговоров,', '她朝姐姐正在读的书瞄了一两眼，可书里既没有图画，也没有对话，'],
      ['"and what is the use of a book," thought Alice, "without pictures or conversations?"', '«А какой толк в книжке, — подумала Алиса, — без картинок и разговоров?»', '爱丽丝想：“一本书没有图画、没有对话，有什么用呢？”'],
      '¶',
      ['So she was considering in her own mind (as well as she could, for the hot day made her feel very sleepy and stupid), whether the pleasure of making a daisy-chain would be worth the trouble of getting up and picking the daisies,', 'И она раздумывала (насколько могла, потому что от жары ей очень хотелось спать и голова плохо соображала), стоит ли удовольствие сплести венок из ромашек того, чтобы встать и нарвать ромашек,', '于是她在心里盘算着（天气炎热，她又困又迷糊，只能尽力去想），编一个雏菊花环的乐趣，值不值得起身去摘雏菊，'],
      ['when suddenly a White Rabbit with pink eyes ran close by her.', 'как вдруг мимо неё пробежал Белый Кролик с розовыми глазами.', '就在这时，一只粉红眼睛的白兔突然从她身边跑过。'],
    ],
    gloss: {
      alice: ['Алиса', '爱丽丝'], was: ['был(а)', '是（过去式）'], beginning: ['начинала', '开始'], to: ['(частица инфинитива)', '（不定式标记）'], get: ['становиться', '变得'],
      very: ['очень', '非常'], tired: ['уставший (tired of = надоело)', '累的；厌烦的'], of: ['(родительный падеж); от', '的'], sitting: ['сидение, сидеть', '坐'],
      by: ['рядом с', '在……旁边'], her: ['её', '她的'], sister: ['сестра', '姐姐，妹妹'], on: ['на', '在……上'], the: ['(определённый артикль)', '（定冠词）'],
      bank: ['берег (реки)', '河岸'], and: ['и', '和'], having: ['иметь', '有'], nothing: ['ничего', '没有东西'], do: ['делать', '做'], once: ['однажды, раз', '一次'],
      or: ['или', '或者'], twice: ['дважды', '两次'], she: ['она', '她'], had: ['(прошедшее) имела', '有（过去式）'], peeped: ['заглянула', '偷看'], into: ['в', '进入'],
      book: ['книга', '书'], reading: ['читала', '读'], but: ['но', '但是'], it: ['это, она', '它'], no: ['никаких', '没有'], pictures: ['картинки', '图画'],
      conversations: ['разговоры', '对话'], in: ['в', '在……里'], what: ['что, какой', '什么'], is: ['есть', '是'], use: ['польза, толк', '用处'], a: ['(неопределённый артикль)', '一（个）'],
      thought: ['подумала', '想'], without: ['без', '没有'], so: ['итак, поэтому', '于是'], considering: ['обдумывала', '考虑'], own: ['собственный', '自己的'],
      mind: ['ум, мысли', '心里'], as: ['как', '像'], well: ['хорошо', '好'], could: ['могла', '能'], for: ['потому что; для', '因为'], hot: ['жаркий', '热的'],
      day: ['день', '天'], made: ['заставил', '使'], feel: ['чувствовать', '觉得'], sleepy: ['сонный', '困的'], stupid: ['глупый, отупевший', '迷糊的'],
      whether: ['ли', '是否'], pleasure: ['удовольствие', '乐趣'], making: ['делание, плести', '做'], 'daisy-chain': ['венок из ромашек', '雏菊花环'],
      would: ['бы', '会'], be: ['быть', '是'], worth: ['стоящий', '值得'], trouble: ['хлопоты', '麻烦'], getting: ['вставать (getting up)', '起身'], up: ['вверх', '起来'],
      picking: ['срывать', '摘'], daisies: ['ромашки, маргаритки', '雏菊'], when: ['когда', '当……时'], suddenly: ['вдруг', '突然'], white: ['белый', '白色的'],
      rabbit: ['кролик', '兔子'], with: ['с', '带着'], pink: ['розовый', '粉红色的'], eyes: ['глаза', '眼睛'], ran: ['пробежал', '跑'], close: ['близко', '靠近'],
    },
  },
];
