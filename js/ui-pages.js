/* ═══════════════════════════════════════════════════════════════
   js/ui-pages.js — Onglets « Formations » et « À propos »
   Les offres sont dans js/formations.js ; les avis, dans la liste ci-dessous.
═══════════════════════════════════════════════════════════════ */

const CONTACT_EMAIL = 'frenchgo@teachers.org';

/* Un avis = { text: { fr, en, zh }, name: 'Prénom', info: { fr, en, zh } } — uniquement de vrais avis, avec l'accord de l'élève */
const AVIS = [];

const PAGES_TXT = {
  fr: {
    navF: 'Formations', navA: 'À propos',
    cT: 'Cours en direct avec Hicham', cP: 'Un vrai prof, en visio, en petit groupe. Premier appel gratuit.', cB: 'Voir les formations', cA: 'Qui est Hicham ?',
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
    cT: 'Live classes with Hicham', cP: 'A real teacher, by video call, in small groups. The first call is free.', cB: 'See the courses', cA: 'Who is Hicham?',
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
    cT: 'Hicham 直播课', cP: '真人老师，视频小班课。首次通话免费。', cB: '查看课程', cA: 'Hicham 是谁？',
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

/* Carte de l'accueil pour téléphone : jamais dans l'application installée,
   ni sur francaisgo.netlify.app (l'adresse qu'ouvre l'application Google Play) */
function _showCarte() { return _showFormations() && location.hostname !== 'francaisgo.netlify.app'; }
function renderCarteCours() {
  const box = document.getElementById('home-cours');
  if (!box) return;
  if (!_showCarte()) { box.innerHTML = ''; return; }
  const x = _ptx();
  box.innerHTML = '<div class="hc"><img src="/art/hicham.webp" width="400" height="400" alt="">'
    + '<div class="hc-txt"><h2>' + x.cT + '</h2><p>' + x.cP + '</p></div>'
    + '<button type="button" class="hc-go" onclick="showTab(\'formations\')">' + x.cB + '</button>'
    + (_showAbout() ? '<button type="button" class="hc-who" onclick="showTab(\'about\')">' + x.cA + '</button>' : '') + '</div>';
}

function _mailBtn(label, subject) {
  return '<a class="pg-btn" href="mailto:' + CONTACT_EMAIL + (subject ? '?subject=' + encodeURIComponent(subject) : '') + '">' + _esc(label) + '</a>';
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
  renderCarteCours();
}
