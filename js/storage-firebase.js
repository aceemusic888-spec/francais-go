/* ═══════════════════════════════════════════════════════════════
   js/storage-firebase.js — Progression, IndexedDB, XP, Badges,
   Objectifs (XP & Leçons séparés), Firebase Auth & Cloud Sync
═══════════════════════════════════════════════════════════════ */

let state = {};
try { state = JSON.parse(localStorage.getItem('ff_state') || '{}'); } catch (e) { state = {}; }

function saveState() {
  localStorage.setItem('ff_state', JSON.stringify(state));
  scheduleCloudSync();
}

/* ── IndexedDB Backup hors-ligne ────────────────────────────── */
var _idb = null;
var _IDB_KEYS = ['ff_state', 'ff_srs', 'ff_favs', 'ff_xp_bonus', 'ff_streak', 'ff_daily_goal', 'ff_daily_lessons_goal'];

function _idbOpen(cb) {
  if (_idb) { cb(_idb); return; }
  try {
    var req = indexedDB.open('francaisgo', 1);
    req.onupgradeneeded = function(e) {
      var db = e.target.result;
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
    };
    req.onsuccess = function(e) { _idb = e.target.result; cb(_idb); };
    req.onerror = function() {};
  } catch (ex) {}
}

function _idbSet(key, val) {
  _idbOpen(function(db) {
    try { db.transaction('kv', 'readwrite').objectStore('kv').put(val, key); } catch (ex) {}
  });
}

function _idbGet(key, cb) {
  _idbOpen(function(db) {
    try {
      var req = db.transaction('kv', 'readonly').objectStore('kv').get(key);
      req.onsuccess = function(e) { cb(e.target.result); };
      req.onerror = function() { cb(null); };
    } catch (ex) { cb(null); }
  });
}

function _idbClear(cb) {
  var done = false;
  function finish() { if (!done) { done = true; if (cb) cb(); } }
  setTimeout(finish, 600); // sécurité anti-blocage
  _idbOpen(function(db) {
    try {
      var tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').clear();
      tx.oncomplete = finish;
      tx.onerror = finish;
    } catch (ex) { finish(); }
  });
}

var _origSetItem = localStorage.setItem.bind(localStorage);
localStorage.setItem = function(k, v) {
  _origSetItem(k, v);
  if (_IDB_KEYS.indexOf(k) !== -1) _idbSet(k, v);
};

function _idbRestoreIfNeeded() {
  if (localStorage.getItem('ff_state')) return;
  var pending = _IDB_KEYS.length;
  _IDB_KEYS.forEach(function(k) {
    _idbGet(k, function(val) {
      if (val && !localStorage.getItem(k)) _origSetItem(k, val);
      pending--;
      if (pending === 0) {
        try { state = JSON.parse(localStorage.getItem('ff_state') || '{}'); } catch (e) {}
        _normalizeDailyGoals();
      }
    });
  });
}

/* ── XP, Niveaux & Objectifs quotidiens ────────────────────── */
function getBonusXP() { return parseInt(localStorage.getItem('ff_xp_bonus') || '0', 10); }
function getXP() {
  return Object.values(state).reduce((s, v) => s + (v.score || 0) * 10, 0) + getBonusXP();
}

function getLevelInfo(xp) {
  var levels = [
    { min: 0,    icon: '🌱', fr: 'Débutant',      en: 'Beginner',     zh: '初学者' },
    { min: 200,  icon: '📖', fr: 'Apprenti',      en: 'Apprentice',   zh: '学徒' },
    { min: 500,  icon: '⭐', fr: 'Intermédiaire', en: 'Intermediate', zh: '中级' },
    { min: 1000, icon: '🔥', fr: 'Avancé',        en: 'Advanced',     zh: '高级' },
    { min: 2000, icon: '🏆', fr: 'Expert',        en: 'Expert',       zh: '专家' }
  ];
  var idx = 0;
  for (var i = levels.length - 1; i >= 0; i--) { if (xp >= levels[i].min) { idx = i; break; } }
  var lvl = levels[idx];
  var next = levels[idx + 1] || null;
  var label = lang === 'en' ? lvl.en : lang === 'zh' ? lvl.zh : lvl.fr;
  var pct = next ? Math.min(100, Math.round((xp - lvl.min) / (next.min - lvl.min) * 100)) : 100;
  return { icon: lvl.icon, label: label, pct: pct, nextXP: next ? next.min : null, idx: idx };
}

function _normalizeDailyGoals() {
  try {
    var rawXP = parseInt(localStorage.getItem('ff_daily_goal') || '', 10);
    if ([1, 2, 5].indexOf(rawXP) !== -1) {
      if (!localStorage.getItem('ff_daily_lessons_goal')) {
        localStorage.setItem('ff_daily_lessons_goal', String(rawXP));
      }
      localStorage.setItem('ff_daily_goal', '40');
    } else if (localStorage.getItem('ff_daily_goal') !== null && [20, 40, 80].indexOf(rawXP) === -1) {
      localStorage.setItem('ff_daily_goal', '40');
    }
  } catch (e) {}
}

function getDailyGoal() {
  _normalizeDailyGoals();
  var v = parseInt(localStorage.getItem('ff_daily_goal') || '40', 10);
  return [20, 40, 80].indexOf(v) !== -1 ? v : 40;
}

