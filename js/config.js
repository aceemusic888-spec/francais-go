/* ═══════════════════════════════════════════════════════════════
   js/config.js — Configuration, i18n, Thème, Helpers globaux
═══════════════════════════════════════════════════════════════ */

const FREE_LESSONS = [75, 76, 77, 78, 79, 80, 0, 1, 2, 3, 4, 5, 6, 11, 12, 35, 65, 68, 81, 85];
const UNLOCK_CODE_HASH = '9b603d420459bde57879ed37f77899dd9ebfe468709a5153a5558bde5bf3e8cf';
const GUMROAD_URL = 'https://aceemusic6.gumroad.com/l/klcdld';

let lang = localStorage.getItem('ff_lang') || 'fr';
let darkMode = localStorage.getItem('ff_dark') === '1';
let currentTab = 'home';
let currentLesson = null;
let currentLessonPageIdx = 0;
let lessonPages = [];

function isStandaloneApp() {
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)
                || window.navigator.standalone === true;
  var isTWA = document.referrer && document.referrer.includes('android-app://');
  var isFullscreen = window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches;
  return standalone || isTWA || isFullscreen;
}

function isUnlocked() {
  return isStandaloneApp() || localStorage.getItem('ff_unlocked') === '1';
}

function isPremium(id) {
  return !FREE_LESSONS.includes(id);
}

function isAccessible(id) {
  return !isPremium(id) || isUnlocked();
}

/* ── Helpers texte ──────────────────────────────────────────── */
function _esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
function escHtml(s) { return _esc(s); }

function _accentNorm(s) {
  return (s || '').toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, "'")
    .trim();
}

