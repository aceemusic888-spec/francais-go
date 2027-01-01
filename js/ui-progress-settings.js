/* ═══════════════════════════════════════════════════════════════
   js/ui-progress-settings.js — Progrès, Graphiques, Classement,
   Trophées, Certificats, PDF, Notifications (FR/EN/ZH), Réglages,
   Paywall & Onboarding
═══════════════════════════════════════════════════════════════ */

/* ── File d'attente des surcouches ──────────────────────────── */
var _fileNotifs = [], _notifEnCours = false, _toastTimer = null;

function _resultatVisible() {
  try {
    var r = document.getElementById('result-view');
    return !!(r && r.classList.contains('active'));
  } catch (e) { return false; }
}
function fileNotif(fn, duree) { _fileNotifs.push({ fn, duree: duree || 3800 }); _drainerNotifs(); }
function _drainerNotifs() {
  if (_notifEnCours || !_fileNotifs.length) return;
  if (_resultatVisible()) { setTimeout(_drainerNotifs, 1500); return; }
  var item = _fileNotifs.shift();
  _notifEnCours = true;
  try { item.fn(); } catch (e) {}
  setTimeout(() => { _notifEnCours = false; _drainerNotifs(); }, item.duree);
}
function showBadgeToast(badge) { fileNotif(() => _showBadgeToastNow(badge), 3800); }
function showStreakToast(n)    { fileNotif(() => _showStreakToastNow(n), 3600); }
function _maybePromptNotif()   { fileNotif(() => _maybePromptNotifNow(), 1000); }
function _maybeAskReview()     { fileNotif(() => _maybeAskReviewNow(), 1000); }