function setDailyGoal(n) {
  var val = [20, 40, 80].indexOf(Number(n)) !== -1 ? Number(n) : 40;
  localStorage.setItem('ff_daily_goal', String(val));
  [20, 40, 80].forEach(function(v) {
    var b = document.getElementById('goal-btn-' + v);
    if (b) b.classList.toggle('active', v === val);
  });
  scheduleCloudSync();
  if (typeof renderHome === 'function' && currentTab === 'home') renderHome();
  if (typeof showStreakToast === 'function') {
    showStreakToast('🎯 ' + (lang === 'en' ? 'Daily goal: ' + val + ' XP' : lang === 'zh' ? '每日目标：' + val + ' XP' : 'Objectif : ' + val + ' XP / jour'));
  }
}

function getDailyLessonGoal() {
  _normalizeDailyGoals();
  var v = parseInt(localStorage.getItem('ff_daily_lessons_goal') || '1', 10);
  return [1, 2, 5].indexOf(v) !== -1 ? v : 1;
}

function setDailyLessonGoal(n) {
  var val = [1, 2, 5].indexOf(Number(n)) !== -1 ? Number(n) : 1;
  localStorage.setItem('ff_daily_lessons_goal', String(val));
  if (typeof _renderGoalUI === 'function') _renderGoalUI();
  scheduleCloudSync();
  if (typeof showStreakToast === 'function') {
    showStreakToast('🎯 ' + (lang === 'en' ? 'Goal set: ' + val + ' lesson' + (val > 1 ? 's' : '') + '/day' : lang === 'zh' ? '目标设置：每天' + val + '节课' : 'Objectif : ' + val + ' leçon' + (val > 1 ? 's' : '') + '/jour'));
  }
}

function getDailyXP() {
  var today = new Date().toISOString().slice(0, 10);
  try {
    var s = JSON.parse(localStorage.getItem('ff_daily_xp') || '{}');
    return s.date === today ? (s.xp || 0) : 0;
  } catch (e) { return 0; }
}

function _addDailyXP(amount) {
  var today = new Date().toISOString().slice(0, 10);
  try {
    var s = JSON.parse(localStorage.getItem('ff_daily_xp') || '{}');
    var cur = s.date === today ? (s.xp || 0) : 0;
    var nv = cur + amount;
    var goal = getDailyGoal();
    localStorage.setItem('ff_daily_xp', JSON.stringify({ date: today, xp: nv }));
    if (cur < goal && nv >= goal && typeof showStreakToast === 'function') {
      showStreakToast(lang === 'en' ? 'Daily goal reached' : lang === 'zh' ? '今日目标达成' : 'Objectif du jour atteint');
      if (typeof fileNotif === 'function' && typeof launchConfetti === 'function') {
        fileNotif(function() { try { launchConfetti(); } catch (e) {} }, 1200);
      }
    }
  } catch (e) {}
  try {
    var hist = JSON.parse(localStorage.getItem('ff_xp_history') || '{}');
    hist[today] = (hist[today] || 0) + amount;
    var cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);
    var cutoffStr = cutoff.toISOString().slice(0, 10);
    Object.keys(hist).forEach(function(d) { if (d < cutoffStr) delete hist[d]; });
    localStorage.setItem('ff_xp_history', JSON.stringify(hist));
  } catch (e) {}
}

function showXPFloat(amount) {
  var el = document.createElement('div');
  el.className = 'xp-float';
  el.textContent = '+' + amount + ' XP';
  el.style.top = '55vh';
  document.body.appendChild(el);
  el.addEventListener('animationend', function() { el.remove(); });
}

function updateXPDisplay() {
  var xp = getXP();
  var lvl = getLevelInfo(xp);
  var el = document.getElementById('xp-display');
  if (el) el.innerHTML = xp + ' XP<span class="xp-lvl"> · ' + lvl.label + '</span>';
}

function addBonusXP(amount) {
  var total = getBonusXP() + amount;
  localStorage.setItem('ff_xp_bonus', String(total));
  showXPFloat(amount);
  _addDailyXP(amount);
  updateXPDisplay();
  scheduleCloudSync();
  if (typeof renderHome === 'function' && currentTab === 'home') renderHome();
  var xp = getXP();
  var lvl = getLevelInfo(xp);
  var prev = getLevelInfo(xp - amount);
  if (lvl.idx > prev.idx && typeof showStreakToast === 'function') {
    var lbl = lang === 'en' ? 'Level up! ' + lvl.icon + ' ' + lvl.label : lang === 'zh' ? '升级！' + lvl.icon + ' ' + lvl.label : 'Niveau suivant ! ' + lvl.icon + ' ' + lvl.label;
    setTimeout(function() { showStreakToast('🎉 ' + lbl); }, 600);
  }
}

/* ── Streak ─────────────────────────────────────────────────── */
function getTodayStr() { return new Date().toISOString().slice(0, 10); }

function updateStreak() {
  const today = getTodayStr();
  let last = localStorage.getItem('ff_last_active') || '';
  if (/^\d{10,}$/.test(last)) {
    last = new Date(Number(last)).toISOString().slice(0, 10);
    localStorage.setItem('ff_last_active', last);
  }
  let streak = parseInt(localStorage.getItem('ff_streak') || '0', 10);
  let maxStr = parseInt(localStorage.getItem('ff_streak_max') || '0', 10);
  if (last === today) return streak;
  const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  streak = (last === yest) ? streak + 1 : 1;
  if (streak > maxStr) { maxStr = streak; localStorage.setItem('ff_streak_max', String(maxStr)); }
  localStorage.setItem('ff_last_active', today);
  localStorage.setItem('ff_streak', String(streak));
  scheduleCloudSync();
  const milestones = [3, 7, 14, 30, 60, 100];
  if (milestones.includes(streak) && typeof showStreakMilestone === 'function') {
    setTimeout(function() { showStreakMilestone(streak); }, 600);
  } else if (streak > 1 && typeof showStreakToast === 'function') {
    showStreakToast(streak);
  }
  return streak;
}

