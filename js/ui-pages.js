/* ═══════════════════════════════════════════════════════════════
   js/ui-pages.js — Onglets « Formations » et « À propos »
   Pour modifier les programmes ou les avis : changer les listes ci-dessous.
═══════════════════════════════════════════════════════════════ */

const CONTACT_EMAIL = 'frenchgo@teachers.org';

/* draft: true = visible seulement sur les versions d'essai, jamais sur frenchgoprep.com */
const FORMATIONS = [
  {
    draft: true,
    title: {
      fr: "Du A2 au B1 : parler avec des phrases complètes",
      en: "From A2 to B1: speak in full sentences",
      zh: "从A2到B1：用完整的句子表达"
    },
    intro: {
      fr: "Pour les élèves qui connaissent les bases, mais qui bloquent quand il faut parler.",
      en: "For students who know the basics but get stuck when they have to speak.",
      zh: "适合已掌握基础、但开口时容易卡住的学生。"
    },
    facts: {
      fr: [["Niveau de départ", "A2"], ["Durée", "10 semaines"], ["Groupe", "5 personnes maximum"], ["Prix", "à définir"]],
      en: [["Starting level", "A2"], ["Length", "10 weeks"], ["Group", "5 people maximum"], ["Price", "to be decided"]],
      zh: [["入学级别", "A2"], ["时长", "10周"], ["人数", "最多5人"], ["价格", "待定"]]
    },
    points: {
      fr: ["Raconter au passé, décrire, donner un avis simple", "Un cours en groupe et une correction individuelle chaque semaine", "Un bilan oral au début et à la fin"],
      en: ["Talk about the past, describe, give a simple opinion", "One group class and one individual correction every week", "A speaking check at the start and at the end"],
      zh: ["讲述过去、描述事物、表达简单的看法", "每周一次小组课和一次个人批改", "开课和结课时各进行一次口语评估"]
    }
  },
  {
    draft: false,
    title: {
      fr: "Du B1 au B2 : préparer l'oral du TCF Canada",
      en: "From B1 to B2: prepare for the TCF Canada speaking test",
      zh: "从B1到B2：备考 TCF Canada 口语"
    },
    intro: {
      fr: "Pour les élèves qui se débrouillent à l'oral et qui visent le niveau B2 à l'examen.",
      en: "For students who can hold a conversation and are aiming for B2 in the exam.",
      zh: "适合能够进行日常交流、并以考试B2为目标的学生。"
    },
    facts: {
      fr: [["Niveau de départ", "B1"], ["Durée", "8 semaines"], ["Groupe", "5 personnes maximum"], ["Prix", "399 $ CA"]],
      en: [["Starting level", "B1"], ["Length", "8 weeks"], ["Group", "5 people maximum"], ["Price", "CA$399"]],
      zh: [["入学级别", "B1"], ["时长", "8周"], ["人数", "最多5人"], ["价格", "399加元"]]
    },
    points: {
      fr: ["Les trois tâches de l'oral, avec une méthode pour chacune", "Un cours en groupe et une correction individuelle chaque semaine", "Un examen blanc à la fin"],
      en: ["The three speaking tasks, with a method for each one", "One group class and one individual correction every week", "A mock exam at the end"],
      zh: ["口语考试的三项任务，每项都有对应的方法", "每周一次小组课和一次个人批改", "结课时进行模拟考试"]
    }
  },
  {
    draft: true,
    title: {
      fr: "B2 et plus : gagner en précision pour l'examen",
      en: "B2 and above: get more precise for the exam",
      zh: "B2及以上：为考试提升表达的准确性"
    },
    intro: {
      fr: "Pour les élèves déjà à l'aise, qui veulent des réponses mieux construites à l'oral et à l'écrit.",
      en: "For students who are already comfortable and want better structured answers in speaking and writing.",
      zh: "适合已能自如表达、希望口语和写作更有条理的学生。"
    },
    facts: {
      fr: [["Niveau de départ", "B2"], ["Durée", "6 semaines"], ["Groupe", "5 personnes maximum"], ["Prix", "à définir"]],
      en: [["Starting level", "B2"], ["Length", "6 weeks"], ["Group", "5 people maximum"], ["Price", "to be decided"]],
      zh: [["入学级别", "B2"], ["时长", "6周"], ["人数", "最多5人"], ["价格", "待定"]]
    },
    points: {
      fr: ["Argumenter, nuancer, utiliser un registre formel", "Un cours en groupe et une correction individuelle chaque semaine", "Deux examens blancs"],
      en: ["Build an argument, add nuance, use formal French", "One group class and one individual correction every week", "Two mock exams"],
      zh: ["论证观点、表达细微差别、使用正式语体", "每周一次小组课和一次个人批改", "两次模拟考试"]
    }
  }
];

/* Un avis = { text: { fr, en, zh }, name: 'Prénom', info: { fr, en, zh } } — uniquement de vrais avis, avec l'accord de l'élève */
const AVIS = [];

