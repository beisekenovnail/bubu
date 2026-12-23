// Small shared helpers: DOM, dates, text normalisation, speech.
import { flag } from './art.js';

export const $ = (sel, el = document) => el.querySelector(sel);
export const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const pad = (n) => String(n).padStart(2, '0');
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => ymd(new Date());
export const addDays = (s, n) => {
  const [y, m, d] = s.split('-').map(Number);
  return ymd(new Date(y, m - 1, d + n));
};
export const dayDiff = (a, b) => {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 864e5);
};
export const shuffle = (a) => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const pick = (a, n) => shuffle(a).slice(0, n);
export const uuid = () =>
  crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => ((Math.random() * 16) | (c === 'x' ? 0 : 8)).toString(16));
export const hash = (s) => {
  let h = 5381;
  for (const ch of String(s)) h = ((h << 5) + h + ch.codePointAt(0)) | 0;
  return (h >>> 0).toString(36);
};

// ---------- languages ----------
export const LANGS = {
  en: { name: 'English', self: 'English', flag: '🇺🇸', tts: 'en-US' },
  ru: { name: 'Russian', self: 'Русский', flag: '🇷🇺', tts: 'ru-RU' },
  kk: { name: 'Kazakh', self: 'Қазақша', flag: '🇰🇿', tts: 'kk-KZ' },
  es: { name: 'Spanish', self: 'Español', flag: '🇪🇸', tts: 'es-ES' },
  zh: { name: 'Chinese', self: '中文', flag: '🇨🇳', tts: 'zh-CN' },
  ja: { name: 'Japanese', self: '日本語', flag: '🇯🇵', tts: 'ja-JP' },
};
export const LANG_IDS = ['en', 'ru', 'kk', 'es', 'zh', 'ja'];
// Flags are drawn square SVGs (art.js); dropdown menus, which cannot show pictures, use the name alone.
for (const l of LANG_IDS) LANGS[l].flag = flag(l);
// Chinese and Japanese are written without spaces. In the course data their words are
// separated by spaces (so they can become word tiles); on screen the spaces are removed.
export const NOSPACE = new Set(['zh', 'ja']);
export const show = (text, lang) => (NOSPACE.has(lang) ? String(text).replace(/ (?=\S)/g, '') : text);

// Alternatives in the data are written "Hello!|Hi!": the first one is shown.
export const main = (s) => String(s).split('|')[0];
export const alts = (s) => String(s).split('|');