/* ── Favoris, SRS, Précision & Objectifs Examens ────────────── */
function _getFavs() { try { return new Set(JSON.parse(localStorage.getItem('ff_favs') || '[]')); } catch (e) { return new Set(); } }
function _setFavs(s) { try { localStorage.setItem('ff_favs', JSON.stringify([...s])); scheduleCloudSync(); } catch (e) {} }
function isFav(fr) { return _getFavs().has(fr); }
function toggleFav(fr, btn) {
  var favs = _getFavs();
  if (favs.has(fr)) favs.delete(fr); else favs.add(fr);
  _setFavs(favs);
  if (btn) { btn.textContent = favs.has(fr) ? '❤️' : '🤍'; btn.classList.toggle('active', favs.has(fr)); }
  var badge = document.getElementById('fav-chip-badge');
  if (badge) { var c = favs.size; badge.textContent = c; badge.style.display = c > 0 ? 'inline-block' : 'none'; }
}

function _srsGet() { try { return JSON.parse(localStorage.getItem('ff_srs') || '{}'); } catch (e) { return {}; } }
function getSRSData() { return _srsGet(); }
function saveSRSData(d) { localStorage.setItem('ff_srs', JSON.stringify(d)); scheduleCloudSync(); }

function _srsUpdate(fr, correct) {
  var data = _srsGet();
  var d = data[fr] || { i: 1, e: 2.5, due: 0, reps: 0 };
  var interval = d.i || d.interval || 1;
  var ease = d.e || d.ease || 2.5;
  if (correct) {
    d.reps = (d.reps || 0) + 1;
    if (d.reps === 1) interval = 1;
    else if (d.reps === 2) interval = 6;
    else interval = Math.round(interval * ease);
    ease = Math.max(1.3, ease + 0.1);
  } else {
    d.reps = 0; interval = 1; ease = Math.max(1.3, ease - 0.2);
  }
  d.i = interval; d.interval = interval;
  d.e = ease; d.ease = ease;
  d.due = Date.now() + interval * 86400000;
  data[fr] = d;
  saveSRSData(data);
  _updateSRSBadge();
}

function _srsDueWords() {
  var data = _srsGet(), now = Date.now();
  if (typeof VOCAB === 'undefined') return [];
  return VOCAB.filter(w => data[w.fr] && data[w.fr].due <= now);
}

function _updateSRSBadge() {
  var badge = document.getElementById('srs-due-badge');
  if (!badge) return;
  var n = _srsDueWords().length;
  badge.textContent = n;
  badge.style.display = n > 0 ? 'inline-block' : 'none';
}

function _accGet() { try { return JSON.parse(localStorage.getItem('ff_accuracy') || '{}'); } catch (e) { return {}; } }
function _accUpdate(lessonId, correct, total) {
  var data = _accGet();
  data[lessonId] = { correct: correct, total: total, ts: Date.now() };
  try { localStorage.setItem('ff_accuracy', JSON.stringify(data)); } catch (e) {}
}

var SKILL_LESSONS = {
  co: [36, 56, 75],
  ce: [33, 37, 40, 41, 44, 58, 59, 85],
  eo: [32, 39, 43, 53, 56, 71, 78, 84],
  ee: [30, 38, 53, 57, 68, 69, 77, 81, 82, 83]
};
var SKILL_EXAMS = { ce: 85 };
var CE_SEUILS = { 4: 0, 5: 17, 6: 21, 7: 24, 8: 27 };

function skillLabel(s) {
  var L = {
    co: { fr: 'Compréhension orale',  en: 'Listening', zh: '听力理解' },
    ce: { fr: 'Compréhension écrite', en: 'Reading',   zh: '阅读理解' },
    eo: { fr: 'Expression orale',     en: 'Speaking',  zh: '口语表达' },
    ee: { fr: 'Expression écrite',    en: 'Writing',   zh: '书面表达' }
  };
  return (L[s] && L[s][lang]) || (L[s] && L[s].fr) || s;
}
function getTarget() {
  var v = parseInt(localStorage.getItem('ff_target') || '7', 10);
  return (v === 5 || v === 7 || v === 9) ? v : 7;
}
function cycleTarget() {
  var suite = [5, 7, 9];
  var i = suite.indexOf(getTarget());
  localStorage.setItem('ff_target', String(suite[(i + 1) % 3]));
  if (typeof renderGoalCard === 'function') renderGoalCard();
}
function getExams() { try { return JSON.parse(localStorage.getItem('ff_exams') || '{}'); } catch (e) { return {}; } }
function saveExamResult(skill, score, total) {
  if (!skill || !total) return;
  var e = getExams();
  e[skill] = { score: score, total: total, at: Date.now() };
  try { localStorage.setItem('ff_exams', JSON.stringify(e)); } catch (ex) {}
}
function nclcFromExam(skill, score, total) {
  if (skill !== 'ce') return null;
  var s = Math.round(score / total * 30);
  var niv = 4;
  [5, 6, 7, 8].forEach(function(k) { if (s >= CE_SEUILS[k]) niv = k; });
  return niv;
}
function skillCoverage(skill) {
  var ids = SKILL_LESSONS[skill] || [];
  var faits = 0;
  ids.forEach(function(id) { if (state[id] && state[id].completed) faits++; });
  return { faits: faits, total: ids.length };
}

