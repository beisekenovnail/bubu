// Exercises: built from the course data, then played one by one in a full-screen view.
import { wrappers } from './fx.js';
import { EN_TWINS } from './course/en-marks.js';
import { $, $$, esc, wrapWords, shuffle, pick, main, alts, tokens, check, show, speak, canSpeak, translit, today, addDays, LANGS, NOSPACE, sfx, preloadClips, toast, sayParts } from './util.js';

const fx = (kind, n) => S.getState().prefs.audio !== false && sfx(kind, n);
import { t } from './i18n.js';
import * as S from './store.js';
import { aiBox, errText, fmt } from './ai.js';
import { emo, icon, bubu, cat, catFor, castFor, buddy, LOOKS, lookKeys, thinkBubu } from './art.js';
import { lookupWord, loadGloss, dictPool } from './course.js';
import { segment, wrongSfx, reason } from './kkgram.js';
import KK_CLEAR from './kk-clear.js';

// ---------- building exercises ----------

// The language a meaning is written in: the learner's own, or English where a unit has no translation for it yet.
const nl = (course, x) => (x && x.nl) || course.native;

function pool(course, lesson, field = 'words') {
  const same = lesson ? lesson[field] : [];
  const all = course.lessons.filter((l) => !!l.alpha === !!lesson?.alpha).flatMap((l) => l[field]);
  return { same, all };
}
// Two words are too close to be asked against each other: listed near-synonyms, or meanings that share a part ("暴跌" in both).
const glosses = (n) => main(n).toLowerCase().replace(/[（(][^）)]*[)）]/g, '').split(/[;,；，、/]/).map((x) => x.trim()).filter((x) => x.length > 1);
const tooClose = (a, b) => {
  if (EN_TWINS.get(main(a.t))?.has(main(b.t))) return true;
  const g = glosses(a.n);
  return glosses(b.n).some((x) => g.includes(x));
};
// Three wrong options: never the same word or the same meaning as the answer.
function distractors(item, { same, all }, n = 3) {
  const ok = (x) => !tooClose(item, x) && main(x.t).toLowerCase() !== main(item.t).toLowerCase() && main(x.n).toLowerCase() !== main(item.n).toLowerCase() && (x.nl || '') === (item.nl || '');
  const out = [];
  const seenT = new Set([main(item.t).toLowerCase()]);
  const seenN = new Set([main(item.n).toLowerCase()]);
  for (const x of [...shuffle(same), ...shuffle(all)]) {
    if (out.length >= n) break;
    const kt = main(x.t).toLowerCase();
    const kn = main(x.n).toLowerCase();
    if (!ok(x) || seenT.has(kt) || seenN.has(kn)) continue;
    seenT.add(kt);
    seenN.add(kn);
    out.push(x);
  }
  return out;
}

export function mcEx(course, item, dir, lesson, { badge = '', field = 'words' } = {}) {
  const wrong = distractors(item, pool(course, lesson, field));
  const opts = shuffle([item, ...wrong]);
  const tn = dir === 'tn';
  return {
    type: 'mc', item, badge, alpha: lesson?.alpha,
    q: lesson?.alpha ? (tn ? t('qSound') : t('qLetter')) : tn ? t('qMeaning') : t('qHowSay', { lang: t('lang_' + course.target) }),
    prompt: tn ? { text: item.t, lang: course.target, read: item.read } : { text: item.n, lang: nl(course, item) },
    options: opts.map((o) => (tn ? { text: o.n, lang: nl(course, o) } : { text: o.t, lang: course.target, read: o.read })),
    answer: opts.indexOf(item),
    say: tn || lesson?.alpha ? null : item.t,
  };
}

// Picture choice: "Which one is 'apple'?" — four pictures with the word in the language learned.
export function picEx(course, item, lesson) {
  if (!item.pic) return null;
  // words of this lesson and unit first (a herb among vegetables, not among random things); every picture is different
  const pics = new Set([item.pic]);
  const fresh = (list) => shuffle(list).filter((x) => x.pic && !pics.has(x.pic) && !tooClose(item, x) && pics.add(x.pic));
  const near = fresh([...lesson.words, ...(lesson.unit ? course.lessons.filter((l) => l.unit === lesson.unit).flatMap((l) => l.words) : [])]);
  const wrong = distractors(item, { same: near, all: fresh(course.lessons.flatMap((l) => l.words)) });
  if (wrong.length < 3) return null;
  const opts = shuffle([item, ...wrong]);
  return {
    type: 'mc', pics: true, item, q: t('qPic', { w: show(main(item.n), nl(course, item)) }),
    prompt: { text: item.n, lang: nl(course, item) },
    options: opts.map((o) => ({ text: o.t, lang: course.target, read: o.read, pic: o.pic })),
    answer: opts.indexOf(item),
  };
}

// Listening: hear a word and pick how it is written.
export function hearEx(course, item, lesson) {
  const wrong = distractors(item, pool(course, lesson));
  const opts = shuffle([item, ...wrong]);
  return {
    type: 'mc', hear: true, item, q: t('qHear'), prompt: { text: item.t, lang: course.target },
    options: opts.map((o) => ({ text: o.t, lang: course.target, read: o.read })), answer: opts.indexOf(item), say: item.t,
  };
}

// Conversation: read (and hear) a short dialogue and choose the missing reply.
export function talkEx(course, lesson) {
  const lines = lesson.talk || [];
  const gaps = lines.map((x, i) => i).filter((i) => i > 0 && lines[i].who === 'B');
  if (!gaps.length) return null;
  const gap = gaps[Math.floor(Math.random() * gaps.length)];
  const right = lines[gap];
  // Wrong replies come from dialogues on other topics and are full phrases, so they can't also fit here.
  const used = new Set(lines.map((x) => main(x.t).toLowerCase()));
  const others = shuffle(
    course.lessons
      .filter((l) => l.unit !== lesson.unit)
      .flatMap((l) => (l.talk || []).filter((x) => x.who === 'B' && tokens(x.t, course.target).length >= 3 && !used.has(main(x.t).toLowerCase()))),
  ).slice(0, 2);
  if (others.length < 2) return null;
  const opts = shuffle([right, ...others]);
  return {
    type: 'talk', q: t('qTalk'), lines: lines.slice(0, gap + 1), gap, item: { t: right.t, n: right.n },
    options: opts.map((o) => ({ text: o.t, lang: course.target })), answer: opts.indexOf(right), lang: course.target,
    say: lines[gap - 1].t, sayAfter: right.t,
  };
}

export const teachEx = (course, items, alpha) => ({
  type: 'teach', q: items.length === 1 ? (alpha ? t('newLetter') : t('newWord')) : alpha ? t('newLetters') : t('newWords'), items, alpha, one: items.length === 1,
  say: items.length === 1 && !alpha ? items[0].t : null,
});

export function pairsEx(course, items) {
  // every left and every right text must be different, or the pairs would be ambiguous
  const out = [];
  for (const x of items) if (!out.some((o) => main(o.t).toLowerCase() === main(x.t).toLowerCase() || main(o.n).toLowerCase() === main(x.n).toLowerCase())) out.push(x);
  return { type: 'pairs', q: t('qPairs'), items: out.slice(0, 5) };
}

