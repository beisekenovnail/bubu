// Data layer: everything is saved on the phone first, then synced with Supabase when it is set up.
// Without a Supabase URL (or with ?local=1) the app runs in local test mode: accounts and
// progress stay in this browser.
import { today, addDays, dayDiff } from './util.js';

const cfg = window.APP_CONFIG || {};
export const CLOUD = Boolean(cfg.supabaseUrl) && !new URLSearchParams(location.search).has('local');

// Every request has a time limit, so a slow connection fails (and is retried) instead of hanging.
const LIMITS = [['/functions/', 45e3], ['/auth/', 15e3]];
function timedFetch(input, init = {}) {
  const url = String(input?.url || input);
  const ms = (LIMITS.find(([p]) => url.includes(p)) || [0, 20e3])[1];
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(new DOMException('The connection is too slow (timeout)', 'TimeoutError')), ms);
  const outer = init.signal;
  if (outer) {
    if (outer.aborted) ctl.abort(outer.reason);
    else outer.addEventListener('abort', () => ctl.abort(outer.reason), { once: true });
  }
  return fetch(input, { ...init, signal: ctl.signal }).finally(() => clearTimeout(timer));
}
// Where the sign-in is kept. Some in-app browsers (a link opened from Gmail, for example) refuse or drop
// localStorage: a copy in memory keeps the person signed in for as long as the page stays open there.
const memStore = {};
const authStore = {
  getItem: (k) => {
    try {
      const v = localStorage.getItem(k);
      if (v != null) return v;
    } catch {}
    return memStore[k] ?? null;
  },
  setItem: (k, v) => {
    memStore[k] = v;
    try {
      localStorage.setItem(k, v);
    } catch {}
  },
  removeItem: (k) => {
    delete memStore[k];
    try {
      localStorage.removeItem(k);
    } catch {}
  },
};
const sb = CLOUD
  ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, {
      auth: { persistSession: true, autoRefreshToken: true, storageKey: 'la_auth', storage: authStore, detectSessionInUrl: true },
      global: { fetch: timedFetch },
    })
  : null;

export const isNetErr = (e) =>
  !navigator.onLine ||
  /fetch|network|load failed|timeout|abort|connection|offline/i.test(`${e?.name} ${e?.message} ${e?.details}`) ||
  [0, 408, 425, 429, 500, 502, 503, 504].includes(Number(e?.status));

const P = CLOUD ? 'la_' : 'la_local_';
const readJSON = (key, fallback) => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
};
const writeJSON = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('storage full', e);
  }
};

const listeners = new Set();
export const onChange = (fn) => (listeners.add(fn), () => listeners.delete(fn));
const emit = () => listeners.forEach((fn) => fn());

// ---------- Auth ----------
// user = { id, email, name }
let user = null;
export const me = () => user;

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
const fromSbUser = (u) => (u ? { id: u.id, email: u.email, name: u.user_metadata?.name || (u.email || '').split('@')[0] } : null);
const cleanEmail = (e) => String(e || '').trim().toLowerCase();

export async function restoreUser() {
  if (CLOUD) {
    const { data, error } = await sb.auth.getSession();
    let u = data.session?.user;
    // No connection when the app opens: keep the saved sign-in (Supabase keeps it) and refresh later.
    if (!u && error && (error.name === 'AuthRetryableFetchError' || !error.status)) u = readJSON('la_auth', null)?.user;
    user = fromSbUser(u);
  } else {
    const email = localStorage.getItem(P + 'session');
    const acc = readJSON(P + 'accounts', {})[email];
    user = acc ? { id: acc.id, email, name: acc.name } : null;
  }
  if (user) loadState();
  return user;
}

// Supabase opens the app from the "reset password" email with a recovery sign-in.
export function onRecovery(fn) {
  if (CLOUD) sb.auth.onAuthStateChange((ev) => ev === 'PASSWORD_RECOVERY' && fn());
}

