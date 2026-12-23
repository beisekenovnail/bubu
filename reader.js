// Reading: short books. Tap a word for its meaning, tap a sentence number or select text for a
// translation, save words to practise later.
import { icon } from './art.js';
import { $, $$, esc, wrapWords, show, speak, canSpeak, translit, today, LANGS, NOSPACE, hash, sayAndWait, stopSaying, preloadClips } from './util.js';
import { t } from './i18n.js';
import * as S from './store.js';
import { BOOKS } from './books.js';
import { aiBox } from './ai.js';

const subOf = (b, lang) => (Array.isArray(b.sub) ? b.sub[Math.max(0, b.to.indexOf(lang))] : b.sub);
const trLang = (b, native) => (b.to.includes(native) ? native : b.to.includes('en') ? 'en' : b.to[0]);

// ---------- the learner's own texts ----------
// Pasted in the app and kept only in the learner's account (never in the app's public files).
export const MINE_MAX = 30000; // letters in one text
const cutSent = (x) => {
  // "et al." and "Fig. 2" do not end a sentence
  const parts = x.split(/(?<=[.!?…]["”’)]?)\s+(?=["“(]?[\p{Lu}\d])/u);
  const out = [];
  for (const y of parts) {
    if (out.length && /(?:\b(?:al|Fig|Figs|Eq|vs|e\.g|i\.e|cf|Dr|Mr|Ms|Mrs|St|No|approx|ca)\.|\b[A-Z]\.)$/.test(out[out.length - 1])) out[out.length - 1] += ' ' + y;
    else out.push(y);
  }
  return out;
};
// "English || translation" on a line, or plain text (cut into sentences; the AI translates on a tap)
export function parseMine(text) {
  const s = [];
  for (const line of String(text).replace(/\r/g, '').split('\n')) {
    const x = line.trim();
    if (!x || x === '¶') {
      if (s.length && s[s.length - 1] !== '¶') s.push('¶');
      continue;
    }
    const m = x.split(/\s*\|\|\s*|\t+/);
    if (m.length > 1 && m[0]) s.push([m[0].trim(), m.slice(1).join(' ').trim()]);
    else {
      s.push(...cutSent(x).map((y) => [y.trim(), '']));
      s.push('¶');
    }
  }
  while (s[s.length - 1] === '¶') s.pop();
  return s;
}
const mineBook = (id, m) => ({ id, lang: m.lang, to: [m.to], mine: true, level: '', title: m.title, sub: [t('onlyYou')], author: '', s: m.s, gloss: {} });
const mineList = (target) => Object.entries(S.getState().mine || {}).filter(([, m]) => !m.del && m.lang === target).sort((a, b) => b[1].at - a[1].at).map(([id, m]) => mineBook(id, m));
export function saveMine(title, text, lang, to) {
  const s = parseMine(text);
  if (!s.length) return '';
  const id = 'my-' + Date.now().toString(36);
  S.update((st) => (st.mine = { ...(st.mine || {}), [id]: { title: title.trim() || s[0][0].slice(0, 60), lang, to, s, at: Date.now() } }));
  return id;
}

export function libraryHTML(target, native) {
  const st = S.getState();
  const card = (b) => `<button class="book" data-book="${b.id}">
            ${b.level ? `<span class="lvl">${b.level}</span>` : ''}
            <b>${esc(b.title)}</b>
            <span class="muted small">${esc(subOf(b, trLang(b, native)))}</span>
            <span class="muted tiny bk-author">${esc(b.author)}</span>
            <span class="bk-foot"><span class="bk-flags">${b.to.map((l) => LANGS[l].flag).join('')}</span>${st.read[b.id] ? `<span class="bk-done">${icon('check')}</span>` : ''}</span>
          </button>`;
  // articles for the learner's own subject (only in the language they are translated to), then the learner's own texts
  const own = target === 'en' ? ['eco', 'edu'].map((k) => [k, BOOKS.filter((b) => b.own === k && b.to.includes(native))]).filter(([, l]) => l.length) : [];
  const first = own.map(([k, l]) => `<div class="sec-title">${esc(t('books_' + k))}</div><div class="books">${l.map(card).join('')}</div>`).join('');
  const mine = `<div class="sec-title">${esc(t('myTexts'))}</div><div class="books">${mineList(target).map(card).join('')}<button class="book add-text" data-act="addtext">${icon('pen')}<b>${esc(t('addText'))}</b><span class="muted small">${esc(t('addTextSub'))}</span></button></div>`;
  return first + mine + libraryRest(target, native, card);
}
function libraryRest(target, native, card) {
  const order = [target, ...['kk', 'ru', 'es', 'en'].filter((l) => l !== target)];
  return order
    .map((lang) => {
      const list = BOOKS.filter((b) => b.lang === lang && !b.own);
      if (!list.length) return '';
      return `<div class="sec-title">${LANGS[lang].flag} ${esc(t('booksIn', { lang: t('lang_' + lang) }))}</div>
      <div class="books">${list.map(card)
        .join('')}</div>`;
    })
    .join('');
}

let R = null; // the open book

const wordRe = /[\p{L}\p{M}\p{N}]+(?:[-’'][\p{L}\p{M}\p{N}]+)*/gu;
function sentHTML(text, lang) {
  if (NOSPACE.has(lang)) return [...text].map((ch) => (/\p{L}/u.test(ch) ? `<span class="w" data-w="${esc(ch)}">${esc(ch)}</span>` : esc(ch))).join('');
  return wrapWords(text);
}

export function openBook(id, native) {
  const my = S.getState().mine?.[id];
  const b = my && !my.del ? mineBook(id, my) : BOOKS.find((x) => x.id === id);
  if (!b) return;
  R = { b, tr: trLang(b, native), native, parallel: false, sel: null, play: { on: false, i: savedPos(b.id), rate: Number(localStorage.getItem('la_book_rate')) || 1, run: 0 } };
  const el = document.createElement('div');
  el.id = 'reader';
  el.className = 'reader';
  document.body.append(el);
  document.body.classList.add('lsn-open');
  el.addEventListener('click', onClick);
  el.addEventListener('input', (e) => {
    if (e.target.id !== 'rpSeek') return;
    R.play.i = Number(e.target.value);
    if (R.play.on) {
      R.play.run++;
      stopSaying();
      R.play.on = true;
    }
    markPlaying('show');
  });
  el.addEventListener('change', (e) => {
    if (e.target.id === 'rpSeek' && R.play.on) playFrom(Number(e.target.value));
  });
  document.addEventListener('selectionchange', onSelect);
  paint();
  if (R.play.i > 0 && canSpeak(b.lang)) markPlaying('show');
}

function paint() {
  const { b, tr } = R;
  let i = 0;
  const paras = [[]];
  for (const s of b.s) {
    if (s === '¶') paras.push([]);
    else paras[paras.length - 1].push([i++, s]);
  }
  const ti = b.to.indexOf(tr) + 1;
  $('#reader').innerHTML = `
    <div class="rd-top">
      <button class="icon-btn" data-r="close" aria-label="${t('back')}">←</button>
      <div class="rd-title"><b>${esc(b.title)}</b><span class="muted small">${esc(subOf(b, tr))}</span></div>
      <button class="icon-btn ${R.parallel ? 'on' : ''}" data-r="parallel" aria-label="${t('showTranslation')}">文A</button>
    </div>
    ${b.to.length > 1 ? `<div class="seg rd-seg">${b.to.map((l) => `<button class="${l === tr ? 'on' : ''}" data-r="tr" data-lang="${l}">${LANGS[l].flag} ${LANGS[l].self}</button>`).join('')}</div>` : ''}
    <div class="rd-text" lang="${LANGS[b.lang].tts}">
      ${b.mine ? '' : `<div class="muted small rd-author">${esc(b.author)} · ${b.level}</div>`}
      ${paras
        .map(
          (p) =>
            `<p>${p
              .map(
                ([k, s]) =>
                  `<span class="sent" data-s="${k}">${sentHTML(s[0], b.lang)}</span>${R.parallel && s[ti] ? `<span class="par">${esc(s[ti])}</span>` : ' '}`,
              )
              .join('')}</p>`,
        )
        .join('')}
      ${canSpeak(b.lang) ? '<div class="rd-pad"></div>' : ''}
      <button class="primary wide rd-done" data-r="done">${S.getState().read[b.id] ? '✓ ' + t('readAgain') : t('finishReading')}</button>
      <p class="muted small center">${t('readHelp')}</p>
      ${b.mine ? `<button class="link wide rd-del" data-r="delmine">${t('delText')}</button>` : ''}
    </div>
    ${canSpeak(b.lang) ? playerHTML() : ''}
    <div class="rd-card" id="rdCard" hidden></div>
    <button class="sel-btn" id="selBtn" data-r="sel" hidden>${t('translateSel')}</button>`;
}

const sentences = () => R.b.s.filter((s) => s !== '¶');

// ---------- listening to the whole book ----------
// Sentence by sentence with the recorded voice; pause, go on, step back or forward, drag to any place.
// Where the listener stopped is kept for each book.
const POS = 'la_book_pos';
function savedPos(id) {
  try {
    return JSON.parse(localStorage.getItem(POS) || '{}')[id] || 0;
  } catch {
    return 0;
  }
}
function keepPos() {
  try {
    const all = JSON.parse(localStorage.getItem(POS) || '{}');
    all[R.b.id] = R.play.i;
    localStorage.setItem(POS, JSON.stringify(all));
  } catch {}
}
const ICO = {
  play: '<svg viewBox="0 0 24 24" class="ic"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" class="ic"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
  back: '<svg viewBox="0 0 24 24" class="ic"><path d="M6 5h2.2v14H6zM19 5.5v13L9.5 12z" fill="currentColor"/></svg>',
  fwd: '<svg viewBox="0 0 24 24" class="ic"><path d="M15.8 5H18v14h-2.2zM5 5.5v13L14.5 12z" fill="currentColor"/></svg>',
};
function playerHTML() {
  const n = sentences().length;
  const { i, on, rate } = R.play;
  return `<div class="rd-player" id="rdPlayer">
    <div class="rp-row">
      <button class="rp-b" data-r="pprev" aria-label="${t('prevSent')}">${ICO.back}</button>
      <button class="rp-b rp-main" data-r="ptoggle" aria-label="${on ? t('pause') : t('listenBook')}">${on ? ICO.pause : ICO.play}</button>
      <button class="rp-b" data-r="pnext" aria-label="${t('nextSent')}">${ICO.fwd}</button>
      <div class="rp-mid">
        <input type="range" id="rpSeek" min="0" max="${n - 1}" value="${Math.min(i, n - 1)}" aria-label="${t('listenBook')}">
        <span class="rp-count" id="rpCount">${Math.min(i, n - 1) + 1} / ${n}</span>
      </div>
      <button class="rp-speed" data-r="pspeed" aria-label="${t('speed')}">${rate}×</button>
    </div>
  </div>`;
}
function markPlaying(scroll) {
  const n = sentences().length;
  R.play.i = Math.max(0, Math.min(R.play.i, n - 1));
  $$('.sent.reading').forEach((x) => x.classList.remove('reading'));
  const el = $(`.sent[data-s="${R.play.i}"]`);
  if (el && (R.play.on || scroll === 'show' || R.play.i > 0)) {
    el.classList.add('reading');
    if (scroll) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  const seek = $('#rpSeek');
  if (seek) seek.value = R.play.i;
  const c = $('#rpCount');
  if (c) c.textContent = `${R.play.i + 1} / ${n}`;
  const tg = $('[data-r="ptoggle"]');
  if (tg) {
    tg.innerHTML = R.play.on ? ICO.pause : ICO.play;
    tg.setAttribute('aria-label', R.play.on ? t('pause') : t('listenBook'));
  }
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = R.play.on ? 'playing' : 'paused';
  keepPos();
}
async function playFrom(i) {
  const list = sentences();
  const run = ++R.play.run;
  R.play.i = i;
  R.play.on = true;
  $('#rdCard').hidden = true;
  mediaKeys();
  const paraEnd = new Set();
  let k = -1;
  R.b.s.forEach((s) => (s === '¶' ? paraEnd.add(k) : k++));
  while (R && R.play.run === run && R.play.i < list.length) {
    markPlaying(true);
    preloadClips(list.slice(R.play.i + 1, R.play.i + 4).map((x) => x[0]), R.b.lang);
    const how = await sayAndWait(list[R.play.i][0], R.b.lang, R.play.rate);
    if (!R || R.play.run !== run) return;
    if (how === 'blocked' || how === 'stop') break;
    await new Promise((r) => setTimeout(r, paraEnd.has(R.play.i) ? 700 : 300));
    if (!R || R.play.run !== run) return;
    if (R.play.i >= list.length - 1) {
      R.play.on = false;
      R.play.i = 0;
      markPlaying(false);
      return;
    }
    R.play.i++;
  }
  if (R && R.play.run === run) {
    R.play.on = false;
    markPlaying(false);
  }
}
function pausePlay() {
  R.play.run++;
  R.play.on = false;
  stopSaying();
  markPlaying(false);
}
function stepPlay(d) {
  const n = sentences().length;
  const i = Math.max(0, Math.min(n - 1, R.play.i + d));
  if (R.play.on) return playFrom(i);
  R.play.i = i;
  markPlaying('show');
}
function mediaKeys() {
  if (!('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.metadata = new MediaMetadata({ title: R.b.title, artist: R.b.author, album: 'Bubu' });
    navigator.mediaSession.setActionHandler('play', () => R && playFrom(R.play.i));
    navigator.mediaSession.setActionHandler('pause', () => R && pausePlay());
    navigator.mediaSession.setActionHandler('previoustrack', () => R && stepPlay(-1));
    navigator.mediaSession.setActionHandler('nexttrack', () => R && stepPlay(1));
  } catch {}
}
function glossOf(word) {
  const g = R.b.gloss || {};
  const k = word.toLowerCase();
  const v = g[k] ?? g[k.replace(/ё/g, 'е')] ?? g[k.replace(/е/g, 'ё')];
  if (v === undefined) return '';
  return Array.isArray(v) ? v[Math.max(0, R.b.to.indexOf(R.tr))] : v;
}

function showCard(html) {
  const c = $('#rdCard');
  c.innerHTML = `<button class="icon-btn rd-x" data-r="cardclose">✕</button>${html}`;
  c.hidden = false;
}

function openWord(el) {
  $$('.sent.hl').forEach((x) => x.classList.remove('hl'));
  const sEl = el.closest('.sent');
  sEl.classList.add('hl');
  const si = Number(sEl.dataset.s);
  const s = sentences()[si];
  const word = el.dataset.w;
  const g = glossOf(word);
  const tl = translit(word, R.b.lang);
  const savedId = 'w' + hash(R.b.lang + ':' + word.toLowerCase());
  const saved = S.getState().saved[savedId] && !S.getState().saved[savedId].del;
  R.cur = { word, si, g, savedId };
  showCard(`
    <div class="rc-word"><b>${esc(word)}</b>${tl ? ` <i>${esc(tl)}</i>` : ''}
      ${canSpeak(R.b.lang) ? `<button class="say" data-say="${esc(word)}">${icon('speaker')}</button>` : ''}</div>
    <div class="rc-gloss" id="rcGloss">${g ? esc(g) : ''}</div>
    ${s[R.b.to.indexOf(R.tr) + 1] ? `<div class="rc-sent"><span class="muted small">${LANGS[R.tr].flag}</span> ${esc(s[R.b.to.indexOf(R.tr) + 1])}</div>` : `<button class="mini rc-tr" data-r="trsent">${icon('spark')} ${t('trSent')}</button>`}
    <div class="rc-btns">
      <button class="mini" data-r="save">${saved ? '★ ' + t('saved') : '☆ ' + t('saveWord')}</button>
      ${canSpeak(R.b.lang) ? `<button class="mini" data-r="saysent">${icon('speaker')} ${t('sentence')}</button><button class="mini" data-r="pfrom">${ICO.play} ${t('playFromHere')}</button>` : ''}
      <button class="mini" data-r="explain">${icon('spark')} ${t('explain')}</button>
    </div>
    <div id="rcAI"></div>`);
  if (S.getState().prefs.audio !== false) speak(word, R.b.lang);
  if (!g) aiBox($('#rcGloss'), { action: 'word', word, context: s[0], from: R.b.lang, to: R.native, native: R.native }, { onData: (d) => (R.cur.g = d.gloss) });
}

function onSelect() {
  if (!R) return;
  const sel = document.getSelection();
  const text = sel && !sel.isCollapsed ? sel.toString().trim() : '';
  const inside = text && $('.rd-text')?.contains(sel.anchorNode);
  const btn = $('#selBtn');
  if (!btn) return;
  btn.hidden = !inside || text.length < 2;
  R.sel = inside ? text : null;
}

function translateSelection() {
  const text = R.sel;
  if (!text) return;
  document.getSelection()?.removeAllRanges();
  $('#selBtn').hidden = true;
  const norm = (x) => x.replace(/\s+/g, ' ').trim();
  const hits = sentences().filter((s) => norm(text).includes(norm(s[0])) || norm(s[0]) === norm(text));
  const ti = R.b.to.indexOf(R.tr) + 1;
  if (hits.length && hits.every((s) => s[ti])) return showCard(`<div class="rc-sel">${esc(text)}</div><div class="rc-sent">${LANGS[R.tr].flag} ${esc(hits.map((s) => s[ti]).join(' '))}</div>`);
  showCard(`<div class="rc-sel">${esc(text)}</div><div id="rcAI"></div>`);
  aiBox($('#rcAI'), { action: 'sentence', text, from: R.b.lang, to: R.native, native: R.native });
}

function onClick(e) {
  const el = e.target.closest('[data-r], .w, [data-say]');
  if (!el) return;
  if (el.dataset.say) return speak(el.dataset.say, R.b.lang);
  if (el.classList.contains('w')) {
    if (!document.getSelection()?.isCollapsed) return;
    if (R.play.on) pausePlay();
    return openWord(el);
  }
  const a = el.dataset.r;
  if (a === 'close') return closeBook();
  if (a === 'ptoggle') return R.play.on ? pausePlay() : playFrom(R.play.i);
  if (a === 'pprev') return stepPlay(-1);
  if (a === 'pnext') return stepPlay(1);
  if (a === 'pfrom') return playFrom(R.cur.si);
  if (a === 'pspeed') {
    const order = [1, 0.85, 0.7];
    R.play.rate = order[(order.indexOf(R.play.rate) + 1) % order.length];
    localStorage.setItem('la_book_rate', String(R.play.rate));
    el.textContent = R.play.rate + '×';
    if (R.play.on) playFrom(R.play.i);
    return;
  }
  if (a === 'parallel') {
    R.parallel = !R.parallel;
    paint();
    return markPlaying(R.play.on ? false : null);
  }
  if (a === 'tr') {
    R.tr = el.dataset.lang;
    paint();
    return markPlaying(R.play.on ? false : null);
  }
  if (a === 'cardclose') {
    $('#rdCard').hidden = true;
    $$('.sent.hl').forEach((x) => x.classList.remove('hl'));
    return;
  }
  if (a === 'sel') return translateSelection();
  if (a === 'delmine') {
    // the first tap asks, the second one deletes
    if (!el.dataset.sure) return void ((el.dataset.sure = 1), (el.textContent = t('delSure')));
    const id = R.b.id;
    S.update((s) => (s.mine[id] = { title: '', lang: R.b.lang, to: R.b.to[0], s: [], at: Date.now(), del: 1 }));
    const cb = R.onDone;
    closeBook();
    return cb?.(null);
  }
  if (a === 'trsent') return aiBox($('#rcAI'), { action: 'sentence', text: sentences()[R.cur.si][0], from: R.b.lang, to: R.native, native: R.native });
  if (a === 'saysent') return speak(sentences()[R.cur.si][0], R.b.lang);
  if (a === 'explain') {
    const s = sentences()[R.cur.si];
    return aiBox($('#rcAI'), { action: 'explain', native: R.native, target: R.b.lang, task: 'reading', question: s[0], given: '', correct: s[R.b.to.indexOf(R.tr) + 1], ok: true, word: R.cur.word });
  }
  if (a === 'save') {
    const { word, g, savedId } = R.cur;
    const st = S.getState();
    const was = st.saved[savedId] && !st.saved[savedId].del;
    const key = `${R.b.lang}:${word.toLowerCase()}`;
    S.update((s) => {
      s.saved[savedId] = { text: word, tr: g || '', lang: R.b.lang, to: R.tr, book: R.b.id, at: Date.now(), del: was ? 1 : 0 };
      if (!was && g && !s.words[key]) s.words[key] = { s: 0, due: today(), tr: g, at: Date.now() };
    });
    el.textContent = was ? '☆ ' + t('saveWord') : '★ ' + t('saved');
    return;
  }
  if (a === 'done') {
    const first = !S.getState().read[R.b.id];
    S.update((s) => (s.read[R.b.id] = Date.now()));
    const res = first ? S.addXP(5) : null;
    const cb = R.onDone;
    closeBook();
    cb?.(res);
  }
}

export function closeBook() {
  if (R) R.play.run++;
  stopSaying();
  if ('mediaSession' in navigator) for (const k of ['play', 'pause', 'previoustrack', 'nexttrack']) try { navigator.mediaSession.setActionHandler(k, null); } catch {}
  document.removeEventListener('selectionchange', onSelect);
  $('#reader')?.remove();
  document.body.classList.remove('lsn-open');
  R = null;
}
export const onBookDone = (fn) => R && (R.onDone = fn);