function _showBadgeToastNow(badge) {
  const toast = document.getElementById('badge-toast');
  if (!toast || !badge) return;
  document.getElementById('bt-emoji').textContent = badge[0] || '🏆';
  document.getElementById('bt-label').textContent = lang === 'en' ? 'Trophy unlocked!' : lang === 'zh' ? '获得成就！' : 'Trophée débloqué !';
  document.getElementById('bt-name').textContent = badge[1];
  document.getElementById('bt-desc').textContent = badge[2];
  toast.classList.add('show');
  if (_toastTimer) clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function _showStreakToastNow(n) {
  let el = document.getElementById('streak-toast');
  if (!el) { el = document.createElement('div'); el.id = 'streak-toast'; el.className = 'streak-toast'; document.body.appendChild(el); }
  el.textContent = typeof n === 'string' ? n : (lang === 'en' ? n + ' days in a row! 🔥' : lang === 'zh' ? '连续' + n + '天！🔥' : n + ' jours de suite ! 🔥');
  el.classList.add('streak-toast-show');
  setTimeout(() => el.classList.remove('streak-toast-show'), 3000);
}

function showStreakMilestone(n) {
  var msgs = {
    3:   { fire: '🔥',   msg: lang === 'en' ? '3 days in a row — great start!' : lang === 'zh' ? '连续3天——好的开始！' : '3 jours de suite — beau départ !' },
    7:   { fire: '🔥🔥', msg: lang === 'en' ? 'A full week! You are unstoppable.' : lang === 'zh' ? '整整一周！势不可挡！' : 'Une semaine entière ! Tu es inarrêtable.' },
    14:  { fire: '🔥🔥🔥', msg: lang === 'en' ? '14 days! Your French is on fire.' : lang === 'zh' ? '14天！法语突飞猛进！' : '14 jours ! Ton français brûle !' },
    30:  { fire: '🏆🔥', msg: lang === 'en' ? '30 days streak! You are a legend.' : lang === 'zh' ? '30天！你是传奇！' : '30 jours de suite ! Tu es une légende.' },
    60:  { fire: '💎🔥', msg: lang === 'en' ? '60 days — truly dedicated!' : lang === 'zh' ? '60天——真的太厉害了！' : '60 jours — une persévérance rare !' },
    100: { fire: '👑🔥', msg: lang === 'en' ? '100 DAYS! Absolute champion!' : lang === 'zh' ? '100天！绝对冠军！' : '100 JOURS ! Champion absolu !' }
  };
  var d = msgs[n] || {
    fire: '🔥',
    msg: n + (lang === 'en' ? ' days in a row!' : lang === 'zh' ? '天连续！' : ' jours de suite !')
  };
  var el = id => document.getElementById(id);
  if (el('sm-fire'))  el('sm-fire').textContent  = d.fire;
  if (el('sm-num'))   el('sm-num').textContent   = n;
  if (el('sm-lbl'))   el('sm-lbl').textContent   = lang === 'en' ? 'days in a row!' : lang === 'zh' ? '天连续！' : 'jours de suite !';
  if (el('sm-msg'))   el('sm-msg').textContent   = d.msg;
  if (el('sm-close')) el('sm-close').textContent = lang === 'en' ? '🔥 Keep going!' : lang === 'zh' ? '🔥 继续加油！' : '🔥 Continuer !';
  var ov = el('streak-milestone-overlay');
  if (ov) ov.classList.add('show');
  fileNotif(() => { try { launchConfetti(); } catch (e) {} }, 1200);
}
function closeStreakMilestone() { var ov = document.getElementById('streak-milestone-overlay'); if (ov) ov.classList.remove('show'); }

/* ── Onglet Progrès : Calendrier, Graphique XP 7j, Précision, Classement ── */
function _renderMonthCalendar() {
  var el = document.getElementById('progress-heatmap');
  if (!el) return;
  var hist = {};
  try { hist = JSON.parse(localStorage.getItem('ff_xp_history') || '{}'); } catch (e) {}
  var today = new Date(), year = today.getFullYear(), month = today.getMonth();
  var firstDay = new Date(year, month, 1).getDay(), daysInMonth = new Date(year, month + 1, 0).getDate();
  var dayNames = lang === 'en' ? ['S', 'M', 'T', 'W', 'T', 'F', 'S'] : lang === 'zh' ? ['日', '一', '二', '三', '四', '五', '六'] : ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  var monthNames = lang === 'en' ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] : lang === 'zh' ? ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'] : ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
  var xpLbl = lang === 'en' ? 'Daily XP' : lang === 'zh' ? '每日XP' : 'XP quotidien';
  var html = '<div class="card"><div style="display:flex;justify-content:space-between;margin-bottom:10px;"><span style="font-size:12px;font-weight:800;color:var(--muted);">📅 ' + monthNames[month] + ' ' + year + '</span><span style="font-size:11px;color:var(--muted);">' + xpLbl + '</span></div><div class="month-cal-grid">';
  dayNames.forEach(d => { html += '<div class="month-cal-day-lbl">' + d + '</div>'; });
  for (var e = 0; e < firstDay; e++) html += '<div></div>';
  for (var d = 1; d <= daysInMonth; d++) {
    var dateStr = year + '-' + String(month + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    var xpDay = hist[dateStr] || 0;
    var bg = xpDay > 0 ? 'rgba(31,110,92,' + (0.35 + 0.65 * Math.min(1, xpDay / 60)) + ')' : 'var(--bg-soft)';
    html += '<div class="month-cal-cell' + (d === today.getDate() ? ' today' : '') + (d > today.getDate() ? ' future' : '') + '" style="background:' + bg + '" title="' + dateStr + ': ' + xpDay + ' XP"></div>';
  }
  el.innerHTML = html + '</div></div>';
}

function _renderXPChart() {
  var xpChartEl = document.getElementById('progress-xp-chart');
  if (!xpChartEl) return;
  var hist = {};
  try { hist = JSON.parse(localStorage.getItem('ff_xp_history') || '{}'); } catch (e) {}
  var days7 = [], maxXP = 0;
  for (var di = 6; di >= 0; di--) {
    var d = new Date(); d.setDate(d.getDate() - di);
    var dStr = d.toISOString().slice(0, 10);
    var dxp = hist[dStr] || 0;
    days7.push({ date: dStr, xp: dxp, isToday: di === 0, day: d.getDate() });
    if (dxp > maxXP) maxXP = dxp;
  }
  var chartTitle = lang === 'en' ? 'XP earned — last 7 days' : lang === 'zh' ? '最近7天XP' : 'XP gagnés — 7 derniers jours';
  var html = '<div class="card"><div style="font-size:12px;font-weight:800;color:var(--muted);margin-bottom:10px;letter-spacing:0.3px;">' + chartTitle + '</div>'
    + '<div style="display:flex;align-items:flex-end;gap:6px;height:70px;">';
  days7.forEach(function(item) {
    var barH = maxXP > 0 ? Math.max(4, Math.round(item.xp / maxXP * 52)) : 4;
    var barColor = item.isToday ? 'var(--green)' : 'var(--brand)';
    var barOpacity = item.xp > 0 ? (item.isToday ? '1' : '0.45') : '0.18';
    html += '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;">'
      + '<div style="font-size:9px;font-weight:700;color:' + (item.xp > 0 ? 'var(--muted)' : 'transparent') + ';">' + item.xp + '</div>'
      + '<div style="width:100%;height:' + barH + 'px;background:' + barColor + ';opacity:' + barOpacity + ';border-radius:5px 5px 0 0;transition:height 0.4s;"></div>'
      + '<div style="font-size:10px;font-weight:700;color:' + (item.isToday ? 'var(--text)' : 'var(--muted)') + ';">' + item.day + '</div>'
      + '</div>';
  });
  xpChartEl.innerHTML = html + '</div></div>';
}

function _renderAccuracyStats() {
  var el = document.getElementById('progress-accuracy');
  if (!el) return;
  var entries = Object.entries(_accGet()).filter(kv => kv[1].total > 0);
  if (!entries.length) { el.innerHTML = ''; return; }
  entries.sort((a, b) => (b[1].correct / b[1].total) - (a[1].correct / a[1].total));
  var top3 = entries.slice(0, 3);
  var bot3 = entries.length > 3 ? entries.slice(-3).reverse() : entries.filter(kv => (kv[1].correct / kv[1].total) < 0.8).reverse();
  var title = lang === 'en' ? 'Accuracy by lesson' : lang === 'zh' ? '各课精确率' : 'Précision par leçon';
  var bestLbl = lang === 'en' ? 'Best' : lang === 'zh' ? '最佳' : 'Meilleures';
  var worstLbl = lang === 'en' ? 'Needs work' : lang === 'zh' ? '需要练习' : 'À retravailler';

  function makeBar(kv) {
    var id = parseInt(kv[0], 10), l = LESSONS.find(x => x.id === id);
    var name = l ? (lang === 'en' && l.title_en ? l.title_en : lang === 'zh' && TITLES_ZH[id] ? TITLES_ZH[id].title : l.title) : ('Leçon ' + id);
    var pct = Math.round(kv[1].correct / kv[1].total * 100);
    var color = pct >= 80 ? 'var(--green)' : pct >= 60 ? 'var(--amber)' : 'var(--red)';
    return '<div class="acc-bar-wrap"><span class="acc-bar-label">' + _esc(name) + '</span><div class="acc-bar-bg"><div class="acc-bar-fill" style="width:' + pct + '%;background:' + color + ';"></div></div><span class="acc-bar-pct" style="color:' + color + '">' + pct + '%</span></div>';
  }
  el.innerHTML = '<div class="card">'
    + '<div style="font-size:12px;font-weight:800;color:var(--muted);margin-bottom:10px;">' + title + '</div>'
    + '<div style="font-size:11px;font-weight:700;color:var(--green);margin-bottom:6px;">🏆 ' + bestLbl + '</div>'
    + top3.map(makeBar).join('')
    + (bot3.length ? '<div style="font-size:11px;font-weight:700;color:var(--amber);margin:12px 0 6px;">⚠️ ' + worstLbl + '</div>' + bot3.map(makeBar).join('') : '')
    + '</div>';
}

function _weekKey() {
  var now = new Date(), jan1 = new Date(now.getFullYear(), 0, 1);
  return now.getFullYear() + 'W' + String(Math.ceil((((now - jan1) / 86400000) + jan1.getDay() + 1) / 7)).padStart(2, '0');
}
function _saveWeeklyXP() {
  try {
    var db = window._fbDb, user = window._fbAuth && window._fbAuth.currentUser;
    if (!db || !user) return;
    var uname = (user.displayName || '').trim().split(/[\s@]+/)[0] || 'Anonyme';
    db.collection('leaderboard').doc(_weekKey()).collection('users').doc(user.uid).set({ xp: getXP(), name: uname, ts: Date.now() }, { merge: true }).catch(() => {});
  } catch (e) {}
}
function renderLeaderboard() {
  var el = document.getElementById('progress-leaderboard');
  if (!el) return;
  var title = lang === 'en' ? '🏅 Weekly Leaderboard' : lang === 'zh' ? '🏅 每周排行榜' : '🏅 Classement de la semaine';
  var db = window._fbDb, user = window._fbAuth && window._fbAuth.currentUser;
  if (!db || !user) {
    var signMsg = lang === 'en' ? 'Sign in to join the leaderboard' : lang === 'zh' ? '登录参与排行榜' : 'Connecte-toi pour rejoindre le classement';
    el.innerHTML = '<div class="card"><div style="font-size:12px;font-weight:800;color:var(--muted);margin-bottom:8px;">' + title + '</div><div style="font-size:13px;color:var(--muted);text-align:center;">' + signMsg + '</div></div>';
    return;
  }
  el.innerHTML = '<div class="card"><div style="font-size:12px;font-weight:800;color:var(--muted);margin-bottom:10px;">' + title + '</div><div id="leaderboard-rows"></div></div>';
  db.collection('leaderboard').doc(_weekKey()).collection('users').orderBy('xp', 'desc').limit(10).get().then(snap => {
    var rows = []; snap.forEach(doc => rows.push(Object.assign({ id: doc.id }, doc.data())));
    var re = document.getElementById('leaderboard-rows');
    if (!re) return;
    if (!rows.length) {
      re.innerHTML = '<div style="color:var(--muted);font-size:13px;text-align:center;">' + (lang === 'en' ? 'Be the first!' : lang === 'zh' ? '成为第一个！' : 'Sois le premier !') + '</div>';
      return;
    }
    var medals = ['🥇', '🥈', '🥉'];
    re.innerHTML = rows.map((r, i) => {
      var isMe = r.id === user.uid;
      return '<div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--border);' + (isMe ? 'font-weight:900;' : '') + '">'
        + '<span style="width:24px;text-align:center;">' + (medals[i] || (i + 1) + '.') + '</span>'
        + '<span style="flex:1;color:' + (isMe ? 'var(--brand)' : 'var(--text)') + ';">' + _esc(/@/.test(r.name || '') ? 'Anonyme' : (r.name || '—')) + '</span>'
        + '<span style="font-weight:800;color:var(--brand);">' + (Number(r.xp) || 0) + ' XP</span></div>';
    }).join('');
  }).catch(() => {
    var re = document.getElementById('leaderboard-rows');
    if (re) re.innerHTML = '<div style="color:var(--muted);font-size:13px;text-align:center;">' + (lang === 'en' ? 'Could not load' : lang === 'zh' ? '加载失败' : 'Impossible de charger') + '</div>';
  });
}

function renderProgress() {
  try {
    updateXPDisplay();
    const xp = getXP(), done = Object.values(state).filter(s => s.completed).length;
    const streak = parseInt(localStorage.getItem('ff_streak') || '0', 10);
    const scored = Object.entries(state).filter(([, s]) => s.score > 0);
    let avgScore = 0;
    if (scored.length) {
      avgScore = Math.round(scored.reduce((sum, [id, s]) => {
        const l = LESSONS.find(x => x.id === parseInt(id, 10));
        return sum + (l ? s.score / l.quiz.length * 100 : 0);
      }, 0) / scored.length);
    }
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('stat-xp', xp); set('stat-done', done); set('stat-streak', streak); set('stat-avg', scored.length ? avgScore + '%' : '—');
    set('lbl-xp', t('xpLbl')); set('lbl-done', t('doneLbl'));
    set('lbl-streak', lang === 'en' ? 'Streak' : lang === 'zh' ? '连续天数' : 'Série');
    set('lbl-avg', lang === 'en' ? 'Avg score' : lang === 'zh' ? '平均分' : 'Score moy.');
    set('lbl-level-progress', lang === 'en' ? 'Progress by level' : lang === 'zh' ? '各级别进度' : 'Progression par niveau');
    ['beginner', 'intermediate', 'advanced', 'tcf'].forEach(lv => {
      const lvL = LESSONS.filter(l => l.level === lv), lvD = lvL.filter(l => state[l.id] && state[l.id].completed).length;
      const lvP = lvL.length ? Math.round(lvD / lvL.length * 100) : 0;
      const fill = document.getElementById('fill-lv-' + lv), pctEl = document.getElementById('pct-lv-' + lv), lblEl = document.getElementById('lbl-lv-' + lv);
      if (fill) fill.style.width = lvP + '%';
      if (pctEl) pctEl.textContent = lvP + '%';
      if (lblEl) lblEl.textContent = lv === 'beginner' ? t('beginner') : lv === 'intermediate' ? t('intermediate') : lv === 'advanced' ? t('advanced') : 'TCF/TEF';
    });
    _renderMonthCalendar();
    _renderXPChart();
    _renderAccuracyStats();
    renderLeaderboard();
    _saveWeeklyXP();
    _updateSRSBadge();
    set('share-streak-btn', lang === 'en' ? '📤 Share my streak' : lang === 'zh' ? '📤 分享连续天数' : '📤 Partager mon streak');
    var pdfBtn = document.getElementById('pdf-report-btn');
    if (pdfBtn) pdfBtn.textContent = '📄 ' + (lang === 'en' ? 'Download Progress Report' : lang === 'zh' ? '下载学习报告' : 'Télécharger le rapport PDF');

    set('lbl-achievements', t('achievements') + ' ' + getEarnedBadges().length + '/16');
    const ach = t('ach') || [], cats = t('achCats') || [], conds = getBadgeConditions();
    const catKeys = ['progression', 'performance', 'streak', 'xp', 'special'];
    const achEl = document.getElementById('achievements');
    if (achEl) {
      achEl.innerHTML = catKeys.map((cat, ci) => {
        const catBadges = ach.map((a, i) => ({ a, i })).filter(({ a }) => a[3] === cat);
        return '<div class="badge-cat-title">' + (cats[ci] || cat) + '</div><div class="badge-grid">'
          + catBadges.map(({ a, i }) => '<div class="badge-card ' + (conds[i] ? 'earned' : 'locked') + '">'
            + (conds[i] ? '<div class="badge-check">✓</div>' : '')
            + '<div class="badge-emoji">' + a[0] + '</div><div class="badge-name">' + _esc(a[1]) + '</div><div class="badge-desc">' + _esc(a[2]) + '</div></div>').join('')
          + '</div>';
      }).join('');
    }
  } catch (e) { console.warn('[FG] renderProgress error:', e); }
}

function shareStreak() {
  try {
    var streak = parseInt(localStorage.getItem('ff_streak') || '0', 10), lvl = getLevelInfo(getXP());
    var canvas = document.createElement('canvas'); canvas.width = 600; canvas.height = 400;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#132F38'; ctx.fillRect(0, 0, 600, 400);
    ctx.textAlign = 'center'; ctx.fillStyle = '#FAF7F0'; ctx.font = 'bold 28px Georgia'; ctx.fillText('FrenchGo', 300, 90);
    ctx.fillStyle = '#F2B45C'; ctx.font = 'bold 84px Georgia'; ctx.fillText(streak + ' 🔥', 300, 210);
    ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 22px sans-serif';
    ctx.fillText(lang === 'en' ? 'day streak!' : lang === 'zh' ? '天连续！' : 'jours de série !', 300, 260);
    ctx.fillStyle = '#A6DFEB'; ctx.font = 'bold 18px sans-serif'; ctx.fillText(lvl.label + ' · ' + getXP() + ' XP', 300, 310);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = '14px sans-serif'; ctx.fillText('frenchgoprep.com', 300, 360);
    canvas.toBlob(blob => {
      var shareTxt = streak + (lang === 'en' ? ' day streak on FrenchGo!' : lang === 'zh' ? '天法语学习连续！' : ' jours de série sur FrenchGo !');
      if (navigator.share && blob) navigator.share({ title: 'FrenchGo', text: shareTxt, files: [new File([blob], 'frenchgo-streak.png', { type: 'image/png' })] }).catch(() => {});
      else { var a = document.createElement('a'); a.download = 'frenchgo-streak.png'; a.href = canvas.toDataURL('image/png'); a.click(); }
    });
  } catch (e) { showStreakToast(lang === 'en' ? 'Could not share' : lang === 'zh' ? '无法分享' : 'Impossible de partager'); }
}

function _maybeAskReviewNow() {
  if (localStorage.getItem('ff_review_prompted')) return;
  var done = Object.values(state).filter(s => s.completed).length;
  if (done < 5) return;
  localStorage.setItem('ff_review_prompted', '1');
  setTimeout(function() {
    if (document.getElementById('review-overlay')) return;
    var overlay = document.createElement('div');
    overlay.id = 'review-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(19,47,56,0.6);z-index:9500;display:flex;align-items:flex-end;justify-content:center;';
    var box = document.createElement('div');
    box.style.cssText = 'background:var(--card);border-radius:24px 24px 0 0;padding:28px 24px 40px;width:100%;max-width:480px;text-align:center;';
    var titleLbl = lang === 'en' ? 'Enjoying FrenchGo? ⭐' : lang === 'zh' ? '喜欢FrenchGo吗？⭐' : 'Tu aimes FrenchGo ? ⭐';
    var subLbl = lang === 'en' ? 'A quick rating helps us reach more learners!' : lang === 'zh' ? '评分帮助我们触达更多学习者！' : "Un avis rapide nous aide à toucher plus d'apprenants !";
    var rateLbl = lang === 'en' ? '⭐ Rate on Play Store' : lang === 'zh' ? '⭐ 在Play商店评分' : '⭐ Donner un avis';
    var laterLbl = lang === 'en' ? 'Later' : lang === 'zh' ? '稍后' : 'Plus tard';
    box.innerHTML = '<div style="font-size:20px;font-weight:900;color:var(--text);margin-bottom:8px;">' + titleLbl + '</div>'
      + '<div style="font-size:14px;color:var(--muted);margin-bottom:22px;line-height:1.5;">' + subLbl + '</div>'
      + '<button onclick="window.open(\'market://details?id=com.frenchgo.app\',\'_blank\');document.getElementById(\'review-overlay\').remove();" class="btn-primary" style="margin-bottom:10px;">' + rateLbl + '</button>'
      + '<button onclick="document.getElementById(\'review-overlay\').remove();" style="display:block;width:100%;padding:12px;border:none;background:none;font-size:14px;font-weight:600;color:var(--muted);cursor:pointer;">' + laterLbl + '</button>';
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  }, 1500);
}

/* ── Certificats & Rapport PDF ──────────────────────────────── */
var _CERT_LEVELS = {
  A1: { label: 'A1 — Débutant',     lessonRange: [1, 20],  color: '#1F6E5C', emoji: '🌱' },
  A2: { label: 'A2 — Élémentaire',  lessonRange: [21, 40], color: '#25638A', emoji: '📘' },
  B1: { label: 'B1 — Intermédiaire',lessonRange: [41, 60], color: '#1D444F', emoji: '⭐' },
  B2: { label: 'B2 — Avancé',       lessonRange: [61, 80], color: '#A66312', emoji: '🏆' }
};

function checkLevelComplete(lessonId) {
  try {
    for (var lvl in _CERT_LEVELS) {
      var def = _CERT_LEVELS[lvl], r = def.lessonRange;
      if (lessonId < r[0] || lessonId > r[1]) continue;
      var levelLessons = LESSONS.filter(l => l.id >= r[0] && l.id <= r[1]);
      var allDone = levelLessons.length > 0 && levelLessons.every(l => state[l.id] && state[l.id].completed);
      if (allDone && !localStorage.getItem('ff_cert_shown_' + lvl)) {
        localStorage.setItem('ff_cert_shown_' + lvl, '1');
        window._certLevel = lvl;
        var modal = document.getElementById('cert-modal');
        if (document.getElementById('cert-modal-emoji')) document.getElementById('cert-modal-emoji').textContent = def.emoji;
        if (document.getElementById('cert-modal-title')) document.getElementById('cert-modal-title').textContent = lang === 'en' ? 'Level ' + lvl + ' complete!' : lang === 'zh' ? lvl + '级完成！' : 'Niveau ' + lvl + ' complété !';
        if (document.getElementById('cert-modal-sub')) document.getElementById('cert-modal-sub').textContent = lang === 'en' ? "You've mastered all " + lvl + ' lessons 🎉' : lang === 'zh' ? '你已掌握所有' + lvl + '课程 🎉' : 'Tu maîtrises toutes les leçons ' + lvl + ' 🎉';
        if (modal) setTimeout(() => modal.classList.add('active'), 1200);
      }
    }
  } catch (e) {}
}

function downloadCertificate() {
  try {
    var level = window._certLevel || 'A1', def = _CERT_LEVELS[level];
    if (!def) return;
    var canvas = document.createElement('canvas'); canvas.width = 900; canvas.height = 640;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FAF7F0'; ctx.fillRect(0, 0, 900, 640);
    ctx.strokeStyle = def.color; ctx.lineWidth = 8; ctx.strokeRect(18, 18, 864, 604);
    ctx.fillStyle = def.color; ctx.fillRect(18, 18, 864, 90);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 30px Georgia,serif'; ctx.textAlign = 'center';
    ctx.fillText('FrenchGo — Certificat de Réussite', 450, 72);
    ctx.font = '70px Arial,sans-serif'; ctx.fillText(def.emoji, 450, 210);
    ctx.font = 'bold 48px Georgia,serif'; ctx.fillStyle = '#132F38'; ctx.fillText('Niveau ' + level, 450, 282);
    ctx.font = '22px Arial,sans-serif'; ctx.fillStyle = '#5B696B'; ctx.fillText(def.label, 450, 320);
    var uname = '';
    try { uname = window._fbAuth && window._fbAuth.currentUser && (window._fbAuth.currentUser.displayName || window._fbAuth.currentUser.email) || ''; } catch (e) {}
    if (uname) {
      ctx.font = 'italic 18px Arial'; ctx.fillStyle = '#5B696B'; ctx.fillText('Décerné à', 450, 378);
      ctx.font = 'bold 28px Georgia,serif'; ctx.fillStyle = '#132F38'; ctx.fillText(uname, 450, 416);
    }
    ctx.font = '16px Arial'; ctx.fillStyle = '#5B696B';
    ctx.fillText(new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' }), 450, uname ? 456 : 400);
    ctx.font = '14px Arial'; ctx.fillStyle = def.color; ctx.fillText('frenchgoprep.com', 450, 596);
    var link = document.createElement('a');
    link.download = 'FrenchGo_Certificat_' + level + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (e) { showStreakToast(lang === 'en' ? 'Certificate error' : lang === 'zh' ? '证书生成失败' : 'Erreur génération certificat'); }
}

function downloadProgressPDF() {
  try {
    var xp = getXP(), done = Object.values(state).filter(s => s.completed).length;
    var streak = parseInt(localStorage.getItem('ff_streak') || '0', 10);
    var today = new Date().toLocaleDateString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'fr-FR', { year: 'numeric', month: 'long', day: 'numeric' });
    var scored = Object.entries(state).filter(e => e[1].score > 0);
    var avgScore = scored.length ? Math.round(scored.reduce((sum, e) => {
      var l = LESSONS.find(x => x.id === parseInt(e[0], 10));
      return sum + (l ? e[1].score / l.quiz.length * 100 : 0);
    }, 0) / scored.length) : 0;
    var srsCount = Object.keys(_srsGet()).length, favCount = _getFavs().size;

    var title = lang === 'en' ? 'FrenchGo — Progress Report' : lang === 'zh' ? 'FrenchGo——学习报告' : 'FrenchGo — Rapport de progression';
    var html = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' + title + '</title>'
      + '<style>body{font-family:Arial,sans-serif;max-width:700px;margin:40px auto;color:#182B33;line-height:1.6;}h1{color:#1D444F;border-bottom:3px solid #1D444F;padding-bottom:10px;}.stat-row{display:flex;gap:14px;flex-wrap:wrap;margin:16px 0;}.stat-box{flex:1;min-width:110px;background:#FAF7F0;border:1px solid #E4DDD0;border-radius:12px;padding:14px;text-align:center;}.stat-num{font-size:1.7rem;font-weight:800;color:#1D444F;}.stat-lbl{font-size:0.8rem;color:#5B696B;margin-top:4px;}.lesson-row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #e5e7eb;font-size:0.9rem;}</style></head><body>'
      + '<h1>' + title + '</h1><p style="color:#5B696B;">' + today + '</p>'
      + '<div class="stat-row">'
      + '<div class="stat-box"><div class="stat-num">' + xp + '</div><div class="stat-lbl">XP</div></div>'
      + '<div class="stat-box"><div class="stat-num">' + done + '</div><div class="stat-lbl">' + (lang === 'en' ? 'Lessons done' : lang === 'zh' ? '已完成课程' : 'Leçons terminées') + '</div></div>'
      + '<div class="stat-box"><div class="stat-num">' + streak + '🔥</div><div class="stat-lbl">' + (lang === 'en' ? 'Day streak' : lang === 'zh' ? '连续天数' : 'Série') + '</div></div>'
      + '<div class="stat-box"><div class="stat-num">' + (avgScore || '—') + (avgScore ? '%' : '') + '</div><div class="stat-lbl">' + (lang === 'en' ? 'Avg score' : lang === 'zh' ? '平均成绩' : 'Score moy.') + '</div></div>'
      + '<div class="stat-box"><div class="stat-num">' + srsCount + '</div><div class="stat-lbl">' + (lang === 'en' ? 'SRS words' : lang === 'zh' ? 'SRS词汇' : 'Mots SRS') + '</div></div>'
      + '<div class="stat-box"><div class="stat-num">' + favCount + '</div><div class="stat-lbl">' + (lang === 'en' ? 'Favorites' : lang === 'zh' ? '收藏' : 'Favoris') + '</div></div></div>'
      + '<h2>' + (lang === 'en' ? 'Completed Lessons' : lang === 'zh' ? '已完成的课程' : 'Leçons terminées') + '</h2>'
      + (scored.slice(0, 25).map(e => {
          var l = LESSONS.find(x => x.id === parseInt(e[0], 10));
          if (!l) return '';
          var pct = Math.round(e[1].score / l.quiz.length * 100);
          return '<div class="lesson-row"><span>' + _esc(lang === 'en' && l.title_en ? l.title_en : lang === 'zh' && TITLES_ZH[l.id] ? TITLES_ZH[l.id].title : l.title) + '</span><strong>' + pct + '%</strong></div>';
        }).join('') || '<p>' + (lang === 'en' ? 'No lessons completed yet.' : lang === 'zh' ? '还没有完成课程。' : 'Aucune leçon terminée.') + '</p>')
      + '<p style="margin-top:32px;font-size:0.8rem;color:#9ca3af;text-align:center;">FrenchGo · frenchgoprep.com</p></body></html>';

    var blob = new Blob([html], { type: 'text/html' }), url = URL.createObjectURL(blob);
    var a = document.createElement('a'); a.href = url; a.download = 'frenchgo-rapport-' + new Date().toISOString().slice(0, 10) + '.html';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
    showStreakToast('📄 ' + (lang === 'en' ? 'Report downloaded! Open it and print as PDF.' : lang === 'zh' ? '报告已下载！用浏览器打印为PDF。' : 'Rapport téléchargé ! Ouvre-le et imprime en PDF.'), 3800);
  } catch (e) { showStreakToast(lang === 'en' ? 'PDF generation failed' : lang === 'zh' ? '报告生成失败' : 'Erreur génération PDF'); }
}

/* ── Notifications (FR / EN / ZH complets) ──────────────────── */
function initNotifications() {
  const toggle = document.getElementById('notif-toggle');
  if (toggle) toggle.classList.toggle('on', localStorage.getItem('ff_notif') === '1');
}

async function _maybePromptNotifNow() {
  try {
    if (!('Notification' in window) || localStorage.getItem('ff_notif') === '1' || localStorage.getItem('ff_notif_prompted')) return;
    if (!Object.values(state).some(v => v && v.completed)) return;
    localStorage.setItem('ff_notif_prompted', '1');
    var msg = lang === 'en' ? '🔔 Get daily reminders to practice French?' : lang === 'zh' ? '🔔 开启每日法语练习提醒？' : '🔔 Recevoir des rappels quotidiens pour pratiquer ?';
    var yes = lang === 'en' ? 'Yes, remind me' : lang === 'zh' ? '好，提醒我' : 'Oui, me rappeler';
    var no = lang === 'en' ? 'Not now' : lang === 'zh' ? '暂时不用' : 'Pas maintenant';
    var card = document.createElement('div');
    card.id = 'notif-prompt-card';
    card.style.cssText = 'position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:var(--card);border-radius:16px;padding:14px 18px;box-shadow:0 8px 32px rgba(0,0,0,0.18);z-index:500;max-width:320px;width:90%;border:1px solid var(--border);';
    card.innerHTML = '<div style="font-size:14px;font-weight:700;color:var(--text);margin-bottom:10px;">' + msg + '</div>'
      + '<div style="display:flex;gap:8px;"><button id="notif-yes-btn" style="flex:1;padding:9px;background:var(--brand);color:#fff;border:none;border-radius:10px;font-weight:700;cursor:pointer;">' + yes + '</button>'
      + '<button id="notif-no-btn" style="flex:1;padding:9px;background:var(--bg-soft);color:var(--text);border:none;border-radius:10px;font-weight:700;cursor:pointer;">' + no + '</button></div>';
    document.body.appendChild(card);
    document.getElementById('notif-yes-btn').onclick = () => { card.remove(); toggleNotifications(); };
    document.getElementById('notif-no-btn').onclick = () => card.remove();
    setTimeout(() => { if (card.parentNode) card.remove(); }, 8000);
  } catch (e) {}
}

async function toggleNotifications() {
  const toggle = document.getElementById('notif-toggle'), current = localStorage.getItem('ff_notif') === '1';
  if (!current) {
    if (!('Notification' in window)) {
      showStreakToast(lang === 'en' ? 'Notifications not supported on this browser.' : lang === 'zh' ? '此浏览器不支持通知。' : 'Notifications non supportées sur ce navigateur.');
      return;
    }
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') {
      showStreakToast(lang === 'en' ? 'Allow notifications in your browser settings.' : lang === 'zh' ? '请在浏览器设置中允许通知。' : 'Autorise les notifications dans les paramètres du navigateur.');
      return;
    }
    localStorage.setItem('ff_notif', '1');
    localStorage.setItem('ff_notif_last', String(Date.now()));
    if (toggle) toggle.classList.add('on');
    registerFCMToken();
    scheduleStreakReminder();
    new Notification('FrenchGo', {
      body: lang === 'en' ? "Notifications enabled! We'll remind you to practice every day."
          : lang === 'zh' ? '通知已开启！我们每天提醒您练习。'
          : 'Notifications activées ! On vous rappellera de pratiquer chaque jour.',
      icon: '/icon-192.png'
    });
  } else {
    localStorage.setItem('ff_notif', '0');
    if (toggle) toggle.classList.remove('on');
  }
}

function scheduleStreakReminder() {
  if (localStorage.getItem('ff_notif') !== '1' || !('Notification' in window) || Notification.permission !== 'granted') return;
  setTimeout(() => {
    const streak = parseInt(localStorage.getItem('ff_streak') || '0', 10);
    const body = streak > 0
      ? (lang === 'en' ? `Keep your ${streak}-day streak alive! 🔥` : lang === 'zh' ? `保持您${streak}天的连续学习！🔥` : `Maintenez votre série de ${streak} jours ! 🔥`)
      : (lang === 'en' ? 'Time to learn French today!' : lang === 'zh' ? '今天该学法语了！' : "C'est l'heure de pratiquer le français !");
    new Notification('FrenchGo', { body, icon: '/icon-192.png' });
    localStorage.setItem('ff_notif_last', String(Date.now()));
    scheduleStreakReminder();
  }, 23 * 60 * 60 * 1000);
}

function checkPendingNotification() {
  if (localStorage.getItem('ff_notif') !== '1' || !('Notification' in window) || Notification.permission !== 'granted') return;
  const last = parseInt(localStorage.getItem('ff_notif_last') || '0', 10);
  if (Date.now() - last > 20 * 60 * 60 * 1000) {
    const streak = parseInt(localStorage.getItem('ff_streak') || '0', 10);
    const body = streak > 0
      ? (lang === 'en' ? `Welcome back! Keep your ${streak}-day streak! 🔥` : lang === 'zh' ? `欢迎回来！保持${streak}天！🔥` : `Bon retour ! Maintenez votre série de ${streak} jours ! 🔥`)
      : (lang === 'en' ? 'Welcome back! Ready to learn French?' : lang === 'zh' ? '欢迎回来！准备好学法语了吗？' : 'Bon retour ! Prêt(e) à pratiquer ?');
    new Notification('FrenchGo', { body, icon: '/icon-192.png' });
    localStorage.setItem('ff_notif_last', String(Date.now()));
  }
  scheduleStreakReminder();
}

/* ── Modes Quiz & Réglages ──────────────────────────────────── */
var _typingMode = !!parseInt(localStorage.getItem('ff_typing_mode') || '0', 10);
var _listenMode = !!parseInt(localStorage.getItem('ff_listen_mode') || '0', 10);

function toggleTypingMode() {
  _typingMode = !_typingMode;
  localStorage.setItem('ff_typing_mode', _typingMode ? '1' : '0');
  var tog = document.getElementById('typing-toggle'); if (tog) tog.classList.toggle('on', _typingMode);
  showStreakToast(lang === 'en' ? (_typingMode ? 'Typing mode ON' : 'Typing mode OFF')
    : lang === 'zh' ? (_typingMode ? '打字模式开启' : '打字模式关闭')
    : (_typingMode ? 'Mode frappe activé' : 'Mode frappe désactivé'));
}

function toggleListenMode() {
  _listenMode = !_listenMode;
  localStorage.setItem('ff_listen_mode', _listenMode ? '1' : '0');
  var tog = document.getElementById('listen-toggle'); if (tog) tog.classList.toggle('on', _listenMode);
  showStreakToast(lang === 'en' ? (_listenMode ? 'Listen mode ON' : 'Listen mode OFF')
    : lang === 'zh' ? (_listenMode ? '听力模式开启' : '听力模式关闭')
    : (_listenMode ? 'Mode écoute activé' : 'Mode écoute désactivé'));
}

function _renderGoalUI() {
  var goal = getDailyLessonGoal();
  [1, 2, 5].forEach(n => {
    var btn = document.getElementById('goal-btn-' + n);
    if (btn) {
      btn.classList.toggle('active', n === goal);
      btn.textContent = n + ' / ' + (lang === 'en' ? 'day' : lang === 'zh' ? '天' : 'jour');
    }
  });
  var done = Object.values(state).filter(s => s.completed).length, total = LESSONS.length;
  var remaining = Math.max(0, total - done), days = remaining > 0 ? Math.ceil(remaining / goal) : 0;
  var plan = document.getElementById('goal-plan-preview');
  if (plan) {
    if (days > 0) {
      var fin = new Date(); fin.setDate(fin.getDate() + days);
      var finStr = fin.toLocaleDateString(lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'fr-FR', { month: 'short', day: 'numeric' });
      plan.textContent = lang === 'en' ? `At this pace, you'll finish all ${total} lessons by ${finStr}` : lang === 'zh' ? `照这个节奏，你将在${finStr}前完成全部${total}节课` : `À ce rythme, tu finiras les ${total} leçons vers le ${finStr}`;
    } else {
      plan.textContent = lang === 'en' ? '🎉 All lessons completed!' : lang === 'zh' ? '🎉 所有课程已完成！' : '🎉 Toutes les leçons terminées !';
    }
  }
  var set = (id, v) => { var e = document.getElementById(id); if (e) e.textContent = v; };
  set('set-lbl-goal-perso', lang === 'en' ? '🎯 Personal Goal' : lang === 'zh' ? '🎯 个人目标' : '🎯 Objectif personnalisé');
  set('set-lbl-goal-daily', lang === 'en' ? 'Lessons per day' : lang === 'zh' ? '每天课程数' : 'Leçons par jour');
  set('set-lbl-goal-daily-sub', lang === 'en' ? 'Customize your study plan' : lang === 'zh' ? '自定义学习计划' : 'Adapte ton plan de révision');
}

function renderSettings() {
  try {
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('set-lbl-lang', lang === 'en' ? 'Language' : lang === 'zh' ? '语言' : 'Langue');
    set('set-lbl-lang-sub', lang === 'en' ? 'Interface language' : lang === 'zh' ? '界面语言' : "Langue de l'interface");
    set('set-lbl-appearance', lang === 'en' ? 'Appearance' : lang === 'zh' ? '外观' : 'Apparence');
    set('set-lbl-dark', lang === 'en' ? 'Dark mode' : lang === 'zh' ? '深色模式' : 'Mode sombre');
    set('set-lbl-dark-sub', lang === 'en' ? 'Reduce brightness' : lang === 'zh' ? '降低亮度' : 'Réduire la luminosité');
    set('set-lbl-sound', lang === 'en' ? 'Sounds' : lang === 'zh' ? '音效' : 'Sons');
    set('set-lbl-sound-sub', lang === 'en' ? 'Sound feedback and jingles' : lang === 'zh' ? '答题音效与结果提示音' : 'Retours sonores et jingles');
    set('set-lbl-fontsize', lang === 'en' ? 'Text size' : lang === 'zh' ? '字体大小' : 'Taille du texte');
    set('set-lbl-fontsize-sub', lang === 'en' ? 'Choose readability' : lang === 'zh' ? '选择可读性' : 'Choisir la lisibilité');
    set('fs-lbl-n', lang === 'en' ? 'Normal' : lang === 'zh' ? '标准' : 'Normal');
    set('fs-lbl-g', lang === 'en' ? 'Large' : lang === 'zh' ? '大' : 'Grand');
    set('fs-lbl-x', lang === 'en' ? 'Extra large' : lang === 'zh' ? '特大' : 'Très grand');
    set('set-lbl-quiz-modes', lang === 'en' ? 'Quiz modes' : lang === 'zh' ? '测验模式' : 'Modes quiz');
    set('set-lbl-typing', lang === 'en' ? 'Typing mode' : lang === 'zh' ? '打字模式' : 'Mode frappe');
    set('set-lbl-typing-sub', lang === 'en' ? 'Type the answer instead of choosing' : lang === 'zh' ? '输入答案而非选择' : 'Taper la réponse au lieu de choisir');
    set('set-lbl-listen-mode', lang === 'en' ? 'Listening mode' : lang === 'zh' ? '听力模式' : 'Mode écoute');
    set('set-lbl-listen-sub', lang === 'en' ? 'Hear the word, choose the translation' : lang === 'zh' ? '听词语，选择翻译' : 'Entendre le mot, choisir la traduction');
    set('set-lbl-account', lang === 'en' ? 'Account' : lang === 'zh' ? '账户' : 'Compte');
    set('set-lbl-signin', lang === 'en' ? 'Sign up or sign in' : lang === 'zh' ? '注册或登录' : 'Créer un compte ou se connecter');
    set('set-lbl-signin-sub', lang === 'en' ? 'Save your progress' : lang === 'zh' ? '保存你的进度' : 'Sauvegarder ta progression');
    set('set-lbl-signout', lang === 'en' ? 'Sign out' : lang === 'zh' ? '退出登录' : 'Se déconnecter');
    set('set-lbl-reset', lang === 'en' ? 'Reset all progress' : lang === 'zh' ? '重置所有进度' : 'Réinitialiser la progression');
    set('set-lbl-reset-sub', lang === 'en' ? 'Clear lessons, XP, badges' : lang === 'zh' ? '清除课程、经验、徽章' : 'Effacer leçons, XP, badges');
    set('set-lbl-goal-title', lang === 'en' ? 'Daily goal' : lang === 'zh' ? '每日目标' : 'Objectif quotidien');
    set('set-lbl-goal', lang === 'en' ? 'XP per day' : lang === 'zh' ? '每日XP' : 'XP par jour');
    set('set-lbl-goal-sub', lang === 'en' ? 'Choose your daily target' : lang === 'zh' ? '选择每日目标' : 'Choisir ton objectif quotidien');
    set('set-lbl-info', lang === 'en' ? 'Information' : lang === 'zh' ? '信息' : 'Informations');
    set('set-lbl-notif', lang === 'en' ? 'Notifications' : lang === 'zh' ? '通知' : 'Notifications');
    set('set-lbl-notif-sub', lang === 'en' ? 'Daily practice reminder' : lang === 'zh' ? '每日练习提醒' : 'Rappel quotidien de pratiquer');
    set('set-lbl-privacy', lang === 'en' ? 'Privacy policy' : lang === 'zh' ? '隐私政策' : 'Politique de confidentialité');
    set('set-lbl-about-desc', lang === 'en' ? 'Learning French has never been easier.' : lang === 'zh' ? '学法语从未如此简单。' : "Apprendre le français n'a jamais été aussi simple.");
    set('set-ver', 'v6.4');

    var tTog = document.getElementById('typing-toggle'); if (tTog) tTog.classList.toggle('on', _typingMode);
    var lTog = document.getElementById('listen-toggle'); if (lTog) lTog.classList.toggle('on', _listenMode);
    var dg = getDailyGoal();
    [20, 40, 80].forEach(v => { var b = document.getElementById('goal-btn-' + v); if (b) b.classList.toggle('active', v === dg); });

    initNotifications();
    applyDarkMode();
    applySoundSetting();
    updateLangBtn();
    _renderGoalUI();
  } catch (e) { console.warn('[FG] renderSettings error:', e); }
}

function openPrivacy() { window.open('/privacy-policy.html', '_blank', 'noopener'); }

function showAppConfirm(msg, onConfirm) {
  var lbl = lang === 'en' ? ['Cancel', 'Confirm'] : lang === 'zh' ? ['取消', '确认'] : ['Annuler', 'Confirmer'];
  var ov = document.createElement('div');
  ov.id = 'app-confirm-overlay';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(19,47,56,0.6);z-index:10000;display:flex;align-items:center;justify-content:center;';
  ov.innerHTML = '<div style="background:var(--card);border-radius:20px;padding:26px 22px;width:85%;max-width:340px;text-align:center;box-shadow:var(--shadow-lg);">'
    + '<div style="font-size:15px;color:var(--text);margin-bottom:20px;line-height:1.55;">' + _esc(msg) + '</div>'
    + '<div style="display:flex;gap:10px;"><button id="app-confirm-cancel" class="btn-secondary" style="flex:1;">' + lbl[0] + '</button>'
    + '<button id="app-confirm-ok" style="flex:1;padding:12px;border-radius:12px;border:none;background:#A63325;color:#fff;font-size:15px;font-weight:800;cursor:pointer;">' + lbl[1] + '</button></div></div>';
  document.body.appendChild(ov);
  document.getElementById('app-confirm-cancel').onclick = () => ov.remove();
  document.getElementById('app-confirm-ok').onclick = () => { ov.remove(); onConfirm(); };
}

/* ── Paywall (masquage strict Gumroad dans l'app installée) ──── */
(function _guardStandalonePaywallUI() {
  if (!isStandaloneApp()) return;
  document.addEventListener('DOMContentLoaded', function() {
    ['btn-gumroad', 'btn-website', 'modal-code-btn', 'code-area'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    document.querySelectorAll('.btn-gumroad').forEach(el => { el.style.display = 'none'; });
  });
})();

function openPaywall() {
  if (isStandaloneApp()) return;
  const modal = document.getElementById('paywall-modal');
  if (!modal) return;
  modal.classList.add('show');
  const mm = document.getElementById('modal-mascot');
  if (mm) mm.innerHTML = getMascotSVG('happy', 72);
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  const setH = (id, v) => { const e = document.getElementById(id); if (e) e.innerHTML = v; };

  if (lang === 'en') {
    set('modal-title', '🔓 Unlock Premium');
    set('modal-sub', 'One-time payment — lifetime access. No subscription.');
    set('mf1', '63 premium lessons (grammar, vocabulary, TCF/TEF 🍁, Advanced)');
    set('mf2', '400+ interactive quiz exercises');
    set('mf3', 'Free lifetime updates');
    set('mf4', 'Trilingual interface FR / EN / 中文');
    setH('btn-website', '🛒 Get full access — <strong>€9.99</strong>');
    set('modal-validate-btn', '✓ Validate');
    set('modal-close-btn', 'Later');
    set('modal-code-btn', '🔑 I already have an access code');
  } else if (lang === 'zh') {
    set('modal-title', '🔓 解锁高级内容');
    set('modal-sub', '一次性付款，终身使用。无需订阅。');
    set('mf1', '63节高级课程（语法、词汇、TCF/TEF 🍁、高级）');
    set('mf2', '400+互动测验');
    set('mf3', '终身免费更新');
    set('mf4', '三语界面 FR / EN / 中文');
    setH('btn-website', '🛒 立即解锁 — <strong>€9.99</strong>');
    set('modal-validate-btn', '✓ 验证');
    set('modal-close-btn', '稍后');
    set('modal-code-btn', '🔑 我已有访问码');
  } else {
    set('modal-title', '🔓 Accès Premium');
    set('modal-sub', 'Paiement unique — accès à vie. Aucun abonnement.');
    set('mf1', '63 leçons premium (grammaire, vocabulaire, TCF/TEF 🍁, Avancé)');
    set('mf2', '400+ exercices de quiz interactifs');
    set('mf3', 'Mises à jour gratuites à vie');
    set('mf4', 'Interface trilingue FR / EN / 中文');
    setH('btn-website', "🛒 Obtenir l'accès complet — <strong>9,99 €</strong>");
    set('modal-validate-btn', '✓ Valider');
    set('modal-close-btn', 'Plus tard');
    set('modal-code-btn', "🔑 J'ai déjà un code d'accès");
  }
  const btn = document.getElementById('btn-website');
  if (btn) btn.onclick = () => window.open(GUMROAD_URL, '_blank');
  const ca = document.getElementById('code-area'), ce = document.getElementById('code-error');
  if (ca) ca.style.display = 'none';
  if (ce) ce.style.display = 'none';
}

function closePaywall() {
  const modal = document.getElementById('paywall-modal');
  if (modal) modal.classList.remove('show');
  if (document.getElementById('code-input')) document.getElementById('code-input').value = '';
  if (document.getElementById('code-area')) document.getElementById('code-area').style.display = 'none';
}
function closePaywallOnBg(e) { if (e.target.id === 'paywall-modal') closePaywall(); }
function toggleCodeInput() {
  const ca = document.getElementById('code-area');
  if (ca) ca.style.display = ca.style.display === 'block' ? 'none' : 'block';
}

async function validateCode() {
  const input = document.getElementById('code-input'), errEl = document.getElementById('code-error'), btn = document.getElementById('modal-validate-btn');
  if (!input) return;
  const code = input.value.trim().toUpperCase();
  if (!code) return;
  if (btn) { btn.textContent = '⏳'; btn.disabled = true; }
  if (errEl) { errEl.style.display = 'none'; errEl.textContent = ''; }
  input.style.borderColor = '';

  let uid = '';
  try {
    if (window._fbAuth) {
      if (!window._fbAuth.currentUser) await window._fbAuth.signInAnonymously();
      if (window._fbAuth.currentUser) uid = window._fbAuth.currentUser.uid;
    }
  } catch (e) {}

  try {
    const res = await fetch('/api/verify-license', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ license_key: code, uid: uid || ('anon_' + Date.now()) })
    });
    const data = await res.json();
    if (data.valid) {
      localStorage.setItem('ff_unlocked', '1');
      if (window._fbAuth && window._fbAuth.currentUser) saveToCloud();
      closePaywall(); renderCurrentView();
      showStreakToast('🔓 ' + (lang === 'en' ? 'Premium unlocked!' : lang === 'zh' ? '高级已解锁！' : 'Premium débloqué !'));
    } else {
      const ERRS = {
        invalid_key: { fr: "Clé invalide. Vérifiez votre email d'achat.", en: 'Invalid key. Check your purchase email.', zh: '密钥无效，请检查购买邮件。' },
        already_used: { fr: 'Cette clé est déjà liée à un autre compte.', en: 'This key is already linked to another account.', zh: '此密钥已绑定其他账号。' },
        gumroad_unreachable: { fr: 'Vérification impossible. Réessayez dans quelques instants.', en: 'Verification failed. Please try again.', zh: '验证失败，请稍后重试。' }
      };
      const m = ERRS[data.error] || { fr: 'Erreur de validation. Réessayez.', en: 'Validation error. Try again.', zh: '验证错误，请重试。' };
      if (errEl) { errEl.textContent = m[lang] || m.fr; errEl.style.display = 'block'; }
      input.style.borderColor = 'var(--red)';
    }
  } catch (e) {
    if (errEl) {
      errEl.textContent = lang === 'en' ? 'Network error. Check your connection.'
        : lang === 'zh' ? '网络错误，请检查连接。'
        : 'Erreur réseau. Vérifiez votre connexion.';
      errEl.style.display = 'block';
    }
  } finally {
    if (btn) { btn.textContent = lang === 'en' ? '✓ Validate' : lang === 'zh' ? '✓ 验证' : '✓ Valider'; btn.disabled = false; }
  }
}