/* ── Traductions UI ─────────────────────────────────────────── */
const T = {
  fr: {
    nav: ['Accueil', 'Leçons', 'Progrès'],
    welcome: 'Bienvenue', title: 'Apprenez le français !', sub: 'Des leçons claires, des quiz interactifs.',
    streak: 'Continuez votre série — pratiquez chaque jour !',
    continueTitle: 'Continuer où vous en étiez', startHere: 'Commencer ici',
    beginner: 'Débutant', intermediate: 'Intermédiaire', tcf: 'TCF/TEF', advanced: 'Avancé',
    notStarted: 'Non commencé', completed: 'Terminé ✓',
    startQuiz: 'Commencer le quiz',
    question: 'Question', of: 'sur',
    correctMsg: 'Correct ! Bravo !', wrongMsg: 'Pas tout à fait. La bonne réponse est :',
    next: 'Suivant →', seeResults: 'Voir les résultats',
    retry: 'Recommencer le quiz', backLessons: 'Toutes les leçons',
    pctLabel: 'de réussite',
    r100msg: 'Parfait ! Score parfait !', r80msg: 'Excellent travail !', r60msg: 'Pas mal !', r0msg: 'Continuez vos efforts !',
    r100sub: 'Vous maîtrisez complètement cette leçon.', r80sub: 'Leçon validée ! Passez à la suivante.',
    r60sub: 'Encore un peu de pratique pour consolider.', r0sub: 'Relisez la leçon et réessayez.',
    xpLbl: 'XP gagnés', doneLbl: 'Leçons complètes', quizLbl: 'Quiz réussis', pctLbl: 'Progression',
    achievements: 'Trophées',
    achCats: ['Progression', 'Performance', 'Série', 'XP', 'Spécial'],
    ach: [
      ['🌱', 'Premier pas', 'Compléter 1 leçon', 'progression'],
      ['📖', 'Apprenti', 'Compléter 5 leçons', 'progression'],
      ['📚', 'Studieux', 'Compléter 10 leçons', 'progression'],
      ['🎓', 'Expert', 'Compléter 25 leçons', 'progression'],
      ['👑', 'Maître', 'Finir les leçons gratuites', 'progression'],
      ['⭐', 'Première étoile', 'Obtenir 100% dans un quiz', 'performance'],
      ['🌟', 'Perfectionniste', 'Obtenir 100% dans 3 quiz', 'performance'],
      ['💫', 'Sans faute', 'Obtenir 100% dans 5 quiz', 'performance'],
      ['🔥', 'En feu', 'Streak de 3 jours', 'streak'],
      ['⚡', 'Régulier', 'Streak de 7 jours', 'streak'],
      ['🏆', 'Légendaire', 'Streak de 30 jours', 'streak'],
      ['✨', 'Étincelle', 'Gagner 100 XP', 'xp'],
      ['💎', 'Diamant', 'Gagner 500 XP', 'xp'],
      ['🚀', 'Fusée', 'Gagner 1000 XP', 'xp'],
      ['🌍', 'Polyglotte', "Changer la langue de l'app", 'special'],
      ['🍁', 'TCF Champion', 'Compléter une leçon TCF/TEF', 'special']
    ],
    back: 'Retour', quit: 'Quitter',
    allDone: 'Toutes les leçons commencées !',
    noProgress: 'Commencez une leçon pour suivre votre progression.',
    beginnerLevel: 'Niveau Débutant', intermediateLevel: 'Niveau Intermédiaire',
    tcfLevel: 'Préparation TCF/TEF', advancedLevel: 'Niveau Avancé',
    pctDone: (p) => p + '% complété'
  },
  en: {
    nav: ['Home', 'Lessons', 'Progress'],
    welcome: 'Welcome', title: 'Learn French!', sub: 'Clear lessons, interactive quizzes.',
    streak: 'Keep your streak — practice every day!',
    continueTitle: 'Continue where you left off', startHere: 'Start here',
    beginner: 'Beginner', intermediate: 'Intermediate', tcf: 'TCF/TEF', advanced: 'Advanced',
    notStarted: 'Not started', completed: 'Completed ✓',
    startQuiz: 'Start quiz',
    question: 'Question', of: 'of',
    correctMsg: 'Correct! Well done!', wrongMsg: 'Not quite. The correct answer is:',
    next: 'Next →', seeResults: 'See results',
    retry: 'Retry quiz', backLessons: 'All lessons',
    pctLabel: 'success rate',
    r100msg: 'Perfect score!', r80msg: 'Excellent work!', r60msg: 'Not bad!', r0msg: 'Keep it up!',
    r100sub: 'You have fully mastered this lesson.', r80sub: 'Lesson passed! Move to the next one.',
    r60sub: 'A little more practice to consolidate.', r0sub: 'Re-read the lesson and try again.',
    xpLbl: 'XP earned', doneLbl: 'Lessons complete', quizLbl: 'Quizzes passed', pctLbl: 'Progress',
    achievements: 'Trophies',
    achCats: ['Progress', 'Performance', 'Streak', 'XP', 'Special'],
    ach: [
      ['🌱', 'First Step', 'Complete 1 lesson', 'progression'],
      ['📖', 'Apprentice', 'Complete 5 lessons', 'progression'],
      ['📚', 'Studious', 'Complete 10 lessons', 'progression'],
      ['🎓', 'Expert', 'Complete 25 lessons', 'progression'],
      ['👑', 'Master', 'Finish all free lessons', 'progression'],
      ['⭐', 'First Star', 'Get 100% on 1 quiz', 'performance'],
      ['🌟', 'Perfectionist', 'Get 100% on 3 quizzes', 'performance'],
      ['💫', 'Flawless', 'Get 100% on 5 quizzes', 'performance'],
      ['🔥', 'On Fire', '3-day streak', 'streak'],
      ['⚡', 'Consistent', '7-day streak', 'streak'],
      ['🏆', 'Legendary', '30-day streak', 'streak'],
      ['✨', 'Spark', 'Earn 100 XP', 'xp'],
      ['💎', 'Diamond', 'Earn 500 XP', 'xp'],
      ['🚀', 'Rocket', 'Earn 1000 XP', 'xp'],
      ['🌍', 'Polyglot', 'Change the app language', 'special'],
      ['🍁', 'TCF Champion', 'Complete a TCF/TEF lesson', 'special']
    ],
    back: 'Back', quit: 'Quit',
    allDone: 'All lessons started!',
    noProgress: 'Start a lesson to track your progress.',
    beginnerLevel: 'Beginner Level', intermediateLevel: 'Intermediate Level',
    tcfLevel: 'TCF/TEF Prep', advancedLevel: 'Advanced Level',
    pctDone: (p) => p + '% completed'
  },
  zh: {
    nav: ['首页', '课程', '进度'],
    welcome: '欢迎', title: '学习法语！', sub: '清晰的课程，互动测验。',
    streak: '保持练习——每天坚持！',
    continueTitle: '继续上次进度', startHere: '从这里开始',
    beginner: '初级', intermediate: '中级', tcf: 'TCF/TEF', advanced: '高级',
    notStarted: '未开始', completed: '已完成 ✓',
    startQuiz: '开始测验',
    question: '问题', of: '/',
    correctMsg: '正确！太棒了！', wrongMsg: '不太对。正确答案是：',
    next: '下一题 →', seeResults: '查看结果',
    retry: '重新测验', backLessons: '所有课程',
    pctLabel: '正确率',
    r100msg: '满分！太厉害了！', r80msg: '非常好！', r60msg: '不错！', r0msg: '继续加油！',
    r100sub: '你已完全掌握这节课！', r80sub: '课程通过！继续下一课。',
    r60sub: '再多练习一下会更好。', r0sub: '重新阅读课程后再试。',
    xpLbl: '已获经验值', doneLbl: '已完成课程', quizLbl: '已通过测验', pctLbl: '总进度',
    achievements: '成就徽章',
    achCats: ['进度', '表现', '连续', '经验', '特殊'],
    ach: [
      ['🌱', '第一步', '完成1节课', 'progression'],
      ['📖', '学徒', '完成5节课', 'progression'],
      ['📚', '勤奋好学', '完成10节课', 'progression'],
      ['🎓', '专家', '完成25节课', 'progression'],
      ['👑', '大师', '完成全部免费课', 'progression'],
      ['⭐', '第一颗星', '测验获得100%', 'performance'],
      ['🌟', '完美主义', '3次测验100%', 'performance'],
      ['💫', '无懈可击', '5次测验100%', 'performance'],
      ['🔥', '热情高涨', '连续3天', 'streak'],
      ['⚡', '坚持不懈', '连续7天', 'streak'],
      ['🏆', '传奇', '连续30天', 'streak'],
      ['✨', '火花', '获得100经验', 'xp'],
      ['💎', '钻石', '获得500经验', 'xp'],
      ['🚀', '火箭', '获得1000经验', 'xp'],
      ['🌍', '多语者', '切换应用语言', 'special'],
      ['🍁', 'TCF达人', '完成TCF/TEF课程', 'special']
    ],
    back: '返回', quit: '退出',
    allDone: '所有课程已开始！',
    noProgress: '开始一节课来追踪你的进度。',
    beginnerLevel: '初级课程', intermediateLevel: '中级课程',
    tcfLevel: 'TCF/TEF备考', advancedLevel: '高级课程',
    pctDone: (p) => p + '% 已完成'
  }
};

