/* ═══════════════════════════════════════════════════════════════
   js/ui-practice.js — Recherche globale, Vocabulaire, Flashcards,
   Défi du jour, Dictée, Constructeur, Dialogues, Conjugaison,
   Écoute, Mini-jeux (Pendu/Matching) & Duel
═══════════════════════════════════════════════════════════════ */

/* ── Recherche globale (onglet Pratiquer) — CORRIGÉE ──────────── */
function runGlobalSearch(q) {
  var area = document.getElementById('search-results-area');
  var grid = document.getElementById('pratique-grid');
  q = (q || '').trim().toLowerCase();
  if (!q) {
    if (area) { area.style.display = 'none'; area.innerHTML = ''; }
    if (grid) grid.style.display = 'grid';
    return;
  }
  if (area) area.style.display = 'block';
  if (grid) grid.style.display = 'none';

  var htmlOut = '', totalCount = 0;

  // 1) Leçons (depuis LESSONS, et non TITLES inexistant)
  var lessonHits = (typeof LESSONS !== 'undefined' ? LESSONS : []).filter(function(l) {
    var fr = (l.title || '').toLowerCase();
    var en = (l.title_en || '').toLowerCase();
    var zh = (typeof TITLES_ZH !== 'undefined' && TITLES_ZH[l.id]) ? (TITLES_ZH[l.id].title || '').toLowerCase() : '';
    return fr.includes(q) || en.includes(q) || zh.includes(q);
  });
  if (lessonHits.length) {
    totalCount += lessonHits.length;
    htmlOut += '<div class="search-cat-title">📚 ' + (lang === 'en' ? 'Lessons' : lang === 'zh' ? '课程' : 'Leçons') + ' (' + lessonHits.length + ')</div>';
    lessonHits.slice(0, 6).forEach(function(l) {
      var lbl = FREE_LESSONS.includes(l.id) || isUnlocked() ? '' : ' 🔒';
      var tMain = lang === 'en' ? (l.title_en || l.title) : (lang === 'zh' && TITLES_ZH[l.id] ? TITLES_ZH[l.id].title : l.title);
      htmlOut += '<div class="search-result-item" onclick="openLesson(' + l.id + ')">'
        + '<div class="search-result-title">' + _esc(tMain) + lbl + '</div>'
        + (l.title_en && lang !== 'en' ? '<div class="search-result-sub">' + _esc(l.title_en) + '</div>' : '')
        + '</div>';
    });
  }

  // 2) Vocabulaire (depuis VOCAB, et non vocabData inexistant)
  var vocabHits = (typeof VOCAB !== 'undefined' ? VOCAB : []).filter(function(vw) {
    return (vw.fr || '').toLowerCase().includes(q)
        || (vw.en || '').toLowerCase().includes(q)
        || (vw.zh || '').toLowerCase().includes(q);
  });
  if (vocabHits.length) {
    totalCount += vocabHits.length;
    htmlOut += '<div class="search-cat-title">🗂️ ' + (lang === 'en' ? 'Vocabulary' : lang === 'zh' ? '词汇' : 'Vocabulaire') + ' (' + vocabHits.length + ')</div>';
    vocabHits.slice(0, 8).forEach(function(vw) {
      htmlOut += '<div class="search-result-item" onclick="showTab(\'vocab\')">'
        + '<div class="search-result-title">' + _esc(vw.fr) + '</div>'
        + '<div class="search-result-sub">' + _esc(vw.en) + (vw.zh ? ' · ' + _esc(vw.zh) : '') + '</div></div>';
    });
  }

  // 3) Verbes (conjVerbs)
  var conjHits = (typeof conjVerbs !== 'undefined' ? conjVerbs : []).filter(function(cv) {
    return (cv.inf || '').toLowerCase().includes(q) || (cv.en || '').toLowerCase().includes(q) || (cv.zh || '').toLowerCase().includes(q);
  });
  if (conjHits.length) {
    totalCount += conjHits.length;
    htmlOut += '<div class="search-cat-title">📝 ' + (lang === 'en' ? 'Verb conjugation' : lang === 'zh' ? '动词变位' : 'Conjugaison') + ' (' + conjHits.length + ')</div>';
    conjHits.slice(0, 6).forEach(function(cv) {
      var grpLbl = cv.grp === '1' ? '-ER' : cv.grp === '2' ? '-IR' : cv.grp === '3' ? 'Irrég.' : 'Pronom.';
      htmlOut += '<div class="search-result-item" onclick="showTab(\'conjugaison\')">'
        + '<div class="search-result-title">' + _esc(cv.inf) + ' <small style="font-weight:400;color:var(--muted)">' + grpLbl + '</small></div>'
        + '<div class="search-result-sub">' + _esc(cv.en) + (cv.zh ? ' · ' + _esc(cv.zh) : '') + '</div></div>';
    });
  }

  if (!totalCount) {
    htmlOut = '<div class="search-empty">' + (lang === 'en' ? 'No results for "' + _esc(q) + '"' : lang === 'zh' ? '没有找到"' + _esc(q) + '"的结果' : 'Aucun résultat pour « ' + _esc(q) + ' »') + '</div>';
  }
  if (area) area.innerHTML = '<div class="search-results-wrap">' + htmlOut + '</div>';
}

function clearGlobalSearch() {
  var inp = document.getElementById('global-search-input');
  if (inp) inp.value = '';
  runGlobalSearch('');
  var clr = document.getElementById('search-clear-btn');
  if (clr) clr.style.display = 'none';
}

/* ── Vocabulaire & Quiz Vocab (bug _vqShowResult corrigé) ───── */
var vocabTheme = 'all', vocabPage = 0, VOCAB_PER_PAGE = 20;
var _vqWords = [], _vqIndex = 0, _vqScore = 0, _vqAnswered = false;
var _vqCardTemplate = null;

function _ensureVQCardTemplate() {
  var card = document.getElementById('vq-card');
  if (!card) return;
  if (!_vqCardTemplate && document.getElementById('vq-dots')) {
    _vqCardTemplate = card.innerHTML;
  } else if (_vqCardTemplate && !document.getElementById('vq-dots')) {
    card.innerHTML = _vqCardTemplate;
  }
}

function _launchVQWithPool(pool) {
  _ensureVQCardTemplate();
  var shuffled = pool.slice();
  for (var i = shuffled.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = tmp;
  }
  _vqWords = shuffled.slice(0, Math.min(10, shuffled.length));
  _vqIndex = 0; _vqScore = 0; _vqAnswered = false;
  document.getElementById('tab-vocab').classList.remove('active');
  document.getElementById('vocab-quiz-view').classList.add('active');
  _renderVQ();
}

function startVocabQuiz() {
  var pool = vocabTheme === 'all' ? VOCAB : VOCAB.filter(w => w.theme === vocabTheme);
  if (pool.length < 4) {
    showStreakToast(lang === 'en' ? 'Not enough words in this theme' : lang === 'zh' ? '该主题词汇不足' : 'Pas assez de mots dans ce thème');
    return;
  }
  window._vqLastLauncher = startVocabQuiz;
  _launchVQWithPool(pool);
}

function startFavsQuiz() {
  var favs = _getFavs();
  var pool = VOCAB.filter(w => favs.has(w.fr));
  if (pool.length < 2) {
    showStreakToast(lang === 'en' ? 'Add more favourites first ♥' : lang === 'zh' ? '请先添加更多收藏 ♥' : "Ajoute d'abord plus de favoris ♥");
    return;
  }
  window._vqLastLauncher = startFavsQuiz;
  _launchVQWithPool(pool);
}

function startSRSReview() {
  var due = _srsDueWords(), data = _srsGet();
  var unseen = VOCAB.filter(w => !data[w.fr]);
  var pool = due.length >= 4 ? due : due.concat(unseen).slice(0, 20);
  if (pool.length < 2) {
    showStreakToast(lang === 'en' ? 'Nothing to review right now!' : lang === 'zh' ? '现在没有需要复习的内容！' : "Rien à réviser pour l'instant !");
    return;
  }
  window._vqLastLauncher = startSRSReview;
  _launchVQWithPool(pool);
}

function closeVocabQuiz() {
  document.getElementById('vocab-quiz-view').classList.remove('active');
  document.getElementById('tab-vocab').classList.add('active');
  _ensureVQCardTemplate();
  renderVocab();
}

function _renderVQ() {
  _ensureVQCardTemplate();
  var w = _vqWords[_vqIndex], total = _vqWords.length;
  _vqAnswered = false;
  var dotsEl = document.getElementById('vq-dots');
  if (dotsEl) dotsEl.innerHTML = _vqWords.map((_, i) => '<div class="quiz-progress-dot ' + (i < _vqIndex ? 'done' : i === _vqIndex ? 'current' : '') + '"></div>').join('');
  var numEl = document.getElementById('vq-num');
  if (numEl) numEl.textContent = 'Question ' + (_vqIndex + 1) + ' / ' + total;
  var qEl = document.getElementById('vq-question');
  if (qEl) qEl.textContent = (lang === 'zh' && w.zh) ? w.zh : w.en;
  var backBtn = document.getElementById('vq-back-btn');
  if (backBtn) backBtn.textContent = '← ' + (lang === 'en' ? 'Vocab' : lang === 'zh' ? '词汇' : 'Vocab');
  var fb = document.getElementById('vq-feedback');
  if (fb) { fb.innerHTML = ''; fb.className = 'feedback-box'; }
  var nb = document.getElementById('vq-next-btn');
  if (nb) nb.classList.remove('show');

  var distractors = VOCAB.filter(v => v.fr !== w.fr);
  for (var i = distractors.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = distractors[i]; distractors[i] = distractors[j]; distractors[j] = tmp;
  }
  var opts = [w].concat(distractors.slice(0, 3));
  for (var i = opts.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp;
  }
  var correctIdx = opts.indexOf(w);
  var optsEl = document.getElementById('vq-options');
  if (optsEl) {
    optsEl.className = 'quiz-options';
    var correctFrSafe = w.fr.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    optsEl.innerHTML = opts.map((o, idx) =>
      '<button class="quiz-option" onclick="_vqAnswer(' + idx + ',' + correctIdx + ',\'' + correctFrSafe + '\')">' + _esc(o.fr) + '</button>'
    ).join('');
  }
}

function _vqAnswer(i, correctIdx, correctFr) {
  if (_vqAnswered) return;
  _vqAnswered = true;
  var correct = i === correctIdx;
  if (correct) _vqScore++;
  document.querySelectorAll('#vq-options .quiz-option').forEach(function(btn, j) {
    btn.disabled = true;
    if (j === correctIdx) { btn.style.background = '#17594A'; btn.style.borderColor = '#17594A'; btn.style.color = '#fff'; }
    else if (j === i && !correct) { btn.style.background = '#A63325'; btn.style.borderColor = '#A63325'; btn.style.color = '#fff'; }
  });
  var fb = document.getElementById('vq-feedback');
  if (fb) {
    fb.className = 'feedback-box show ' + (correct ? 'correct' : 'wrong');
    fb.innerHTML = correct
      ? '<div>' + (lang === 'en' ? 'Correct! 🎉' : lang === 'zh' ? '正确！🎉' : 'Correct ! 🎉') + '</div>'
      : '<div><div class="feedback-answer">' + (lang === 'en' ? 'Answer: ' : lang === 'zh' ? '答案：' : 'Réponse : ') + '<strong>' + _esc(correctFr) + '</strong></div></div>';
  }
  speak(correctFr, 'fr-FR');
  _srsUpdate(correctFr, correct);
  if (correct) { addBonusXP(5); playTickSound(); }
  var nb = document.getElementById('vq-next-btn');
  if (nb) {
    nb.classList.add('show');
    nb.textContent = _vqIndex < _vqWords.length - 1
      ? (lang === 'en' ? 'Next →' : lang === 'zh' ? '下一题 →' : 'Suivant →')
      : (lang === 'en' ? 'See results' : lang === 'zh' ? '查看结果' : 'Voir les résultats');
    nb.onclick = function() {
      if (_vqIndex < _vqWords.length - 1) { _vqIndex++; _renderVQ(); }
      else _vqShowResult();
    };
  }
}

