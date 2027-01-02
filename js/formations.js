/* ═══════════════════════════════════════════════════════════════
   js/formations.js — Les offres de formation (textes, prix, affichage)
   draft: true = visible seulement sur les versions d'essai
═══════════════════════════════════════════════════════════════ */

const FORMATIONS = [
  {
    id: 'a2', draft: false, weeks: 10, price: 449,
    from: 'A2', to: 'B1',
    choice: { fr: 'Je comprends, mais je bloque quand je dois parler', en: 'I understand, but I freeze when I have to speak', zh: '我听得懂，但一开口就卡住' },
    title: { fr: 'Ose parler', en: 'Find your voice', zh: '敢于开口' },
    promise: { fr: 'Passe des mots isolés à de vraies phrases, sans traduire dans ta tête.', en: 'Go from single words to real sentences, without translating in your head.', zh: '从零散的单词到完整的句子，不再在脑中逐字翻译。' },
    question: 'Qu’est-ce que tu as fait le week-end dernier ?',
    before: 'Euh… samedi je… manger avec mon ami. C’est bien.',
    after: 'Samedi, j’ai mangé avec un ami dans un petit restaurant. Il faisait beau, alors on s’est promenés après.',
    gain: { fr: 'Le passé, des détails et un lien entre les idées.', en: 'Past tense, details and a link between ideas.', zh: '过去时、细节，以及想法之间的衔接。' },
    plan: {
      fr: [['Semaines 1 et 2', 'Parler de toi et de ton quotidien, sans texte'], ['Semaines 3 à 5', 'Raconter au passé : ce que tu as fait, comment c’était'], ['Semaines 6 et 7', 'Décrire, comparer et poser des questions'], ['Semaines 8 et 9', 'Donner ton avis et l’expliquer'], ['Semaine 10', 'Bilan : on compare ta voix avec celle du premier jour']],
      en: [['Weeks 1 and 2', 'Talk about yourself and your daily life, without notes'], ['Weeks 3 to 5', 'Tell a story in the past: what you did, what it was like'], ['Weeks 6 and 7', 'Describe, compare and ask questions'], ['Weeks 8 and 9', 'Give your opinion and explain it'], ['Week 10', 'Review: we compare your voice with day one']],
      zh: [['第1至2周', '不看稿，介绍自己和日常生活'], ['第3至5周', '用过去时讲故事：做了什么、感觉如何'], ['第6至7周', '描述、比较和提问'], ['第8至9周', '表达并解释你的观点'], ['第10周', '总结：对比第一天和现在的录音']]
    },
    gets: {
      fr: ['10 cours en visio avec Hicham, en direct, à 5 maximum', '10 corrections personnelles de ta voix', 'Un enregistrement au début et à la fin pour mesurer tes progrès', 'Les fiches et exercices de chaque semaine'],
      en: ['10 live video classes with Hicham, 5 people maximum', '10 personal corrections of your speaking', 'A recording at the start and at the end to measure your progress', 'Worksheets and exercises every week'],
      zh: ['10次 Hicham 真人视频直播课，每班最多5人', '10次个人口语点评', '开课和结课各录音一次，衡量你的进步', '每周讲义和练习']
    }
  },
  {
    id: 'b1', draft: false, weeks: 8, price: 399, launch: true,
    from: 'B1', to: 'B2',
    choice: { fr: 'Je me débrouille, mais j’ai le TCF Canada à passer', en: 'I get by, but I have the TCF Canada to take', zh: '我能应付日常交流，但要参加 TCF Canada' },
    title: { fr: 'Objectif B2 à l’oral', en: 'Aim for B2 in speaking', zh: '口语目标 B2' },
    promise: { fr: 'L’oral du TCF Canada dure 12 minutes. Arrive avec une méthode pour chacune des trois tâches.', en: 'The TCF Canada speaking test lasts 12 minutes. Walk in with a method for each of the three tasks.', zh: 'TCF Canada 口语考试只有12分钟。带着三项任务各自的方法走进考场。' },
    question: 'Faut-il interdire le téléphone à l’école ?',
    before: 'Je pense que oui, parce que les élèves regardent toujours le téléphone et c’est pas bien.',
    after: 'À mon sens, il vaudrait mieux l’interdire en classe. Certes, c’est un outil utile, mais il détourne l’attention des élèves. Prenons l’exemple d’un cours de maths…',
    gain: { fr: 'Une position nuancée, une concession et un exemple.', en: 'A nuanced position, a concession and an example.', zh: '有分寸的立场、让步和例子。' },
    plan: {
      fr: [['Semaine 1', 'Diagnostic de ton oral et tâche 1 : te présenter sans réciter'], ['Semaines 2 et 3', 'Tâche 2 : poser les bonnes questions et relancer'], ['Semaines 4 à 6', 'Tâche 3 : construire ton avis en 4 temps, même sans idée au départ'], ['Semaine 7', 'Les trois tâches à la suite, au chronomètre'], ['Semaine 8', 'Examen blanc complet et plan de travail jusqu’au jour J']],
      en: [['Week 1', 'Speaking diagnosis and task 1: introduce yourself without reciting'], ['Weeks 2 and 3', 'Task 2: ask the right questions and keep the exchange going'], ['Weeks 4 to 6', 'Task 3: build your opinion in 4 steps, even when you have no ideas'], ['Week 7', 'All three tasks in a row, against the clock'], ['Week 8', 'Full mock exam and a study plan until test day']],
      zh: [['第1周', '口语诊断和任务一：自然地自我介绍，不背稿'], ['第2至3周', '任务二：提出合适的问题并推动对话'], ['第4至6周', '任务三：用四步法构建观点，没有思路也能说'], ['第7周', '三项任务连续计时练习'], ['第8周', '完整模拟考试，以及考前学习计划']]
    },
    gets: {
      fr: ['8 cours en visio avec Hicham, en direct, à 5 maximum', '8 corrections personnelles de ton oral', 'Un examen blanc en conditions réelles', 'La méthode en 4 temps pour la tâche 3', 'Les fiches et sujets d’entraînement'],
      en: ['8 live video classes with Hicham, 5 people maximum', '8 personal corrections of your speaking', 'A mock exam in real conditions', 'The 4-step method for task 3', 'Worksheets and practice topics'],
      zh: ['8次 Hicham 真人视频直播课，每班最多5人', '8次个人口语点评', '一次全真模拟考试', '任务三的四步法', '讲义和练习题目']
    }
  },
  {
    id: 'b2', draft: false, weeks: 6, price: 399,
    from: 'B2', to: 'C1',
    choice: { fr: 'Je parle bien, mais je veux un meilleur score', en: 'I speak well, but I want a higher score', zh: '我说得不错，但想要更高的分数' },
    title: { fr: 'Gagne en précision', en: 'Sharpen your French', zh: '精准表达' },
    promise: { fr: 'Tu es déjà à l’aise. On travaille ce qui sépare une bonne réponse d’une réponse remarquée.', en: 'You are already comfortable. We work on what separates a good answer from one that stands out.', zh: '你已经能自如表达。我们专注于让“不错”的回答变得出色。' },
    question: 'Le télétravail est-il un progrès ?',
    before: 'Oui, c’est un progrès parce qu’on gagne du temps, mais il y a aussi des inconvénients comme la solitude.',
    after: 'Le télétravail constitue sans doute un progrès, à condition qu’il reste un choix. Encore faut-il que le temps gagné ne se paie pas par l’isolement.',
    gain: { fr: 'Une thèse claire, des structures variées et un registre tenu.', en: 'A clear thesis, varied structures and a consistent register.', zh: '清晰的论点、多样的句式和一致的语体。' },
    plan: {
      fr: [['Semaine 1', 'Premier examen blanc et liste de tes erreurs qui reviennent'], ['Semaines 2 et 3', 'Oral : nuancer, réfuter et improviser'], ['Semaines 4 et 5', 'Écrit : structure, reformulation et registre formel'], ['Semaine 6', 'Deuxième examen blanc, comparé au premier']],
      en: [['Week 1', 'First mock exam and a list of your recurring mistakes'], ['Weeks 2 and 3', 'Speaking: add nuance, counter an argument, improvise'], ['Weeks 4 and 5', 'Writing: structure, rephrasing and formal register'], ['Week 6', 'Second mock exam, compared with the first']],
      zh: [['第1周', '第一次模拟考试，列出你反复出现的错误'], ['第2至3周', '口语：细化观点、反驳和即兴表达'], ['第4至5周', '写作：结构、改写和正式语体'], ['第6周', '第二次模拟考试，并与第一次对比']]
    },
    gets: {
      fr: ['6 cours en visio avec Hicham, en direct, à 5 maximum', '6 corrections personnelles, à l’oral ou à l’écrit', 'Deux examens blancs, au début et à la fin', 'Ta liste d’erreurs personnelle à corriger'],
      en: ['6 live video classes with Hicham, 5 people maximum', '6 personal corrections, speaking or writing', 'Two mock exams, at the start and at the end', 'Your personal list of mistakes to fix'],
      zh: ['6次 Hicham 真人视频直播课，每班最多5人', '6次个人批改，口语或写作', '开课和结课各一次模拟考试', '你的个人错误清单']
    }
  }
];