/* ── Onboarding (FR / EN / ZH complets) & Confetti ──────────── */
var _OB_QUIZ = [
  { q_fr: 'Qu\'est-ce que "merci" signifie ?', q_en: 'What does "merci" mean?', q_zh: '"merci"是什么意思？', opts_fr: ['Thank you', 'Please', 'Sorry', 'Hello'], ans: 0 },
  { q_fr: 'Complète : "Je ___ étudiant."', q_en: 'Complete: "Je ___ étudiant."', q_zh: '填空："Je ___ étudiant."', opts_fr: ['suis', 'es', 'est', 'sommes'], ans: 0 },
  { q_fr: 'Quel est le pluriel de "un chat" ?', q_en: 'What is the plural of "un chat"?', q_zh: '"un chat"的复数是？', opts_fr: ['des chats', 'des chat', 'un chats', 'les chat'], ans: 0 },
  { q_fr: 'Conjuguez "avoir" au passé composé : "J\'___ mangé."', q_en: 'Conjugate "avoir": "J\'___ mangé."', q_zh: '用"avoir"完成过去时："J\'___ mangé."', opts_fr: ['ai', 'est', 'as', 'a'], ans: 0 },
  { q_fr: 'Choisissez : "Bien que je ___ fatigué, je travaille."', q_en: 'Choose: "Bien que je ___ fatigué, je travaille."', q_zh: '选择："Bien que je ___ fatigué, je travaille."', opts_fr: ['sois', 'suis', 'soit', 'étais'], ans: 0 }
];
var _obQuizIdx = 0, _obQuizScore = 0, _obQuizAnswered = false, obSlide = 0;

