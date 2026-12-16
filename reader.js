// Reading: short books. Tap a word for its meaning, tap a sentence number or select text for a
// translation, save words to practise later.
import { icon } from './art.js';
import { $, $$, esc, wrapWords, show, speak, canSpeak, translit, today, LANGS, NOSPACE, hash } from './util.js';
import { t } from './i18n.js';
import * as S from './store.js';
import { BOOKS } from './books.js';
import { aiBox } from './ai.js';

const subOf = (b, lang) => (Array.isArray(b.sub) ? b.sub[Math.max(0, b.to.indexOf(lang))] : b.sub);
const trLang = (b, native) => (b.to.includes(native) ? native : b.to.includes('en') ? 'en' : b.to[0]);

export function libraryHTML(target, native) {
  const st = S.getState();
  const order = [target, ...['kk', 'ru', 'es', 'en'].filter((l) => l !== target)];
  return order
    .map((lang) => {
      const list = BOOKS.filter((b) => b.lang === lang);
      if (!list.length) return '';
      return `<div class="sec-title">${LANGS[lang].flag} ${esc(t('booksIn', { lang: t('lang_' + lang) }))}</div>
      <div class="books">${list
        .map(
          (b) => `<button class="book" data-book="${b.id}">
            <span class="lvl">${b.level}</span>
            <b>${esc(b.title)}</b>
            <span class="muted small">${esc(subOf(b, trLang(b, native)))}</span>
            <span class="muted tiny bk-author">${esc(b.author)}</span>
            <span class="bk-foot"><span class="bk-flags">${b.to.map((l) => LANGS[l].flag).join('')}</span>${st.read[b.id] ? `<span class="bk-done">${icon('check')}</span>` : ''}</span>
          </button>`,
        )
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
  const b = BOOKS.find((x) => x.id === id);
  if (!b) return;
  R = { b, tr: trLang(b, native), native, parallel: false, sel: null };
  const el = document.createElement('div');
  el.id = 'reader';
  el.className = 'reader';
  document.body.append(el);
  document.body.classList.add('lsn-open');
  el.addEventListener('click', onClick);
  document.addEventListener('selectionchange', onSelect);
  paint();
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
      <div class="muted small rd-author">${esc(b.author)} · ${b.level}</div>
      ${paras
        .map(
          (p) =>
            `<p>${p
              .map(
                ([k, s]) =>
                  `<span class="sent" data-s="${k}">${sentHTML(s[0], b.lang)}</span>${R.parallel ? `<span class="par">${esc(s[ti])}</span>` : ' '}`,
              )
              .join('')}</p>`,
        )
        .join('')}
      <button class="primary wide rd-done" data-r="done">${S.getState().read[b.id] ? '✓ ' + t('readAgain') : t('finishReading')}</button>
      <p class="muted small center">${t('readHelp')}</p>
    </div>
    <div class="rd-card" id="rdCard" hidden></div>
    <button class="sel-btn" id="selBtn" data-r="sel" hidden>${t('translateSel')}</button>`;
}

const sentences = () => R.b.s.filter((s) => s !== '¶');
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
    <div class="rc-sent"><span class="muted small">${LANGS[R.tr].flag}</span> ${esc(s[R.b.to.indexOf(R.tr) + 1])}</div>
    <div class="rc-btns">
      <button class="mini" data-r="save">${saved ? '★ ' + t('saved') : '☆ ' + t('saveWord')}</button>
      ${canSpeak(R.b.lang) ? `<button class="mini" data-r="saysent">${icon('speaker')} ${t('sentence')}</button>` : ''}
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
  if (hits.length) return showCard(`<div class="rc-sel">${esc(text)}</div><div class="rc-sent">${LANGS[R.tr].flag} ${esc(hits.map((s) => s[ti]).join(' '))}</div>`);
  showCard(`<div class="rc-sel">${esc(text)}</div><div id="rcAI"></div>`);
  aiBox($('#rcAI'), { action: 'sentence', text, from: R.b.lang, to: R.native, native: R.native });
}

function onClick(e) {
  const el = e.target.closest('[data-r], .w, [data-say]');
  if (!el) return;
  if (el.dataset.say) return speak(el.dataset.say, R.b.lang);
  if (el.classList.contains('w')) {
    if (!document.getSelection()?.isCollapsed) return;
    return openWord(el);
  }
  const a = el.dataset.r;
  if (a === 'close') return closeBook();
  if (a === 'parallel') {
    R.parallel = !R.parallel;
    return paint();
  }
  if (a === 'tr') {
    R.tr = el.dataset.lang;
    return paint();
  }
  if (a === 'cardclose') {
    $('#rdCard').hidden = true;
    $$('.sent.hl').forEach((x) => x.classList.remove('hl'));
    return;
  }
  if (a === 'sel') return translateSelection();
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
  speechSynthesis?.cancel?.();
  document.removeEventListener('selectionchange', onSelect);
  $('#reader')?.remove();
  document.body.classList.remove('lsn-open');
  R = null;
}
export const onBookDone = (fn) => R && (R.onDone = fn);
