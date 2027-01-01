/* ═══════════════════════════════════════════════════════════════
   js/audio-tts.js — Synthèse vocale Cloud/Locale, Micro & SFX
═══════════════════════════════════════════════════════════════ */

var _cachedVoices = [];
var ttsCache = {};
var _currentTTSAudio = null;
var _ttsSlowMode = !!parseInt(localStorage.getItem('ff_tts_slow') || '0', 10);
var TTS_DAILY_LIMIT = 50;

function _getVoices(cb) {
  if (!window.speechSynthesis) { cb([]); return; }
  var v = window.speechSynthesis.getVoices();
  if (v.length > 0) { _cachedVoices = v; cb(v); return; }
  if (_cachedVoices.length > 0) { cb(_cachedVoices); return; }
  var repondu = false;
  function repondre() {
    if (repondu) return;
    repondu = true;
    window.speechSynthesis.onvoiceschanged = null;
    _cachedVoices = window.speechSynthesis.getVoices();
    cb(_cachedVoices);
  }
  window.speechSynthesis.onvoiceschanged = repondre;
  setTimeout(repondre, 1500);
}
// Les voix se chargent lentement : on les demande dès l'ouverture
if (window.speechSynthesis) { try { window.speechSynthesis.getVoices(); } catch (e) {} }

function _pickVoice(voices, langCode) {
  // Android écrit « fr_FR », les autres « fr-FR »
  var code = v => String(v.lang || '').replace('_', '-').toLowerCase();
  var voulu = langCode.toLowerCase();
  return voices.find(v => code(v) === voulu) ||
         voices.find(v => code(v).split('-')[0] === voulu.split('-')[0]) ||
         null;
}

function _detectLangCode(text) {
  if (/[\u4e00-\u9fa5]/.test(text)) return 'zh-CN';
  if (/[éèêëàâùûîïôçœæ]/i.test(text)) return 'fr-FR';
  return null;
}

function _ttsGetQuota() {
  var today = new Date().toISOString().slice(0, 10);
  try {
    var q = JSON.parse(localStorage.getItem('ff_tts_q') || '{}');
    if (q.d !== today) return { d: today, n: 0 };
    return q;
  } catch (e) { return { d: today, n: 0 }; }
}

function _ttsIncrQuota() {
  var q = _ttsGetQuota();
  q.n = (q.n || 0) + 1;
  try { localStorage.setItem('ff_tts_q', JSON.stringify(q)); } catch (e) {}
  return q.n;
}

function _ttsQuotaExceeded() {
  return _ttsGetQuota().n >= TTS_DAILY_LIMIT;
}

function toggleTTSSpeed() {
  _ttsSlowMode = !_ttsSlowMode;
  localStorage.setItem('ff_tts_slow', _ttsSlowMode ? '1' : '0');
  document.querySelectorAll('.tts-speed-btn').forEach(function(b) {
    b.classList.toggle('slow', _ttsSlowMode);
  });
}

function stopFr() {
  if (_currentTTSAudio) {
    try { _currentTTSAudio.pause(); _currentTTSAudio.currentTime = 0; } catch (e) {}
    _currentTTSAudio = null;
  }
}