function _obStartLevelQuiz() { _obQuizIdx = 0; _obQuizScore = 0; _obQuizAnswered = false; _obRenderQuestion(); }
function _obRenderQuestion() {
  var q = _OB_QUIZ[_obQuizIdx], qEl = document.getElementById('ob-quiz-q'), optsEl = document.getElementById('ob-quiz-opts'), progEl = document.getElementById('ob-quiz-progress');
  if (!q || !qEl || !optsEl) return;
  _obQuizAnswered = false;
  if (progEl) progEl.innerHTML = _OB_QUIZ.map((_, i) => '<div class="ob-quiz-dot' + (i < _obQuizIdx ? ' done' : i === _obQuizIdx ? ' current' : '') + '"></div>').join('');
  qEl.textContent = lang === 'zh' ? q.q_zh : lang === 'en' ? q.q_en : q.q_fr;
  // Ordre mélangé : dans les données, la bonne réponse est toujours la première
  optsEl.innerHTML = _shuffle(q.opts_fr.map((_, i) => i)).map(i => '<button class="ob-quiz-opt" onclick="_obAnswerQ(' + i + ')" id="ob-opt-' + i + '">' + _esc(q.opts_fr[i]) + '</button>').join('');
}
function _obAnswerQ(i) {
  if (_obQuizAnswered) return;
  _obQuizAnswered = true;
  var q = _OB_QUIZ[_obQuizIdx], correct = i === q.ans;
  if (correct) _obQuizScore++;
  if (!correct && document.getElementById('ob-opt-' + i)) document.getElementById('ob-opt-' + i).classList.add('wrong');
  if (document.getElementById('ob-opt-' + q.ans)) document.getElementById('ob-opt-' + q.ans).classList.add('correct');
  setTimeout(() => { _obQuizIdx++; if (_obQuizIdx < _OB_QUIZ.length) _obRenderQuestion(); else _obShowLevelResult(); }, 700);
}
function _obShowLevelResult() {
  var pct = _obQuizScore / _OB_QUIZ.length;
  var suggestId, suggestLabel;
  if (pct <= 0.2) {
    suggestId = 1;
    suggestLabel = lang === 'en' ? 'Beginner (A1)' : lang === 'zh' ? '初级 (A1)' : 'Débutant (A1)';
  } else if (pct <= 0.6) {
    suggestId = 16;
    suggestLabel = lang === 'en' ? 'Elementary (A2)' : lang === 'zh' ? '初中级 (A2)' : 'Élémentaire (A2)';
  } else {
    suggestId = 36;
    suggestLabel = lang === 'en' ? 'Intermediate (B1)' : lang === 'zh' ? '中级 (B1)' : 'Intermédiaire (B1)';
  }
  localStorage.setItem('ff_suggest_lesson', String(suggestId));
  var progEl = document.getElementById('ob-quiz-progress'), qEl = document.getElementById('ob-quiz-q'), optsEl = document.getElementById('ob-quiz-opts');
  if (progEl) progEl.innerHTML = _OB_QUIZ.map(() => '<div class="ob-quiz-dot done"></div>').join('');
  var msgFr = 'Résultat : ' + _obQuizScore + '/' + _OB_QUIZ.length + ' — Niveau suggéré : ' + suggestLabel;
  var msgEn = 'Score: ' + _obQuizScore + '/' + _OB_QUIZ.length + ' — Suggested level: ' + suggestLabel;
  var msgZh = '得分：' + _obQuizScore + '/' + _OB_QUIZ.length + ' — 建议级别：' + suggestLabel;
  if (qEl) qEl.textContent = (pct <= 0.2 ? '🌱 ' : pct <= 0.6 ? '📘 ' : '⭐ ') + (lang === 'en' ? msgEn : lang === 'zh' ? msgZh : msgFr);
  if (optsEl) {
    var startLbl = lang === 'en' ? 'Start at ' + suggestLabel + ' →' : lang === 'zh' ? '从' + suggestLabel + '开始 →' : 'Commencer en ' + suggestLabel + ' →';
    optsEl.innerHTML = '<button class="ob-quiz-opt correct" onclick="finishOnboarding()" style="text-align:center;font-size:16px;padding:16px;">' + startLbl + '</button>';
  }
  if (document.getElementById('ob-next-btn')) document.getElementById('ob-next-btn').style.display = 'none';
  if (document.getElementById('ob-skip-btn')) document.getElementById('ob-skip-btn').style.display = 'none';
}

