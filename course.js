// Builds the course for one language pair (my language → the language I learn).
import { CORE, COLS } from './course/core.js';
import { EXTRA, TIPS as BASE_TIPS } from './course/extra.js';
import { MORE_KK, MORE_KK_TIPS } from './course/more-kk.js';
import { MORE_RU, MORE_RU_TIPS } from './course/more-ru.js';
import { B1_KK, B1_KK_TIPS } from './course/b1-kk.js';
import { B1_RU, B1_RU_TIPS } from './course/b1-ru.js';
import * as TR_RU_A from './course/tr-ru-a.js';
import * as TR_RU_B from './course/tr-ru-b.js';
import * as TR_KK_A from './course/tr-kk-a.js';
import * as TR_KK_B from './course/tr-kk-b.js';
import * as ZH_KK from './course/zh-kk.js';
import * as ZH_RU from './course/zh-ru.js';
import * as XK1 from './course/x-kk-1.js';
import * as XK2 from './course/x-kk-2.js';
import * as XK3 from './course/x-kk-3.js';
import * as XK4 from './course/x-kk-4.js';
import * as XK5 from './course/x-kk-5.js';
import * as XK6 from './course/x-kk-6.js';
import * as XK7 from './course/x-kk-7.js';
import * as XK8 from './course/x-kk-8.js';
import * as XR1 from './course/x-ru-1.js';
import * as XR2 from './course/x-ru-2.js';
import * as XR3 from './course/x-ru-3.js';
import * as XR4 from './course/x-ru-4.js';
import * as XR5 from './course/x-ru-5.js';
import * as XR6 from './course/x-ru-6.js';
import * as XR7 from './course/x-ru-7.js';
import * as XR8 from './course/x-ru-8.js';
import * as PSK1 from './course/ps-kk-1.js';
import * as PSK2 from './course/ps-kk-2.js';
import * as PSR1 from './course/ps-ru-1.js';
import * as PSR2 from './course/ps-ru-2.js';
import { EN_UNITS, EN_FIELDS, EN_MARKS } from './course/en-index.js';

// Kazakh and Russian go from zero to B1; B2 and C1 come later.
// Units from several files, kept in level order (A1, then A2, then B1); within a level, in file order.
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const byLevel = (list) => list.map((u, i) => [u, i]).sort((a, b) => LEVELS.indexOf(a[0].level) - LEVELS.indexOf(b[0].level) || a[1] - b[1]).map((x) => x[0]);
const MORE = {
  kk: byLevel([...MORE_KK, ...B1_KK, ...XK1.UNITS, ...XK2.UNITS, ...XK3.UNITS, ...XK4.UNITS, ...XK5.UNITS, ...XK6.UNITS, ...XK7.UNITS, ...XK8.UNITS]),
  ru: byLevel([...MORE_RU, ...B1_RU, ...XR1.UNITS, ...XR2.UNITS, ...XR3.UNITS, ...XR4.UNITS, ...XR5.UNITS, ...XR6.UNITS, ...XR7.UNITS, ...XR8.UNITS]),
};
// Phrases and a story for units written before these two lessons existed (newer units carry their own).
const PS = { kk: { ...PSK1.PS, ...PSK2.PS }, ru: { ...PSR1.PS, ...PSR2.PS } };
// Every unit ends with four lessons after its four word lessons: everyday phrases, a story (where written),
// listening and a unit review (both built from the unit itself).
const KIND_TITLE = {
  phr: { en: 'Everyday phrases', ru: 'Живые фразы', kk: 'Күнделікті сөйлемдер', es: 'Frases útiles', zh: '常用句子', ja: 'よく使うフレーズ' },
  listen: { en: 'Listening', ru: 'Аудирование', kk: 'Тыңдалым', es: 'Escuchar', zh: '听力练习', ja: 'リスニング' },
  dict: { en: 'Dictation', ru: 'Диктант', kk: 'Диктант', es: 'Dictado', zh: '听写', ja: 'ディクテーション' },
  review: { en: 'Unit review', ru: 'Итог раздела', kk: 'Бөлім қорытындысы', es: 'Repaso de la unidad', zh: '单元复习', ja: 'ユニットのまとめ' },
};
const TIPS = {
  ...BASE_TIPS,
  kk: { ...BASE_TIPS.kk, ...MORE_KK_TIPS, ...B1_KK_TIPS, ...XK1.TIPS, ...XK2.TIPS, ...XK3.TIPS, ...XK4.TIPS, ...XK5.TIPS, ...XK6.TIPS, ...XK7.TIPS, ...XK8.TIPS },
  ru: { ...BASE_TIPS.ru, ...MORE_RU_TIPS, ...B1_RU_TIPS, ...XR1.TIPS, ...XR2.TIPS, ...XR3.TIPS, ...XR4.TIPS, ...XR5.TIPS, ...XR6.TIPS, ...XR7.TIPS, ...XR8.TIPS },
};
// Units written only with English meanings get the learner's own language where a translation exists:
// Russian for Russian speakers learning Kazakh, Kazakh for Kazakh speakers learning Russian.
// A key "lessonId|text" gives the meaning in one lesson only (the same word can mean different things).
const NATIVE_TR = {
  'ru>kk': {
    ...TR_RU_A.TR, ...TR_RU_B.TR,
    'k7l2|жас': 'возраст|лет', 'k16l1|жас': 'молодой|молодая',
    'k7l3|баға': 'цена', 'k20l2|баға': 'оценка',
    'k24l3|шақыру': 'вызывать|звать', 'k28l4|шақыру': 'приглашать|звать',
  },
  'zh>kk': ZH_KK.TR,
  'zh>ru': ZH_RU.TR,
  'kk>ru': {
    ...TR_KK_A.TR, ...TR_KK_B.TR,
    'r16l1|высокий': 'ұзын бойлы|биік', 'r24l4|высокий': 'биік',
    'r16l4|больше': 'үлкенірек|үлкен', 'r24l3|больше': 'көбірек|көп',
    'r16l4|меньше': 'кішірек|кіші', 'r24l3|меньше': 'азырақ|аз',
    'r16l3|интересно': 'қызықты|қызық', 'r28l3|интересно': 'қызық екен|білгім келеді',
    'Мне не холодно.': 'Мен тоңып тұрған жоқпын.|Мен тоңбаймын.',
  },
};
const NATIVE_TIPS = {
  'ru>kk': { ...TR_RU_A.TIPS, ...TR_RU_B.TIPS },
  'kk>ru': { ...TR_KK_A.TIPS, ...TR_KK_B.TIPS },
  'zh>kk': ZH_KK.TIPS,
  'zh>ru': ZH_RU.TIPS,
};
// Alphabet units a learner can skip: Kazakh speakers already read the Russian (Cyrillic) letters.
const KNOWS_SCRIPT = { 'kk>ru': true };
import { PICS } from './course/pics.js';
import { EN_EASY, EN_SKIP } from './course/en-easy.js';
import { tokens, main, alts, NOSPACE } from './util.js';