function _vqShowResult() {
  _ensureVQCardTemplate();
  var pct = Math.round(_vqScore / _vqWords.length * 100);
  var stars = pct >= 80 ? '⭐⭐⭐' : pct >= 60 ? '⭐⭐' : '⭐';
  var theme = VOCAB_THEMES.find(th => th.id === vocabTheme);
  var themeName = theme ? (lang === 'zh' ? theme.zh : lang === 'en' ? theme.en : theme.fr) : '';
  var card = document.getElementById('vq-card');
  if (card) {
    var retryLbl = lang === 'en' ? 'Retry' : lang === 'zh' ? '重试' : 'Recommencer';
    var backLbl = lang === 'en' ? 'Back to Vocab' : lang === 'zh' ? '返回词汇' : 'Retour au Vocab';
    card.innerHTML = '<div style="text-align:center;padding:24px 8px;">'
      + '<div style="font-size:52px;margin-bottom:12px;">' + stars + '</div>'
      + '<div style="font-size:28px;font-weight:900;color:var(--brand-dark);">' + _vqScore + '/' + _vqWords.length + '</div>'
      + '<div style="font-size:15px;color:var(--muted);margin:6px 0 20px;">' + pct + '% · ' + _esc(themeName) + '</div>'
      + '<button onclick="(window._vqLastLauncher||startVocabQuiz)()" class="btn-primary" style="margin-bottom:10px;">↺ ' + retryLbl + '</button>'
      + '<button onclick="closeVocabQuiz()" class="btn-secondary">' + backLbl + '</button></div>';
  }
  if (pct >= 80) try { launchConfetti(); } catch (e) {}
}

function toggleVocabThemes() {}
function toggleThemeDropdown() {
  var btn = document.getElementById('vocab-theme-btn'), dd = document.getElementById('vocab-theme-dropdown');
  if (!btn || !dd) return;
  if (dd.classList.contains('open')) { dd.classList.remove('open'); btn.classList.remove('open'); }
  else { renderThemeGrid(); dd.classList.add('open'); btn.classList.add('open'); }
}
function closeThemeDropdown() {
  var btn = document.getElementById('vocab-theme-btn'), dd = document.getElementById('vocab-theme-dropdown');
  if (btn) btn.classList.remove('open');
  if (dd) dd.classList.remove('open');
}
function selectTheme(id) { vocabTheme = id; vocabPage = 0; closeThemeDropdown(); renderVocab(); }
function renderThemeGrid() {
  var grid = document.getElementById('vocab-theme-grid');
  if (!grid) return;
  grid.innerHTML = VOCAB_THEMES.map(th => {
    var lbl = lang === 'en' ? th.en : lang === 'zh' ? th.zh : th.fr;
    return '<button class="vocab-theme-item' + (vocabTheme === th.id ? ' active' : '') + '" onclick="selectTheme(\'' + th.id + '\')">'
      + '<span class="vti-icon">' + th.icon + '</span><span class="vti-label">' + lbl + '</span></button>';
  }).join('');
}
function updateThemeBtn() {
  var th = VOCAB_THEMES.find(t => t.id === vocabTheme) || VOCAB_THEMES[0];
  var lbl = lang === 'en' ? th.en : lang === 'zh' ? th.zh : th.fr;
  var iconEl = document.getElementById('vtb-icon'), labelEl = document.getElementById('vtb-label');
  if (iconEl) iconEl.textContent = th.icon;
  if (labelEl) labelEl.textContent = lbl;
}

function renderVocab() {
  try {
    var searchEl = document.getElementById('vocab-search');
    var search = searchEl ? searchEl.value.toLowerCase().trim() : '';
    var themeWrap = document.getElementById('vocab-theme-selector');
    var trainBtn0 = document.getElementById('vocab-train-btn');
    var pagEl0 = document.getElementById('vocab-pagination');
    var listEl0 = document.getElementById('vocab-list');
    var countEl0 = document.getElementById('vocab-count');

    if (search) {
      if (themeWrap) themeWrap.style.display = 'none';
      if (trainBtn0) trainBtn0.style.display = 'none';
      if (pagEl0) pagEl0.innerHTML = '';
      var dictResults = DICT_POOL.filter(w =>
        w.fr.toLowerCase().includes(search) || w.en.toLowerCase().includes(search) || (w.zh && w.zh.includes(search))
      );
      if (countEl0) {
        var rUnit = lang === 'en' ? (dictResults.length !== 1 ? 'results' : 'result') : lang === 'zh' ? '个结果' : (dictResults.length !== 1 ? 'résultats' : 'résultat');
        countEl0.textContent = dictResults.length + ' ' + rUnit;
      }
      if (listEl0) {
        if (!dictResults.length) {
          listEl0.innerHTML = '<div class="vocab-empty"><div class="vocab-empty-title">' + (lang === 'en' ? 'No results' : lang === 'zh' ? '没有结果' : 'Aucun résultat') + '</div></div>';
        } else {
          listEl0.innerHTML = dictResults.map(w => {
            var spk = w.fr.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
            return '<div class="dict-card"><div style="display:flex;align-items:center;justify-content:space-between">'
              + '<div style="flex:1"><span class="dict-word">' + _esc(w.fr) + '</span>' + (w.pos ? '<span class="dict-pos-pill">' + _esc(w.pos) + '</span>' : '') + '</div>'
              + '<button class="dict-speak" onclick="speak(\'' + spk + '\',\'fr-FR\')" title="Écouter">🔊</button>'
              + '<button class="fav-btn' + (isFav(w.fr) ? ' active' : '') + '" onclick="toggleFav(\'' + spk + '\',this)" title="Favori">' + (isFav(w.fr) ? '❤️' : '🤍') + '</button></div>'
              + '<div style="display:flex;align-items:center;gap:8px;margin-top:8px"><span class="dict-lang-badge dict-badge-en">EN</span><span class="dict-trans-text">' + _esc(w.en) + '</span></div>'
              + '<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span class="dict-lang-badge dict-badge-zh">中</span><span class="dict-trans-text">' + _esc(w.zh) + '</span></div>'
              + (w.ex ? '<div class="dict-example"><div class="dict-ex-fr">' + _esc(w.ex) + '</div>' + (w.ex_en ? '<div class="dict-ex-en">' + _esc(w.ex_en) + '</div>' : '') + '</div>' : '')
              + '</div>';
          }).join('');
        }
      }
      return;
    }

    if (themeWrap) themeWrap.style.display = '';
    if (trainBtn0) trainBtn0.style.display = '';
    updateThemeBtn();

    var favSet = vocabTheme === 'favs' ? _getFavs() : null;
    var filtered = VOCAB.filter(w => {
      if (vocabTheme === 'favs') return favSet.has(w.fr);
      if (vocabTheme !== 'all' && w.theme !== vocabTheme) return false;
      return true;
    });

    if (trainBtn0) {
      if (vocabTheme === 'favs') {
        trainBtn0.textContent = lang === 'en' ? '⚡ Quiz Favourites' : lang === 'zh' ? '⚡ 测验收藏' : '⚡ Quiz Favoris';
        trainBtn0.onclick = startFavsQuiz;
      } else {
        trainBtn0.textContent = lang === 'en' ? '⚡ Practice Quiz' : lang === 'zh' ? '⚡ 练习测验' : "⚡ S'entraîner";
        trainBtn0.onclick = startVocabQuiz;
      }
    }

    var totalPages = Math.max(1, Math.ceil(filtered.length / VOCAB_PER_PAGE));
    if (vocabPage >= totalPages) vocabPage = totalPages - 1;
    if (countEl0) {
      var unit = lang === 'en' ? (filtered.length !== 1 ? 'words' : 'word') : lang === 'zh' ? '个词' : (filtered.length !== 1 ? 'mots' : 'mot');
      countEl0.textContent = filtered.length + ' ' + unit;
    }
    if (!listEl0) return;
    if (!filtered.length) {
      listEl0.innerHTML = '<div class="vocab-empty"><div class="vocab-empty-title">' + (lang === 'en' ? 'No words found' : lang === 'zh' ? '没有找到词汇' : 'Aucun mot trouvé') + '</div></div>';
      if (pagEl0) pagEl0.innerHTML = '';
      return;
    }

    var pageItems = filtered.slice(vocabPage * VOCAB_PER_PAGE, (vocabPage + 1) * VOCAB_PER_PAGE);
    listEl0.innerHTML = pageItems.map(w => {
      var trans = lang === 'zh' ? w.zh : w.en;
      var speakFr = w.fr.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      return '<div class="vocab-card"><div class="vocab-card-top"><span class="vocab-fr">' + _esc(w.fr) + '</span>'
        + '<span class="vocab-pos">' + _esc(w.pos) + '</span>'
        + '<button class="vocab-speak" onclick="speak(\'' + speakFr + '\',\'fr-FR\')" title="Écouter">🔊</button>'
        + '<button class="fav-btn' + (isFav(w.fr) ? ' active' : '') + '" onclick="toggleFav(\'' + speakFr + '\',this)" title="Favori">' + (isFav(w.fr) ? '❤️' : '🤍') + '</button>'
        + (_SpeechRec ? '<button class="mic-btn" onclick="startVoiceRec(\'' + speakFr + '\',this)" title="Prononcer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"></rect><path d="M5.5 11.8a6.5 6.5 0 0 0 13 0"></path><path d="M12 18.3v2.8"></path></svg></button>' : '')
        + '</div><div class="vocab-trans">' + _esc(trans) + '</div>'
        + '<div class="vocab-ex">' + _esc(w.ex) + ((lang !== 'fr' && w.ex_en) ? '<div class="vocab-ex-trans">' + _esc(w.ex_en) + '</div>' : '') + '</div></div>';
    }).join('');

    if (pagEl0) {
      if (totalPages <= 1) { pagEl0.innerHTML = ''; return; }
      var lo = Math.max(0, Math.min(vocabPage - 2, totalPages - 5));
      var hi = Math.min(totalPages - 1, lo + 4);
      var pageNums = '';
      for (var p = lo; p <= hi; p++) {
        pageNums += '<button class="vocab-page-btn' + (p === vocabPage ? ' active' : '') + '" onclick="vocabPage=' + p + ';renderVocab();window.scrollTo(0,0)">' + (p + 1) + '</button>';
      }
      pagEl0.innerHTML = '<button class="vocab-page-btn" onclick="if(vocabPage>0){vocabPage--;renderVocab();window.scrollTo(0,0)}"' + (vocabPage === 0 ? ' disabled' : '') + '>‹</button>'
        + pageNums
        + '<button class="vocab-page-btn" onclick="if(vocabPage<' + (totalPages - 1) + '){vocabPage++;renderVocab();window.scrollTo(0,0)}"' + (vocabPage >= totalPages - 1 ? ' disabled' : '') + '>›</button>';
    }
  } catch (e) { console.warn('[FG] renderVocab error:', e); }
}

/* ── Flashcards ─────────────────────────────────────────────── */
let fcFilter = 'all', fcTheme = 'all', fcDeck = [], fcIndex = 0, fcFlipped = false, fcSRSMode = false;

