/* ═══════════════════════════════════════════════════════════════
   js/ui-pages.js — Onglets « Formations » et « Mon prof »
   Pour modifier les programmes ou les avis : changer les listes ci-dessous.
═══════════════════════════════════════════════════════════════ */

const CONTACT_EMAIL = 'frenchgo@teachers.org';

/* draft: true = visible seulement sur les versions d'essai, jamais sur frenchgoprep.com */
const FORMATIONS = [
  {
    draft: true,
    title: { fr: "TCF Canada : préparer l'expression orale", en: 'TCF Canada: prepare for the speaking test', zh: 'TCF Canada：口语考试备考' },
    intro: { fr: "Un petit groupe pour s'entraîner aux trois tâches de l'oral, avec des corrections personnelles.",
             en: 'A small group to practise the three speaking tasks, with personal feedback.',
             zh: '小班练习口语考试的三项任务，并获得个人点评。' },
    facts: {
      fr: [['Niveau', 'B1'], ['Durée', '6 semaines'], ['Groupe', '5 personnes maximum'], ['Prix', 'à définir']],
      en: [['Level', 'B1'], ['Length', '6 weeks'], ['Group', '5 people maximum'], ['Price', 'to be decided']],
      zh: [['级别', 'B1'], ['时长', '6周'], ['人数', '最多5人'], ['价格', '待定']]
    },
    points: {
      fr: ['Un cours en groupe chaque semaine', 'Une correction individuelle chaque semaine', "Un examen blanc à la fin"],
      en: ['One group class every week', 'One individual correction every week', 'A mock exam at the end'],
      zh: ['每周一次小组课', '每周一次个人批改', '结课时进行模拟考试']
    }
  }
];

/* Un avis = { text: { fr, en, zh }, name: 'Prénom', info: { fr, en, zh } } — uniquement de vrais avis, avec l'accord de l'élève */
const AVIS = [];

const PAGES_TXT = {
  fr: {
    navF: 'Formations', navA: 'Mon prof',
    fTitle: 'Programmes de formation', fSub: 'Des programmes en direct avec moi, pour avancer vers un objectif précis.',
    ask: 'Demander des informations', mail: 'Écris-moi à', subject: 'Formation : ',
    soon: 'Les prochains programmes sont en préparation.', draft: 'Brouillon, visible seulement sur la version d’essai',
    aTitle: 'Bonjour, moi c’est Leo', aSub: 'Professeur de français, à Paris',
    bio: ['J’ai commencé en présentiel, en France, en enseignant le français à des personnes immigrées dans un programme de la ville.',
          'Je travaille aujourd’hui à mon compte, surtout en ligne. J’ai accompagné plus de 250 élèves, du grand débutant au niveau C1.',
          'Je crée moi-même mes supports de cours. FrenchGo vient de là : des leçons et des exercices pour continuer à pratiquer entre deux cours, et préparer le TCF ou le TEF.'],
    write: 'M’écrire', rTitle: 'Ce que disent mes élèves', rEmpty: 'Les avis s’afficheront ici. Ce cadre est visible seulement sur la version d’essai.',
    cardF: 'Programmes de formation', cardFs: 'Progresser avec un professeur', cardA: 'Qui est ton prof ?', cardAs: 'Mon parcours'
  },
  en: {
    navF: 'Courses', navA: 'Your teacher',
    fTitle: 'Training programmes', fSub: 'Live programmes with me, to work towards a specific goal.',
    ask: 'Ask for information', mail: 'Write to me at', subject: 'Course: ',
    soon: 'The next programmes are being prepared.', draft: 'Draft, only visible on the test version',
    aTitle: 'Bonjour, I’m Leo', aSub: 'French teacher in Paris',
    bio: ['I started out teaching French in person, in France, to immigrants in a city programme.',
          'I now work for myself, mostly online. I have taught more than 250 students, from complete beginners to C1.',
          'I create my own teaching materials. That is where FrenchGo comes from: lessons and exercises to keep practising between classes and prepare for the TCF or TEF.'],
    write: 'Write to me', rTitle: 'What my students say', rEmpty: 'Reviews will appear here. This box is only visible on the test version.',
    cardF: 'Training programmes', cardFs: 'Make progress with a teacher', cardA: 'Who is your teacher?', cardAs: 'My background'
  },
  zh: {
    navF: '培训课程', navA: '你的老师',
    fTitle: '培训课程', fSub: '由我直播授课，帮助你实现明确的目标。',
    ask: '咨询详情', mail: '邮件联系：', subject: 'Formation : ',
    soon: '新课程正在准备中。', draft: '草稿，仅在测试版中显示',
    aTitle: 'Bonjour，我是 Leo', aSub: '巴黎的法语老师',
    bio: ['我最初在法国线下教学，在一个市政项目中为移民教授法语。',
          '现在我独立工作，主要在线授课。我教过250多名学生，从零基础到C1。',
          '我自己编写教材。FrenchGo 由此而来：用课程和练习帮助你在课间继续练习，并准备 TCF 或 TEF 考试。'],
    write: '写邮件给我', rTitle: '学生评价', rEmpty: '评价将显示在这里。此框仅在测试版中显示。',
    cardF: '培训课程', cardFs: '跟老师一起进步', cardA: '你的老师是谁？', cardAs: '我的经历'
  }
};