function playFr(text, onEnd, btnEl, ipa) {
  if (!text) { if (onEnd) onEnd(); return; }
  stopFr();
  var slow = _ttsSlowMode;
  var cacheKey = text + (slow ? '||slow' : '') + (ipa ? '||ipa:' + ipa : '');
  var reqUrl = '/api/tts?q=' + encodeURIComponent(text)
             + (slow ? '&speed=slow' : '')
             + (ipa ? '&ipa=' + encodeURIComponent(ipa) : '');

  function _setLoading(on) {
    if (!btnEl) return;
    btnEl.classList.toggle('tts-loading', on);
    btnEl.disabled = on;
  }

  if (ttsCache[cacheKey]) {
    var a = new Audio(ttsCache[cacheKey]);
    _currentTTSAudio = a;
    if (onEnd) a.onended = onEnd;
    a.play().catch(function() { stopFr(); speakLocal(text, 'fr-FR', onEnd); });
    return;
  }

  // Si quota dépassé en ligne, on vérifie quand même le CacheStorage (audios déjà écoutés)
  if (_ttsQuotaExceeded() && navigator.onLine) {
    if ('caches' in window) {
      caches.match(reqUrl).then(function(cached) {
        if (cached) return cached.json().then(function(d) {
          if (!d || !d.audio) { speakLocal(text, 'fr-FR', onEnd); return; }
          var url = 'data:audio/mp3;base64,' + d.audio;
          ttsCache[cacheKey] = url;
          var a = new Audio(url);
          _currentTTSAudio = a;
          if (onEnd) a.onended = onEnd;
          a.play().catch(function() { stopFr(); speakLocal(text, 'fr-FR', onEnd); });
        });
        speakLocal(text, 'fr-FR', onEnd);
      }).catch(function() { speakLocal(text, 'fr-FR', onEnd); });
    } else {
      speakLocal(text, 'fr-FR', onEnd);
    }
    return;
  }

  // Hors ligne OU en ligne sous quota : on passe par fetch() pour laisser sw.js servir TTS_CACHE
  _setLoading(true);
  fetch(reqUrl)
    .then(function(r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function(d) {
      _setLoading(false);
      if (!d.audio) { speakLocal(text, 'fr-FR', onEnd); return; }
      if (navigator.onLine) _ttsIncrQuota();
      var url = 'data:audio/mp3;base64,' + d.audio;
      ttsCache[cacheKey] = url;
      var a = new Audio(url);
      _currentTTSAudio = a;
      if (onEnd) a.onended = onEnd;
      a.play().catch(function() { stopFr(); speakLocal(text, 'fr-FR', onEnd); });
    })
    .catch(function() { _setLoading(false); speakLocal(text, 'fr-FR', onEnd); });
}

function speakLocal(text, forceLang, onEnd) {
  if (!window.speechSynthesis || !text) { if (onEnd) onEnd(); return; }
  window.speechSynthesis.cancel();
  var langCode = forceLang || _detectLangCode(text) || 'fr-FR';
  _getVoices(function(voices) {
    var u = new SpeechSynthesisUtterance(text);
    u.lang = langCode;
    u.rate = langCode.startsWith('zh') ? 0.85 : 0.88;
    u.pitch = 1;
    var voice = _pickVoice(voices, langCode);
    if (voice) {
      u.voice = voice;
    } else if (voices.length && (langCode.startsWith('fr') || langCode.startsWith('zh'))) {
      // Aucune voix dans cette langue : mieux vaut se taire que lire avec un accent anglais ou chinois
      if (!window._voiceWarnAt || Date.now() - window._voiceWarnAt > 8000) {
        window._voiceWarnAt = Date.now();
        var fr = langCode.startsWith('fr');
        if (typeof showStreakToast === 'function') {
          showStreakToast(lang === 'en' ? (fr ? 'French' : 'Chinese') + ' audio unavailable right now — try again later'
            : lang === 'zh' ? (fr ? '法语' : '中文') + '语音暂时不可用，请稍后再试'
            : 'Voix ' + (fr ? 'française' : 'chinoise') + ' indisponible pour le moment — réessaie plus tard');
        }
      }
      if (onEnd) onEnd();
      return;
    }
    if (onEnd) u.onend = onEnd;
    window.speechSynthesis.speak(u);
  });
}

function speak(text, forceLang) {
  if (!text) return;
  var langCode = forceLang || _detectLangCode(text) || 'fr-FR';
  if (langCode === 'fr-FR') playFr(text);
  else speakLocal(text, langCode);
}

function speakQuestion() {
  var el = document.getElementById('q-text') || document.getElementById('q-text3');
  if (!el) return;
  var text = '';
  el.childNodes.forEach(function(n) { if (n.nodeType === 3) text += n.textContent; });
  text = text.trim();
  speak(text, _detectLangCode(text) || 'fr-FR');
}

function speakCurrentCard(btn) {
  if (typeof fcDeck === 'undefined' || !fcDeck[fcIndex]) return;
  playFr(fcDeck[fcIndex].fr, null, btn || null);
}

function addVocabSpeakBtns(container) {
  if (!container) return;
  container.querySelectorAll('table.vocab-table tr').forEach(row => {
    const td = row.querySelector('td:first-child');
    if (!td || td.querySelector('.speak-btn')) return;
    const text = td.textContent.trim();
    if (!text) return;

    let spokenText = text, ipa = '';
    const head = text.split('/')[0].trim();
    if (head.replace(/\s+/g, '').length <= 4) {
      const cells = row.querySelectorAll('td');
      let rawIpa = '', example = '';
      for (let i = 1; i < cells.length; i++) {
        const cellText = cells[i].textContent;
        const m = cellText.match(/\[([^\]]+)\]/);
        if (!rawIpa && m && m[1].trim()) rawIpa = m[1].trim();
        const plain = cellText.replace(/\[[^\]]*\]/g, '').replace(/\([^)]*\)/g, '').replace(/（[^）]*）/g, '').trim();
        const firstWord = plain.split(/[,，、]/)[0].trim();
        if (/^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{2,}$/.test(firstWord)) example = firstWord;
      }
      if (rawIpa) {
        const segs = rawIpa.normalize('NFD').replace(/[\u0300-\u036f\u02d0\u02d1]/g, '').length;
        if (segs >= 2) { ipa = rawIpa; spokenText = head; }
        else if (example) { spokenText = example; }
      }
    }

    const btn = document.createElement('button');
    btn.className = 'speak-btn';
    btn.textContent = '🔊';
    btn.title = 'Écouter';
    btn.onclick = function(e) {
      e.stopPropagation();
      playFr(spokenText, null, btn, ipa);
    };
    td.appendChild(btn);
  });

  container.querySelectorAll('.example-box').forEach(function(box) {
    if (box.querySelector('.example-speak-btn')) return;
    var frLine = box.textContent.trim().split('\n')[0].replace(/^[—–-]\s*/, '').trim();
    if (!frLine) return;
    var btn = document.createElement('button');
    btn.className = 'example-speak-btn speak-btn';
    btn.textContent = '🔊';
    btn.title = "Écouter l'exemple";
    btn.style.cssText = 'float:right;margin:-2px 0 4px 8px;';
    btn.onclick = function(e) { e.stopPropagation(); playFr(frLine, null, btn); };
    box.insertBefore(btn, box.firstChild);
  });
}