function setFCFilter(level) {
  fcFilter = level;
  document.querySelectorAll('.fc-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.level === level));
  buildFCDeck(); renderFlashcard();
}
function setFCTheme(theme) { fcTheme = theme; buildFCDeck(); renderFlashcard(); }
function getFCPool() {
  var pool = fcFilter === 'all' ? FLASHCARDS.slice() : FLASHCARDS.filter(c => c.level === fcFilter);
  if (fcTheme !== 'all') pool = pool.filter(c => c.theme === fcTheme);
  return pool;
}
function getFCDueCount() {
  var data = getSRSData(), now = Date.now();
  return getFCPool().filter(c => !data[c.fr] || data[c.fr].due <= now).length;
}
function buildFCDeck() {
  var pool = getFCPool();
  if (fcSRSMode) {
    var data = getSRSData(), now = Date.now();
    pool.sort((a, b) => {
      var da = data[a.fr] ? data[a.fr].due : 0, db = data[b.fr] ? data[b.fr].due : 0;
      if (da <= now && db > now) return -1;
      if (da > now && db <= now) return 1;
      return da - db;
    });
  }
  fcDeck = pool; fcIndex = 0; fcFlipped = false;
}
function startQuickReviewDeck(deck) {
  fcDeck = deck; fcIndex = 0; fcFlipped = false;
  renderFlashcard();
  showStreakToast(lang === 'en' ? '⚡ Quick Review — 10 cards!' : lang === 'zh' ? '⚡ 快速复习 — 10张卡片！' : '⚡ Révision rapide — 10 cartes !');
}
function fcReset() { fcIndex = 0; fcFlipped = false; renderFlashcard(); }

function renderFlashcard() {
  try {
    if (!fcDeck.length) buildFCDeck();
    var counter = document.getElementById('fc-counter'), fill = document.getElementById('fc-progress-fill');
    var area = document.getElementById('fc-card-area'), resetBtn = document.getElementById('fc-reset-btn'), srsBtn = document.getElementById('fc-srs-btn');
    var total = fcDeck.length;
    if (srsBtn) srsBtn.classList.toggle('active', fcSRSMode);
    if (counter) {
      if (fcSRSMode) {
        var due = getFCDueCount();
        counter.textContent = (fcIndex + 1) + ' / ' + total + ' · ' + due + (lang === 'en' ? ' to review' : lang === 'zh' ? '待复习' : ' à réviser');
      } else {
        counter.textContent = (fcIndex + 1) + ' / ' + total;
      }
    }
    if (fill) fill.style.width = (total ? Math.round((fcIndex + 1) / total * 100) : 0) + '%';
    if (resetBtn) resetBtn.textContent = lang === 'en' ? '↺ Restart' : lang === 'zh' ? '↺ 重新开始' : '↺ Recommencer';
    if (!area) return;
    if (total === 0) {
      area.innerHTML = '<div class="card" style="text-align:center;padding:40px 24px;"><div style="font-size:16px;font-weight:700;">' + (lang === 'en' ? 'No cards available' : lang === 'zh' ? '没有卡片' : 'Aucune carte disponible') + '</div></div>';
      return;
    }
    var card = fcDeck[fcIndex];
    var back = lang === 'zh' ? card.zh : card.en;
    var exLine = card.example ? '<div style="font-size:13px;color:var(--muted);font-style:italic;margin-top:10px;border-top:1px solid var(--border);padding-top:10px;">' + _esc(card.example) + '</div>' : '';
    var tapHint = lang === 'en' ? 'Tap to reveal' : lang === 'zh' ? '点击翻转' : 'Appuyez pour révéler';
    var speakIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5.5L6.5 9.5H3.5v5h3L11 18.5z"></path><path d="M15 9.5a3.6 3.6 0 0 1 0 5"></path><path d="M17.8 7a7.2 7.2 0 0 1 0 10"></path></svg>';
    var bottomBtns;
    if (fcSRSMode) {
      bottomBtns = fcFlipped
        ? '<div class="fc-srs-btns"><button class="fc-srs-btn" onclick="rateCard(0)">' + (lang === 'en' ? 'Again' : lang === 'zh' ? '再来' : 'Difficile') + '<br><small>1j</small></button>'
          + '<button class="fc-srs-btn" onclick="rateCard(1)">' + (lang === 'en' ? 'Hard' : lang === 'zh' ? '一般' : 'Moyen') + '</button>'
          + '<button class="fc-srs-btn" onclick="rateCard(2)">' + (lang === 'en' ? 'Easy' : lang === 'zh' ? '容易' : 'Facile') + '</button></div>'
        : '<div style="margin-top:16px;text-align:center;"><button onclick="fcFlip()" class="btn-primary" style="max-width:240px;">' + (lang === 'en' ? 'Reveal answer' : lang === 'zh' ? '显示答案' : 'Voir la réponse') + '</button></div>';
    } else {
      bottomBtns = '<div class="fc-actions" style="display:flex;gap:12px;margin-top:16px;justify-content:center;">'
        + '<button onclick="fcPrev()" class="btn-secondary" style="max-width:140px;">' + (lang === 'en' ? '← Prev' : lang === 'zh' ? '← 上一张' : '← Préc.') + '</button>'
        + '<button onclick="fcNext()" class="btn-primary" style="max-width:140px;">' + (lang === 'en' ? 'Next →' : lang === 'zh' ? '下一张 →' : 'Suiv. →') + '</button></div>';
    }
    area.innerHTML = '<div class="fc-card-wrap"><div class="fc-card' + (fcFlipped ? ' flipped' : '') + '" onclick="fcFlip()">'
      + '<div class="fc-front"><div class="fc-word">' + _esc(card.fr) + '</div>'
      + '<button class="fc-speak-btn" onclick="event.stopPropagation();speakCurrentCard(this);" title="Écouter">' + speakIcon + '</button>'
      + (fcFlipped ? '' : '<div class="fc-tap-hint">' + tapHint + '</div>') + '</div>'
      + '<div class="fc-back"><div class="fc-word">' + _esc(back) + '</div>'
      + '<button class="fc-speak-btn" onclick="event.stopPropagation();speakCurrentCard(this);" title="Écouter">' + speakIcon + '</button>'
      + exLine + '</div></div></div>' + bottomBtns;

    if (!area._swipeInit) {
      area._swipeInit = true;
      var sx = 0, sy = 0;
      area.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      area.addEventListener('touchend', e => {
        var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) < Math.abs(dy) * 1.2 || Math.abs(dx) < 40) return;
        if (dx < 0) fcNext(); else fcPrev();
      }, { passive: true });
    }
  } catch (e) { console.warn('[FG] renderFlashcard error:', e); }
}
function fcFlip() { fcFlipped = !fcFlipped; renderFlashcard(); }
function fcNext() { fcIndex = (fcIndex < fcDeck.length - 1) ? fcIndex + 1 : 0; fcFlipped = false; renderFlashcard(); }
function fcPrev() { if (fcIndex > 0) { fcIndex--; fcFlipped = false; renderFlashcard(); } }
function toggleFCSRS() { fcSRSMode = !fcSRSMode; buildFCDeck(); renderFlashcard(); }
function rateCard(rating) {
  var card = fcDeck[fcIndex];
  if (!card) return;
  var data = getSRSData(), s = data[card.fr] || { i: 1, e: 2.5, due: 0, reps: 0 };
  var interval = s.i || s.interval || 1, ease = s.e || s.ease || 2.5;
  s.reps = (s.reps || 0) + 1;
  if (rating === 0) { interval = 1; ease = Math.max(1.3, ease - 0.2); }
  else if (rating === 1) { interval = Math.max(1, Math.round(interval * 1.2)); ease = Math.max(1.3, ease - 0.1); }
  else { interval = Math.max(1, Math.round(interval * ease)); ease = Math.min(2.5, ease + 0.15); }
  s.i = s.interval = interval; s.e = s.ease = ease;
  s.due = Date.now() + interval * 86400000;
  data[card.fr] = s;
  saveSRSData(data);
  addBonusXP(rating === 2 ? 5 : rating === 1 ? 3 : 1);
  if (fcIndex < fcDeck.length - 1) { fcIndex++; fcFlipped = false; renderFlashcard(); }
  else { buildFCDeck(); renderFlashcard(); }
}

/* ── Défi Quotidien ─────────────────────────────────────────── */
function _dailyKey() { return new Date().toISOString().slice(0, 10); }
function _dailyWord() {
  var seed = _dailyKey().split('-').reduce((a, b) => a * 31 + parseInt(b, 10), 0);
  return VOCAB[((seed % VOCAB.length) + VOCAB.length) % VOCAB.length];
}
function renderDailyChallenge() {
  var wrap = document.getElementById('daily-challenge-wrap'), card = document.getElementById('daily-challenge-card');
  if (!wrap) return;
  wrap.style.display = 'block';
  var word = _dailyWord(), done = localStorage.getItem('ff_daily_done') === _dailyKey();
  if (card) card.className = 'daily-challenge-card' + (done ? ' done' : '');
  var set = (id, v) => { var e = document.getElementById(id); if (e) e.textContent = v; };
  set('daily-lbl-tag', lang === 'en' ? 'Daily Challenge' : lang === 'zh' ? '每日挑战' : 'Défi du jour');
  set('daily-lbl-word', done ? (lang === 'en' ? '✅ Challenge completed!' : lang === 'zh' ? '✅ 挑战完成！' : '✅ Défi complété !') : word.fr);
  set('daily-lbl-sub', done ? (lang === 'en' ? 'Come back tomorrow!' : lang === 'zh' ? '明天再来！' : 'Reviens demain !') : (lang === 'en' ? 'Tap to test — +20 XP' : lang === 'zh' ? '点击测试 · +20 XP' : 'Touche pour tester · +20 XP'));
  set('daily-badge', localStorage.getItem('ff_streak') || '0');
  if (card) card.onclick = done ? null : startDailyChallenge;
}
function startDailyChallenge() {
  if (localStorage.getItem('ff_daily_done') === _dailyKey()) {
    showStreakToast(lang === 'en' ? 'Come back tomorrow!' : lang === 'zh' ? '明天再来！' : 'Reviens demain !');
    return;
  }
  var word = _dailyWord();
  var distractors = VOCAB.filter(v => v.fr !== word.fr).sort(() => Math.random() - 0.5).slice(0, 3);
  var opts = [word].concat(distractors).sort(() => Math.random() - 0.5);
  var correctIdx = opts.indexOf(word);
  var question = lang === 'en' ? 'What does "' + word.fr + '" mean?' : lang === 'zh' ? '"' + word.fr + '"是什么意思？' : 'Que signifie « ' + word.fr + ' » ?';
  var existing = document.getElementById('daily-quiz-overlay');
  if (existing) existing.remove();
  var overlay = document.createElement('div');
  overlay.id = 'daily-quiz-overlay';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(19,47,56,0.65);z-index:9000;display:flex;align-items:flex-end;justify-content:center;';
  var box = document.createElement('div');
  box.style.cssText = 'background:var(--card);border-radius:24px 24px 0 0;padding:28px 20px 36px;width:100%;max-width:480px;';
  box.innerHTML = '<div style="position:relative;font-size:19px;font-weight:900;color:var(--text);margin-bottom:18px;padding-right:30px;">'
    + '<button onclick="document.getElementById(\'daily-quiz-overlay\').remove()" style="position:absolute;top:0;right:0;background:none;border:none;font-size:22px;cursor:pointer;color:var(--muted);">✕</button>' + _esc(question) + '</div>'
    + opts.map((o, i) => '<button onclick="_dailyAnswer(' + i + ',' + correctIdx + ')" class="quiz-option" style="width:100%;margin-bottom:10px;" id="daily-opt-' + i + '">' + _esc(lang === 'zh' ? o.zh : o.en) + '</button>').join('');
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  speak(word.fr, 'fr-FR');
}
function _dailyAnswer(i, correctIdx) {
  var correct = i === correctIdx;
  document.querySelectorAll('[id^="daily-opt-"]').forEach(b => b.disabled = true);
  var opt = document.getElementById('daily-opt-' + i), cOpt = document.getElementById('daily-opt-' + correctIdx);
  if (opt && !correct) { opt.style.background = '#A63325'; opt.style.color = '#fff'; }
  if (cOpt) { cOpt.style.background = '#17594A'; cOpt.style.color = '#fff'; }
  if (correct) {
    localStorage.setItem('ff_daily_done', _dailyKey());
    addBonusXP(20);
    playTickSound();
    setTimeout(() => {
      var ov = document.getElementById('daily-quiz-overlay');
      if (ov) ov.remove();
      showStreakToast(lang === 'en' ? '🎉 Daily challenge done! +20 XP' : lang === 'zh' ? '🎉 每日挑战完成！+20 XP' : '🎉 Défi complété ! +20 XP');
      renderDailyChallenge();
    }, 850);
  }
}