// ---------- answer checking ----------
const CONTRACTIONS = [
  [/\bi'm\b/g, 'i am'], [/\byou're\b/g, 'you are'], [/\bwe're\b/g, 'we are'], [/\bthey're\b/g, 'they are'],
  [/\b(he|she|it|what|where|who|that|there|how)'s\b/g, '$1 is'], [/\bcan't\b/g, 'cannot'], [/\bwon't\b/g, 'will not'],
  [/\b(do|does|did|is|are|was|were|have|has)n't\b/g, '$1 not'], [/\bi've\b/g, 'i have'], [/\blet's\b/g, 'let us'],
];
const LATIN_FOLD = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u', ñ: 'n' };
const KK_FOLD = { ә: 'а', ғ: 'г', қ: 'к', ң: 'н', ө: 'о', ұ: 'у', ү: 'у', һ: 'х', і: 'и' };

export function norm(s, lang) {
  let t = String(s).toLowerCase().replace(/[’`´]/g, "'").replace(/ё/g, 'е');
  if (lang === 'en') for (const [re, to] of CONTRACTIONS) t = t.replace(re, to);
  t = t.replace(/[^\p{L}\p{M}\p{N}'\s-]/gu, ' ').replace(/[-']/g, (c) => (lang === 'en' && c === "'" ? '' : ' '));
  t = t.replace(/\s+/g, ' ').trim();
  if (NOSPACE.has(lang)) t = t.replace(/\s/g, '');
  return t;
}
const fold = (s, map) => [...s].map((c) => map[c] || c).join('');
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 3) return 9;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
// ---------- a translation can be said in more than one way ----------
// Words that add colour but not meaning: leaving them out (or adding them) is still right.
const SOFT = {
  en: ['a', 'an', 'the', 'very', 'really', 'please', 'just', 'also', 'too', 'so', 'well', 'oh', 'quite', 'pretty'],
  ru: ['же', 'ведь', 'вот', 'ну', 'очень', 'тоже', 'также', 'пожалуйста', 'уж', 'то', 'ли'],
  kk: ['ғой', 'ғана', 'тек', 'енді', 'өте', 'да', 'де', 'та', 'те', 'шын', 'әрі'],
  es: ['muy', 'pues', 'bueno', 'también', 'el', 'la', 'los', 'las', 'un', 'una'],
};
// Russian and Kazakh often leave out "I / we / you": the verb ending already says who.
const PRON = { kk: ['мен', 'сен', 'сіз', 'біз', 'ол', 'олар', 'сендер', 'сіздер'], ru: ['я', 'мы', 'ты', 'вы'], es: ['yo', 'tú', 'él', 'ella', 'nosotros', 'ustedes', 'usted'] };
// English parts that may stand at the start or the end of a sentence: "Yesterday I…" = "I … yesterday".
const MOVERS = new Set(['when', 'if', 'because', 'after', 'before', 'while', 'until', 'since', 'yesterday', 'today', 'tomorrow', 'tonight', 'on', 'in', 'at', 'every', 'last', 'next', 'this', 'sometimes', 'usually', 'always', 'often', 'never', 'now', 'then', 'later', 'soon', 'here', 'there', 'also', 'already', 'still', 'maybe', 'perhaps', 'of', 'for', 'with', 'by', 'from', 'to', 'during', 'once', 'twice']);
const strip = (ws, lang, dropPron) => ws.filter((w) => !(SOFT[lang] || []).includes(w) && !(dropPron && (PRON[lang] || []).includes(w)));
const same = (a, b) => a.length === b.length && a.every((w, i) => w === b[i]);
const bag = (a, b) => a.length === b.length && same([...a].sort(), [...b].sort());
// Is `a` the sentence `n` with one part (that starts with a "mover" word) taken out and put elsewhere?
function moved(a, n) {
  for (let i = 0; i < n.length; i++) {
    if (!MOVERS.has(n[i])) continue;
    for (let j = i + 1; j <= n.length; j++) {
      const part = n.slice(i, j);
      const rest = [...n.slice(0, i), ...n.slice(j)];
      for (let p = 0; p <= rest.length; p++) if (p !== i && same(a, [...rest.slice(0, p), ...part, ...rest.slice(p)])) return true;
    }
  }
  return false;
}
// -> 'close' (same meaning, small words differ) | 'order' (other word order) | ''
function loose(a, n, lang) {
  const A = a.split(' ');
  const N = n.split(' ');
  if (N.length < 3 || NOSPACE.has(lang)) return '';
  for (const dropPron of [false, true]) {
    const sa = strip(A, lang, dropPron);
    const sn = strip(N, lang, dropPron);
    if (!sa.length) continue;
    if (same(sa, sn)) return 'close';
    if (!bag(sa, sn)) continue;
    // free word order: Russian fully; Kazakh as long as the verb stays at the end; English when a time/place part moves
    if (lang === 'ru') return 'order';
    if (lang === 'kk' && sa[sa.length - 1] === sn[sn.length - 1]) return 'order';
    if ((lang === 'en' || lang === 'es') && moved(sa, sn)) return 'order';
  }
  return '';
}

// -> { ok, note }  note: 'typo' | 'accents' | 'letters' | 'close' | 'order'
export function check(answer, expected, lang, { typed = false, extra = [] } = {}) {
  const a = norm(answer, lang);
  if (!a) return { ok: false };
  const list = [...alts(expected), ...extra];
  for (const e of list) {
    const n = norm(e, lang);
    if (a === n) return { ok: true };
    if (!typed) continue;
    if (lang === 'es' && fold(a, LATIN_FOLD) === fold(n, LATIN_FOLD)) return { ok: true, note: 'accents', want: e };
    if (lang === 'kk' && fold(a, KK_FOLD) === fold(n, KK_FOLD)) return { ok: true, note: 'letters', want: e };
    if (n.length >= 4 && lev(a, n) <= (n.length >= 12 ? 2 : 1)) return { ok: true, note: 'typo', want: e };
  }
  for (const e of list) {
    const how = loose(a, norm(e, lang), lang);
    if (how) return { ok: true, note: how, want: main(expected) };
  }
  return { ok: false };
}

// Split a sentence into word tiles (no punctuation).
export function tokens(s, lang) {
  const t = main(s);
  if (NOSPACE.has(lang)) return t.split(/\s+/).map((w) => w.replace(/[\p{P}\p{S}]/gu, '')).filter(Boolean);
  return t.match(/[\p{L}\p{M}\p{N}]+(?:['’-][\p{L}\p{M}\p{N}]+)*/gu) || [];
}

// ---------- transliteration (shown under Kazakh / Russian words as a pronunciation hint) ----------
const CYR = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p',
  р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: "'", э: 'e', ю: 'yu', я: 'ya',
};
const KK = { ...CYR, ә: 'ä', ғ: 'ğ', қ: 'q', ң: 'ng', ө: 'ö', ұ: 'ū', ү: 'ü', һ: 'h', і: 'i', у: 'u', ы: 'y', ь: '', и: 'i' };
export function translit(s, lang) {
  if (lang !== 'ru' && lang !== 'kk') return '';
  const map = lang === 'kk' ? KK : CYR;
  return [...String(s)]
    .map((c) => {
      const low = c.toLowerCase();
      const r = map[low];
      if (r === undefined) return c;
      return c === low ? r : r.charAt(0).toUpperCase() + r.slice(1);
    })
    .join('');
}

// ---------- speech (the phone's own voices; free and offline) ----------
let voices = [];
const loadVoices = () => (voices = window.speechSynthesis?.getVoices() || []);
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
}
// Of all voices for a language, take the most natural one: neural / premium / enhanced voices first,
// then Siri and Google voices, then the local default; robotic engines (eSpeak, "compact") last.
const voiceScore = (v, tag) => {
  const n = `${v.name} ${v.voiceURI}`.toLowerCase();
  let s = 0;
  if (/neural|natural|premium|enhanced|улучш|wavenet|studio/.test(n)) s += 40;
  if (/siri/.test(n)) s += 30;
  if (/google|microsoft .* online/.test(n)) s += 25;
  if (/milena|yuri|katya|dariya|svetlana|dmitry|alena/.test(n)) s += 8;
  if (v.lang.replace('_', '-') === tag) s += 5;
  // the course teaches American English: a fine British voice must not win over an American one
  if (tag === 'en-US' && v.lang.replace('_', '-') === tag) s += 100;
  if (v.localService) s += 2;
  if (/espeak|compact|eloquence|novelty|bad news|bells|whisper|zarvox|trinoids|cellos|jester|bubbles|organ|superstar|wobble|albert|fred|junior|ralph|kathy/.test(n)) s -= 60;
  return s;
};
const findVoice = (tag) => {
  const base = tag.slice(0, 2);
  const list = voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(base));
  return list.sort((a, b) => voiceScore(b, tag) - voiceScore(a, tag))[0];
};
// Phones and browsers almost never have a Kazakh voice. Kazakh is read instead by the Turkish
// voice (every iPhone has one; Turkish is the closest Turkic language with a voice), with the
// text spelled in Turkish letters; if there is no Turkish voice, by the Russian voice.
const KK_TR = {
  а: 'a', ә: 'e', б: 'b', в: 'v', г: 'g', ғ: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'j', з: 'z', и: 'i', й: 'y', к: 'k', қ: 'k', л: 'l',
  м: 'm', н: 'n', ң: 'n', о: 'o', ө: 'ö', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ұ: 'u', ү: 'ü', ф: 'f', х: 'h', һ: 'h', ц: 'ts',
  ч: 'ç', ш: 'ş', щ: 'şç', ъ: '', ы: 'ı', і: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya',
};
const KK_RU = { ә: 'э', ғ: 'г', қ: 'к', ң: 'н', ө: 'ё', ұ: 'у', ү: 'ю', һ: 'х', і: 'и' };
const respell = (map) => (text) => [...text.toLowerCase()].map((c) => map[c] ?? c).join('');
function voicePlan(lang) {
  const own = findVoice(LANGS[lang]?.tts || lang);
  if (own) return { voice: own, text: (x) => x };
  if (lang !== 'kk') return null;
  const tr = findVoice('tr-TR');
  if (tr) return { voice: tr, text: respell(KK_TR) };
  const ru = findVoice('ru-RU');
  return ru ? { voice: ru, text: respell(KK_RU) } : null;
}
export const voiceFor = (lang) => voicePlan(lang)?.voice;
// ---------- recorded voices ----------
// Kazakh and Russian words and sentences are read from recordings made by a neural voice
// (Piper: Kazakh from ISSAI KazakhTTS, CC BY 4.0; Russian "Dmitri", CC0; American English:
// Kokoro-82M, Apache 2.0) with tools/tts.
// A clip is named by a hash of its text, so the app finds it without a list. If a clip is
// missing or cannot load (offline and not yet cached), the phone's own voice reads instead.
export const RECORDED = new Set(['kk', 'ru', 'en']);
// one word (tapped in a sentence) is read without its punctuation and capital letter
export const sayNorm = (s) => {
  const x = main(s).normalize('NFC').replace(/\s+/g, ' ').trim();
  return /\s/.test(x) ? x : x.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').toLowerCase();
};
export function clipName(text, lang) {
  const str = `${lang}|${sayNorm(text)}`;
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
const missing = new Set();
const AUDIO_CACHE = 'bubu-audio-6'; // -6: all English clips recorded again; -5: 2,135 Kazakh words remade, the voice had swallowed a weak vowel or a last sound (үш sounded like ш) (2026-12-22)
const clipUrl = (text, lang) => {
  const name = clipName(text, lang);
  return `audio/${lang}/${name.slice(0, 2)}/${name}.m4a`;
};
// A clip is downloaded once, kept in the cache (so it plays offline later) and played from memory.
const urls = new Map();
async function clipBlobUrl(url) {
  if (urls.has(url)) return urls.get(url);
  let res = 'caches' in window ? await caches.open(AUDIO_CACHE).then((c) => c.match(url)).catch(() => null) : null;
  if (!res) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 6000);
    res = await fetch(url, { signal: ctl.signal }).finally(() => clearTimeout(timer));
    if (!res.ok) throw new Error('no clip');
    if ('caches' in window) {
      const copy = res.clone();
      caches.open(AUDIO_CACHE).then((c) => c.put(url, copy)).catch(() => {});
    }
  }
  const u = URL.createObjectURL(await res.blob());
  urls.set(url, u);
  return u;
}
// Fetch the clips a lesson will need before they are asked for (quietly; failures are fine).
export function preloadClips(texts, lang) {
  if (typeof window === 'undefined' || !RECORDED.has(lang)) return;
  const list = [...new Set(texts.filter(Boolean).map((x) => clipUrl(x, lang)))].filter((u) => !urls.has(u));
  let i = 0;
  const next = () => (i < list.length ? clipBlobUrl(list[i++]).catch(() => {}).then(next) : null);
  for (let k = 0; k < 4; k++) next();
}
// One player for the whole app: once a tap has started it, phones let it play again without a tap.
let player = null;
const getPlayer = () => {
  if (!player) {
    player = new Audio();
    player.preservesPitch = true;
  }
  return player;
};
if (typeof window !== 'undefined') {
  const unlock = () => {
    const p = getPlayer();
    p.src = 'audio/silence.m4a';
    p.play().catch(() => {});
    window.removeEventListener('pointerdown', unlock, true);
  };
  window.addEventListener('pointerdown', unlock, true);
}
function phoneVoice(text, lang, rate) {
  const plan = typeof window !== 'undefined' && 'speechSynthesis' in window && voicePlan(lang);
  if (!plan) return false;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(plan.text(show(main(text), lang)));
  u.voice = plan.voice;
  u.lang = plan.voice.lang;
  u.rate = rate * (plan.voice.lang.toLowerCase().startsWith(lang) ? 0.95 : 0.85);
  speechSynthesis.speak(u);
  return u;
}
export const canSpeak = (lang) =>
  typeof window !== 'undefined' && (RECORDED.has(lang) || ('speechSynthesis' in window && Boolean(voicePlan(lang))));
let sayId = 0;
// Lesson clips are played a little slower than they were recorded (pitch kept), so a learner hears every sound.
// Books keep their own speed button.
// English was already recorded at a learner's speed, so it is not stretched.
const WORD_RATE = 0.8;
const SENT_RATE = 0.85;
const clipRate = (text, lang, slow) => (lang === 'en' ? (slow ? 0.78 : 1) : slow ? 0.7 : /\s/.test(sayNorm(text)) ? SENT_RATE : WORD_RATE);
export function speak(text, lang, rate = 1) {
  if (typeof window === 'undefined') return false;
  const id = ++sayId;
  const url = RECORDED.has(lang) && clipUrl(text, lang);
  if (!url || missing.has(url)) return phoneVoice(text, lang, rate);
  window.speechSynthesis?.cancel();
  const p = getPlayer();
  p.pause();
  clipBlobUrl(url)
    .then((u) => {
      if (id !== sayId) return;
      p.src = u;
      p.playbackRate = clipRate(text, lang, rate < 1);
      return p.play();
    })
    .catch((e) => {
      if (id !== sayId || e?.name === 'NotAllowedError' || e?.name === 'AbortError') return;
      missing.add(url);
      phoneVoice(text, lang, rate);
    });
  return true;
}

// Reading a whole book: say one text and resolve when it has finished ('end'), or when something
// else was said or stopSaying() was called ('stop'). Clips are used when recorded, else the phone's voice.
let pendingSay = null;
export function stopSaying() {
  ++sayId;
  if (player) player.pause();
  window.speechSynthesis?.cancel();
  pendingSay?.('stop');
  pendingSay = null;
}
export function sayAndWait(text, lang, rate = 1) {
  if (typeof window === 'undefined') return Promise.resolve('end');
  pendingSay?.('stop');
  const id = ++sayId;
  return new Promise((resolve) => {
    let done = false;
    const finish = (how) => {
      if (done) return;
      done = true;
      if (pendingSay === finish) pendingSay = null;
      resolve(how);
    };
    pendingSay = finish;
    const viaPhone = () => {
      const u = phoneVoice(text, lang, rate);
      if (!u || u === true) return finish('end');
      u.onend = () => finish(id === sayId ? 'end' : 'stop');
      u.onerror = () => finish(id === sayId ? 'end' : 'stop');
    };
    const url = RECORDED.has(lang) && clipUrl(text, lang);
    if (!url || missing.has(url)) return viaPhone();
    window.speechSynthesis?.cancel();
    const p = getPlayer();
    p.pause();
    clipBlobUrl(url)
      .then((u) => {
        if (id !== sayId) return finish('stop');
        p.src = u;
        p.playbackRate = rate;
        p.onended = () => finish(id === sayId ? 'end' : 'stop');
        p.onerror = () => finish(id === sayId ? 'end' : 'stop');
        return p.play();
      })
      .catch((e) => {
        if (id !== sayId) return finish('stop');
        if (e?.name === 'NotAllowedError') return finish('blocked');
        missing.add(url);
        viaPhone();
      });
  });
}

// Say several clips one after another (a number: "үш жүз елу"), a little slower than recorded.
export async function sayParts(parts, lang, rate = 1) {
  for (const x of parts) if ((await sayAndWait(x, lang, rate < 1 ? 0.7 : 0.85)) !== 'end') return;
}

export function toast(text, ms = 2200) {
  let el = $('#toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    document.body.append(el);
  }
  el.textContent = text;
  el.classList.add('on');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('on'), ms);
}

// Wrap every word of a plain text in <span class="w" data-w="…"> (the rest is escaped).
const WORD = /[\p{L}\p{M}\p{N}]+(?:[-’'][\p{L}\p{M}\p{N}]+)*/gu;
export function wrapWords(text) {
  let out = '';
  let last = 0;
  for (const m of String(text).matchAll(WORD)) {
    out += esc(text.slice(last, m.index)) + `<span class="w" data-w="${esc(m[0])}">${esc(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return out + esc(String(text).slice(last));
}

// ---------- sound effects (made in the browser, no files) ----------
let actx = null;
export function sfx(kind, step = 0) {
  try {
    actx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === 'suspended') actx.resume();
    const notes = {
      ok: [[784, 0, 0.12], [1047, 0.1, 0.22]], // G5 → C6, a bright "ding-ding"
      bad: [[220, 0, 0.18], [185, 0.12, 0.26]], // two low notes going down
      tap: [[1200, 0, 0.04]],
      done: [[523, 0, 0.14], [659, 0.12, 0.14], [784, 0.24, 0.14], [1047, 0.36, 0.4]], // C E G C
      match: [[784 * 2 ** ([0, 2, 4, 7, 9, 12][Math.min(step, 5)] / 12), 0, 0.09], [1568 * 2 ** ([0, 2, 4, 7, 9, 12][Math.min(step, 5)] / 12), 0.06, 0.14]],
    }[kind];
    if (!notes) return;
    const now = actx.currentTime;
    for (const [f, at, len] of notes) {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = kind === 'bad' ? 'triangle' : 'sine';
      o.frequency.value = f;
      const vol = kind === 'tap' ? 0.05 : 0.16;
      g.gain.setValueAtTime(0.0001, now + at);
      g.gain.exponentialRampToValueAtTime(vol, now + at + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + at + len);
      o.connect(g).connect(actx.destination);
      o.start(now + at);
      o.stop(now + at + len + 0.05);
    }
    if (kind === 'bad') navigator.vibrate?.(60);
    if (kind === 'match') navigator.vibrate?.(15);
  } catch {}
}