const OFFRES_TXT = {
  fr: {
    h1: 'Parle français en direct avec un vrai prof', sub: 'Hicham te fait cours en visio, en groupe de 5 maximum, et te corrige lui-même chaque semaine. Pas de prof virtuel, pas de vidéos enregistrées.',
    pick: 'Où en es-tu aujourd’hui ?', draft: 'Brouillon, visible seulement sur la version d’essai',
    same: 'La même question, avant et après', q: 'Question', before: 'Avant', after: 'Ce qu’on vise', gain: 'Ce qui change :', ex: 'Exemple pour illustrer le travail.',
    plan: 'Ton programme', gets: 'Ce qui est compris', weeks: n => n + ' semaines', per: p => 'soit ' + p + ' $ CA par semaine', price: p => p + ' $ CA', launch: 'Prix du premier groupe',
    cta: 'Réserver mon appel gratuit', ctaNote: 'Choisis ton créneau : 20 minutes en visio pour vérifier ton niveau et voir si ce groupe est fait pour toi. Aucun paiement à cette étape.',
    stepsT: 'Comment ça se passe', steps: [['Tu choisis un créneau', 'Les heures s’affichent dans ton fuseau horaire. La page de réservation est en anglais.'], ['On se parle 20 minutes', 'Je t’écoute, je te dis ton niveau et je te conseille, même si ce n’est pas ce programme.'], ['Ton groupe démarre', 'Dès 3 inscrits. On choisit l’horaire ensemble.']],
    faqT: 'Questions fréquentes', faq: [['C’est avec une vraie personne ?', 'Oui. Je suis Hicham, et c’est moi qui donne chaque cours, en visio et en direct. Tu me vois, tu me parles et je te réponds. Les corrections aussi, c’est moi qui les fais.'], ['Est-ce que tu garantis mon score ?', 'Non. Personne ne peut le promettre honnêtement. Je te garantis une méthode, des corrections personnelles et un avis franc sur ton niveau.'], ['Et si je ne connais pas mon niveau ?', 'Choisis la phrase qui te ressemble le plus. On vérifie ensemble pendant l’appel.'], ['Et si ça ne me convient pas ?', 'Dis-le-moi dans les 48 heures après le premier cours et je te rembourse en entier.'], ['Je travaille, quels sont les horaires ?', 'Un seul cours en direct par semaine, fixé avec le groupe selon les fuseaux horaires.']],
    or: 'Ou écris directement à'
  },
  en: {
    h1: 'Speak French live with a real teacher', sub: 'Hicham teaches you by video call, in groups of 5 maximum, and corrects you himself every week. No virtual tutor, no pre-recorded videos.',
    pick: 'Where are you today?', draft: 'Draft, only visible on the test version',
    same: 'The same question, before and after', q: 'Question', before: 'Before', after: 'What we aim for', gain: 'What changes:', ex: 'Example to illustrate the work.',
    plan: 'Your programme', gets: 'What’s included', weeks: n => n + ' weeks', per: p => 'that’s CA$' + p + ' a week', price: p => 'CA$' + p, launch: 'First group price',
    cta: 'Book my free call', ctaNote: 'Pick a time: a 20-minute video call to check your level and see if this group is right for you. No payment at this stage.',
    stepsT: 'How it works', steps: [['You pick a time', 'Times are shown in your own time zone. You get the video link by email.'], ['We talk for 20 minutes', 'I listen, tell you your level and give you advice, even if it isn’t this programme.'], ['Your group starts', 'As soon as 3 people have joined. We choose the time together.']],
    faqT: 'Common questions', faq: [['Is it with a real person?', 'Yes. I’m Hicham, and I teach every class myself, live by video call. You see me, you talk to me and I answer you. I also do the corrections myself.'], ['Do you guarantee my score?', 'No. Nobody can honestly promise that. I guarantee a method, personal corrections and a frank opinion on your level.'], ['What if I don’t know my level?', 'Choose the sentence that sounds most like you. We check together during the call.'], ['What if it isn’t right for me?', 'Tell me within 48 hours of the first class and I refund you in full.'], ['I work. What are the class times?', 'Just one live class a week, set with the group to fit everyone’s time zone.']],
    or: 'Or write directly to'
  },
  zh: {
    h1: '跟真人老师实时说法语', sub: 'Hicham 通过视频通话亲自授课，每班最多5人，并每周亲自为你纠错。没有虚拟老师，也不是录播视频。',
    pick: '你现在处于哪个阶段？', draft: '草稿，仅在测试版中显示',
    same: '同一个问题，前后对比', q: '问题', before: '之前', after: '我们的目标', gain: '变化：', ex: '示例仅用于说明训练内容。',
    plan: '课程安排', gets: '包含内容', weeks: n => n + '周', per: p => '每周约' + p + '加元', price: p => p + '加元', launch: '首期班价格',
    cta: '预约免费通话', ctaNote: '选择时间：20分钟视频通话，确认你的级别，看看这个班是否适合你。此阶段无需付款。',
    stepsT: '报名流程', steps: [['选择时间', '时间按你所在的时区显示。预约页面为英文。'], ['通话20分钟', '我会听你说，告诉你的级别并给出建议，即使不是这门课程。'], ['开班', '满3人即开班，上课时间一起商定。']],
    faqT: '常见问题', faq: [['是真人授课吗？', '是的。我是 Hicham，每节课都由我本人通过视频通话实时授课。你能看到我、跟我交流，我会当场回答你。点评也由我亲自完成。'], ['你能保证我的分数吗？', '不能。没有人能诚实地做出这种承诺。我保证提供方法、个人点评和对你水平的坦率评价。'], ['不知道自己的级别怎么办？', '选择最符合你情况的一句话，我们会在通话中一起确认。'], ['如果不适合我怎么办？', '第一次课后48小时内告诉我，我会全额退款。'], ['我要上班，课程时间是什么？', '每周只有一次直播课，时间由全班根据时区商定。']],
    or: '或直接发邮件至'
  }
};

