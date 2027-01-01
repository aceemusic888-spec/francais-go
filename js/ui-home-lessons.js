/* ═══════════════════════════════════════════════════════════════
   js/ui-home-lessons.js — Navigation, Accueil, Leçons, Parcours, Quiz, Résultats
═══════════════════════════════════════════════════════════════ */

/* ── Navigation principale ──────────────────────────────────── */
function showTab(tab) {
  window._ecranResultat = false;
  try {
    if (typeof coStop === 'function') coStop();
    currentTab = tab;
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    ['lesson-view', 'quiz-view', 'result-view', 'vocab-quiz-view'].forEach(function(id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove('active');
    });

    ['home', 'lessons', 'progress', 'flashcards', 'settings', 'vocab', 'dialogues', 'conjugaison', 'ecoute', 'comprehension', 'pratique'].forEach(function(id) {
      var sec = document.getElementById('tab-' + id);
      if (sec) sec.classList.toggle('active', id === tab);
    });

    var PRATIQUE_SUBS = ['flashcards', 'vocab', 'dialogues', 'conjugaison', 'ecoute', 'comprehension'];
    var navActive = PRATIQUE_SUBS.includes(tab) ? 'pratique' : tab;
    ['home', 'lessons', 'pratique', 'progress', 'settings'].forEach(function(id) {
      var btn = document.getElementById('nav-' + id);
      if (btn) {
        btn.classList.toggle('active', id === navActive);
        if (id === navActive) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      }
    });

    if (tab === 'home')          renderHome();
    if (tab === 'lessons')       renderLessonsList();
    if (tab === 'progress')      renderProgress();
    if (tab === 'vocab')         { _updateSRSBadge(); renderVocab(); }
    if (tab === 'pratique')      { renderDailyChallenge(); renderPratique(); }
    if (tab === 'flashcards')    renderFlashcard();
    if (tab === 'settings')      renderSettings();
    if (tab === 'dialogues')     renderDialogues();
    if (tab === 'conjugaison')   renderConjugaison();
    if (tab === 'ecoute')        renderEcoute();
    if (tab === 'comprehension' && typeof coRenderList === 'function') coRenderList();
  } catch (e) { console.warn('[FG] showTab error:', e); }
}

function updateNav() {
  const navLabels = t('nav') || [];
  ['home', 'lessons', 'progress'].forEach((id, i) => {
    const el = document.getElementById('nav-lbl-' + id);
    if (el && navLabels[i]) el.textContent = navLabels[i].replace(/^\S+\s/, '');
  });
  var set = (id, v) => { var e = document.getElementById(id); if (e) e.textContent = v; };
  set('nav-lbl-settings', lang === 'en' ? 'Settings' : lang === 'zh' ? '设置' : 'Réglages');
  set('nav-lbl-pratique', lang === 'en' ? 'Practice' : lang === 'zh' ? '练习' : 'Pratiquer');
  set('prac-lbl-fc',      lang === 'en' ? 'Flashcards' : lang === 'zh' ? '记忆卡片' : 'Cartes mémoire');
  set('prac-lbl-fc-sub',  'SRS · ' + (lang === 'en' ? 'Review' : lang === 'zh' ? '复习' : 'Révision'));
  set('prac-lbl-voc',     lang === 'en' ? 'Vocabulary' : lang === 'zh' ? '词汇' : 'Vocabulaire');
  set('prac-lbl-voc-sub', (lang === 'en' ? 'Dictionary' : lang === 'zh' ? '词典' : 'Dictionnaire') + ' · 500 ' + (lang === 'en' ? 'words' : lang === 'zh' ? '词' : 'mots'));
  set('prac-lbl-dlg',     lang === 'en' ? 'Dialogues' : lang === 'zh' ? '对话' : 'Dialogues');
  set('prac-lbl-dlg-sub', lang === 'en' ? 'Real situations · TTS' : lang === 'zh' ? '真实场景 · 语音' : 'Situations réelles · TTS');
  set('prac-lbl-conj',    lang === 'en' ? 'Conjugation' : lang === 'zh' ? '变位' : 'Conjugaison');
  set('prac-lbl-conj-sub',lang === 'en' ? 'Verbs · Quiz' : lang === 'zh' ? '动词 · 测验' : 'Verbes · Quiz');
  set('prac-lbl-eco',     lang === 'en' ? 'Listening' : lang === 'zh' ? '听力' : 'Écoute');
  set('prac-lbl-eco-sub', lang === 'en' ? 'Recognise short sentences' : lang === 'zh' ? '辨认短句' : 'Reconnaître des phrases courtes');
  set('prac-lbl-co',      lang === 'en' ? 'Listening comprehension' : lang === 'zh' ? '听力理解' : 'Compréhension orale');
  set('prac-lbl-co-sub',  lang === 'en' ? 'Conversations and messages · A1 to B2 · 33 recordings' : lang === 'zh' ? '对话与留言 · A1至B2 · 33段录音' : 'Conversations et messages · A1 à B2 · 33 audios');
  set('prac-lbl-dictee',      lang === 'en' ? 'Dictation' : lang === 'zh' ? '听写' : 'Dictée');
  set('prac-lbl-dictee-sub',  lang === 'en' ? 'Listen · Transcribe' : lang === 'zh' ? '听 · 抄写' : 'Écoute · Transcris');
  set('prac-lbl-construct',   lang === 'en' ? 'Sentence Builder' : lang === 'zh' ? '句子构建' : 'Constructeur');
  set('prac-lbl-construct-sub', lang === 'en' ? 'Rearrange words in order' : lang === 'zh' ? '重新排列单词' : "Remets les mots dans l'ordre");
  set('prac-lbl-pendu',       lang === 'en' ? 'Hangman' : lang === 'zh' ? '猜词游戏' : 'Pendu');
  set('prac-lbl-pendu-sub',   lang === 'en' ? 'Guess the French word' : lang === 'zh' ? '猜法语单词' : 'Devine le mot français');
  set('prac-lbl-match',       lang === 'en' ? 'Matching' : lang === 'zh' ? '配对游戏' : 'Matching');
  set('prac-lbl-match-sub',   lang === 'en' ? 'Match word ↔ translation' : lang === 'zh' ? '配对词 ↔ 翻译' : 'Associe mot ↔ traduction');
  set('prac-lbl-duel',        lang === 'en' ? 'Duel' : lang === 'zh' ? '决斗' : 'Duel');
  set('prac-lbl-duel-sub',    lang === 'en' ? 'Real-time quiz · Challenge a friend' : lang === 'zh' ? '实时测验 · 挑战朋友' : 'Quiz en temps réel · Défie un ami');
  set('delf-teaser-title',    lang === 'en' ? 'TCF · TEF · DELF' : lang === 'zh' ? 'TCF · TEF · DELF 备考' : 'TCF · TEF · DELF');
  set('delf-teaser-sub',      lang === 'en' ? 'Tests + Strategies + Listening + Writing + Vocab' : lang === 'zh' ? '模拟测试 + 备考策略 + 听力 + 写作 + 词汇' : 'Tests + Stratégies + Oral + Écrit + Vocabulaire');
  set('delf-teaser-btn',      lang === 'en' ? 'TCF / TEF / DELF Prep →' : lang === 'zh' ? 'TCF / TEF / DELF 备考 →' : 'Préparation TCF / TEF / DELF →');
  set('prac-title',           lang === 'en' ? 'Practice' : lang === 'zh' ? '练习' : 'Pratiquer');
  set('prac-subtitle',        lang === 'en' ? 'Choose a training mode' : lang === 'zh' ? '选择训练模式' : "Choisir un mode d'entraînement");
}

function renderPratique() {}

function renderCurrentView() {
  updateLangBtn();
  updateNav();
  var ht = document.getElementById('header-tagline');
  if (ht) ht.textContent = 'TCF · TEF · DELF';
  var ls = document.getElementById('lesson-search');
  if (ls) ls.placeholder = lang === 'en' ? 'Search a lesson…' : lang === 'zh' ? '搜索课程…' : 'Rechercher une leçon…';
  var vs = document.getElementById('vocab-search');
  if (vs) vs.placeholder = lang === 'en' ? 'Search a word…' : lang === 'zh' ? '搜索词语…' : 'Rechercher un mot…';
  var gs = document.getElementById('global-search-input');
  if (gs) gs.placeholder = lang === 'en' ? 'Search lessons, words, verbs…' : lang === 'zh' ? '搜索课程、单词、动词…' : 'Rechercher leçons, mots, verbes...';
  var dl = document.getElementById('delf-home-label');
  if (dl) dl.textContent = lang === 'en' ? 'Exam preparation' : lang === 'zh' ? '考试备考' : 'Préparation aux examens';
  var ds = document.getElementById('delf-home-sub');
  if (ds) ds.textContent = lang === 'en' ? 'Tests · Strategies · Speaking · Writing →' : lang === 'zh' ? '模拟测试 · 应试策略 · 口语 · 写作 →' : 'Tests · Stratégies · Oral · Écrit →';

  if (currentTab === 'home')        renderHome();
  if (currentTab === 'lessons')     renderLessonsList();
  if (currentTab === 'progress')    renderProgress();
  if (currentTab === 'flashcards')  renderFlashcard();
  if (currentTab === 'settings')    renderSettings();
  if (currentTab === 'vocab')       renderVocab();
  if (currentTab === 'dialogues')   renderDialogues();
  if (currentTab === 'conjugaison') renderConjugaison();
  if (currentTab === 'ecoute')      renderEcoute();
  if (currentTab === 'comprehension' && typeof coRenderList === 'function') coRenderList();
}

/* ── Accueil ────────────────────────────────────────────────── */
function startQuickReview() {
  var deck = FLASHCARDS.slice();
  for (var i = deck.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = deck[i]; deck[i] = deck[j]; deck[j] = tmp;
  }
  var quickDeck = deck.slice(0, 10);
  window._quickReviewDeck = quickDeck;
  showTab('flashcards');
  setTimeout(function() {
    if (typeof startQuickReviewDeck === 'function') startQuickReviewDeck(quickDeck);
  }, 100);
}

