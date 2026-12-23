// App shell: sign-in, first-run setup (languages, level), the four tabs and the result screens.
import FACTS from './facts.js';
import { $, $$, esc, today, addDays, LANGS, LANG_IDS, show, main, speak, canSpeak, translit, toast } from './util.js';
import { t, setLang, uiLang } from './i18n.js';
import * as S from './store.js';
import { buildCourse, nextLesson, isDone, unlocked, lessonKey, lastDone, withSessions, enFieldsFor, pickedFields } from './course.js';
import { EN_FIELD_ICONS } from './course/en-index.js';
import { emo, icon, bubu, cat, catFor, horse, yurt, fire, lookOfDay, lookKeys } from './art.js';
import { play, lessonItems, practiceItems, placementQuestion } from './lesson.js';
import { tapEffects } from './fx.js';
import { libraryHTML, openBook, onBookDone, saveMine, MINE_MAX } from './reader.js';
import { openTutor, fmt } from './ai.js';

const app = $('#app');
// scrollTo: 'cur' (the current lesson) or a position, used by the next render; scrollMem: each tab's position.
const ui = { tab: 'learn', auth: 'in', ob: null, wordsSeg: 'course', msg: '', busy: false, scrollTo: 'cur', scrollMem: {}, openUnits: new Set() };
const GOALS = [10, 20, 30, 50];