const PAGES_TXT = {
  fr: {
    navF: 'Formations', navA: 'À propos',
    fTitle: 'Programmes de formation', fSub: 'Des programmes en direct avec moi, pour avancer vers un objectif précis.',
    ask: 'Demander des informations', mail: 'Écris-moi à', subject: 'Formation : ',
    soon: 'Les prochains programmes sont en préparation.', draft: 'Brouillon, visible seulement sur la version d’essai',
    aTitle: 'Bonjour, moi c’est Hicham', aSub: 'Entrepreneur spécialisé dans les langues, entre Paris et Genève',
    bio: ['J’ai commencé en présentiel, en France, en enseignant le français à des personnes immigrées dans un programme de la ville.',
          'Je suis aujourd’hui entrepreneur, spécialisé dans les langues. J’ai accompagné plus de 250 élèves, surtout en ligne, du grand débutant au niveau C2.',
          'Je crée moi-même mes supports de cours. FrenchGo vient de là : des leçons et des exercices pour continuer à pratiquer entre deux cours, et préparer le TCF, le TEF ou le DELF.'],
    write: 'M’écrire', rTitle: 'Ce que disent mes élèves', rEmpty: 'Les avis s’afficheront ici. Ce cadre est visible seulement sur la version d’essai.'
  },
  en: {
    navF: 'Courses', navA: 'About',
    fTitle: 'Training programmes', fSub: 'Live programmes with me, to work towards a specific goal.',
    ask: 'Ask for information', mail: 'Write to me at', subject: 'Course: ',
    soon: 'The next programmes are being prepared.', draft: 'Draft, only visible on the test version',
    aTitle: 'Bonjour, I’m Hicham', aSub: 'Language entrepreneur, based in Paris and Geneva',
    bio: ['I started out teaching French in person, in France, to immigrants in a city programme.',
          'Today I am an entrepreneur specialising in languages. I have taught more than 250 students, mostly online, from complete beginners to C2.',
          'I create my own teaching materials. That is where FrenchGo comes from: lessons and exercises to keep practising between classes and prepare for the TCF, TEF or DELF.'],
    write: 'Write to me', rTitle: 'What my students say', rEmpty: 'Reviews will appear here. This box is only visible on the test version.'
  },
  zh: {
    navF: '培训课程', navA: '关于我',
    fTitle: '培训课程', fSub: '由我直播授课，帮助你实现明确的目标。',
    ask: '咨询详情', mail: '邮件联系：', subject: 'Formation : ',
    soon: '新课程正在准备中。', draft: '草稿，仅在测试版中显示',
    aTitle: 'Bonjour，我是 Hicham', aSub: '语言领域创业者，常驻巴黎和日内瓦',
    bio: ['我最初在法国线下教学，在一个市政项目中为移民教授法语。',
          '如今我是一名专注于语言领域的创业者。我教过250多名学生，主要是在线授课，从零基础到C2。',
          '我自己编写教材。FrenchGo 由此而来：用课程和练习帮助你在课间继续练习，并准备 TCF、TEF 或 DELF 考试。'],
    write: '写邮件给我', rTitle: '学生评价', rEmpty: '评价将显示在这里。此框仅在测试版中显示。'
  }
};

function _ptx() { return PAGES_TXT[lang] || PAGES_TXT.fr; }
function _pl(o) { return (o && (o[lang] || o.fr)) || ''; }
function _isLiveSite() { return /(^|\.)frenchgoprep\.com$|^francaisgo\.netlify\.app$/.test(location.hostname); }
function _formationsVisibles() { return FORMATIONS.filter(f => !f.draft || !_isLiveSite()); }

/* Passer à true pour publier la page « À propos » sur frenchgoprep.com */
const ABOUT_EN_LIGNE = true;
function _showAbout() { return !isStandaloneApp() && (ABOUT_EN_LIGNE || !_isLiveSite()); }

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
  box.innerHTML = '<div class="pg-about"><img src="/art/hicham.webp" width="400" height="400" alt="Hicham" class="pg-photo">'
    + '<div><h1 class="pg-title">' + x.aTitle + '</h1><p class="pg-sub">' + x.aSub + '</p></div></div>'
    + '<div class="card pg-bio">' + x.bio.map(p => '<p>' + p + '</p>').join('') + _mailBtn(x.write)
    + '<p class="pg-mail">' + x.mail + ' ' + CONTACT_EMAIL + '</p></div>' + avis;
}

/* Libellés du menu (ordinateur seulement : rien sur téléphone ni dans l'application) */
function updatePagesNav() {
  const x = _ptx(), show = _showFormations();
  const set = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  set('nav-lbl-formations', x.navF); set('nav-lbl-about', x.navA);
  const nf = document.getElementById('nav-formations');
  if (nf) nf.hidden = !show;
  const na = document.getElementById('nav-about');
  if (na) na.hidden = !_showAbout();
}