function obUpdateLang(l) {
  lang = l; localStorage.setItem('ff_lang', l);
  document.querySelectorAll('.ob-lang-btn').forEach(b => b.classList.remove('selected'));
  if (document.getElementById('ob-lang-' + l)) document.getElementById('ob-lang-' + l).classList.add('selected');
  document.querySelectorAll('.ob-i18n').forEach(el => {
    const txt = el.getAttribute('data-' + l) || el.getAttribute('data-fr');
    if (txt) el.textContent = txt;
  });
}
function selectGoal(el, goal) {
  document.querySelectorAll('.ob-level').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  localStorage.setItem('ff_goal', goal);
}
function obNext() {
  const panels = document.querySelectorAll('.ob-slide-panel'), dots = document.querySelectorAll('.ob-dot');
  if (obSlide < panels.length - 1) {
    panels[obSlide].style.display = 'none'; dots[obSlide].classList.remove('active');
    obSlide++;
    panels[obSlide].style.display = ''; dots[obSlide].classList.add('active');
    if (obSlide === panels.length - 1) {
      if (document.getElementById('ob-next-btn')) document.getElementById('ob-next-btn').style.display = 'none';
      if (document.getElementById('ob-skip-btn')) document.getElementById('ob-skip-btn').style.display = 'none';
      _obStartLevelQuiz();
    } else if (obSlide === panels.length - 2) {
      const btn = document.getElementById('ob-next-btn');
      if (btn) {
        const lbl = lang === 'en' ? 'Test my level →' : lang === 'zh' ? '测试我的级别 →' : 'Tester mon niveau →';
        btn.querySelector('.ob-i18n') ? (btn.querySelector('.ob-i18n').textContent = lbl) : (btn.textContent = lbl);
      }
    }
  } else {
    finishOnboarding();
  }
}
function finishOnboarding() {
  localStorage.setItem('ff_onboarded', '1');
  const ob = document.getElementById('onboarding');
  if (ob) ob.style.display = 'none';
  try { initApp(); } catch (e) {}
}

function launchConfetti() {
  const colors = ['#1D444F', '#B83E2F', '#1F6E5C', '#A66312', '#25638A'];
  for (let i = 0; i < 55; i++) {
    const el = document.createElement('div');
    el.style.cssText = `position:fixed;top:-10px;left:${Math.random() * 100}vw;width:8px;height:8px;border-radius:${Math.random() > 0.5 ? '50%' : '0'};background:${colors[Math.floor(Math.random() * colors.length)]};z-index:9999;pointer-events:none;animation:confettiFall ${1.5 + Math.random() * 2}s ease-in forwards`;
    el.style.animationDelay = Math.random() * 0.7 + 's';
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}
if (!document.getElementById('confetti-style')) {
  const s = document.createElement('style'); s.id = 'confetti-style';
  s.textContent = `@keyframes confettiFall{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}`;
  document.head.appendChild(s);
}