function renderStreakCard(streak) {
  var wrap = document.getElementById('streak-card-wrap');
  if (!wrap) return;
  if (!streak || streak < 1) {
    var startMsg = lang === 'en' ? 'Complete a lesson today to start your streak.'
                 : lang === 'zh' ? '今天完成一节课，开始你的连续记录。'
                 : "Complète une leçon aujourd'hui pour démarrer ta série.";
    wrap.innerHTML = '<div class="streak-home-start"><div class="streak-home-start-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5s5 4 5 8.5a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 1.5 1 2.5 2 2.5 0-3 1-5.5 1-6.5z"></path></svg></div><div class="streak-home-start-text">' + startMsg + '</div></div>';
    return;
  }
  var milestones = [3, 7, 14, 30, 60, 100];
  var nextMs = milestones.find(m => m > streak) || null;
  var dayLbl = lang === 'en' ? 'days in a row' : lang === 'zh' ? '天连续' : streak > 1 ? 'jours de suite' : 'jour de suite';
  var nextLbl = nextMs
    ? (lang === 'en' ? '+' + (nextMs - streak) + ' days to reach ' + nextMs + '!'
       : lang === 'zh' ? '再' + (nextMs - streak) + '天达到' + nextMs + '天！'
       : 'Plus que ' + (nextMs - streak) + ' jour' + (nextMs - streak > 1 ? 's' : '') + ' pour atteindre ' + nextMs + ' !')
    : (lang === 'en' ? '🏆 You are a legend!' : lang === 'zh' ? '🏆 你是传奇！' : '🏆 Tu es une légende !');
  wrap.innerHTML = '<div class="streak-home-card"><div class="streak-home-info">'
    + '<div class="streak-home-num">🔥 ' + streak + ' ' + dayLbl + '</div>'
    + '<div class="streak-home-next">' + nextLbl + '</div>'
    + '</div></div>';
}

function renderGoalCard() {
  var el = document.getElementById('goal-card');
  if (!el) return;
  var cible = getTarget();
  var exams = getExams();
  var ordre = ['co', 'ce', 'eo', 'ee'];
  var TR = {
    objectif: { fr: 'Objectif', en: 'Target', zh: '目标' },
    nonEval:  { fr: 'Non évalué', en: 'Not assessed', zh: '未测评' },
    atteint:  { fr: 'Niveau atteint', en: 'Target met', zh: '已达标' },
    sous:     { fr: "Sous l'objectif", en: 'Below target', zh: '未达标' },
    couv:     { fr: 'Couverture des leçons', en: 'Lesson coverage', zh: '课程覆盖' },
    regle:    { fr: "Ton score à l'examen sera celui de ta compétence la plus faible.", en: 'Your exam score will be your weakest skill.', zh: '你的考试成绩取决于最弱的那项技能。' },
    faible:   { fr: "Aujourd'hui, c'est ", en: 'Right now, that is ', zh: '目前是' },
    art:      { co: { fr: 'la ', en: '', zh: '' }, ce: { fr: 'la ', en: '', zh: '' }, eo: { fr: "l'", en: '', zh: '' }, ee: { fr: "l'", en: '', zh: '' } },
    fin:      { fr: '.', en: '.', zh: '。' }
  };
  function tr(k) { return TR[k][lang] || TR[k].fr; }

  var lignes = '', plusFaible = null, plusFaibleNiv = 99;
  ordre.forEach(function(sk) {
    var ex = exams[sk];
    var evalue = !!(ex && ex.total);
    var droite, largeur, couleur, tick = '';
    if (evalue) {
      var niv = nclcFromExam(sk, ex.score, ex.total);
      var ok = niv >= cible;
      if (niv < plusFaibleNiv) { plusFaibleNiv = niv; plusFaible = sk; }
      droite = '<span style="font-size:11.5px;font-weight:700;color:' + (ok ? 'var(--brand-dark)' : 'var(--amber)') + '">NCLC ' + niv + '</span>';
      largeur = Math.max(4, Math.min(100, Math.round(ex.score / ex.total * 100)));
      couleur = ok ? 'var(--brand)' : 'var(--amber)';
      var seuil = (sk === 'ce') ? Math.round(CE_SEUILS[cible] / 30 * 100) : 0;
      if (seuil) tick = '<span style="position:absolute;left:' + seuil + '%;top:-3px;width:2px;height:13px;background:var(--text);opacity:.5;border-radius:1px"></span>';
    } else {
      var c = skillCoverage(sk);
      droite = '<span style="font-size:11.5px;font-weight:600;color:var(--muted)">' + tr('nonEval') + ' · ' + c.faits + '/' + c.total + '</span>';
      largeur = c.total ? Math.round(c.faits / c.total * 100) : 0;
      couleur = '#C9C6DF';
    }
    var exLesson = SKILL_EXAMS[sk];
    var clic = exLesson ? ' onclick="event.stopPropagation();openLesson(' + exLesson + ')" style="cursor:pointer"' : '';
    lignes += '<div class="goal-row"' + clic + '><div class="goal-row-head"><span class="goal-row-lbl">' + skillLabel(sk) + '</span>' + droite + '</div>'
      + '<div class="goal-meter"><div class="goal-meter-fill" style="width:' + largeur + '%;background:' + couleur + '"></div>' + tick + '</div></div>';
  });

  var phrase = tr('regle');
  if (plusFaible && plusFaibleNiv < cible) {
    var art = (TR.art[plusFaible] && TR.art[plusFaible][lang]) || '';
    phrase += ' ' + tr('faible') + art + '<strong style="color:var(--amber);font-weight:700">' + skillLabel(plusFaible).toLowerCase() + '</strong>' + tr('fin');
  }

  el.innerHTML = '<div class="goal-head"><span class="goal-head-lbl">' + tr('objectif') + '</span>'
    + '<button type="button" class="goal-chip" onclick="cycleTarget()">NCLC ' + cible + ' · TCF / TEF'
    + '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7"></path></svg></button></div>'
    + '<div class="goal-rows">' + lignes + '</div>'
    + '<div class="goal-legend"><span><i style="background:var(--brand)"></i>' + tr('atteint') + '</span>'
    + '<span><i style="background:var(--amber)"></i>' + tr('sous') + '</span>'
    + '<span><i style="background:#C9C6DF"></i>' + tr('couv') + '</span></div>'
    + '<p class="goal-note">' + phrase + '</p>';
}

function renderFrenchGoOverview() {
  var hero = document.getElementById('fg-welcome');
  var metrics = document.getElementById('fg-metrics');
  if (!hero || !metrics) return;
  var L = {
    fr: { eyebrow: 'Votre parcours de français', title: 'Bonjour !', body: 'Un pas de plus vers votre objectif. Prêt à pratiquer ?', start: 'Continuer mon apprentissage', goal: 'Objectif du jour', lessons: 'Leçons terminées', streak: 'Jours de suite', xp: 'XP cumulés' },
    en: { eyebrow: 'Your French journey', title: 'Bonjour!', body: 'One step closer to your goal. Ready to practise?', start: 'Continue learning', goal: 'Daily goal', lessons: 'Lessons completed', streak: 'Day streak', xp: 'Total XP' },
    zh: { eyebrow: '你的法语学习之旅', title: 'Bonjour！', body: '离目标又近一步。准备好练习了吗？', start: '继续学习', goal: '今日目标', lessons: '已完成课程', streak: '连续学习天数', xp: '累计经验值' }
  }[lang] || {};
  var dxp = Math.max(0, getDailyXP() || 0), goal = Math.max(1, getDailyGoal() || 40);
  var progress = Math.min(100, Math.round(dxp / goal * 100));
  var available = LESSONS.filter(l => !isPremium(l.id) || isUnlocked());
  var target = available.find(l => state[l.id] && state[l.id].score > 0 && !state[l.id].completed)
            || available.find(l => !(state[l.id] && state[l.id].completed));
  var action = target ? 'openLesson(' + target.id + ')' : "showTab('lessons')";

  hero.innerHTML = '<div><div class="fg-hero-overline">' + L.eyebrow + '</div><h2>' + L.title + '</h2><p>' + L.body + '</p>'
    + '<button type="button" class="fg-hero-btn" onclick="' + action + '">' + L.start + '</button></div>'
    + '<div class="fg-hero-visual"><img src="/art/paris-cafe.webp" alt="" width="1536" height="1024" fetchpriority="high"><div class="fg-daily"><div class="fg-ring" style="--progress:' + progress + '%" role="progressbar" aria-valuenow="' + progress + '" aria-valuemin="0" aria-valuemax="100" aria-label="' + L.goal + '">'
    + '<div class="fg-ring-inner"><span class="fg-ring-num">' + dxp + '</span><span class="fg-ring-sub">/ ' + goal + ' XP</span></div></div><div class="fg-daily-label">' + L.goal + '</div></div></div>';

  var done = LESSONS.filter(l => state[l.id] && state[l.id].completed).length;
  var series = Math.max(0, parseInt(localStorage.getItem('ff_streak') || '0', 10) || 0);
  metrics.innerHTML = [[done + ' / ' + LESSONS.length, L.lessons], [series, L.streak], [getXP(), L.xp]].map(function(m) {
    return '<div class="fg-metric"><div class="fg-metric-value">' + m[0] + '</div><div class="fg-metric-label">' + m[1] + '</div></div>';
  }).join('');
}