export async function signIn(email, password) {
  email = cleanEmail(email);
  if (CLOUD) {
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) throw error;
    user = fromSbUser(data.user);
  } else {
    const acc = readJSON(P + 'accounts', {})[email];
    if (!acc) throw Object.assign(new Error('no-account'), { code: 'no-account' });
    if ((await sha256(acc.salt + password)) !== acc.hash) throw Object.assign(new Error('wrong'), { code: 'wrong' });
    localStorage.setItem(P + 'session', email);
    user = { id: acc.id, email, name: acc.name };
  }
  loadState();
  sync();
}

// -> { confirm: true } when Supabase wants the email address confirmed first
export async function signUp(name, email, password) {
  email = cleanEmail(email);
  name = String(name || '').trim().slice(0, 40) || email.split('@')[0];
  if (CLOUD) {
    const { data, error } = await sb.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: location.origin + location.pathname } });
    if (error) throw error;
    if (!data.session) return { confirm: true };
    user = fromSbUser(data.user);
  } else {
    const accounts = readJSON(P + 'accounts', {});
    if (accounts[email]) throw Object.assign(new Error('exists'), { code: 'exists' });
    const salt = crypto.getRandomValues(new Uint32Array(4)).join('-');
    accounts[email] = { id: 'local-' + Date.now().toString(36), name, salt, hash: await sha256(salt + password) };
    writeJSON(P + 'accounts', accounts);
    localStorage.setItem(P + 'session', email);
    user = { id: accounts[email].id, email, name };
  }
  loadState();
  return {};
}

export async function sendReset(email) {
  if (!CLOUD) throw Object.assign(new Error('local'), { code: 'local' });
  const { error } = await sb.auth.resetPasswordForEmail(cleanEmail(email), { redirectTo: location.origin + location.pathname });
  if (error) throw error;
}

export async function setPassword(password) {
  if (CLOUD) {
    const { data, error } = await sb.auth.updateUser({ password });
    if (error) throw error;
    user = fromSbUser(data.user);
    loadState();
    return;
  }
  const accounts = readJSON(P + 'accounts', {});
  const acc = accounts[user.email];
  acc.salt = crypto.getRandomValues(new Uint32Array(4)).join('-');
  acc.hash = await sha256(acc.salt + password);
  writeJSON(P + 'accounts', accounts);
}

export async function setName(name) {
  name = String(name || '').trim().slice(0, 40);
  if (!name) return;
  if (CLOUD) {
    const { error } = await sb.auth.updateUser({ data: { name } });
    if (error) throw error;
  } else {
    const accounts = readJSON(P + 'accounts', {});
    accounts[user.email].name = name;
    writeJSON(P + 'accounts', accounts);
  }
  user = { ...user, name };
  emit();
}

export async function signOut() {
  if (CLOUD) await sb.auth.signOut({ scope: 'local' }).catch(() => {});
  localStorage.removeItem(P + 'session');
  user = null;
  state = blank();
}

// ---------- Progress (one JSON document per person) ----------
// state = {
//   prefs:   { native, target, goal, theme, at }               newest wins
//   courses: { 'en>kk': { placed: 'u3', at } }                  newest wins per course
//   days:    { 'YYYY-MM-DD': { xp, n } }                        max per day
//   frozen:  { 'YYYY-MM-DD': 1 }                                streak-freeze days, union
//   earned:  number of streak freezes earned                    max
//   done:    { 'en>kk:u1l1': { n, best, at, t } }               max (t = passed by the placement test)
//   words:   { 'kk:сәлем': { s, due, at, tr } }                 newest wins (spaced repetition)
//   mist:    { id: { q, a, lang, at, ok } }                     newest wins (sentences to practise again)
//   saved:   { id: { text, tr, lang, to, at, del } }            newest wins (words saved while reading)
//   read:    { bookId: at }                                     max
//   mine:    { id: { title, lang, to, s, at, del } }            newest wins (texts the learner added to read; private)
//   resets:  { 'en>kk': { at, unit, until, undone, undo: { done, words } } }   newest wins
//            "start again from this unit": the lessons and words it took away stay away on every
//            phone (entries not newer than the reset are dropped when merging); undo puts them back
// }
const blank = () => ({ prefs: {}, courses: {}, days: {}, frozen: {}, earned: 0, done: {}, words: {}, mist: {}, saved: {}, read: {}, mine: {}, resets: {} });
let state = blank();
let rev = 0; // bumps on every local change
const stateKey = () => `${P}state_${user?.id}`;
const dirtyKey = () => `${P}dirty_${user?.id}`;
export const getState = () => state;