// Chinese titles come from a table keyed by the English title.
const ZH_TITLES = { ...ZH_KK.TITLES, ...ZH_RU.TITLES };
const titleIn = (t, lang) => (typeof t === 'string' ? (lang === 'zh' && ZH_TITLES[t]) || t : t[lang] || (lang === 'zh' && ZH_TITLES[t.en]) || t.en);
// "你好~nǐ hǎo" -> { text: '你好', read: 'nǐ hǎo' }
const split = (s) => {
  const [text, read = ''] = String(s).split('~');
  return { text, read };
};

// Two words that are the same in the language learned (Kazakh "ол" = he and she) become one card.
function mergeSame(list) {
  const out = [];
  for (const w of list) {
    const same = out.find((x) => main(x.t).toLowerCase() === main(w.t).toLowerCase());
    if (same) same.n = `${main(same.n)} / ${main(w.n)}|${same.n}|${w.n}`;
    else out.push({ ...w });
  }
  return out;
}

// English (for Russian and Chinese speakers): the fields a learner can pick and the ones picked.
export const enFieldsFor = (native) => Object.keys(EN_FIELDS).filter((f) => EN_FIELDS[f].includes(native));
export const pickedFields = (native, fields) => {
  const ok = enFieldsFor(native);
  const got = (fields || []).filter((f) => ok.includes(f));
  return got.length ? got : ok;
};
// The picked fields' units taken in turn (one unit of each field, two of everyday English, then the next of each …),
// so lessons mix them.
const WR_IDS = EN_UNITS.filter((u) => u.field === 'writing').map((u) => u.id);
// Sentences for the dictation: the learner's own subject (ecology or education), and everyday, news and writing ones.
const dictCache = {};
export function dictPool(native) {
  if (dictCache[native]) return dictCache[native];
  const col = native === 'zh' ? 2 : 1;
  const own = [];
  const other = [];
  for (const u of EN_UNITS) {
    if (!enFieldsFor(native).includes(u.field) || u.lessons.some((l) => (l.words || []).some((w) => w[6]))) continue;
    for (const l of u.lessons)
      for (const r of [...(l.sents || []), ...(l.talk || []).map((x) => x.slice(1))]) {
        const text = r[0].split('|')[0];
        const n = text.split(/\s+/).length;
        if (!r[col] || n < 5 || n > 15 || /[\d%$/()"“”:;]/.test(text)) continue;
        (u.field === 'eco' || u.field === 'edu' ? own : other).push({ t: r[0], n: r[col], nl: native, n1: n, unit: u.id });
      }
  }
  return (dictCache[native] = { own, other });
}
function enUnits(native, fields) {
  const col = native === 'zh' ? 2 : 1;
  const z = native === 'zh';
  const nc = z ? 5 : 4;
  const tt = (x) => (x && (x[native] || x.en)) || '';
  const mk = (u) => ({
    id: u.id, icon: u.icon, extra: true, field: u.field, level: u.level || 'B1', title: tt(u.title), tip: (u.tip && u.tip[native]) || '',
    lessons: [
      ...u.lessons.map((l) => ({
        id: l.id, unit: u.id, alpha: false, title: tt(l.title),
        words: mergeSame((l.words || []).map((r) => ({ t: r[0], n: r[col] || '', nl: native, read: '', pic: r[3] || '', note: r[nc] || '', rude: r[6] || 0, mark: r[7] ?? EN_MARKS[r[0]] ?? (/ /.test(r[0]) ? u.mark || (u.id.startsWith('px') ? 'pv' : '') : '') }))),
        sents: (l.sents || []).map((r) => ({ t: r[0], n: r[col] || '', nl: native, read: '', pic: '' })),
        talk: (l.talk || []).map((r) => ({ who: r[0], t: r[1], n: r[col + 1] || '', nl: native })),
        gram: (l.grammar || []).map((r) => ({ s: r[0], ok: r[1], wrong: r[2], why: r[native === 'zh' ? 4 : 3] || '' })),
        // more kinds of tasks (tools/en-spec.md): the senses of a particle, a sentence for a situation, a wrong word, a paragraph
        core: l.core ? {
          p: l.core.p, card: true, senses: l.core.senses.map((x) => ({ ic: x[0], n: x[z ? 2 : 1], t: x[3], tr: x[z ? 5 : 4] })),
          items: (l.core.items || []).map((x) => ({ t: x[0], i: x[1], why: x[z ? 3 : 2] })),
        } : null,
        picks: (l.pick || []).map((x) => ({ q: x[z ? 1 : 0], ok: x[2], wrong: x[3], why: x[z ? 5 : 4] })),
        fix: (l.fix || []).map((x) => ({ s: x[0], bad: x[1], ok: x[2], why: x[z ? 4 : 3] })),
        para: (l.para || []).map((x) => ({ lines: x[0], why: x[z ? 2 : 1] })),
        // typed tasks: only in the Writing profile
        write: u.field === 'writing' ? (l.write || []).map((x) => ({ q: x[z ? 1 : 0], src: x[2], model: x[3], min: x[4], tip: x[z ? 6 : 5] })) : [],
        field: u.field,
      })),
      // Writing has a dictation (the app reads a sentence, the learner types it), the other fields a listening lesson
      ...(u.field === 'writing' ? [{ id: u.id + 'd', unit: u.id, field: u.field, alpha: false, title: titleIn(KIND_TITLE.dict, native), words: [], sents: [], talk: [], kind: 'dict', step: Math.max(0, WR_IDS.indexOf(u.id)) }] : [{ id: u.id + 'h', unit: u.id, alpha: false, title: titleIn(KIND_TITLE.listen, native), words: [], sents: [], talk: [], kind: 'listen' }]),
      { id: u.id + 'r', unit: u.id, field: u.field, alpha: false, title: titleIn(KIND_TITLE.review, native), words: [], sents: [], talk: [], kind: 'review' },
    ],
  });
  const by = pickedFields(native, fields).map((f) => ({ list: EN_UNITS.filter((u) => u.field === f), k: f === 'talk' ? 2 : 1 }));
  const out = [];
  while (by.some((x) => x.list.length)) for (const x of by) out.push(...x.list.splice(0, x.k).map(mk));
  return out;
}

// English word forms, so that "refuge" is not taken for "refugee": plural, -ed, -ing and the common irregular verbs
const EN_ANY = new Set(['someone', "someone's", 'something', 'your', "one's", 'somebody']);
const EN_IRREG = 'be am is are was were been being|have has had having|do does did done|go goes went gone going|get gets got gotten getting|come comes came coming|take took taken|give gave given|make made|run ran running|keep kept|bring brought|put putting|set setting|let letting|cut cutting|hit hitting|shut shutting|break broke broken|fall fell fallen|hold held|hang hung|throw threw thrown|blow blew blown|grow grew grown|know knew known|show shown|see saw seen|say said|tell told|speak spoke spoken|think thought|catch caught|teach taught|buy bought|fight fought|find found|stand stood|understand understood|pay paid|lay laid|lie lay lain lying|sleep slept|feel felt|leave left|lose lost|meet met|send sent|spend spent|build built|write wrote written|drive drove driven|ride rode ridden|rise rose risen|eat ate eaten|drink drank drunk|begin began begun|swim swam swum|sing sang sung|sit sat sitting|win won|wear wore worn|tear tore torn|swear swore sworn|bear bore borne|choose chose chosen|freeze froze frozen|steal stole stolen|draw drew drawn|fly flew flown|stick stuck|dig dug|deal dealt|mean meant|undergo undergoes underwent undergone|refugium refugia|die dying|child children|man men|woman women|foot feet'.split('|').map((x) => x.split(' '));
const EN_SPLIT = new Set('off up down out on in over away back through around apart along'.split(' ')); // particles that may stand after the object
const EN_PRON = new Set('it me you him her us them this that things friday'.split(' '));
const EN_DET = new Set('the a an my your his her our their this that these those'.split(' '));
const enForms = (w) => {
  const f = new Set([w, w + 's', w + "'s", w + 'ing']);
  if (w.endsWith('e')) f.add(w + 'd').add(w.slice(0, -1) + 'ing');
  else f.add(w + 'ed').add(w + w.slice(-1) + 'ed').add(w + w.slice(-1) + 'ing');
  if (/(s|x|z|ch|sh|o)$/.test(w)) f.add(w + 'es');
  if (/[^aeiou]y$/.test(w)) for (const x of ['ies', 'ied']) f.add(w.slice(0, -1) + x);
  if (w.endsWith('is')) f.add(w.slice(0, -2) + 'es');
  for (const g of EN_IRREG) if (g[0] === w) g.forEach((x) => f.add(x));
  return f;
};

const cache = new Map();
export function buildCourse(native, target, fields) {
  const key = `${native}>${target}`;
  const ck = target === 'en' ? `${key}|${pickedFields(native, fields).join(',')}` : key;
  if (cache.has(ck)) return cache.get(ck);
  const ti = COLS.indexOf(target);
  const ni = COLS.indexOf(native);
  const ntr = NATIVE_TR[key] || {};
  // n: the meaning; nl: the language it is written in (English when there is no translation yet)
  const mean = (text, en, lid) => {
    const tr = ntr[`${lid}|${text}`] || ntr[text];
    return tr ? { n: tr, nl: native } : { n: en, nl: 'en' };
  };
  const item = (row, extra, lid) => {
    if (extra) return { t: row[0], ...mean(row[0], row[1], lid), read: '', pic: row[2] || '' };
    const a = split(row[ti]);
    const b = split(row[ni]);
    return { t: a.text, n: b.text, nl: native, read: a.read, nread: b.read, pic: PICS[main(row[0])] || '' };
  };
  const kindLessons = (u) => {
    if (u.lessons.some((l) => l.alpha)) return [];
    const ps = u.phr ? u : PS[target]?.[u.id];
    const base = (k, title) => ({ id: u.id + k, unit: u.id, alpha: false, title, words: [], sents: [], talk: [] });
    const out = [];
    if (ps?.phr) out.push({ ...base('p', titleIn(KIND_TITLE.phr, native)), kind: 'phr', sents: ps.phr.map((r) => item(r, true, u.id + 'p')) });
    if (ps?.story) {
      // a line of a story: { who: '' (narrator) or a name, t, n, nl }
      const lines = ps.story.lines.map(([who, tt, n]) => ({ who, t: tt, ...mean(tt, n, u.id + 's') }));
      out.push({ ...base('s', titleIn(ps.story.title, native)), kind: 'story', story: lines });
    }
    out.push({ ...base('h', titleIn(KIND_TITLE.listen, native)), kind: 'listen' });
    out.push({ ...base('r', titleIn(KIND_TITLE.review, native)), kind: 'review' });
    return out;
  };
  const mk = (u, extra) => ({
    id: u.id, icon: u.icon, extra, level: u.level || 'A1', title: titleIn(u.title, native), tip: NATIVE_TIPS[key]?.[u.id] || TIPS[target]?.[u.id] || '',
    lessons: [
      ...u.lessons.map((l) => ({
        id: l.id, unit: u.id, alpha: !!l.alpha, title: titleIn(l.title, native),
        words: mergeSame(l.words.map((r) => item(r, extra, l.id))), sents: l.sents.map((r) => item(r, extra, l.id)),
        // a short dialogue: lines of { who: 'A'|'B', t: text, n: English }
        talk: (l.talk || []).map(([who, tt, n]) => ({ who, t: tt, ...mean(tt, n, l.id) })),
      })),
      ...kindLessons(u),
    ],
  });
  const ex = EXTRA[target] || {};
  const units =
    target === 'en'
      ? enUnits(native, fields)
      : [...(KNOWS_SCRIPT[key] ? [] : ex.before || []).map((u) => mk(u, true)), ...CORE.map((u) => mk(u, false)), ...(ex.after || []).map((u) => mk(u, true)), ...(MORE[target] || []).map((u) => mk(u, true))];
  units.forEach((u, i) => (u.n = i + 1));
  const lessons = units.flatMap((u) => u.lessons);
  // Up to three example sentences for every word, so a new word is seen in use. Only sentences the learner can
  // already understand: from this lesson or an earlier one, and mostly made of words taught before (or now).
  const pos = new Map(lessons.map((l, i) => [l, i]));
  const stemOf = (x) => x.slice(0, 4);
  const taughtAt = new Map(); // a word stem -> the first lesson that teaches it
  lessons.forEach((l, i) => {
    if (l.alpha) return;
    for (const w of l.words) for (const x of tokens(main(w.t).toLowerCase(), target)) if (!taughtAt.has(stemOf(x))) taughtAt.set(stemOf(x), i);
  });
  // every taught single word: a form like "дорого" is its own word, not a form of "дорога"
  const taughtForms = new Set();
  for (const l of lessons) if (!l.alpha) for (const w of l.words) for (const f of alts(w.t)) taughtForms.add(main(f).toLowerCase());
  const pool = []; // { s, i, toks }
  const byStart = new Map(); // first 3 letters of a word in a sentence -> sentences
  lessons.forEach((l, i) => {
    if (l.alpha) return;
    for (const s of [...l.sents, ...(l.talk || [])]) {
      const toks = tokens(main(s.t).toLowerCase(), target);
      const e = { s, i, toks };
      pool.push(e);
      for (const x of new Set(toks.map((x) => x.slice(0, 3)))) {
        if (!byStart.has(x)) byStart.set(x, []);
        byStart.get(x).push(e);
      }
    }
  });
  const enCache = new Map();
  const enHas = (toks, key, pv) => {
    if (!enCache.has(key)) enCache.set(key, tokens(key.replace(/\s*\([^)]*\)/g, ''), 'en').map((x) => (EN_ANY.has(x) ? null : enForms(x))));
    const parts = enCache.get(key);
    if (!parts.length) return false;
    // "I'm / you're / it's" also hold the verb be
    const eq = (set, x) => set.has(x) || (set.has('am') && /^(i'm|you're|we're|they're|it's|he's|she's|that's)$/.test(x.replace('’', "'")));
    // null stands for "someone / your / something": one to three words
    const fits = (i, j) => {
      if (j === parts.length) return true;
      if (i >= toks.length) return false;
      if (parts[j]) return eq(parts[j], toks[i]) && (fits(i + 1, j + 1) || (pv && !j && parts.length === 2 && EN_SPLIT.has([...parts[1]][0]) && ((EN_PRON.has(toks[i + 1]) && fits(i + 2, 1)) || (EN_DET.has(toks[i + 1]) && toks[i + 4] !== 'case' && fits(i + 3, 1))))); // put it off, put the trip off
      return fits(i + 1, j + 1) || fits(i + 2, j + 1) || fits(i + 3, j + 1);
    };
    return toks.some((_, i) => fits(i, 0));
  };
  const findExs = (w, l) => {
    const key = main(w.t).toLowerCase();
    const here = pos.get(l);
    const multi = tokens(key, target).length > 1;
    const cut = key.length >= 6 ? 2 : key.length >= 4 ? 1 : 0;
    const stem = key.slice(0, key.length - cut);
    // is x a form of the word? Kazakh only adds endings (with қ/к/п turning into ғ/г/б before a vowel);
    // Russian changes the ending: a noun's last vowel, a verb's -ать/-ить/-еть
    const alt = { 'қ': 'ғ', 'к': 'г', 'п': 'б' };
    const ruStem = /(ться|тись)$/.test(key) ? key.slice(0, -5) : /[аяеиоу]ть$/.test(key) ? key.slice(0, -3) : /[аяоеыиьйу]$/.test(key) ? key.slice(0, -1) : key;
    const formOf = (x) => {
      if (target === 'kk') return x.startsWith(key) || (alt[key.slice(-1)] && x.startsWith(key.slice(0, -1) + alt[key.slice(-1)]));
      if (target === 'ru') return ruStem.length >= 3 && x.startsWith(ruStem) && x.length <= key.length + 3;
      return cut && x.startsWith(stem) && x.length <= key.length + 4;
    };
    const has = (e, loose) => {
      const low = main(e.s.t).toLowerCase();
      if (low === key) return false;
      if (target === 'en' && !loose) return enHas(e.toks, key, w.mark === 'pv');
      if (multi || NOSPACE.has(target)) return low.includes(key);
      return e.toks.some((x) => x === key || (!taughtForms.has(x) && formOf(x)));
    };
    let cands = (multi || NOSPACE.has(target) ? pool : byStart.get(key.slice(0, 3)) || []).filter((e) => e.i <= here && has(e));
    // English: no exact form in the course (an irregular verb …) -> the looser match by the beginning of the word
    if (target === 'en' && !cands.length) cands = (multi ? pool : byStart.get(key.slice(0, 3)) || []).filter((e) => e.i <= here && has(e, true));
    // how much of the sentence is already known (the new word itself counts as known)
    const known = (e) => e.toks.filter((x) => (taughtAt.get(stemOf(x)) ?? 1e9) <= here).length / Math.max(1, e.toks.length);
    // English: a full sentence comes before a line of a dialogue, which is hard to follow alone
    const scored = cands.map((e) => ({ e, k: known(e), same: e.i === here }));
    scored.sort((a, b) => (b.e.toks.length >= 3) - (a.e.toks.length >= 3) || (b.k >= 0.75) - (a.k >= 0.75) || b.same - a.same || (target === 'en' && !!a.e.s.who - !!b.e.s.who) || b.k - a.k || a.e.toks.length - b.e.toks.length || b.e.i - a.e.i);
    const out = [];
    for (const { e } of scored) {
      if (out.some((o) => main(o.t) === main(e.s.t))) continue;
      out.push(e.s);
      if (out.length === 3) break;
    }
    return out;
  };
  for (const l of lessons) {
    if (l.alpha) continue;
    for (const w of l.words) {
      w.exs = findExs(w, l);
      w.ex = w.exs[0] || null;
    }
  }
  // Word hints: every word form of the course -> meaning (and reading).
  const dict = new Map();
  for (const l of lessons) {
    if (l.alpha) continue;
    for (const w of [...l.words, ...l.sents]) {
      const toks = tokens(w.t, target);
      if (toks.length === 1 || l.words.includes(w)) {
        for (const k of alts(w.t).map((x) => x.toLowerCase())) if (!dict.has(k)) dict.set(k, w);
        if (toks.length === 1 && !dict.has(toks[0].toLowerCase())) dict.set(toks[0].toLowerCase(), w);
      }
    }
  }
  // Names keep their capital letter on word tiles.
  const names = new Map();
  for (const side of ['t', 'n']) {
    for (const lang of side === 't' ? [target] : [...new Set([native, 'en'])]) {
      const set = names.get(lang) || new Set(lang === 'en' ? ['I'] : []);
      for (const l of lessons) for (const s of [...l.sents, ...(l.story || [])]) if (side === 't' || s.nl === lang) tokens(s[side], lang).forEach((w, i) => i > 0 && /^\p{Lu}/u.test(w) && set.add(w));
      names.set(lang, set);
    }
  }
  // English: words the learners already know are not taught or asked (wn keeps the number of sessions and their ids)
  if (target === 'en') {
    for (const l of lessons) {
      l.wn = l.words.length;
      l.words = l.words.filter((w) => !EN_EASY.has(main(w.t)));
    }
    for (const u of units) u.lessons = u.lessons.filter((l) => !EN_SKIP.has(l.id));
    lessons.splice(0, lessons.length, ...units.flatMap((u) => u.lessons));
  }
  const course = { key, native, target, units, lessons, dict, names, fields: target === 'en' ? pickedFields(native, fields) : null };
  cache.set(ck, course);
  return course;
}

// A word as it stands in a sentence -> the taught word it comes from, and what its endings mean.
// Kazakh adds endings (ата + м = my grandfather, бақ + атын = used to herd); Russian changes them (дорогу -> дорога).
const KK_ENDS = [
  // possession
  ['ымыз|іміз|мыз|міз', 'our'], ['ыңыз|іңіз|ңыз|ңіз', 'your (polite)'], ['ым|ім|м', 'my'], ['ың|ің|ң', 'your'], ['сы|сі|ы|і', 'his / her'],
  // plural and cases
  ['лар|лер|дар|дер|тар|тер', 'plural'], ['нда|нде|да|де|та|те', 'in / at'], ['нан|нен|дан|ден|тан|тен', 'from'],
  ['ның|нің|дың|дің|тың|тің', 'of'], ['на|не|ға|ге|қа|ке|а|е', 'to'], ['ны|ні|ды|ді|ты|ті|н', 'the (object)'],
  ['мен|бен|пен', 'with'], ['дай|дей|тай|тей', 'like'], ['дағы|дегі|тағы|тегі', 'which is in'], ['сыз|сіз', 'without'], ['лы|лі|ды|ді|ты|ті', 'with / having'],
  // verbs
  ['атын|етін|йтын|йтін', 'used to / who does'], ['ған|ген|қан|кен', 'did / who did'], ['атын|йтын', 'habitual'],
  ['ады|еді|йды|йді', 'does'], ['мақ|мек|бақ|бек|пақ|пек', 'going to'], ['уға|уге', 'to (do)'], ['у', 'to (do) / doing'],
  ['ып|іп|п', 'and / having done'], ['а|е|й', 'doing'], ['ма|ме|ба|бе|па|пе', 'not'], ['май|мей|бай|бей|пай|пей', 'not'],
  ['са|се', 'if'], ['шы|ші', 'please (do)'], ['ңдар|ңдер|ыңдар|іңдер', 'you all (do)'], ['айық|ейік|йық|йік', "let's"],
  ['ды|ді|ты|ті', 'did'], ['мын|мін|бын|бін|пын|пін', 'I'], ['сың|сің', 'you'], ['сыз|сіз', 'you (polite)'], ['мыз|міз|быз|біз|пыз|піз', 'we'],
  ['дым|дім|тым|тім', 'I did'], ['дық|дік|тық|тік', 'we did'], ['дың|дің|тың|тің', 'you did'], ['ғым|гім|қым|кім', 'want to'],
  ['ушы|уші', 'one who does'], ['ар|ер|р', 'will'], ['ғы|гі|қы|кі', 'want'], ['ша|ше', 'in the manner of'], ['дар|дер', 'plural'],
  ['ақ|ек', 'just'], ['ғой|қой', '(you know)'], ['ма|ме|ба|бе|па|пе', '?'], ['ші|шы', 'please'],
].flatMap(([forms, gloss]) => forms.split('|').map((f) => [f, gloss]));
const ENDSET = new Map();
for (const [f, g] of KK_ENDS) if (!ENDSET.has(f)) ENDSET.set(f, g);
// split a tail into known endings (longest first), at most four of them
function splitEnd(tail, depth = 0) {
  if (!tail) return [];
  if (depth > 3) return null;
  for (let n = Math.min(5, tail.length); n >= 1; n--) {
    const f = tail.slice(0, n);
    if (!ENDSET.has(f)) continue;
    const rest = splitEnd(tail.slice(n), depth + 1);
    if (rest) return [[f, ENDSET.get(f)], ...rest];
  }
  return null;
}
const KK_ALT = { 'ғ': 'қ', 'г': 'к', 'б': 'п' };
// a Kazakh verb is taught as "-у" (оқу, бару) or inside a phrase (мал бағу): its stem is what comes before the -у
function kkVerbs(course) {
  if (course._verbs) return course._verbs;
  const v = new Map();
  for (const [k, d] of [...course.dict].sort((p, q) => p[0].split(' ').length - q[0].split(' ').length)) {
    if (!alts(d.n).some((m) => /^to\s|ing\b/i.test(m))) continue;
    const words = k.split(/\s+/);
    // a single-word verb (жазу) beats a phrase ending in it (жауап жазу)
    if (words.length > 1 && v.has(words.at(-1).slice(0, -1))) continue;
    const last = words.at(-1);
    if (!/у$|ю$/.test(last) || last.length < 3) continue;
    const st = last.endsWith('ю') ? last.slice(0, -1) + 'й' : last.slice(0, -1);
    // оқу is оқы- + у: the stem may also end in ы / і
    for (const x of [st, st + 'ы', st + 'і']) if (!v.has(x)) v.set(x, d);
  }
  return (course._verbs = v);
}
const tidy = (w) => w.toLowerCase().replace(/[^\p{L}\p{N}'-]/gu, '');
// The glossary of word forms loads the first time a word is tapped (it is large).
// For speakers of a language with its own glossary (Russian speakers learning Kazakh), that one comes first.
const NATIVE_GLOSS = {}; // e.g. { kk: ['ru'] } with web/gloss-kk-ru.js (not published yet)
const readGloss = (G, nl) => new Map(Object.entries(G).map(([k, v]) => {
  const [n, how] = v.split(' ~ ');
  return [k, { t: k, n: n.trim(), how: how?.trim() || '', nl }];
}));
export async function loadGloss(course) {
  if (course.gloss || !['kk', 'ru'].includes(course.target)) return;
  try {
    const { default: G } = await import(`./gloss-${course.target}.js`);
    course.gloss = readGloss(G, 'en');
  } catch {
    course.gloss = new Map();
  }
  if (NATIVE_GLOSS[course.target]?.includes(course.native)) {
    try {
      const { default: G } = await import(`./gloss-${course.target}-${course.native}.js`);
      course.glossN = readGloss(G, course.native);
    } catch {
      course.glossN = null;
    }
  }
}
export function lookupWord(course, w) {
  const x = tidy(w);
  const hit = course.dict.get(x);
  const own = (d) => d && (d.nl || course.native) === course.native;
  if (own(hit)) return { d: hit };
  // a meaning in the learner's own language first, then English
  const gn = course.glossN?.get(x);
  if (gn) return { d: gn, how: gn.how };
  if (hit) return { d: hit };
  // every word form of the course sentences has a gloss: meaning ~ how it is built
  const g = course.gloss?.get(x);
  if (g) return { d: g, how: g.how };
  if (/^\p{Lu}/u.test(w) && course.names.get(course.target)?.has(w.replace(/[^\p{L}\p{N}'-]/gu, ''))) return { name: true };
  if (course.target === 'kk') {
    const verbs = kkVerbs(course);
    const VERBAL = /^(атын|етін|йтын|йтін|ған|ген|қан|кен|ады|еді|йды|йді|ып|іп|п|у|уға|уге|ды|ді|ты|ті|мақ|мек|са|се|май|мей|ар|ер|р|а|е|й|шы|ші|дым|дім|тым|тім|дық|дік|тық|тік|дың|дің|айық|ейік|йық|йік)$/;
    const get = (h) => (own(course.dict.get(h)) && course.dict.get(h)) || course.glossN?.get(h) || course.dict.get(h) || course.gloss?.get(h);
    let best = null;
    for (let n = x.length - 1; n >= 2; n--) {
      const head = x.slice(0, n);
      const parts = splitEnd(x.slice(n));
      if (!parts) continue;
      const alt = KK_ALT[head.slice(-1)] ? head.slice(0, -1) + KK_ALT[head.slice(-1)] : null;
      const d = get(head) || (alt && get(alt));
      const vd = verbs.get(head) || (alt && verbs.get(alt));
      const verbal = VERBAL.test(parts[0][0]);
      const hit = verbal && vd ? vd : d || vd;
      if (!hit) continue;
      // fewer endings is the likelier reading; then the longer base word
      const score = parts.length * 10 - n + (hit === vd && !verbal ? 5 : 0) + (hit === d && verbal && !/^(сы|сі|ы|і|да|де|та|те|ды|ді|ты|ті|а|е)$/.test(parts[0][0]) ? 3 : 0);
      if (!best || score < best.score) best = { d: hit, score, end: x.slice(n), parts };
    }
    if (best) return { d: best.d, base: main(best.d.t).toLowerCase(), end: best.end, gloss: best.parts.map((p) => p[1]).filter((g, i, a) => a.indexOf(g) === i).join(' + ') };
  }
  if (course.target === 'ru' && x.length > 3) {
    for (let n = x.length - 1; n >= Math.max(3, x.length - 4); n--) {
      const stem = x.slice(0, n);
      for (const tail of ['', 'а', 'я', 'о', 'е', 'ь', 'й', 'ы', 'и', 'ть', 'ти', 'ый', 'ий', 'ой', 'ая', 'ое', 'ся', 'ться', 'сть']) {
        const d = course.dict.get(stem + tail) || course.gloss?.get(stem + tail);
        if (d) return { d, base: stem + tail };
      }
    }
  }
  return {};
}

export const lessonKey = (course, l) => `${course.key}:${l.id}`;
const doneId = (state, course, id) => (state.done[`${course.key}:${id}`]?.n || 0) > 0;
// A lesson split into short sessions is done when the whole lesson was done before, and a whole lesson
// is done when all its sessions were (so changing the lesson length never loses progress).
export const isDone = (state, course, l) =>
  doneId(state, course, l.id) ||
  (l.parent ? doneId(state, course, l.parent) : [2, 3].some((n) => [...Array(n)].every((_, i) => doneId(state, course, `${l.id}-${i + 1}`))));

// ---------- sessions (setting "lesson length": 2, 3 or 5 minutes) ----------
// A session brings at most NEW_MAX new words, so a lesson of 6 words is learned in 2 sessions (3 with the
// 2-minute setting); the words then come back in later sessions (lesson.js). 5 and 3 minutes: 2 sessions,
// 2 minutes: 3. A session keeps its own words and sentences, the dialogue comes in the last one; listening and
// review get fewer tasks in short sessions.
export const NEW_MAX = 3;
export const partsFor = (min) => (min <= 2 ? 3 : min <= 3 ? 2 : 1);
const splitCache = new Map();
export function withSessions(course, min) {
  const P = partsFor(min);
  const key = `${course.key}|${course.fields || ''}|${P}`;
  if (splitCache.has(key)) return splitCache.get(key);
  const cap = P === 3 ? 10 : P === 2 ? 15 : 0;
  const chunk = (arr, n, i) => {
    const size = Math.ceil(arr.length / n);
    return arr.slice(i * size, (i + 1) * size);
  };
  const split = (l) => {
    if (l.alpha || l.kind === 'story') return [l];
    if (l.kind === 'listen' || l.kind === 'review' || l.kind === 'dict') return [cap ? { ...l, cap } : l];
    const n = l.kind === 'phr' ? Math.min(P, Math.ceil(l.sents.length / 3)) : Math.min(3, Math.max(P, Math.ceil((l.wn ?? l.words.length) / NEW_MAX)));
    if (n <= 1) return [cap ? { ...l, cap } : l];
    return Array.from({ length: n }, (_, i) => ({
      ...l, id: `${l.id}-${i + 1}`, parent: l.id, part: i + 1, parts: n, cap: cap || 18, title: `${l.title} · ${i + 1}/${n}`,
      words: l.kind === 'phr' ? l.words : chunk(l.words, n, i), sents: chunk(l.sents, n, i), talk: i === n - 1 ? l.talk : [], allWords: l.words, gram: chunk(l.gram || [], n, i),
      core: l.core ? { ...l.core, card: i === 0, items: chunk(l.core.items, n, i) } : null, picks: chunk(l.picks || [], n, i), fix: chunk(l.fix || [], n, i),
      para: chunk(l.para || [], n, i), write: chunk(l.write || [], n, i),
    }));
  };
  const units = course.units.map((u) => ({ ...u, lessons: u.lessons.flatMap(split) }));
  const out = { ...course, units, lessons: units.flatMap((u) => u.lessons), parts: P };
  splitCache.set(key, out);
  return out;
}
// The furthest lesson done (-1 when none). Lessons before it stay open even when not done: ones the level
// test skipped, or lessons added to the course later.
export const lastDone = (state, course) => {
  for (let i = course.lessons.length - 1; i >= 0; i--) if (isDone(state, course, course.lessons[i])) return i;
  return -1;
};
// Where the learner is: the first lesson not done after the furthest one done (or null when all are done).
export const nextLesson = (state, course) => {
  // English: units added later stand between the old ones (particles, Writing …), so the learner is led to them first
  // (lessons passed by the level test are marked done, so nothing old comes back)
  if (course.target === 'en') return course.lessons.find((l) => !isDone(state, course, l)) || null;
  const last = lastDone(state, course);
  return course.lessons.slice(last + 1).find((l) => !isDone(state, course, l)) || course.lessons.find((l) => !isDone(state, course, l)) || null;
};
export const unlocked = (state, course, l, last = lastDone(state, course)) => {
  const i = course.lessons.indexOf(l);
  return i <= last + 1 || isDone(state, course, l);
};
export const COURSE_INFO = { kk: 'full', ru: 'full', en: 'full' };
