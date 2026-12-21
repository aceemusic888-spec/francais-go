/* FrenchGo · visual learning supplements. Existing lesson and quiz data stay unchanged. */
(function () {
  'use strict';
  const base = '/art/';
  const text = {
    fr: { gallery:'Le vocabulaire en images', listen:'Touchez une carte pour écouter le mot.', hide:'Masquer les mots', show:'Afficher les mots', reveal:'Révéler la carte', diagram:'Comprendre en un regard', timeline:'Le temps en images', past:'Passé', now:'Présent', future:'Futur', scene:'En situation', family:'Les générations', numbers:'Compter en images', clock:"Lire l’heure" },
    en: { gallery:'Vocabulary in pictures', listen:'Tap a card to hear the French word.', hide:'Hide words', show:'Show words', reveal:'Reveal card', diagram:'Understand at a glance', timeline:'Visual timeline', past:'Past', now:'Present', future:'Future', scene:'In context', family:'Generations', numbers:'Count in pictures', clock:'Tell the time' },
    zh: { gallery:'看图学词汇', listen:'点击卡片，听法语发音。', hide:'隐藏单词', show:'显示单词', reveal:'显示卡片', diagram:'一图读懂', timeline:'时间轴', past:'过去', now:'现在', future:'将来', scene:'情景学习', family:'家庭关系', numbers:'看图学计数', clock:'看图学时间' }
  };
  const make = (name,cls,value) => {const e=document.createElement(name); if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e;};
  const dictionaries = {
    food:['une pomme','une banane','une orange','une fraise','un citron','une carotte','une tomate','une pomme de terre','le pain','le fromage','le poisson','le café'],
    clothes:['un t-shirt','une chemise','un pantalon','une robe','une jupe','un pull','un manteau','des chaussures','des chaussettes','un chapeau','une veste','un jean'],
    animals:['le chien','le chat','le lapin','le poisson',"l’oiseau",'la vache','le cochon','le mouton','le cheval','le lion',"l’éléphant",'la girafe'],
    places:['le salon','la cuisine','la chambre','la salle de bains','la médecin','le professeur','la cuisinière','le pompier','le métro','le bus','le train','le vélo'],
    feelings:['heureuse','triste','en colère','fatigué','le printemps',"l’été","l’automne","l’hiver",'le football','le tennis','la natation','le cyclisme'],
    body:["l’œil",'le nez',"l’oreille",'la main','le pied','le bras','la tête','le dos','dans','sur','sous','à côté de']
  };
  const all = key => dictionaries[key].map((_,i)=>i);
  const galleryMap = {
    14:[['food',all('food')]], 15:[['clothes',all('clothes')]], 25:[['animals',all('animals')]],
    16:[['places',[8,9,10,11]]], 17:[['body',[0,1,2,3,4,5,6,7]]],
    18:[['feelings',[0,1,2,3]]], 19:[['feelings',[4,5,6,7]]],
    23:[['places',[0,1,2,3]],['body',[8,9,10,11]]],
    24:[['places',[4,5,6,7]]], 26:[['feelings',[8,9,10,11]]],
    28:[['food',[8,9,10,11]]], 31:[['clothes',[1,3,7,10]]],
    67:[['body',[8,9,10,11]]]
  };
  const colors = [['rouge','#B83D35'],['bleu','#2E65A2'],['vert','#467A51'],['jaune','#F4D255'],['orange','#ED9237'],['blanc','#FFFFFF'],['noir','#272827'],['gris','#93969A'],['rose','#DC8FAE'],['violet','#7A5198'],['marron','#865533']];
  const section=(title,extra)=>{const s=make('section','fg-learning-visual '+(extra||''));s.appendChild(make('h3','fg-visual-title',title));return s;};
  function voiceCard(word,art,strings,player){
    const button=make('button','fg-picture-word');button.type='button';button.setAttribute('aria-label',word);
    const label=make('span','fg-picture-caption',word);
    button.append(art,label,make('span','fg-picture-sound','♪'));
    button._word=word;button._label=label;
    button.addEventListener('click',()=>{label.textContent=word;button.setAttribute('aria-label',word);player(word,button);});
    return button;
  }
  function gallery(groups,strings,player,swatches){
    const wrap=section(strings.gallery,'fg-gallery');
    const header=make('div','fg-gallery-tools');header.appendChild(make('p','',strings.listen));
    const toggle=make('button','fg-visual-toggle',strings.hide);toggle.type='button';toggle.setAttribute('aria-pressed','false');header.appendChild(toggle);wrap.appendChild(header);
    const grid=make('div','fg-picture-grid'); const cards=[];
    for (const [key,indexes] of groups||[]) for (const i of indexes) {
      const art=make('span','fg-vocab-art');
      art.style.backgroundImage='url("'+base+'vocab-'+key+'.webp")';
      art.style.backgroundPosition=((i%4)*100/3)+'% '+Math.floor(i/4)*50+'%';
      art.setAttribute('aria-hidden','true');
      cards.push(voiceCard(dictionaries[key][i],art,strings,player));
    }
    for (const [word,color] of swatches||[]) {
      const art=make('span','fg-color-art');art.style.backgroundColor=color;art.setAttribute('aria-hidden','true');
      cards.push(voiceCard(word,art,strings,player));
    }
    cards.forEach(card=>grid.appendChild(card));wrap.appendChild(grid);
    let hidden=false;
    toggle.addEventListener('click',()=>{hidden=!hidden;toggle.textContent=hidden?strings.show:strings.hide;toggle.setAttribute('aria-pressed',String(hidden));cards.forEach((card,i)=>{card._label.textContent=hidden?'?':card._word;card.setAttribute('aria-label',hidden?strings.reveal+' '+(i+1):card._word);});});
    return wrap;
  }
  function imageScene(strings,art,phrase,prompt,player) {
    const wrap=section(strings.scene,'fg-context-visual');
    const row=make('div','fg-context-row');
    const picture=make('div','fg-context-art');
    if(art.includes(':')) {
      const [key,raw]=art.split(':');const i=Number(raw);picture.classList.add('fg-vocab-art');
      picture.style.backgroundImage='url("'+base+'vocab-'+key+'.webp")';
      picture.style.backgroundPosition=((i%4)*100/3)+'% '+Math.floor(i/4)*50+'%';
    } else { picture.classList.add('fg-art',art); }
    picture.setAttribute('aria-hidden','true');
    const body=make('div','fg-context-body');
    const b=make('button','fg-context-phrase',phrase);b.type='button';b.addEventListener('click',()=>player(phrase,b));b.appendChild(make('span','fg-context-play','♪'));
    body.append(b,make('p','',prompt));row.append(picture,body);wrap.appendChild(row);return wrap;
  }
  const scenes = {
    0:['fg-art-speak','Bonjour ! Enchanté de faire votre connaissance.','Une première rencontre : saluer, se présenter, prendre congé.'],
    7:['fg-art-family','J’aime cuisiner, mais je préfère lire.','Aimer + nom ou infinitif ; préférer pour comparer deux goûts.'],
    13:['fg-art-train','À quelle heure part le train ?','Mot interrogatif + verbe + sujet.'],
    27:['places:4','Bonjour docteur, j’ai mal à la tête.','Décrire un symptôme : avoir mal à + partie du corps.'],
    28:['fg-art-speak','Je voudrais le plat du jour, s’il vous plaît.','Commander poliment : je voudrais + nom.'],
    30:['fg-art-office','Je me permets de vous contacter au sujet de notre rendez-vous.','Dans un message professionnel, préciser l’objet de la demande.'],
    34:['fg-art-bakery','Je voudrais une baguette, s’il vous plaît.','Une formule de politesse dans un commerce français.'],
    40:['fg-art-exam','Je souhaite m’installer au Québec.','Parler de son projet de vie au Canada.'],
    58:['places:4','Je voudrais prendre rendez-vous avec un médecin généraliste.','Un exemple de vocabulaire de la santé.'],
    55:['fg-art-exam','Je prépare mon dossier de résidence permanente.','Exprimer son projet administratif avec des mots précis.'],
    77:['fg-art-office','Pourrions-nous faire le point sur le projet ?','Proposer une réunion avec une formule professionnelle.'],
    78:['fg-art-speak','On se retrouve au café ?','Exemple de registre familier, dans une conversation entre amis.']
  };
  // Each line of a pattern uses short labeled visual tokens. Tags are pedagogical, not decorative.
  const patterns = {
    5:[['Je|sujet','parl|radical','e|terminaison'],['Nous|sujet','parl|radical','ons|terminaison']],
    9:[['Je|sujet','vais|aller au présent','partir|infinitif']],
    10:[['Je|sujet','parler|infinitif','ai|terminaison'],['Nous|sujet','parler|infinitif','ons|terminaison']],
    11:[['un livre|indéfini','→','le livre|défini'],['une table|indéfini','→','la table|défini'],['des livres|indéfini','→','les livres|défini']],
    12:[['Je|sujet','ne|négation','parle|verbe','pas|négation']],
    20:[['Tu parles.|indicatif','→','Parle !|impératif'],['Vous écoutez.|indicatif','→','Écoutez !|impératif']],
    21:[['Je vois|verbe','Marie.|COD','→','Je la vois.|pronom COD'],['Je parle|verbe','à Marie.|COI','→','Je lui parle.|pronom COI']],
    22:[['Paul|sujet','est plus grand|comparatif','que Léa.|comparaison'],['Léa|sujet','est aussi rapide|égalité','que Paul.|comparaison']],
    29:[['J’ai besoin de|demande','quelque chose|produit','pour la toux.|symptôme'],['Est-ce que|question','c’est sur ordonnance ?|information']],
    41:[['le tri sélectif|geste','→','le recyclage|processus','→','moins de déchets|objectif']],
    59:[['Lire ou écouter|comprendre','→','Repérer les indices|analyser','→','Répondre|vérifier']],
    85:[['Le magasin ferme à 18 h.|texte','→','À quelle heure ferme-t-il ?|question','→','À 18 h.|réponse']],
    42:[['Bien que|concession','ce soit difficile,|subjonctif','je persévère.|principale']],
    43:[['Salut !|familier','Bonjour !|courant','Je vous salue.|soutenu']],
    45:[['Il faut|nécessité','que|liaison','tu viennes.|subjonctif']],
    46:[['Si j’avais le temps,|imparfait','→','je voyagerais.|conditionnel']],
    47:[['« Je suis prêt. »|direct','→','Il dit qu’il est prêt.|indirect']],
    48:[['La femme|antécédent','qui|sujet','parle.'],['Le livre|antécédent','que|COD','je lis.'],['Le sujet|antécédent','dont|de + nom','je parle.']],
    49:[['Il dit|présent','qu’il est prêt.|présent'],['Il a dit|passé','qu’il était prêt.|imparfait']],
    50:[['Le chef|sujet','prépare|verbe','le repas.|COD'],['Le repas|sujet','est préparé|être + participe','par le chef.|agent']],
    51:[['Nous marchons|action','en discutant.|gérondif']],
    53:[['T’as pigé ?|familier','Tu as compris ?|courant','Avez-vous saisi ?|soutenu']],
    57:[['Je suis favorable.|thèse','→','En effet…|argument','→','Par exemple…|exemple']],
    61:[['un chat|masculin','noir|adjectif'],['une robe|féminin','noire|adjectif']],
    62:[['Je|sujet','me|pronom réfléchi','lève.|verbe'],['Nous|sujet','nous|pronom réfléchi','levons.|verbe']],
    63:[['lent|adjectif','→','lente|féminin','+','ment|suffixe'],['Elle parle|verbe','lentement.|adverbe']],
    64:[['Je peux|capacité','parler.|infinitif'],['Je veux|volonté','parler.|infinitif'],['Je dois|obligation','parler.|infinitif']],
    65:[['parl-|radical','+','-e / -es / -e|singulier'],['parl-|radical','+','-ons / -ez / -ent|pluriel']],
    66:[['un chat|masculin singulier','noir'],['une robe|féminin singulier','noire'],['des chats|masculin pluriel','noirs'],['des robes|féminin pluriel','noires']],
    68:[['Il est patient.|idée','De plus,|addition','il est attentif.'],['Il est malade.|idée','Pourtant,|opposition','il travaille.']],
    69:[['Il pleut.|cause','Donc,|conséquence','je prends un parapluie.|résultat']],
    70:[['Je suis heureux|sentiment','que|liaison','tu sois venu.|subjonctif passé']],
    72:[['Je','ne','vois','personne.|négation'],['Je','ne','mange','plus.|négation']],
    73:[['Si j’ai le temps,|présent','→','je viendrai.|futur'],['Si j’avais le temps,|imparfait','→','je viendrais.|conditionnel'],['Si j’avais eu le temps,|plus-que-parfait','→','je serais venu.|conditionnel passé']],
    74:[['Il court|réalité','comme le vent.|comparaison'],['Cet homme|réalité','est un lion.|métaphore']],
    79:[['Le sujet|antécédent','auquel|à + lequel','je pense.'],['La raison|antécédent','pour laquelle|préposition','je suis venu.']],
    80:[['Je souhaite|volonté','que|liaison','vous réussissiez.|subjonctif']],
    38:[['Lire la consigne|objectif','→','Faire un plan|structure','→','Rédiger|texte','→','Relire|correction']],
    39:[['Présenter son point de vue','→','Donner un argument','→','Illustrer par un exemple','→','Conclure']],
    81:[['Bonjour…|salutation','→','J’écris pour…|objet','→','Merci…|conclusion']],
    82:[['Titre|sujet','→','Introduction|contexte','→','Développement|exemples','→','Conclusion|bilan']],
    83:[['Question|problématique','→','Je pense que…|thèse','→','En effet…|argument','→','Ainsi…|conclusion']],
    84:[['Se présenter','Poser des questions','Argumenter']],
    36:[['Écouter|idée générale','→','Repérer|mots clés','→','Choisir|réponse']],
    37:[['Survoler le texte','→','Lire la question','→','Chercher un indice','→','Vérifier']],
    44:[['Lire la question','→','Repérer les indices','→','Éliminer les distracteurs','→','Choisir']],
    35:[['Compréhension orale','Compréhension écrite'],['Expression orale','Expression écrite']],
    56:[['Les|mot','amis|mot','→','les‿amis|liaison [z]']],
    75:[['ch|graphie','→','chat|exemple'],['ou|graphie','→','vous|exemple'],['eau|graphie','→','bateau|exemple']],
    32:[['Poser un lapin|expression','→','Ne pas venir au rendez-vous.|sens']],
    33:[['Actually|anglais','→','En fait|français'],['Actuellement|français','→','Currently|anglais']],
    71:[['Avoir le cafard|expression','→','Être triste.|sens']],
    76:[['Donner un coup de main|expression','→','Aider quelqu’un.|sens']]
  };
  function pattern(strings,lines) {
    const wrap=section(strings.diagram,'fg-pattern');
    lines.forEach(line=>{
      const r=make('div','fg-pattern-row');
      line.forEach((raw,i)=>{
        if(raw==='→'||raw==='+'){r.appendChild(make('span','fg-pattern-arrow',raw));return;}
        const [word,note]=raw.split('|');const cell=make('div','fg-pattern-token fg-token-'+(i%4));cell.appendChild(make('strong','',word));if(note)cell.appendChild(make('small','',note));r.appendChild(cell);
      });wrap.appendChild(r);
    });return wrap;
  }
  const timelines={
    6:{events:[[16,"Hier","J’ai appelé.",'point']],caption:"Une action achevée dans le passé."},
    8:{events:[[12,"Avant","Je jouais au tennis.",'period']],caption:"Une habitude ou une situation dans le passé."},
    9:{events:[[76,"Dans un instant","Je vais partir.",'point']],caption:"Un projet ou un événement à venir."},
    10:{events:[[84,"Demain","Je partirai.",'point']],caption:"Une action située dans l’avenir."},
    52:{events:[[12,"D’abord","J’avais mangé.",'point'],[36,"Ensuite","Elle est arrivée.",'point']],caption:"Une action antérieure à une autre action passée."},
    54:{events:[[24,"Autrefois","Il entra.",'point']],caption:"Une action achevée, dans un récit écrit."}
  };
  function timeline(strings,data) {
    const wrap=section(strings.timeline,'fg-timeline');
    const rail=make('div','fg-timeline-rail');
    [strings.past,strings.now,strings.future].forEach((label,i)=>{const el=make('span','fg-timeline-axis',label);el.style.left=[8,50,91][i]+'%';rail.appendChild(el);});
    rail.appendChild(make('div','fg-timeline-line'));rail.appendChild(make('div','fg-timeline-present'));
    data.events.forEach(([pos,label,phrase,kind])=>{const dot=make('span','fg-timeline-marker '+kind);dot.style.left=pos+'%';dot.setAttribute('aria-hidden','true');rail.appendChild(dot);});
    wrap.appendChild(rail);
    const events=make('div','fg-timeline-examples');
    data.events.forEach(([pos,label,phrase])=>{const e=make('div','fg-time-example');e.append(make('small','',label),make('strong','',phrase));events.appendChild(e);});
    wrap.append(events,make('p','fg-visual-caption',data.caption));return wrap;
  }
  function numberGrid(strings,player,id) {
    const wrap=section(strings.numbers,'fg-number-visual');
    const grid=make('div','fg-number-grid');
    if(id===1) {
      ['un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'].forEach((n,i)=>{
        const dotbox=make('span','fg-count-dots');for(let j=0;j<=i;j++)dotbox.appendChild(make('i',''));
        const b=make('button','fg-number-card');b.type='button';b.append(dotbox,make('strong','',String(i+1)+' · '+n));b.addEventListener('click',()=>player(n,b));grid.appendChild(b);
      });
    } else {
      return pattern(strings,[['20|vingt','+','3|trois','→','23|vingt-trois'],['80|quatre-vingts','+','7|sept','→','87|quatre-vingt-sept'],['100|cent','+','42|quarante-deux','→','142|cent quarante-deux']]);
    }
    wrap.appendChild(grid);return wrap;
  }
  function family(strings,player) {
    const wrap=section(strings.family,'fg-family-visual');
    [['le grand-père','la grand-mère'],['le père','la mère'],['le frère','moi','la sœur']].forEach((row,i)=>{
      const r=make('div','fg-family-row');row.forEach((word)=>{const b=make('button','fg-family-person'+(word==='moi'?' is-me':''),word);b.type='button';b.onclick=()=>player(word,b);r.appendChild(b);});wrap.appendChild(r);
      if(i<2)wrap.appendChild(make('div','fg-family-connector'));
    });return wrap;
  }
  function clocks(strings,player) {
    const wrap=section(strings.clock,'fg-clock-visual');const grid=make('div','fg-clock-grid');
    [[8,0,'huit heures'],[8,30,'huit heures et demie'],[8,45,'neuf heures moins le quart']].forEach(([h,m,label])=>{
      const b=make('button','fg-clock-card');b.type='button';const face=make('span','fg-clock-face');
      [12,3,6,9].forEach(n=>{const d=make('span','fg-clock-number n'+n,String(n));face.appendChild(d);});
      const a=make('i','fg-clock-hour'),z=make('i','fg-clock-minute');
      a.style.transform='rotate('+(h*30+m*.5)+'deg)';z.style.transform='rotate('+(m*6)+'deg)';face.append(a,z,make('span','fg-clock-center'));
      b.append(face,make('strong','',String(h)+':'+String(m).padStart(2,'0')),make('span','',label));b.onclick=()=>player(label,b);grid.appendChild(b);
    });wrap.appendChild(grid);return wrap;
  }
  function mount({container,lesson,page,language,speak}) {
    if(!container||!lesson||page!==0)return;
    const strings=text[language]||text.fr;
    const id=Number(lesson.id),blocks=[];
    const player=(word,button)=>{if(typeof speak==='function')speak(word,button);};
    if(galleryMap[id])blocks.push(gallery(galleryMap[id],strings,player));
    if(id===2)blocks.push(gallery([],strings,player,colors));
    if(id===1||id===4)blocks.push(numberGrid(strings,player,id));
    if(id===3)blocks.push(family(strings,player));
    if(id===60)blocks.push(clocks(strings,player));
    if(timelines[id])blocks.push(timeline(strings,timelines[id]));
    if(patterns[id])blocks.push(pattern(strings,patterns[id]));
    if(scenes[id])blocks.push(imageScene(strings,...scenes[id],player));
    if(!blocks.length)return;
    const firstH3=Array.from(container.children).find(e=>e.tagName==='H3');
    const cover=container.querySelector('.fg-lesson-cover');
    const fragment=document.createDocumentFragment();blocks.forEach(b=>fragment.appendChild(b));
    if(firstH3)container.insertBefore(fragment,firstH3);
    else if(cover)cover.after(fragment);
    else container.prepend(fragment);
  }
  window.FGLessonVisuals={mount};
})();