function loadState() {
  state = { ...blank(), ...readJSON(stateKey(), {}) };
  applyFreezes();
  emit();
}
function persist() {
  writeJSON(stateKey(), state);
}

const newer = (a, b) => ((b?.at || 0) > (a?.at || 0) ? b : a);
function mergeMap(a = {}, b = {}, fn) {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = k in out ? fn(out[k], v) : v;
  return out;
}
export function merge(a, b) {
  a = { ...blank(), ...a };
  b = { ...blank(), ...b };
  return applyResets({
    prefs: newer(a.prefs, b.prefs) || {},
    courses: mergeMap(a.courses, b.courses, newer),
    days: mergeMap(a.days, b.days, (x, y) => ({ xp: Math.max(x.xp || 0, y.xp || 0), n: Math.max(x.n || 0, y.n || 0) })),
    frozen: { ...a.frozen, ...b.frozen },
    earned: Math.max(a.earned || 0, b.earned || 0),
    done: mergeMap(a.done, b.done, (x, y) => ({
      n: Math.max(x.n || 0, y.n || 0), best: Math.max(x.best || 0, y.best || 0), at: Math.max(x.at || 0, y.at || 0), t: x.t && y.t ? 1 : 0,
    })),
    words: mergeMap(a.words, b.words, newer),
    mist: mergeMap(a.mist, b.mist, newer),
    saved: mergeMap(a.saved, b.saved, newer),
    read: mergeMap(a.read, b.read, Math.max),
    mine: mergeMap(a.mine, b.mine, newer),
    resets: mergeMap(a.resets, b.resets, newer),
  });
}
// Drop what a rollback took away, so a phone that still had it does not bring it back.
function applyResets(st) {
  for (const r of Object.values(st.resets || {})) {
    if (!r || r.undone || !r.undo) continue;
    for (const k of Object.keys(r.undo.done || {})) if (st.done[k] && (st.done[k].at || 0) <= r.at) delete st.done[k];
    for (const k of Object.keys(r.undo.words || {})) if (st.words[k] && (st.words[k].at || 0) <= r.at) delete st.words[k];
  }
  return st;
}
export const UNDO_DAYS = 7;
// Start a course again from a unit: the lessons (done-keys) and words given are removed; a copy is kept for UNDO_DAYS.
export function rollback(courseKey, unit, doneKeys, wordKeys) {
  const at = Date.now();
  update((s) => {
    const undo = { done: {}, words: {} };
    for (const k of doneKeys) if (s.done[k]) (undo.done[k] = s.done[k]), delete s.done[k];
    for (const k of wordKeys) if (s.words[k]) (undo.words[k] = s.words[k]), delete s.words[k];
    s.resets = { ...(s.resets || {}), [courseKey]: { at, unit, until: at + UNDO_DAYS * 864e5, undo } };
  });
}
export const lastReset = (courseKey) => {
  const r = state.resets?.[courseKey];
  return r && !r.undone && r.undo && Date.now() < r.until ? r : null;
};
export function undoRollback(courseKey) {
  const r = lastReset(courseKey);
  if (!r) return false;
  const at = Date.now();
  update((s) => {
    // put them back as newer than the reset; what was done after the rollback stays (the better of the two)
    for (const [k, v] of Object.entries(r.undo.done)) {
      const d = s.done[k];
      s.done[k] = d ? { n: Math.max(d.n || 0, v.n || 0), best: Math.max(d.best || 0, v.best || 0), at, t: d.t && v.t ? 1 : 0 } : { ...v, at };
    }
    for (const [k, v] of Object.entries(r.undo.words)) if (!s.words[k]) s.words[k] = { ...v, at };
    s.resets[courseKey] = { at, unit: r.unit, undone: 1 };
  });
  return true;
}