/* Page de réservation (Systeme.io, reliée à l'agenda) : les heures s'affichent dans le fuseau du visiteur */
const CALL_URL = 'https://frenchgo.systeme.io/free-call';

var _offre = '';

function pickOffre(id) {
  _offre = id;
  renderFormations();
  const b = document.getElementById('of-tab-' + id);
  if (b) b.focus({ preventScroll: true });
}

/* Flèches gauche/droite entre les choix, comme tout groupe d'onglets */
function _ofKey(e) {
  const ids = _formationsVisibles().map(f => f.id);
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!d || ids.length < 2) return;
  e.preventDefault();
  pickOffre(ids[(ids.indexOf(_offre) + d + ids.length) % ids.length]);
}

function renderFormations() {
  const box = document.getElementById('formations-body');
  if (!box) return;
  const x = OFFRES_TXT[lang] || OFFRES_TXT.fr;
  const list = _showFormations() ? _formationsVisibles() : [];
  if (!list.length) { box.innerHTML = '<div class="card"><p>' + _ptx().soon + '</p></div>'; return; }
  const f = list.find(o => o.id === _offre) || list.find(o => o.id === 'b1') || list[0];
  _offre = f.id;

  const tabs = list.length < 2 ? '' : '<h2 class="of-pick" id="of-pick">' + x.pick + '</h2>'
    + '<div class="of-tabs" role="tablist" aria-labelledby="of-pick" onkeydown="_ofKey(event)">' + list.map(o =>
      '<button type="button" role="tab" id="of-tab-' + o.id + '" class="of-tab of-' + o.id + '" aria-selected="' + (o === f) + '" aria-controls="of-panel"' + (o === f ? '' : ' tabindex="-1"') + ' onclick="pickOffre(\'' + o.id + '\')">'
      + '<span class="of-lv">' + o.from + '</span><span class="of-say">' + _pl(o.choice) + '</span></button>').join('') + '</div>';

  box.innerHTML = '<div class="of-hero"><div><h1>' + x.h1 + '</h1><p>' + x.sub + '</p></div>'
    + '<img src="/art/hicham.webp" width="400" height="400" alt="Hicham"></div>' + tabs
    + '<div class="of-panel of-' + f.id + '" id="of-panel"' + (tabs ? ' role="tabpanel" aria-labelledby="of-tab-' + f.id + '"' : '') + '>'
    + '<div class="of-top">' + (f.draft ? '<p class="pg-draft">' + x.draft + '</p>' : '')
    + '<p class="of-route"><b>' + f.from + '</b><i aria-hidden="true"></i><b>' + f.to + '</b><span>' + x.weeks(f.weeks) + '</span></p>'
    + '<h2>' + _pl(f.title) + '</h2><p class="of-promise">' + _pl(f.promise) + '</p></div>'
    + '<section class="of-demo"><h3>' + x.same + '</h3><p class="of-q" lang="fr">' + f.question + '</p>'
    + '<div class="of-talk"><figure class="of-avant"><figcaption>' + x.before + '</figcaption><blockquote lang="fr">' + f.before + '</blockquote></figure>'
    + '<figure class="of-apres"><figcaption>' + x.after + '</figcaption><blockquote lang="fr">' + f.after + '</blockquote></figure></div>'
    + '<p class="of-gain"><strong>' + x.gain + '</strong> ' + _pl(f.gain) + ' <span>' + x.ex + '</span></p></section>'
    + '<div class="of-cols"><section><h3>' + x.plan + '</h3><ol class="of-plan">' + _pl(f.plan).map(p => '<li><b>' + p[0] + '</b><span>' + p[1] + '</span></li>').join('') + '</ol></section>'
    + '<aside class="of-buy"><h3>' + x.gets + '</h3><ul>' + _pl(f.gets).map(g => '<li>' + g + '</li>').join('') + '</ul>'
    + '<p class="of-price">' + (f.launch ? '<em>' + x.launch + '</em>' : '') + '<strong>' + x.price(f.price) + '</strong><span>' + x.per(Math.round(f.price / f.weeks)) + '</span></p>'
    + '<a class="of-cta" href="' + CALL_URL + '" target="_blank" rel="noopener">' + x.cta + '</a><p class="of-note">' + x.ctaNote + '</p></aside></div></div>'
    + '<section class="of-steps"><h2>' + x.stepsT + '</h2><ol>' + x.steps.map(s => '<li><b>' + s[0] + '</b><span>' + s[1] + '</span></li>').join('') + '</ol></section>'
    + '<section class="of-faq"><h2>' + x.faqT + '</h2>' + x.faq.map(q => '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>').join('')
    + '<p class="pg-mail">' + x.or + ' ' + CONTACT_EMAIL + '</p></section>';
}