/* ── Reconnaissance vocale ────────────────────────────────────── */
var _SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;
var _voiceRecActive = false;

function _levenshtein(a, b) {
  var m = a.length, n = b.length, dp = [];
  for (var i = 0; i <= m; i++) { dp[i] = [i]; for (var j = 1; j <= n; j++) dp[i][j] = 0; }
  for (var j = 0; j <= n; j++) dp[0][j] = j;
  for (var i = 1; i <= m; i++) {
    for (var j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}

function startVoiceRec(targetFr, btn) {
  if (!_SpeechRec) {
    if (typeof showStreakToast === 'function') {
      showStreakToast(lang === 'en' ? 'Speech recognition not supported' : lang === 'zh' ? '此设备不支持语音识别' : 'Reconnaissance vocale non supportée sur cet appareil');
    }
    return;
  }
  if (_voiceRecActive) return;
  _voiceRecActive = true;
  var origHTML = btn ? btn.innerHTML : '';
  if (btn) { btn.textContent = '🔴'; btn.classList.add('recording'); }

  var rec = new _SpeechRec();
  rec.lang = 'fr-FR';
  rec.interimResults = false;
  rec.maxAlternatives = 5;

  function restoreBtn() {
    _voiceRecActive = false;
    if (btn) { btn.innerHTML = origHTML || '🎤'; btn.classList.remove('recording'); }
  }

  rec.onresult = function(e) {
    restoreBtn();
    var alts = Array.from(e.results[0]);
    var transcripts = alts.map(r => r.transcript.trim());
    var bestConf = alts[0].confidence || 0.5;
    var normTarget = _accentNorm(targetFr);
    var matchIdx = transcripts.findIndex(r => _accentNorm(r) === normTarget);
    var score, emoji;

    if (matchIdx !== -1) {
      var matchConf = alts[matchIdx].confidence || bestConf;
      score = Math.max(Math.round(matchConf * 100), 80);
      emoji = '✅';
    } else {
      var best = transcripts[0] || '';
      var dist = _levenshtein(_accentNorm(best), normTarget);
      var maxLen = Math.max(best.length, targetFr.length) || 1;
      var sim = Math.max(0, 1 - dist / maxLen);
      score = Math.max(5, Math.min(79, Math.round(bestConf * 0.4 * 100 + sim * 60)));
      emoji = score >= 60 ? '🟡' : '❌';
    }
    var heard = matchIdx !== -1 ? '' : ' (' + (lang === 'en' ? 'Heard' : 'Entendu') + ' : « ' + transcripts[0] + ' »)';
    if (typeof showStreakToast === 'function') showStreakToast(emoji + ' ' + score + '/100' + heard);
    if (matchIdx !== -1) playTickSound();
  };

  rec.onerror = function(e) {
    restoreBtn();
    if (e.error !== 'no-speech' && typeof showStreakToast === 'function') {
      showStreakToast(lang === 'en' ? 'Mic error — check permissions' : lang === 'zh' ? '麦克风错误' : 'Erreur micro — vérifie les permissions');
    }
  };
  rec.onend = restoreBtn;
  try { rec.start(); } catch (e) { restoreBtn(); }
}

/* ── Effets sonores synthétisés (Web Audio API) ─────────────── */
var soundOn = localStorage.getItem('ff_sound') !== '0';
var _actx = null;

function _audioCtx() {
  try {
    if (!_actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      _actx = new AC();
    }
    if (_actx.state === 'suspended') _actx.resume();
    return _actx;
  } catch (e) { return null; }
}

function _note(ctx, freq, debut, duree, vol, forme) {
  var o = ctx.createOscillator(), g = ctx.createGain();
  o.connect(g); g.connect(ctx.destination);
  o.type = forme || 'sine';
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, debut);
  g.gain.linearRampToValueAtTime(vol, debut + 0.012);
  g.gain.exponentialRampToValueAtTime(0.001, debut + duree);
  o.start(debut);
  o.stop(debut + duree + 0.02);
}

function playSfx(nom) {
  if (!soundOn) return;
  var ctx = _audioCtx();
  if (!ctx) return;
  var t = ctx.currentTime;
  try {
    switch (nom) {
      case 'correct':
        _note(ctx, 880, t, 0.13, 0.22);
        _note(ctx, 1318, t + 0.11, 0.15, 0.18);
        break;
      case 'wrong':
        _note(ctx, 233, t, 0.14, 0.13, 'triangle');
        _note(ctx, 185, t + 0.10, 0.20, 0.11, 'triangle');
        break;
      case 'result3':
        [[523, 0], [659, 0.10], [784, 0.20], [1046, 0.30]].forEach(function(p) { _note(ctx, p[0], t + p[1], 0.42, 0.20); });
        _note(ctx, 1568, t + 0.42, 0.55, 0.11);
        break;
      case 'result2':
        [[523, 0], [659, 0.10], [784, 0.20]].forEach(function(p) { _note(ctx, p[0], t + p[1], 0.34, 0.18); });
        break;
      case 'result1':
        _note(ctx, 440, t, 0.24, 0.15);
        _note(ctx, 587, t + 0.16, 0.30, 0.14);
        break;
    }
  } catch (e) {}
}

function playTickSound() { playSfx('correct'); }

function toggleSound() {
  soundOn = !soundOn;
  localStorage.setItem('ff_sound', soundOn ? '1' : '0');
  applySoundSetting();
  if (soundOn) playSfx('correct');
}

function applySoundSetting() {
  var tg = document.getElementById('sound-toggle');
  if (tg) tg.classList.toggle('on', soundOn);
  var ic = document.getElementById('sound-icon');
  if (ic) {
    ic.innerHTML = soundOn
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5.5L6.5 9.5H3.5v5h3L11 18.5z"></path><path d="M15 9.5a3.6 3.6 0 0 1 0 5"></path><path d="M17.8 7a7.2 7.2 0 0 1 0 10"></path></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5.5L6.5 9.5H3.5v5h3L11 18.5z"></path><path d="M15.5 10l5 5M20.5 10l-5 5"></path></svg>';
  }
}