function t(key) {
  return (T[lang] && T[lang][key] !== undefined) ? T[lang][key] : (T.fr[key] || key);
}

/* ── Apparence : Mode sombre & Taille texte ─────────────────── */
function applyDarkMode() {
  document.body.classList.toggle('dark', darkMode);
  const toggle = document.getElementById('dark-toggle');
  if (toggle) toggle.classList.toggle('on', darkMode);
  const icon = document.getElementById('dark-mode-icon');
  if (icon) {
    icon.innerHTML = darkMode
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"></circle><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"></path></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.2A8.4 8.4 0 0 1 9.8 4 8.5 8.5 0 1 0 20 14.2z"></path></svg>';
  }
}

function toggleDarkMode() {
  darkMode = !darkMode;
  localStorage.setItem('ff_dark', darkMode ? '1' : '0');
  applyDarkMode();
}

function setFontSize(size) {
  document.body.classList.remove('font-lg', 'font-xl');
  if (size === 'lg') document.body.classList.add('font-lg');
  else if (size === 'xl') document.body.classList.add('font-xl');
  localStorage.setItem('ff_font_size', size);
  ['normal', 'lg', 'xl'].forEach(function(s) {
    var b = document.getElementById('fs-' + s);
    if (b) b.classList.toggle('active', s === size);
  });
}