/* ── Constructeur de phrases & Dictée ───────────────────────── */
var _constructItems = [], _constructIdx = 0, _constructAnswerTokens = [], _constructAnswered = false;
function openConstructeur() {
  var pool = VOCAB.filter(w => w.ex && w.ex.split(' ').length >= 3);
  if (!pool.length) return;
  _constructItems = pool.slice().sort(() => Math.random() - 0.5).slice(0, 10);
  _constructIdx = 0;
  document.getElementById('constructeur-view').classList.add('active');
  _renderConstructeur();
}
function closeConstructeur() { document.getElementById('constructeur-view').classList.remove('active'); }
function _renderConstructeur() {
  var w = _constructItems[_constructIdx];
  _constructAnswerTokens = []; _constructAnswered = false;
  var hint = lang === 'en' ? (w.ex_en || w.en) : lang === 'zh' ? w.zh : w.en;
  document.getElementById('construct-counter').textContent = (_constructIdx + 1) + ' / ' + _constructItems.length;
  document.getElementById('construct-hint').textContent = '💡 ' + hint;
  var fb = document.getElementById('construct-feedback'); fb.className = 'exercise-feedback'; fb.textContent = '';
  document.getElementById('construct-next-btn').style.display = 'none';
  document.getElementById('construct-check-btn').style.display = 'block';
  document.getElementById('construct-dots').innerHTML = _constructItems.map((_, i) => '<div style="width:8px;height:8px;border-radius:50%;background:' + (i === _constructIdx ? 'var(--brand)' : 'var(--border)') + '"></div>').join('');
  var words = w.ex.replace(/[.,!?;:]/g, '').split(' ').filter(x => x.trim());
  var shuffled = words.slice().sort(() => Math.random() - 0.5);
  window._constructCorrect = words;
  _updateConstructAnswer();
  document.getElementById('construct-bank').innerHTML = shuffled.map((word, i) =>
    '<button class="word-token" id="wt-' + i + '" onclick="_constructPick(' + i + ',\'' + word.replace(/'/g, "\\'") + '\')">' + _esc(word) + '</button>'
  ).join('');
}
function _constructPick(idx, word) {
  if (_constructAnswered) return;
  var btn = document.getElementById('wt-' + idx);
  if (btn) btn.classList.add('used');
  _constructAnswerTokens.push({ idx, word });
  _updateConstructAnswer();
}
function _updateConstructAnswer() {
  var el = document.getElementById('construct-answer');
  if (!el) return;
  if (!_constructAnswerTokens.length) {
    el.innerHTML = '<span style="color:var(--muted);font-size:13px;">' + (lang === 'en' ? 'Tap words to build the sentence' : lang === 'zh' ? '点击单词组成句子' : 'Clique sur les mots pour former la phrase') + '</span>';
    return;
  }
  el.innerHTML = _constructAnswerTokens.map((t, i) => '<button class="answer-token" onclick="_constructRemove(' + i + ')">' + _esc(t.word) + '</button>').join('');
}
function _constructRemove(i) {
  if (_constructAnswered) return;
  var t = _constructAnswerTokens[i];
  var btn = document.getElementById('wt-' + t.idx);
  if (btn) btn.classList.remove('used');
  _constructAnswerTokens.splice(i, 1);
  _updateConstructAnswer();
}
function checkConstructeur() {
  if (_constructAnswered) return;
  var built = _constructAnswerTokens.map(t => t.word).join(' '), correctStr = (window._constructCorrect || []).join(' ');
  var isCorrect = _accentNorm(built) === _accentNorm(correctStr);
  _constructAnswered = true;
  var fb = document.getElementById('construct-feedback');
  fb.className = 'exercise-feedback ' + (isCorrect ? 'correct' : 'wrong');
  fb.textContent = isCorrect ? (lang === 'en' ? '✅ Correct!' : lang === 'zh' ? '✅ 正确！' : '✅ Correct !')
    : (lang === 'en' ? '❌ Correct order: ' : lang === 'zh' ? '❌ 正确顺序：' : '❌ Ordre correct : ') + correctStr;
  document.getElementById('construct-next-btn').style.display = 'block';
  document.getElementById('construct-check-btn').style.display = 'none';
  if (isCorrect) { addBonusXP(5); playTickSound(); }
}
function nextConstructeur() {
  _constructIdx++;
  if (_constructIdx >= _constructItems.length) { closeConstructeur(); showStreakToast(lang === 'en' ? '🎉 Session complete!' : lang === 'zh' ? '🎉 练习完成！' : '🎉 Session terminée !'); }
  else _renderConstructeur();
}

var _dicteeItems = [], _dicteeIdx = 0, _dicteeAnswered = false;
function openDictee() {
  var pool = VOCAB.filter(w => w.ex && w.ex.length > 5);
  if (!pool.length) return;
  _dicteeItems = pool.slice().sort(() => Math.random() - 0.5).slice(0, 10);
  _dicteeIdx = 0;
  document.getElementById('dictee-view').classList.add('active');
  _renderDictee();
}
function closeDictee() { document.getElementById('dictee-view').classList.remove('active'); }
function _renderDictee() {
  _dicteeAnswered = false;
  var inp = document.getElementById('dictee-input'), fb = document.getElementById('dictee-feedback');
  document.getElementById('dictee-title').textContent = lang === 'en' ? 'Dictation' : lang === 'zh' ? '听写' : 'Dictée';
  document.getElementById('dictee-counter').textContent = (_dicteeIdx + 1) + ' / ' + _dicteeItems.length;
  inp.value = ''; inp.style.borderColor = ''; inp.disabled = false;
  fb.className = 'exercise-feedback'; fb.textContent = '';
  document.getElementById('dictee-next-btn').style.display = 'none';
  document.getElementById('dictee-check-btn').style.display = 'block';
  document.getElementById('dictee-play-btn').textContent = '▶ ' + (lang === 'en' ? 'Listen' : lang === 'zh' ? '听' : 'Écouter');
  document.getElementById('dictee-dots').innerHTML = _dicteeItems.map((_, i) => '<div style="width:8px;height:8px;border-radius:50%;background:' + (i === _dicteeIdx ? 'var(--brand)' : 'var(--border)') + '"></div>').join('');
  setTimeout(playDicteeAudio, 400);
}
function playDicteeAudio() { if (_dicteeItems[_dicteeIdx]) speak(_dicteeItems[_dicteeIdx].ex, 'fr-FR'); }
function checkDictee() {
  if (_dicteeAnswered) return;
  var w = _dicteeItems[_dicteeIdx], inp = document.getElementById('dictee-input'), fb = document.getElementById('dictee-feedback');
  if (!inp || !inp.value.trim()) return;
  var correct = _accentNorm(inp.value) === _accentNorm(w.ex);
  _dicteeAnswered = true; inp.disabled = true;
  inp.style.borderColor = correct ? 'var(--green)' : 'var(--red)';
  fb.className = 'exercise-feedback ' + (correct ? 'correct' : 'wrong');
  fb.textContent = correct ? (lang === 'en' ? '✅ Perfect!' : lang === 'zh' ? '✅ 完美！' : '✅ Parfait !')
    : (lang === 'en' ? '❌ Answer: ' : lang === 'zh' ? '❌ 答案：' : '❌ Réponse : ') + w.ex;
  document.getElementById('dictee-next-btn').style.display = 'block';
  document.getElementById('dictee-check-btn').style.display = 'none';
  if (correct) { addBonusXP(10); playTickSound(); }
}
function nextDictee() {
  _dicteeIdx++;
  if (_dicteeIdx >= _dicteeItems.length) { closeDictee(); showStreakToast(lang === 'en' ? '🎉 Dictation complete!' : lang === 'zh' ? '🎉 听写完成！' : '🎉 Dictée terminée !'); }
  else _renderDictee();
}

/* ── Dialogues ──────────────────────────────────────────────── */
var dlgState = { sceneIdx: 0, turnIdx: 0, scores: [], totalMax: 0, done: false };
function renderDialogues() {
  document.getElementById('dlg-list-view').style.display = '';
  document.getElementById('dlg-play-view').style.display = 'none';
  document.getElementById('dlg-result-view').style.display = 'none';
  document.getElementById('dlg-title-main').textContent = lang === 'en' ? 'Dialogues' : lang === 'zh' ? '对话' : 'Dialogues';
  document.getElementById('dlg-sub-main').textContent = lang === 'en' ? 'Practice everyday conversations' : lang === 'zh' ? '练习日常对话' : 'Pratique des conversations du quotidien';

  var grid = document.getElementById('dlg-scenes-grid');
  if (!grid) return;
  grid.innerHTML = '';
  var dlgProg = {};
  try { dlgProg = JSON.parse(localStorage.getItem('ff_dlg_progress') || '{}'); } catch (e) {}
  var storyShown = false;
  dlgData.forEach(function(scene, idx) {
    if (scene.story && !storyShown) {
      var sep = document.createElement('div'); sep.className = 'dlg-section-header';
      sep.textContent = lang === 'en' ? '📖 Progressive Stories' : lang === 'zh' ? '📖 连载故事' : '📖 Histoires progressives';
      grid.appendChild(sep); storyShown = true;
    }
    var prog = dlgProg['dlg_' + idx], bestPct = prog ? (prog.best || 0) : 0;
    var card = document.createElement('div');
    card.className = 'dlg-scene-card' + (prog ? (bestPct >= 80 ? ' completed-good' : bestPct >= 50 ? ' completed-ok' : ' completed-done') : '');
    var badgeHtml = prog ? '<span class="dlg-scene-done-badge ' + (bestPct >= 80 ? 'good' : bestPct >= 50 ? 'ok' : 'done') + '">' + (bestPct >= 50 ? '✓ ' + bestPct + '%' : '✓') + '</span>' : '';
    var episodeHtml = scene.story ? '<span class="dlg-scene-episode">Ép.' + scene.episode + '</span>' : '';
    card.innerHTML = '<div class="dlg-scene-emoji fg-art ' + fgArtFor(scene.nameKey.fr, '', 'fg-art-speak') + '" aria-hidden="true"></div>'
      + '<div class="dlg-scene-info"><div class="dlg-scene-name">' + (scene.nameKey[lang] || scene.nameKey.fr) + '</div>'
      + '<div class="dlg-scene-desc">' + (scene.descKey[lang] || scene.descKey.fr) + '</div>'
      + '<div class="dlg-scene-meta"><span class="dlg-scene-level">' + scene.level + '</span>' + episodeHtml + badgeHtml + '</div></div>'
      + '<div style="font-size:20px;color:var(--muted);">›</div>';
    card.onclick = () => dlgStartScene(idx);
    grid.appendChild(card);
  });
}

function dlgStartScene(idx) {
  var scene = dlgData[idx], resumed = false;
  try {
    var saved = JSON.parse(sessionStorage.getItem('ff_dlg_resume') || 'null');
    if (saved && saved.sceneIdx === idx && saved.turnIdx > 0 && saved.turnIdx < scene.turns.length) { dlgState = saved; resumed = true; }
  } catch (e) {}
  if (!resumed) dlgState = { sceneIdx: idx, turnIdx: 0, scores: [], totalMax: scene.turns.length * 3, done: false };
  document.getElementById('dlg-list-view').style.display = 'none';
  document.getElementById('dlg-result-view').style.display = 'none';
  document.getElementById('dlg-play-view').style.display = '';
  var badge = document.getElementById('dlg-scene-badge');
  badge.textContent = ''; badge.className = 'dlg-scene-badge fg-art ' + fgArtFor(scene.nameKey.fr, '', 'fg-art-speak');
  document.getElementById('dlg-scene-title').textContent = scene.nameKey[lang] || scene.nameKey.fr;
  document.getElementById('dlg-chat-area').innerHTML = '';
  document.getElementById('dlg-choices-area').innerHTML = '';
  document.getElementById('dlg-feedback-area').style.display = 'none';
  document.getElementById('dlg-next-btn').style.display = 'none';
  dlgShowTurn();
}

function dlgShowTurn() {
  var scene = dlgData[dlgState.sceneIdx], turn = scene.turns[dlgState.turnIdx];
  if (!turn) { dlgShowResult(); return; }
  document.getElementById('dlg-live-fill').style.width = Math.round(dlgState.turnIdx / scene.turns.length * 100) + '%';
  document.getElementById('dlg-live-txt').textContent = (dlgState.turnIdx + 1) + ' / ' + scene.turns.length;

  var npcName = scene.npcKey[lang] || scene.npcKey.fr, npcFr = turn.npc.fr;
  var npcHint = (lang !== 'fr' && turn.npc[lang]) ? '<div class="dlg-bubble-hint">' + _esc(turn.npc[lang]) + '</div>' : '';
  var wrap = document.createElement('div');
  wrap.className = 'dlg-bubble-wrap npc';
  wrap.innerHTML = '<div class="dlg-bubble-name">' + _esc(npcName) + '</div><div class="dlg-bubble npc">' + _esc(npcFr) + npcHint + '</div>'
    + '<button class="dlg-replay-btn" title="Rejouer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M11 5.5L6.5 9.5H3.5v5h3L11 18.5z"></path><path d="M15 9.5a3.6 3.6 0 0 1 0 5"></path></svg></button>';
  wrap.querySelector('.dlg-replay-btn').onclick = function() { playFr(npcFr, null, this); };
  var chatArea = document.getElementById('dlg-chat-area');
  chatArea.appendChild(wrap);
  playFr(npcFr);

  var choicesArea = document.getElementById('dlg-choices-area');
  choicesArea.innerHTML = '';
  // Ordre mélangé : dans les données, la meilleure réponse est toujours la première
  _shuffle(turn.choices.map((_, i) => i)).forEach(ci => {
    var choice = turn.choices[ci];
    var btn = document.createElement('button');
    btn.className = 'dlg-choice-btn';
    var chHint = (lang !== 'fr' && choice.text[lang]) ? '<span class="dlg-choice-hint">' + _esc(choice.text[lang]) + '</span>' : '';
    btn.innerHTML = (lang === 'en' ? 'A: ' : lang === 'zh' ? '选项：' : 'R : ') + _esc(choice.text.fr) + chHint;
    btn.onclick = () => dlgChoose(ci, btn);
    choicesArea.appendChild(btn);
  });
  document.getElementById('dlg-feedback-area').style.display = 'none';
  document.getElementById('dlg-next-btn').style.display = 'none';
}

function dlgChoose(choiceIdx, btn) {
  if (btn.disabled) return;
  var scene = dlgData[dlgState.sceneIdx], turn = scene.turns[dlgState.turnIdx], choice = turn.choices[choiceIdx];
  dlgState.scores.push(choice.score);
  Array.from(document.getElementById('dlg-choices-area').children).forEach(b => b.disabled = true);
  btn.classList.add(choice.score === 3 ? 'selected-good' : choice.score >= 1 ? 'selected-ok' : 'selected-bad');

  var userWrap = document.createElement('div');
  userWrap.className = 'dlg-bubble-wrap user';
  var bubbleClass = choice.score === 3 ? 'user' : choice.score >= 1 ? 'user ok' : 'user wrong';
  var choiceHint = (lang !== 'fr' && choice.text[lang]) ? '<div class="dlg-bubble-hint">' + _esc(choice.text[lang]) + '</div>' : '';
  userWrap.innerHTML = '<div class="dlg-bubble-name" style="text-align:right">' + _esc(scene.userKey[lang] || scene.userKey.fr) + '</div>'
    + '<div class="dlg-bubble ' + bubbleClass + '">' + _esc(choice.text.fr) + choiceHint + '</div>';
  document.getElementById('dlg-chat-area').appendChild(userWrap);
  playFr(choice.text.fr);

  var fb = document.getElementById('dlg-feedback-area');
  fb.textContent = (choice.score === 3 ? '✅ ' : choice.score >= 1 ? '⚠️ ' : '❌ ') + (choice.fb[lang] || choice.fb.fr);
  fb.className = 'dlg-feedback-area ' + (choice.score === 3 ? 'good' : choice.score >= 1 ? 'ok' : 'bad');
  fb.style.display = '';

  var nb = document.getElementById('dlg-next-btn');
  nb.textContent = dlgState.turnIdx >= scene.turns.length - 1 ? (lang === 'en' ? 'See results' : lang === 'zh' ? '查看结果' : 'Voir les résultats') : (lang === 'en' ? 'Next →' : lang === 'zh' ? '下一步 →' : 'Suivant →');
  nb.style.display = '';
  window.scrollTo(0, document.body.scrollHeight);
}

function dlgNext() {
  dlgState.turnIdx++;
  try { sessionStorage.setItem('ff_dlg_resume', JSON.stringify(dlgState)); } catch (e) {}
  if (dlgState.turnIdx >= dlgData[dlgState.sceneIdx].turns.length) dlgShowResult();
  else dlgShowTurn();
}

function dlgShowResult() {
  document.getElementById('dlg-play-view').style.display = 'none';
  document.getElementById('dlg-result-view').style.display = '';
  var total = dlgState.scores.reduce((a, b) => a + b, 0), max = dlgState.totalMax, pct = Math.round(total / max * 100);
  document.getElementById('dlg-result-icon').textContent = pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚';
  document.getElementById('dlg-result-title').textContent = pct >= 80 ? (lang === 'en' ? 'Excellent!' : lang === 'zh' ? '对话精彩！' : 'Excellente conversation !') : (lang === 'en' ? 'Good job!' : lang === 'zh' ? '继续加油！' : 'Bien joué !');
  document.getElementById('dlg-result-score').textContent = total + ' / ' + max + ' (' + pct + '%)';
  document.getElementById('dlg-result-tips').textContent = '';
  document.getElementById('dlg-retry-btn').textContent = lang === 'en' ? '↺ Retry' : lang === 'zh' ? '↺ 重试' : '↺ Rejouer';
  setTimeout(() => { document.getElementById('dlg-score-fill').style.width = pct + '%'; }, 100);

  var dlgProg = {};
  try { dlgProg = JSON.parse(localStorage.getItem('ff_dlg_progress') || '{}'); } catch (e) {}
  var key = 'dlg_' + dlgState.sceneIdx, prevPct = dlgProg[key] ? (dlgProg[key].best || 0) : 0;
  dlgProg[key] = { best: Math.max(prevPct, pct), completed: true, ts: Date.now() };
  localStorage.setItem('ff_dlg_progress', JSON.stringify(dlgProg));
  try { sessionStorage.removeItem('ff_dlg_resume'); } catch (e) {}
  var xpGain = Math.max(0, (pct >= 80 ? 30 : pct >= 50 ? 20 : 10) - (prevPct >= 80 ? 30 : prevPct >= 50 ? 20 : prevPct > 0 ? 10 : 0));
  if (xpGain > 0) { addBonusXP(xpGain); updateStreak(); checkBadges(); }
  if (pct >= 80) try { launchConfetti(); } catch (e) {}
}
function dlgRetry() { dlgStartScene(dlgState.sceneIdx); }
function dlgBackToList() { try { sessionStorage.removeItem('ff_dlg_resume'); } catch (e) {} renderDialogues(); }

/* ── Conjugaison ────────────────────────────────────────────── */
var conjPronouns = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
var conjTenseKeys = ['P', 'PC', 'I', 'F', 'CO'];
var conjTenseNames = {
  en: { P: 'Present', PC: 'Past Tense', I: 'Imperfect', F: 'Future', CO: 'Conditional' },
  fr: { P: 'Présent', PC: 'Passé composé', I: 'Imparfait', F: 'Futur simple', CO: 'Conditionnel' },
  zh: { P: '现在时', PC: '复合过去时', I: '未完成过去时', F: '将来时', CO: '条件式' }
};
var conjState = { mode: 'table', tense: 'P', grp: 'all', quizQ: [], quizIdx: 0, quizScore: 0 };

function renderConjugaison() {
  document.getElementById('conj-list-view').style.display = '';
  document.getElementById('conj-detail-view').style.display = 'none';
  document.getElementById('conj-quiz-view').style.display = 'none';
  document.getElementById('conj-result-view').style.display = 'none';
  document.getElementById('conj-title-main').textContent = lang === 'en' ? 'Conjugation' : lang === 'zh' ? '动词变位' : 'Conjugaison';
  document.getElementById('conj-sub-main').textContent = lang === 'en' ? 'Master French verbs' : lang === 'zh' ? '掌握法语动词变位' : 'Maîtrisez les verbes français';

  var grpLabels = { all: lang === 'en' ? 'All' : lang === 'zh' ? '全部' : 'Tous', '1': '1er gr. (-ER)', '2': '2ème gr. (-IR)', '3': '3ème gr.', pro: lang === 'en' ? 'Pronominal' : lang === 'zh' ? '代词动词' : 'Pronominaux' };
  ['all', '1', '2', '3', 'pro'].forEach(g => {
    var btn = document.getElementById('cg-' + g);
    if (btn) { btn.textContent = grpLabels[g]; btn.className = 'conj-grp-btn' + (conjState.grp === g ? ' active' : ''); }
  });
  var tb = document.getElementById('conj-btn-table'), qb = document.getElementById('conj-btn-quiz');
  if (tb) { tb.textContent = '📋 ' + (lang === 'en' ? 'Table' : lang === 'zh' ? '表格' : 'Tableau'); tb.className = 'conj-mode-btn' + (conjState.mode === 'table' ? ' active' : ''); }
  if (qb) { qb.textContent = '🎯 Quiz'; qb.className = 'conj-mode-btn' + (conjState.mode === 'quiz' ? ' active' : ''); }

  if (conjState.mode === 'table') {
    var grid = document.getElementById('conj-verb-grid');
    if (!grid) return;
    grid.innerHTML = '';
    var badgeTxt = { '1': '-ER', '2': '-IR', '3': 'irrég.', pro: 'pronom.' };
    var badgeCls = { '1': 'badge-1', '2': 'badge-2', '3': 'badge-3', pro: 'badge-pro' };
    conjVerbs.forEach((v, i) => {
      if (conjState.grp !== 'all' && v.grp !== conjState.grp) return;
      var card = document.createElement('div');
      card.className = 'conj-verb-card';
      card.innerHTML = '<div class="conj-verb-inf">' + _esc(v.inf) + '</div><div class="conj-verb-tr">' + _esc(lang === 'en' ? v.en : lang === 'zh' ? v.zh : '') + '</div>'
        + (conjState.grp === 'all' ? '<span class="conj-grp-badge ' + badgeCls[v.grp] + '">' + badgeTxt[v.grp] + '</span>' : '');
      card.onclick = () => conjShowVerb(i);
      grid.appendChild(card);
    });
  } else {
    conjStartQuiz();
  }
}
function conjSetGroup(grp) { conjState.grp = grp; renderConjugaison(); }
function conjSetMode(mode) { conjState.mode = mode; renderConjugaison(); }
function conjShowVerb(idx) {
  var v = conjVerbs[idx];
  conjState.verbIdx = idx; conjState.tense = conjState.tense || 'P';
  document.getElementById('conj-list-view').style.display = 'none';
  document.getElementById('conj-detail-view').style.display = '';
  document.getElementById('conj-verb-hero').innerHTML = '<div class="conj-verb-hero-inf">' + _esc(v.inf) + '</div><div class="conj-verb-hero-tr">' + _esc(lang === 'en' ? v.en : lang === 'zh' ? v.zh : '') + '</div>';
  var bar = document.getElementById('conj-tense-bar');
  bar.innerHTML = '';
  var tnames = conjTenseNames[lang] || conjTenseNames.fr;
  conjTenseKeys.forEach(k => {
    var btn = document.createElement('button');
    btn.className = 'conj-tense-tab' + (k === conjState.tense ? ' active' : '');
    btn.textContent = tnames[k];
    btn.onclick = () => { conjState.tense = k; conjRenderTable(v); bar.querySelectorAll('.conj-tense-tab').forEach(b => b.classList.remove('active')); btn.classList.add('active'); };
    bar.appendChild(btn);
  });
  conjRenderTable(v);
}
function conjRenderTable(v) {
  var tbl = document.getElementById('conj-table'), forms = v[conjState.tense] || [];
  tbl.innerHTML = '';
  conjPronouns.forEach((pron, i) => {
    tbl.innerHTML += '<div class="conj-row-pron">' + pron + '</div><div class="conj-row-form">' + _esc(forms[i] || '') + '</div>';
  });
}
function conjBackToList() { conjState.mode = 'table'; renderConjugaison(); }
function conjStartQuiz() {
  document.getElementById('conj-list-view').style.display = 'none';
  document.getElementById('conj-quiz-view').style.display = '';
  document.getElementById('conj-result-view').style.display = 'none';
  var pool = conjVerbs.map((_, i) => i).filter(i => conjState.grp === 'all' || conjVerbs[i].grp === conjState.grp);
  if (!pool.length) pool = conjVerbs.map((_, i) => i);
  var qs = [], shuffledTenses = _shuffle(conjTenseKeys.slice());
  for (var i = 0; i < 15; i++) {
    var tk = i < conjTenseKeys.length ? shuffledTenses[i] : conjTenseKeys[Math.floor(Math.random() * conjTenseKeys.length)];
    var vi = pool[Math.floor(Math.random() * pool.length)], pi = Math.floor(Math.random() * 6), correct = conjVerbs[vi][tk][pi], wrongs = [];
    for (var a = 0; a < 120 && wrongs.length < 3; a++) {
      var wi = pool[Math.floor(Math.random() * pool.length)];
      if (conjVerbs[wi].pro !== conjVerbs[vi].pro) continue;
      var wf = conjVerbs[wi][tk][pi];
      if (wf !== correct && wrongs.indexOf(wf) === -1) wrongs.push(wf);
    }
    if (wrongs.length < 3) conjVerbs[vi][tk].forEach(f => { if (f !== correct && wrongs.length < 3 && wrongs.indexOf(f) === -1) wrongs.push(f); });
    qs.push({ vi, pi, tk, correct, choices: _shuffle([correct, wrongs[0] || '—', wrongs[1] || '—', wrongs[2] || '—']) });
  }
  conjState.quizQ = qs; conjState.quizIdx = 0; conjState.quizScore = 0;
  conjShowQuizQuestion();
}
function conjShowQuizQuestion() {
  var q = conjState.quizQ[conjState.quizIdx];
  if (!q) { conjShowResult(); return; }
  var v = conjVerbs[q.vi], tnames = conjTenseNames[lang] || conjTenseNames.fr;
  document.getElementById('conj-qprog-fill').style.width = Math.round(conjState.quizIdx / conjState.quizQ.length * 100) + '%';
  document.getElementById('conj-qprog-txt').textContent = (conjState.quizIdx + 1) + ' / ' + conjState.quizQ.length;
  var vtr = lang === 'en' ? v.en : lang === 'zh' ? v.zh : '';
  document.getElementById('conj-quiz-q').innerHTML = '<div class="conj-quiz-q-verb">' + _esc(v.inf) + '</div>'
    + '<div class="conj-quiz-q-info">' + (vtr ? '(' + _esc(vtr) + ') ' : '') + '<strong>' + tnames[q.tk] + '</strong></div>'
    + '<div class="conj-quiz-q-pron">' + conjPronouns[q.pi] + ' …</div>';
  var cDiv = document.getElementById('conj-quiz-choices'); cDiv.innerHTML = '';
  q.choices.forEach(c => {
    var btn = document.createElement('button'); btn.className = 'conj-quiz-choice'; btn.textContent = c;
    btn.onclick = () => conjQuizChoose(c, btn); cDiv.appendChild(btn);
  });
  document.getElementById('conj-quiz-fb').style.display = 'none';
  document.getElementById('conj-quiz-next').style.display = 'none';
}
function conjQuizChoose(chosen, btn) {
  var q = conjState.quizQ[conjState.quizIdx];
  if (!q || btn.disabled) return;
  var isCorrect = chosen === q.correct;
  if (isCorrect) conjState.quizScore++;
  Array.from(document.getElementById('conj-quiz-choices').children).forEach(b => {
    b.disabled = true;
    if (b.textContent === q.correct) b.classList.add('correct');
    else if (b === btn && !isCorrect) b.classList.add('wrong');
  });
  var fb = document.getElementById('conj-quiz-fb');
  fb.textContent = isCorrect ? (lang === 'en' ? '✅ Correct!' : lang === 'zh' ? '✅ 正确！' : '✅ Correct !')
    : (lang === 'en' ? '❌ Answer: ' : lang === 'zh' ? '❌ 答案：' : '❌ Réponse : ') + q.correct;
  fb.className = 'dlg-feedback-area ' + (isCorrect ? 'good' : 'bad'); fb.style.display = '';
  var nb = document.getElementById('conj-quiz-next');
  nb.textContent = conjState.quizIdx >= conjState.quizQ.length - 1 ? (lang === 'en' ? 'See results' : lang === 'zh' ? '查看结果' : 'Voir les résultats') : (lang === 'en' ? 'Next →' : lang === 'zh' ? '下一步 →' : 'Suivant →');
  nb.style.display = '';
}
function conjQuizNext() { conjState.quizIdx++; if (conjState.quizIdx >= conjState.quizQ.length) conjShowResult(); else conjShowQuizQuestion(); }
function conjShowResult() {
  document.getElementById('conj-quiz-view').style.display = 'none';
  document.getElementById('conj-result-view').style.display = '';
  var s = conjState.quizScore, m = conjState.quizQ.length, pct = Math.round(s / m * 100);
  var title = lang === 'en' ? (pct >= 80 ? 'Excellent!' : pct >= 50 ? 'Good job!' : 'Keep practicing!')
            : lang === 'zh' ? (pct >= 80 ? '太棒了！' : pct >= 50 ? '做得好！' : '继续练习！')
            : (pct >= 80 ? 'Excellent !' : pct >= 50 ? 'Bien joué !' : 'Continuez !');
  var tips = lang === 'en' ? (pct >= 80 ? 'Great mastery of the tenses!' : 'Review irregular verbs and past tenses.')
           : lang === 'zh' ? (pct >= 80 ? '时态掌握得很好！' : '复习不规则动词和过去时。')
           : (pct >= 80 ? 'Belle maîtrise des temps !' : 'Révisez les verbes irréguliers et les temps du passé.');
  document.getElementById('conj-r-icon').textContent = pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚';
  document.getElementById('conj-r-title').textContent = title;
  document.getElementById('conj-r-score').textContent = s + ' / ' + m + ' (' + pct + '%)';
  document.getElementById('conj-r-tips').textContent = tips;
  document.getElementById('conj-r-retry').textContent = lang === 'en' ? '↺ Retry' : lang === 'zh' ? '↺ 重试' : '↺ Rejouer';
  setTimeout(() => { document.getElementById('conj-r-fill').style.width = pct + '%'; }, 100);
}
function conjRetry() { conjState.mode = 'quiz'; renderConjugaison(); }

/* ── Écoute ─────────────────────────────────────────────────── */
var ecouteState = { levelIdx: 0, exIdx: 0, score: 0, playing: false };
function renderEcoute() {
  document.getElementById('ecoute-levels-view').style.display = '';
  document.getElementById('ecoute-play-view').style.display = 'none';
  document.getElementById('ecoute-result-view').style.display = 'none';
  document.getElementById('ecoute-title-main').textContent = lang === 'en' ? 'Listening' : lang === 'zh' ? '听力' : 'Écoute';
  document.getElementById('ecoute-sub-main').textContent = lang === 'en' ? 'Train your French ear' : lang === 'zh' ? '训练您的法语耳朵' : 'Entraînez votre oreille au français';
  var grid = document.getElementById('ecoute-levels-grid'); grid.innerHTML = '';
  ecouteData.forEach((lvl, i) => {
    var card = document.createElement('div'); card.className = 'ecoute-level-card';
    card.innerHTML = '<div class="ecoute-level-emoji">' + lvl.emoji + '</div><div class="ecoute-level-info">'
      + '<div class="ecoute-level-name">' + (lvl.nameKey[lang] || lvl.nameKey.fr) + ' <span style="font-size:13px;color:' + lvl.color + '">' + lvl.level + '</span></div>'
      + '<div class="ecoute-level-desc">' + (lvl.descKey[lang] || lvl.descKey.fr) + '</div>'
      + '<div class="ecoute-level-count" style="background:' + lvl.color + '">' + lvl.exercises.length + (lang === 'en' ? ' exercises' : lang === 'zh' ? '道题' : ' exercices') + '</div></div>'
      + '<div style="font-size:20px;color:var(--muted);">›</div>';
    card.onclick = () => ecouteStartLevel(i);
    grid.appendChild(card);
  });
}
function ecouteStartLevel(idx) {
  ecouteState = { levelIdx: idx, exIdx: 0, score: 0, playing: false };
  document.getElementById('ecoute-levels-view').style.display = 'none';
  document.getElementById('ecoute-result-view').style.display = 'none';
  document.getElementById('ecoute-play-view').style.display = '';
  ecouteShowExercise();
}
function ecouteShowExercise() {
  var lvl = ecouteData[ecouteState.levelIdx], ex = lvl.exercises[ecouteState.exIdx];
  if (!ex) { ecouteShowResult(); return; }
  document.getElementById('ecoute-prog-fill').style.width = Math.round(ecouteState.exIdx / lvl.exercises.length * 100) + '%';
  document.getElementById('ecoute-prog-txt').textContent = (ecouteState.exIdx + 1) + ' / ' + lvl.exercises.length;
  var badge = document.getElementById('ecoute-level-badge'); badge.textContent = lvl.level; badge.style.background = lvl.color;
  var playBtn = document.getElementById('ecoute-play-btn'); playBtn.textContent = '▶'; playBtn.className = 'ecoute-play-btn';
  document.getElementById('ecoute-play-label').textContent = lang === 'en' ? 'Tap to listen' : lang === 'zh' ? '点击收听' : 'Appuyer pour écouter';
  document.getElementById('ecoute-hint').textContent = lang === 'en' ? 'You can listen multiple times' : lang === 'zh' ? '可以多次收听' : 'Vous pouvez écouter plusieurs fois';

  var correctText = ex.c[ex.r], cArea = document.getElementById('ecoute-choices'); cArea.innerHTML = '';
  _shuffle(ex.c.slice()).forEach(choice => {
    var btn = document.createElement('button'); btn.className = 'dlg-choice-btn'; btn.textContent = choice;
    btn.onclick = () => ecouteChoose(choice, correctText, btn, cArea); cArea.appendChild(btn);
  });
  document.getElementById('ecoute-fb').style.display = 'none';
  document.getElementById('ecoute-next-btn').style.display = 'none';
  setTimeout(ecoutePlay, 400);
}
function ecoutePlay() {
  var ex = ecouteData[ecouteState.levelIdx].exercises[ecouteState.exIdx];
  if (!ex) return;
  var playBtn = document.getElementById('ecoute-play-btn'), playLbl = document.getElementById('ecoute-play-label');
  playBtn.textContent = '🔊'; playBtn.className = 'ecoute-play-btn playing';
  playLbl.textContent = lang === 'en' ? 'Playing...' : lang === 'zh' ? '播放中...' : 'Lecture...';
  playFr(ex.t, () => {
    playBtn.disabled = false; playBtn.className = 'ecoute-play-btn'; playBtn.textContent = '▶';
    playLbl.textContent = lang === 'en' ? 'Tap to listen again' : lang === 'zh' ? '再次点击收听' : 'Écouter à nouveau';
  }, playBtn);
}
function ecouteChoose(chosen, correct, btn, cArea) {
  if (btn.disabled) return;
  var isCorrect = chosen === correct;
  if (isCorrect) ecouteState.score++;
  Array.from(cArea.children).forEach(b => {
    b.disabled = true;
    if (b.textContent === correct) b.classList.add('selected-good');
    else if (b === btn && !isCorrect) b.classList.add('selected-bad');
  });
  var fb = document.getElementById('ecoute-fb');
  fb.textContent = isCorrect ? (lang === 'en' ? '✅ Correct!' : lang === 'zh' ? '✅ 正确！' : '✅ Correct !')
    : (lang === 'en' ? '❌ Answer: ' : lang === 'zh' ? '❌ 答案：' : '❌ La bonne phrase était : ') + correct;
  fb.className = 'dlg-feedback-area ' + (isCorrect ? 'good' : 'bad'); fb.style.display = '';
  var nb = document.getElementById('ecoute-next-btn');
  nb.textContent = ecouteState.exIdx >= ecouteData[ecouteState.levelIdx].exercises.length - 1 ? (lang === 'en' ? 'See results' : lang === 'zh' ? '查看结果' : 'Voir les résultats') : (lang === 'en' ? 'Next →' : lang === 'zh' ? '下一步 →' : 'Suivant →');
  nb.style.display = '';
  stopFr();
}
function ecouteNext() { ecouteState.exIdx++; if (ecouteState.exIdx >= ecouteData[ecouteState.levelIdx].exercises.length) ecouteShowResult(); else ecouteShowExercise(); }
function ecouteShowResult() {
  document.getElementById('ecoute-play-view').style.display = 'none';
  document.getElementById('ecoute-result-view').style.display = '';
  stopFr();
  var s = ecouteState.score, m = ecouteData[ecouteState.levelIdx].exercises.length, pct = Math.round(s / m * 100);
  var title = lang === 'en' ? (pct >= 80 ? 'Excellent listening!' : pct >= 50 ? 'Good ear!' : 'Keep training!')
            : lang === 'zh' ? (pct >= 80 ? '听力很棒！' : pct >= 50 ? '耳力不错！' : '继续训练！')
            : (pct >= 80 ? 'Excellent !' : pct >= 50 ? 'Bonne oreille !' : 'Continuez !');
  var tips = lang === 'en' ? (pct >= 80 ? 'Your ear is sharp! Try the next level.' : 'Listen carefully to word liaisons.')
           : lang === 'zh' ? (pct >= 80 ? '听力很准！试试下一级。' : '注意法语词与词之间的连读。')
           : (pct >= 80 ? 'Votre oreille est bien entraînée !' : 'Écoutez attentivement les liaisons entre les mots.');
  document.getElementById('ecoute-r-icon').textContent = pct >= 80 ? '🏆' : pct >= 50 ? '👍' : '📚';
  document.getElementById('ecoute-r-title').textContent = title;
  document.getElementById('ecoute-r-score').textContent = s + ' / ' + m + ' (' + pct + '%)';
  document.getElementById('ecoute-r-tips').textContent = tips;
  document.getElementById('ecoute-r-retry').textContent = lang === 'en' ? '↺ Retry' : lang === 'zh' ? '↺ 重试' : '↺ Rejouer';
  setTimeout(() => { document.getElementById('ecoute-r-fill').style.width = pct + '%'; }, 100);
}
function ecouteRetry() { ecouteStartLevel(ecouteState.levelIdx); }
function ecouteBackToLevels() { stopFr(); renderEcoute(); }

/* ── Mini-jeux : Matching & Pendu (bugs apostrophes/tirets corrigés) */
var _mgWords = [], _matchState = { selIdx: null, matched: [], errors: 0 };
var _penduState = { word: '', hint: '', guessed: [], wrong: [], maxWrong: 6 };

function openMinigame(type) {
  var pool = VOCAB.filter(v => v.en && v.fr && (type === 'matching' || /^[a-zA-ZÀ-ÿ\s'\-]{3,18}$/.test(v.fr)));
  _mgWords = _shuffle(pool.slice()).slice(0, 8);
  var overlay = document.getElementById('minigame-overlay'), title = document.getElementById('minigame-title');
  if (!overlay) return;
  overlay.style.display = 'flex';
  if (type === 'matching') {
    title.textContent = lang === 'en' ? '🎯 Matching' : lang === 'zh' ? '🎯 配对游戏' : '🎯 Matching';
    _renderMatching();
  } else {
    title.textContent = lang === 'en' ? '🕹️ Hangman' : lang === 'zh' ? '🕹️ 猜词游戏' : '🕹️ Pendu';
    _renderPendu();
  }
}
function closeMinigame() { var o = document.getElementById('minigame-overlay'); if (o) o.style.display = 'none'; }

function _renderMatching() {
  var words = _mgWords.slice(0, 6);
  _matchState = { selIdx: null, matched: [], errors: 0, words: words };
  var enOrder = _shuffle(words.map((_, i) => i));
  var html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">';
  for (var i = 0; i < words.length; i++) {
    html += '<button class="mg-btn" data-mg-fr="' + i + '" onclick="_matchClick(this,\'fr\',' + i + ')" style="background:var(--card);border:2px solid var(--border);border-radius:10px;padding:10px 8px;font-size:0.85rem;font-weight:700;color:var(--text);cursor:pointer;">' + _esc(words[i].fr) + '</button>';
    html += '<button class="mg-btn" data-mg-en="' + enOrder[i] + '" onclick="_matchClick(this,\'en\',' + enOrder[i] + ')" style="background:var(--card);border:2px solid var(--border);border-radius:10px;padding:10px 8px;font-size:0.85rem;color:var(--text);cursor:pointer;">' + _esc(words[enOrder[i]].en) + '</button>';
  }
  html += '</div><div id="mg-match-score" style="text-align:center;font-size:0.9rem;color:var(--muted);">' + (lang === 'en' ? 'Tap a French word then its translation' : 'Touche un mot FR puis sa traduction') + '</div>';
  document.getElementById('minigame-body').innerHTML = html;
}

function _matchClick(btn, side, idx) {
  if (btn.disabled) return;
  if (side === 'fr') {
    document.querySelectorAll('[data-mg-fr]').forEach(b => { if (!b.disabled) { b.style.borderColor = 'var(--border)'; b.style.background = 'var(--card)'; } });
    _matchState.selIdx = idx;
    btn.style.borderColor = 'var(--brand)'; btn.style.background = 'var(--brand-soft)';
  } else if (_matchState.selIdx !== null) {
    if (idx === _matchState.selIdx) {
      var frBtn = document.querySelector('[data-mg-fr="' + idx + '"]');
      if (frBtn) { frBtn.style.borderColor = 'var(--green)'; frBtn.style.background = 'var(--green-soft)'; frBtn.disabled = true; }
      btn.style.borderColor = 'var(--green)'; btn.style.background = 'var(--green-soft)'; btn.disabled = true;
      _matchState.matched.push(idx); _matchState.selIdx = null;
      if (_matchState.matched.length === _matchState.words.length) {
        document.getElementById('mg-match-score').innerHTML = '<span style="color:var(--green);font-weight:700;">' + (lang === 'en' ? '🎉 All matched!' : '🎉 Tout trouvé !') + '</span> <button onclick="openMinigame(\'matching\')" class="btn-primary" style="width:auto;min-height:36px;padding:6px 14px;margin-left:8px;">' + (lang === 'en' ? 'Play again' : 'Rejouer') + '</button>';
      }
    } else {
      _matchState.errors++;
      btn.style.borderColor = 'var(--red)'; btn.style.background = 'var(--red-soft)';
      setTimeout(() => { btn.style.borderColor = 'var(--border)'; btn.style.background = 'var(--card)'; }, 500);
      document.querySelectorAll('[data-mg-fr]').forEach(b => { if (!b.disabled) { b.style.borderColor = 'var(--border)'; b.style.background = 'var(--card)'; } });
      _matchState.selIdx = null;
    }
  }
}

var _PENDU_LETTERS = 'abcdefghijklmnopqrstuvwxyzéèêëàâùûîïôçœ';
function _renderPendu() {
  var w = _mgWords[Math.floor(Math.random() * _mgWords.length)];
  _penduState = { word: w.fr.toLowerCase(), hint: lang === 'zh' ? w.zh : w.en, guessed: [], wrong: [], maxWrong: 6 };
  _drawPendu();
}
function _drawPendu() {
  var s = _penduState;
  var isLetter = ch => _PENDU_LETTERS.indexOf(ch) !== -1;
  var display = s.word.split('').map(ch => {
    if (ch === ' ') return '&nbsp;&nbsp;';
    if (!isLetter(ch) || s.guessed.indexOf(ch) !== -1) return '<span style="font-size:1.4rem;font-weight:700;">' + _esc(ch) + '</span>';
    return '<span style="display:inline-block;width:22px;border-bottom:2px solid var(--text);margin:0 2px;">&nbsp;</span>';
  }).join('');
  var gallows = ['😶', '😟', '😰', '😱', '💀', '☠️'];
  var won = s.word.split('').every(ch => !isLetter(ch) || s.guessed.indexOf(ch) !== -1);
  var lost = s.wrong.length >= s.maxWrong;
  var html = '<div style="text-align:center;margin-bottom:12px;">'
    + '<div style="font-size:3rem;">' + gallows[Math.min(s.wrong.length, gallows.length - 1)] + '</div>'
    + '<div style="margin:12px 0;">' + display + '</div>'
    + '<div style="font-size:0.85rem;color:var(--muted);margin-bottom:8px;">' + (lang === 'en' ? 'Hint: ' : 'Indice : ') + _esc(s.hint) + '</div>'
    + (s.wrong.length ? '<div style="font-size:0.85rem;color:var(--red);margin-bottom:8px;">' + (lang === 'en' ? 'Wrong: ' : 'Erreurs : ') + s.wrong.join(', ') + '</div>' : '');
  if (won) {
    html += '<div style="color:var(--green);font-weight:800;">🎉 ' + (lang === 'en' ? 'You got it!' : 'Bravo !') + '</div><button onclick="_renderPendu()" class="btn-primary" style="margin-top:10px;max-width:200px;">' + (lang === 'en' ? 'Next word' : 'Mot suivant') + '</button>';
  } else if (lost) {
    html += '<div style="color:var(--red);font-weight:800;">😢 ' + (lang === 'en' ? 'The word was: ' : 'Le mot était : ') + '<em>' + _esc(s.word) + '</em></div><button onclick="_renderPendu()" class="btn-primary" style="margin-top:10px;max-width:200px;">' + (lang === 'en' ? 'Try again' : 'Réessayer') + '</button>';
  } else {
    html += '<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px;">'
      + _PENDU_LETTERS.split('').map(l => {
          var used = s.guessed.indexOf(l) !== -1 || s.wrong.indexOf(l) !== -1;
          return '<button onclick="_penduGuess(\'' + l + '\')" ' + (used ? 'disabled' : '') + ' style="width:32px;height:32px;border-radius:6px;border:1.5px solid var(--border-strong);background:' + (used ? 'var(--bg-soft)' : 'var(--card)') + ';color:' + (used ? 'var(--muted)' : 'var(--text)') + ';font-size:0.85rem;font-weight:700;cursor:pointer;">' + l + '</button>';
        }).join('') + '</div>';
  }
  document.getElementById('minigame-body').innerHTML = html + '</div>';
}
function _penduGuess(letter) {
  if (_penduState.word.indexOf(letter) !== -1) _penduState.guessed.push(letter);
  else _penduState.wrong.push(letter);
  _drawPendu();
}

/* ── Duel (bug hostScore/guestScore corrigé) ────────────────── */
var _duelState = { roomId: null, isHost: false, myScore: 0, qIdx: 0, questions: [] };
function openDuel() { document.getElementById('duel-overlay').style.display = 'flex'; _renderDuelLobby(); }
function closeDuel() { document.getElementById('duel-overlay').style.display = 'none'; _duelState = { roomId: null, isHost: false, myScore: 0, qIdx: 0, questions: [] }; }

function _renderDuelLobby() {
  document.getElementById('duel-body').innerHTML = '<div style="text-align:center;">'
    + '<div style="font-size:3rem;margin-bottom:8px;">⚔️</div>'
    + '<p style="color:var(--muted);font-size:0.9rem;margin-bottom:18px;">' + (lang === 'en' ? 'Challenge a friend to a 5-question quiz duel!' : lang === 'zh' ? '和朋友进行5题对决！' : 'Défie un ami en 5 questions !') + '</p>'
    + '<button onclick="_duelCreate()" class="btn-primary" style="margin-bottom:12px;">' + (lang === 'en' ? '🆕 Create a Duel Room' : lang === 'zh' ? '🆕 创建对决房间' : '🆕 Créer une salle') + '</button>'
    + '<div style="display:flex;gap:8px;align-items:center;"><input id="duel-code-input" placeholder="' + (lang === 'en' ? 'Room code' : 'Code de salle') + '" style="flex:1;padding:12px;border-radius:10px;border:1.5px solid var(--border-strong);background:var(--bg);color:var(--text);">'
    + '<button onclick="_duelJoin()" style="background:var(--green);color:#fff;border:none;border-radius:10px;padding:12px 16px;font-weight:700;cursor:pointer;">' + (lang === 'en' ? 'Join' : 'Rejoindre') + '</button></div></div>';
}

function _duelCreate() {
  var db = window._fbDb, user = window._fbAuth && window._fbAuth.currentUser;
  if (!db) { showStreakToast('Firestore indisponible'); return; }
  var code = Math.random().toString(36).substring(2, 7).toUpperCase();
  var qs = _duelPickQuestions();
  _duelState = { roomId: code, isHost: true, myScore: 0, qIdx: 0, questions: qs };
  db.collection('duels').doc(code).set({
    created: Date.now(), host: user ? (user.displayName || 'Joueur 1') : 'Joueur 1',
    hostScore: null, guestScore: null, guestName: null, questions: qs, status: 'waiting'
  }).then(() => _renderDuelWaiting(code)).catch(e => showStreakToast('Error: ' + e.message));
}

function _renderDuelWaiting(code) {
  document.getElementById('duel-body').innerHTML = '<div style="text-align:center;">'
    + '<p style="font-weight:700;margin-bottom:6px;">' + (lang === 'en' ? 'Room created!' : 'Salle créée !') + '</p>'
    + '<div style="background:#1D444F;color:#fff;border-radius:14px;padding:16px;font-size:2rem;font-weight:900;letter-spacing:0.15em;margin-bottom:14px;">' + code + '</div>'
    + '<button onclick="navigator.clipboard&&navigator.clipboard.writeText(\'' + code + '\')" class="btn-secondary" style="margin-bottom:14px;">📋 ' + (lang === 'en' ? 'Copy code' : 'Copier') + '</button>'
    + '<button onclick="_duelStartQuiz()" class="btn-primary">' + (lang === 'en' ? 'Start Quiz!' : 'Commencer le quiz !') + '</button></div>';
}

function _duelJoin() {
  var code = (document.getElementById('duel-code-input').value || '').trim().toUpperCase();
  if (!code || !window._fbDb) return;
  window._fbDb.collection('duels').doc(code).get().then(doc => {
    if (!doc.exists) { showStreakToast(lang === 'en' ? 'Room not found!' : 'Salle introuvable !'); return; }
    var data = doc.data(), user = window._fbAuth && window._fbAuth.currentUser;
    _duelState = { roomId: code, isHost: false, myScore: 0, qIdx: 0, questions: data.questions };
    window._fbDb.collection('duels').doc(code).update({ guestName: user ? (user.displayName || 'Joueur 2') : 'Joueur 2', status: 'playing' });
    _duelStartQuiz();
  }).catch(e => showStreakToast('Error: ' + e.message));
}

function _duelPickQuestions() {
  var pool = VOCAB.filter(v => v.en && v.fr), qs = [], used = {};
  while (qs.length < 5 && Object.keys(used).length < pool.length) {
    var idx = Math.floor(Math.random() * pool.length);
    if (used[idx]) continue; used[idx] = true;
    var w = pool[idx], opts = [w.en];
    while (opts.length < 4) { var r = pool[Math.floor(Math.random() * pool.length)]; if (opts.indexOf(r.en) === -1) opts.push(r.en); }
    _shuffle(opts);
    qs.push({ q: w.fr, opts: opts, ans: opts.indexOf(w.en) });
  }
  return qs;
}

function _duelStartQuiz() { _duelState.myScore = 0; _duelState.qIdx = 0; _renderDuelQuestion(); }
function _renderDuelQuestion() {
  if (_duelState.qIdx >= _duelState.questions.length) { _duelFinish(); return; }
  var q = _duelState.questions[_duelState.qIdx];
  document.getElementById('duel-body').innerHTML = '<div style="margin-bottom:8px;font-size:0.85rem;color:var(--muted);">' + (_duelState.qIdx + 1) + '/' + _duelState.questions.length + '</div>'
    + '<div style="background:#1D444F;color:#fff;border-radius:14px;padding:18px;text-align:center;font-size:1.3rem;font-weight:700;margin-bottom:14px;">' + _esc(q.q) + '</div>'
    + q.opts.map((opt, oi) => '<button onclick="_duelAnswer(' + oi + ')" class="quiz-option" style="width:100%;margin-bottom:8px;">' + _esc(opt) + '</button>').join('');
}
function _duelAnswer(optIdx) {
  var q = _duelState.questions[_duelState.qIdx], correct = optIdx === q.ans;
  if (correct) _duelState.myScore++;
  document.getElementById('duel-body').querySelectorAll('button').forEach((b, i) => {
    b.disabled = true;
    if (i === q.ans) { b.style.background = '#17594A'; b.style.color = '#fff'; }
    else if (i === optIdx && !correct) { b.style.background = '#A63325'; b.style.color = '#fff'; }
  });
  setTimeout(() => { _duelState.qIdx++; _renderDuelQuestion(); }, 800);
}
function _duelFinish() {
  var score = _duelState.myScore, total = _duelState.questions.length;
  if (window._fbDb && _duelState.roomId) {
    var update = _duelState.isHost ? { hostScore: score } : { guestScore: score, status: 'done' };
    window._fbDb.collection('duels').doc(_duelState.roomId).update(update).catch(() => {});
  }
  document.getElementById('duel-body').innerHTML = '<div style="text-align:center;">'
    + '<div style="font-size:3rem;margin-bottom:8px;">' + (score === total ? '🏆' : '⭐') + '</div>'
    + '<div style="font-size:1.5rem;font-weight:800;margin-bottom:10px;">' + score + '/' + total + '</div>'
    + (_duelState.roomId ? '<button onclick="_duelCheckOpp()" class="btn-primary" style="margin-bottom:10px;">🔄 ' + (lang === 'en' ? 'Check opponent' : "Voir l'adversaire") + '</button>' : '')
    + '<button onclick="closeDuel()" class="btn-secondary">' + (lang === 'en' ? 'Close' : 'Fermer') + '</button></div>';
}
function _duelCheckOpp() {
  if (!window._fbDb || !_duelState.roomId) return;
  window._fbDb.collection('duels').doc(_duelState.roomId).get().then(doc => {
    if (!doc.exists) return;
    var data = doc.data(), myScore = _duelState.myScore;
    var oppScore = _duelState.isHost ? data.guestScore : data.hostScore;
    var oppName = _duelState.isHost ? (data.guestName || '?') : (data.host || '?');
    var res = oppScore === null || oppScore === undefined ? '⏳' : myScore > oppScore ? '🏆 ' + (lang === 'en' ? 'You win!' : 'Tu gagnes !') : myScore < oppScore ? '😢 ' + (lang === 'en' ? 'You lose' : 'Tu perds') : '🤝 ' + (lang === 'en' ? 'Tie!' : 'Égalité !');
    document.getElementById('duel-body').innerHTML = '<div style="text-align:center;"><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">'
      + '<div style="background:#1D444F;border-radius:14px;padding:16px;color:#fff;"><div>' + (lang === 'en' ? 'You' : 'Toi') + '</div><div style="font-size:2rem;font-weight:800;">' + myScore + '</div></div>'
      + '<div style="background:#8F4F06;border-radius:14px;padding:16px;color:#fff;"><div>' + _esc(oppName) + '</div><div style="font-size:2rem;font-weight:800;">' + (oppScore !== null && oppScore !== undefined ? oppScore : '…') + '</div></div></div>'
      + '<div style="font-size:1.2rem;font-weight:700;margin-bottom:16px;">' + res + '</div>'
      + '<button onclick="closeDuel()" class="btn-secondary">' + (lang === 'en' ? 'Close' : 'Fermer') + '</button></div>';
  });
}