function renderHome() {
  try {
    renderFrenchGoOverview();
    renderGoalCard();

    (function() {
      var wrap = document.getElementById('home-daily-wrap');
      if (!wrap) return;
      var word = _dailyWord();
      var done = localStorage.getItem('ff_daily_done') === _dailyKey();
      var tagLbl = lang === 'en' ? 'Daily Challenge' : lang === 'zh' ? '每日挑战' : 'Défi du jour';
      var wordLbl = done ? (lang === 'en' ? '✅ Done! Come back tomorrow' : lang === 'zh' ? '✅ 完成！明天再来' : '✅ Complété ! Reviens demain') : word.fr;
      var subLbl = done ? '' : (lang === 'en' ? 'Tap to test · +20 XP' : lang === 'zh' ? '点击测试 · +20 XP' : 'Touche pour tester · +20 XP');
      var streak = parseInt(localStorage.getItem('ff_streak') || '0', 10);
      wrap.innerHTML = '<div onclick="' + (done ? '' : 'startDailyChallenge()') + '" style="cursor:' + (done ? 'default' : 'pointer') + ';display:flex;align-items:center;justify-content:space-between;">'
        + '<div><div style="font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.5px;">' + tagLbl + ' · ' + streak + '</div>'
        + '<div style="font-size:18px;font-weight:900;margin-top:2px;">' + _esc(wordLbl) + '</div>'
        + (subLbl ? '<div style="font-size:12px;margin-top:1px;">' + subLbl + '</div>' : '') + '</div>'
        + '<div></div></div>';
    })();

    updateXPDisplay();
    const streak = parseInt(localStorage.getItem('ff_streak') || '0', 10);
    renderStreakCard(streak);
    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('home-continue-title', t('continueTitle'));
    set('home-start-title', t('startHere'));

    const unlockedEl = document.getElementById('home-unlocked');
    if (unlockedEl) {
      if (isUnlocked()) {
        unlockedEl.innerHTML = '<div class="card" style="background:var(--green);color:white;font-weight:700;text-align:center;padding:14px;margin-bottom:12px;">'
          + (lang === 'en' ? ('All ' + LESSONS.length + ' lessons unlocked') : lang === 'zh' ? ('已解锁全部 ' + LESSONS.length + ' 节课程') : ('Les ' + LESSONS.length + ' leçons sont débloquées')) + '</div>';
      } else {
        const promoTitle = lang === 'en' ? 'Unlock 63 premium lessons' : lang === 'zh' ? '解锁63节高级课程' : 'Débloquer les 63 leçons premium';
        const promoSub = lang === 'en' ? 'Grammar · Vocabulary · TCF/TEF · Advanced' : lang === 'zh' ? '语法 · 词汇 · TCF/TEF · 高级' : 'Grammaire · Vocabulaire · TCF/TEF · Avancé';
        const isApp = isStandaloneApp();
        const promoCta = isApp
          ? (lang === 'en' ? 'Discover all content on our website →' : lang === 'zh' ? '访问网站了解更多 →' : 'Découvrir tout le contenu sur notre site →')
          : (lang === 'en' ? 'Get full access — €9.99 (lifetime) →' : lang === 'zh' ? '立即解锁 — €9.99（终身）→' : 'Accès complet — 9,99 € à vie →');
        var promoLink = isApp ? 'https://frenchgoprep.com' : GUMROAD_URL;
        unlockedEl.innerHTML = `<div onclick="window.open('${promoLink}','_blank')" style="cursor:pointer;border-radius:16px;padding:16px 18px;margin-bottom:14px;"><div style="font-weight:800;font-size:15px;margin-bottom:4px;">${promoTitle}</div><div style="font-size:12px;opacity:0.85;margin-bottom:12px;">${promoSub}</div><div style="border-radius:10px;padding:9px 0;text-align:center;">${promoCta}</div></div>`;
      }
    }

    var goalEl = document.getElementById('home-goal-tip');
    if (goalEl) {
      var goal = localStorage.getItem('ff_goal') || '';
      var goalCfg = {
        immigration: { emoji: '🍁', fr: 'Votre objectif : Immigration Canada', en: 'Your goal: Canadian Immigration', zh: '您的目标：加拿大移民', sub_fr: 'Les leçons TCF/TEF sont prioritaires pour vous.', sub_en: 'TCF/TEF lessons are your priority.', sub_zh: 'TCF/TEF课程是您的重点。', tab: 'lessons', cta_fr: 'Voir les leçons TCF/TEF →', cta_en: 'View TCF/TEF lessons →', cta_zh: '查看TCF/TEF课程 →', color: 'var(--green)' },
        travel:      { emoji: '✈️', fr: 'Votre objectif : Voyage', en: 'Your goal: Travel', zh: '您的目标：旅游', sub_fr: 'Maîtrisez les bases pour voyager sereinement.', sub_en: 'Master the basics for confident travel.', sub_zh: '掌握基础知识，自信旅行。', tab: 'lessons', cta_fr: 'Leçons débutant →', cta_en: 'Beginner lessons →', cta_zh: '初级课程 →', color: 'var(--blue)' },
        pro:         { emoji: '💼', fr: 'Votre objectif : Professionnel', en: 'Your goal: Professional', zh: '您的目标：职业发展', sub_fr: 'Renforcez votre français des affaires.', sub_en: 'Strengthen your business French.', sub_zh: '提升您的商务法语水平。', tab: 'lessons', cta_fr: 'Leçons avancées →', cta_en: 'Advanced lessons →', cta_zh: '高级课程 →', color: 'var(--brand)' },
        fluent:      { emoji: '🌟', fr: 'Votre objectif : Maîtrise totale', en: 'Your goal: Full mastery', zh: '您的目标：完全掌握', sub_fr: 'Complétez toutes les leçons pour atteindre la fluidité.', sub_en: 'Complete all lessons to reach fluency.', sub_zh: '完成所有课程以达到流利水平。', tab: 'progress', cta_fr: 'Voir ma progression →', cta_en: 'View my progress →', cta_zh: '查看我的进度 →', color: 'var(--amber)' }
      };
      var cfg = goalCfg[goal];
      if (cfg) {
        goalEl.innerHTML = '<div onclick="showTab(\'' + cfg.tab + '\')" style="cursor:pointer;padding:12px 14px;margin-bottom:12px;display:flex;align-items:center;gap:12px;">'
          + '<span style="font-size:26px;flex-shrink:0;">' + cfg.emoji + '</span>'
          + '<div style="flex:1;min-width:0;"><div style="font-size:13px;font-weight:800;color:var(--text);margin-bottom:2px;">' + (cfg[lang] || cfg.fr) + '</div>'
          + '<div style="font-size:11.5px;color:var(--muted);line-height:1.4;">' + (cfg['sub_' + lang] || cfg.sub_fr) + '</div></div>'
          + '<span style="font-size:11px;font-weight:700;color:' + cfg.color + ';white-space:nowrap;">' + (cfg['cta_' + lang] || cfg.cta_fr) + '</span></div>';
      } else {
        goalEl.innerHTML = '';
      }
    }

    var lvlProgEl = document.getElementById('home-level-prog');
    if (lvlProgEl) {
      var lvlGroups = { beginner: [], intermediate: [], advanced: [], tcf: [] };
      LESSONS.forEach(l => { if (lvlGroups[l.level]) lvlGroups[l.level].push(l); });
      var lvlLabels = {
        beginner: lang === 'en' ? 'Beginner' : lang === 'zh' ? '初级' : 'Débutant',
        intermediate: lang === 'en' ? 'Intermediate' : lang === 'zh' ? '中级' : 'Intermédiaire',
        advanced: lang === 'en' ? 'Advanced' : lang === 'zh' ? '高级' : 'Avancé',
        tcf: 'TCF/TEF'
      };
      var lvlColors = { beginner: 'var(--green)', intermediate: 'var(--blue)', advanced: 'var(--accent)', tcf: 'var(--amber)' };
      var html = '<div style="margin-bottom:14px;"><div class="section-title" style="margin-top:0;margin-bottom:8px;">'
        + (lang === 'en' ? 'Progress by level' : lang === 'zh' ? '按级别进度' : 'Progression par niveau')
        + '</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">';
      ['beginner', 'intermediate', 'advanced', 'tcf'].forEach(function(lv) {
        var group = lvlGroups[lv];
        if (!group.length) return;
        var doneCnt = group.filter(l => state[l.id] && state[l.id].completed).length;
        var pct = Math.round(doneCnt / group.length * 100);
        html += '<div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:10px 12px;">'
          + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">'
          + '<span style="font-size:11px;font-weight:800;color:' + lvlColors[lv] + ';">' + lvlLabels[lv] + '</span>'
          + '<span style="font-size:11px;font-weight:700;color:var(--muted);">' + doneCnt + '/' + group.length + '</span></div>'
          + '<div style="background:var(--bg-soft);border-radius:99px;height:5px;overflow:hidden;">'
          + '<div style="background:' + lvlColors[lv] + ';height:5px;border-radius:99px;width:' + pct + '%;"></div></div></div>';
      });
      lvlProgEl.innerHTML = html + '</div></div>';
    }

    var qrWrap = document.getElementById('home-quick-review-wrap');
    if (qrWrap) {
      var qrTitle = lang === 'en' ? '⚡ Quick Review' : lang === 'zh' ? '⚡ 快速复习' : '⚡ Révision rapide';
      var qrSub = lang === 'en' ? '10 random flashcards — 2 min' : lang === 'zh' ? '10张随机闪卡 — 2分钟' : '10 cartes aléatoires — 2 min';
      qrWrap.innerHTML = '<button class="quick-review-btn" onclick="startQuickReview()" aria-label="' + qrTitle + '">'
        + '<span class="qr-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="6" width="11" height="14" rx="2"></rect><path d="M8 4.5h8.5a2 2 0 0 1 2 2V18"></path></svg></span>'
        + '<div class="qr-text"><div class="qr-title">' + qrTitle + '</div><div class="qr-sub">' + qrSub + '</div></div>'
        + '<span class="qr-arrow">→</span></button>';
    }

    const first = LESSONS.find(l => l.id === 0) || LESSONS[0];
    const s0 = state[first.id] || {};
    const pct0 = s0.completed ? 100 : (s0.score ? Math.round(s0.score / first.quiz.length * 100) : 0);
    set('home-first-tag', t('beginner'));
    set('home-first-title', lang === 'en' ? first.title_en : lang === 'zh' && TITLES_ZH[first.id] ? TITLES_ZH[first.id].title : first.title);
    set('home-first-desc',  lang === 'en' ? first.desc_en  : lang === 'zh' && TITLES_ZH[first.id] ? TITLES_ZH[first.id].desc  : first.desc);
    const f0 = document.getElementById('fill-home-0');
    if (f0) f0.style.width = pct0 + '%';
    set('label-home-0', s0.completed ? t('completed') : (pct0 > 0 ? t('pctDone')(pct0) : t('notStarted')));
    set('done-home-0', s0.completed ? '✅' : '');
    var homeFirstCard = document.getElementById('home-first-card');
    if (homeFirstCard) homeFirstCard.onclick = function() { openLesson(first.id); };

    const cont = document.getElementById('home-continue');
    if (cont) {
      var inProg = LESSONS.find(l => state[l.id] && state[l.id].score > 0 && !state[l.id].completed);
      var nextNew = LESSONS.find(l => l.id !== 0 && (!state[l.id] || (!state[l.id].completed && !(state[l.id].score > 0))));
      var target = inProg || nextNew;
      if (target) {
        var ts = state[target.id] || {};
        var tpct = ts.score ? Math.round(ts.score / target.quiz.length * 100) : 0;
        var tTitle = lang === 'en' ? target.title_en : (lang === 'zh' && TITLES_ZH[target.id] ? TITLES_ZH[target.id].title : target.title);
        var ctaLbl = tpct > 0 ? (lang === 'en' ? 'Continue' : lang === 'zh' ? '继续' : 'Continuer') : (lang === 'en' ? 'Start' : lang === 'zh' ? '开始' : 'Commencer');
        var progBar = tpct > 0
          ? '<div style="background:var(--bg-soft);border-radius:99px;height:4px;margin-top:6px;overflow:hidden;"><div style="background:var(--brand);height:4px;width:' + tpct + '%;border-radius:99px;"></div></div>'
          : '<div style="font-size:12px;color:var(--muted);margin-top:3px;">' + (lang === 'en' ? 'New lesson' : lang === 'zh' ? '新课程' : 'Nouvelle leçon') + '</div>';
        cont.innerHTML = '<div onclick="openLesson(' + target.id + ')" style="cursor:pointer;display:flex;align-items:center;gap:13px;">'
          + '<div class="fg-art ' + fgArtFor(target.title, target.level) + '" aria-hidden="true"></div>'
          + '<div style="flex:1;min-width:0;"><div style="font-size:12px;font-weight:800;color:var(--accent);margin-bottom:2px;">' + ctaLbl + ' →</div>'
          + '<div style="font-size:16px;font-weight:800;color:var(--text);">' + _esc(tTitle) + '</div>' + progBar + '</div>'
          + '<div style="font-size:22px;color:var(--brand);font-weight:700;flex-shrink:0;">›</div></div>';
      } else if (Object.values(state).some(s => s.completed)) {
        cont.innerHTML = '<div class="card" style="text-align:center;color:var(--green);font-weight:700;">' + t('allDone') + '</div>';
      } else {
        cont.innerHTML = '';
      }
      var contTitle = document.getElementById('home-continue-title');
      if (contTitle) contTitle.style.display = cont.innerHTML ? '' : 'none';
    }
  } catch (e) { console.warn('[FG] renderHome error:', e); }
}