// Change the progress: fn gets a copy to edit. Saved on the phone at once, uploaded after.
export function update(fn) {
  const next = structuredClone(state);
  fn(next);
  state = next;
  rev++;
  persist();
  if (CLOUD) {
    localStorage.setItem(dirtyKey(), '1');
    clearTimeout(syncTimer);
    syncTimer = setTimeout(sync, 1200);
  }
  emit();
}
export const setPrefs = (p) => update((s) => (s.prefs = { ...s.prefs, ...p, at: Date.now() }));

// ---------- Streak ----------
export const xpOn = (d) => state.days[d]?.xp || 0;
const active = (d) => xpOn(d) > 0 || Boolean(state.frozen[d]);
export function streak() {
  let d = today();
  if (!active(d)) d = addDays(d, -1);
  let n = 0;
  while (active(d) && n < 5000) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}
// No streak freezes: the streak is simply the days in a row with practice (days frozen by older versions still count).
function applyFreezes() {}
export function addXP(xp) {
  const t = today();
  const before = streak();
  const wasActive = xpOn(t) > 0;
  update((s) => {
    const d = s.days[t] || { xp: 0, n: 0 };
    s.days[t] = { xp: d.xp + xp, n: d.n + 1 };
  });
  const after = streak();
  return { first: !wasActive, before, after };
}

// ---------- Sync ----------
let status = { online: navigator.onLine, netFail: false, syncing: false, error: '', lastSync: localStorage.getItem(P + 'last_sync') || '' };
export const getStatus = () => ({ ...status, cloud: CLOUD, pending: CLOUD && localStorage.getItem(dirtyKey()) === '1' });
let syncTimer = 0;
let retryTimer = 0;
let retryStep = 0;
const RETRY = [3, 10, 30, 60, 120];
let syncing = false;

let listening = false;
export function startSync() {
  if (!CLOUD) return Promise.resolve();
  if (listening) return sync();
  listening = true;
  window.addEventListener('online', () => {
    status.online = true;
    retryStep = 0;
    emit();
    sync();
  });
  window.addEventListener('offline', () => {
    status.online = false;
    emit();
  });
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && (applyFreezes(), sync()));
  return sync();
}

// Download the saved progress, merge it with this phone's, upload the result.
// Calls while a sync runs get that same sync, so the caller can wait for it.
let inflight = null;
export function sync() {
  if (!inflight) inflight = syncOnce().finally(() => (inflight = null));
  return inflight;
}
async function syncOnce() {
  if (!CLOUD || !user || syncing) return;
  if (!navigator.onLine) {
    status.online = false;
    emit();
    return retry();
  }
  syncing = true;
  status.syncing = true;
  emit();
  const sent = rev;
  try {
    const { data, error } = await sb.from('progress').select('state').eq('user_id', user.id).maybeSingle();
    if (error) throw error;
    const merged = data ? merge(state, data.state) : state;
    const changed = !data || JSON.stringify(merged) !== JSON.stringify(data.state);
    if (changed) {
      const { error: e2 } = await sb.from('progress').upsert({ user_id: user.id, state: merged });
      if (e2) throw e2;
    }
    state = merge(state, merged);
    persist();
    if (rev === sent) localStorage.removeItem(dirtyKey());
    status = { ...status, online: true, netFail: false, error: '', lastSync: new Date().toISOString() };
    localStorage.setItem(P + 'last_sync', status.lastSync);
    retryStep = 0;
  } catch (e) {
    if (isNetErr(e)) status.netFail = true;
    else {
      status.error = e.message || String(e);
      if (e.status === 401 || /jwt/i.test(e.message || '')) verifySession();
    }
    retry();
  } finally {
    syncing = false;
    status.syncing = false;
    if (rev !== sent && CLOUD) setTimeout(sync, 500);
    emit();
  }
}
function retry() {
  clearTimeout(retryTimer);
  if (localStorage.getItem(dirtyKey()) !== '1' && !status.netFail) return;
  retryTimer = setTimeout(sync, RETRY[Math.min(retryStep++, RETRY.length - 1)] * 1000);
}