/* ── Badges ─────────────────────────────────────────────────── */
function getEarnedBadges() { try { return JSON.parse(localStorage.getItem('ff_badges') || '[]'); } catch (e) { return []; } }
function saveEarnedBadges(arr) { localStorage.setItem('ff_badges', JSON.stringify(arr)); scheduleCloudSync(); }

function getBadgeConditions() {
  const done = Object.values(state).filter(s => s.completed).length;
  const xp = getXP();
  const streak = parseInt(localStorage.getItem('ff_streak') || '0', 10);
  const perfects = Object.entries(state).filter(([id, s]) => {
    const l = typeof LESSONS !== 'undefined' && LESSONS.find(x => x.id === parseInt(id, 10));
    return l && s.score === l.quiz.length;
  }).length;
  const freeDone = ESSENTIAL_LESSONS.every(id => state[id] && state[id].completed);
  const tcfDone = typeof LESSONS !== 'undefined' && LESSONS.filter(l => l.level === 'tcf').some(l => state[l.id] && state[l.id].completed);
  const langChanged = !!localStorage.getItem('ff_lang_changed');
  return [
    done >= 1, done >= 5, done >= 10, done >= 25, freeDone,
    perfects >= 1, perfects >= 3, perfects >= 5,
    streak >= 3, streak >= 7, streak >= 30,
    xp >= 100, xp >= 500, xp >= 1000,
    langChanged, tcfDone
  ];
}

function checkBadges() {
  const earned = getEarnedBadges();
  const ach = t('ach') || [];
  const conds = getBadgeConditions();
  let newlyEarned = null;
  conds.forEach((met, i) => {
    if (met && !earned.includes(i)) {
      earned.push(i);
      if (!newlyEarned) newlyEarned = ach[i];
    }
  });
  saveEarnedBadges(earned);
  if (newlyEarned && typeof showBadgeToast === 'function') showBadgeToast(newlyEarned);
}

/* ── Firebase Init, Auth & Sync ─────────────────────────────── */
(function() {
  const firebaseConfig = {
    apiKey: "AIzaSyDGQMrwcY0L9nxXqJL8fB0PWDZGOz-DiMg",
    authDomain: "frenchgo.firebaseapp.com",
    projectId: "frenchgo",
    storageBucket: "frenchgo.firebasestorage.app",
    messagingSenderId: "798535705126",
    appId: "1:798535705126:web:fdf97a6f0c4b80379efce7"
  };
  window._fbAuth = null; window._fbDb = null; window._fbMsg = null;
  if (typeof firebase === 'undefined') {
    window._fbIndispo = true;
    return;
  }
  try { firebase.initializeApp(firebaseConfig); } catch (e) {}
  try { window._fbAuth = firebase.auth(); }      catch (e) { window._fbAuth = null; }
  try { window._fbDb   = firebase.firestore(); } catch (e) { window._fbDb   = null; }
  try { window._fbMsg  = firebase.messaging(); } catch (e) { window._fbMsg  = null; }
})();

let _syncTimeout = null;
let _authMode = 'login';
const VAPID_KEY = 'BED7P7cbbxQGA6IAvFLth8mrjThZOOYJN5FWDhzLPJ9HvDJP1VzlOxKPr9M0-g9yWIBeuvDrBRtta85kX0oqvq4';

function registerFCMToken() {
  if (!window._fbMsg || !window._fbDb || !window._fbAuth) return;
  const user = window._fbAuth.currentUser;
  if (!user) return;
  window._fbMsg.getToken({ vapidKey: VAPID_KEY }).then(function(token) {
    if (!token) return;
    window._fcmToken = token;
    setTimeout(_sendSrsNotification, 5000);
    window._fbDb.collection('users').doc(user.uid).set({ fcmToken: token, lastActive: Date.now() }, { merge: true }).catch(() => {});
  }).catch(() => {});
}

function _sendSrsNotification() {
  try {
    var dueWords = _srsDueWords().map(w => w.fr);
    if (!dueWords.length || !window._fcmToken) return;
    fetch('/.netlify/functions/srs-reminder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: window._fcmToken, words: dueWords.slice(0, 3), lang: lang })
    }).catch(() => {});
  } catch (e) {}
}

function updateLastActive() {
  if (!window._fbDb || !window._fbAuth) return;
  const user = window._fbAuth.currentUser;
  if (!user) return;
  var payload = { lastActive: Date.now(), lang: lang || 'fr' };
  try { payload.tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) {}
  window._fbDb.collection('users').doc(user.uid).set(payload, { merge: true }).catch(() => {});
}

function scheduleCloudSync() {
  if (!window._fbAuth || !window._fbAuth.currentUser) return;
  clearTimeout(_syncTimeout);
  _syncTimeout = setTimeout(saveToCloud, 2500);
}