function initFontSize() {
  setFontSize(localStorage.getItem('ff_font_size') || 'normal');
}

/* ── Langue ─────────────────────────────────────────────────── */
function updateLangBtn() {
  const labels = { fr: 'FR', en: 'EN', zh: '中文' };
  const btn = document.getElementById('lang-btn');
  if (btn) btn.textContent = labels[lang] || 'FR';
  ['fr', 'en', 'zh'].forEach(l => {
    const b = document.getElementById('set-lang-' + l);
    if (b) b.classList.toggle('active', lang === l);
  });
}

function toggleLang() {
  const langs = ['fr', 'en', 'zh'];
  localStorage.setItem('ff_lang_changed', '1');
  lang = langs[(langs.indexOf(lang) + 1) % 3];
  localStorage.setItem('ff_lang', lang);
  updateLangBtn();
  if (typeof renderCurrentView === 'function') renderCurrentView();
  if (typeof updateLastActive === 'function') updateLastActive();
}

function setLang(l) {
  if (l !== lang) localStorage.setItem('ff_lang_changed', '1');
  lang = l;
  localStorage.setItem('ff_lang', l);
  updateLangBtn();
  if (typeof renderCurrentView === 'function') renderCurrentView();
  if (typeof updateLastActive === 'function') updateLastActive();
}

/* ── Mascotte / Logo ────────────────────────────────────────── */
function getMascotSVG(expr, size) {
  size = size || 110;
  const h = Math.round(size * 1.35);
  const eyes = {
    happy: `<path d="M47 72 Q52 67 57 72" stroke="#2a2a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M63 72 Q68 67 73 72" stroke="#2a2a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    excited: `<path d="M44 70 Q52 61 60 70" stroke="#2a2a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M60 70 Q68 61 76 70" stroke="#2a2a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
  };
  const mouths = {
    happy: `<path d="M50 87 Q60 96 70 87" stroke="#2a2a2a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    excited: `<path d="M48 86 Q60 100 72 86" stroke="#2a2a2a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
  };
  return `<svg viewBox="0 0 120 158" width="${size}" height="${h}" xmlns="http://www.w3.org/2000/svg" style="overflow:visible;display:block">
    <path d="M84 142 Q118 128 112 102 Q107 80 93 91" stroke="#D86010" stroke-width="14" fill="none" stroke-linecap="round"/>
    <ellipse cx="111" cy="96" rx="9" ry="9" fill="#FDDDC8"/>
    <ellipse cx="60" cy="132" rx="27" ry="23" fill="#E07020"/>
    <ellipse cx="60" cy="136" rx="15.5" ry="14.5" fill="#FDDDC8"/>
    <polygon points="34,58 24,24 53,51" fill="#D86010"/>
    <polygon points="86,58 96,24 67,51" fill="#D86010"/>
    <circle cx="60" cy="72" r="32" fill="#E07020"/>
    <ellipse cx="60" cy="85" rx="18" ry="14" fill="#FDDDC8"/>
    ${eyes[expr] || eyes.happy}
    <ellipse cx="60" cy="79" rx="4.5" ry="3" fill="#2a2a2a"/>
    ${mouths[expr] || mouths.happy}
    <g transform="rotate(-10, 60, 46)">
      <ellipse cx="62" cy="48" rx="27" ry="8.5" fill="#1D444F"/>
      <circle cx="62" cy="34" r="19" fill="#25638A"/>
      <circle cx="62" cy="16" r="5.5" fill="#B83E2F"/>
    </g>
  </svg>`;
}

function initMascot() {
  const headerLogo = document.getElementById('header-logo');
  if (headerLogo) headerLogo.innerHTML = '<img src="/art/renard.webp" alt="FrenchGo" width="44" height="44">';
  const modalMascot = document.getElementById('modal-mascot');
  if (modalMascot) modalMascot.innerHTML = getMascotSVG('excited', 84);
}