/* ── Liste des leçons & Carte Parcours ──────────────────────── */
function fgArtFor(title, level, fallback) {
  var name = String(title || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (/^les aliments$/.test(name)) return 'fg-art-visual-food';
  if (/^les vetements$/.test(name)) return 'fg-art-visual-clothes';
  if (/^les animaux$/.test(name)) return 'fg-art-visual-animals';
  if (/^le corps humain$/.test(name)) return 'fg-art-visual-body';
  if (/^les emotions$/.test(name)) return 'fg-art-visual-emotions';
  if (/^la meteo et les saisons$/.test(name)) return 'fg-art-visual-weather';
  if (/^les sports et loisirs$/.test(name)) return 'fg-art-visual-sports';
  if (/^la maison$/.test(name)) return 'fg-art-visual-house';
  if (/^les metiers$/.test(name)) return 'fg-art-visual-jobs';
  if (/^la ville et les transports$/.test(name)) return 'fg-art-visual-transport';
  if (/^completer la phrase.*les prepositions$/.test(name)) return 'fg-art-visual-prepositions';
  if (/(tcf|tef|delf|canada|immigration|nclc|simulation|examen)/.test(name) || level === 'tcf') return 'fg-art-exam';
  if (/(prononciation|phonetique|ecoute|comprehension orale|dictee|alphabet)/.test(name)) return 'fg-art-listen';
  if (/(gare|transport|metro|train|ville)/.test(name)) return 'fg-art-train';
  if (/(aeroport|avion|voyage|lucas arrive)/.test(name)) return 'fg-art-airport';
  if (/(boulanger|aliment|pain|petit.dejeuner)/.test(name)) return 'fg-art-bakery';
  if (/(marche|achat|shopping|vetement|magasin)/.test(name)) return 'fg-art-market';
  if (/(famille|maison|appart|fete|proprietaire|logement)/.test(name)) return 'fg-art-family';
  if (/(travail|metier|bureau|affaire|profession|telephone|email|courriel|banque|poste)/.test(name)) return 'fg-art-office';
  if (/(dialogue|salut|question|restaurant|conversation|oral|gout|emotion|registre)/.test(name)) return 'fg-art-speak';
  if (/(vocabulaire|nombre|couleur|animal|faux amis|expression idiomatique)/.test(name)) return 'fg-art-memory';
  if (/(verbe|adjectif|article|pronom|grammaire|conjug|pass[eé]|imparfait|conditionnel|subjonctif|imperatif|futur|negation|connecteur|accord|temps|comparaison|discours|gerondif|voix passive|participe|adverbe|preposition)/.test(name)) return 'fg-art-grammar';
  return fallback || (level === 'advanced' || level === 'intermediate' ? 'fg-art-grammar' : 'fg-art-lesson');
}

function lessonCardHTML(l, pct) {
  const s = state[l.id] || {};
  const isPrem = isPremium(l.id) && !isUnlocked();
  const cefrMap = { beginner: 'A1', intermediate: 'A2', advanced: 'B1', tcf: 'B2+' };
  const cefr = cefrMap[l.level] || '';
  let titleText = l.title, descText = l.desc;
  if (lang === 'en') { titleText = l.title_en; descText = l.desc_en; }
  else if (lang === 'zh' && TITLES_ZH[l.id]) { titleText = TITLES_ZH[l.id].title; descText = TITLES_ZH[l.id].desc; }

  const done = !!s.completed;
  const enCours = !done && pct > 0;
  const SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  let statut;
  if (done) statut = '<span class="lc-check">' + SVG + '<path d="M5 12.5l4.5 4.5L19 7.5"></path></svg></span>';
  else if (isPrem) statut = '<span class="lc-lock">' + SVG + '<rect x="5" y="10.5" width="14" height="10" rx="2.5"></rect><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"></path></svg></span>';
  else if (enCours) statut = '<span class="lc-pct">' + pct + ' %</span>';
  else statut = '<span class="lc-chev">' + SVG + '<path d="M9 5l7 7-7 7"></path></svg></span>';

  const sousTitre = (cefr ? '<span class="lc-cefr">' + cefr + '</span> · ' : '') + _esc(descText);
  const barre = enCours ? '<span class="lc-bar"><span class="lc-bar-fill" style="width:' + pct + '%"></span></span>' : '';
  return '<div class="card lesson-card lv-' + l.level + (done ? ' is-done' : '') + (isPrem ? ' locked' : '') + '" onclick="openLesson(' + l.id + ')">'
       + '<div class="lc-row"><span class="lc-icon fg-art ' + fgArtFor(l.title, l.level) + '" aria-hidden="true"></span>'
       + '<span class="lc-main"><span class="lc-title">' + _esc(titleText) + '</span><span class="lc-desc">' + sousTitre + '</span>' + barre + '</span>'
       + '<span class="lc-status">' + statut + '</span></div></div>';
}

let currentLevelFilter = 'all';
function setLevelFilter(level) {
  currentLevelFilter = level;
  document.querySelectorAll('.level-filter-btn').forEach(b => b.classList.toggle('active', b.dataset.level === level));
  ['beginner', 'intermediate', 'advanced', 'tcf'].forEach(lv => {
    const sec = document.getElementById('lesson-level-section-' + lv);
    if (sec) sec.style.display = (level === 'all' || level === lv) ? '' : 'none';
  });
}

function renderLessonsList() {
  try {
    const listLbl = document.getElementById('lbl-list-view');
    const mapLbl = document.getElementById('lbl-map-view');
    if (listLbl) listLbl.textContent = lang === 'en' ? 'List' : lang === 'zh' ? '列表' : 'Liste';
    if (mapLbl) mapLbl.textContent = lang === 'en' ? 'Path' : lang === 'zh' ? '路线' : 'Parcours';
    if (_mapView === 'map') setTimeout(renderProgressMap, 30);

    const allLabel = lang === 'en' ? 'All' : lang === 'zh' ? '全部' : 'Tout';
    const filterLabels = [allLabel, t('beginner'), t('intermediate'), t('advanced'), 'TCF/TEF'];
    document.querySelectorAll('.level-filter-btn').forEach((b, i) => { if (filterLabels[i]) b.textContent = filterLabels[i]; });

    const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
    set('list-title-beginner', t('beginnerLevel'));
    set('list-title-intermediate', t('intermediateLevel'));
    set('list-title-advanced', t('advancedLevel'));
    set('list-title-tcf', t('tcfLevel'));

    ['beginner', 'intermediate', 'advanced', 'tcf'].forEach(level => {
      const el = document.getElementById('list-' + level);
      if (!el) return;
      el.innerHTML = LESSONS.filter(l => l.level === level).map(l => {
        const s = state[l.id] || {};
        const pct = s.score ? Math.round(s.score / l.quiz.length * 100) : 0;
        return lessonCardHTML(l, pct);
      }).join('');
    });
    setLevelFilter(currentLevelFilter);
  } catch (e) { console.warn('[FG] renderLessonsList error:', e); }
}

let _mapView = 'list';
function switchLessonView(mode) {
  _mapView = mode;
  document.getElementById('list-view-section').classList.toggle('hidden', mode !== 'list');
  document.getElementById('map-view-section').classList.toggle('active', mode === 'map');
  document.getElementById('btn-list-view').classList.toggle('active', mode === 'list');
  document.getElementById('btn-map-view').classList.toggle('active', mode === 'map');
  if (mode === 'map') setTimeout(() => { renderProgressMap(); scrollToCurrentNode(); }, 60);
}

function scrollToCurrentNode() {
  const car = document.getElementById('map-car-el');
  if (car) car.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function getNodeState(lesson) {
  if (state[lesson.id] && state[lesson.id].completed) return 'completed';
  if (!FREE_LESSONS.includes(lesson.id) && !isUnlocked()) return 'locked';
  return 'available';
}

function renderProgressMap() {
  const outer = document.getElementById('map-outer');
  const nodesLayer = document.getElementById('map-nodes-layer');
  const svgEl = document.getElementById('map-svg');
  if (!outer || !nodesLayer || !svgEl) return;

  const W = outer.clientWidth || 360;
  const COLS = 3, ROW_H = 140, PAD_TOP = 52, PAD_BOT = 60;
  const colX = [Math.round(W * 0.17), Math.round(W * 0.5), Math.round(W * 0.83)];
  const nodes = LESSONS.map((l, i) => {
    const row = Math.floor(i / COLS), col = i % COLS;
    const xIdx = row % 2 === 0 ? col : (COLS - 1 - col);
    return { x: colX[xIdx], y: PAD_TOP + row * ROW_H + ROW_H / 2 + (xIdx === 1 ? -18 : 0), lesson: l, state: getNodeState(l), index: i, row };
  });

  let currentNode = nodes.find(n => n.state === 'available');
  if (currentNode) currentNode.state = 'current';
  else currentNode = [...nodes].reverse().find(n => n.state === 'completed') || nodes[0];

  const totalH = PAD_TOP + Math.ceil(LESSONS.length / COLS) * ROW_H + PAD_BOT;
  const levelOrder = ['beginner', 'intermediate', 'advanced', 'tcf'];
  const levelNames = { beginner: { fr: 'Débutant', en: 'Beginner', zh: '初级' }, intermediate: { fr: 'Intermédiaire', en: 'Intermediate', zh: '中级' }, advanced: { fr: 'Avancé', en: 'Advanced', zh: '高级' }, tcf: { fr: 'TCF/TEF', en: 'TCF/TEF', zh: 'TCF/TEF' } };
  const lvColors = { beginner: '#1F6E5C', intermediate: '#A66312', advanced: '#B83E2F', tcf: '#25638A' };
  const zoneMap = {};
  nodes.forEach(n => {
    const lv = n.lesson.level;
    if (!zoneMap[lv]) zoneMap[lv] = { minY: Infinity, maxY: -Infinity };
    zoneMap[lv].minY = Math.min(zoneMap[lv].minY, n.y);
    zoneMap[lv].maxY = Math.max(zoneMap[lv].maxY, n.y);
  });

  svgEl.setAttribute('width', W);
  svgEl.setAttribute('height', totalH);
  svgEl.setAttribute('viewBox', `0 0 ${W} ${totalH}`);
  svgEl.innerHTML = '';

  const ZONE_PAD = 52;
  levelOrder.forEach(lv => {
    if (!zoneMap[lv]) return;
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', 0); rect.setAttribute('y', zoneMap[lv].minY - ZONE_PAD);
    rect.setAttribute('width', W); rect.setAttribute('height', zoneMap[lv].maxY - zoneMap[lv].minY + ZONE_PAD * 2);
    rect.setAttribute('class', 'map-zone mz-' + lv);
    svgEl.appendChild(rect);
  });

  let roadD = `M ${nodes[0].x} ${nodes[0].y}`;
  for (let i = 1; i < nodes.length; i++) {
    const p = nodes[i - 1], c = nodes[i], midY = (p.y + c.y) / 2;
    roadD += ` C ${p.x} ${midY}, ${c.x} ${midY}, ${c.x} ${c.y}`;
  }
  [[50, 'rgba(0,0,0,0.12)'], [40, '#374151'], [36, '#4B5563']].forEach(([sw, col]) => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', roadD); p.setAttribute('stroke', col); p.setAttribute('stroke-width', sw);
    p.setAttribute('stroke-linecap', 'round'); p.setAttribute('fill', 'none');
    svgEl.appendChild(p);
  });
  const center = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  center.setAttribute('d', roadD); center.setAttribute('stroke', '#F9FAFB'); center.setAttribute('stroke-width', 2.5);
  center.setAttribute('stroke-dasharray', '12 18'); center.setAttribute('fill', 'none'); center.setAttribute('opacity', '0.55');
  svgEl.appendChild(center);

  nodesLayer.innerHTML = '';
  nodesLayer.style.height = totalH + 'px';
  nodesLayer.style.position = 'relative';

  levelOrder.forEach(lv => {
    if (!zoneMap[lv]) return;
    const banner = document.createElement('div');
    banner.style.cssText = `position:absolute;left:50%;transform:translateX(-50%);top:${zoneMap[lv].minY - ZONE_PAD + 10}px;background:${lvColors[lv]};color:#fff;font-size:12px;font-weight:800;padding:5px 15px;border-radius:20px;white-space:nowrap;z-index:5;`;
    banner.textContent = (levelNames[lv][lang] || levelNames[lv].fr).toUpperCase();
    nodesLayer.appendChild(banner);
  });

  nodes.forEach(n => {
    const wrap = document.createElement('div');
    wrap.className = 'map-node-wrap';
    wrap.style.left = n.x + 'px'; wrap.style.top = n.y + 'px';
    const circle = document.createElement('div');
    circle.className = 'map-node ' + n.state;
    circle.textContent = n.state === 'completed' ? '✓' : n.state === 'locked' ? '🔒' : n.state === 'current' ? '★' : String(n.index + 1);
    if (n.state !== 'locked') wrap.onclick = () => openLesson(n.lesson.id);
    const titleEl = document.createElement('div');
    titleEl.className = 'map-node-lbl';
    titleEl.textContent = (lang === 'en' && n.lesson.title_en) ? n.lesson.title_en : n.lesson.title;
    wrap.appendChild(circle); wrap.appendChild(titleEl);
    nodesLayer.appendChild(wrap);
  });

  if (currentNode) {
    const car = document.createElement('div');
    car.id = 'map-car-el';
    car.className = 'map-car' + (currentNode.row % 2 === 0 ? '' : ' flipped');
    car.style.left = currentNode.x + 'px'; car.style.top = currentNode.y + 'px';
    car.textContent = '🚗';
    car.style.fontSize = '28px';
    nodesLayer.appendChild(car);
  }
}

function filterLessons(query) {
  const q = query.trim().toLowerCase();
  const clearBtn = document.getElementById('lesson-search-clear');
  const filterBar = document.getElementById('level-filter-bar');
  const levelSections = document.querySelectorAll('[id^="lesson-level-section-"]');
  const searchResults = document.getElementById('lesson-search-results');
  if (clearBtn) clearBtn.style.display = q ? 'block' : 'none';
  if (!q) {
    if (searchResults) searchResults.style.display = 'none';
    if (filterBar) filterBar.style.display = '';
    levelSections.forEach(s => s.style.display = '');
    return;
  }
  if (filterBar) filterBar.style.display = 'none';
  levelSections.forEach(s => s.style.display = 'none');
  if (searchResults) searchResults.style.display = '';
  const matches = LESSONS.filter(l => {
    const title = (lang === 'en' ? l.title_en : lang === 'zh' && TITLES_ZH[l.id] ? TITLES_ZH[l.id].title : l.title) || '';
    const desc = (lang === 'en' ? l.desc_en : lang === 'zh' && TITLES_ZH[l.id] ? TITLES_ZH[l.id].desc : l.desc) || '';
    return title.toLowerCase().includes(q) || desc.toLowerCase().includes(q);
  });
  if (searchResults) {
    searchResults.innerHTML = matches.length === 0
      ? `<div style="text-align:center;padding:40px 24px;"><div style="font-size:16px;font-weight:700;">${lang === 'en' ? 'No lessons found' : lang === 'zh' ? '未找到课程' : 'Aucune leçon trouvée'}</div></div>`
      : matches.map(l => lessonCardHTML(l, (state[l.id] && state[l.id].score) ? Math.round(state[l.id].score / l.quiz.length * 100) : 0)).join('');
  }
}

function clearLessonSearch() {
  const input = document.getElementById('lesson-search');
  if (input) { input.value = ''; filterLessons(''); input.focus(); }
}

/* ── Détail Leçon ───────────────────────────────────────────── */
function openLesson(id) {
  try {
    if (isPremium(id) && !isUnlocked()) { openPaywall(); return; }
    currentLesson = LESSONS.find(l => l.id === id);
    if (!currentLesson) return;
    const rawContent = (lang === 'zh' && CONTENT_ZH[id]) ? CONTENT_ZH[id] :
                       (lang === 'en' && typeof CONTENT_EN !== 'undefined' && CONTENT_EN[id]) ? CONTENT_EN[id] :
                       (lang === 'en' && currentLesson.content_en) ? currentLesson.content_en :
                       currentLesson.content;
    lessonPages = Array.isArray(rawContent) ? rawContent : [rawContent];
    currentLessonPageIdx = 0;
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('lesson-view').classList.add('active');
    window.scrollTo(0, 0);
    renderLessonPage();
  } catch (err) {
    console.error('openLesson error:', err);
  }
}

function renderLessonPage() {
  const l = currentLesson;
  const total = lessonPages.length;
  const idx = currentLessonPageIdx;
  const counterEl = document.getElementById('lesson-page-counter');
  if (counterEl) counterEl.textContent = (idx + 1) + ' / ' + total;
  const dotsEl = document.getElementById('lesson-dots');
  if (dotsEl) {
    dotsEl.innerHTML = lessonPages.map((_, i) =>
      `<div style="width:${i === idx ? 22 : 8}px;height:8px;border-radius:4px;background:${i === idx ? 'var(--brand)' : 'var(--border)'};transition:all .2s"></div>`
    ).join('');
  }
  const bodyEl = document.getElementById('lesson-body');
  if (bodyEl) {
    bodyEl.innerHTML = lessonPages[idx];
    var fgTitle = bodyEl.querySelector('h2');
    if (fgTitle && fgTitle.parentNode === bodyEl) {
      var fgCover = document.createElement('div');
      fgCover.className = 'fg-lesson-cover';
      var fgPicture = document.createElement('span');
      fgPicture.className = 'fg-art ' + fgArtFor(l.title, l.level);
      fgPicture.setAttribute('aria-hidden', 'true');
      bodyEl.insertBefore(fgCover, fgTitle);
      fgCover.appendChild(fgPicture);
      fgCover.appendChild(fgTitle);
    }
    if (l.culture) {
      var cultureText = lang === 'en' ? (l.culture_en || l.culture) : l.culture;
      bodyEl.innerHTML += '<div class="culture-card"><div class="culture-card-icon">🇫🇷</div><div class="culture-card-body"><div class="culture-card-title">Culture</div><div class="culture-card-text">' + cultureText + '</div></div></div>';
    }
    addVocabSpeakBtns(bodyEl);
    if (window.FGLessonVisuals) {
      try {
        window.FGLessonVisuals.mount({ container: bodyEl, lesson: l, page: idx, language: lang, speak: word => speak(word, 'fr-FR') });
      } catch (e) {}
    }
  }
  const prevBtn = document.getElementById('btn-prev-page');
  const nextBtn = document.getElementById('btn-next-page');
  const sqBtn = document.getElementById('start-quiz-btn');
  const navEl = document.getElementById('lesson-nav');
  if (prevBtn) prevBtn.textContent = t('back');
  if (idx === total - 1) {
    if (navEl) navEl.style.display = 'none';
    if (sqBtn) { sqBtn.style.display = ''; sqBtn.textContent = t('startQuiz'); }
  } else {
    if (navEl) navEl.style.display = '';
    if (sqBtn) sqBtn.style.display = 'none';
    if (nextBtn) nextBtn.textContent = t('next');
  }
  const backBtn = document.getElementById('lesson-back-btn');
  if (backBtn) backBtn.textContent = t('back');
}

function prevLessonPage() {
  if (currentLessonPageIdx > 0) { currentLessonPageIdx--; renderLessonPage(); }
  else closeLessonView();
}
function nextLessonPage() {
  if (currentLessonPageIdx < lessonPages.length - 1) { currentLessonPageIdx++; renderLessonPage(); }
}
function closeLessonView() {
  window._ecranResultat = false;
  _clearQuizTimerAndExam();
  document.getElementById('lesson-view').classList.remove('active');
  document.getElementById('quiz-view').classList.remove('active');
  document.getElementById('result-view').classList.remove('active');
  currentLesson = null;
  window.scrollTo(0, 0);
  showTab(currentTab);
}

/* ── Quiz & Épreuve chronométrée ────────────────────────────── */
let quizIndex = 0, quizScore = 0, quizAnswered = false, quizCombo = 0;
var _quizTimerInterval = null, _quizTimerSec = 25, _quizDeadlineTs = 0, _examInterval = null;
var _quizData = [];

function _shuffle(arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}

function _buildQuizData(rawQuiz) {
  var seq = Array.from({ length: rawQuiz.length }, (_, k) => k);
  var indices = (currentLesson && currentLesson.examMin) ? seq : _shuffle(seq);
  return indices.map(function(origIdx) {
    var q = rawQuiz[origIdx];
    var zhEntry = (lang === 'zh' && typeof QUIZ_ZH !== 'undefined' && QUIZ_ZH[currentLesson.id]) ? QUIZ_ZH[currentLesson.id][origIdx] : null;
    var opts = (zhEntry && typeof zhEntry === 'object' && zhEntry.opts) ? zhEntry.opts.slice()
             : (lang === 'zh' && q.opts_zh) ? q.opts_zh.slice() : q.opts.slice();
    var ansVal = opts[q.ans];
    _shuffle(opts);
    var newAns = opts.indexOf(ansVal);
    var qText = zhEntry ? (typeof zhEntry === 'string' ? zhEntry : (zhEntry.q || q.q))
              : (q.q_en && (lang === 'en' || lang === 'zh')) ? q.q_en : q.q;
    return { origIdx, q, qText, opts, ans: newAns, type: _pickExType(qText, opts) };
  });
}

function _pickExType(qText, opts) {
  if (/___/.test(qText) || /(…|\.{3})\s*$/.test(qText.trim())) return 'fill';
  if (_listenMode) return 'listen';
  if (_typingMode) return 'type';
  var avgLen = opts.reduce((s, o) => s + o.length, 0) / opts.length;
  return avgLen <= 11 ? 'bubbles' : 'mcq';
}

function startQuiz() {
  if (!currentLesson) return;
  var l = currentLesson;
  var rawQuiz = (lang === 'en' && typeof QUIZ_EN !== 'undefined' && QUIZ_EN[l.id]) ? QUIZ_EN[l.id] : l.quiz;
  quizIndex = 0; quizScore = 0; quizAnswered = false; quizCombo = 0;
  window.wrongAnswersList = []; window._wrongAnswerDetails = []; window._wrongMode = false;
  _clearQuizTimerAndExam();
  window._quizStartTime = Date.now();
  window._examTotalMs = l.examMin ? l.examMin * 60000 : 0;
  window._examEnd = window._examTotalMs ? (Date.now() + window._examTotalMs) : 0;
  _quizData = _buildQuizData(rawQuiz);
  document.getElementById('lesson-view').classList.remove('active');
  document.getElementById('quiz-view').classList.add('active');
  _renderQD(_quizData);
}

function _clearQuizTimerAndExam() { _clearQuizTimer(); _clearExamTimer(); }

function _clearQuizTimer() {
  if (_quizTimerInterval) { clearInterval(_quizTimerInterval); _quizTimerInterval = null; }
  _quizDeadlineTs = 0;
  var wrap = document.getElementById('quiz-timer-wrap');
  if (wrap) wrap.style.display = 'none';
}

function _startQuizTimer() {
  _clearQuizTimer();
  var wrap = document.getElementById('quiz-timer-wrap'), fill = document.getElementById('quiz-timer-fill'), num = document.getElementById('quiz-timer-num');
  if (!wrap) return;
  wrap.style.display = 'flex';
  _quizTimerSec = 25;
  _quizDeadlineTs = Date.now() + 25000;
  if (fill) { fill.style.transition = 'none'; fill.style.width = '100%'; fill.classList.remove('urgent'); }
  if (num)  { num.textContent = _quizTimerSec; num.classList.remove('urgent'); }
  var token = _quizDeadlineTs;
  setTimeout(function() {
    if (token !== _quizDeadlineTs) return;
    if (fill) fill.style.transition = 'width 1s linear';
    _quizTimerInterval = setInterval(function() {
      _quizTimerSec = Math.max(0, Math.round((_quizDeadlineTs - Date.now()) / 1000));
      if (fill) { fill.style.width = Math.max(0, _quizTimerSec / 25 * 100) + '%'; fill.classList.toggle('urgent', _quizTimerSec <= 5); }
      if (num)  { num.textContent = _quizTimerSec; num.classList.toggle('urgent', _quizTimerSec <= 5); }
      if (_quizTimerSec <= 0) { _clearQuizTimer(); if (!quizAnswered) _selectAnswer(-1); }
    }, 500);
  }, 50);
}

function _clearExamTimer() {
  if (_examInterval) { clearInterval(_examInterval); _examInterval = null; }
  window._examEnd = 0; window._examTotalMs = 0;
}

function _fmtMMSS(sec) {
  var m = Math.floor(sec / 60), s = sec % 60;
  return m + ':' + (s < 10 ? '0' : '') + s;
}

function _startExamTimer() {
  if (_examInterval) return;
  var wrap = document.getElementById('quiz-timer-wrap'), fill = document.getElementById('quiz-timer-fill'), num = document.getElementById('quiz-timer-num');
  if (!wrap) return;
  wrap.style.display = 'flex';
  if (fill) fill.style.transition = 'width 1s linear';
  function tick() {
    var left = Math.max(0, Math.round((window._examEnd - Date.now()) / 1000));
    var pct = window._examTotalMs ? Math.max(0, (window._examEnd - Date.now()) / window._examTotalMs * 100) : 0;
    if (fill) { fill.style.width = pct + '%'; fill.classList.toggle('urgent', left <= 120); }
    if (num)  { num.textContent = _fmtMMSS(left); num.classList.toggle('urgent', left <= 120); }
    if (left <= 0) { _clearExamTimer(); try { showResult(); } catch (e) {} }
  }
  tick();
  _examInterval = setInterval(tick, 500);
}

function _renderQD(dataArr) {
  var d = dataArr[quizIndex], total = dataArr.length;
  quizAnswered = false;
  var dotsEl = document.getElementById('quiz-dots');
  if (dotsEl) dotsEl.innerHTML = dataArr.map((_, i) => '<div class="quiz-progress-dot ' + (i < quizIndex ? 'done' : i === quizIndex ? 'current' : '') + '"></div>').join('');
  var qNumEl = document.getElementById('q-num');
  if (qNumEl) qNumEl.textContent = t('question') + ' ' + (quizIndex + 1) + ' ' + t('of') + ' ' + total;
  var fb = document.getElementById('q-feedback');
  if (fb) { fb.innerHTML = ''; fb.className = 'feedback-box'; }
  var pEl = document.getElementById('q-passage');
  if (pEl) {
    var pHtml = (d.q && d.q.p && typeof PASSAGES !== 'undefined' && PASSAGES[d.q.p]) ? PASSAGES[d.q.p] : '';
    pEl.innerHTML = pHtml;
    pEl.style.display = pHtml ? 'block' : 'none';
    if (pHtml) pEl.scrollTop = 0;
  }
  var nextBtn = document.getElementById('next-btn');
  if (nextBtn) { nextBtn.classList.remove('show'); nextBtn.onclick = nextQuestion; }
  var backBtn = document.getElementById('quiz-back-btn');
  if (backBtn) backBtn.textContent = t('quit');

  if (d.type === 'fill') _renderFill(d);
  else if (d.type === 'bubbles') _renderBubbles(d);
  else if (d.type === 'type') _renderType(d);
  else if (d.type === 'listen') _renderListen(d);
  else _renderMCQ(d);

  if (window._examEnd) _startExamTimer(); else _startQuizTimer();
}

var _SPEAK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5.5L6.5 9.5H3.5v5h3L11 18.5z"></path><path d="M15 9.5a3.6 3.6 0 0 1 0 5"></path><path d="M17.8 7a7.2 7.2 0 0 1 0 10"></path></svg>';

function _renderMCQ(d) {
  var labels = ['A', 'B', 'C', 'D'];
  var qTextEl = document.getElementById('q-text');
  if (qTextEl) qTextEl.innerHTML = _esc(d.qText) + ' <button class="quiz-speak-btn" onclick="speakQuestion()" title="Écouter">' + _SPEAK_SVG + '</button>';
  var optsEl = document.getElementById('q-options');
  if (optsEl) {
    optsEl.className = 'quiz-options';
    optsEl.innerHTML = d.opts.map((o, i) => '<button class="quiz-option" onclick="_selectAnswer(' + i + ')"><span class="opt-letter">' + labels[i] + '</span>' + _esc(o) + '</button>').join('');
  }
}

function _renderBubbles(d) {
  var qTextEl = document.getElementById('q-text');
  if (qTextEl) qTextEl.innerHTML = _esc(d.qText) + ' <button class="quiz-speak-btn" onclick="speakQuestion()" title="Écouter">' + _SPEAK_SVG + '</button>';
  var optsEl = document.getElementById('q-options');
  if (optsEl) {
    optsEl.className = 'quiz-options bubbles-mode';
    optsEl.innerHTML = d.opts.map((o, i) => '<button class="quiz-option" onclick="_selectAnswer(' + i + ')">' + _esc(o) + '</button>').join('');
  }
}

function _renderFill(d) {
  var qTextEl = document.getElementById('q-text');
  if (qTextEl) {
    var displayQ = _esc(d.qText);
    var blankHtml = '<span class="fill-blank" id="fill-blank-span">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>';
    displayQ = displayQ.indexOf('___') !== -1 ? displayQ.replace('___', blankHtml) : displayQ.replace(/(…|\.{3})\s*$/, ' ' + blankHtml);
    qTextEl.innerHTML = displayQ + ' <button class="quiz-speak-btn" onclick="speakQuestion()" title="Écouter">' + _SPEAK_SVG + '</button>';
  }
  var optsEl = document.getElementById('q-options');
  if (optsEl) {
    optsEl.className = 'quiz-options bubbles-mode';
    optsEl.innerHTML = d.opts.map((o, i) => '<button class="quiz-option" onclick="_selectAnswer(' + i + ')">' + _esc(o) + '</button>').join('');
  }
}

function _renderType(d) {
  var qTextEl = document.getElementById('q-text');
  if (qTextEl) qTextEl.innerHTML = _esc(d.qText) + ' <button class="quiz-speak-btn" onclick="speakQuestion()" title="Écouter">' + _SPEAK_SVG + '</button>';
  var optsEl = document.getElementById('q-options');
  if (!optsEl) return;
  optsEl.className = 'quiz-options';
  var ph = lang === 'en' ? 'Type the French word…' : lang === 'zh' ? '输入法语单词…' : 'Écris le mot en français…';
  var btnLbl = lang === 'en' ? 'Check ✓' : lang === 'zh' ? '检查 ✓' : 'Vérifier ✓';
  optsEl.innerHTML = '<div class="type-input-wrap"><input id="type-answer-input" class="type-input" type="text" placeholder="' + ph + '" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" onkeydown="if(event.key===\'Enter\')_checkTypeAnswer()"><button class="type-check-btn" onclick="_checkTypeAnswer()">' + btnLbl + '</button></div>';
  setTimeout(() => { var inp = document.getElementById('type-answer-input'); if (inp) inp.focus(); }, 150);
}

function _checkTypeAnswer() {
  if (quizAnswered) return;
  var inp = document.getElementById('type-answer-input');
  if (!inp || !inp.value.trim()) return;
  var dataArr = window._wrongMode ? window._wrongOnlyQuizData : _quizData;
  var d = dataArr[quizIndex];
  var correct = _accentNorm(inp.value) === _accentNorm(d.opts[d.ans]);
  inp.style.borderColor = correct ? 'var(--green)' : 'var(--red)';
  inp.disabled = true;
  var cb = document.querySelector('.type-check-btn');
  if (cb) cb.disabled = true;
  _selectAnswer(correct ? d.ans : -1);
}

function _renderListen(d) {
  var qTextEl = document.getElementById('q-text');
  if (qTextEl) {
    var replayLbl = lang === 'en' ? '▶ Replay' : lang === 'zh' ? '▶ 重播' : '▶ Rejouer';
    var hintLbl = lang === 'en' ? 'Listen and choose the correct answer:' : lang === 'zh' ? '听并选择正确答案：' : 'Écoute et choisis la bonne réponse :';
    qTextEl.innerHTML = '<div class="listen-question-wrap"><button class="listen-play-btn" onclick="_listenPlay()">' + replayLbl + '</button><div class="listen-hint">' + hintLbl + '</div></div>';
  }
  var labels = ['A', 'B', 'C', 'D'];
  var optsEl = document.getElementById('q-options');
  if (optsEl) {
    optsEl.className = 'quiz-options';
    optsEl.innerHTML = d.opts.map((o, i) => '<button class="quiz-option" onclick="_selectAnswer(' + i + ')"><span class="opt-letter">' + labels[i] + '</span>' + _esc(o) + '</button>').join('');
  }
  window._listenWord = d.opts[d.ans];
  setTimeout(_listenPlay, 600);
}
function _listenPlay() { if (window._listenWord) speak(window._listenWord, 'fr-FR'); }

function _selectAnswer(i) {
  var dataArr = window._wrongMode ? window._wrongOnlyQuizData : _quizData;
  if (quizAnswered) return;
  quizAnswered = true;
  _clearQuizTimer();
  var d = dataArr[quizIndex];
  var correct = i === d.ans;
  if (navigator.vibrate) navigator.vibrate(correct ? 50 : [80, 40, 120]);
  if (!correct) playSfx('wrong');
  if (correct) { quizScore++; quizCombo++; }
  else {
    quizCombo = 0;
    window.wrongAnswersList.push(quizIndex);
    window._wrongAnswerDetails.push({
      q: d.qText || '',
      your: (d.opts && d.opts[i]) ? d.opts[i] : '',
      correct: (d.opts && d.ans !== undefined) ? d.opts[d.ans] : ''
    });
  }

  var isExam = !!window._examEnd;
  document.querySelectorAll('.quiz-option').forEach(function(btn, j) {
    btn.disabled = true;
    if (isExam) { if (j === i) { btn.style.borderColor = 'var(--brand)'; btn.style.fontWeight = '700'; } return; }
    if (j === d.ans) { btn.style.background = '#17594A'; btn.style.borderColor = '#17594A'; btn.style.color = '#fff'; }
    else if (j === i && !correct) { btn.style.background = '#A63325'; btn.style.borderColor = '#A63325'; btn.style.color = '#fff'; }
  });

  if (isExam) {
    var fbE = document.getElementById('q-feedback');
    if (fbE) {
      fbE.className = 'feedback-box show';
      fbE.innerHTML = '<div><strong>' + (lang === 'en' ? 'Answer recorded' : lang === 'zh' ? '答案已记录' : 'Réponse enregistrée') + '</strong>'
        + '<div style="opacity:0.75;font-size:13px;margin-top:3px">' + (lang === 'en' ? 'Corrections at the end of the test.' : lang === 'zh' ? '测试结束后统一批改。' : "Correction à la fin de l'épreuve.") + '</div></div>';
    }
    var nb = document.getElementById('next-btn');
    if (nb) { nb.classList.add('show'); nb.textContent = quizIndex < dataArr.length - 1 ? t('next') : t('seeResults'); }
    return;
  }

  var blankSpan = document.getElementById('fill-blank-span');
  if (blankSpan && d.opts[i]) {
    blankSpan.textContent = d.opts[i];
    blankSpan.style.background = correct ? 'var(--green-soft)' : 'var(--red-soft)';
    blankSpan.style.color = correct ? 'var(--green-dark)' : 'var(--accent-dark)';
  }

  var fb = document.getElementById('q-feedback');
  if (fb) {
    fb.className = 'feedback-box show ' + (correct ? 'correct' : 'wrong');
    if (correct) {
      var comboHtml = '';
      if (quizCombo >= 3) {
        addBonusXP(10);
        comboHtml = '<span class="quiz-combo-badge">' + quizCombo + '× Combo ! 🔥 +10 XP</span>';
      }
      fb.innerHTML = '<div>' + t('correctMsg') + comboHtml + '</div>';
    } else {
      var q = d.q;
      var expLang = lang === 'en' && q.exp_en ? q.exp_en : lang === 'zh' && q.exp_zh ? q.exp_zh : q.exp;
      var expText = expLang ? '<div class="feedback-exp">💡 ' + expLang + '</div>' : '';
      var favFr = d.opts[d.ans].replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      var favTxt = isFav(d.opts[d.ans]) ? '❤️' : '🤍';
      fb.innerHTML = '<div><div class="feedback-answer">' + t('wrongMsg') + ' <strong>' + _esc(d.opts[d.ans]) + '</strong></div>' + expText
        + '<button class="fav-btn' + (isFav(d.opts[d.ans]) ? ' active' : '') + '" style="margin-top:6px;font-size:13px;" onclick="toggleFav(\'' + favFr + '\',this)">' + favTxt + ' ' + (lang === 'en' ? 'Save word' : lang === 'zh' ? '保存单词' : 'Retenir ce mot') + '</button></div>';
    }
  }
  var nextBtn = document.getElementById('next-btn');
  if (nextBtn) { nextBtn.classList.add('show'); nextBtn.textContent = quizIndex < dataArr.length - 1 ? t('next') : t('seeResults'); }
  if (correct) {
    speak(d.opts[d.ans], _detectLangCode(d.opts[d.ans]) || 'fr-FR');
    showXPFloat(10);
    playTickSound();
  }
}

function renderQuestion() { _renderQD(_quizData); }
function selectAnswer(i) { _selectAnswer(i); }

function nextQuestion() {
  var dataArr = window._wrongMode ? window._wrongOnlyQuizData : _quizData;
  if (quizIndex < dataArr.length - 1) { quizIndex++; _renderQD(dataArr); }
  else { showResult(); }
}

function showResult() {
  window._ecranResultat = true;
  _clearQuizTimerAndExam();
  // Affiché dès le début : les trophées déclenchés plus bas attendent qu'on quitte cet écran
  document.getElementById('quiz-view').classList.remove('active');
  document.getElementById('result-view').classList.add('active');
  var isWrongReview = !!window._wrongMode;
  var dataArr = isWrongReview ? window._wrongOnlyQuizData : _quizData;
  window._wrongMode = false;
  var total = dataArr.length;
  if (!isWrongReview && currentLesson) {
    Object.keys(SKILL_EXAMS).forEach(sk => { if (SKILL_EXAMS[sk] === currentLesson.id) saveExamResult(sk, quizScore, total); });
  }

  var pct = total > 0 ? Math.round(quizScore / total * 100) : 0;
  var stars = pct >= 80 ? 3 : pct >= 60 ? 2 : 1;
  playSfx('result' + stars);
  var i18n = T[lang] || T.fr;
  var msg = pct === 100 ? i18n.r100msg : pct >= 80 ? i18n.r80msg : pct >= 60 ? i18n.r60msg : i18n.r0msg;
  var sub = pct === 100 ? i18n.r100sub : pct >= 80 ? i18n.r80sub : pct >= 60 ? i18n.r60sub : i18n.r0sub;

  var el = id => document.getElementById(id);
  if (el('result-score')) el('result-score').textContent = quizScore + '/' + total;
  if (el('result-label')) {
    var justes = quizScore, fautes = Math.max(0, total - quizScore);
    var motJuste = lang === 'en' ? (justes > 1 ? 'correct answers' : 'correct answer') : lang === 'zh' ? '题正确' : (justes > 1 ? 'bonnes réponses' : 'bonne réponse');
    var motFaute = lang === 'en' ? (fautes > 1 ? 'mistakes' : 'mistake') : lang === 'zh' ? '题错误' : (fautes > 1 ? 'erreurs' : 'erreur');
    var detail = (lang === 'zh') ? (justes + motJuste + ' · ' + fautes + motFaute) : (justes + ' ' + motJuste + ' · ' + fautes + ' ' + motFaute);
    var lecture = '';
    Object.keys(SKILL_EXAMS).forEach(sk => {
      if (currentLesson && SKILL_EXAMS[sk] === currentLesson.id && !isWrongReview) {
        var niv = nclcFromExam(sk, quizScore, total);
        var atteint = niv >= getTarget();
        var txt = (lang === 'en' ? 'Estimated level' : lang === 'zh' ? '估计水平' : 'Niveau estimé') + ' : NCLC ' + niv;
        lecture = '<div class="result-band ' + (atteint ? 'is-ok' : 'is-low') + '">' + txt + '</div>';
      }
    });
    el('result-label').innerHTML = '<div class="result-pct">' + pct + ' % <span class="result-pct-lbl">' + i18n.pctLabel + '</span></div><div class="result-detail">' + detail + '</div>' + lecture;
  }
  if (el('result-msg')) el('result-msg').textContent = msg;
  if (el('result-sub')) el('result-sub').textContent = sub;
  if (el('btn-retry')) el('btn-retry').textContent = i18n.retry;
  if (el('btn-back-lessons')) el('btn-back-lessons').textContent = i18n.backLessons;
  if (el('btn-share-lbl')) el('btn-share-lbl').textContent = lang === 'en' ? 'Share my score' : lang === 'zh' ? '分享成绩' : 'Partager mon score';

  var reviewBtn = el('btn-review-wrong');
  if (reviewBtn) {
    var wrongCount = window.wrongAnswersList ? window.wrongAnswersList.length : 0;
    reviewBtn.style.display = wrongCount > 0 ? 'block' : 'none';
    reviewBtn.textContent = lang === 'en' ? 'Review ' + wrongCount + ' wrong answer' + (wrongCount > 1 ? 's' : '')
      : lang === 'zh' ? '复习 ' + wrongCount + ' 道错题'
      : 'Revoir ' + (wrongCount > 1 ? 'les ' : "l'") + wrongCount + ' erreur' + (wrongCount > 1 ? 's' : '');
  }

  var xpEl = el('xp-gained');
  if (currentLesson) {
    if (!state[currentLesson.id]) state[currentLesson.id] = {};
    var xpBefore = getXP();
    if (!state[currentLesson.id].score || quizScore > state[currentLesson.id].score) state[currentLesson.id].score = quizScore;
    state[currentLesson.id].completed = true;
    saveState();
    updateStreak();
    var xpGained = getXP() - xpBefore;
    if (xpGained > 0) {
      _addDailyXP(xpGained);
      if (xpEl) { xpEl.style.display = ''; xpEl.textContent = '+' + xpGained + ' ' + i18n.xpLbl; }
    } else if (xpEl) {
      xpEl.style.display = 'none';
    }
    updateXPDisplay();
    checkBadges();
    _maybePromptNotif();
    _accUpdate(currentLesson.id, quizScore, total);
    checkLevelComplete(currentLesson.id);
    _saveWeeklyXP();
    _maybeAskReview();
  }
  if (pct >= 80) try { launchConfetti(); } catch (e) {}

  var nextLessonBtn = el('btn-next-lesson');
  if (nextLessonBtn && currentLesson) {
    var curIdx = LESSONS.findIndex(l => l.id === currentLesson.id);
    var nextL = LESSONS[curIdx + 1];
    var canNext = nextL && (FREE_LESSONS.includes(nextL.id) || isUnlocked());
    if (canNext) {
      nextLessonBtn.style.display = 'block';
      nextLessonBtn.textContent = (lang === 'en' ? 'Next lesson: ' : lang === 'zh' ? '下一课：' : 'Leçon suivante : ') + nextL.title;
    } else {
      nextLessonBtn.style.display = 'none';
    }
  }

  var summaryEl = el('result-summary');
  if (summaryEl) {
    var elapsed = window._quizStartTime ? Math.round((Date.now() - window._quizStartTime) / 1000) : 0;
    var timeLbl = lang === 'en' ? 'Time' : lang === 'zh' ? '用时' : 'Temps';
    var summaryHtml = '<div class="result-time-row">' + timeLbl + ' : <strong>' + (elapsed >= 60 ? Math.floor(elapsed / 60) + 'min ' : '') + (elapsed % 60) + 's</strong></div>';
    var wrongs = window._wrongAnswerDetails || [];
    if (wrongs.length > 0) {
      summaryHtml += '<div class="result-summary-title">' + (lang === 'en' ? 'Mistakes to review' : lang === 'zh' ? '需要复习的错误' : 'Erreurs à revoir') + '</div>';
      wrongs.forEach(w => {
        summaryHtml += '<div class="result-wrong-item"><div class="wrong-q">' + _esc(w.q) + '</div>'
          + (w.your ? '<div class="wrong-your">' + (lang === 'en' ? 'Your answer: ' : lang === 'zh' ? '你的回答：' : 'Ta réponse : ') + _esc(w.your) + '</div>' : '')
          + (w.correct ? '<div class="wrong-correct">' + (lang === 'en' ? 'Correct: ' : lang === 'zh' ? '正确答案：' : 'Correct : ') + _esc(w.correct) + '</div>' : '')
          + '</div>';
      });
    }
    summaryEl.innerHTML = summaryHtml;
    summaryEl.style.display = (elapsed > 0 || wrongs.length > 0) ? 'block' : 'none';
  }

  window.scrollTo(0, 0);
}

function retryQuiz() {
  window._ecranResultat = false;
  window.wrongAnswersList = []; window._wrongAnswerDetails = [];
  document.getElementById('result-view').classList.remove('active');
  document.getElementById('lesson-view').classList.add('active');
  renderLessonPage();
}

function retryWrongAnswers() {
  if (!window.wrongAnswersList || window.wrongAnswersList.length === 0) return;
  window._wrongOnlyQuizData = window.wrongAnswersList.map(i => _quizData[i]);
  window._wrongMode = true;
  quizIndex = 0; quizScore = 0; quizAnswered = false; quizCombo = 0;
  window.wrongAnswersList = []; window._wrongAnswerDetails = [];
  document.getElementById('result-view').classList.remove('active');
  document.getElementById('quiz-view').classList.add('active');
  _renderQD(window._wrongOnlyQuizData);
}

function renderQuestionFromList() { _renderQD(window._wrongMode ? window._wrongOnlyQuizData : _quizData); }
function selectAnswerWrong(i) { _selectAnswer(i); }

function _getShareText() {
  if (!currentLesson) return '';
  const rawQuiz = (lang === 'en' && typeof QUIZ_EN !== 'undefined' && QUIZ_EN[currentLesson.id]) ? QUIZ_EN[currentLesson.id] : currentLesson.quiz;
  const total = rawQuiz.length, pct = Math.round(quizScore / total * 100);
  const titleText = lang === 'en' ? currentLesson.title_en : currentLesson.title;
  return lang === 'en' ? `I scored ${quizScore}/${total} (${pct}%) on "${titleText}" in FrenchGo! https://frenchgoprep.com`
       : lang === 'zh' ? `我在FrenchGo"${titleText}"课程中获得了${quizScore}/${total} (${pct}%)！https://frenchgoprep.com`
       : `J'ai obtenu ${quizScore}/${total} (${pct}%) à la leçon « ${titleText} » sur FrenchGo ! https://frenchgoprep.com`;
}

function shareResult() {
  if (!currentLesson) return;
  if (navigator.share && /Mobi|Android/i.test(navigator.userAgent)) navigator.share({ text: _getShareText() }).catch(() => {});
  else { const panel = document.getElementById('share-panel'); if (panel) panel.classList.toggle('open'); }
}

function shareTo(network) {
  const text = _getShareText(), url = 'https://frenchgoprep.com';
  if (network === 'wa') window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
  else if (network === 'x') window.open('https://x.com/intent/tweet?text=' + encodeURIComponent(text), '_blank');
  else if (network === 'fb') window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank');
  else if (network === 'copy') {
    navigator.clipboard.writeText(text).then(() => {
      const cp = document.getElementById('sh-cp');
      if (cp) { cp.textContent = lang === 'en' ? 'Copied!' : lang === 'zh' ? '已复制！' : 'Copié !'; setTimeout(() => { cp.textContent = lang === 'en' ? 'Copy' : lang === 'zh' ? '复制' : 'Copier'; }, 2000); }
    });
  }
}

function closeQuiz() {
  window._ecranResultat = false;
  _clearQuizTimerAndExam();
  document.getElementById('quiz-view').classList.remove('active');
  document.getElementById('lesson-view').classList.add('active');
  renderLessonPage();
}

function backToLessons() {
  window._ecranResultat = false;
  currentTab = 'lessons';
  closeLessonView();
}

function goNextLesson() {
  if (!currentLesson) return;
  var curIdx = LESSONS.findIndex(l => l.id === currentLesson.id);
  var nextL = LESSONS[curIdx + 1];
  if (!nextL) return;
  window._ecranResultat = false;
  document.getElementById('result-view').classList.remove('active');
  openLesson(nextL.id);
}
