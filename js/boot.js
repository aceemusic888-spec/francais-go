/* ═══════════════════════════════════════════════════════════════
   js/boot.js — Initialisation, Navigation Android, Offline, RGPD, SW
═══════════════════════════════════════════════════════════════ */

function hideSplash() {
  clearTimeout(window._splashFailsafe);
  const splash = document.getElementById('splash-screen');
  if (!splash) return;
  var minDelay = isStandaloneApp() ? 1000 : 750;
  var elapsed = Date.now() - (window._splashStart || Date.now());
  var remaining = Math.max(0, minDelay - elapsed);
  setTimeout(function() {
    splash.classList.add('hide');
    setTimeout(function() {
      splash.style.display = 'none';
      splash.style.visibility = 'hidden';
    }, 360);
  }, remaining);
}

function syncLessonCounts() {
  try {
    if (typeof LESSONS === 'undefined') return;
    var total = LESSONS.length;
    var tcf = LESSONS.filter(l => l.level === 'tcf').length;
    function fix(txt) {
      if (!txt) return txt;
      return txt
        .replace(/\d+(\s*)(leçons interactives|leçons structurées|leçons)/g, total + '$1$2')
        .replace(/\d+(\s*)(structured lessons|interactive lessons|lessons)/g, total + '$1$2')
        .replace(/\d+(节(?:结构化|互动)?课程)/g, total + '$1')
        .replace(/\d+(\s*leçons spéciales)/g, tcf + '$1')
        .replace(/\d+(\s*special immigration lessons)/g, tcf + '$1')
        .replace(/\d+(节特别移民课程)/g, tcf + '$1');
    }
    document.querySelectorAll('.ob-i18n').forEach(function(el) {
      ['fr', 'en', 'zh'].forEach(function(lg) {
        var v = el.getAttribute('data-' + lg);
        var nv = fix(v);
        if (nv && nv !== v) el.setAttribute('data-' + lg, nv);
      });
      var txt = fix(el.textContent);
      if (txt && txt !== el.textContent) el.textContent = txt;
    });
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', fix(md.getAttribute('content')));
  } catch (e) {}
}

function initApp() {
  _normalizeDailyGoals();
  if (typeof buildFCDeck === 'function') buildFCDeck();
  if (_ttsSlowMode) document.querySelectorAll('.tts-speed-btn').forEach(b => b.classList.add('slow'));
  applyDarkMode();
  applySoundSetting();
  initFontSize();
  updateLangBtn();
  updateXPDisplay();
  initMascot();
  if (typeof showTab === 'function') showTab('home');
  if (typeof updateNav === 'function') updateNav();
  syncLessonCounts();
  if (typeof renderCurrentView === 'function') {
    try { renderCurrentView(); } catch (e) { console.warn('[FG] renderCurrentView', e); }
  }
  if (typeof checkPendingNotification === 'function') checkPendingNotification();
  if (typeof updateLastActive === 'function') updateLastActive();

  if (!window._obLangWired) {
    window._obLangWired = true;
    ['fr', 'en', 'zh'].forEach(l => {
      const b = document.getElementById('ob-lang-' + l);
      if (b && typeof obUpdateLang === 'function') b.addEventListener('click', () => obUpdateLang(l));
    });
  }
}

/* ── Raccourcis clavier (desktop) & synchronisation timer ───── */
document.addEventListener('visibilitychange', function() {
  if (!document.hidden && typeof _quizDeadlineTs !== 'undefined' && _quizDeadlineTs > 0 && _quizTimerInterval && !quizAnswered) {
    _quizTimerSec = Math.max(0, Math.round((_quizDeadlineTs - Date.now()) / 1000));
    if (_quizTimerSec <= 0) { _clearQuizTimer(); _selectAnswer(-1); }
  }
});

document.addEventListener('keydown', function(e) {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (['1', '2', '3', '4'].includes(e.key) && typeof quizAnswered !== 'undefined' && !quizAnswered) {
    var opts = document.querySelectorAll('.quiz-option:not(:disabled)');
    var idx = parseInt(e.key, 10) - 1;
    if (opts[idx]) { opts[idx].click(); e.preventDefault(); }
    return;
  }
  if (currentTab === 'flashcards') {
    if ((e.key === ' ' || e.key === 'Enter') && typeof fcFlip === 'function') { fcFlip(); e.preventDefault(); }
    if (e.key === 'ArrowRight' && typeof fcNext === 'function') { fcNext(); e.preventDefault(); }
    if (e.key === 'ArrowLeft' && typeof fcPrev === 'function')  { fcPrev(); e.preventDefault(); }
  }
});

document.addEventListener('click', function(e) {
  var sel = document.getElementById('vocab-theme-selector');
  if (sel && !sel.contains(e.target) && typeof closeThemeDropdown === 'function') closeThemeDropdown();
});

/* ── Détection hors-ligne / en ligne ─────────────────────────── */
(function() {
  var banner = document.getElementById('offline-banner');
  var msg = document.getElementById('offline-msg');
  function updateOffline(isOffline) {
    if (!banner) return;
    banner.classList.toggle('show', isOffline);
    if (isOffline && msg) {
      msg.textContent = lang === 'en' ? 'Offline — local voice activated'
        : lang === 'zh' ? '离线 — 已启用本地语音'
        : 'Hors ligne — voix locale activée';
    }
  }
  window.addEventListener('offline', () => updateOffline(true));
  window.addEventListener('online',  () => updateOffline(false));
  if (!navigator.onLine) updateOffline(true);
})();