let sessionLost = () => {};
export const onSessionLost = (fn) => (sessionLost = fn);
// The sign-in is dropped only when Supabase itself says it is gone for good: never because of one failed
// request, a slow network or the AI. First the saved sign-in is refreshed, then checked again.
export async function verifySession() {
  if (!CLOUD || !navigator.onLine) return true;
  let { error } = await sb.auth.getUser();
  if (error && error.name !== 'AuthSessionMissingError' && [401, 403].includes(error.status)) {
    const r = await sb.auth.refreshSession().catch((e) => ({ error: e }));
    if (!r.error && r.data?.session) error = (await sb.auth.getUser()).error;
  }
  if (error && isNetErr(error)) return true;
  if (error && (error.name === 'AuthSessionMissingError' || [401, 403].includes(error.status))) {
    await sb.auth.signOut({ scope: 'local' }).catch(() => {});
    user = null;
    sessionLost();
    return false;
  }
  return true;
}

// ---------- AI tutor (Supabase Edge Function "tutor", Claude Haiku) ----------
// Answers are kept on the phone, so the same question is never paid for twice.
const AI_CACHE = 'la_ai_cache';
let aiCache = readJSON(AI_CACHE, {});
// ---------- daily reminders (Web Push, sent by the "remind" function even when the app is closed) ----------
// The choice is kept per device (a phone subscribes, not an account): la_remind = { on, hour }.
const REMIND = 'la_remind';
const fail = (code) => Object.assign(new Error(code), { code });
const inTime = (p, ms = 15000) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(fail('timeout')), ms))]);
export const remindPref = () => ({ on: false, hour: 19, ...readJSON(REMIND, {}) });
export const pushSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
export const isIOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (s.length % 4)) % 4)), (c) => c.charCodeAt(0));

export async function enableReminders(hour, lang) {
  if (!CLOUD) throw fail('local');
  if (!pushSupported()) throw fail(isIOS() && !isStandalone() ? 'ios' : 'unsupported');
  const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
  if (perm !== 'granted') throw fail('denied');
  if (!navigator.onLine) throw fail('offline');
  const reg = await inTime(navigator.serviceWorker.ready, 10000);
  let sub = await reg.pushManager.getSubscription();
  if (!sub) {
    const res = await inTime(sb.functions.invoke('remind', { method: 'GET' }));
    if (res.error || !res.data?.key) throw fail('offline');
    sub = await inTime(reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64url(res.data.key) }));
  }
  const j = sub.toJSON();
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const { error } = await inTime(sb.from('push_subs').upsert({ endpoint: j.endpoint, user_id: user.id, p256dh: j.keys.p256dh, auth: j.keys.auth, tz, hour, lang }));
  if (error) throw error;
  writeJSON(REMIND, { on: true, hour });
}

export async function disableReminders() {
  writeJSON(REMIND, { ...remindPref(), on: false });
  if (!CLOUD || !pushSupported()) return;
  const reg = await inTime(navigator.serviceWorker.ready, 10000).catch(() => null);
  const sub = await reg?.pushManager.getSubscription();
  if (!sub) return;
  await inTime(sb.from('push_subs').delete().eq('endpoint', sub.endpoint)).catch(() => {});
  await sub.unsubscribe().catch(() => {});
}