function saveToCloud() {
  const user = window._fbAuth && window._fbAuth.currentUser;
  if (!user || !window._fbDb) return;
  const data = {
    state: JSON.parse(localStorage.getItem('ff_state') || '{}'),
    streak: parseInt(localStorage.getItem('ff_streak') || '0', 10),
    streakMax: parseInt(localStorage.getItem('ff_streak_max') || '0', 10),
    xpBonus: getBonusXP(),
    streakDate: localStorage.getItem('ff_last_active') || '',
    lastActive: Date.now(),
    badges: JSON.parse(localStorage.getItem('ff_badges') || '[]'),
    unlocked: localStorage.getItem('ff_unlocked') === '1',
    lang: lang || 'fr',
    goal: localStorage.getItem('ff_goal') || '',
    dailyGoal: String(getDailyGoal()),
    dailyLessonsGoal: String(getDailyLessonGoal()),
    srs: JSON.parse(localStorage.getItem('ff_srs') || '{}'),
    favs: JSON.parse(localStorage.getItem('ff_favs') || '[]'),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  };
  localStorage.setItem('ff_last_sync', String(Date.now()));
  window._fbDb.collection('users').doc(user.uid).set(data, { merge: true })
    .then(() => setSyncIndicator(true))
    .catch(() => setSyncIndicator(false));
}

// Une série ne vaut qu'avec sa date : on garde la plus récente, et on la prolonge
// seulement si l'autre s'arrête exactement la veille (sinon elle est rompue).
function _mergeStreak(a, aDate, b, bDate) {
  if (!aDate || !bDate || aDate === bDate) return Math.max(a, b);
  if (aDate < bDate) return _mergeStreak(b, bDate, a, aDate);
  var veille = new Date(Date.parse(aDate) - 86400000).toISOString().slice(0, 10);
  return bDate === veille ? Math.max(a, b + 1) : a;
}