/* ── Boot principal & Bouton Retour Android ─────────────────── */
(function() {
  _idbRestoreIfNeeded();

  history.replaceState({ view: 'home', idx: 0 }, '');
  history.pushState({ view: 'home', idx: 1 }, '');
  window.addEventListener('popstate', function() {
    var rv = document.getElementById('result-view');
    if (rv && rv.classList.contains('active')) {
      rv.classList.remove('active');
      history.pushState({ view: currentTab || 'home' }, '');
      return;
    }
    var lv = document.getElementById('lesson-view');
    var qv = document.getElementById('quiz-view');
    if ((lv && lv.classList.contains('active')) || (qv && qv.classList.contains('active'))) {
      if (lv) lv.classList.remove('active');
      if (qv) qv.classList.remove('active');
      history.pushState({ view: 'home' }, '');
      return;
    }
    if (currentTab !== 'home' && typeof showTab === 'function') {
      showTab('home');
      history.pushState({ view: 'home' }, '');
      return;
    }
    if (!window._androidExitReady) {
      window._androidExitReady = true;
      setTimeout(() => { window._androidExitReady = false; }, 2000);
      if (typeof showStreakToast === 'function') showStreakToast('Appuyez à nouveau pour quitter');
      history.pushState({ view: 'home' }, '');
    }
  });

  try { initApp(); } catch (err) { console.warn('[FG] initApp error:', err); }

  // Lien direct : /?page=a-propos ou /?page=formations (sans passer par l'écran de bienvenue)
  var page = { 'a-propos': 'about', about: 'about', formations: 'formations' }[new URLSearchParams(location.search).get('page')];
  if (page === 'formations' && !_showFormations()) page = '';
  if (page === 'about' && !_showAbout()) page = '';
  if (page) showTab(page);

  if (!page && !localStorage.getItem('ff_onboarded')) {
    const ob = document.getElementById('onboarding');
    if (ob) ob.classList.remove('hidden');
    if (typeof obUpdateLang === 'function') try { obUpdateLang(lang); } catch (e) {}
  }
  hideSplash();
})();

/* ── Bannière RGPD ──────────────────────────────────────────── */
(function() {
  try { if (localStorage.getItem('ff_consent')) return; } catch (e) { return; }
  function show() {
    var l = localStorage.getItem('ff_lang') || 'fr';
    var txt = l === 'en' ? 'FrenchGo uses anonymous statistics to improve the app. Do you accept?'
            : l === 'zh' ? 'FrenchGo 使用匿名统计数据来改进应用。您接受吗？'
            : "FrenchGo utilise des statistiques anonymes pour améliorer l'app. Acceptez-vous ?";
    var okLbl = l === 'en' ? 'Accept' : l === 'zh' ? '接受' : 'Accepter';
    var noLbl = l === 'en' ? 'Decline' : l === 'zh' ? '拒绝' : 'Refuser';
    var b = document.createElement('div');
    b.id = 'consent-banner';
    b.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:10001;background:#132F38;color:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,0.35);font-size:13.5px;line-height:1.45;';
    var p = document.createElement('div');
    p.textContent = '🍪 ' + txt;
    p.style.marginBottom = '10px';
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:8px;justify-content:flex-end;';
    function mkBtn(label, primary) {
      var btn = document.createElement('button');
      btn.textContent = label;
      btn.style.cssText = 'border:none;border-radius:10px;padding:9px 18px;font-size:13.5px;font-weight:700;cursor:pointer;'
        + (primary ? 'background:#B83E2F;color:#fff;' : 'background:rgba(255,255,255,0.14);color:#fff;');
      return btn;
    }
    var no = mkBtn(noLbl, false), ok = mkBtn(okLbl, true);
    no.onclick = function() { try { localStorage.setItem('ff_consent', 'denied'); } catch (e) {} b.remove(); };
    ok.onclick = function() {
      try { localStorage.setItem('ff_consent', 'granted'); } catch (e) {}
      try { gtag('consent', 'update', { analytics_storage: 'granted' }); } catch (e) {}
      b.remove();
    };
    row.appendChild(no); row.appendChild(ok);
    b.appendChild(p); b.appendChild(row);
    document.body.appendChild(b);
  }
  function showQuandPret() {
    var pret = false;
    try { pret = !!localStorage.getItem('ff_onboarded'); } catch (e) { pret = true; }
    var ob = document.getElementById('onboarding');
    var obVisible = ob && !ob.classList.contains('hidden') && ob.offsetParent !== null;
    if (!pret || obVisible) { setTimeout(showQuandPret, 1200); return; }
    show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showQuandPret);
  else showQuandPret();
})();

/* ── Service Worker & Protection Erreurs WebView ────────────── */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').then(reg => {
      reg.addEventListener('updatefound', () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'activated' && navigator.serviceWorker.controller) {
            window.location.reload();
          }
        });
      });
    }).catch(() => {});
  });
}

window.onerror = function(msg, src, line) {
  console.warn('[FG] onerror', msg, src + ':' + line);
  return true;
};
window.addEventListener('unhandledrejection', function(e) {
  console.warn('[FG] unhandledrejection', e.reason);
  e.preventDefault();
});