const caseTile = (course, w, i, lang) => (i === 0 && !NOSPACE.has(lang) && !course.names.get(lang)?.has(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w);
function tilesFor(course, answer, lang, side) {
  const toks = tokens(answer, lang).map((w, i) => caseTile(course, w, i, lang));
  const have = new Set(toks.map((w) => w.toLowerCase()));
  const extra = [];
  for (const s of shuffle(course.lessons.flatMap((l) => (l.alpha ? [] : l.sents)))) {
    if (side === 'n' && nl(course, s) !== lang) continue;
    tokens(s[side], lang).forEach((w, i) => {
      const c = caseTile(course, w, i, lang);
      const low = c.toLowerCase();
      if (!have.has(low) && /\p{L}/u.test(c) && extra.length < Math.min(4, Math.max(toks.length >= 10 ? 1 : 2, 9 - toks.length))) {
        have.add(low);
        extra.push(c);
      }
    });
    if (extra.length >= 4) break;
  }
  return shuffle([...toks, ...extra]);
}

export function bankEx(course, s, dir) {
  const tn = dir === 'tn';
  const alang = tn ? nl(course, s) : course.target;
  return {
    type: 'bank', item: s, q: tn ? t('qTranslate') : t('qWriteIn', { lang: t('lang_' + course.target) }),
    prompt: tn ? { text: s.t, lang: course.target } : { text: s.n, lang: nl(course, s) },
    answer: tn ? s.n : s.t, alang, tiles: tilesFor(course, tn ? s.n : s.t, alang, tn ? 'n' : 't'),
    say: tn ? s.t : null, sayAfter: tn ? null : s.t,
  };
}

export const listenEx = (course, s) => ({
  type: 'bank', listen: true, item: s, q: t('qListen'), say: s.t, answer: s.t, alang: course.target, tiles: tilesFor(course, s.t, course.target, 't'),
});

export function blankEx(course, s) {
  const toks = tokens(s.t, course.target);
  const cands = toks.map((w, i) => [w, i]).filter(([w]) => w.length > 1 || NOSPACE.has(course.target));
  if (toks.length < 3 || !cands.length) return null;
  const [word, idx] = cands[Math.floor(Math.random() * cands.length)];
  const others = [];
  for (const x of shuffle(course.lessons.flatMap((l) => (l.alpha ? [] : l.sents)))) {
    for (const w of tokens(x.t, course.target)) if (w.toLowerCase() !== word.toLowerCase() && !others.some((o) => o.toLowerCase() === w.toLowerCase()) && others.length < 2) others.push(w);
    if (others.length >= 2) break;
  }
  const opts = shuffle([word, ...others]);
  const parts = toks.map((w, i) => (i === idx ? '___' : w));
  return { type: 'blank', item: s, q: t('qBlank'), parts, options: opts, answer: opts.indexOf(word), hint: main(s.n), hlang: nl(course, s), lang: course.target, say: s.t };
}

// No writing tasks at all (2026-12-16): recall of a word is asked by listening or by picking it.
export function typeEx(course, w, lesson) {
  return (voiceOn(course) && Math.random() < 0.5 && hearEx(course, w, lesson)) || mcEx(course, w, 'nt', lesson);
}
// Build the word from letter tiles (long words: from pieces of 2-3 letters), with 2 letters that do not belong.
export function spellEx(course, w) {
  const word = main(w.t).trim().replace(/[!?.,;:]+$/u, '');
  const chars = [...word];
  const size = chars.length > 9 ? Math.ceil(chars.length / 7) : 1;
  const tiles = [];
  for (let i = 0; i < chars.length; i += size) tiles.push(chars.slice(i, i + size).join(''));
  const pool = new Set();
  for (const l of shuffle(course.lessons.filter((x) => !x.alpha && !x.kind)).slice(0, 12)) for (const x of l.words) for (const ch of main(x.t).toLowerCase()) if (/\p{L}/u.test(ch) && !word.toLowerCase().includes(ch)) pool.add(ch);
  const extra = shuffle([...pool]).slice(0, size === 1 ? 2 : 1).map((ch) => (size === 1 ? ch : ch + shuffle([...pool])[0]));
  return {
    type: 'bank', spell: true, item: w, q: t('qSpell'), prompt: { text: w.n, lang: nl(course, w) }, answer: word, alang: course.target,
    tiles: shuffle([...tiles, ...extra]), sayAfter: w.t, say: null,
  };
}

// ---------- Kazakh only: endings, mistakes, sounds ----------
const kkWord = (course) => (course._isWord ||= (x) => !x.includes(' ') && course.dict.has(x));
// every word form the course uses (a "wrong" form must not be one of them)
function courseForms(course) {
  if (!course._forms) {
    const set = new Set(course.dict.keys());
    for (const l of course.lessons) for (const x of [...l.sents, ...(l.story || []), ...(l.talk || [])]) for (const w of tokens(x.t, course.target)) set.add(w.toLowerCase());
    course._forms = set;
  }
  return course._forms;
}
// words of a sentence that are a course word + a case or plural ending (and not a dictionary word themselves)
function endings(course, s) {
  const isW = kkWord(course);
  return tokens(s.t, course.target)
    .map((w, i) => {
      const g = segment(w, isW);
      return g && !isW(w.toLowerCase()) ? { ...g, w, i } : null;
    })
    .filter(Boolean);
}
const whyEnding = (g) => {
  const r = reason(g);
  return t('whyEnding', { w: g.stem + g.sfx, v: r.v, kind: t(r.back ? 'hBack' : 'hFront'), c: r.c, sfx: g.sfx });
};
// "кітап___ → -тар / -тер / -дар": the ending that fits the word's last vowel and last sound
export function endingEx(course, s) {
  if (course.target !== 'kk') return null;
  const toks = tokens(s.t, course.target);
  const g = toks.length >= 2 && toks.length <= 10 && pick(endings(course, s), 1)[0];
  if (!g) return null;
  const { harm, cons, both } = wrongSfx(g);
  const wrong = [harm, ...shuffle(cons).slice(0, 1)];
  if (wrong.length < 2) wrong.push(...shuffle(both).slice(0, 1));
  const opts = shuffle([g.sfx, ...wrong]);
  return {
    type: 'blank', ending: true, uid: `end|${s.t}|${g.i}`, noRec: true, item: s, q: t('qEnding'), parts: toks, gapAt: g.i, stem: g.stem,
    options: opts.map((x) => '-' + x), answer: opts.indexOf(g.sfx), hint: main(s.n), hlang: nl(course, s), lang: course.target, say: null, sayAfter: s.t, why: whyEnding(g),
  };
}
// One word of a sentence has the wrong ending: tap it.
export function spotEx(course, s) {
  if (course.target !== 'kk') return null;
  const toks = tokens(s.t, course.target);
  if (toks.length < 3 || toks.length > 10) return null;
  const forms = courseForms(course);
  for (const g of shuffle(endings(course, s))) {
    const { harm, cons } = wrongSfx(g);
    const bad = [harm, ...shuffle(cons)].map((x) => g.stem + x).find((x) => !forms.has(x.toLowerCase()));
    if (!bad) continue;
    const opts = toks.map((w, i) => (i === g.i ? bad : w));
    return {
      type: 'spot', uid: `spot|${s.t}`, noRec: true, item: s, q: t('qSpot'), options: opts, answer: g.i, hint: main(s.n), hlang: nl(course, s), lang: course.target,
      sayAfter: s.t, why: `${bad} → ${g.w}. ${whyEnding(g)}`,
    };
  }
  return null;
}
// Hear a word and pick the letter that is missing: қ or к, ң or н, ө or о … (only words the voice says clearly)
const LETTERS = { қ: 'қк', к: 'кқ', ғ: 'ғг', г: 'гғ', ң: 'ңн', н: 'нң', ә: 'әае', а: 'аә', е: 'еә', ө: 'өо', о: 'оө', ү: 'үұ', ұ: 'ұүу', і: 'іы', ы: 'ыі' };
const CLEAR = new Set(KK_CLEAR);
export function letterEx(course, w) {
  if (course.target !== 'kk' || !voiceOn(course)) return null;
  const word = main(w.t).toLowerCase().trim();
  if (!CLEAR.has(word)) return null;
  const ch = [...word];
  const at = (re) => ch.map((x, i) => i).filter((i) => re.test(ch[i]) && !(i === 0 && 'нң'.includes(ch[i])));
  const spots = at(/[қғңәөүұі]/u).length ? at(/[қғңәөүұі]/u) : at(/[кгнаоы]/u);
  if (!spots.length) return null;
  const i = pick(spots, 1)[0];
  const opts = shuffle([...LETTERS[ch[i]]]);
  return {
    type: 'blank', letter: true, uid: `ltr|${word}`, item: w, q: t('qWhichLetter'), parts: [ch.slice(0, i).join(''), ch.slice(i + 1).join('')],
    options: opts, answer: opts.indexOf(ch[i]), hint: main(w.n), hlang: nl(course, w), lang: course.target, say: w.t,
  };
}
// one task of each kind for a lesson: endings and mistakes from its sentences (or the last lessons'), a sound from its words
function kkExtras(course, sents, words) {
  if (course.target !== 'kk') return [];
  const ss = shuffle(sents);
  const e = ss.map((s) => endingEx(course, s)).find(Boolean);
  const sp = ss.filter((s) => s !== e?.item).map((s) => spotEx(course, s)).find(Boolean);
  const l = shuffle(words).map((w) => letterEx(course, w)).find(Boolean);
  return [e, sp, l].filter(Boolean);
}

// "I ___ here since 2019." → have lived / live / am living: the right form, then why.
export function grammarEx(course, g, lesson) {
  if (!g || !g.s?.includes('___') || !g.ok || !Array.isArray(g.wrong)) return null;
  const opts = shuffle([g.ok, ...g.wrong.slice(0, 2)]);
  const [a, b] = g.s.split('___');
  const full = (a + g.ok + b).replace(/\s+/g, ' ').trim();
  return {
    type: 'blank', gram: true, uid: `gr|${g.s}`, noRec: true, item: { t: full, n: '' }, q: t('qForm'), parts: [a, b],
    options: opts, answer: opts.indexOf(g.ok), lang: course.target, say: null, sayAfter: full, why: g.why || '', lesson: lesson?.id,
  };
}

// ---------- English: particles, situations, wrong words, paragraphs, writing ----------
// What a particle means ("off"): one card with its senses, then "what does OFF do in this sentence?".
const coreEx = (c) => ({ type: 'core', q: t('qCore', { p: c.p.toUpperCase() }), core: c, uid: `core|${c.p}`, noRec: true });
function senseEx(course, c, x) {
  const right = c.senses[x.i];
  if (!right) return null;
  const opts = shuffle([right, ...shuffle(c.senses.filter((s) => s !== right)).slice(0, 2)]);
  return {
    type: 'mc', sense: c.p, uid: `sense|${x.t}`, noRec: true, item: { t: x.t, n: right.n }, q: t('qSense', { p: c.p.toUpperCase() }), prompt: { text: x.t, lang: course.target },
    options: opts.map((o) => ({ text: `${o.ic} ${o.n}`, lang: course.native })), answer: opts.indexOf(right), why: x.why,
  };
}
// A situation in the learner's language → the English sentence that fits it.
function pickEx(course, x) {
  const opts = shuffle([x.ok, ...x.wrong]);
  return {
    type: 'mc', situ: true, uid: `pick|${x.ok}|${x.q}`, noRec: true, item: { t: x.ok, n: '' }, q: t('qPick'), prompt: { text: x.q, lang: course.native },
    options: opts.map((o) => ({ text: o, lang: course.target })), answer: opts.indexOf(x.ok), why: x.why,
  };
}
// One wrong word in a sentence: tap it.
const bareW = (w) => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
function fixEx(course, x) {
  const toks = x.s.split(/\s+/);
  const at = toks.findIndex((w) => bareW(w) === x.bad);
  if (at < 0) return null;
  const good = toks.map((w, i) => (i === at ? w.replace(x.bad, x.ok) : w)).join(' ').replace(/\s+/g, ' ').replace(/ ([,.!?;:])/g, '$1').trim();
  const right = good.charAt(0).toUpperCase() + good.slice(1);
  return {
    type: 'spot', uid: `fix|${x.s}`, noRec: true, item: { t: right, n: '' }, q: t('qSpot'), options: toks, answer: at, hint: '', hlang: course.native, lang: course.target,
    sayAfter: right, why: `${x.bad} → ${x.ok || '✕'}. ${x.why}`,
  };
}
// Sentences of a paragraph in the wrong order.
function paraEx(course, x) {
  let tiles = shuffle(x.lines);
  for (let k = 0; k < 5 && tiles.every((l, i) => l === x.lines[i]); k++) tiles = shuffle(x.lines);
  return { type: 'bank', order: true, para: true, uid: `para|${x.lines[0]}`, noRec: true, item: { t: x.lines.join(' '), n: '' }, q: t('qPara'), lines: x.lines, tiles, answer: x.lines.join(' '), alang: course.target, why: x.why };
}
// Dictation (Writing profile): hear a sentence, type it. Checked on the phone, word by word.
const dictEx = (course, s) => ({ type: 'dict', uid: `dict|${main(s.t)}`, noRec: true, item: s, q: t('qDict'), say: s.t, answer: s.t, alang: course.target });
function dictItems(course, lesson) {
  const { own, other } = dictPool(course.native);
  const total = !lesson.cap || lesson.cap > 15 ? 8 : lesson.cap > 10 ? 7 : 5;
  // the sentences get longer from unit to unit
  const lo = 5 + Math.min(3, Math.floor(lesson.step / 5));
  const hi = 9 + Math.min(6, Math.floor(lesson.step / 2.5));
  const fit = (x) => x.n1 >= lo && x.n1 <= hi;
  const mine = other.filter((x) => x.unit === lesson.unit && fit(x));
  const out = [...pick(own.filter(fit), Math.ceil(total * 0.4)), ...pick(mine, Math.floor(total * 0.3))];
  out.push(...pick(other.filter((x) => fit(x) && !out.includes(x)), total - out.length));
  return out.sort((a, b) => a.n1 - b.n1).map((s) => dictEx(course, s));
}
// Words are compared without capitals and punctuation; "sea-level" = "sea level", 5 = five, okay = OK.
const DICT_SAME = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve', okay: 'ok' };
const dictWords = (x) => (x.replace(/[’‘ʼ`´]/g, "'").match(/[\p{L}\p{N}]+(?:'[\p{L}\p{N}]+)*/gu) || []).map((w) => ({ w, k: DICT_SAME[w.toLowerCase()] || w.toLowerCase() }));
export function dictCheck(given, expected) {
  let best = null;
  for (const e of alts(expected)) {
    const A = dictWords(given);
    const B = dictWords(e);
    const L = Array.from({ length: A.length + 1 }, () => new Uint16Array(B.length + 1));
    for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i].k === B[j].k ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = [];
    let bad = 0;
    let i = 0;
    let j = 0;
    while (i < A.length || j < B.length) {
      if (i < A.length && j < B.length && A[i].k === B[j].k) out.push(esc(B[j++].w)), i++;
      else if (i < A.length && (j >= B.length || L[i + 1][j] >= L[i][j + 1])) out.push(`<s>${esc(A[i++].w)}</s>`), bad++;
      else out.push(`<mark>${esc(B[j++].w)}</mark>`), bad++;
    }
    if (!best || bad < best.bad) best = { ok: !bad, bad, html: out.join(' '), want: e };
  }
  return best;
}
// The other typed task (Writing profile): the learner writes, Bubu corrects.
const writeEx = (course, x) => ({ type: 'write', uid: `wr|${x.q}|${x.src || x.model}`, noRec: true, item: { t: x.model, n: '' }, q: x.src ? t('qRewrite') : t('qWrite'), task: x.q, src: x.src, model: x.model, min: x.min || 4, tip: x.tip, alang: course.target });
const situTasks = (course, l) => [...(l.picks || []).map((x) => pickEx(course, x)), ...(l.fix || []).map((x) => fixEx(course, x))].filter(Boolean);
const senseTasks = (course, l) => (l.core ? l.core.items.map((x) => senseEx(course, l.core, x)).filter(Boolean) : []);

// ---------- more tasks without typing: dialogue order, numbers, true/false, pairs by ear, speed round ----------
// Put 3-4 lines of a dialogue in order (tap or drag them).
export function orderEx(course, lesson) {
  const lines = (lesson?.talk || []).slice(0, 4);
  if (lines.length < 3 || new Set(lines.map((x) => main(x.t))).size < lines.length) return null;
  const texts = lines.map((x) => main(x.t));
  let tiles = shuffle(texts);
  for (let k = 0; k < 5 && tiles.every((x, i) => x === texts[i]); k++) tiles = shuffle(texts);
  return {
    type: 'bank', order: true, uid: `ord|${lesson.id}`, noRec: true, item: { t: texts.join(' '), n: lines.map((x) => main(x.n)).join(' ') },
    q: t('qOrder'), lines: texts, tiles, answer: texts.join(' — '), alang: course.target,
  };
}
// Hear a number (or a price in tenge) and pick it: the clips of the number words are played one after another.
const KK_UNITS = ['', 'бір', 'екі', 'үш', 'төрт', 'бес', 'алты', 'жеті', 'сегіз', 'тоғыз'];
const KK_TENS = ['', 'он', 'жиырма', 'отыз', 'қырық', 'елу', 'алпыс', 'жетпіс', 'сексен', 'тоқсан'];
const kkNum = (n) => [...(n >= 100 ? (n >= 200 ? [KK_UNITS[Math.floor(n / 100)], 'жүз'] : ['жүз']) : []), KK_TENS[Math.floor((n % 100) / 10)], KK_UNITS[n % 10]].filter(Boolean);
const taughtAt = (course, w) => {
  course._taught ||= new Map();
  if (!course._taught.size) course.lessons.forEach((l, i) => !l.alpha && l.words.forEach((x) => !course._taught.has(main(x.t).toLowerCase()) && course._taught.set(main(x.t).toLowerCase(), i)));
  return course._taught.get(w) ?? 1e9;
};
export function numberEx(course, lesson) {
  if (course.target !== 'kk' || !voiceOn(course)) return null;
  // in a lesson: the number words taught by then; in practice: the number words the learner has met
  const at = lesson ? course.lessons.indexOf(lesson) : -1;
  const has = (w) => (lesson ? at >= taughtAt(course, w) : !!S.getState().words[`${course.target}:${w}`]);
  const max = has('жүз') ? 999 : has('жиырма') ? 99 : has('алты') ? 10 : has('бір') ? 5 : 0;
  if (!max) return null;
  const price = max === 999 && has('теңге') && Math.random() < 0.6;
  const n = max === 999 ? (Math.random() < 0.5 ? (1 + Math.floor(Math.random() * 9)) * 100 + Math.floor(Math.random() * 10) * 10 : 1 + Math.floor(Math.random() * 999)) : 1 + Math.floor(Math.random() * max);
  const near = new Set();
  const d = String(n).split('');
  if (d.length > 1) {
    near.add(Number([...d].reverse().join('')));
    near.add(Number([d[1], d[0], ...d.slice(2)].join('')));
  }
  for (const k of [10, 100, 1, 20, 2, 50]) near.add(n + k).add(n - k);
  const wrong = shuffle([...near].filter((x) => x !== n && x >= 1 && x <= max)).slice(0, 2);
  if (wrong.length < 2) return null;
  const opts = shuffle([n, ...wrong]);
  const fmt = (x) => (price ? `${x} ₸` : String(x));
  const seq = [...kkNum(n), ...(price ? ['теңге'] : [])];
  return {
    type: 'blank', number: true, uid: `num|${n}|${price}`, noRec: true, item: { t: seq.join(' '), n: fmt(n) }, q: t(price ? 'qPrice' : 'qNumber'), seq, parts: [],
    options: opts.map(fmt), answer: opts.indexOf(n), lang: course.target, say: null,
  };
}
// A picture and a word (or the word only heard): is it the right word for the picture?
export function tfEx(course, w, lesson) {
  if (!w?.pic) return null;
  const fit = (x) => x.pic && x.pic !== w.pic && main(x.t) !== main(w.t) && main(x.n) !== main(w.n);
  // a wrong word from the same lesson when there is one, else any course word with a picture
  const near = (lesson?.words || []).filter(fit);
  const all = (course._picWords ||= course.lessons.flatMap((l) => (l.alpha ? [] : l.words.filter((x) => x.pic))));
  const other = pick(near.length ? near : all.filter(fit), 1)[0];
  const yes = Math.random() < 0.5 || !other;
  const shownW = yes ? w : other;
  const ear = voiceOn(course) && Math.random() < 0.4;
  return {
    type: 'tf', uid: `tf|${main(w.t)}|${main(shownW.t)}|${ear}`, item: w, shownW, ear, q: t('qTrue'), lang: course.target,
    options: [`✓ ${t('tfYes')}`, `✗ ${t('tfNo')}`], answer: yes ? 0 : 1, say: shownW.t,
  };
}
// Pairs by ear: the left side is only heard (a speaker button for each word).
export function hearPairsEx(course, items) {
  const ex = pairsEx(course, items);
  return ex.items.length >= 3 ? { ...ex, audio: true, q: t('qPairsHear'), uid: `hp|${ex.items.map((x) => x.t).join(',')}` } : null;
}
// Speed round: six pairs in 30 seconds.
export function speedEx(course, items) {
  const out = [];
  for (const x of shuffle(items)) if (!out.some((o) => main(o.t).toLowerCase() === main(x.t).toLowerCase() || main(o.n).toLowerCase() === main(x.n).toLowerCase())) out.push(x);
  return out.length >= 5 ? { type: 'pairs', speed: true, secs: 30, q: t('qSpeed'), items: out.slice(0, 6), uid: `sp|${out.slice(0, 6).map((x) => x.t).join(',')}` } : null;
}

// ---------- the four lessons at the end of a unit ----------
const voiceOn = (course) => canSpeak(course.target) && S.getState().prefs.audio !== false;
const nTok = (course, s) => tokens(s.t, course.target).length;
const siblings = (course, lesson) => course.lessons.filter((l) => l.unit === lesson.unit && l !== lesson);
const sentEx = (course, s, k, lesson) =>
  (k === 'listen' ? listenEx(course, s) : k === 'blank' ? blankEx(course, s) : k === 'mc' ? mcEx(course, s, 'tn', lesson, { field: 'sents' }) : bankEx(course, s, k)) || bankEx(course, s, k === 'tn' ? 'tn' : 'nt');

// Everyday phrases: each phrase is first seen in the language learned, later built from the learner's language.
function phraseItems(course, lesson, repeat) {
  const P = lesson.sents;
  const v = voiceOn(course);
  // mostly seen first (tn), then built in the language being learned (nt): the second round is nearly all nt
  const first = ['tn', 'tn', 'blank', 'nt', 'tn', 'nt', v ? 'listen' : 'blank', 'tn'];
  const second = ['nt', v ? 'listen' : 'nt', 'nt', 'blank', v ? 'listen' : 'nt', 'nt'];
  const dirs = P.map((s, i) => first[(i + (repeat ? 3 : 0)) % first.length]);
  const a = P.map((s, i) => sentEx(course, s, dirs[i], lesson));
  // the second round asks each phrase in a way it was not asked yet
  const b = shuffle(P.map((s, i) => [s, dirs[i]])).slice(0, 6).map(([s, d], i) => sentEx(course, s, second[i] === d ? (d === 'nt' ? 'tn' : 'nt') : second[i], lesson));
  const sp = speakOn(course) && speakEx(course, sayable(course, P));
  return [...a, ...b, ...(sp ? [sp] : [])];
}

// A story: read and hear it two or three lines at a time; after each part, one question about it.
function storyItems(course, lesson) {
  const L = lesson.story;
  const v = voiceOn(course);
  const pool = { words: [], sents: L.filter((x) => nTok(course, x) >= 2) };
  const out = [];
  let i = 0;
  let k = 0;
  while (i < L.length) {
    const end = Math.min(L.length, i + (i === 0 ? 3 : 2));
    out.push({ type: 'story', q: lesson.title, lines: L.slice(0, end), from: i, say: L.slice(i, end).map((x) => main(x.t)).join(' ') });
    const part = L.slice(i, end).filter((x) => nTok(course, x) >= 3);
    const s = part[part.length - 1];
    if (s) {
      const kind = ['nt', 'blank', v ? 'listen' : 'tn', 'nt'][k % 4];
      out.push({ ...sentEx(course, s, kind, pool), inStory: true });
      k++;
    }
    i = end;
  }
  return out;
}

// Listening: the unit's sentences, dialogues and story, heard and not read.
function listenItems(course, lesson) {
  const U = siblings(course, lesson);
  if (!voiceOn(course)) return reviewItems(course, lesson);
  const words = U.flatMap((l) => l.words);
  const lines = shuffle(U.flatMap((l) => [...l.sents, ...(l.talk || []), ...(l.story || [])]).filter((s) => nTok(course, s) >= 3 && nTok(course, s) <= 10));
  const pool = { words, sents: lines };
  const out = [];
  lines.slice(0, 6).forEach((s) => out.push(listenEx(course, s)));
  lines.slice(6, 9).forEach((s) => out.push({ ...bankEx(course, s, 'tn'), hear: true, q: t('qHearMean') }));
  pick(words, 3).forEach((w) => out.push(hearEx(course, w, pool)));
  return shuffle(out);
}

// Unit review: the unit's words and sentences, with more typing and fewer hints.
function reviewItems(course, lesson) {
  const U = siblings(course, lesson).filter((l) => !l.kind || l.kind === 'phr');
  const W = U.flatMap((l) => l.words).filter((w) => !isKnown(course, w));
  const Sx = U.flatMap((l) => l.sents).filter((s) => nTok(course, s) >= 2);
  const pool = { words: W, sents: Sx };
  const out = [];
  pick(W, 4).forEach((w) => out.push(typeEx(course, w, pool)));
  pick(W, 3).forEach((w) => out.push(picEx(course, w, pool) || mcEx(course, w, 'nt', pool)));
  if (W.length >= 5) out.push(pairsEx(course, pick(W, 5)));
  pick(Sx, 6).forEach((s, i) => out.push(sentEx(course, s, ['nt', 'tn', 'blank', 'nt', 'nt', 'blank'][i], pool)));
  out.push(...kkExtras(course, Sx, W), ...kkExtras(course, Sx, W).slice(0, 1));
  out.push(orderEx(course, pick(U.filter((l) => l.talk?.length >= 3), 1)[0]), numberEx(course, lesson), numberEx(course, lesson));
  pick(U.flatMap((l) => l.gram || []), 5).forEach((g) => out.push(grammarEx(course, g)));
  out.push(...pick(U.flatMap((l) => situTasks(course, l)), 4), ...pick(U.flatMap((l) => senseTasks(course, l)), 2));
  pick(U.flatMap((l) => l.para || []), 1).forEach((x) => out.push(paraEx(course, x)));
  pick(W.filter((w) => w.pic), 2).forEach((w) => out.push(tfEx(course, w, pool)));
  if (voiceOn(course)) out.push(hearPairsEx(course, pick(W, 5)));
  const speed = speedEx(course, W);
  const withTalk = U.filter((l) => l.talk?.length);
  const talk = withTalk.length && talkEx(course, pick(withTalk, 1)[0]);
  return [...shuffle(out.filter(Boolean)), ...(talk ? [talk] : []), ...(speed ? [speed] : [])];
}

// ---------- speaking (Russian only for now: phones recognise Russian speech, not Kazakh) ----------
const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
export const speakOn = (course) => {
  const p = S.getState().prefs;
  return !!SR && (course.target === 'ru' || course.target === 'en') && p.speakTasks !== false && (p.speakSkipUntil || 0) < Date.now() && p.audio !== false;
};
function speakEx(course, s) {
  if (!s) return null;
  const words = main(s.t).split(/\s+/).filter(Boolean);
  return { type: 'speak', item: s, say: main(s.t), words, lang: course.target, q: t('sayThis'), answer: s.t };
}
// a sentence worth saying aloud: three to eight words
const sayable = (course, list) =>
  pick(
    list.filter((s) => {
      const n = tokens(s.t, course.target).length;
      return n >= 3 && n <= 8;
    }),
    1,
  )[0];

// Every task in a session is different: a repeated task becomes another kind of task with the same sentence
// (built the other way, or heard instead of read), or is left out.
const taskKey = (x) => x.uid || [x.type, x.listen ? 'L' : '', x.hear ? 'H' : '', x.q, JSON.stringify(x.prompt?.text ?? x.say ?? ''), JSON.stringify(x.answer ?? (x.items || []).map((i) => i.t).join(','))].join('|');
function unique(course, items) {
  const seen = new Set();
  const out = [];
  const other = (x) => {
    if (!x.item || !x.item.t) return null;
    if (x.type === 'bank' && !x.listen && !x.hear) return bankEx(course, x.item, x.alang === course.target ? 'tn' : 'nt');
    if (x.type === 'bank' || x.type === 'blank') return bankEx(course, x.item, 'nt');
    return null;
  };
  for (let x of items) {
    if (!x) continue;
    if (x.type === 'teach' || x.type === 'story' || x.type === 'core') {
      out.push(x);
      continue;
    }
    if (seen.has(taskKey(x))) {
      const y = other(x);
      if (!y || seen.has(taskKey(y))) continue;
      x = { ...y, inStory: x.inStory };
    }
    seen.add(taskKey(x));
    out.push(x);
  }
  return out;
}
export function lessonItems(course, lesson, opts = {}) {
  return unique(course, lessonItems0(course, lesson, opts));
}
const isKnown = (course, w) => !!S.getState().words[`${course.target}:${main(w.t)}`]?.k;
function lessonItems0(course, lesson, { repeat = false, strong = false } = {}) {
  if (lesson.kind === 'phr') return phraseItems(course, lesson, repeat);
  if (lesson.kind === 'story') return storyItems(course, lesson);
  if (lesson.kind === 'dict') return dictItems(course, lesson);
  if (lesson.kind === 'listen') return listenItems(course, lesson).slice(0, lesson.cap || 99);
  if (lesson.kind === 'review') {
    const list = reviewItems(course, lesson);
    // more kinds of tasks than fit in a short session: take them from all kinds, not the first ones
    const W1 = lesson.field === 'writing' ? pick(siblings(course, lesson).flatMap((l) => l.write || []), 1).map((x) => writeEx(course, x)) : [];
    return [...list.slice(0, (lesson.cap || 99) - W1.length), ...W1];
  }
  // words marked "I already know it" are not taught or asked again
  const W = lesson.alpha ? lesson.words : lesson.words.filter((w) => !isKnown(course, w));
  const Sx = lesson.sents;
  if (lesson.alpha) {
    const out = [];
    W.forEach((w) => {
      if (!repeat) out.push(teachEx(course, [w], true));
      out.push(mcEx(course, w, 'tn', lesson, { badge: repeat ? '' : t('newLetter') }));
    });
    out.push(pairsEx(course, pick(W, 5)));
    pick(W, 3).forEach((w) => out.push(mcEx(course, w, 'nt', lesson)));
    Sx.forEach((s, i) => out.push(mcEx(course, s, i % 2 ? 'nt' : 'tn', lesson, { field: 'sents' })));
    return out;
  }
  const voice = canSpeak(course.target) && S.getState().prefs.audio !== false;
  // New words: a picture question when the word has a picture, otherwise "what does it mean?"
  // Every word not learned yet is taught first (picture, sound, meaning, example), then asked.
  const known = S.getState().words;
  const fresh = W.filter((w) => (known[`${course.target}:${main(w.t)}`]?.s || 0) < 2);
  const intro = [];
  fresh.forEach((w, i) => {
    intro.push(teachEx(course, [w]));
    intro.push((i % 2 && picEx(course, w, lesson)) || { ...mcEx(course, w, 'tn', lesson, { badge: t('newWord') }), showPic: true });
  });
  if (repeat) pick(W.filter((w) => !fresh.includes(w)), Math.max(0, 2 - fresh.length)).forEach((w) => intro.push(picEx(course, w, lesson) || mcEx(course, w, 'tn', lesson)));
  // every new word is asked once more later in the session, the other way round (hear it, or find the word for
  // its meaning), and 2-3 words and a sentence of the last lessons come back, the weakest first
  const must = [];
  fresh.forEach((w, i) => must.push((voice && i % 2 === 0 && hearEx(course, w, lesson)) || mcEx(course, w, 'nt', lesson)));
  const recent = recentWords(course, lesson, fresh.length >= 3 ? 2 : 3);
  recent.forEach((w, i) => must.push((i % 2 && voice && hearEx(course, w, lesson)) || picEx(course, w, lesson) || mcEx(course, w, i % 2 ? 'nt' : 'tn', lesson)));
  const rs = recentSentence(course, lesson);
  if (rs) must.push(bankEx(course, rs, 'nt'));
  // a short session teaches part of the lesson's words; matching and review still use all of them
  const PW = (lesson.allWords || W).filter((w) => !isKnown(course, w));
  // matching: this session's words first, then words of the last lessons
  const rest = [pairsEx(course, [...W, ...recent, ...pick(PW.filter((w) => !W.includes(w)), 5)].slice(0, 5))];
  if (voice) pick(W.filter((w) => !fresh.includes(w)), 2).forEach((w) => rest.push(hearEx(course, w, lesson)));
  const talk = talkEx(course, lesson);
  if (talk) rest.push(talk);
  const kinds = ['nt', 'tn', voice ? 'listen' : 'nt', 'blank', 'nt', 'tn'];
  shuffle(Sx).forEach((s, i) => {
    let k = kinds[(i + (repeat ? 1 : 0)) % kinds.length];
    if (tokens(s.t, course.target).length < 2 && k !== 'tn') k = 'mc';
    const ex = k === 'listen' ? listenEx(course, s) : k === 'blank' ? blankEx(course, s) : k === 'mc' ? mcEx(course, s, 'nt', lesson, { field: 'sents' }) : bankEx(course, s, k);
    rest.push(ex || bankEx(course, s, 'nt'));
  });
  pick(PW, 2).forEach((w) => rest.push(picEx(course, w, lesson) || mcEx(course, w, 'nt', lesson)));
  // Kazakh: one ending, one mistake and one sound task; one of them always stays in the session
  const kx = kkExtras(course, [...Sx, ...recentLessons(course, lesson).flatMap((l) => l?.sents || [])].filter((s) => tokens(s.t, course.target).length >= 2), [...W, ...recent]);
  if (kx.length) {
    const k0 = kx.splice(Math.floor(Math.random() * kx.length), 1)[0];
    must.unshift(k0);
    rest.push(...kx);
  }
  rest.push(orderEx(course, lesson), numberEx(course, lesson), tfEx(course, pick(PW.filter((w) => w.pic), 1)[0], lesson));
  // the matching task is sometimes done by ear
  if (voice && course.target === 'kk' && Math.random() < 0.4) {
    const hp = hearPairsEx(course, rest[0].items);
    if (hp) rest[0] = hp;
  }
  if (repeat || strong) pick(W, 2).forEach((w) => rest.push(typeEx(course, w, lesson)));
  // the dialogue comes last, after the words and sentences it uses
  for (let k = rest.length - 1; k >= 0; k--) if (rest[k]?.type === 'pairs' && rest[k].items.length < 3) rest.splice(k, 1);
  const G = shuffle([...(lesson.gram || []).map((g) => grammarEx(course, g, lesson)), ...situTasks(course, lesson), ...(lesson.para || []).map((x) => paraEx(course, x))].filter(Boolean));
  if (G.length) {
    // a grammar lesson: every "choose the form" (and situation, wrong word, paragraph) task, with a few word and
    // sentence tasks between them; a particle's card and its sense tasks open the lesson, typed tasks close it
    const senses = shuffle(senseTasks(course, lesson));
    const open = lesson.core ? [...(lesson.core.card ? [coreEx(lesson.core)] : []), ...senses] : [];
    const typed = (lesson.write || []).map((x) => writeEx(course, x));
    const spk = lesson.field === 'talk' && speakOn(course) ? speakEx(course, sayable(course, Sx)) : null;
    const other = spread([...must.filter(Boolean), ...shuffle(rest.filter((x) => x && x !== talk))]).slice(0, Math.max(4, 14 - G.length - senses.length - typed.length * 2));
    const mix = [];
    while (G.length || other.length) {
      if (G.length) mix.push(G.shift());
      if (G.length) mix.push(G.shift());
      if (other.length) mix.push(other.shift());
    }
    return [...open, ...intro, ...mix, ...(spk ? [spk] : []), ...(talk ? [talk] : []), ...typed].filter(Boolean);
  }
  const sp = speakOn(course) && speakEx(course, sayable(course, Sx));
  const room = (lesson.cap ? Math.max(3, lesson.cap - intro.length) : Math.max(8, (repeat ? 14 : 17) - intro.length / 2)) - (talk ? 1 : 0) - (sp ? 1 : 0);
  const keep = must.filter(Boolean).slice(0, Math.max(0, room - 3));
  const body = spread([...keep, ...shuffle(rest.filter((x) => x && x !== talk)).slice(0, Math.max(3, room - keep.length))]);
  return [...intro, ...body, ...(sp ? [sp] : []), ...(talk ? [talk] : [])].filter(Boolean);
}

// Words of the 3 lessons before this one that the learner has seen, the weakest first.
function recentLessons(course, lesson) {
  const id = lesson.parent || lesson.id;
  const at = course.lessons.findIndex((l) => (l.parent || l.id) === id);
  const ids = [];
  for (let i = at - 1; i >= 0 && ids.length < 3; i--) {
    const l = course.lessons[i];
    const lid = l.parent || l.id;
    if (!l.alpha && !l.kind && lid !== id && !ids.includes(lid)) ids.push(lid);
  }
  return ids.map((x) => course.lessons.find((l) => (l.parent || l.id) === x));
}
function recentWords(course, lesson, n) {
  const known = S.getState().words;
  const seen = new Set((lesson.words || []).map((w) => main(w.t)));
  const out = [];
  for (const l of recentLessons(course, lesson)) {
    for (const w of l.allWords || l.words) {
      const k = main(w.t);
      if (seen.has(k) || !known[`${course.target}:${k}`] || known[`${course.target}:${k}`].k) continue;
      seen.add(k);
      out.push(w);
    }
  }
  const str = (w) => known[`${course.target}:${main(w.t)}`]?.s || 0;
  return shuffle(out).sort((a, b) => str(a) - str(b)).slice(0, n);
}
function recentSentence(course, lesson) {
  const l = recentLessons(course, lesson)[0];
  const ss = (l?.parent ? course.lessons.filter((x) => x.parent === l.parent).flatMap((x) => x.sents) : l?.sents || []).filter((s) => tokens(s.t, course.target).length >= 2);
  return ss.length ? pick(ss, 1)[0] : null;
}
// Mixes the tasks so that two tasks on the same word or sentence do not come one after the other.
function spread(list) {
  const out = [];
  const pool = [...list];
  const keyOf = (x) => main(x?.item?.t || x?.answer || x?.say || '');
  while (pool.length) {
    const last = keyOf(out[out.length - 1]);
    const i = pool.findIndex((x) => !last || keyOf(x) !== last);
    out.push(...pool.splice(i < 0 ? 0 : i, 1));
  }
  return out;
}

// Review: words that are due (spaced repetition) + sentences answered wrong before.
export function practiceItems(course, { hard = null } = {}) {
  const st = S.getState();
  const pre = course.target + ':';
  const learned = Object.entries(st.words)
    .filter(([k, v]) => k.startsWith(pre) && v.tr && !v.del && !v.k)
    .map(([k, v]) => ({ key: k, t: k.slice(pre.length), n: v.tr, s: v.s, due: v.due, miss: v.miss || 0, raw: v }));
  if (!learned.length) return [];
  const withInfo = (w) => {
    const d = course.dict.get(w.t.toLowerCase());
    return Object.assign(w, { read: d?.read || '', pic: d?.pic || '' });
  };
  const voice = canSpeak(course.target) && st.prefs.audio !== false;
  const fakeLesson = { words: learned, sents: [] };
  // Test of hard words: every hard word twice, in two different ways.
  if (hard) {
    const words = learned.filter((w) => hard(w.raw)).sort((a, b) => b.miss - a.miss).slice(0, 8).map(withInfo);
    if (!words.length) return [];
    const out = [];
    words.forEach((w, i) => {
      out.push(picEx(course, w, fakeLesson) || mcEx(course, w, 'tn', fakeLesson));
      out.push(i % 3 === 0 && voice ? hearEx(course, w, fakeLesson) : i % 3 === 1 ? typeEx(course, w, fakeLesson) : mcEx(course, w, 'nt', fakeLesson));
    });
    if (words.length >= 3) out.push(pairsEx(course, words));
    return shuffle(out).slice(0, 16);
  }
  const due = learned.filter((w) => w.due <= today()).sort((a, b) => a.due.localeCompare(b.due));
  const words = (due.length >= 4 ? due : [...due, ...shuffle(learned.filter((w) => !due.includes(w)))]).slice(0, 8).map(withInfo);
  const out = [];
  words.forEach((w, i) => {
    out.push(w.s >= 3 && i % 2 ? typeEx(course, w, fakeLesson) : i % 3 === 2 && voice ? hearEx(course, w, fakeLesson) : (i % 2 && picEx(course, w, fakeLesson)) || mcEx(course, w, i % 2 ? 'nt' : 'tn', fakeLesson));
  });
  if (learned.length >= 4) out.push(pairsEx(course, pick(learned, 5)));
  const lt = course.target === 'kk' && shuffle(learned).slice(0, 30).map((w) => letterEx(course, w)).find(Boolean);
  if (lt) out.push(lt);
  const tf = shuffle(learned).slice(0, 30).map(withInfo).map((w) => tfEx(course, w, fakeLesson)).find(Boolean);
  if (tf) out.push(tf);
  if (voice && learned.length >= 5) out.push(hearPairsEx(course, pick(learned, 5)));
  const doneGram = course.lessons.filter((l) => l.gram?.length && st.done[`${course.key}:${l.id}`]).flatMap((l) => l.gram);
  pick(doneGram, 3).forEach((g) => out.push(grammarEx(course, g)));
  const doneL = course.lessons.filter((l) => (l.picks?.length || l.core) && st.done[`${course.key}:${l.id}`]);
  out.push(...pick(doneL.flatMap((l) => [...situTasks(course, l), ...senseTasks(course, l)]), 3));
  const nb = numberEx(course, null);
  if (nb) out.push(nb);
  const speed = learned.length >= 8 && speedEx(course, pick(learned, 10));
  const mist = Object.values(st.mist).filter((m) => m.pair === course.key && !m.ok).sort((a, b) => b.at - a.at).slice(0, 4);
  mist.forEach((m, i) => out.push(bankEx(course, { t: m.t, n: m.n }, i % 2 ? 'nt' : 'tn')));
  return [...shuffle(out.filter(Boolean)).slice(0, 14), ...(speed ? [speed] : [])];
}

// Placement test, easiest first: two sentences from every beginner unit, then one from every
// later unit (A2, B1). It stops at the first unit with a mistake, so a beginner answers only a few.
export function placementItems(course) {
  const out = [];
  for (const u of course.units.filter((x) => !x.lessons.every((l) => l.alpha))) {
    const l1 = u.lessons[1] || u.lessons[0];
    const l2 = u.lessons[3] || u.lessons[u.lessons.length - 1];
    if (!u.extra) {
      out.push({ ...bankEx(course, pick(l1.sents, 1)[0], 'tn'), unit: u.id }, { ...bankEx(course, pick(l2.sents, 1)[0], 'nt'), unit: u.id });
    } else {
      out.push({ ...bankEx(course, pick(l2.sents, 1)[0], out.length % 2 ? 'nt' : 'tn'), unit: u.id });
    }
  }
  return out;
}

// Level test: one question from a unit. Four kinds in turn, so both words and grammar are checked:
// what a word means, build the sentence in the language learned, a word from your language, translate a sentence.
export function placementQuestion(course, unit, k, used) {
  const ls = unit.lessons.filter((l) => !l.alpha);
  const words = ls.flatMap((l) => l.words.map((w) => [w, l])).filter(([w]) => !used.has(w));
  const sents = ls.flatMap((l) => l.sents.map((x) => [x, l])).filter(([x]) => !used.has(x) && tokens(x.t, course.target).length <= 9);
  const kinds = ['mc:tn', 'bank:nt', 'mc:nt', 'bank:tn'];
  for (let j = 0; j < kinds.length; j++) {
    const [type, dir] = kinds[(k + j) % kinds.length].split(':');
    const list = type === 'mc' ? words : sents;
    if (!list.length) continue;
    const [x, l] = list[Math.floor(Math.random() * list.length)];
    used.add(x);
    const ex = type === 'mc' ? mcEx(course, x, dir, l) : bankEx(course, x, dir);
    // no spoken answer before the learner chooses
    return { ...ex, say: dir === 'tn' ? ex.say : null, unit: unit.id };
  }
  return null;
}

// ---------- playing ----------

let run = null;

function hintable(text, lang, course) {
  if (lang !== course.target) return `<span class="ptext">${esc(show(main(text), lang))}</span>`;
  const t0 = main(text);
  if (NOSPACE.has(lang)) return `<span class="ptext">${t0.split(/\s+/).map((w) => (/^[\p{P}\p{S}]+$/u.test(w) ? esc(w) : `<span class="w" data-w="${esc(w)}">${esc(w)}</span>`)).join('')}</span>`;
  return `<span class="ptext">${wrapWords(t0)}</span>`;
}

const slowBtn = (text, lang) => (canSpeak(lang) ? `<button class="say slow sm" data-say="${esc(main(text))}" data-lang="${lang}" data-rate="0.6" aria-label="${t('slower')}">${icon('turtle')}</button>` : '');
const sayBtn = (text, lang, big) => (canSpeak(lang) ? `<button class="say ${big ? 'big' : ''}" data-say="${esc(main(text))}" data-lang="${lang}" aria-label="${t('listen')}">${icon('speaker')}</button>` : '');

// A character says the prompt from a speech bubble. The speaker changes from task to task:
// Bubu, the four cats, and in Kazakh courses the foal Құлыншақ. Each one reacts to the answer.
const POSES = ['rest', 'think', 'point', 'wave'];
function scene(promptHTML, key) {
  const h = [...String(key)].reduce((a, ch) => (a * 31 + ch.codePointAt(0)) >>> 0, 3);
  const cast = castFor(run.course.target);
  let who = cast[(h + run.i) % cast.length];
  if (who === run.lastWho) who = cast[(h + run.i + 1) % cast.length];
  run.lastWho = who;
  const pose = POSES[h % POSES.length];
  // Bubu wears something different in most tasks (never the same look twice in a row)
  let look = '';
  if (who === 'bubu' && (h + run.i) % 4) {
    const keys = lookKeys(run.course.target);
    look = keys[(h * 7 + run.i * 13) % keys.length];
    if (look === run.lastLook) look = keys[(keys.indexOf(look) + 1) % keys.length];
    run.lastLook = look;
  }
  const wide = who !== 'bubu' || LOOKS[look]?.wide;
  return `<div class="scene"><div class="spk pop ${wide ? 'wide' : ''}" id="spk" data-who="${who}" data-look="${look}">${buddy(who, 'idle', pose, look)}</div><div class="say-box">${promptHTML}</div></div>`;
}

// how rude a word is: 1-5 chili peppers and a label
const rudeHTML = (w) => (w.rude ? `<div class="rude r${w.rude}">${'🌶️'.repeat(Math.min(5, w.rude))} ${esc(t('rude' + Math.min(5, w.rude)))}</div>` : '');

// a fixed expression or a phrasal verb is marked, so it is learned as one piece
const markHTML = (w) => (w.mark ? `<div class="mark ${w.mark}">${w.mark === 'pv' ? '🧩' : '📌'} ${esc(t('mark_' + w.mark))}</div>` : '');
// the particle of a phrasal verb in colour
const lightUp = (html, p) => html.replace(/<span class="w" data-w="([^"]+)">/g, (m, w) => (w.toLowerCase() === p || (p === 'in' && w.toLowerCase() === 'into') ? `<span class="w lit" data-w="${w}">` : m));

function renderEx(ex) {
  const c = run.course;
  let body = '';
  if (ex.type === 'teach' && ex.one && !ex.alpha) {
    // A new word: Bubu points at a card with its picture; the example is what Bubu says; sometimes a cat naps on the card.
    const w = ex.items[0];
    const r = w.read || translit(main(w.t), c.target);
    const k = catFor(w.t);
    const napper = [...main(w.t)].length % 3 === 0 ? `<div class="card-cat">${cat(k, k === 'grey' ? 'sleep' : 'loaf')}</div>` : '';
    body = `<div class="stage">
        <div class="stage-bubu">${bubu(w.ex ? 'point' : 'wave', '', [...main(w.t)].length % 3 ? lookKeys(c.target, { wide: false })[[...main(w.t)].reduce((a, ch) => a + ch.codePointAt(0), 0) % lookKeys(c.target, { wide: false }).length] : '')}</div>
        <div class="word-card">${napper}${markHTML(w)}${w.pic ? `<span class="pic xl">${emo(w.pic)}</span>` : ''}
          <div class="teach-w"><b>${esc(show(main(w.t), c.target))}</b>${sayBtn(w.t, c.target)}${slowBtn(w.t, c.target)}</div>
          ${r ? `<i class="read">${esc(r)}</i>` : ''}
          <div class="mean">${esc(show(main(w.n), nl(c, w)))}</div>
          ${rudeHTML(w)}${w.note ? `<div class="w-note">${esc(w.note)}</div>` : ''}
        </div>
      </div>
      ${(w.exs || []).length ? `<div class="say-bubble ${w.exs.length > 1 ? 'many' : ''}">${w.exs.map((e) => `<div class="eg-line">${sayBtn(e.t, c.target)}<div><span class="ptext">${wrapWords(main(e.t))}</span><small>${esc(show(main(e.n), nl(c, e)))}</small></div></div>`).join('')}</div>` : ''}`;
  } else if (ex.type === 'teach') {
    body = `<div class="teach ${ex.one ? 'one' : ''}">${ex.items
      .map((w) => {
        const r = w.read || translit(main(w.t), c.target);
        const eg = !ex.alpha && w.ex ? `<div class="eg">${sayBtn(w.ex.t, c.target)}<div><span class="ptext">${wrapWords(main(w.ex.t))}</span><small>${esc(show(main(w.ex.n), nl(c, w.ex)))}</small></div></div>` : '';
        return `<div class="teach-row">${w.pic ? `<span class="pic">${emo(w.pic)}</span>` : ex.alpha ? '' : sayBtn(w.t, c.target)}<div class="grow"><div class="teach-w"><b class="${ex.alpha ? 'big-letter' : ''}">${esc(show(main(w.t), c.target))}</b>${r && !ex.alpha ? ` <i>${esc(r)}</i>` : ''}${w.pic ? sayBtn(w.t, c.target) : ''}${ex.alpha ? '' : slowBtn(w.t, c.target)}</div><div class="muted">${esc(show(main(w.n), nl(c, w)))}</div>${markHTML(w)}${rudeHTML(w)}${w.note ? `<div class="w-note">${esc(w.note)}</div>` : ''}${eg}</div></div>`;
      })
      .join('')}</div>`;
  } else if (ex.type === 'core') {
    body = `<div class="core"><div class="core-p">${esc(ex.core.p)}${sayBtn(ex.core.p, c.target)}</div>${ex.core.senses
      .map((x) => `<div class="core-row"><span class="core-ic">${esc(x.ic)}</span><div><b>${esc(x.n)}</b><div class="core-eg">${sayBtn(x.t, c.target)}<div><span class="ptext">${lightUp(wrapWords(x.t), ex.core.p)}</span><small>${esc(x.tr)}</small></div></div></div></div>`)
      .join('')}</div>`;
  } else if (ex.type === 'write') {
    const saved = drafts()[ex.uid] || '';
    body = `<div class="wr-task">${esc(ex.task)}</div>
      ${ex.src ? `<div class="wr-src">${sayBtn(ex.src, c.target)}<span class="ptext">${wrapWords(ex.src)}</span></div>` : ''}
      <textarea id="typed" class="typed wr" rows="${ex.min > 14 ? 6 : 4}" maxlength="1100" lang="en" placeholder="${esc(t('wrHere'))}" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false">${esc(saved)}</textarea>
      <div class="wr-bar"><button class="link small" data-l="wrtip">${icon('bulb')} ${t('wrTip')}</button><span class="muted small" id="wrCount"></span></div>
      <div class="wr-tip" id="wrTip" hidden>${esc(ex.tip || '')}</div><div id="wrOut"></div>`;
  } else if (ex.type === 'mc' && ex.sense) {
    body = `${scene(`<div class="prompt">${sayBtn(ex.prompt.text, c.target)}<div><span class="ptext">${lightUp(wrapWords(ex.prompt.text), ex.sense)}</span></div></div>`, ex.uid)}
      <div class="opts gram-opts">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}"><span class="k">${i + 1}</span><span>${esc(o.text)}</span></button>`).join('')}</div>`;
  } else if (ex.type === 'mc' && ex.situ) {
    body = `${scene(`<div class="prompt"><div class="situ">${esc(ex.prompt.text)}</div></div>`, ex.uid)}
      <div class="opts gram-opts">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}"><span class="k">${i + 1}</span><span>${esc(o.text)}</span></button>`).join('')}</div>`;
  } else if (ex.type === 'story') {
    // narrator lines in the middle, the first speaker on the left, everyone else on the right
    const first = ex.lines.find((x) => x.who)?.who;
    body = `<div class="story">${ex.lines
      .map((x, i) => {
        const cls = `${i < ex.from ? 'old' : 'new'} ${x.who ? (x.who === first ? 'left' : 'right') : 'nar'}`;
        const who = x.who ? `<b class="who">${esc(x.who)}</b>` : '';
        return `<div class="st-line ${cls}">${sayBtn(x.t, c.target)}<div>${who}<span class="ptext">${wrapWords(main(x.t))}</span><small class="st-tr" data-tr>${esc(show(main(x.n), nl(c, x)))}</small></div></div>`;
      })
      .join('')}</div><p class="muted small center">${esc(t('storyTap'))}</p>`;
  } else if (ex.type === 'mc' && ex.pics) {
    body = `<div class="opts pics">${ex.options.map((o, i) => `<button class="opt pic-opt" data-opt="${i}"><span class="pic">${emo(o.pic)}</span><span>${esc(show(main(o.text), o.lang))}</span></button>`).join('')}</div>`;
  } else if (ex.type === 'mc' && ex.hear) {
    body = `<div class="listen-row"><button class="say huge" data-say="${esc(main(ex.say))}" data-lang="${c.target}">${icon('speaker')}</button><button class="say slow" data-say="${esc(main(ex.say))}" data-lang="${c.target}" data-rate="0.6">${icon('turtle')}</button></div>
      <div class="opts">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}"><span class="k">${i + 1}</span><span>${esc(show(main(o.text), o.lang))}</span></button>`).join('')}</div>`;
  } else if (ex.type === 'talk') {
    body = `<div class="talk">${ex.lines
      .map((x, i) =>
        i === ex.gap
          ? `<div class="bub me gap-bub" id="talkGap">…</div>`
          : `<div class="bub ${x.who === 'B' ? 'me' : ''}">${sayBtn(x.t, c.target)}<div><span class="ptext">${wrapWords(main(x.t))}</span><small>${esc(show(main(x.n), nl(c, x)))}</small></div></div>`,
      )
      .join('')}</div>
      <div class="opts">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}"><span class="k">${i + 1}</span><span>${esc(show(main(o.text), o.lang))}</span></button>`).join('')}</div>`;
  } else if (ex.type === 'mc') {
    const p = ex.prompt;
    const sub = p.read || translit(main(p.text), p.lang);
    body = `
      ${ex.badge ? `<div class="badge">${esc(ex.badge)}</div>` : ''}
      ${((h) => (ex.alpha || ex.showPic ? h : scene(h, p.text)))(`<div class="prompt ${ex.alpha && p.lang === c.target ? 'letter' : ''}">${ex.showPic && ex.item.pic ? `<span class="pic big">${emo(ex.item.pic)}</span>` : ''}${sayBtn(p.text, p.lang)}<div>${ex.alpha ? `<span class="ptext">${esc(main(p.text))}</span>` : hintable(p.text, p.lang, c)}${sub && !ex.alpha ? `<div class="read">${esc(sub)}</div>` : ''}</div></div>`)}
      <div class="opts">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}"><span class="k">${i + 1}</span><span>${esc(show(main(o.text), o.lang))}${o.read ? `<small>${esc(o.read)}</small>` : ''}</span></button>`).join('')}</div>`;
  } else if (ex.type === 'pairs') {
    const left = shuffle(ex.items.map((x, i) => ({ i, text: show(main(x.t), c.target) })));
    const right = shuffle(ex.items.map((x, i) => ({ i, text: show(main(x.n), nl(c, x)) })));
    body = `${ex.speed ? `<div class="speed-bar"><i style="animation-duration:${ex.secs}s"></i></div>` : ''}<div class="pairs ${ex.audio ? 'by-ear' : ''}"><div>${left.map((x) => `<button class="pair" data-side="t" data-i="${x.i}">${ex.audio ? icon('speaker') : esc(x.text)}</button>`).join('')}</div><div>${right.map((x) => `<button class="pair" data-side="n" data-i="${x.i}">${esc(x.text)}</button>`).join('')}</div></div>`;
  } else if (ex.type === 'bank' && !ex.order) {
    const head = ex.listen || ex.hear
      ? `<div class="listen-row"><button class="say huge" data-say="${esc(main(ex.say))}" data-lang="${c.target}">${icon('speaker')}</button><button class="say slow" data-say="${esc(main(ex.say))}" data-lang="${c.target}" data-rate="0.6">${icon('turtle')}</button></div>`
      : scene(`<div class="prompt">${ex.say ? sayBtn(ex.say, c.target) : ''}<div>${hintable(ex.prompt.text, ex.prompt.lang, c)}${ex.prompt.lang === c.target && translit(main(ex.prompt.text), c.target) ? `<div class="read">${esc(translit(main(ex.prompt.text), c.target))}</div>` : ''}</div></div>`, ex.prompt.text);
    body = `${head}
      <div class="answer-line ${ex.spell ? 'spell' : ''}" id="ansLine"></div>
      <div class="tiles ${ex.spell ? 'spell' : ''}" id="tiles">${ex.tiles.map((w, i) => `<button class="tile" data-tile="${i}">${esc(w)}</button>`).join('')}</div>`;
  } else if (ex.type === 'blank' && ex.gram) {
    body = `${scene(`<div class="prompt"><div><span class="ptext gram-s">${esc(ex.parts[0])}<span class="gap">&nbsp;</span>${esc(ex.parts[1])}</span></div></div>`, ex.uid)}
      <div class="opts gram-opts">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}"><span class="k">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  } else if (ex.type === 'blank' && ex.number) {
    body = `<div class="listen-row"><button class="say huge" data-seq="${esc(JSON.stringify(ex.seq))}">${icon('speaker')}</button><button class="say slow" data-seq="${esc(JSON.stringify(ex.seq))}" data-rate="0.6">${icon('turtle')}</button></div>
      <div class="opts row num-opts">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}">${esc(o)}</button>`).join('')}</div>`;
  } else if (ex.type === 'tf') {
    const w = ex.shownW;
    body = `<div class="tf"><span class="pic xl">${emo(ex.item.pic)}</span>
      <div class="tf-w">${ex.ear ? `<button class="say huge" data-say="${esc(main(w.t))}" data-lang="${c.target}">${icon('speaker')}</button>` : `${sayBtn(w.t, c.target)}<b>${esc(show(main(w.t), c.target))}</b>`}</div></div>
      <div class="opts row tf-opts">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}">${esc(o)}</button>`).join('')}</div>`;
  } else if (ex.type === 'bank' && ex.order) {
    body = `<div class="answer-line order" id="ansLine"></div>
      <div class="tiles order" id="tiles">${ex.tiles.map((w, i) => `<button class="tile" data-tile="${i}">${esc(w)}</button>`).join('')}</div>`;
  } else if (ex.type === 'blank' && ex.letter) {
    body = `<div class="listen-row"><button class="say huge" data-say="${esc(main(ex.say))}" data-lang="${c.target}">${icon('speaker')}</button><button class="say slow" data-say="${esc(main(ex.say))}" data-lang="${c.target}" data-rate="0.6">${icon('turtle')}</button></div>
      <div class="ltr-word">${esc(ex.parts[0])}<span class="gap ltr">&nbsp;</span>${esc(ex.parts[1])}</div><div class="read center">${esc(show(ex.hint, ex.hlang || c.native))}</div>
      <div class="opts row ltr-opts">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}">${esc(o)}</button>`).join('')}</div>`;
  } else if (ex.type === 'blank' && ex.ending) {
    body = `<div class="prompt"><div><span class="ptext">${ex.parts.map((w, i) => (i === ex.gapAt ? `<span class="stem">${esc(ex.stem)}</span><span class="gap sfx">&nbsp;</span>${esc(w.slice(ex.stem.length + ex.options[ex.answer].length - 1))}` : wrapWords(w))).join(' ')}</span><div class="read">${esc(show(ex.hint, ex.hlang || c.native))}</div></div></div>
      <div class="opts row">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}">${esc(o)}</button>`).join('')}</div>`;
  } else if (ex.type === 'spot') {
    body = `<div class="read spot-hint">${esc(show(ex.hint, ex.hlang || c.native))}</div>
      <div class="spot">${ex.options.map((w, i) => `<button class="opt spot-w" data-opt="${i}">${esc(w)}</button>`).join('')}</div>`;
  } else if (ex.type === 'blank') {
    const sep = NOSPACE.has(ex.lang) ? '' : ' ';
    body = `<div class="prompt">${sayBtn(ex.say, ex.lang)}<div><span class="ptext">${ex.parts.map((w) => (w === '___' ? '<span class="gap">&nbsp;</span>' : ex.lang === c.target ? wrapWords(w) : esc(w))).join(sep)}</span><div class="read">${esc(show(ex.hint, ex.hlang || c.native))}</div></div></div>
      <div class="opts row">${ex.options.map((o, i) => `<button class="opt" data-opt="${i}">${esc(o)}</button>`).join('')}</div>`;
  } else if (ex.type === 'speak') {
    body = `${scene(`<div class="prompt">${sayBtn(ex.say, c.target)}<div><div class="sp-text">${ex.words.map((w, i) => `<span class="sw w" data-sw="${i}" data-w="${esc(w)}">${esc(w)}</span>`).join(' ')}</div><span class="tr">${esc(show(main(ex.item.n), nl(c, ex.item)))}</span></div></div>`, ex.say)}
      <div class="mic-zone"><button class="mic" data-l="mic" aria-label="${esc(t('tapSpeak'))}">${icon('mic')}<i class="mic-ring"></i></button><p class="mic-hint" id="micHint">${esc(t('tapSpeak'))}</p></div>
      <button class="link nospeak" data-l="nospeak">${esc(t('cantSpeak'))}</button>`;
  } else if (ex.type === 'dict') {
    body = `<div class="listen-row"><button class="say huge" data-say="${esc(main(ex.say))}" data-lang="${c.target}">${icon('speaker')}</button><button class="say slow" data-say="${esc(main(ex.say))}" data-lang="${c.target}" data-rate="0.6">${icon('turtle')}</button></div>
      <textarea id="typed" class="typed dict" rows="3" maxlength="300" lang="en" placeholder="${esc(t('dictHere'))}" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false"></textarea>
      <div class="wr-bar"><button class="link small" data-l="wrtip">${icon('bulb')} ${t('dictHint')}</button><span class="muted small">${esc(t('dictN', { n: dictWords(main(ex.answer)).length }))}</span></div>
      <div class="wr-tip" id="wrTip" hidden>${esc(show(main(ex.item.n), nl(c, ex.item)))}</div><div id="wrOut"></div>`;
  } else if (ex.type === 'type') {
    body = `${scene(`<div class="prompt"><div>${hintable(ex.prompt.text, ex.prompt.lang, c)}</div></div>`, ex.prompt.text)}
      <textarea id="typed" class="typed" rows="2" lang="${LANGS[ex.alang].tts}" placeholder="${esc(t('typeHere'))}" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>
      ${c.target === 'kk' ? `<div class="kbd">${['ә', 'ғ', 'қ', 'ң', 'ө', 'ұ', 'ү', 'һ', 'і'].map((ch) => `<button class="key" data-key="${ch}">${ch}</button>`).join('')}</div>` : ''}
      ${c.target === 'es' ? `<div class="kbd">${['á', 'é', 'í', 'ó', 'ú', 'ñ', '¿', '¡'].map((ch) => `<button class="key" data-key="${ch}">${ch}</button>`).join('')}</div>` : ''}`;
  }
  return `${ex.lvl ? `<div class="lvl-chip">${esc(ex.lvl)}</div>` : ''}<h2 class="q">${esc(ex.q)}</h2>${body}`;
}

function paint() {
  const ex = run.queue[run.i];
  const done = run.kind === 'placement' ? (ex.prog ?? run.i / run.queue.length) : run.correct;
  const total = run.kind === 'placement' ? 1 : run.goal;
  $('#lsn').innerHTML = `
    <div class="lsn-top">
      <button class="icon-btn" data-l="quit" aria-label="${t('close')}">${icon('x')}</button>
      <div class="bar ${run.combo >= HOT ? 'hot' : ''}" id="lsnBar" style="--w:${Math.min(100, (done / total) * 100)}%"><i style="width:${Math.min(100, (done / total) * 100)}%"></i></div>
      ${run.kind === 'placement' ? `<button class="link small" data-l="skip">${t('dontKnow')}</button>` : ''}
    </div>
    <div class="lsn-body" id="lsnBody">${renderEx(ex)}</div>
    <div class="lsn-foot" id="lsnFoot">${ex.type === 'teach' || ex.type === 'story' || ex.type === 'core' ? `<button class="primary wide" data-l="learned">${t('gotIt')}</button>${ex.type === 'teach' && ex.items.length === 1 && !ex.alpha ? `<button class="link know" data-l="know">${t('knowIt')}</button>` : ''}` : `<button class="primary wide" data-l="check" disabled>${t('check')}</button>`}</div>`;
  run.pick = null;
  run.pairMiss = false;
  run.built = [];
  run.matched = new Set();
  run.sel = null;
  if (ex.say && ex.type !== 'bank') autoSay(ex.say);
  if (ex.listen || (ex.hear && ex.type === 'bank')) autoSay(ex.say);
  if (ex.type === 'type' || ex.type === 'dict') setTimeout(() => $('#typed')?.focus(), 50);
  if (ex.type === 'write') countWords(ex);
  // a long dialogue: show the reply options, the earlier lines stay one swipe up
  if (ex.type === 'talk') requestAnimationFrame(() => $('#lsnBody .opts')?.scrollIntoView({ block: 'end' }));
  if (ex.type === 'story') requestAnimationFrame(() => $$('#lsnBody .st-line.new').pop()?.scrollIntoView({ block: 'nearest' }));
  if (ex.type === 'mc' && ex.prompt.lang === run.course.target && !ex.alpha && !ex.hear) autoSay(ex.prompt.text);
  if (ex.type === 'bank' && !ex.listen && !ex.hear && ex.prompt?.lang === run.course.target) autoSay(ex.prompt.text);
  if (ex.seq && S.getState().prefs.audio !== false) {
    const r = run;
    const i = run.i;
    setTimeout(() => run === r && run.i === i && sayParts(ex.seq, r.course.target), 250);
  }
  clearTimeout(run.speedTimer);
  if (ex.speed) {
    const r = run;
    const i = run.i;
    run.speedTimer = setTimeout(() => {
      if (run !== r || run.i !== i || run.state !== 'answer') return;
      finish(ex, { ok: false }, '');
    }, ex.secs * 1000);
  }
}
// Speak after a short pause, unless the lesson was closed or moved on meanwhile.
function autoSay(text) {
  if (!run || S.getState().prefs.audio === false) return;
  const r = run;
  const i = run.i;
  setTimeout(() => run === r && run.i === i && speak(text, r.course.target), 200);
}

function setReady(on) {
  const b = $('[data-l=check]');
  if (b) b.disabled = !on;
}

function userAnswer(ex) {
  if (ex.type === 'mc' || ex.type === 'blank' || ex.type === 'talk') return run.pick;
  if (ex.type === 'bank') return run.built.map((i) => ex.tiles[i]).join(ex.spell || NOSPACE.has(ex.alang) ? '' : ' ');
  if (ex.type === 'type' || ex.type === 'dict') return $('#typed').value;
  return null;
}

function grade() {
  const ex = run.queue[run.i];
  let res;
  let shown = '';
  if (ex.type === 'write') return checkWriting(ex);
  if (ex.type === 'dict') {
    const d = dictCheck($('#typed').value, ex.answer);
    document.activeElement?.blur?.();
    $('#wrOut').innerHTML = `${d.ok ? '' : `<div class="wr-card fixed"><small>${t('dictDiff')}</small><div class="wr-diff">${d.html}</div></div>`}<div class="wr-card"><small>${t('dictWas')}</small><div class="wr-model">${sayBtn(d.want, 'en')}<div><span class="ptext">${wrapWords(d.want)}</span><div class="read">${esc(show(main(ex.item.n), nl(run.course, ex.item)))}</div></div></div></div>`;
    finish(ex, { ok: d.ok }, '');
    return setTimeout(() => $('#wrOut')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 80);
  }
  if (ex.type === 'bank' && ex.order) {
    res = { ok: run.built.length === ex.lines.length && run.built.every((ti, k) => ex.tiles[ti] === ex.lines[k]), why: ex.why };
    shown = ex.answer;
  } else if (ex.type === 'mc' || ex.type === 'blank' || ex.type === 'talk' || ex.type === 'spot' || ex.type === 'tf') {
    res = { ok: run.pick === ex.answer, why: ex.why };
    shown = ex.number ? ex.options[ex.answer] : ex.type === 'tf' ? (ex.answer ? `${main(ex.shownW.t)} ≠ ${main(ex.item.t)}` : main(ex.item.t)) : ex.type === 'blank' || ex.type === 'spot' ? main(ex.item.t) : main(ex.options[ex.answer].text);
    $$('.opt').forEach((b, i) => b.classList.toggle('right', i === ex.answer));
    if (!res.ok) $(`.opt[data-opt="${run.pick}"]`)?.classList.add('wrong');
  } else if (ex.type === 'bank' || ex.type === 'type') {
    const given = userAnswer(ex);
    res = check(given, ex.answer, ex.alang, { typed: ex.type === 'type', extra: S.accepted(ex.answer) });
    shown = main(ex.answer);
    // Another correct translation? The AI judges sentences the simple rules could not accept.
    if (!res.ok && !ex.listen && tokens(given, ex.alang).length >= 3 && S.aiReady()) return judge(ex, given, shown);
  } else if (ex.type === 'pairs') res = { ok: !run.pairMiss };
  else if (ex.type === 'speak') {
    const n = ex.words.length;
    const hits = run.spoken?.size || 0;
    res = { ok: hits >= Math.ceil(n * 0.75) };
    shown = main(ex.item.t);
    if (!res.ok) $$('.sw:not(.hit)').forEach((w) => w.classList.add('miss'));
  }
  finish(ex, res, shown);
}

// Listen once (up to 9 seconds); every word heard turns green as it is recognised.
const normW = (w) => w.toLowerCase().replace(/ё/g, 'е').replace(/[^\p{L}\p{N}-]/gu, '');
const NUMW = /^(ноль|один|одна|одно|два|две|три|четыре|пять|шесть|семь|восемь|девять|десять|\S*дцать|сто|двести|\S*сот|тысяч\S*)$/;
function markHeard(ex, heard) {
  const got = heard.split(/\s+/).map(normW).filter(Boolean);
  const digits = got.some((g) => /\d/.test(g));
  ex.words.forEach((w, i) => {
    const x = normW(w);
    if (!x) return run.spoken.add(i);
    const k = Math.max(3, x.length - 2);
    const near = (g) => g === x || (x.length > 3 && g.length > 3 && g.slice(0, k) === x.slice(0, k));
    if (got.some(near) || (digits && NUMW.test(x))) {
      run.spoken.add(i);
      $(`.sw[data-sw="${i}"]`)?.classList.add('hit');
    }
  });
}
let rec = null;
function stopMic() {
  try {
    rec?.abort();
  } catch {}
  rec = null;
  $('.mic')?.classList.remove('on');
}
function listen(ex) {
  if (rec) return rec.stop();
  if (!SR) return;
  window.speechSynthesis?.cancel();
  run.spoken = new Set();
  $$('.sw').forEach((w) => w.classList.remove('hit', 'miss'));
  const r = new SR();
  rec = r;
  r.lang = LANGS[run.course.target].tts;
  r.interimResults = true;
  r.continuous = false;
  r.maxAlternatives = 3;
  let heard = '';
  const hintEl = $('#micHint');
  const cut = setTimeout(() => r.stop(), 9000);
  r.onresult = (e) => {
    heard = [...e.results].map((x) => [...x].map((a) => a.transcript).join(' ')).join(' ');
    markHeard(ex, heard);
  };
  r.onerror = (e) => {
    if (hintEl) hintEl.textContent = e.error === 'not-allowed' || e.error === 'service-not-allowed' ? t('micBlocked') : e.error === 'no-speech' ? t('noSpeech') : t('micError');
  };
  r.onend = () => {
    clearTimeout(cut);
    if (rec === r) rec = null;
    $('.mic')?.classList.remove('on');
    if (!run || run.queue[run.i] !== ex || run.state !== 'answer') return;
    if (heard) grade();
    else if (hintEl && hintEl.textContent === t('listening')) hintEl.textContent = t('noSpeech');
  };
  try {
    r.start();
    $('.mic')?.classList.add('on');
    if (hintEl) hintEl.textContent = t('listening');
  } catch {
    rec = null;
  }
}

function judge(ex, given, shown) {
  run.state = 'judging';
  const foot = $('#lsnFoot');
  if (foot) {
    foot.className = 'lsn-foot judging';
    foot.innerHTML = `<div class="judge-wait" role="status">${thinkBubu()}<div class="jw-text"><b>${t('bubuJudging')}</b><span class="muted small">${t('bubuJudging2')} <span class="dots"><i></i><i></i><i></i></span></span></div></div>`;
  }
  const src = ex.prompt?.text || ex.say || '';
  const ask = S.askAI({ action: 'judge', from: ex.prompt?.lang || run.course.target, to: ex.alang, source: main(src), expected: alts(ex.answer), given, native: run.course.native });
  const late = new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 8000));
  Promise.race([ask, late])
    .then((d) => (d?.acceptable ? { ok: true, note: 'ai', want: shown, why: d.note } : { ok: false, why: d?.note || '' }))
    .catch(() => ({ ok: false }))
    .then((res) => run?.queue[run.i] === ex && run.state === 'judging' && finish(ex, res, shown));
}

// ---------- writing: typed answers corrected by the AI ----------
// The draft is kept on the phone until the task is done, so a lost connection or a closed app loses nothing.
const DRAFTS = 'la_drafts';
const drafts = () => {
  try {
    return JSON.parse(localStorage.getItem(DRAFTS) || '{}');
  } catch {
    return {};
  }
};
function saveDraft(ex, text) {
  const d = drafts();
  delete d[ex.uid];
  if (text) d[ex.uid] = text;
  try {
    localStorage.setItem(DRAFTS, JSON.stringify(Object.fromEntries(Object.entries(d).slice(-20))));
  } catch {}
}
const wordN = (x) => (x.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || []).length;
function countWords(ex) {
  const n = wordN($('#typed')?.value || '');
  const el = $('#wrCount');
  if (el) el.textContent = t('wrWords', { n, m: ex.min });
  setReady(n >= ex.min);
}
// "SCORE: 4 / FIXED: … / TIPS: - …" → its parts (the AI may add bold marks or leave a part out)
export function parseWriting(text) {
  const s = String(text || '').replace(/\r/g, '').replace(/^[\s*#]*(SCORE|FIXED|TIPS)[\s*]*:[*]*/gim, '\n$1:');
  const at = (k) => s.search(new RegExp(`^\\s*${k}\\s*:`, 'im'));
  const cutAt = (k, ...next) => {
    const a = at(k);
    if (a < 0) return '';
    const ends = next.map(at).filter((x) => x > a);
    return s.slice(a, ends.length ? Math.min(...ends) : undefined).replace(new RegExp(`^\\s*${k}\\s*:`, 'i'), '').trim();
  };
  const score = parseInt(cutAt('SCORE', 'FIXED', 'TIPS'), 10);
  const fixed = cutAt('FIXED', 'TIPS', 'SCORE').replace(/\*\*/g, '').replace(/^["“”]+|["“”]+$/g, '').trim();
  const tips = cutAt('TIPS', 'SCORE', 'FIXED');
  return { score: score >= 0 && score <= 5 ? score : null, fixed, tips: tips || (fixed ? '' : s.trim()) };
}
// The corrected text with its new words marked and the words taken out struck through.
export function diffWords(a, b) {
  const cut = (x) => x.trim().replace(/\s*\n\s*/g, ' ¶ ').split(/\s+/); // ¶ = a new line
  const A = cut(a);
  const B = cut(b);
  const L = Array.from({ length: A.length + 1 }, () => new Uint16Array(B.length + 1));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = [];
  let i = 0;
  let j = 0;
  while (i < A.length || j < B.length) {
    if (i < A.length && j < B.length && A[i] === B[j]) {
      out.push(esc(B[j++]));
      i++;
    } else if (i < A.length && (j >= B.length || L[i + 1][j] >= L[i][j + 1])) out.push(`<s>${esc(A[i++])}</s>`);
    else out.push(`<mark>${esc(B[j++])}</mark>`);
  }
  return out.filter((x) => x !== '<s>¶</s>').map((x) => (x === '¶' || x === '<mark>¶</mark>' ? '<br>' : x)).join(' ');
}
const LANG_EN = { ru: 'Russian', zh: 'Simplified Chinese' };
function checkWriting(ex) {
  const text = $('#typed').value.trim();
  if (!text) return;
  saveDraft(ex, text);
  document.activeElement?.blur?.();
  run.state = 'judging';
  $('#typed').readOnly = true;
  $('#wrOut').innerHTML = '';
  $('#lsnFoot').className = 'lsn-foot judging';
  $('#lsnFoot').innerHTML = `<div class="judge-wait" role="status">${thinkBubu()}<div class="jw-text"><b>${t('bubuWriting')}</b><span class="muted small">${t('bubuWriting2')} <span class="dots"><i></i><i></i><i></i></span></span></div></div>`;
  const nat = LANG_EN[run.course.native] || 'English';
  const messages = [
    { role: 'user', text: `Correct my short English writing exercise like a kind, exact writing teacher.\nTask: ${ex.task}${ex.src ? `\nSource text: "${ex.src}"` : ''}\nAnswer in exactly this form, nothing else:\nSCORE: a number 0-5 (5 = correct, natural and does the task; 4 = one small slip; 3 = a few mistakes; 1-2 = hard to understand or only part of the task; 0 = off the task)\nFIXED: my own text in English with the fewest changes that make it correct and natural (unchanged if it is fine)\nTIPS: 1-3 short lines in ${nat}, each starting with "- ": what was wrong and the rule. If all is fine, one line of praise and one idea to make it better.` },
    { role: 'user', text: `One possible answer (mine may differ, that is fine): "${ex.model}"` },
    { role: 'user', text: `My text:\n${text}` },
  ];
  const ask = S.askAI({ action: 'chat', native: run.course.native, target: run.course.target, messages });
  const late = new Promise((_, no) => setTimeout(() => no(Object.assign(new Error('timeout'), { code: 'timeout' })), 25000));
  const r0 = run;
  Promise.race([ask, late])
    .then((d) => ({ d: parseWriting(d?.text) }), (e) => ({ e }))
    .then(({ d, e }) => run === r0 && run.queue[run.i] === ex && run.state === 'judging' && (e || !(d.fixed || d.tips) ? writingFailed(ex, e) : writingDone(ex, text, d)));
}
const modelHTML = (ex) => `<div class="wr-card"><small>${t('wrModel')}</small><div class="wr-model">${sayBtn(ex.model, 'en')}<span class="ptext">${wrapWords(ex.model)}</span></div></div>`;
// No answer from the AI: try again, or compare with the model answer yourself.
function writingFailed(ex, e) {
  run.state = 'answer';
  $('#typed').readOnly = false;
  const foot = $('#lsnFoot');
  foot.className = 'lsn-foot';
  foot.innerHTML = `<div class="wr-err">${esc(errText(e || new Error('')))} ${esc(t('wrKept'))}</div><button class="primary wide" data-l="check">${icon('repeat')} ${t('retry')}</button><button class="link wide" data-l="wrself">${t('wrSelf')}</button>`;
}
function writingDone(ex, text, d) {
  const ok = d ? d.score === null || d.score >= 3 : true;
  run.state = 'feedback';
  if (!ex.counted) {
    ex.counted = true;
    run.answered++;
    run.correct++;
    run.log.push({ ex, ok });
  } else if (ok) {
    const l = run.log.find((x) => x.ex === ex);
    if (l) l.ok = true;
  }
  run.combo = ok ? run.combo + 1 : 0;
  saveDraft(ex, '');
  run.lastRes = { ex, ok, given: text, shown: ex.model };
  fx(ok ? 'ok' : 'bad');
  $('#typed').readOnly = true;
  const same = d?.fixed && diffWords(text, d.fixed);
  const stars = d && d.score !== null ? `<div class="wr-stars" aria-label="${d.score}/5">${[1, 2, 3, 4, 5].map((k) => `<span class="${k <= d.score ? 'on' : ''}">★</span>`).join('')}</div>` : '';
  $('#wrOut').innerHTML = `${d ? `${stars}${same ? `<div class="wr-card fixed"><small>${t(/<(s|mark)>/.test(same) ? 'wrFixed' : 'wrNoFix')}</small><div class="wr-diff">${same}</div></div>` : ''}${d.tips ? `<div class="wr-card tips">${fmt(d.tips, 'en', run.course.native)}</div>` : ''}` : ''}${modelHTML(ex)}`;
  $('#lsnFoot').className = 'lsn-foot fb ' + (ok ? 'ok' : 'bad');
  $('#lsnFoot').innerHTML = `<div class="fb-head"><span class="fb-bubu">${bubu(ok ? 'cheer' : 'hold')}</span>${esc(d ? t(ok ? (d.score === 5 ? 'wrGreat' : 'wrGood') : 'wrMore') : t('wrCompare'))}</div>
    <button class="link fb-why" data-l="wragain">${icon('repeat')} ${t('wrAgain')}</button><button class="primary wide" data-l="next">${t('continue')}</button>`;
  celebrate(ok);
  setTimeout(() => $('#wrOut')?.scrollIntoView({ block: 'start', behavior: 'smooth' }), 80);
}

function finish(ex, res, shown) {
  run.answered++;
  if (res.ok) {
    run.correct++;
    run.combo++;
  } else {
    run.combo = 0;
    run.misses.push(ex);
    if (run.kind !== 'placement' && ex.type !== 'speak' && !ex.speed) run.queue.push({ ...ex, retry: true });
  }
  run.log.push({ ex, ok: res.ok });
  fx(res.ok ? 'ok' : 'bad');
  if (ex.sayAfter && res.ok) autoSay(ex.sayAfter);
  const stop = run.onAnswer?.(ex, res.ok);
  const msg = res.ok ? (res.note ? t('note_' + res.note) : pick([t('great'), t('correct'), t('nice'), t('wellDone')], 1)[0]) : ex.speed ? t('timeUp') : ex.type === 'dict' ? t('dictBad') : t('correctAnswer');
  const lang = ex.type === 'mc' || ex.type === 'talk' ? ex.options[ex.answer].lang : ex.alang || ex.lang || run.course.target;
  const want = res.want || shown;
  $('#lsnFoot').className = 'lsn-foot fb ' + (res.ok ? 'ok' : 'bad');
  celebrate(res.ok);
  $('#lsnFoot').innerHTML = `
    <div class="fb-head">${$('#spk') ? '' : `<span class="fb-bubu">${bubu(res.ok ? 'cheer' : 'sad')}</span>`}${esc(msg)}</div>
    ${(!res.ok || res.note) && want ? `<div class="fb-ans">${lang === run.course.target && !NOSPACE.has(lang) ? `<span class="ptext">${wrapWords(want)}</span>` : esc(show(want, lang))}</div>` : ''}
    ${res.why ? `<div class="fb-ai small">${esc(res.why)}</div>` : ''}
    ${!res.ok && (ex.type === 'bank' || ex.type === 'type') && !ex.listen && !ex.spell && !ex.order && run.kind !== 'placement' ? `<button class="link fb-mine" data-l="mine">✓ ${t('mineOk')}</button>` : ''}
    ${ex.type !== 'pairs' && run.kind !== 'placement' ? `<button class="link fb-why" data-l="why">${icon('bulb')} ${t('explain')}</button>` : ''}
    <button class="primary wide" data-l="next">${t('continue')}</button>`;
  $$('.lsn-body button').forEach((b) => !b.dataset.say && !b.classList.contains('w') && (b.disabled = true));
  const typed = $('#typed');
  if (typed) typed.readOnly = true;
  run.state = 'feedback';
  run.lastRes = { ex, ok: res.ok, given: ex.type === 'mc' || ex.type === 'talk' ? main(ex.options[run.pick]?.text || '') : ex.type === 'blank' || ex.type === 'spot' ? ex.options[run.pick] : userAnswer(ex), shown: want };
  if (stop === 'stop') run.stopAfter = true;
  else if (Array.isArray(stop)) run.queue.push(...stop.filter(Boolean));
}

// A correct answer: a lightning bolt strikes the progress bar, the bar grows, Bubu jumps; streaks get a banner.
const HOT = 3;
function celebrate(ok) {
  const spk = $('#spk');
  if (spk) {
    spk.innerHTML = buddy(spk.dataset.who || 'bubu', ok ? 'happy' : 'sad', 'rest', spk.dataset.look || '');
    spk.classList.remove('pop', 'joy', 'oops');
    void spk.offsetWidth;
    spk.classList.add(ok ? 'joy' : 'oops');
  }
  const lsn = $('#lsn');
  if (!ok || !lsn) {
    // a mistake breaks the charge: the gold drains out of the bar
    const b = $('#lsnBar');
    if (b?.classList.contains('hot')) {
      b.classList.remove('hot', 'charge');
      b.classList.add('drain');
      setTimeout(() => b.classList.remove('drain'), 700);
    }
    return;
  }
  // wrappers fly out of the right answer itself, a built sentence runs like a wave
  const line = $('#ansLine');
  if (line) {
    $$('#ansLine .tile').forEach((x, k) => x.style.setProperty('--k', k));
    line.classList.add('win');
  }
  if (!$('.pair')) wrappers($('.opt.right') || line || $('#typed') || $('.lsn-body .prompt'), 16);
  const bar = $('#lsnBar');
  const total = run.kind === 'placement' ? 0 : run.goal;
  if (bar && total) {
    const pct = Math.min(100, (run.correct / total) * 100) + '%';
    bar.querySelector('i').style.width = pct;
    bar.style.setProperty('--w', pct);
    // three right answers in a row charge the bar: it turns gold and crackles with lightning
    if (run.combo === HOT) {
      bar.classList.add('charge');
      setTimeout(() => bar.classList.remove('charge'), 900);
    }
    bar.classList.toggle('hot', run.combo >= HOT);
    bar.classList.remove('shine');
    void bar.offsetWidth;
    bar.classList.add('shine');
  }
  const z = document.createElement('div');
  z.className = 'zap';
  const x = bar ? bar.getBoundingClientRect() : { left: 60, width: 200, top: 20 };
  z.style.left = x.left + Math.min(1, total ? run.correct / total : 0.5) * x.width - 22 + 'px';
  z.style.top = x.top - 30 + 'px';
  z.innerHTML = `${icon('bolt')}<i></i><i></i><i></i><i></i><i></i><i></i>`;
  lsn.append(z);
  setTimeout(() => z.remove(), 900);
  // confetti ("wrappers") burst out of the end of the progress bar and tumble down
  const f = document.createElement('div');
  f.className = 'burst';
  f.style.left = z.style.left;
  f.style.top = x.top + 'px';
  const COLS = ['#ffc800', '#4fd8ff', '#ce82ff', '#58cc02', '#ff8a65', '#5cc9e0'];
  f.innerHTML = Array.from({ length: 16 }, (_, k) => {
    const a = (k / 16) * Math.PI * 2;
    const r = 50 + (k % 4) * 18;
    return `<i style="--dx:${Math.round(Math.cos(a) * r)}px;--dy:${Math.round(Math.sin(a) * r * 0.7)}px;--r:${(k * 67) % 360}deg;background:${COLS[k % COLS.length]};animation-delay:${(k % 3) * 40}ms"></i>`;
  }).join('');
  lsn.append(f);
  setTimeout(() => f.remove(), 1500);
  if ([3, 5, 10, 15, 20].includes(run.combo)) {
    const b = document.createElement('div');
    b.className = 'combo-pop';
    b.innerHTML = `${icon('bolt')} ${esc(t('inARow', { n: run.combo }))}`;
    lsn.append(b);
    setTimeout(() => b.remove(), 1500);
  }
}

function next() {
  stopMic();
  clearTimeout(run.speedTimer);
  run.i++;
  run.state = 'answer';
  if (run.stopAfter || run.i >= run.queue.length) return end();
  paint();
}

function end() {
  const r = run;
  const secs = Math.round((Date.now() - r.started) / 1000);
  const firstTry = r.log.filter((x) => !x.ex.retry);
  const acc = firstTry.length ? Math.round((firstTry.filter((x) => x.ok).length / firstTry.length) * 100) : 100;
  close();
  fx('done');
  r.onExit({ done: true, accuracy: acc, seconds: secs, misses: r.misses, log: r.log, perfect: r.misses.length === 0 });
}

function close() {
  stopMic();
  if (run) clearTimeout(run.speedTimer);
  speechSynthesis?.cancel?.();
  $('#lsn')?.remove();
  document.body.classList.remove('lsn-open');
  document.removeEventListener('keydown', onKey);
  dragEnd(null);
  run = null;
}

function onKey(e) {
  if (!run) return;
  if (e.key === 'Enter' && document.activeElement?.classList.contains('wr') && run.state !== 'feedback') return; // a new line in a longer text
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (run.state === 'feedback') next();
    else if ($('[data-l=learned]')) $('[data-l=learned]').click();
    else if (!$('[data-l=check]')?.disabled) grade();
  } else if (/^[1-4]$/.test(e.key) && run.state === 'answer' && document.activeElement?.id !== 'typed') {
    $(`.opt[data-opt="${Number(e.key) - 1}"]`)?.click();
  }
}

// Word hints: tap a word in a sentence to see its meaning.
async function hint(el, word) {
  $('.bubble')?.remove();
  const w = word || el.dataset.w;
  const c = run.course;
  await loadGloss(c);
  if (!run || run.course !== c) return;
  const { d, base, end, gloss, how, name } = lookupWord(c, w);
  const tr = translit(w, c.target);
  const b = document.createElement('div');
  b.className = 'bubble';
  // the word, its reading, then its meaning (for a form: the word it comes from and what the ending adds)
  const mean = d ? esc(show(main(d.n), nl(c, d))) : '';
  const form = how
    ? `<div class="bb-form">${esc(how)}</div>`
    : base && base !== w.toLowerCase()
      ? `<div class="bb-form">${esc(base)}${end ? ` + <b>-${esc(end)}</b>${gloss ? ` <span>(${esc(gloss)})</span>` : ''}` : ''}</div>`
      : '';
  const ai = S.aiReady();
  b.innerHTML = `<div class="bb-w"><b>${esc(w)}</b>${tr ? `<i>${esc(tr)}</i>` : ''}</div>${form}${mean ? `<div class="bb-mean">${mean}</div>` : name ? `<div class="bb-mean">${esc(t('aName'))}</div>` : ''}${d || name || ai ? '' : `<div class="bb-mean muted">—</div>`}${ai ? `<button class="link small bb-ai" data-l="hintai">${icon('spark')} ${t(d ? 'explainAI' : 'askAI')}</button>` : ''}`;
  $('#lsn').append(b);
  const r = el.getBoundingClientRect();
  b.style.left = Math.max(8, Math.min(innerWidth - b.offsetWidth - 8, r.left + r.width / 2 - b.offsetWidth / 2)) + 'px';
  b.style.top = r.bottom + 6 + 'px';
  b.dataset.w = w;
  b.dataset.ctx = main(el.closest('.ptext')?.textContent || '');
  // no meaning in the course: ask the AI straight away
  if (!d && !name && ai) b.querySelector('[data-l=hintai]')?.click();
  if (S.getState().prefs.audio !== false) speak(w, c.target);
}

// ---------- word tiles: tap to add or take out; drag to move a word to another place ----------
// A drag starts after the finger moves 8px. From the answer line it reorders the words (or, dropped away from
// the line, takes the word out); from the bank it puts the word in at the place where it is dropped.
let drag = null;
let dragDone = 0;
function paintLine(ex) {
  const ph = drag?.on ? drag.i : -1;
  $('#ansLine').innerHTML = run.built.map((j) => `<button class="tile${j === ph ? ' ph' : ''}" data-tile="${j}">${esc(ex.tiles[j])}</button>`).join('');
  $$('#tiles .tile').forEach((b) => b.classList.toggle('used', run.built.includes(Number(b.dataset.tile)) || Number(b.dataset.tile) === ph));
  setReady(run.built.length > 0);
}
function onDragStart(e) {
  const tile = e.target.closest('.tile');
  if (!run || !tile || run.state !== 'answer' || e.button > 0) return;
  const ex = run.queue[run.i];
  const i = Number(tile.dataset.tile);
  const fromLine = !!tile.closest('#ansLine');
  if (ex?.type !== 'bank' || (!fromLine && run.built.includes(i))) return;
  drag = { i, fromLine, x0: e.clientX, y0: e.clientY, id: e.pointerId, el: tile, on: false };
  if (ex.alang === run.course.target && !ex.listen && !ex.spell && !ex.order) {
    drag.lp = setTimeout(() => {
      if (!drag || drag.on) return;
      drag.held = true;
      hint(tile, ex.tiles[i]);
    }, 450);
  }
  window.addEventListener('pointermove', onDragMove, { passive: false });
  window.addEventListener('pointerup', dragEnd);
  window.addEventListener('pointercancel', dragEnd);
}
function onDragMove(e) {
  if (!drag || e.pointerId !== drag.id || !run) return;
  const ex = run.queue[run.i];
  if (!drag.on) {
    if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 8) return;
    clearTimeout(drag.lp);
    const r = drag.el.getBoundingClientRect();
    drag.on = true;
    drag.dx = drag.x0 - r.left;
    drag.dy = drag.y0 - r.top;
    drag.ghost = Object.assign(document.createElement('div'), { className: 'tile ghost', textContent: ex.tiles[drag.i] });
    document.body.append(drag.ghost);
    $('.bubble')?.remove();
    fx('tap');
  }
  e.preventDefault();
  drag.ghost.style.transform = `translate(${e.clientX - drag.dx}px, ${e.clientY - drag.dy}px) rotate(-3deg)`;
  // where it would go: before the first word below the finger, or on the finger's row and right of it
  const line = $('#ansLine');
  const lr = line.getBoundingClientRect();
  const rest = run.built.filter((x) => x !== drag.i);
  const near = e.clientY > lr.top - 40 && e.clientY < lr.bottom + 40 && e.clientX > lr.left - 30 && e.clientX < lr.right + 30;
  let built = rest;
  if (near) {
    const others = [...line.querySelectorAll('.tile:not(.ph)')];
    let pos = others.length;
    for (let k = 0; k < others.length; k++) {
      const r = others[k].getBoundingClientRect();
      if (e.clientY < r.top || (e.clientY <= r.bottom && e.clientX < r.left + r.width / 2)) {
        pos = k;
        break;
      }
    }
    built = [...rest.slice(0, pos), drag.i, ...rest.slice(pos)];
  }
  if (built.join() !== run.built.join()) {
    run.built = built;
    paintLine(ex);
  }
}
function dragEnd(e) {
  window.removeEventListener('pointermove', onDragMove);
  window.removeEventListener('pointerup', dragEnd);
  window.removeEventListener('pointercancel', dragEnd);
  const d = drag;
  drag = null;
  clearTimeout(d?.lp);
  if (d?.held && !d.on) dragDone = Date.now(); // a long press showed the meaning: the tile stays where it is
  if (!d?.on) return;
  d.ghost.parentNode?.removeChild(d.ghost);
  dragDone = Date.now();
  if (!run || !e) return;
  const ex = run.queue[run.i];
  paintLine(ex);
  if (run.built.includes(d.i) && !d.fromLine && ex.alang === run.course.target && !ex.listen) speak(ex.tiles[d.i], run.course.target, 1.1);
}

function onClick(e) {
  if (!run) return;
  if (Date.now() - dragDone < 350) return; // the click that ends a drag
  const btn = e.target.closest('button, .w');
  if (!e.target.closest('.bubble') && !e.target.closest('.w')) $('.bubble')?.remove();
  const tr = !btn && e.target.closest('[data-tr]');
  if (tr) return tr.classList.toggle('open');
  if (!btn) return;
  const ex = run.queue[run.i];
  if (btn.classList.contains('w')) return hint(btn);
  if (btn.dataset.say) return speak(btn.dataset.say, btn.dataset.lang, Number(btn.dataset.rate || 1));
  if (btn.dataset.seq) return sayParts(JSON.parse(btn.dataset.seq), run.course.target, Number(btn.dataset.rate || 1));
  if (btn.dataset.key) {
    const ta = $('#typed');
    const p = ta.selectionStart;
    ta.value = ta.value.slice(0, p) + btn.dataset.key + ta.value.slice(ta.selectionEnd);
    ta.focus();
    ta.selectionStart = ta.selectionEnd = p + 1;
    setReady(ta.value.trim().length > 0);
    return;
  }
  const act = btn.dataset.l;
  if (act === 'quit' || act === 'leave') {
    // Leaving after a few right answers asks first, in our own sheet (the browser's confirm() is not always shown).
    if (act === 'quit' && run.correct > 0) {
      $('#quitBox')?.remove();
      $('#lsn').insertAdjacentHTML('beforeend', `<div class="quit-box" id="quitBox"><div class="quit-card">${buddy(run.lastWho || 'bubu', 'sad')}<h2>${t('quitTitle')}</h2><p class="muted">${t('quitConfirm')}</p><button class="primary wide" data-l="stay">${t('keepGoing')}</button><button class="link danger-text" data-l="leave">${t('endSession')}</button></div></div>`);
      return;
    }
    const cb = run.onExit;
    close();
    cb({ done: false });
    return;
  }
  if (act === 'stay') return $('#quitBox')?.remove();
  if (act === 'mic') return listen(ex);
  if (act === 'nospeak') {
    // no speaking for an hour; this task is skipped and the others of this kind leave the session
    stopMic();
    S.setPrefs({ speakSkipUntil: Date.now() + 3600e3 });
    run.queue = run.queue.filter((x, i) => i <= run.i || x.type !== 'speak');
    toast(t('speakLater'));
    run.goal = Math.max(1, run.goal - 1);
    return next();
  }
  if (act === 'check') return grade();
  if (act === 'wrtip') return void ($('#wrTip').hidden = !$('#wrTip').hidden);
  if (act === 'wrself') return writingDone(ex, $('#typed').value.trim(), null);
  if (act === 'wragain') {
    // the learner improves their own text; the corrections stay in sight below it
    const v = $('#typed').value;
    run.state = 'answer';
    $('#typed').readOnly = false;
    $('#lsnFoot').className = 'lsn-foot';
    $('#lsnFoot').innerHTML = `<button class="primary wide" data-l="check">${t('check')}</button>`;
    saveDraft(ex, v);
    countWords(ex);
    $('#typed').scrollIntoView({ block: 'center' });
    $('#typed').focus();
    return;
  }
  if (act === 'know') {
    // the learner knows this word: it is not asked in this session, in later lessons or in the review
    const w = main(ex.items[0].t);
    S.update((s) => (s.words[`${run.course.target}:${w}`] = { s: 6, due: addDays(today(), 365), tr: ex.items[0].n, at: Date.now(), miss: 0, k: 1 }));
    const own = (x) => x.item && main(x.item.t) === w && x.type !== 'bank' && x.type !== 'speak';
    const n = run.queue.length;
    run.queue = run.queue.filter((x, i) => i <= run.i || !own(x));
    run.goal = Math.max(1, run.goal - (n - run.queue.length) - 1);
    fx('tap');
    return next();
  }
  if (act === 'learned') {
    fx('tap');
    run.correct++;
    return next();
  }
  if (act === 'next') return next();
  if (act === 'skip') {
    run.pick = -1;
    run.built = [];
    return finish(ex, { ok: false }, main(ex.answer || ''));
  }
  if (act === 'why') return explain();
  if (act === 'mine') {
    // The learner says their answer is right too: count it, and accept it next time.
    const r = run.lastRes;
    if (!r || r.ok) return;
    S.acceptAnswer(r.ex.answer, r.given);
    r.ok = true;
    run.correct++;
    run.combo = 1;
    run.misses = run.misses.filter((x) => x !== r.ex);
    for (let k = run.queue.length - 1; k > run.i; k--) if (run.queue[k].retry && run.queue[k].answer === r.ex.answer) { run.queue.splice(k, 1); break; }
    if (run.log.length) run.log[run.log.length - 1].ok = true;
    $('#lsnFoot').className = 'lsn-foot fb ok';
    $('#lsnFoot .fb-head').textContent = t('mineSaved');
    btn.remove();
    celebrate(true);
    return;
  }
  if (act === 'hintai') {
    const b = btn.closest('.bubble');
    const box = document.createElement('div');
    btn.replaceWith(box);
    aiBox(box, { action: 'word', word: b.dataset.w, context: b.dataset.ctx, from: run.course.target, to: run.course.native, native: run.course.native });
    return;
  }
  if (run.state !== 'answer') return;
  if (btn.dataset.opt !== undefined) {
    run.pick = Number(btn.dataset.opt);
    if (!(ex.type === 'mc' || ex.type === 'talk') || ex.options[run.pick].lang !== run.course.target) fx('tap');
    $$('.opt').forEach((b) => b.classList.toggle('on', b === btn));
    if ((ex.type === 'mc' || ex.type === 'talk') && ex.options[run.pick].lang === run.course.target) speak(ex.options[run.pick].text, run.course.target);
    if (ex.type === 'talk') $('#talkGap').textContent = show(main(ex.options[run.pick].text), ex.lang);
    if (ex.type === 'blank') {
      const gap = $('.gap');
      if (gap) gap.textContent = ex.ending ? ex.options[run.pick].slice(1) : ex.options[run.pick];
    }
    return setReady(true);
  }
  if (btn.dataset.tile !== undefined) {
    const i = Number(btn.dataset.tile);
    if (btn.closest('#ansLine') || ex.alang !== run.course.target || ex.listen) fx('tap');
    if (btn.closest('#ansLine')) run.built = run.built.filter((x) => x !== i);
    else if (!run.built.includes(i)) {
      run.built.push(i);
      if (ex.alang === run.course.target && !ex.listen) speak(ex.tiles[i], run.course.target, 1.1);
    }
    return paintLine(ex);
  }
  if (btn.dataset.side) {
    if (btn.classList.contains('done')) return;
    const side = btn.dataset.side;
    if (side === 't') speak(run.queue[run.i].items[Number(btn.dataset.i)].t, run.course.target);
    if (!run.sel || run.sel.dataset.side === side) {
      $$('.pair.on').forEach((b) => b.classList.remove('on'));
      btn.classList.add('on');
      run.sel = btn;
      return;
    }
    const a = run.sel;
    run.sel = null;
    a.classList.remove('on');
    if (a.dataset.i === btn.dataset.i) {
      a.classList.add('done');
      btn.classList.add('done');
      run.matched.add(a.dataset.i);
      fx('match', run.matched.size - 1); // each next pair sounds a step higher
      wrappers(a, 12);
      wrappers(btn, 12);
      if (run.matched.size === ex.items.length) {
        clearTimeout(run.speedTimer);
        setTimeout(() => finish(ex, { ok: ex.speed || !run.pairMiss }, ''), 250);
      }
    } else {
      run.pairMiss = true;
      fx('bad');
      [a, btn].forEach((b) => {
        b.classList.add('shake');
        setTimeout(() => b.classList.remove('shake'), 400);
      });
    }
  }
}

function onInput(e) {
  if (e.target.id === 'typed' && run?.queue[run.i]?.type === 'write') {
    saveDraft(run.queue[run.i], e.target.value);
    return countWords(run.queue[run.i]);
  }
  if (e.target.id === 'typed' && run?.state === 'answer') setReady(e.target.value.trim().length > 0);
}

function explain() {
  const r = run.lastRes;
  const ex = r.ex;
  const c = run.course;
  const sheet = document.createElement('div');
  sheet.className = 'sheet-wrap';
  sheet.innerHTML = `<div class="sheet"><div class="sheet-head"><h2 class="h-ic">${icon('bulb')} ${t('explain')}</h2><button class="icon-btn" data-close>✕</button></div><div class="ai-out"></div></div>`;
  document.body.append(sheet);
  sheet.addEventListener('click', (e) => (e.target === sheet || e.target.closest('[data-close]')) && sheet.remove());
  const q = ex.type === 'talk' ? ex.lines.slice(0, -1).map((x) => `${x.who}: ${main(x.t)}`).join('\n') + '\nB: ?' : ex.type === 'mc' ? main(ex.prompt.text) : ex.type === 'pairs' ? '' : ex.type === 'blank' ? main(ex.item.t) : ex.listen ? '(listening) ' + main(ex.say) : main(ex.prompt?.text || ex.item?.t || '');
  aiBox($('.ai-out', sheet), { action: 'explain', native: c.native, target: c.target, task: ex.q, question: q, given: String(r.given ?? ''), correct: r.shown, ok: r.ok });
}

// items: exercises; kind: 'lesson' | 'practice' | 'placement'
export function play({ course, items, kind = 'lesson', onExit, onAnswer }) {
  if (run) close();
  run = { course, kind, queue: [...items], goal: items.length, i: 0, correct: 0, answered: 0, combo: 0, misses: [], log: [], state: 'answer', started: Date.now(), onExit, onAnswer };
  // load this lesson's voice clips ahead, so they play at once and work offline later
  const T = course.target;
  const texts = [];
  for (const ex of items) {
    texts.push(ex.say, ex.sayAfter);
    if (ex.prompt?.lang === T) texts.push(ex.prompt.text);
    for (const x of [...(ex.items || []), ...(ex.lines || [])]) if (x.t) texts.push(x.t, x.ex?.t);
    for (const o of ex.options || []) if (o?.lang === T) texts.push(o.text);
    if (ex.item?.t && !ex.number) texts.push(ex.item.t);
    if (ex.seq) texts.push(...ex.seq);
    if (ex.order) texts.push(...ex.lines);
    if (ex.core) texts.push(ex.core.p, ...ex.core.senses.map((x) => x.t));
    if (ex.shownW) texts.push(ex.shownW.t);
  }
  preloadClips(texts, T);
  const el = document.createElement('div');
  el.id = 'lsn';
  el.className = 'lsn';
  document.body.append(el);
  document.body.classList.add('lsn-open');
  el.addEventListener('click', onClick);
  el.addEventListener('input', onInput);
  el.addEventListener('pointerdown', onDragStart);
  document.addEventListener('keydown', onKey);
  paint();
}

// Test helper on the developer's Mac only (localhost): lets an automated test read the exercise.
if (['localhost', '127.0.0.1'].includes(location.hostname)) window.__lesson = () => run;