function _resetCloudDoc(uid) {
  return window._fbDb.collection('users').doc(uid).set({
    state: {}, xpBonus: 0, streak: 0, streakMax: 0, streakDate: '', badges: [],
    srs: {}, favs: [], dailyGoal: '40', dailyLessonsGoal: '1',
    goal: '', updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
}

function loadFromCloud(uid) {
  if (!window._fbDb) return;
  // Réinitialisation faite sans réseau : on vide d'abord le cloud, sinon l'ancienne progression reviendrait
  if (localStorage.getItem('ff_reset_pending') === uid) {
    _resetCloudDoc(uid).then(function() {
      localStorage.removeItem('ff_reset_pending');
      loadFromCloud(uid);
    }).catch(function() { setSyncIndicator(false); });
    return;
  }
  window._fbDb.collection('users').doc(uid).get().then(doc => {
    if (!doc.exists) { saveToCloud(); return; }
    const d = doc.data();
    const localState = JSON.parse(localStorage.getItem('ff_state') || '{}');
    const cloudState = d.state || {};
    const merged = { ...localState };
    Object.keys(cloudState).forEach(k => {
      if (!merged[k] || (cloudState[k].score || 0) > (merged[k].score || 0)) merged[k] = cloudState[k];
    });
    localStorage.setItem('ff_state', JSON.stringify(merged));
    state = merged;

    if ((d.xpBonus || 0) > getBonusXP()) localStorage.setItem('ff_xp_bonus', String(d.xpBonus));
    const ls = parseInt(localStorage.getItem('ff_streak') || '0', 10);
    const lsMax = parseInt(localStorage.getItem('ff_streak_max') || '0', 10);
    var localDate = localStorage.getItem('ff_last_active') || '';
    if (/^\d{10,}$/.test(localDate)) {
      localDate = new Date(Number(localDate)).toISOString().slice(0, 10);
      localStorage.setItem('ff_last_active', localDate);
    }
    var cloudDate = d.streakDate || (typeof d.lastActive === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d.lastActive) ? d.lastActive : '');
    localStorage.setItem('ff_streak', String(_mergeStreak(ls, localDate, d.streak || 0, cloudDate)));
    localStorage.setItem('ff_streak_max', String(Math.max(lsMax, d.streakMax || 0, parseInt(localStorage.getItem('ff_streak'), 10))));
    // Ne jamais écraser une date locale plus récente (ex. aujourd'hui) par une date cloud d'hier
    if (cloudDate && (!localDate || cloudDate > localDate)) {
      localStorage.setItem('ff_last_active', cloudDate);
    }

    const lb = JSON.parse(localStorage.getItem('ff_badges') || '[]');
    const cb = d.badges || [];
    localStorage.setItem('ff_badges', JSON.stringify([...new Set([...lb, ...cb])]));
    if (d.unlocked) localStorage.setItem('ff_unlocked', '1');

    if (d.srs) {
      var localSRS = JSON.parse(localStorage.getItem('ff_srs') || '{}');
      Object.keys(d.srs).forEach(function(k) {
        if (!localSRS[k] || (d.srs[k].due || 0) > (localSRS[k].due || 0)) localSRS[k] = d.srs[k];
      });
      localStorage.setItem('ff_srs', JSON.stringify(localSRS));
    }
    if (d.favs && Array.isArray(d.favs)) {
      var localFavs = JSON.parse(localStorage.getItem('ff_favs') || '[]');
      d.favs.forEach(function(f) { if (localFavs.indexOf(f) === -1) localFavs.push(f); });
      localStorage.setItem('ff_favs', JSON.stringify(localFavs));
    }
    if (d.dailyGoal) {
      var cloudXP = parseInt(d.dailyGoal, 10);
      if ([1, 2, 5].indexOf(cloudXP) !== -1) {
        if (!localStorage.getItem('ff_daily_lessons_goal')) localStorage.setItem('ff_daily_lessons_goal', String(cloudXP));
      } else if ([20, 40, 80].indexOf(cloudXP) !== -1 && !localStorage.getItem('ff_daily_goal')) {
        localStorage.setItem('ff_daily_goal', String(cloudXP));
      }
    }
    if (d.dailyLessonsGoal) {
      var cloudLessons = parseInt(d.dailyLessonsGoal, 10);
      if ([1, 2, 5].indexOf(cloudLessons) !== -1 && !localStorage.getItem('ff_daily_lessons_goal')) {
        localStorage.setItem('ff_daily_lessons_goal', String(cloudLessons));
      }
    }
    _normalizeDailyGoals();

    if (d.lang) { lang = d.lang; localStorage.setItem('ff_lang', d.lang); }
    if (d.goal) localStorage.setItem('ff_goal', d.goal);

    updateXPDisplay();
    updateLangBtn();
    if (typeof renderCurrentView === 'function') renderCurrentView();
    setSyncIndicator(true);
    if (window._fusionInvite) { window._fusionInvite = false; saveToCloud(); }

    // Changement de compte : on arrête d'écouter l'ancien
    if (window._firestoreUnsub && window._firestoreUid !== uid) { window._firestoreUnsub(); window._firestoreUnsub = null; }
    window._firestoreUid = uid;
    if (!window._firestoreUnsub) {
      window._firestoreUnsub = window._fbDb.collection('users').doc(uid).onSnapshot(function(snap) {
        if (!snap.exists) return;
        var snapData = snap.data();
        if (!snapData || !snapData.updatedAt) return;
        var cloudTs = snapData.updatedAt.toMillis ? snapData.updatedAt.toMillis() : 0;
        var localTs = parseInt(localStorage.getItem('ff_last_sync') || '0', 10);
        if (cloudTs <= localTs + 5000) return;
        localStorage.setItem('ff_last_sync', String(cloudTs));
        if (snapData.srs) {
          var ls = JSON.parse(localStorage.getItem('ff_srs') || '{}');
          Object.keys(snapData.srs).forEach(function(k) {
            if (!ls[k] || (snapData.srs[k].due || 0) > (ls[k].due || 0)) ls[k] = snapData.srs[k];
          });
          localStorage.setItem('ff_srs', JSON.stringify(ls));
          _updateSRSBadge();
        }
        if (snapData.favs && Array.isArray(snapData.favs)) {
          var lf = JSON.parse(localStorage.getItem('ff_favs') || '[]');
          snapData.favs.forEach(function(f) { if (lf.indexOf(f) === -1) lf.push(f); });
          localStorage.setItem('ff_favs', JSON.stringify(lf));
        }
        if (snapData.state) {
          var lst = JSON.parse(localStorage.getItem('ff_state') || '{}');
          Object.keys(snapData.state).forEach(function(k) {
            if (!lst[k] || (snapData.state[k].score || 0) > (lst[k].score || 0)) lst[k] = snapData.state[k];
          });
          localStorage.setItem('ff_state', JSON.stringify(lst));
          state = lst;
        }
        updateXPDisplay();
        if (currentTab === 'home' && typeof renderHome === 'function') renderHome();
        if (currentTab === 'vocab' && typeof renderVocab === 'function') renderVocab();
        if (currentTab === 'flashcards' && typeof renderFlashcard === 'function') renderFlashcard();
        setSyncIndicator(true);
      }, function() {});
    }
  });
}

function setSyncIndicator(ok) {
  const el = document.getElementById('sync-indicator');
  if (el) { el.textContent = ok ? '✓ Sync' : '⚠ Erreur'; el.style.color = ok ? 'var(--green)' : 'var(--red)'; }
}

if (window._fbAuth) {
  window._fbAuth.onAuthStateChanged(user => {
    updateAuthUI(user);
    if (user) loadFromCloud(user.uid);
    else if (!localStorage.getItem('ff_signed_out')) window._fbAuth.signInAnonymously().catch(() => {});
  });
  window._fbAuth.getRedirectResult().then(function(result) {
    if (result && result.user) {
      localStorage.removeItem('ff_signed_out');
      closeAuthModal();
      if (typeof showStreakToast === 'function') {
        setTimeout(() => showStreakToast(lang === 'en' ? '✅ Progress saved!' : lang === 'zh' ? '✅ 进度已保存！' : '✅ Progression sauvegardée !'), 400);
      }
    }
  }).catch(() => {});
}

function handleAvatarClick() {
  const user = window._fbAuth && window._fbAuth.currentUser;
  if (user && !user.isAnonymous && typeof showTab === 'function') showTab('settings');
  else openAuthModal();
}

// Compte invité en cours (créé automatiquement), ou null
function _invite() {
  const user = window._fbAuth && window._fbAuth.currentUser;
  return user && user.isAnonymous ? user : null;
}

// L'invité vient de devenir un vrai compte : même identifiant, donc rien à recopier
function _inviteConverti() {
  updateAuthUI(window._fbAuth.currentUser);
  saveToCloud();
}

// L'invité ouvre un compte qui existe déjà : sa progression y sera ajoutée par loadFromCloud
function _rejoindreCompte(connexion) {
  window._fusionInvite = !!_invite();
  clearTimeout(_syncTimeout); // ne rien envoyer vers le nouveau compte avant d'avoir lu son contenu
  return connexion().catch(function(err) { window._fusionInvite = false; throw err; });
}

// Ce compte Google est déjà inscrit : on s'y connecte au lieu de convertir l'invité
function _googleDejaInscrit(err) {
  if (err && err.credential && (err.code === 'auth/credential-already-in-use' || err.code === 'auth/email-already-in-use')) {
    return _rejoindreCompte(function() { return window._fbAuth.signInWithCredential(err.credential); });
  }
  throw err;
}

function updateAuthUI(user) {
  const out = document.getElementById('account-logged-out');
  const inn = document.getElementById('account-logged-in');
  if (!out || !inn) return;
  // Un invité (compte anonyme automatique) doit voir « Se connecter », pas « Se déconnecter »
  if (user && user.isAnonymous) user = null;
  const hImg = document.getElementById('header-avatar-img');
  const hIcon = document.getElementById('header-avatar-icon');
  if (user) {
    out.style.display = 'none'; inn.style.display = '';
    const nameEl = document.getElementById('account-name');
    const emailEl = document.getElementById('account-email-lbl');
    const avatarEl = document.getElementById('account-avatar');
    const avatarPh = document.getElementById('account-avatar-ph');
    // Après la conversion d'un invité, le nom et la photo Google ne sont que dans providerData
    const info = (user.providerData && user.providerData[0]) || {};
    user = { displayName: user.displayName || info.displayName, email: user.email || info.email, photoURL: user.photoURL || info.photoURL };
    if (nameEl) nameEl.textContent = user.displayName || (user.email ? user.email.split('@')[0] : 'Utilisateur');
    if (emailEl) emailEl.textContent = user.email || '';
    if (user.photoURL) {
      if (avatarEl) { avatarEl.src = user.photoURL; avatarEl.style.display = ''; }
      if (avatarPh) avatarPh.style.display = 'none';
      if (hImg) { hImg.src = user.photoURL; hImg.style.display = ''; }
      if (hIcon) hIcon.style.display = 'none';
    } else if (hIcon) {
      const label = user.displayName || user.email;
      hIcon.style.display = '';
      if (label) hIcon.textContent = label[0].toUpperCase();
    }
  } else {
    out.style.display = ''; inn.style.display = 'none';
    if (hImg) hImg.style.display = 'none';
    if (hIcon) hIcon.style.display = '';
  }
}

function openAuthModal() {
  const m = document.getElementById('auth-modal');
  if (m) { m.style.display = 'flex'; _authMode = 'login'; updateAuthModalLabels(); }
}

function closeAuthModal() {
  const m = document.getElementById('auth-modal');
  if (m) m.style.display = 'none';
  const err = document.getElementById('auth-error');
  if (err) err.textContent = '';
}

function updateAuthModalLabels() {
  const title = document.getElementById('auth-title');
  const submit = document.getElementById('auth-submit-btn');
  const toggle = document.getElementById('auth-toggle-btn');
  const pwdIn = document.getElementById('auth-password');
  if (pwdIn) pwdIn.placeholder = lang === 'en' ? 'Password' : lang === 'zh' ? '密码' : 'Mot de passe';
  if (_authMode === 'login') {
    var lbl = lang === 'en' ? 'Sign in' : lang === 'zh' ? '登录' : 'Se connecter';
    var tog = lang === 'en' ? 'No account? Sign up' : lang === 'zh' ? '没有账户？注册' : "Pas de compte ? S'inscrire";
    if (title) title.textContent = lbl;
    if (submit) submit.textContent = lbl;
    if (toggle) toggle.textContent = tog;
  } else {
    var lbl2 = lang === 'en' ? 'Sign up' : lang === 'zh' ? '注册' : "S'inscrire";
    var sub2 = lang === 'en' ? 'Create account' : lang === 'zh' ? '创建账户' : 'Créer un compte';
    var tog2 = lang === 'en' ? 'Already have an account? Sign in' : lang === 'zh' ? '已有账户？登录' : 'Déjà un compte ? Se connecter';
    if (title) title.textContent = lbl2;
    if (submit) submit.textContent = sub2;
    if (toggle) toggle.textContent = tog2;
  }
}

function toggleAuthMode() {
  _authMode = _authMode === 'login' ? 'register' : 'login';
  updateAuthModalLabels();
  const err = document.getElementById('auth-error');
  if (err) err.textContent = '';
}

function signInWithGoogle() {
  localStorage.removeItem('ff_signed_out');
  if (!window._fbAuth) return;
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.addScope('email');
    provider.addScope('profile');
    if (isStandaloneApp()) {
      window._fbAuth.signInWithRedirect(provider).catch(err => {
        const e = document.getElementById('auth-error');
        if (e) e.textContent = (err.code || '') + ' ' + err.message;
      });
    } else {
      const invite = _invite();
      (invite ? invite.linkWithPopup(provider).then(_inviteConverti).catch(_googleDejaInscrit) : window._fbAuth.signInWithPopup(provider)).then(() => closeAuthModal()).catch(err => {
        const e = document.getElementById('auth-error');
        if (e) e.textContent = (err.code || '') + ' ' + err.message;
        openAuthModal();
      });
    }
  } catch (err) {
    const e = document.getElementById('auth-error');
    if (e) e.textContent = err.message;
  }
}

