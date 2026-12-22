// AI tutor (Claude Haiku through the Supabase Edge Function "tutor"):
// word meanings, sentence translations, explanations of mistakes, and a chat about grammar.
// Every request: loading state, time limit (in store.js), a clear error and a Retry button.
import { $, esc, show, LANGS, speak, canSpeak } from './util.js';
import { icon, thinkBubu } from './art.js';
import { t } from './i18n.js';
import * as S from './store.js';

// Words in the language being learned can be heard: in Kazakh and Russian that is the Cyrillic,
// in Chinese and Japanese the CJK characters, otherwise the words the tutor puts in bold.
const CYR = /[\u0400-\u04FF]/;
const CJK = /[\u3040-\u30ff\u3400-\u9fff]/;
const isTarget = (s, lang, native) =>
  !/^\s*[-–]/.test(s) && (CJK.test(s) || /\p{L}{2}/u.test(s)) &&
  (lang === 'kk' || lang === 'ru' ? CYR.test(s) : lang === 'zh' || lang === 'ja' ? CJK.test(s) : !['ru', 'kk', 'zh', 'ja'].includes(native) || !/[^\x00-\u024f\s]/.test(s));
// every stretch of the learned language in a text, in order (for the Listen button)
export function targetBits(text, lang, native) {
  if (!lang) return [];
  if (lang === 'kk' || lang === 'ru') return (String(text).match(/[\u0400-\u04FF][\u0400-\u04FF\s,.!?'’«»-]*[\u0400-\u04FF!?.]/g) || []).map((x) => x.trim()).filter((x) => x.length > 1);
  if (lang === 'zh' || lang === 'ja') return String(text).match(/[\u3040-\u30ff\u3400-\u9fff。、！？]+/g) || [];
  return [...String(text).matchAll(/\*\*(.+?)\*\*/g)].map((m) => m[1]).filter((x) => isTarget(x, lang, native));
}
const sayBit = (x, lang) => `<button class="say-in" data-say="${esc(x)}" data-lang="${lang}">${esc(x)}${icon('speaker')}</button>`;
// Very small formatter: **bold**, `code`, line breaks and "• " / "- " lists; with `lang`, bold words of that language can be tapped to hear them.
export function fmt(text, lang = '', native = '') {
  const said = lang && canSpeak(lang);
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, (m, x) => (said && isTarget(x.replace(/&[a-z#0-9]+;/g, ''), lang, native) ? `<b>${sayBit(x.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'"), lang)}</b>` : `<b>${x}</b>`))
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .split('\n')
    .map((l) => (/^\s*[-•*]\s+/.test(l) ? `<div class="li">• ${l.replace(/^\s*[-•*]\s+/, '')}</div>` : l ? `<p>${l}</p>` : ''))
    .join('');
}

export function errText(e) {
  if (e.code === 'local') return t('aiLocal');
  if (e.code === 'offline') return t('aiOffline');
  if (e.code === 'timeout') return t('aiTimeout');
  if (e.message === 'signed-out') return t('signedOut');
  return t('aiError') + (e.message ? ` (${e.message})` : '');
}

const listenBtn = (text, lang, native) => {
  const bits = targetBits(text, lang, native);
  return bits.length && canSpeak(lang) ? `<button class="mini ai-listen" data-say="${esc(bits.join('. '))}" data-lang="${lang}">${icon('speaker')} ${t('listen')}</button>` : '';
};
function render(payload, data) {
  const lang = payload.target || payload.from;
  const nat = payload.native;
  if (payload.action === 'word') {
    return `<div class="ai-word">${data.read ? `<i>${esc(data.read)}</i> ` : ''}<b>${esc(data.gloss || '')}</b>${data.pos ? ` <span class="muted small">${esc(data.pos)}</span>` : ''}</div>${data.base ? `<div class="small muted">${t('baseForm')}: ${canSpeak(lang) ? sayBit(data.base, lang) : esc(data.base)}</div>` : ''}${data.note ? `<div class="small">${fmt(data.note, lang, nat)}</div>` : ''}`;
  }
  if (payload.action === 'sentence') return `<div class="ai-tr">${esc(show(data.translation || '', payload.to))}</div>${data.note ? `<div class="small">${fmt(data.note, lang, nat)}</div>` : ''}`;
  return `<div class="ai-text">${fmt(data.text || '', lang, nat)}</div>${listenBtn(data.text || '', lang, nat)}`;
}
// a tap on a word of the answer plays it, wherever the answer is shown
function hearTaps(el) {
  if (el.dataset.hear) return;
  el.dataset.hear = '1';
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-say]');
    if (!b || !el.contains(b)) return;
    e.stopPropagation();
    speak(b.dataset.say, b.dataset.lang);
  });
}

// Fill `el` with the AI's answer to `payload`. Returns the data (or null on failure).
export async function aiBox(el, payload, { onData } = {}) {
  el.innerHTML = `<div class="ai-wait">${thinkBubu('sm')} ${t('thinking')} <span class="dots"><i></i><i></i><i></i></span></div>`;
  try {
    const data = await S.askAI(payload);
    if (!el.isConnected) return null;
    el.innerHTML = render(payload, data);
    hearTaps(el);
    onData?.(data);
    return data;
  } catch (e) {
    if (!el.isConnected) return null;
    el.innerHTML = `<div class="ai-err">${esc(errText(e))}</div>${e.code === 'local' ? '' : `<button class="mini" data-retry>${icon('repeat')} ${t('retry')}</button>`}`;
    el.querySelector('[data-retry]')?.addEventListener('click', (ev) => {
      ev.stopPropagation();
      aiBox(el, payload, { onData });
    });
    return null;
  }
}

// ---------- Tutor chat ----------
const chat = { msgs: [], busy: false, pair: '' };

export function openTutor(native, target, seed = '', { send: autoSend = false } = {}) {
  const pair = `${native}>${target}`;
  if (chat.pair !== pair) {
    chat.msgs = [];
    chat.pair = pair;
  }
  chat.native = native;
  chat.target = target;
  $('#tutor')?.remove();
  const wrap = document.createElement('div');
  wrap.id = 'tutor';
  wrap.className = 'sheet-wrap';
  wrap.innerHTML = `<div class="sheet tall">
    <div class="sheet-head"><h2 class="h-ic">${icon('spark')} ${t('tutor')} ${LANGS[target].flag}</h2><button class="icon-btn" data-close aria-label="${t('close')}">${icon('x')}</button></div>
    <div class="chat" id="chatLog"></div>
    <div class="chips" id="chips">${[t('chip1'), t('chip2'), t('chip3')].map((c) => `<button class="chip" data-chip="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <form class="chat-in" id="chatForm"><textarea id="chatText" rows="1" placeholder="${esc(t('askPlaceholder'))}"></textarea><button class="send" aria-label="${t('send')}">↑</button></form>
  </div>`;
  document.body.append(wrap);
  document.body.classList.add('sheet-open');
  const closeIt = () => {
    wrap.remove();
    document.body.classList.remove('sheet-open');
  };
  wrap.addEventListener('click', (e) => {
    if (e.target === wrap || e.target.closest('[data-close]')) closeIt();
    const chip = e.target.closest('[data-chip]');
    if (chip) {
      $('#chatText').value = chip.dataset.chip;
      fit();
      $('#chatText').focus();
    }
    if (e.target.closest('[data-cretry]')) send(native, target, null);
    const say = e.target.closest('[data-say]');
    if (say) speak(say.dataset.say, say.dataset.lang);
  });
  const ta = $('#chatText');
  // The box grows with the text (also text put in by a chip), up to 40% of the screen, then scrolls.
  function fit() {
    ta.style.height = 'auto';
    const max = Math.max(96, Math.round(innerHeight * 0.4));
    ta.style.height = Math.min(max, ta.scrollHeight + 2) + 'px';
    ta.style.overflowY = ta.scrollHeight + 2 > max ? 'auto' : 'hidden';
  }
  ta.addEventListener('input', fit);
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      $('#chatForm').requestSubmit();
    }
  });
  $('#chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = ta.value.trim();
    if (!text || chat.busy) return;
    ta.value = '';
    fit();
    send(native, target, text);
  });
  if (seed && autoSend && !chat.busy) {
    chat.msgs = [];
    paintChat();
    send(native, target, seed);
  } else {
    if (seed) ta.value = seed;
    paintChat();
  }
}

function paintChat() {
  const log = $('#chatLog');
  if (!log) return;
  $('#chips').hidden = chat.msgs.length > 0;
  log.innerHTML =
    (chat.msgs.length ? '' : `<div class="chat-hello">${esc(t('tutorHello'))}</div>`) +
    chat.msgs
      .map((m) =>
        m.role === 'user'
          ? `<div class="msg me">${esc(m.text)}</div>`
          : m.error
            ? `<div class="msg ai err">${esc(m.text)} <button class="mini" data-cretry>${icon('repeat')} ${t('retry')}</button></div>`
            : `<div class="msg ai">${fmt(m.text, chat.target, chat.native)}${listenBtn(m.text, chat.target, chat.native)}</div>`,
      )
      .join('') +
    (chat.busy ? `<div class="msg ai"><span class="dots"><i></i><i></i><i></i></span></div>` : '');
  log.scrollTop = log.scrollHeight;
}

async function send(native, target, text) {
  chat.msgs = chat.msgs.filter((m) => !m.error);
  if (text) chat.msgs.push({ role: 'user', text });
  chat.busy = true;
  paintChat();
  try {
    const data = await S.askAI({ action: 'chat', native, target, messages: chat.msgs.slice(-8).map(({ role, text }) => ({ role, text })) }, { cache: false });
    chat.msgs.push({ role: 'assistant', text: data.text || '' });
  } catch (e) {
    chat.msgs.push({ role: 'assistant', error: true, text: errText(e) });
  } finally {
    chat.busy = false;
    paintChat();
  }
}