// Sends one reminder now to this account's phones.
export async function testReminder() {
  if (!navigator.onLine) throw fail('offline');
  const { data: sd } = await sb.auth.getSession();
  const token = sd.session?.access_token;
  if (!token) throw fail('signed-out');
  const res = await inTime(sb.functions.invoke('remind', { body: { test: true }, headers: { Authorization: `Bearer ${token}` } }));
  if (res.error) throw fail(res.error.context?.status ? 'error' : 'offline');
  if (!res.data?.results?.includes('sent')) throw fail('error');
}

// On start: keep this phone's subscription, time zone and language up to date (quietly).
export function refreshReminders(lang) {
  const p = remindPref();
  if (p.on && CLOUD && user && navigator.onLine && pushSupported() && Notification.permission === 'granted') enableReminders(p.hour, lang).catch(() => {});
}

export async function askAI(payload, { cache = true } = {}) {
  const key = cache && CLOUD ? JSON.stringify(payload) : ''; // test answers in local mode are never kept
  if (key && aiCache[key]) return aiCache[key].v;
  let data;
  if (!CLOUD) {
    // Local test mode: a test page may provide window.__mockAI; otherwise the AI needs the cloud.
    if (!window.__mockAI) throw Object.assign(new Error('local'), { code: 'local' });
    data = await window.__mockAI(payload);
  } else {
    if (!navigator.onLine) throw Object.assign(new Error('offline'), { code: 'offline' });
    // Send the sign-in token itself; if it is missing or old, refresh it first.
    let { data: sd } = await sb.auth.getSession();
    let token = sd.session?.access_token;
    if (!token || (sd.session.expires_at || 0) * 1000 < Date.now() + 30000) {
      const r = await sb.auth.refreshSession().catch(() => ({}));
      token = r.data?.session?.access_token || token;
    }
    if (!token) {
      if (!(await verifySession())) throw Object.assign(new Error('signed-out'), { code: 'signed-out' });
      throw new Error('signed-out');
    }
    const res = await sb.functions.invoke('tutor', { body: payload, headers: { Authorization: `Bearer ${token}` } });
    if (res.error && !res.error.context?.status) {
      const slow = /timeout/i.test(`${res.error.context?.name} ${res.error.context?.message} ${res.error.message}`);
      throw Object.assign(new Error(slow ? 'timeout' : 'offline'), { code: slow ? 'timeout' : 'offline' });
    }
    if (res.error) {
      let msg = res.error.message;
      try {
        msg = (await res.error.context.json()).error || msg;
      } catch {}
      if (res.error.context?.status === 401 && !(await verifySession())) msg = 'signed-out';
      throw new Error(msg);
    }
    data = res.data;
  }
  if (key) {
    aiCache[key] = { v: data, at: Date.now() };
    const keys = Object.keys(aiCache);
    if (keys.length > 400) keys.sort((a, b) => aiCache[a].at - aiCache[b].at).slice(0, 100).forEach((k) => delete aiCache[k]);
    writeJSON(AI_CACHE, aiCache);
  }
  return data;
}

// ---------- answers the learner marked as "also correct" (kept on the phone) ----------
const OK_ANSWERS = 'la_ok_answers';
let okAnswers = readJSON(OK_ANSWERS, {});
export const accepted = (answer) => okAnswers[answer] || [];
export function acceptAnswer(answer, given) {
  const list = okAnswers[answer] || [];
  if (!list.includes(given)) okAnswers[answer] = [...list, given].slice(-5);
  writeJSON(OK_ANSWERS, okAnswers);
}
// The AI judge is tried only when it can answer: in the cloud and online.
export const aiReady = () => CLOUD && navigator.onLine;