function submitEmailAuth() {
  if (!window._fbAuth) return;
  const email = document.getElementById('auth-email').value.trim();
  const pwd = document.getElementById('auth-password').value;
  const errEl = document.getElementById('auth-error');
  if (!email || !pwd) {
    if (errEl) errEl.textContent = lang === 'en' ? 'Please fill all fields.' : lang === 'zh' ? '请填写所有字段。' : 'Remplis tous les champs.';
    return;
  }
  const invite = _invite();
  const action = _authMode === 'login'
    ? _rejoindreCompte(() => window._fbAuth.signInWithEmailAndPassword(email, pwd))
    : invite
      ? invite.linkWithCredential(firebase.auth.EmailAuthProvider.credential(email, pwd)).then(_inviteConverti)
      : window._fbAuth.createUserWithEmailAndPassword(email, pwd);
  action
    .then(() => {
      closeAuthModal();
      if (typeof showStreakToast === 'function') {
        setTimeout(() => showStreakToast(lang === 'en' ? '✅ Progress saved!' : lang === 'zh' ? '✅ 进度已保存！' : '✅ Progression sauvegardée !'), 400);
      }
    })
    .catch(err => {
      const msgs = lang === 'en' ? {
        'auth/email-already-in-use': 'Email already in use.',
        'auth/weak-password': 'Password too short (min 6 chars).',
        'auth/user-not-found': 'Account not found.',
        'auth/wrong-password': 'Incorrect password.',
        'auth/invalid-credential': 'Incorrect email or password.',
        'auth/invalid-email': 'Invalid email.'
      } : lang === 'zh' ? {
        'auth/email-already-in-use': '邮箱已被使用。',
        'auth/weak-password': '密码太短（至少6位）。',
        'auth/user-not-found': '账户不存在。',
        'auth/wrong-password': '密码错误。',
        'auth/invalid-credential': '邮箱或密码错误。',
        'auth/invalid-email': '邮箱无效。'
      } : {
        'auth/email-already-in-use': 'Email déjà utilisé.',
        'auth/weak-password': 'Mot de passe trop court (6 car. min).',
        'auth/user-not-found': 'Compte introuvable.',
        'auth/wrong-password': 'Mot de passe incorrect.',
        'auth/invalid-credential': 'Email ou mot de passe incorrect.',
        'auth/invalid-email': 'Email invalide.'
      };
      if (errEl) errEl.textContent = msgs[err.code] || err.message;
    });
}