function _ptx() { return PAGES_TXT[lang] || PAGES_TXT.fr; }
function _pl(o) { return (o && (o[lang] || o.fr)) || ''; }
function _isLiveSite() { return /(^|\.)frenchgoprep\.com$|^francaisgo\.netlify\.app$/.test(location.hostname); }
function _formationsVisibles() { return FORMATIONS.filter(f => !f.draft || !_isLiveSite()); }

/* Rien à vendre dans l'application installée (règles du Play Store à vérifier d'abord) */
function _showFormations() { return !isStandaloneApp() && _formationsVisibles().length > 0; }

function _mailBtn(label, subject) {
  return '<a class="pg-btn" href="mailto:' + CONTACT_EMAIL + (subject ? '?subject=' + encodeURIComponent(subject) : '') + '">' + _esc(label) + '</a>';
}

function renderFormations() {
  const box = document.getElementById('formations-body');
  if (!box) return;
  const x = _ptx(), list = _showFormations() ? _formationsVisibles() : [];
  box.innerHTML = '<h1 class="pg-title">' + x.fTitle + '</h1><p class="pg-sub">' + x.fSub + '</p>'
    + (list.length ? list.map(f =>
      '<article class="card pg-prog">'
      + (f.draft ? '<p class="pg-draft">' + x.draft + '</p>' : '')
      + '<h2>' + _esc(_pl(f.title)) + '</h2><p>' + _esc(_pl(f.intro)) + '</p>'
      + '<dl class="pg-facts">' + _pl(f.facts).map(r => '<div><dt>' + _esc(r[0]) + '</dt><dd>' + _esc(r[1]) + '</dd></div>').join('') + '</dl>'
      + '<ul>' + _pl(f.points).map(p => '<li>' + _esc(p) + '</li>').join('') + '</ul>'
      + _mailBtn(x.ask, x.subject + f.title.fr)
      + '<p class="pg-mail">' + x.mail + ' ' + CONTACT_EMAIL + '</p></article>').join('')
      : '<div class="card"><p>' + x.soon + '</p></div>');
}

function renderAbout() {
  const box = document.getElementById('about-body');
  if (!box) return;
  const x = _ptx();
  let avis = '';
  if (AVIS.length) {
    avis = '<h2 class="pg-h2">' + x.rTitle + '</h2><div class="pg-avis">' + AVIS.map(a =>
      '<figure class="card"><blockquote>' + _esc(_pl(a.text)) + '</blockquote><figcaption>' + _esc(a.name) + (a.info ? ', ' + _esc(_pl(a.info)) : '') + '</figcaption></figure>').join('') + '</div>';
  } else if (!_isLiveSite()) {
    avis = '<h2 class="pg-h2">' + x.rTitle + '</h2><p class="pg-draft">' + x.rEmpty + '</p>';
  }
  box.innerHTML = '<h1 class="pg-title">' + x.aTitle + '</h1><p class="pg-sub">' + x.aSub + '</p>'
    + '<div class="card pg-bio">' + x.bio.map(p => '<p>' + p + '</p>').join('') + _mailBtn(x.write)
    + '<p class="pg-mail">' + x.mail + ' ' + CONTACT_EMAIL + '</p></div>' + avis;
}

/* Libellés du menu + cartes de l'accueil (téléphone) */
function updatePagesNav() {
  const x = _ptx(), show = _showFormations();
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  set('nav-lbl-formations', x.navF); set('nav-lbl-about', x.navA);
  const nf = document.getElementById('nav-formations');
  if (nf) nf.hidden = !show;
  const links = document.getElementById('home-pages');
  if (links) {
    const c = (tab, a, b) => '<button type="button" class="card pg-link" onclick="showTab(\'' + tab + '\')"><strong>' + a + '</strong><span>' + b + '</span></button>';
    links.innerHTML = (show ? c('formations', x.cardF, x.cardFs) : '') + c('about', x.cardA, x.cardAs);
  }
}