// ---------- theme ----------
const isDark = () => {
  const th = S.getState().prefs.theme || 'auto';
  return th === 'dark' || (th === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
};
function applyTheme() {
  const th = S.getState().prefs.theme || localStorage.getItem('la_theme') || 'auto';
  if (th === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.dataset.theme = th;
  localStorage.setItem('la_theme', th);
  const dark = th === 'dark' || (th === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  $('meta[name=theme-color]')?.setAttribute('content', dark ? '#131f24' : '#ffffff');
}

// ---------- helpers ----------
const prefs = () => S.getState().prefs;
// the picked English profiles; a choice saved before a profile existed gets it added once (version 2: Writing, 3: News & law)
const EN_FIELDS_V = 3;
const enF = () => {
  const p = prefs();
  const v = p.enFieldsV || 1;
  if (!p.enFields?.length || v >= EN_FIELDS_V) return p.enFields;
  return [...new Set([...p.enFields, ...(v < 2 ? ['writing'] : []), 'news'])];
};
const course = () => {
  document.documentElement.dataset.target = prefs().target;
  return withSessions(buildCourse(prefs().native, prefs().target, enF()), sessMin());
};
// lesson length in minutes (setting); 3 by default, like a short Duolingo lesson
const SESS = [2, 3, 5];
const sessMin = () => prefs().sessMin || 3;
const goal = () => prefs().goal || 20;
const pairKey = () => `${prefs().native}>${prefs().target}`;

function syncLine() {
  const st = S.getStatus();
  if (!st.cloud) return `<span class="muted">${icon('flask')} ${t('localMode')}</span>`;
  if (st.error) return `<button class="sync-pill err" data-act="sync">${icon('warn')} ${t('syncError')} · ${t('retry')}</button>`;
  if (!st.online || st.netFail) return `<button class="sync-pill off" data-act="sync">⏳ ${t('syncWaiting')} · ${t('retry')}</button>`;
  if (st.syncing || st.pending) return `<span class="muted">⏳ ${t('syncSaving')}</span>`;
  return `<span class="muted">${icon('cloud')} ${t('syncOk')}</span>`;
}
const pendingMark = () => {
  const st = S.getStatus();
  return st.cloud && (st.pending || st.netFail || !st.online) ? '<span class="pend" title="⏳">⏳</span>' : '';
};

function weekHTML() {
  const st = S.getState();
  const days = [...Array(7)].map((_, i) => addDays(today(), i - 6));
  return `<div class="week">${days
    .map((d) => {
      const on = (st.days[d]?.xp || 0) > 0;
      const fr = st.frozen[d];
      const wd = new Date(d + 'T12:00').toLocaleDateString(uiLang(), { weekday: 'narrow' });
      return `<div class="wd ${on ? 'on' : fr ? 'fr' : ''} ${d === today() ? 'today' : ''}"><span>${on ? fire() : fr ? icon('snow') : ''}</span><small>${esc(wd)}</small></div>`;
    })
    .join('')}</div>`;
}

// ---------- auth ----------
function authHTML() {
  const m = ui.auth;
  const langSel = `<select class="pill-select" data-act="uilang">${LANG_IDS.map((l) => `<option value="${l}" ${l === uiLang() ? 'selected' : ''}>${LANGS[l].self}</option>`).join('')}</select>`;
  const fields =
    m === 'forgot'
      ? `<label>${t('email')}<input name="email" type="email" autocomplete="email" required></label>`
      : m === 'reset'
        ? `<label>${t('newPassword')}<input name="password" type="password" autocomplete="new-password" minlength="6" required></label>`
        : `${m === 'up' ? `<label>${t('name')}<input name="name" type="text" autocomplete="nickname" maxlength="40" required></label>` : ''}
           <label>${t('email')}<input name="email" type="email" autocomplete="email" required></label>
           <label>${t('password')}<input name="password" type="password" autocomplete="${m === 'up' ? 'new-password' : 'current-password'}" minlength="6" required></label>`;
  const title = { in: t('signIn'), up: t('signUp'), forgot: t('forgotTitle'), reset: t('newPassword') }[m];
  const btn = { in: t('signIn'), up: t('createAccount'), forgot: t('sendLink'), reset: t('savePassword') }[m];
  return `<div class="auth">
    <div class="auth-lang">${langSel}</div>
    <img class="wordmark" src="art/wordmark.webp" alt="Bubu">
    <p class="muted center">${t('tagline')}</p>
    <div class="flags">${LANG_IDS.map((l) => LANGS[l].flag).join(' ')}</div>
    <form class="card form" id="authForm"><div class="form-cat">${cat('calico', 'loaf')}</div>
      <h2>${title}</h2>
      ${fields}
      ${ui.msg ? `<div class="${ui.msgOk ? 'okmsg' : 'error'}">${esc(ui.msg)}</div>` : ''}
      <button class="primary" ${ui.busy ? 'disabled' : ''}>${ui.busy ? '…' : btn}</button>
      ${m === 'in' ? `<button type="button" class="link" data-act="auth" data-m="forgot">${t('forgot')}</button>` : ''}
    </form>
    ${m === 'in' ? `<button class="link strong" data-act="auth" data-m="up">${t('noAccount')}</button>` : `<button class="link strong" data-act="auth" data-m="in">${t('haveAccount')}</button>`}
    ${S.CLOUD ? '' : `<p class="muted small center">${icon('flask')} ${t('localMode')}</p>`}
  </div>`;
}

function authError(e) {
  const m = `${e.code || ''} ${e.message || ''}`;
  if (/no-account|wrong|invalid login|invalid_credentials/i.test(m)) return t('errWrong');
  if (/exists|already registered|already been registered/i.test(m)) return t('errExists');
  if (/email not confirmed/i.test(m)) return t('errConfirm');
  if (/password/i.test(m) && /6|short|weak/i.test(m)) return t('errShort');
  if (/rate limit|too many/i.test(m)) return t('errRate');
  if (S.isNetErr(e)) return t('errNet');
  return e.message || String(e);
}

async function submitAuth(form) {
  const f = Object.fromEntries(new FormData(form));
  ui.busy = true;
  ui.msg = '';
  render();
  try {
    if (ui.auth === 'in') await S.signIn(f.email, f.password);
    else if (ui.auth === 'up') {
      const r = await S.signUp(f.name, f.email, f.password);
      if (r.confirm) {
        ui.auth = 'in';
        ui.msg = t('checkEmail');
        ui.msgOk = true;
        return;
      }
    } else if (ui.auth === 'forgot') {
      await S.sendReset(f.email);
      ui.msg = t('resetSent');
      ui.msgOk = true;
      return;
    } else if (ui.auth === 'reset') {
      await S.setPassword(f.password);
      ui.recovery = false;
      toast(t('passwordSaved'));
    }
    ui.msg = '';
    afterLogin();
  } catch (e) {
    ui.msg = e.code === 'local' ? t('aiLocal') : authError(e);
    ui.msgOk = false;
  } finally {
    ui.busy = false;
    render();
  }
}

// After signing in again (or on a new phone) this phone has no progress yet: first the saved progress is
// downloaded (at most 10 s), and only someone with nothing saved gets the start questions.
async function afterLogin() {
  const first = S.startSync();
  if (S.CLOUD && !prefs().target) {
    ui.loadingProgress = true;
    render();
    await Promise.race([first, new Promise((r) => setTimeout(r, 10000))]);
    ui.loadingProgress = false;
  }
  const p = prefs();
  if (p.native) setLang(p.native);
  else S.setPrefs({ native: uiLang(), goal: 20, audio: true });
  applyTheme();
  S.refreshReminders(prefs().native || uiLang());
  ui.tab = 'learn';
  ui.scrollTo = 'cur';
  if (!prefs().target || !S.getState().courses[pairKey()]) ui.ob = { step: prefs().target ? 'level' : 'native', fresh: !prefs().target };
  render();
}

// ---------- onboarding ----------
function obHTML() {
  const o = ui.ob;
  const p = prefs();
  const head = (title, back) => `<div class="ob-top">${back ? `<button class="icon-btn" data-act="obback">←</button>` : '<span></span>'}<div class="dots-step">${['native', 'target', 'level', 'goal'].map((s) => `<i class="${s === o.step ? 'on' : ''}"></i>`).join('')}</div><span></span></div><h1 class="ob-h">${title}</h1>`;
  if (o.step === 'native')
    return `<div class="ob">${head(t('iSpeak'), false)}<div class="lang-grid">${LANG_IDS.map((l) => `<button class="lang ${p.native === l ? 'on' : ''}" data-act="native" data-l="${l}"><span class="flag">${LANGS[l].flag}</span><b>${LANGS[l].self}</b></button>`).join('')}</div></div>`;
  if (o.step === 'target')
    return `<div class="ob">${head(t('iLearn'), o.fresh)}<div class="lang-grid">${LANG_IDS.filter((l) => l !== p.native && (l !== 'en' || enFieldsFor(p.native).length))
      .map((l) => `<button class="lang" data-act="target" data-l="${l}"><span class="flag">${LANGS[l].flag}</span><b>${esc(t('lang_' + l))}</b>${l === 'kk' || l === 'ru' || l === 'en' ? `<span class="star">★ ${t('fullCourse')}</span>` : ''}</button>`)
      .join('')}</div>${enOffers() ? `<div class="list">${enOffers()}</div>` : ''}${o.fresh ? '' : `<button class="link center-block" data-act="obcancel">${t('cancel')}</button>`}</div>`;
  if (o.step === 'fields') {
    const sel = o.sel || new Set(pickedFields(p.native, enF()));
    o.sel = sel;
    return `<div class="ob">${head(t('enFieldsQ'), !o.edit)}<p class="muted">${t('enFieldsSub')}</p>
      <div class="fields">${enFieldsFor(p.native)
        .map((f) => `<button class="choice field ${sel.has(f) ? 'on' : ''}" data-act="fieldtog" data-v="${f}"><span class="ic">${emo(EN_FIELD_ICONS[f])}</span><span><b>${t('f_' + f)}</b><small>${t('f_' + f + '_d')}</small></span><span class="tick">${sel.has(f) ? '✓' : ''}</span></button>`)
        .join('')}</div>
      <button class="primary wide" data-act="fieldsok" ${sel.size ? '' : 'disabled'}>${o.edit ? t('save') : t('continue')}</button>
      ${o.fresh ? '' : `<button class="link center-block" data-act="obcancel">${t('cancel')}</button>`}</div>`;
  }
  if (o.step === 'level') {
    const L = t('lang_' + p.target);
    return `<div class="ob">${head(t('yourLevel', { lang: L }), true)}
      <button class="choice" data-act="level" data-v="new"><span class="ic">${icon('sprout')}</span><span><b>${t('levelNew', { lang: L })}</b><small>${t('levelNewSub')}</small></span></button>
      <button class="choice" data-act="level" data-v="test"><span class="ic">${icon('target')}</span><span><b>${t('levelTest', { lang: L })}</b><small>${t('levelTestSub')}</small></span></button>
      ${o.fresh ? '' : `<button class="link center-block" data-act="obcancel">${t('cancel')}</button>`}</div>`;
  }
  if (o.step === 'goal')
    return `<div class="ob">${head(t('dailyGoal'), true)}<div class="goals">${GOALS.map((g, i) => `<button class="choice ${goal() === g ? 'on' : ''}" data-act="goal" data-v="${g}"><span><b>${t('goal' + i)}</b><small>${t('xpDay', { n: g })}</small></span></button>`).join('')}</div>
      <button class="primary wide" data-act="obstart">${t('start')}</button></div>`;
  if (o.step === 'placed') {
    const u = course().units.find((x) => x.id === o.placed);
    return `<div class="ob center"><div class="hero">${bubu(o.placed ? 'cheer' : 'wave')}${cat(catFor(o.placed || 'start'), 'loaf', 'hero-cat')}</div>
      ${u ? `<div class="lvl-chip">${esc(t('placedLevel', { lvl: t('lvl' + u.level) }))}</div>` : ''}
      <h1 class="ob-h">${o.placed && u ? t('placedAt', { n: u.n }) : t('placedStart')}</h1>
      <p class="muted">${u ? `${emo(u.icon, 'inl')} ${esc(u.title)}` : ''}</p>
      ${o.known ? `<p class="muted small">${esc(t('knownWords', { n: o.known }))}</p>` : ''}
      <button class="primary wide" data-act="obfinish">${t('continue')}</button></div>`;
  }
  return '';
}

function startCourse(level) {
  const c = course();
  if (level === 'new') {
    S.update((s) => (s.courses[c.key] = { placed: null, at: Date.now() }));
    ui.ob = ui.ob.fresh ? { ...ui.ob, step: 'goal' } : null;
    return render();
  }
  // Level test. It starts at the easiest unit and climbs while the answers are right (faster after a few right
  // answers in a row). After a mistake it goes back to the first unit not yet checked (so a jump never skips a
  // unit the learner doesn't know) and asks again one step at a time; two mistakes among the last four
  // answers end the test, and the learner starts at the easiest unit where they went wrong.
  const units = c.units.filter((u) => u.lessons.some((l) => !l.alpha));
  const used = new Set();
  let p = 0;
  let lastOk = -1;
  let streak = 0;
  let asked = 0;
  let recent = [];
  let placedIdx = null;
  const MAX = 45;
  const ask = () => {
    const u = units[p];
    const q = placementQuestion(c, u, asked++, used);
    return q && { ...q, prog: p / units.length, lvl: t('lvl' + u.level) };
  };
  play({
    course: c,
    items: [ask()],
    kind: 'placement',
    onAnswer: (ex, ok) => {
      recent = [...recent, { ok, p }].slice(-4);
      if (ok) {
        lastOk = Math.max(lastOk, p);
        streak++;
        p += streak >= 4 ? 3 : streak >= 2 ? 2 : 1;
        if (p >= units.length) {
          placedIdx = units.length - 1;
          return 'stop';
        }
      } else {
        streak = 0;
        const bad = recent.filter((x) => !x.ok);
        if (bad.length >= 2) {
          placedIdx = Math.max(lastOk + 1, Math.min(...bad.map((x) => x.p)));
          return 'stop';
        }
        p = Math.min(p, lastOk + 1);
      }
      if (asked >= MAX) {
        placedIdx = p;
        return 'stop';
      }
      return [ask()];
    },
    onExit: (r) => {
      if (!r.done) return render();
      const placed = units[placedIdx ?? p]?.id || units[0].id;
      const startIdx = c.units.findIndex((u) => u.id === placed);
      const first = startIdx <= c.units.findIndex((u) => u.id === units[0].id);
      let known = 0;
      S.update((s) => {
        s.courses[c.key] = { placed: first ? null : placed, at: Date.now() };
        if (first) return;
        let k = 0;
        c.units.slice(0, startIdx).forEach((u) =>
          u.lessons.forEach((l) => {
            const key = lessonKey(c, l);
            if (!s.done[key]) s.done[key] = { n: 1, best: 0, at: Date.now(), t: 1 };
            if (l.alpha) return;
            // words of the units passed go into "My words" and come back for review over the next weeks
            l.words.forEach((w) => {
              known++;
              const wk = `${c.target}:${main(w.t)}`;
              if (!s.words[wk]) s.words[wk] = { s: 2, due: addDays(today(), 2 + (k++ % 21)), tr: w.n, at: Date.now(), miss: 0 };
            });
          }),
        );
      });
      ui.ob = { ...(ui.ob || {}), step: 'placed', placed: first ? null : placed, known };
      render();
    },
  });
}

// ---------- tabs ----------
function headerHTML() {
  const p = prefs();
  const xp = S.xpOn(today());
  const pct = Math.min(100, (xp / goal()) * 100);
  return `<header class="top">
    <img class="top-logo" src="art/logo.webp" alt="Bubu">
    <button class="course-btn" data-act="courses" aria-label="${t('course')}">${LANGS[p.target].flag}<b>${p.target.toUpperCase()}</b><svg class="caret" viewBox="0 0 12 12"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <div class="stats">
      <span class="stat ${xp > 0 ? 'lit' : ''}" title="${t('streak')}">${fire(xp > 0)} ${S.streak()}</span>
      <button class="stat goal-stat ${xp >= goal() ? 'met' : ''}" data-act="stats" aria-label="${t('todayGoal')}"><i class="ring" style="--p:${pct}"></i>${xp}/${goal()}</button>
      ${pendingMark()}
    </div>
    <div class="top-r"><button class="icon-btn sm" data-act="flip-theme" aria-label="${t('theme')}">${icon(isDark() ? 'sun' : 'moon')}</button><button class="ai-pill" data-act="tutor">${icon('spark')} AI</button></div>
  </header>`;
}

// "Did you know?" — a fact about Kazakhstan in the learner's language (English for languages without a version).
// Each finished lesson moves to the next fact; a tap shows the next one too.
const factLang = () => (['kk', 'ru', 'en', 'zh'].includes(prefs().native) ? prefs().native : 'en');
const factNo = () => Number(localStorage.getItem('la_fact') || 0) % (FACTS.length || 1);
const nextFact = () => localStorage.setItem('la_fact', String(factNo() + 1));
// Evening, a streak, and nothing done today: an angry (but cute) Bubu says the streak burns out at midnight.
function streakWarnHTML() {
  const n = S.streak();
  if (!n || S.xpOn(today()) > 0 || new Date().getHours() < 18) return '';
  const L = t('angryMsgs').split('|');
  const msg = L[(Number(today().replace(/-/g, '')) + new Date().getHours()) % L.length].replaceAll('{n}', n);
  return `<div class="card angry-bubu"><img src="art/bubu-angry.webp" alt=""><span>${esc(msg)}</span></div>`;
}
function factHTML(cls = '') {
  const f = FACTS[factNo()];
  if (!f) return '';
  const inner = `<span class="fact-ic">${icon('bulb')}</span><span class="fact-tx"><small>${t('didYouKnow')}</small>${esc(f[factLang()] || f.en)}</span>`;
  if (cls) return `<div class="card fact ${cls}">${inner}</div>`;
  return `<button class="card fact" data-act="fact" aria-label="${t('didYouKnow')}">${inner}<span class="fact-nx" aria-hidden="true">›</span></button>`;
}

function learnHTML() {
  const c = course();
  const st = S.getState();
  const nx = nextLesson(st, c);
  const nu = nx && c.units.find((u) => u.id === nx.unit);
  const dueN = Object.entries(st.words).filter(([k, v]) => k.startsWith(c.target + ':') && v.tr && !v.del && v.due <= today()).length;
  const learnedN = Object.keys(st.words).filter((k) => k.startsWith(c.target + ':')).length;
  const last = lastDone(st, c);
  const KIND_IC = { phr: 'bubble', story: 'book', listen: 'ears', dict: 'pen', review: 'trophy' };
  return `
  <section class="card today"><div class="today-bubu">${bubu('wave', '', lookOfDay(prefs().target, 3))}</div>
    <div class="today-row">
      <div><div class="muted small">${t('today')}</div><b>${S.xpOn(today()) >= goal() ? '✓ ' + t('goalDone') : t('xpLeft', { n: Math.max(0, goal() - S.xpOn(today())) })}</b></div>
      ${weekHTML()}
    </div>
    ${nx ? `<button class="primary wide go" data-act="lesson" data-id="${nx.id}"><span>${t('continue')}</span><small>${esc(t('unitN', { n: nu.n }))} · ${esc(nx.title)}</small></button>` : `<div class="center muted">${icon('trophy')} ${t('courseDone')}</div>`}
    <div class="today-btns"><button class="secondary" data-act="practice" ${learnedN ? '' : 'disabled'}>${icon('repeat')} ${t('practice')}${dueN ? ` · ${t('dueN', { n: dueN })}` : ''}</button>
      <button class="secondary find-btn" data-act="find" aria-label="${esc(t('search'))}">${icon('search')}</button></div>
  </section>
  ${streakWarnHTML()}
  ${factHTML()}
  <div class="units">${c.units
    .map((u, i) => {
      const doneN = u.lessons.filter((l) => isDone(st, c, l)).length;
      const lvl = c.target !== 'en' && (i === 0 || c.units[i - 1].level !== u.level) ? `<div class="lvl-head"><span>${esc(t('lvl' + u.level))}</span></div>` : '';
      // Only the unit the learner is in is open; any other opens with a tap on its title.
      const here = nu && nu.id === u.id;
      const open = here || ui.openUnits.has(u.id);
      const complete = doneN === u.lessons.length;
      // Duolingo-like: a coloured banner, then round lessons on a winding path with a mascot beside it.
      const col = u.n % 6;
      const side = u.n % 2 ? 1 : -1;
      const pct = Math.round((doneN / u.lessons.length) * 100);
      const path = u.lessons
        .map((l, j) => {
          const d = isDone(st, c, l);
          const cur = nx && nx.id === l.id;
          const can = unlocked(st, c, l, last);
          const ic = d ? icon('check') : can || cur ? icon(KIND_IC[l.kind] || 'star') : icon('lock');
          const x = Math.round(Math.sin((j * Math.PI) / 4) * 62) * side;
          return `<div class="pnode" style="--x:${x}px">${cur ? `<span class="start-tip">${esc(t(doneN ? 'continue' : 'start'))}</span>` : ''}<button class="node ${l.kind ? 'k-' + l.kind : ''} ${d ? 'done' : ''} ${cur ? 'cur' : ''} ${can ? '' : 'locked'}" data-act="node" data-id="${l.id}" aria-label="${esc(l.title)}" style="--p:${pct}"><i class="dot">${ic}</i></button></div>`;
        })
        .join('');
      // a companion stands next to one lesson node (placePals() puts it there once the page is drawn)
      const pal = (row, what) => `<div class="pal" data-row="${Math.round(row)}">${what}</div>`;
      // Kazakh courses: the foal and yurts of the steppe walk the path with Bubu and the cats.
      const kz = c.target === 'kk';
      const other = kz ? [yurt(), horse('stand'), cat(catFor(u.id), u.n % 3 ? 'loaf' : 'sleep')][u.n % 3] : cat(catFor(u.id), u.n % 3 ? 'loaf' : 'sleep');
      const pals = here
        ? pal(1.2, bubu(doneN ? 'cheer' : 'wave', '', lookOfDay(prefs().target))) + (kz ? pal(3.3, yurt()) + pal(5.1, horse(doneN ? 'happy' : 'stand')) + pal(7.2, cat(catFor(u.id), 'stand')) : pal(5.1, cat(catFor(u.id), 'stand')))
        : pal(1.4, other) + (kz ? pal(5.2, u.n % 3 ? yurt() : horse('stand')) : '');
      return `${lvl}<section class="unit uc${col} ${complete ? 'complete' : ''} ${open ? 'open' : 'shut'} ${here ? 'here' : ''}" id="unit-${u.id}">
        <div class="u-banner">
          <button class="u-main" data-act="unit" data-u="${u.id}" aria-expanded="${open}">
            <span class="u-ic">${emo(u.icon)}</span>
            <span class="u-t"><small>${esc(u.level)} · ${esc(u.field ? t('f_' + u.field) : t('unitN', { n: u.n }))}</small><b>${esc(u.title)}</b>
            ${open ? '' : `<span class="u-bar"><i style="width:${pct}%"></i></span>`}</span>
          </button>
          ${u.tip ? `<button class="u-tips" data-act="tips" data-u="${u.id}" aria-label="${t('tips')}">${icon('book')}</button>` : ''}
        </div>
        ${open ? `<div class="path">${path}${pals}</div>` : ''}
      </section>`;
    })
    .join('')}
    ${c.target === 'en' ? '' : `<section class="unit soon"><div class="unit-head"><span class="u-ic">${icon('lock')}</span><div class="u-t"><small>${c.units.some((u) => u.level === 'B1') ? 'B2 · C1' : 'A2 – C1'}</small><b>${t('soonTitle')}</b></div></div>
      <p class="muted small">${t(c.units.some((u) => u.level === 'B1') ? 'soonText' : 'soonOther')}</p></section>`}
  </div>`;
}

const isHard = (v) => (v.miss || 0) > 0 && (v.s || 0) <= 3;
function wordsHTML() {
  const c = course();
  const st = S.getState();
  const pre = c.target + ':';
  const all = Object.entries(st.words).filter(([k, v]) => k.startsWith(pre) && v.tr && !v.del);
  const hard = all.filter(([, v]) => isHard(v));
  const savedN = Object.values(st.saved).filter((v) => !v.del).length;
  const segs = [['course', t('allWords'), all.length], ['hard', t('hardWords'), hard.length], ['saved', t('savedWords'), savedN]];
  const seg = `<div class="seg">${segs.map(([s, label, n]) => `<button class="${ui.wordsSeg === s ? 'on' : ''}" data-act="wseg" data-v="${s}">${label}${n ? ` <small>${n}</small>` : ''}</button>`).join('')}</div>`;
  if (ui.wordsSeg === 'saved') {
    const list = Object.entries(st.saved).filter(([, v]) => !v.del).sort((a, b) => b[1].at - a[1].at);
    return `${seg}${list.length ? `<div class="card list">${list.map(([id, v]) => `<div class="row"><button class="say" data-say="${esc(v.text)}" data-lang="${v.lang}">${LANGS[v.lang].flag}</button><div class="grow"><b>${esc(v.text)}</b><div class="muted small">${esc(v.tr || '—')}</div></div><button class="icon-btn sm" data-act="unsave" data-id="${id}" aria-label="${t('delete')}">✕</button></div>`).join('')}</div>` : `<div class="empty">${cat('grey', 'sleep')}<p>${t('noSaved')}</p></div>`}`;
  }
  const showHard = ui.wordsSeg === 'hard';
  const list = (showHard ? hard.sort((a, b) => (b[1].miss || 0) - (a[1].miss || 0)) : all.sort((a, b) => (b[1].at || 0) - (a[1].at || 0)));
  const top = showHard
    ? `<button class="primary wide" data-act="hard" ${hard.length ? '' : 'disabled'}>${icon('target')} ${t('testHard')}</button>`
    : `<p class="muted small center w-sum">${esc(t('wordsSummary', { n: all.length, h: hard.length }))}</p><button class="primary wide" data-act="practice" ${all.length ? '' : 'disabled'}>${icon('repeat')} ${t('practiceWords')}</button>`;
  return `${seg}${top}
    ${list.length ? `<div class="card list">${list
      .map(([k, v]) => {
        const w = k.slice(pre.length);
        const d = c.dict.get(w.toLowerCase());
        const read = d?.read || translit(w, c.target);
        return `<div class="row wrow">${canSpeak(c.target) ? `<button class="say" data-say="${esc(w)}" data-lang="${c.target}">${icon('speaker')}</button>` : ''}<div class="grow"><b class="w-t">${esc(show(w, c.target))}</b>${d?.mark && main(d.t).toLowerCase() === w.toLowerCase() ? `<span class="w-mark" title="${esc(t('mark_' + d.mark))}">${d.mark === 'pv' ? '🧩' : '📌'}</span>` : ''}${read ? `<span class="rd">${esc(read)}</span>` : ''}<span class="tr">${esc(d ? show(main(d.n), d.nl || c.native) : main(v.tr))}</span></div>${v.miss ? `<span class="miss" title="${t('hardWords')}">✕${v.miss}</span>` : ''}<span class="str" title="${t('strength')}">${[1, 2, 3, 4].map((i) => `<i class="${(v.s || 0) >= i + (i > 2 ? 1 : 0) ? 'on' : ''}"></i>`).join('')}</span></div>`;
      })
      .join('')}</div>` : `<div class="empty">${showHard ? cat('tabby', 'loaf') : cat('grey', 'sleep')}<p>${showHard ? t('noHard') : t('noWords')}</p></div>`}`;
}

// Daily reminder: a toggle, the hour, a test button, and a plain message when it cannot work here.
function remindHTML() {
  const r = S.remindPref();
  const st = ui.remind || {};
  const hours = Array.from({ length: 24 }, (_, h) => h);
  const row = `<div class="set-row"><span>${t('remind')}</span><span class="rm-ctl">${
    r.on ? `<select class="field sm" data-act="remindhour" aria-label="${t('remind')}">${hours.map((h) => `<option value="${h}" ${h === r.hour ? 'selected' : ''}>${String(h).padStart(2, '0')}:00</option>`).join('')}</select>` : ''
  }${st.busy ? '<span class="spin sm"></span>' : `<button class="toggle ${r.on ? 'on' : ''}" data-act="remind" aria-label="${t('remind')}"><i></i></button>`}</span></div>`;
  const note = st.msg ? `<div class="set-note ${st.err ? 'err' : ''}">${esc(st.msg)}${st.retry ? ` <button class="link" data-act="${st.retry}">${t('retry')}</button>` : ''}</div>` : '';
  const test = r.on && !st.busy ? `<div class="set-row sub"><span class="muted small">${t('remindAt', { h: String(r.hour).padStart(2, '0') + ':00' })}</span><button class="mini" data-act="remindtest">${icon('bell')} ${t('remindTest')}</button></div>` : '';
  const ios = !r.on && S.CLOUD && S.isIOS() && !S.isStandalone() ? `<div class="set-note">${t('remindIOS')}</div>` : '';
  return row + test + note + ios;
}
const remindMsg = (e) => ({ local: t('remindLocal'), ios: t('remindIOS'), unsupported: t('remindNo'), denied: t('remindDenied'), offline: t('aiOffline'), timeout: t('aiTimeout'), 'signed-out': t('signedOut') })[e?.code] || t('remindErr');
async function remindRun(fn, retry, ok) {
  ui.remind = { busy: true };
  render();
  try {
    await fn();
    ui.remind = ok ? { msg: ok } : {};
  } catch (e) {
    const net = ['offline', 'timeout'].includes(e?.code) || !e?.code;
    ui.remind = { msg: remindMsg(e), err: true, retry: net ? retry : '' };
  }
  render();
}

function meHTML() {
  const st = S.getState();
  const u = S.me();
  const p = prefs();
  const total = Object.values(st.days).reduce((a, d) => a + (d.xp || 0), 0);
  const lessons = Object.entries(st.done).filter(([k, v]) => k.startsWith(pairKey() + ':') && !v.t).length;
  const th = p.theme || 'auto';
  return `
  <section class="card profile"><div class="avatar">${esc((u.name || '?').slice(0, 1).toUpperCase())}</div><div class="grow"><b>${esc(u.name)}</b><div class="muted small">${esc(u.email)}</div></div><button class="mini" data-act="rename">${t('edit')}</button></section>
  <button class="grid4 g3 tiles-btn" data-act="stats" aria-label="${t('todayGoal')}">
    <span class="tile-stat"><b>${fire()} ${S.streak()}</b><small>${t('streak')}</small></span>
    <span class="tile-stat"><b>${icon('star')} ${total}</b><small>${t('totalXP')}</small></span>
    <span class="tile-stat"><b>${icon('book')} ${lessons}</b><small>${t('lessons')}</small></span>
  </button>
  <button class="card week-card" data-act="stats">${weekHTML()}</button>
  <section class="card set">
    <div class="set-row"><span>${t('mySpeak')}</span><select class="field sm" data-act="setnative">${LANG_IDS.map((l) => `<option value="${l}" ${l === p.native ? 'selected' : ''}>${LANGS[l].self}</option>`).join('')}</select></div>
    <div class="set-row"><span>${t('learning')}</span><button class="mini" data-act="courses">${LANGS[p.target].flag} ${esc(t('lang_' + p.target))} ▾</button></div>
    ${p.target === 'en' ? `<div class="set-row"><span>${t('enFieldsEdit')}</span><button class="mini" data-act="enfields">${pickedFields(p.native, enF()).map((f) => emo(EN_FIELD_ICONS[f], 'inl')).join(' ')}</button></div>` : `<div class="set-row"><span>${t('levelTestShort')}</span><button class="mini" data-act="retest">${icon('target')} ${t('takeAgain')}</button></div>`}
    <div class="set-row"><span>${t('restartFrom')}</span><button class="mini" data-act="restart">${icon('repeat')} ${t('choose')}</button></div>
    ${S.lastReset(course().key) ? `<div class="set-row"><span class="muted small">${esc(t('undoRestartSub', { d: dayName(S.lastReset(course().key).until) }))}</span><button class="mini" data-act="undorestart">${t('undoRestart')}</button></div>` : ''}
    <div class="set-row"><span>${t('lessonLen')}</span><div class="seg sm">${SESS.map((m) => `<button class="${m === sessMin() ? 'on' : ''}" data-act="sessmin" data-v="${m}">${t('minN', { n: m })}</button>`).join('')}</div></div>
    <div class="set-row"><span>${t('dailyGoal')}</span><select class="field sm" data-act="setgoal">${GOALS.map((g, i) => `<option value="${g}" ${g === goal() ? 'selected' : ''}>${t('goal' + i)} · ${g} XP</option>`).join('')}</select></div>
    ${p.target === 'ru' && (window.SpeechRecognition || window.webkitSpeechRecognition) ? `<div class="set-row"><span>${t('speakTasks')}</span><button class="toggle ${p.speakTasks !== false ? 'on' : ''}" data-act="speaktasks" aria-label="${t('speakTasks')}"><i></i></button></div>` : ''}
    ${remindHTML()}
    <div class="set-row"><span>${t('sound')}</span><button class="toggle ${p.audio !== false ? 'on' : ''}" data-act="audio" aria-label="${t('sound')}"><i></i></button></div>
    <div class="set-row"><span>${t('theme')}</span><div class="seg sm">${['auto', 'light', 'dark'].map((x) => `<button class="${th === x ? 'on' : ''}" data-act="theme" data-v="${x}">${t('theme_' + x)}</button>`).join('')}</div></div>
  </section>
  <section class="card set">
    <div class="set-row"><span>${syncLine()}</span></div>
    ${S.CLOUD ? `<div class="set-row"><button class="link" data-act="chpw">${t('changePassword')}</button></div>` : ''}
    <div class="set-row"><button class="link danger-text" data-act="signout">${t('signOut')}</button></div>
  </section>
  <p class="muted tiny center foot-note">Bubu · ${t('madeBy')} · <button class="link tiny" data-act="about">${t('about')}</button></p>`;
}

function tabsHTML() {
  const tabs = [
    ['learn', icon('home'), t('tabLearn')],
    ['read', icon('book'), t('tabRead')],
    ['words', icon('cards'), t('tabWords')],
    ['me', icon('user'), t('tabMe')],
  ];
  return `<nav class="tabbar">${tabs.map(([id, ic, label]) => `<button class="${ui.tab === id ? 'on' : ''}" data-act="tab" data-v="${id}"><span>${ic}</span><small>${esc(label)}</small></button>`).join('')}</nav>`;
}

// ---------- render ----------
function render() {
  document.body.classList.toggle('authbg', !S.me() || !!ui.ob || !!ui.loadingProgress);
  if (S.me() && ui.loadingProgress) {
    app.innerHTML = `<div class="auth loading-progress"><img class="wordmark" src="art/wordmark.webp" alt="Bubu"><div class="spin"></div><p class="muted center">${t('loadingProgress')}</p></div>`;
    return;
  }
  if (!S.me() || ui.recovery) {
    app.innerHTML = authHTML();
    return;
  }
  if (ui.ob) {
    app.innerHTML = obHTML();
    return;
  }
  const body = { learn: learnHTML, read: () => libraryHTML(prefs().target, prefs().native), words: wordsHTML, me: meHTML }[ui.tab]();
  const y = window.scrollY;
  app.innerHTML = `${headerHTML()}<main class="page">${body}</main>${ui.tab === 'learn' ? `<button class="go-cur" id="goCur" data-act="gocur" aria-label="${esc(t('backToLessons'))}"><svg viewBox="0 0 24 24" class="ic"><path d="M6 10l6 6 6-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${esc(t('backToLessons'))}</span></button>` : ''}${tabsHTML()}`;
  const to = ui.scrollTo;
  ui.scrollTo = null;
  if (to === 'cur' && ui.tab === 'learn') scrollToCurrent(false);
  else if (typeof to === 'number') window.scrollTo(0, to);
  else if (ui.keepScroll) {
    window.scrollTo(0, y);
    // after a lesson: if the next lesson is out of sight, bring it into view
    if (ui.followCur) scrollToCurrent(true, true);
  }
  ui.keepScroll = false;
  ui.followCur = false;
  requestAnimationFrame(updateGoCur);
  if (ui.tab === 'learn') placePals();
}

// Companions on the path: each stands beside its own node, on the side away from the zigzag.
// A short path has fewer nodes: a companion without a node is left out, so none spills into the next unit.
function placePals() {
  $$('.path').forEach((path) => {
    const nodes = [...path.querySelectorAll('.pnode')];
    let lastBottom = -1e9;
    path.querySelectorAll('.pal').forEach((p) => {
      const row = Number(p.dataset.row);
      const n = nodes[row];
      if (!n) return p.remove();
      const x = parseFloat(n.style.getPropertyValue('--x')) || 0;
      const right = x < 0 || (x === 0 && row % 2 === 1);
      p.classList.add(right ? 'r' : 'l');
      const top = Math.max(n.offsetTop + n.offsetHeight / 2 - p.offsetHeight / 2, lastBottom + 8);
      if (top + p.offsetHeight > path.offsetHeight) return p.remove();
      p.style.top = top + 'px';
      lastBottom = top + p.offsetHeight;
    });
  });
}

// A "back to my lessons" button shows when the current lesson is out of sight; its arrow points to it.
function updateGoCur() {
  const b = $('#goCur');
  if (!b) return;
  const n = $('.node.cur') || $('.unit.here');
  if (!n) return b.classList.remove('on');
  const r = n.getBoundingClientRect();
  const above = r.bottom < 70;
  const below = r.top > window.innerHeight - 90;
  b.classList.toggle('on', above || below);
  b.classList.toggle('up', above);
}
let goCurRaf = 0;
window.addEventListener('scroll', () => {
  cancelAnimationFrame(goCurRaf);
  goCurRaf = requestAnimationFrame(updateGoCur);
}, { passive: true });
window.addEventListener('resize', () => requestAnimationFrame(updateGoCur));

// The current lesson about a third of the way down the screen (below the header).
function scrollToCurrent(smooth, onlyIfHidden = false) {
  const n = $('.node.cur') || $('.unit.here');
  if (!n) return;
  const r = n.getBoundingClientRect();
  if (onlyIfHidden && r.top > 70 && r.bottom < window.innerHeight - 90) return;
  window.scrollTo({ top: Math.max(0, window.scrollY + r.top - window.innerHeight * 0.38), behavior: smooth ? 'smooth' : 'auto' });
}

// ---------- today's goal and the week, as statistics ----------
function statsSheet() {
  const st = S.getState();
  const xp = S.xpOn(today());
  const g = goal();
  const days = [...Array(7)].map((_, i) => addDays(today(), i - 6));
  const vals = days.map((d) => st.days[d]?.xp || 0);
  const top = Math.max(g, ...vals, 1);
  // the longest run of days in a row
  const act = Object.keys(st.days).filter((d) => (st.days[d]?.xp || 0) > 0 || st.frozen[d]).sort();
  let best = 0;
  let run = 0;
  let prev = '';
  for (const d of act) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  const total = Object.values(st.days).reduce((a, d) => a + (d.xp || 0), 0);
  const weekXp = vals.reduce((a, b) => a + b, 0);
  const weekLessons = days.reduce((a, d) => a + (st.days[d]?.n || 0), 0);
  const c = course();
  const known = Object.entries(st.words).filter(([k, v]) => k.startsWith(c.target + ':') && !v.del).length;
  const pct = Math.min(100, (xp / g) * 100);
  const bars = days
    .map((d, i) => {
      const h = Math.round((vals[i] / top) * 100);
      const wd = new Date(d + 'T12:00').toLocaleDateString(uiLang(), { weekday: 'short' });
      return `<div class="sb ${d === today() ? 'today' : ''} ${vals[i] >= g ? 'met' : ''}"><small>${vals[i] || ''}</small><i style="--h:${h}%"></i><span>${esc(wd)}</span></div>`;
    })
    .join('');
  sheet(`<div class="sheet-head"><h2>${t('todayGoal')}</h2><button class="icon-btn" data-close>✕</button></div>
    <div class="st-today"><div class="big-ring" style="--p:${pct}"><b>${xp}</b><small>/ ${g} XP</small></div>
      <p class="st-msg">${xp >= g ? `${icon('check')} ${esc(t('goalDone'))}` : esc(t('xpLeft', { n: g - xp }))}</p></div>
    <div class="st-goals">${GOALS.map((x, i) => `<button class="${x === g ? 'on' : ''}" data-act="pickgoal" data-v="${x}"><b>${x}</b><small>${esc(t('goal' + i))}</small></button>`).join('')}</div>
    <h3 class="st-h">${t('thisWeek')} · ${weekXp} XP</h3>
    <div class="st-bars" style="--goal:${Math.round((g / top) * 100)}%">${bars}</div>
    <div class="st-tiles">
      <div><span class="fire-ic">${fire(S.streak() > 0)}</span><b>${S.streak()}</b><small>${t('streak')}</small></div>
      <div>${icon('trophy')}<b>${best}</b><small>${t('bestStreak')}</small></div>
      <div>${icon('star')}<b>${total}</b><small>${t('totalXp')}</small></div>
      <div>${icon('check')}<b>${weekLessons}</b><small>${t('lessonsWeek')}</small></div>
      <div>${icon('book')}<b>${known}</b><small>${t('wordsKnown')}</small></div>
    </div>`, 'stats-sheet');
}

// ---------- sheets ----------
function sheet(html, cls = '') {
  $('.sheet-wrap')?.remove();
  const w = document.createElement('div');
  w.className = 'sheet-wrap';
  w.innerHTML = `<div class="sheet ${cls}">${html}</div>`;
  document.body.append(w);
  document.body.classList.add('sheet-open');
  w.addEventListener('click', (e) => {
    if (e.target === w || e.target.closest('[data-close]')) closeSheet();
    else onAct(e);
  });
  return w;
}
function closeSheet() {
  $$('.sheet-wrap').forEach((x) => x.remove());
  document.body.classList.remove('sheet-open');
}

function lessonSheet(id) {
  const c = course();
  const st = S.getState();
  const l = c.lessons.find((x) => x.id === id);
  const u = c.units.find((x) => x.id === l.unit);
  const open = unlocked(st, c, l);
  const d = isDone(st, c, l);
  sheet(`<div class="sheet-head"><div><small class="muted">${esc(t('unitN', { n: u.n }))} · ${esc(u.title)}</small><h2>${esc(l.title)}</h2></div><button class="icon-btn" data-close>✕</button></div>
    ${l.kind ? `<div class="kind-info">${bubu(l.kind === 'review' ? 'cheer' : l.kind === 'listen' || l.kind === 'dict' ? 'think' : 'point')}<p>${esc(t('kind_' + l.kind, { n: (l.sents.length || l.story?.length || 0) }))}</p></div>` : ''}
    <div class="chips-words">${l.words.map((w) => `<button class="wchip" data-say="${esc(main(w.t))}" data-lang="${c.target}"><b>${esc(show(main(w.t), c.target))}</b> ${esc(show(main(w.n), w.nl || c.native))}</button>`).join('')}</div>
    ${open ? `<button class="primary wide" data-act="start" data-id="${l.id}">${d ? icon('repeat') + ' ' + t('again') : t('start')}</button>` : `<p class="muted center">${icon('lock')} ${t('locked')}</p><button class="secondary" data-act="start" data-id="${l.id}" data-skip="1">${t('tryAnyway')}</button>`}
 ${l.alpha || l.kind === 'listen' || l.kind === 'dict' || l.kind === 'review' ? '' : `<button class="secondary" data-act="roleplay" data-id="${l.id}">${icon('bubble')} ${t('roleplay')}</button>`}`);
}

// Find a topic or a word: with an empty field it is the list of all topics.
const plain = (x) => String(x || '').toLowerCase().replace(/ё/g, 'е').replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim();
let findIx = null; // { key, words: [{ w, l, u, k, n }] } the words of the course, made ready for searching
function findIndex(c) {
  const key = `${c.key}|${c.fields || ''}|${c.parts || ''}`;
  if (findIx?.key === key) return findIx.words;
  const words = [];
  const seen = new Set();
  for (const u of c.units) for (const l of u.lessons) for (const w of l.words) {
    const k = plain(main(w.t));
    if (seen.has(k)) continue;
    seen.add(k);
    words.push({ w, l, u, k, n: plain(w.n).replace(/ (?=[\u4e00-\u9fff])/g, '') });
  }
  findIx = { key, words };
  return words;
}
function findHTML(q) {
  const c = course();
  const st = S.getState();
  q = plain(q);
  const units = c.units.filter((u) => !q || plain(u.title).includes(q) || (q.length > 1 && plain(u.id) === q));
  // exact words first, then words that begin with the text, then the rest
  const rank = (x) => (x.k === q || x.n === q ? 0 : x.k.startsWith(q) ? 1 : x.n.startsWith(q) ? 2 : x.k.includes(q) ? 3 : 4);
  const words = !q || (q.length < 2 && !/[\u4e00-\u9fff]/.test(q)) ? [] : findIndex(c).filter((x) => x.k.includes(q) || x.n.includes(q)).sort((a, b) => rank(a) - rank(b) || a.k.length - b.k.length).slice(0, 30);
  const U = units.map((u) => `<button class="choice" data-act="findunit" data-u="${u.id}"><span class="ic">${emo(u.icon)}</span><span><b>${esc(u.title)}</b><small>${esc(u.field ? t('f_' + u.field) : t('unitN', { n: u.n }))} · ${u.lessons.filter((l) => isDone(st, c, l)).length}/${u.lessons.length}</small></span></button>`);
  const W = words.map((x) => `<div class="find-w"><button class="say" data-say="${esc(main(x.w.t))}" data-lang="${c.target}" aria-label="${esc(main(x.w.t))}">${icon('speaker')}</button><button class="find-go" data-act="node" data-id="${x.l.id}"><b>${esc(show(main(x.w.t), c.target))}</b><span>${esc(show(main(x.w.n), x.w.nl || c.native))}</span><small>${esc(x.u.title)}</small></button></div>`);
  if (!U.length && !W.length) return `<p class="muted center find-none">${t('searchNone')}</p>`;
  return `${W.length ? `<div class="sec-title">${t('searchWords')}</div>${W.join('')}` : ''}${U.length ? `${q ? `<div class="sec-title">${t('searchTopics')}</div>` : ''}<div class="restart-list">${U.join('')}</div>` : ''}`;
}
function findSheet() {
  const w = sheet(`<div class="sheet-head"><h2>${t('search')}</h2><button class="icon-btn" data-close>✕</button></div>
    <input id="findQ" class="find-q" type="search" placeholder="${esc(t('searchPh'))}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search">
    <div id="findOut">${findHTML('')}</div>`, 'tall find-sheet');
  let timer = 0;
  $('#findQ').addEventListener('input', (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => w.isConnected && ($('#findOut').innerHTML = findHTML(e.target.value)), 120);
  });
}

function tipsSheet(uid) {
  const c = course();
  const u = c.units.find((x) => x.id === uid);
  sheet(`<div class="sheet-head"><div><small class="muted">${esc(t('unitN', { n: u.n }))}</small><h2 class="h-ic">${icon('book')} ${esc(u.title)}</h2></div><button class="icon-btn" data-close>✕</button></div>
    <div class="tips">${fmt(u.tip)}</div>
    <button class="secondary" data-act="tipai" data-u="${u.id}">${icon('spark')} ${t('explainMore')}</button>`, 'tall');
}

// ---------- start again from an earlier unit (with a week to change your mind) ----------
const dayName = (ms) => new Date(ms).toLocaleDateString(uiLang(), { day: 'numeric', month: 'long' });
// what going back to unit i takes away: the lessons done from that unit on and the words only those units teach
function restartPlan(c, i) {
  const st = S.getState();
  const unitOf = new Map();
  c.units.forEach((u, j) => u.lessons.forEach((l) => (unitOf.set(l.id, j), l.parent && unitOf.set(l.parent, j))));
  const doneKeys = Object.keys(st.done).filter((k) => {
    if (!k.startsWith(c.key + ':')) return false;
    const id = k.slice(c.key.length + 1);
    const j = unitOf.get(id) ?? unitOf.get(id.replace(/-\d+$/, ''));
    return j !== undefined && j >= i;
  });
  const wk = (w) => `${c.target}:${main(w.t)}`;
  const before = new Set(c.units.slice(0, i).flatMap((u) => u.lessons.flatMap((l) => (l.allWords || l.words).map(wk))));
  const wordKeys = [...new Set(c.units.slice(i).flatMap((u) => u.lessons.flatMap((l) => (l.allWords || l.words).map(wk))))].filter((k) => !before.has(k) && st.words[k]);
  const lessons = new Set(doneKeys.map((k) => k.replace(/-\d+$/, ''))).size;
  return { doneKeys, wordKeys, lessons };
}
function restartSheet() {
  const c = course();
  const st = S.getState();
  const nu = nextLesson(st, c);
  const cur = nu ? c.units.findIndex((u) => u.lessons.some((l) => l.id === nu.id)) : c.units.length - 1;
  const r = S.lastReset(c.key);
  sheet(`<div class="sheet-head"><h2>${t('restartFrom')}</h2><button class="icon-btn" data-close>✕</button></div>
    <p class="muted">${t('restartSub', { n: S.UNDO_DAYS })}</p>
    ${r ? `<button class="secondary" data-act="undorestart">${icon('repeat')} ${t('undoRestart')} · ${esc(t('undoRestartSub', { d: dayName(r.until) }))}</button>` : ''}
    <div class="restart-list">${c.units
      .slice(0, cur + 1)
      .map((u, i) => {
        const n = u.lessons.filter((l) => isDone(st, c, l)).length;
        return `<button class="choice" data-act="restartpick" data-v="${i}"><span class="ic">${emo(u.icon)}</span><span><b>${esc(u.title)}</b><small>${esc(t('unitN', { n: i + 1 }))} · ${n}/${u.lessons.length}</small></span></button>`;
      })
      .join('')}</div>`, 'tall');
}

// The English course is taught in Russian and in Chinese. Someone who learns Kazakh from English has "I speak: English",
// so it is offered here by the language it is taught in (picking it also switches "I speak").
const EN_IN = { ru: 'Английский на русском', zh: '用中文学英语' };
function enOffers() {
  const p = prefs();
  const st = S.getState();
  if (enFieldsFor(p.native).length) return '';
  return Object.keys(EN_IN)
    .filter((n) => !st.courses[`${n}>en`])
    .map((n) => `<button class="row course-row" data-act="enstart" data-n="${n}"><span class="flag">${LANGS.en.flag}</span><div class="grow"><b>${EN_IN[n]}</b><div class="muted small">${enFieldsFor(n).map((f) => emo(EN_FIELD_ICONS[f], 'inl')).join(' ')}</div></div>＋</button>`)
    .join('');
}

function coursesSheet() {
  const st = S.getState();
  const p = prefs();
  // every started course, also the ones taught in another language
  const all = Object.keys(st.courses)
    .map((k) => k.split('>'))
    .filter(([n, l]) => LANG_IDS.includes(n) && LANG_IDS.includes(l) && n !== l && (l !== 'en' || enFieldsFor(n).length));
  const mine = [...all.filter(([n]) => n === p.native), ...all.filter(([n]) => n !== p.native)];
  sheet(`<div class="sheet-head"><h2>${t('myCourses')}</h2><button class="icon-btn" data-close>✕</button></div>
    <div class="list">${mine
      .map(([nat, l]) => {
        const on = l === p.target && nat === p.native;
        const c = buildCourse(nat, l, enF());
        const n = c.lessons.filter((x) => isDone(st, c, x)).length;
        return `<button class="row course-row ${on ? 'on' : ''}" data-act="switch" data-n="${nat}" data-l="${l}"><span class="flag">${LANGS[l].flag}</span><div class="grow"><b>${esc(t('lang_' + l))}</b><div class="muted small">${n}/${c.lessons.length} ${t('lessons')}${nat === p.native ? '' : ` · ${esc(LANGS[nat].self)}`}</div></div>${on ? '✓' : ''}</button>`;
      })
      .join('')}${enOffers()}</div>
    ${p.target === 'en' ? `<button class="secondary" data-act="enfields">${pickedFields(p.native, enF()).map((f) => emo(EN_FIELD_ICONS[f], 'inl')).join('')} ${t('enFieldsEdit')}</button>` : ''}
    <button class="secondary" data-act="addcourse">＋ ${t('addCourse')}</button>`);
}

// ---------- results ----------
function resultScreen(r, kind, streakInfo) {
  const xp = r.xp;
  const st = S.getState();
  const c = course();
  const known = Object.entries(st.words).filter(([k, v]) => k.startsWith(c.target + ':') && !v.del).length;
  const lessonsDone = Object.keys(st.done).filter((k) => k.startsWith(c.key + ':') && !st.done[k].t).length;
  const perfect = r.perfect;
  // confetti falling over the whole screen (twice as much for a lesson without mistakes) and two party poppers
  const COLS = ['#ffc800', '#4fd8ff', '#ce82ff', '#58cc02', '#ff8a65', '#5cc9e0', '#ff4b4b'];
  const rain = Array.from({ length: perfect ? 70 : 36 }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${COLS[i % COLS.length]};animation-delay:${((i * 53) % 1400) + 300}ms;animation-duration:${2200 + ((i * 71) % 1600)}ms;--r:${(i * 97) % 360}deg;--s:${0.7 + ((i * 13) % 6) / 10}"></i>`).join('');
  const shots = (side) => Array.from({ length: 14 }, (_, i) => `<i style="background:${COLS[(i + side) % COLS.length]};--dx:${(side ? -1 : 1) * (40 + ((i * 29) % 150))}px;--dy:${-(110 + ((i * 47) % 230))}px;--r:${(i * 83) % 360}deg;animation-delay:${(i % 4) * 30}ms"></i>`).join('');
  const popper = `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 56L22 14l24 24z" fill="#ffc800" stroke="#e0a800" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 38l14 8M18 26l18 12" stroke="#ff4b4b" stroke-width="4" stroke-linecap="round"/><path d="M22 14l24 24" stroke="#ce82ff" stroke-width="5" stroke-linecap="round"/></svg>`;
  const pal = prefs().target === 'kk' && Date.now() % 2 ? horse('happy', 'hero-cat') : cat(catFor(String(Date.now() >> 16)), 'happy', 'hero-cat');
  const w = document.createElement('div');
  w.className = 'result' + (perfect ? ' perfect' : '');
  w.innerHTML = `<div class="res-fx" aria-hidden="true">${perfect ? '<span class="rays"></span>' : ''}<span class="rain">${rain}</span>
      <span class="popper l">${popper}<span class="shots">${shots(0)}</span></span><span class="popper r">${popper}<span class="shots">${shots(1)}</span></span></div>
    <div class="res-in">
    <div class="hero"><span class="confetti">${'<i></i>'.repeat(14)}</span>${bubu('cheer', 'hero-bubu', perfect ? 'crown' : lookKeys(prefs().target, { wide: false })[Math.floor(Math.random() * lookKeys(prefs().target, { wide: false }).length)])}${pal}</div>
    <h1 class="res-h">${perfect ? t('flawless') : kind === 'practice' ? t('practiceDone') : t('lessonDone')}</h1>
    <p class="res-sub">${perfect ? t('flawlessSub') : t('goodSub')}</p>
    <div class="res-know"><span>${icon('book')}<b data-count="${known}">0</b> ${t('wordsKnown')}</span><span>${icon('check')}<b data-count="${lessonsDone}">0</b> ${t('lessonsDoneN')}</span></div>
    <div class="res-stats">
      <div class="rs xp"><small>${t('totalXp')}</small><b>${icon('star')}<span data-count="${xp}">0</span></b></div>
      <div class="rs acc"><small>${t('accuracy')}</small><b>${icon('target')}<span data-count="${r.accuracy}" data-suf="%">0</span></b></div>
      <div class="rs tm"><small>${t('time')}</small><b>${icon('clock')}${Math.floor(r.seconds / 60)}:${String(r.seconds % 60).padStart(2, '0')}</b></div>
    </div>
    ${streakInfo?.first ? `<div class="res-streak"><div class="flame">${fire()}</div><b>${t('streakDays', { n: streakInfo.after })}</b><p class="muted small">${streakInfo.after > streakInfo.before ? t('streakUp') : ''}</p>${weekHTML()}</div>` : ''}
    ${(nextFact(), factHTML('res-fact'))}
    <button class="primary wide" data-res="ok">${t('continue')}</button>
  </div>`;
  // numbers count up
  setTimeout(() => {
    w.querySelectorAll('[data-count]').forEach((el) => {
      const to = Number(el.dataset.count) || 0;
      const suf = el.dataset.suf || '';
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / 900);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))) + suf;
        if (k < 1 && el.isConnected) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, 450);
  document.body.append(w);
  w.querySelector('[data-res]').addEventListener('click', () => {
    w.remove();
    ui.keepScroll = true;
    render();
  });
}

const INTERVALS = [0, 1, 3, 7, 14, 30, 60];
function recordWords(c, log, practice) {
  S.update((s) => {
    for (const { ex, ok } of log) {
      if (ex.type === 'pairs' || !ex.item || ex.retry || ex.noRec) continue;
      const it = ex.item;
      const tt = main(it.t);
      const isWord = ex.type === 'mc' || ex.type === 'type' || ex.spell || practice;
      if (isWord && !c.lessons.some((l) => l.alpha && l.words.includes(it))) {
        const k = `${c.target}:${tt}`;
        const cur = s.words[k];
        const st = ok ? Math.min(6, (cur?.s || 0) + 1) : 1;
        s.words[k] = { s: st, due: addDays(today(), ok ? INTERVALS[st] : 0), tr: it.n, at: Date.now(), miss: (cur?.miss || 0) + (ok ? 0 : 1), ...(cur?.k && ok ? { k: 1 } : {}) };
      }
      if (ex.type === 'bank') {
        const id = `${c.key}:${tt}`;
        if (!ok) s.mist[id] = { pair: c.key, t: it.t, n: it.n, at: Date.now(), ok: 0 };
        else if (s.mist[id] && practice) s.mist[id] = { ...s.mist[id], ok: 1, at: Date.now() };
      }
    }
  });
}

function startLesson(id) {
  closeSheet();
  const c = course();
  const l = c.lessons.find((x) => x.id === id);
  const st = S.getState();
  const repeat = isDone(st, c, l);
  const wasCurrent = nextLesson(st, c)?.id === l.id;
  const recent = Object.entries(st.done).filter(([k]) => k.startsWith(c.key)).map(([, v]) => v.best || 0).slice(-5);
  const strong = recent.length >= 3 && recent.reduce((a, b) => a + b, 0) / recent.length >= 90;
  play({
    course: c,
    items: lessonItems(c, l, { repeat, strong }),
    onExit: (r) => {
      if (!r.done) return render();
      const xp = 10 + (r.perfect ? 5 : 0);
      const k = lessonKey(c, l);
      S.update((s) => {
        const d = s.done[k] || { n: 0, best: 0 };
        s.done[k] = { n: (d.t ? 0 : d.n) + 1, best: Math.max(d.t ? 0 : d.best || 0, r.accuracy), at: Date.now(), t: 0 };
      });
      // every word of the lesson joins the review list
      S.update((s) => {
        if (l.alpha) return;
        for (const w of l.words) {
          const key = `${c.target}:${main(w.t)}`;
          if (!s.words[key]) s.words[key] = { s: 1, due: addDays(today(), 1), tr: w.n, at: Date.now() };
        }
      });
      recordWords(c, r.log, false);
      ui.followCur = wasCurrent;
      const si = S.addXP(xp);
      resultScreen({ ...r, xp }, 'lesson', si);
    },
  });
}

function startPractice(hardOnly = false) {
  const c = course();
  const items = practiceItems(c, { hard: hardOnly ? isHard : null });
  if (!items.length) return toast(t('noWords'));
  play({
    course: c,
    items,
    kind: 'practice',
    onExit: (r) => {
      if (!r.done) return render();
      recordWords(c, r.log, true);
      const xp = 10;
      resultScreen({ ...r, xp }, 'practice', S.addXP(xp));
    },
  });
}

// ---------- actions ----------
async function onAct(e) {
  const el = e.target.closest('[data-act], [data-say]');
  if (!el) return;
  if (el.dataset.say && !el.dataset.act) return speak(el.dataset.say, el.dataset.lang || prefs().target, Number(el.dataset.rate || 1));
  const a = el.dataset.act;
  const v = el.dataset.v;
  if (el.tagName === 'SELECT' && e.type === 'click') return;
  switch (a) {
    case 'auth':
      ui.auth = el.dataset.m;
      ui.msg = '';
      return render();
    case 'tab':
      ui.remind = null;
      // each tab keeps its place; the Learn tab opens at the current lesson, and tapping the open tab again
      // goes back there (or to the top of the other tabs)
      ui.scrollMem[ui.tab] = window.scrollY;
      ui.scrollTo = v === ui.tab ? (v === 'learn' ? 'cur' : 0) : (ui.scrollMem[v] ?? (v === 'learn' ? 'cur' : 0));
      ui.tab = v;
      return render();
    case 'unit':
      if (ui.openUnits.has(el.dataset.u)) ui.openUnits.delete(el.dataset.u);
      else ui.openUnits.add(el.dataset.u);
      ui.keepScroll = true;
      return render();
    case 'find':
      return findSheet();
    case 'addtext':
      return void sheet(`<div class="sheet-head"><h2>${t('addText')}</h2><button class="icon-btn" data-close>✕</button></div>
        <p class="muted small">${t('addTextHelp')}</p>
        <input id="myTitle" class="find-q my-title" maxlength="80" placeholder="${esc(t('textTitle'))}" autocomplete="off">
        <textarea id="myBody" class="typed my-body" rows="9" maxlength="${MINE_MAX}" placeholder="${esc(t('textHere'))}" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>
        <button class="primary wide" data-act="savetext">${t('saveText')}</button>`, 'tall');
    case 'savetext': {
      const id = saveMine($('#myTitle').value, $('#myBody').value, prefs().target, prefs().native);
      if (!id) return $('#myBody').focus();
      closeSheet();
      render();
      return;
    }
    case 'findunit': {
      closeSheet();
      ui.openUnits.add(el.dataset.u);
      ui.keepScroll = true;
      render();
      return requestAnimationFrame(() => $('#unit-' + el.dataset.u)?.scrollIntoView({ block: 'start' }));
    }
    case 'native':
      S.setPrefs({ native: el.dataset.l });
      setLang(el.dataset.l);
      ui.ob.step = 'target';
      return render();
    case 'target':
      S.setPrefs({ target: el.dataset.l });
      if (el.dataset.l === 'en') {
        ui.ob.step = 'fields';
        ui.ob.sel = null;
        return render();
      }
      if (S.getState().courses[pairKey()]) {
        ui.ob = ui.ob.fresh ? { ...ui.ob, step: 'goal' } : null;
        return render();
      }
      ui.ob.step = 'level';
      return render();
    case 'level':
      return startCourse(v);
    case 'gocur':
      return scrollToCurrent(true);
    case 'stats':
      return statsSheet();
    case 'about':
      return sheet(`<div class="sheet-head"><h2>${t('about')}</h2><button class="icon-btn" data-close>✕</button></div>
        <p>Bubu · ${t('madeBy')}</p>
        <p class="muted small">${t('voicesCredit')}: Piper TTS · ${t('lang_kk')}: <a href="https://github.com/IS2AI/Kazakh_TTS" target="_blank" rel="noopener">ISSAI KazakhTTS</a> (CC BY 4.0) · ${t('lang_ru')}: Dmitri (CC0)</p>`);
    case 'pickgoal':
      S.setPrefs({ goal: Number(v) });
      render();
      return statsSheet();
    case 'retest':
      ui.ob = null;
      return startCourse('test');
    case 'goal':
      S.setPrefs({ goal: Number(v) });
      return render();
    case 'obstart':
    case 'obfinish':
      if (ui.ob.fresh && a === 'obfinish') {
        ui.ob.step = 'goal';
        return render();
      }
      ui.ob = null;
      ui.tab = 'learn';
      ui.scrollTo = 'cur';
      return render();
    case 'obback': {
      const order = ['native', 'target', 'level', 'goal'];
      const i = order.indexOf(ui.ob.step);
      ui.ob.step = order[Math.max(0, i - 1)];
      if (!ui.ob.fresh && ui.ob.step === 'native') ui.ob.step = 'target';
      return render();
    }
    case 'obcancel':
      if (ui.ob.prev) S.setPrefs({ target: ui.ob.prev });
      if (ui.ob.prevNative) {
        S.setPrefs({ native: ui.ob.prevNative });
        setLang(ui.ob.prevNative);
      }
      ui.ob = null;
      return render();
    case 'fieldtog': {
      const sel = ui.ob.sel;
      if (sel.has(v)) sel.delete(v);
      else sel.add(v);
      return render();
    }
    case 'fieldsok': {
      // the course keeps its progress (lesson ids do not change); only which fields come in turn changes
      S.setPrefs({ enFieldsV: EN_FIELDS_V, enFields: enFieldsFor(prefs().native).filter((f) => ui.ob.sel.has(f)) });
      if (ui.ob.edit || S.getState().courses[pairKey()]) {
        ui.ob = ui.ob.fresh ? { ...ui.ob, step: 'goal' } : null;
        ui.tab = 'learn';
        ui.scrollTo = 'cur';
        return render();
      }
      return startCourse('new');
    }
    case 'enfields':
      closeSheet();
      ui.ob = { step: 'fields', fresh: false, edit: true, prev: prefs().target };
      return render();
    case 'restart':
      return restartSheet();
    case 'restartpick': {
      const c = course();
      const i = +v;
      const u = c.units[i];
      const pl = restartPlan(c, i);
      if (!pl.doneKeys.length && !pl.wordKeys.length) return toast(t('restartNothing'));
      return sheet(`<div class="center sheet-bubu">${bubu('think')}</div><h2>${t('restartQ', { u: u.title })}</h2>
        <p>${t('restartWarn', { n: pl.lessons, w: pl.wordKeys.length })}</p>
        <p class="muted small">${t('restartUndo', { d: dayName(Date.now() + S.UNDO_DAYS * 864e5) })}</p>
        <button class="primary wide danger" data-act="restartok" data-v="${i}">${t('restartOk')}</button><button class="secondary" data-close>${t('cancel')}</button>`);
    }
    case 'restartok': {
      const c = course();
      const i = +v;
      const pl = restartPlan(c, i);
      S.rollback(c.key, c.units[i].id, pl.doneKeys, pl.wordKeys);
      closeSheet();
      ui.tab = 'learn';
      ui.scrollTo = 'cur';
      render();
      return toast(t('restartDone', { d: dayName(Date.now() + S.UNDO_DAYS * 864e5) }));
    }
    case 'undorestart':
      closeSheet();
      if (S.undoRollback(course().key)) toast(t('undoDone'));
      return render();
    case 'courses':
      return coursesSheet();
    case 'enstart': {
      const old = prefs();
      closeSheet();
      ui.ob = { step: 'fields', fresh: Boolean(ui.ob?.fresh), prev: old.target, prevNative: old.native };
      S.setPrefs({ native: el.dataset.n, target: 'en' });
      setLang(el.dataset.n);
      return render();
    }
    case 'switch':
      S.setPrefs({ native: el.dataset.n, target: el.dataset.l });
      setLang(el.dataset.n);
      closeSheet();
      ui.tab = 'learn';
      ui.scrollTo = 'cur';
      ui.scrollMem = {};
      return render();
    case 'addcourse':
      closeSheet();
      ui.ob = { step: 'target', fresh: false, prev: prefs().target };
      return render();
    case 'tutor':
      return openTutor(prefs().native, prefs().target);
    case 'tipai': {
      const u = course().units.find((x) => x.id === el.dataset.u);
      closeSheet();
      return openTutor(prefs().native, prefs().target, t('explainUnit', { unit: u.title }));
    }
    case 'node':
      return lessonSheet(el.dataset.id);
    case 'lesson':
    case 'start':
      return startLesson(el.dataset.id);
    case 'practice':
      return startPractice();
    case 'tips':
      return tipsSheet(el.dataset.u);
    case 'roleplay': {
      const c = course();
      const l = c.lessons.find((x) => x.id === el.dataset.id);
      closeSheet();
      return openTutor(c.native, c.target, t('roleplaySeed', { lang: t('lang_' + c.target), topic: l.title }), { send: true });
    }
    case 'hard':
      return startPractice(true);
    case 'wseg':
      ui.wordsSeg = v;
      return render();
    case 'unsave':
      S.update((s) => (s.saved[el.dataset.id] = { ...s.saved[el.dataset.id], del: 1, at: Date.now() }));
      ui.keepScroll = true;
      return render();
    case 'flip-theme':
      S.setPrefs({ theme: isDark() ? 'light' : 'dark' });
      applyTheme();
      return render();
    case 'sessmin':
      S.setPrefs({ sessMin: Number(v) });
      ui.followCur = true;
      return render();
    case 'fact':
      nextFact();
      return render();
    case 'remind':
      if (S.remindPref().on) return remindRun(() => S.disableReminders(), '');
      return remindRun(() => S.enableReminders(S.remindPref().hour, prefs().native), 'remind');
    case 'remindtest':
      return remindRun(() => S.testReminder(), 'remindtest', t('remindSent'));
    case 'theme':
      S.setPrefs({ theme: v });
      applyTheme();
      return render();
    case 'speaktasks':
      S.setPrefs({ speakTasks: prefs().speakTasks === false, speakSkipUntil: 0 });
      return render();
    case 'audio':
      S.setPrefs({ audio: prefs().audio === false });
      return render();
    case 'sync':
      return S.sync();
    case 'rename':
      // our own small sheets instead of the browser's prompt()/confirm(), which some views never show
      sheet(`<h2>${t('name')}</h2><input class="field" id="nameIn" maxlength="40" value="${esc(S.me().name || '')}"><button class="primary wide" data-act="renameOk">${t('save')}</button><button class="secondary" data-close>${t('cancel')}</button>`);
      return setTimeout(() => $('#nameIn')?.focus(), 50);
    case 'renameOk': {
      const n = $('#nameIn')?.value.trim();
      if (!n) return;
      closeSheet();
      S.setName(n).then(render, (er) => toast(authError(er)));
      return;
    }
    case 'chpw':
      sheet(`<h2>${t('changePassword')}</h2><input class="field" id="pwIn" type="password" autocomplete="new-password" placeholder="${esc(t('newPassword'))}"><button class="primary wide" data-act="chpwOk">${t('save')}</button><button class="secondary" data-close>${t('cancel')}</button>`);
      return setTimeout(() => $('#pwIn')?.focus(), 50);
    case 'chpwOk': {
      const pw = $('#pwIn')?.value || '';
      if (pw.length < 6) return toast(t('errShort'));
      closeSheet();
      S.setPassword(pw).then(() => toast(t('passwordSaved')), (er) => toast(authError(er)));
      return;
    }
    case 'signout':
      sheet(`<h2>${t('signOutQ')}</h2><button class="primary wide danger" data-act="signoutOk">${t('signOut')}</button><button class="secondary" data-close>${t('cancel')}</button>`);
      return;
    case 'signoutOk':
      closeSheet();
      await S.signOut();
      ui.auth = 'in';
      return render();
  }
}

tapEffects();
app.addEventListener('click', (e) => {
  const book = e.target.closest('[data-book]');
  if (book) {
    openBook(book.dataset.book, prefs().native);
    onBookDone((res) => {
      if (res) toast(`+5 XP`);
      render();
    });
    return;
  }
  onAct(e);
});
app.addEventListener('change', (e) => {
  const a = e.target.dataset.act;
  if (a === 'uilang') {
    setLang(e.target.value);
    localStorage.setItem('la_ui', e.target.value);
    render();
  }
  if (a === 'setnative') {
    const n = e.target.value;
    if (n === prefs().target) {
      toast(t('sameLang'));
      return render();
    }
    S.setPrefs({ native: n });
    setLang(n);
    if (!S.getState().courses[pairKey()]) ui.ob = { step: 'level', fresh: false };
    render();
  }
  if (a === 'setgoal') S.setPrefs({ goal: Number(e.target.value) });
  if (a === 'remindhour') remindRun(() => S.enableReminders(Number(e.target.value), prefs().native), 'remind');
});
app.addEventListener('submit', (e) => {
  if (e.target.id === 'authForm') {
    e.preventDefault();
    submitAuth(e.target);
  }
});

// ---------- start ----------
async function boot() {
  setLang(localStorage.getItem('la_ui') || navigator.language);
  applyTheme();
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
  S.onRecovery(() => {
    ui.recovery = true;
    ui.auth = 'reset';
    render();
  });
  S.onSessionLost(() => {
    ui.auth = 'in';
    ui.msg = t('signedOut');
    render();
  });
  let rerender = 0;
  S.onChange(() => {
    // the open screen updates when progress arrives from another device (not during a lesson)
    if (document.querySelector('#lsn, #reader, .sheet-wrap, .result')) return;
    clearTimeout(rerender);
    rerender = setTimeout(() => {
      ui.keepScroll = true;
      render();
    }, 60);
  });
  if (await S.restoreUser()) afterLogin();
  else render();
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(() => {});
}
boot();