var _USER_STORAGE_KEYS = [
  'ff_state', 'ff_streak', 'ff_streak_max', 'ff_badges', 'ff_dlg_progress',
  'ff_srs', 'ff_xp_bonus', 'ff_daily_xp', 'ff_tts_q', 'ff_unlocked',
  'ff_last_active', 'ff_onboarded', 'ff_lang_changed', 'ff_notif_last',
  'ff_tts_slow', 'ff_daily_goal', 'ff_daily_lessons_goal', 'ff_goal',
  'ff_target', 'ff_exams', 'ff_favs', 'ff_accuracy', 'ff_daily_done',
  'ff_last_sync', 'ff_suggest_lesson', 'ff_review_prompted', 'ff_notif_prompted',
  'ff_cert_shown_A1', 'ff_cert_shown_A2', 'ff_cert_shown_B1', 'ff_cert_shown_B2',
  'ff_sessions', 'ff_xp_history', 'ff_activity', 'ff_co'
];

function _clearAllUserKeys(includeTheme) {
  _USER_STORAGE_KEYS.forEach(function(k) {
    try { localStorage.removeItem(k); } catch (e) {}
  });
  if (includeTheme) {
    try { localStorage.removeItem('ff_dark'); localStorage.removeItem('ff_signed_out'); } catch (e) {}
  }
}

function signOutUser() {
  var msg = lang === 'en' ? 'Sign out and reset all local progress?'
          : lang === 'zh' ? '退出并重置所有本地进度？'
          : 'Se déconnecter et effacer la progression locale ?';
  showAppConfirm(msg, function() {
    if (window._firestoreUnsub) { try { window._firestoreUnsub(); } catch (e) {} window._firestoreUnsub = null; }
    _clearAllUserKeys(false);
    localStorage.setItem('ff_signed_out', '1');
    _idbClear(function() {
      if (window._fbAuth) window._fbAuth.signOut().finally(() => window.location.reload());
      else window.location.reload();
    });
  });
}

function resetAllProgress() {
  var msg = lang === 'en' ? 'Reset ALL progress? This cannot be undone.'
          : lang === 'zh' ? '重置所有进度？此操作无法撤销。'
          : "Réinitialiser TOUTE la progression ? Impossible d'annuler.";
  showAppConfirm(msg, function() {
    var finished = false, cloudVide = false;
    var user = window._fbAuth && window._fbAuth.currentUser;
    function doneReset() {
      if (finished) return;
      finished = true;
      _clearAllUserKeys(true);
      // Firestore ne garde pas ses écritures en attente après un rechargement : on note qu'il reste à vider le cloud
      if (user && window._fbDb && !cloudVide) localStorage.setItem('ff_reset_pending', user.uid);
      _idbClear(function() { window.location.reload(); });
    }

    if (user && window._fbDb) {
      try {
        _resetCloudDoc(user.uid).then(function() { cloudVide = true; doneReset(); }).catch(doneReset);
      } catch (e) { doneReset(); }
      setTimeout(doneReset, navigator.onLine ? 1200 : 150);
    } else {
      doneReset();
    }
  });
}
