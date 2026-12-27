/* ═══════════════════════════════════════════════════════════════
   COMPRÉHENSION ORALE — documents lus par la voix de Leo
   Audio : fichiers fixes /audio/co/<id>.mp3 (générés une seule fois
   avec ElevenLabs, donc aucun coût quand un élève écoute).

   Ajouter un document :
     1. l'ajouter dans CO_DOCS (la 1re réponse de `o` est TOUJOURS la bonne,
        l'ordre est mélangé à l'affichage) ;
     2. déposer son mp3 dans /audio/co/ ;
     3. ajouter son id dans CO_READY. Sans cela il reste invisible.
   ═══════════════════════════════════════════════════════════════ */
var CO_READY = [
  'a1-01', 'a1-02', 'a1-03', 'a1-04', 'a1-05',
  'a2-01', 'a2-02', 'a2-03', 'a2-04', 'a2-05',
  'b1-01', 'b1-02', 'b1-03', 'b1-04', 'b1-05',
  'b2-01', 'b2-02', 'b2-03', 'b2-04', 'b2-05',
  'd-a1-01', 'd-a1-02', 'd-a1-03', 'd-a1-04',
  'd-a2-01', 'd-a2-02', 'd-a2-03', 'd-a2-04', 'd-a2-05',
  'd-b1-01', 'd-b1-02', 'd-b2-01', 'd-b2-02'
];

var CO_LEVELS = [
  { level:'A1', color:'#2F6B5E', fr:'Débutant',       en:'Beginner',           zh:'初级' },
  { level:'A2', color:'#2B6C93', fr:'Élémentaire',    en:'Elementary',         zh:'基础级' },
  { level:'B1', color:'#4A47A3', fr:'Intermédiaire',  en:'Intermediate',       zh:'中级' },
  { level:'B2', color:'#8A4B12', fr:'Avancé',         en:'Upper intermediate', zh:'中高级' }
];

var CO_DOCS = [
/* ───────────── A1 ───────────── */
{ id:'a1-01', level:'A1', kind:{fr:'Message vocal',en:'Voice message',zh:'语音留言'}, title:"L'anniversaire de Thomas",
  text:"Salut Julie, c'est Thomas. Ça va ? Samedi, c'est mon anniversaire. Je fais une petite fête chez moi, à dix-neuf heures. J'habite au douze, rue Victor Hugo. Tu peux apporter une boisson ? Moi, je fais le gâteau. À samedi !",
  qs:[
   {q:"Pourquoi Thomas appelle-t-il Julie ?", en:'Why is Thomas calling Julie?', zh:'Thomas为什么给Julie打电话？',
    o:["Pour l'inviter à une fête.","Pour annuler une fête.","Pour demander une adresse.","Pour aller au restaurant."], e:"« Samedi, c'est mon anniversaire. Je fais une petite fête chez moi. »"},
   {q:"À quelle heure commence la fête ?", en:'What time does the party start?', zh:'聚会几点开始？',
    o:["À 19 h","À 9 h","À 12 h","À 17 h"], e:"« … à dix-neuf heures. »"},
   {q:"Que doit apporter Julie ?", en:'What should Julie bring?', zh:'Julie应该带什么？',
    o:["Une boisson","Un gâteau","Un cadeau","Des fleurs"], e:"« Tu peux apporter une boisson ? Moi, je fais le gâteau. »"} ]},
{ id:'a1-02', level:'A1', kind:{fr:'Annonce en gare',en:'Station announcement',zh:'车站广播'}, title:'Le train pour Lyon',
  text:"Mesdames et messieurs, votre attention, s'il vous plaît. Le train de dix heures quinze pour Lyon a vingt minutes de retard. Il part maintenant à dix heures trente-cinq, voie quatre. Il y a un café dans la gare, à côté de l'entrée. Merci, et bon voyage !",
  qs:[
   {q:"Quel est le problème ?", en:'What is the problem?', zh:'出了什么问题？',
    o:["Le train est en retard.","Le train est complet.","Le café est fermé.","La gare est fermée."], e:"« Le train […] a vingt minutes de retard. »"},
   {q:"À quelle heure part le train maintenant ?", en:'What time does the train leave now?', zh:'火车现在几点出发？',
    o:["À 10 h 35","À 10 h 15","À 10 h 20","À 10 h 45"], e:"« Il part maintenant à dix heures trente-cinq. »"},
   {q:"Où est le café ?", en:'Where is the café?', zh:'咖啡馆在哪里？',
    o:["À côté de l'entrée","Sur la voie quatre","Dans le train","Devant la gare"], e:"« Il y a un café dans la gare, à côté de l'entrée. »"} ]},
{ id:'a1-03', level:'A1', kind:{fr:'Présentation',en:'Introduction',zh:'自我介绍'}, title:'Karim se présente',
  text:"Bonjour, je m'appelle Karim. J'ai vingt-huit ans et je suis cuisinier. Je viens du Maroc, mais j'habite à Bordeaux avec ma femme et ma fille. Le matin, je travaille au restaurant. L'après-midi, je vais au parc avec ma fille. Le dimanche, je ne travaille pas : je joue au football avec mes amis.",
  qs:[
   {q:"Quel est le travail de Karim ?", en:"What is Karim's job?", zh:'Karim做什么工作？',
    o:["Il est cuisinier.","Il est serveur.","Il est professeur.","Il est footballeur."], e:"« … je suis cuisinier. »"},
   {q:"Où habite Karim ?", en:'Where does Karim live?', zh:'Karim住在哪里？',
    o:["À Bordeaux","À Paris","Au Maroc","À Lyon"], e:"« Je viens du Maroc, mais j'habite à Bordeaux. »"},
   {q:"Que fait Karim le dimanche ?", en:'What does Karim do on Sundays?', zh:'Karim星期天做什么？',
    o:["Il joue au football.","Il travaille.","Il va au parc.","Il fait la cuisine."], e:"« Le dimanche, je ne travaille pas : je joue au football avec mes amis. »"} ]},
{ id:'a1-04', level:'A1', kind:{fr:'Annonce au magasin',en:'Shop announcement',zh:'商店广播'}, title:'Les promotions du jour',
  text:"Chers clients, bonjour ! Aujourd'hui, les pommes sont à deux euros le kilo et les fraises sont à trois euros. À la boulangerie, vous achetez deux baguettes et la troisième est gratuite ! Attention, ce soir, le magasin ferme à vingt heures. Merci et bonne journée !",
  qs:[
   {q:"Combien coûte un kilo de pommes ?", en:'How much is a kilo of apples?', zh:'一公斤苹果多少钱？',
    o:["2 €","3 €","12 €","20 €"], e:"« … les pommes sont à deux euros le kilo. »"},
   {q:"Qu'est-ce qui est gratuit ?", en:'What is free?', zh:'什么是免费的？',
    o:["Une baguette","Une pomme","Un café","Un sac"], e:"« … vous achetez deux baguettes et la troisième est gratuite ! »"},
   {q:"À quelle heure ferme le magasin ?", en:'What time does the shop close?', zh:'商店几点关门？',
    o:["À 20 h","À 12 h","À 18 h","À 22 h"], e:"« … ce soir, le magasin ferme à vingt heures. »"} ]},
{ id:'a1-05', level:'A1', kind:{fr:'Météo',en:'Weather forecast',zh:'天气预报'}, title:'La météo de demain',
  text:"Bonjour à tous ! Voici la météo de demain. À Paris, il pleut le matin, mais l'après-midi, il fait beau. À Lille, il fait froid : cinq degrés. À Nice, il y a du soleil toute la journée et il fait vingt-deux degrés. Et dans les Alpes, il neige. Prenez un manteau ! Bonne soirée !",
  qs:[
   {q:"Quel temps fait-il à Paris demain matin ?", en:'What is the weather in Paris tomorrow morning?', zh:'明天早上巴黎天气怎么样？',
    o:["Il pleut.","Il neige.","Il fait beau.","Il y a du vent."], e:"« À Paris, il pleut le matin, mais l'après-midi, il fait beau. »"},
   {q:"Quelle température fait-il à Nice ?", en:'What is the temperature in Nice?', zh:'尼斯多少度？',
    o:["22 degrés","5 degrés","12 degrés","25 degrés"], e:"« À Nice, […] il fait vingt-deux degrés. »"},
   {q:"Où est-ce qu'il neige ?", en:'Where is it snowing?', zh:'哪里在下雪？',
    o:["Dans les Alpes","À Lille","À Nice","À Paris"], e:"« Et dans les Alpes, il neige. »"} ]},
/* ───────────── A2 ───────────── */
{ id:'a2-01', level:'A2', kind:{fr:'Répondeur',en:'Answering machine',zh:'电话录音'}, title:'Le cabinet du docteur Morel',
  text:"Bonjour, vous êtes bien au cabinet du docteur Morel. Le cabinet est fermé pour le moment. Nous sommes ouverts du lundi au vendredi, de neuf heures à dix-huit heures, sauf le mercredi après-midi. Pour prendre un rendez-vous, vous pouvez aller sur notre site internet ou rappeler demain matin. Si vous avez déjà un rendez-vous et que vous ne pouvez pas venir, merci de nous prévenir la veille. En cas d'urgence, appelez le quinze. Au revoir.",
  qs:[
   {q:"Quand le cabinet est-il fermé ?", en:'When is the practice closed?', zh:'诊所什么时候关门？',
    o:["Le mercredi après-midi","Le lundi matin","Le vendredi après-midi","Le mercredi matin"], e:"« … du lundi au vendredi, […] sauf le mercredi après-midi. »"},
   {q:"Comment peut-on prendre un rendez-vous tout de suite ?", en:'How can you book an appointment right away?', zh:'怎样可以马上预约？',
    o:["Sur le site internet","En laissant un message","En appelant le quinze","En allant au cabinet"], e:"« Pour prendre un rendez-vous, vous pouvez aller sur notre site internet ou rappeler demain matin. »"},
   {q:"Si on ne peut pas venir à son rendez-vous, il faut prévenir…", en:'If you cannot make your appointment, you must let them know…', zh:'如果不能赴约，应该……通知。',
    o:["un jour avant.","une semaine avant.","le matin même.","une heure avant."], e:"« … merci de nous prévenir la veille. » La veille = le jour d'avant."} ]},
{ id:'a2-02', level:'A2', kind:{fr:'Message vocal',en:'Voice message',zh:'语音留言'}, title:'Un week-end en Bretagne',
  text:"Salut Léa ! Je suis rentré hier soir de Bretagne. C'était super ! Samedi matin, nous avons visité Saint-Malo, puis nous avons mangé des crêpes près du port. L'après-midi, on voulait aller à la plage, mais il a commencé à pleuvoir, alors nous sommes allés à l'aquarium. Les enfants ont adoré ! Dimanche, il faisait beau et nous avons fait une longue promenade au bord de la mer. Par contre, au retour, il y avait beaucoup de circulation : on a mis six heures en voiture. La prochaine fois, je prends le train !",
  qs:[
   {q:"Pourquoi sont-ils allés à l'aquarium ?", en:'Why did they go to the aquarium?', zh:'他们为什么去了水族馆？',
    o:["À cause de la pluie","Parce que c'était gratuit","À cause du froid","Parce que la plage était fermée"], e:"« … on voulait aller à la plage, mais il a commencé à pleuvoir, alors nous sommes allés à l'aquarium. »"},
   {q:"Qu'est-ce qu'ils ont fait dimanche ?", en:'What did they do on Sunday?', zh:'他们星期天做了什么？',
    o:["Ils se sont promenés.","Ils ont visité Saint-Malo.","Ils ont mangé des crêpes.","Ils sont restés à la maison."], e:"« Dimanche, […] nous avons fait une longue promenade au bord de la mer. »"},
   {q:"Quel problème ont-ils eu au retour ?", en:'What problem did they have on the way back?', zh:'回程遇到了什么问题？',
    o:["Il y avait trop de voitures.","La voiture était en panne.","Le train était en retard.","Ils se sont perdus."], e:"« … il y avait beaucoup de circulation : on a mis six heures en voiture. »"} ]},
{ id:'a2-03', level:'A2', kind:{fr:'Visite guidée',en:'Guided tour',zh:'导览'}, title:'Au musée de la Mer',
  text:"Bonjour à tous et bienvenue au musée de la Mer ! La visite dure environ une heure et demie. Nous allons commencer par le premier étage, où vous pourrez voir des bateaux anciens, et nous finirons au rez-de-chaussée, avec l'exposition de photos. Vous pouvez prendre des photos, mais sans flash. En revanche, il est interdit de manger et de boire dans les salles. Vous devez aussi laisser vos gros sacs au vestiaire, c'est gratuit. Et après la visite, vous aurez une réduction de dix pour cent à la boutique. Suivez-moi !",
  qs:[
   {q:"Combien de temps dure la visite ?", en:'How long is the tour?', zh:'参观持续多长时间？',
    o:["1 h 30","1 h","2 h","2 h 30"], e:"« La visite dure environ une heure et demie. »"},
   {q:"Qu'est-ce qui est interdit dans les salles ?", en:'What is forbidden in the rooms?', zh:'展厅里禁止做什么？',
    o:["Boire","Prendre des photos","Parler","Poser des questions"], e:"« … il est interdit de manger et de boire dans les salles. » Les photos sont possibles, mais sans flash."},
   {q:"Que peut-on voir à la fin de la visite ?", en:'What can you see at the end of the tour?', zh:'参观最后可以看到什么？',
    o:["Des photos","Des bateaux anciens","Un film","Des poissons"], e:"« … nous finirons au rez-de-chaussée, avec l'exposition de photos. »"} ]},
{ id:'a2-04', level:'A2', kind:{fr:'Message vocal',en:'Voice message',zh:'语音留言'}, title:"L'appartement est à vous !",
  text:"Bonjour, c'est monsieur Lambert, le propriétaire. Je vous appelle au sujet de l'appartement que vous avez visité mardi. Bonne nouvelle : il est à vous, si vous le voulez ! Le loyer est de sept cent cinquante euros par mois. L'eau est comprise, mais pas l'électricité. Vous pouvez vous installer à partir du premier mars. Avant, j'ai besoin de vos trois derniers bulletins de salaire et d'une copie de votre pièce d'identité. Vous pouvez me les envoyer par mail. Rappelez-moi avant vendredi, parce qu'une autre personne est intéressée. Bonne journée !",
  qs:[
   {q:"Qu'est-ce qui est compris dans le loyer ?", en:'What is included in the rent?', zh:'房租包含什么？',
    o:["L'eau","L'électricité","Internet","Le parking"], e:"« L'eau est comprise, mais pas l'électricité. »"},
   {q:"Qu'est-ce que le propriétaire demande ?", en:'What does the landlord ask for?', zh:'房东要求什么？',
    o:["Des documents","De l'argent tout de suite","Une deuxième visite","Une lettre"], e:"« … j'ai besoin de vos trois derniers bulletins de salaire et d'une copie de votre pièce d'identité. »"},
   {q:"Pourquoi faut-il rappeler avant vendredi ?", en:'Why must you call back before Friday?', zh:'为什么要在星期五之前回电话？',
    o:["Quelqu'un d'autre veut l'appartement.","Le propriétaire part en vacances.","Le loyer va augmenter.","Les travaux commencent."], e:"« Rappelez-moi avant vendredi, parce qu'une autre personne est intéressée. »"} ]},
{ id:'a2-05', level:'A2', kind:{fr:'Radio',en:'Radio',zh:'广播'}, title:'La fête du vélo',
  text:"Et maintenant, les sorties du week-end ! Samedi, la ville organise sa grande fête du vélo. Le rendez-vous est à dix heures devant la mairie, pour une balade de douze kilomètres ouverte à tous, même aux débutants. Vous n'avez pas de vélo ? Pas de problème ! Vous pouvez en emprunter un gratuitement, mais il faut réserver par téléphone avant jeudi. À midi, il y aura un grand pique-nique dans le parc : chacun apporte quelque chose à partager. Et s'il pleut, la fête aura lieu le samedi suivant.",
  qs:[
   {q:"À qui s'adresse la balade ?", en:'Who is the ride for?', zh:'骑行活动面向谁？',
    o:["À tout le monde","Aux enfants seulement","Aux sportifs seulement","Aux employés de la mairie"], e:"« … une balade de douze kilomètres ouverte à tous, même aux débutants. »"},
   {q:"Que faut-il faire pour avoir un vélo ?", en:'What do you need to do to get a bike?', zh:'怎样才能借到自行车？',
    o:["Téléphoner avant jeudi","Payer douze euros","Aller à la mairie","Arriver à midi"], e:"« Vous pouvez en emprunter un gratuitement, mais il faut réserver par téléphone avant jeudi. »"},
   {q:"Que se passe-t-il s'il pleut ?", en:'What happens if it rains?', zh:'如果下雨会怎样？',
    o:["La fête change de date.","La fête est annulée.","La fête a lieu à la mairie.","La balade est plus courte."], e:"« … s'il pleut, la fête aura lieu le samedi suivant. »"} ]},
/* ───────────── B1 ───────────── */
{ id:'b1-01', level:'B1', kind:{fr:'Témoignage',en:'Personal story',zh:'个人经历'}, title:'De la banque à la boulangerie',
  text:"J'ai travaillé pendant douze ans dans une banque. J'avais un bon salaire et des collègues sympathiques, mais je m'ennuyais. Un jour, mon voisin, qui est boulanger, m'a proposé de passer une matinée avec lui. Je me suis levé à trois heures du matin, et pourtant, je n'avais jamais été aussi content de travailler ! Quelques mois plus tard, j'ai quitté mon emploi pour suivre une formation d'un an. Ma famille était inquiète, surtout pour l'argent. C'est vrai que je gagne moins qu'avant et que je me couche très tôt. Mais aujourd'hui, j'ai ma propre boulangerie, et quand un client me dit que mon pain est bon, je sais que j'ai fait le bon choix.",
  qs:[
   {q:"Pourquoi cet homme a-t-il quitté la banque ?",
    o:["Son travail ne l'intéressait plus.","Son salaire était trop bas.","Il ne s'entendait pas avec ses collègues.","Il a perdu son emploi."], e:"« J'avais un bon salaire et des collègues sympathiques, mais je m'ennuyais. »"},
   {q:"Qu'est-ce qui lui a donné envie de changer de métier ?",
    o:["Une matinée passée avec son voisin","Une formation proposée par la banque","Un conseil de sa famille","Une rencontre avec un client"], e:"« … mon voisin, qui est boulanger, m'a proposé de passer une matinée avec lui. »"},
   {q:"Quel inconvénient reconnaît-il aujourd'hui ?",
    o:["Ses revenus ont diminué.","Ses clients sont difficiles.","Sa famille lui manque.","Sa formation a été trop longue."], e:"« C'est vrai que je gagne moins qu'avant et que je me couche très tôt. »"} ]},
{ id:'b1-02', level:'B1', kind:{fr:'Radio',en:'Radio',zh:'广播'}, title:"La bibliothèque d'objets",
  text:"Vous avez besoin d'une perceuse pour accrocher un tableau ? Ne l'achetez pas, empruntez-la ! C'est l'idée de la « bibliothèque d'objets », qui vient d'ouvrir dans le centre-ville. Le principe est simple : pour vingt euros par an, les habitants peuvent emprunter des outils, des appareils de cuisine ou du matériel de camping pendant une semaine. Selon les responsables, nous utilisons très peu la plupart des objets que nous achetons. L'objectif est donc de dépenser moins, mais aussi de jeter moins. Depuis l'ouverture, plus de trois cents personnes se sont inscrites. L'association cherche maintenant des bénévoles capables de réparer les appareils abîmés.",
  qs:[
   {q:"Que propose cette association ?",
    o:["De prêter des objets aux habitants","De vendre des objets d'occasion","D'apprendre à bricoler","De livrer du matériel à domicile"], e:"« … pour vingt euros par an, les habitants peuvent emprunter des outils, des appareils de cuisine ou du matériel de camping. »"},
   {q:"Quel est l'objectif du projet ?",
    o:["Réduire les dépenses et les déchets","Créer des emplois dans le quartier","Aider les commerces du centre-ville","Financer de nouveaux équipements"], e:"« L'objectif est donc de dépenser moins, mais aussi de jeter moins. »"},
   {q:"De qui l'association a-t-elle besoin maintenant ?",
    o:["De personnes qui savent réparer","De nouveaux clients","De vendeurs expérimentés","De personnes qui donnent de l'argent"], e:"« L'association cherche maintenant des bénévoles capables de réparer les appareils abîmés. »"} ]},
{ id:'b1-03', level:'B1', kind:{fr:'Message professionnel',en:'Work message',zh:'工作留言'}, title:'La formation est déplacée',
  text:"Bonjour Sarah, c'est Julien, du service informatique. Je t'appelle à propos de la formation de jeudi. Finalement, on est obligés de la déplacer, parce que la salle est déjà réservée par la direction. Je te propose lundi prochain, à quatorze heures, au même endroit. Il faudrait que tu préviennes ton équipe, si possible avant ce soir. Autre chose : trois personnes m'ont dit qu'elles n'avaient pas encore reçu leur nouvel ordinateur. Dis-leur de ne pas s'inquiéter, il arrivera demain. En revanche, il faut absolument qu'elles sauvegardent leurs fichiers avant de changer d'appareil, sinon elles risquent de tout perdre. Si lundi ne te convient pas, envoie-moi un mail, parce que je serai en réunion tout l'après-midi. Merci !",
  qs:[
   {q:"Pourquoi la formation est-elle déplacée ?",
    o:["La salle n'est pas libre.","Julien est en réunion.","Les ordinateurs ne sont pas arrivés.","L'équipe de Sarah n'est pas disponible."], e:"« … on est obligés de la déplacer, parce que la salle est déjà réservée par la direction. »"},
   {q:"Que doit faire Sarah avant ce soir ?",
    o:["Informer son équipe","Réserver une autre salle","Envoyer ses fichiers à Julien","Commander des ordinateurs"], e:"« Il faudrait que tu préviennes ton équipe, si possible avant ce soir. »"},
   {q:"Que doivent faire les trois personnes ?",
    o:["Enregistrer leurs documents","Venir chercher leur ordinateur","Écrire un mail à Julien","Réparer leur ancien appareil"], e:"« … il faut absolument qu'elles sauvegardent leurs fichiers avant de changer d'appareil. »"} ]},
{ id:'b1-04', level:'B1', kind:{fr:"Conseils d'un professeur",en:"A teacher's advice",zh:'老师的建议'}, title:'Comment progresser en français ?',
  text:"On me demande souvent combien de temps il faut pour parler français. Ma réponse surprend parfois : cela dépend moins de votre talent que de votre régularité. Quinze minutes chaque jour sont plus utiles que trois heures le dimanche. Mon deuxième conseil, c'est de parler dès le début, même avec des erreurs. Beaucoup d'élèves attendent d'être prêts, mais on n'est jamais vraiment prêt ! Enfin, choisissez des sujets qui vous plaisent. Si vous aimez la cuisine, regardez des recettes en français. Si vous aimez le sport, écoutez des commentaires de match. Vous apprendrez du vocabulaire sans vous en rendre compte. Et surtout, ne vous comparez pas aux autres : comparez-vous à la personne que vous étiez il y a trois mois.",
  qs:[
   {q:"Selon lui, qu'est-ce qui est le plus important pour progresser ?",
    o:["Pratiquer régulièrement","Avoir du talent","Étudier longtemps le week-end","Connaître toute la grammaire"], e:"« … cela dépend moins de votre talent que de votre régularité. »"},
   {q:"Que conseille-t-il aux élèves qui font des erreurs ?",
    o:["De parler quand même","D'attendre d'être prêts","D'écrire avant de parler","De changer de méthode"], e:"« … parler dès le début, même avec des erreurs. »"},
   {q:"À qui faut-il se comparer ?",
    o:["À soi-même, quelques mois plus tôt","Aux meilleurs élèves","À son professeur","Aux francophones"], e:"« … comparez-vous à la personne que vous étiez il y a trois mois. »"} ]},
{ id:'b1-05', level:'B1', kind:{fr:'Témoignage',en:'Personal story',zh:'个人经历'}, title:"Des vacances sans avion",
  text:"L'été dernier, ma compagne et moi avons décidé de partir en vacances sans prendre l'avion. Nous sommes allés de Paris à Lisbonne en train et en bus. Au début, je n'étais pas convaincu : le trajet était plus long, et il coûtait même un peu plus cher. Mais finalement, le voyage est devenu une partie des vacances. Nous nous sommes arrêtés deux jours à Bordeaux, puis à Madrid, où nous avons rencontré des gens formidables. Le seul vrai problème, c'étaient les bagages : nous avions pris beaucoup trop de choses, et dans les gares, c'était épuisant. L'année prochaine, nous repartirons de la même façon, mais avec un seul sac chacun !",
  qs:[
   {q:"Que pensait cet homme du projet au début ?",
    o:["Il avait des doutes.","Il était très enthousiaste.","Il trouvait cela moins cher.","Il refusait de partir."], e:"« Au début, je n'étais pas convaincu. »"},
   {q:"Quelle difficulté ont-ils rencontrée ?",
    o:["Ils étaient trop chargés.","Ils ont raté un train.","Ils ne parlaient pas la langue.","Ils n'ont pas trouvé d'hôtel."], e:"« … nous avions pris beaucoup trop de choses, et dans les gares, c'était épuisant. »"},
   {q:"Que feront-ils l'année prochaine ?",
    o:["Ils voyageront de la même manière.","Ils prendront l'avion.","Ils resteront en France.","Ils partiront chacun de leur côté."], e:"« L'année prochaine, nous repartirons de la même façon, mais avec un seul sac chacun ! »"} ]},
/* ───────────── B2 ───────────── */
{ id:'b2-01', level:'B2', kind:{fr:'Chronique',en:'Opinion piece',zh:'专栏评论'}, title:'Le télétravail, une vraie liberté ?',
  text:"On a longtemps présenté le télétravail comme une véritable révolution : moins de transports, plus de temps pour soi, une meilleure concentration. Et il est vrai que peu de salariés accepteraient aujourd'hui d'y renoncer complètement. Pourtant, derrière cet enthousiasme se cache une réalité plus nuancée. D'abord, tout le monde n'est pas logé à la même enseigne : travailler dans un bureau calme ou sur un coin de table, au milieu des enfants, ce n'est pas la même chose. Ensuite, la frontière entre vie professionnelle et vie privée devient floue, et beaucoup finissent par répondre à des messages tard le soir. Enfin, les nouveaux arrivants ont du mal à s'intégrer dans une équipe qu'ils ne voient que sur un écran. Faut-il pour autant revenir en arrière ? Je ne le crois pas. Il me semble plutôt que la solution se trouve dans un équilibre, négocié au sein de chaque équipe, et non imposé d'en haut.",
  qs:[
   {q:"Quelle est la position du chroniqueur ?",
    o:["Il défend un équilibre décidé par chaque équipe.","Il souhaite la fin du télétravail.","Il voudrait le télétravail pour tous.","Il pense que la direction doit fixer les règles."], e:"« … la solution se trouve dans un équilibre, négocié au sein de chaque équipe, et non imposé d'en haut. »"},
   {q:"Que signifie « tout le monde n'est pas logé à la même enseigne » ?",
    o:["Les conditions varient selon les personnes.","Certains salariés habitent trop loin.","Les entreprises manquent de bureaux.","Les logements coûtent trop cher."], e:"Cette expression signifie que les gens ne sont pas tous dans la même situation : un bureau calme ou un coin de table."},
   {q:"Quelle difficulté rencontrent les nouveaux salariés ?",
    o:["Ils s'intègrent plus difficilement.","Ils reçoivent trop de messages.","Ils sont moins bien payés.","Ils maîtrisent mal les outils."], e:"« … les nouveaux arrivants ont du mal à s'intégrer dans une équipe qu'ils ne voient que sur un écran. »"} ]},
{ id:'b2-02', level:'B2', kind:{fr:"Interview d'un maire",en:'Interview with a mayor',zh:'市长访谈'}, title:'Un village face aux touristes',
  text:"Je ne vais pas me plaindre : sans les touristes, la moitié de nos commerces auraient fermé. Mais il y a un moment où la situation n'est plus tenable. Les loyers ont tellement augmenté que les jeunes qui sont nés ici sont contraints de partir. L'école a perdu deux classes en cinq ans. Nous avons donc pris une décision qui n'a pas plu à tout le monde : limiter le nombre de logements loués aux vacanciers. Certains propriétaires nous ont accusés de tuer l'économie locale. Je leur réponds qu'un village sans habitants n'est plus un village, c'est un décor. D'ailleurs, les premiers résultats sont encourageants : trois familles se sont installées depuis le printemps. C'est peu, j'en conviens, mais cela n'était pas arrivé depuis dix ans.",
  qs:[
   {q:"Que pense le maire du tourisme ?",
    o:["Il est utile, mais il doit être encadré.","Il devrait disparaître du village.","Il n'apporte rien aux commerces.","Il faudrait l'encourager davantage."], e:"« … sans les touristes, la moitié de nos commerces auraient fermé. Mais il y a un moment où la situation n'est plus tenable. »"},
   {q:"Que veut-il dire par « c'est un décor » ?",
    o:["Le village aurait perdu sa vie réelle.","Le village serait plus beau à visiter.","Le village devrait être rénové.","Le village attirerait des cinéastes."], e:"Un décor est une belle apparence sans vie derrière : des maisons, mais plus d'habitants."},
   {q:"Comment juge-t-il les premiers résultats ?",
    o:["Modestes, mais positifs","Spectaculaires","Décevants","Impossibles à mesurer"], e:"« … les premiers résultats sont encourageants […] C'est peu, j'en conviens. »"} ]},
{ id:'b2-03', level:'B2', kind:{fr:'Conférence',en:'Talk',zh:'讲座'}, title:'Les jeunes lisent-ils encore ?',
  text:"Contrairement à ce que l'on entend souvent, les jeunes n'ont pas cessé de lire. Ils lisent même énormément : des messages, des commentaires, des articles parcourus en quelques secondes. Ce qui a changé, c'est leur façon de lire. Nous nous habituons tous, adultes compris, à une lecture rapide, fragmentée, interrompue par des notifications. Or, lire un roman exige exactement l'inverse : du temps, du silence et une certaine patience. Faut-il s'en alarmer ? Plutôt que d'interdire les écrans, ce qui me paraît illusoire, je propose de redonner le goût de la lecture longue, en commençant modestement. Dans le lycée où j'enseigne, nous avons instauré quinze minutes de lecture silencieuse chaque matin. Chacun lit ce qu'il veut, y compris des bandes dessinées, et les professeurs lisent aussi. Au début, les élèves protestaient. Aujourd'hui, ce sont eux qui réclament ces quinze minutes lorsqu'on les oublie.",
  qs:[
   {q:"Que dit le conférencier à propos des jeunes ?",
    o:["Ils lisent autrement qu'avant.","Ils ne lisent presque plus.","Ils lisent surtout des romans.","Ils lisent plus lentement que les adultes."], e:"« Ce qui a changé, c'est leur façon de lire. »"},
   {q:"Que pense-t-il de l'interdiction des écrans ?",
    o:["Elle n'est pas réaliste.","Elle est urgente.","Elle devrait concerner les adultes.","Elle a fonctionné dans son lycée."], e:"« … interdire les écrans, ce qui me paraît illusoire. » Illusoire = qui ne peut pas marcher."},
   {q:"Comment les élèves ont-ils réagi au quart d'heure de lecture ?",
    o:["Ils ont fini par l'apprécier.","Ils l'ont tout de suite adopté.","Ils continuent de protester.","Ils préfèrent lire chez eux."], e:"« Au début, les élèves protestaient. Aujourd'hui, ce sont eux qui réclament ces quinze minutes. »"} ]},
{ id:'b2-04', level:'B2', kind:{fr:"Témoignage d'un entrepreneur",en:"An entrepreneur's story",zh:'企业家的经历'}, title:"Ce que l'échec m'a appris",
  text:"Quand mon entreprise a fait faillite, il y a six ans, j'ai eu l'impression que tout s'écroulait. L'échec reste quelque chose dont on parle à voix basse. Pendant des mois, j'ai évité mes anciens collègues, comme si j'avais commis une faute. Avec le recul, je me rends compte que ce n'était pas le produit qui était mauvais : nous avions simplement voulu grandir trop vite, sans écouter ceux qui nous mettaient en garde. Si c'était à refaire, je m'entourerais de personnes capables de me contredire. C'est d'ailleurs ce que j'ai fait en créant ma deuxième société. Aujourd'hui, elle est plus petite, mais elle est solide. J'interviens aussi dans des écoles de commerce, non pas pour raconter ma réussite, mais pour parler de mon échec. Et croyez-moi, c'est toujours à ce moment-là que les étudiants posent le plus de questions.",
  qs:[
   {q:"Selon lui, pourquoi son entreprise a-t-elle échoué ?",
    o:["Elle s'est développée trop rapidement.","Son produit était de mauvaise qualité.","Ses collègues l'ont abandonné.","Elle manquait de clients."], e:"« … nous avions simplement voulu grandir trop vite. »"},
   {q:"Quelle leçon en a-t-il tirée ?",
    o:["Il faut accepter d'être contredit.","Il faut travailler seul.","Il faut garder ses problèmes secrets.","Il faut éviter de créer une société."], e:"« Si c'était à refaire, je m'entourerais de personnes capables de me contredire. »"},
   {q:"De quoi parle-t-il dans les écoles de commerce ?",
    o:["De son échec","De sa réussite","De son produit","De ses anciens collègues"], e:"« … non pas pour raconter ma réussite, mais pour parler de mon échec. »"} ]},
{ id:'b2-05', level:'B2', kind:{fr:'Reportage radio',en:'Radio report',zh:'广播报道'}, title:'Quand la ville éteint la lumière',
  text:"Depuis le mois de janvier, notre commune éteint l'éclairage public entre minuit et cinq heures du matin. Au départ, l'objectif était avant tout financier : il s'agissait de réduire une facture d'électricité qui avait presque doublé. Mais un effet inattendu est apparu. Les habitants redécouvrent le ciel étoilé, et les naturalistes constatent le retour de certains oiseaux de nuit. Tous ne sont pas convaincus pour autant. Plusieurs personnes âgées disent ne plus oser sortir le soir, et une pétition circule pour demander le maintien de la lumière autour de la gare. La mairie, qui assure n'avoir enregistré aucune hausse des accidents ni des vols, s'est néanmoins dite prête à faire un compromis. Une réunion publique aura lieu le quinze mai, et les habitants seront invités à voter. Quelle que soit l'issue, l'expérience aura au moins eu le mérite d'ouvrir le débat.",
  qs:[
   {q:"Pourquoi la commune a-t-elle d'abord pris cette décision ?",
    o:["Pour faire des économies","Pour protéger les oiseaux","Pour réduire les accidents","Pour mieux voir les étoiles"], e:"« Au départ, l'objectif était avant tout financier. »"},
   {q:"Que demande la pétition ?",
    o:["De garder la lumière près de la gare","De rallumer toutes les rues","D'organiser un vote","D'éteindre plus tôt le soir"], e:"« … une pétition circule pour demander le maintien de la lumière autour de la gare. »"},
   {q:"Quelle est l'attitude de la mairie ?",
    o:["Elle est ouverte à une solution intermédiaire.","Elle refuse de changer sa décision.","Elle reconnaît une hausse des vols.","Elle regrette l'expérience."], e:"« La mairie […] s'est néanmoins dite prête à faire un compromis. »"} ]}
];

/* ═════════════ CONVERSATIONS À DEUX VOIX ═════════════
   who : nom affiché pour chaque voix (M = Leo, F = voix féminine)
   turns : répliques dans l'ordre                              */
var CO_CONV = {fr:'Conversation',en:'Conversation',zh:'对话'};
var CO_DIALOGUES = [
/* ───────────── A1 ───────────── */
{ id:'d-a1-01', level:'A1', kind:CO_CONV, title:'Au café', who:{M:'Le client',F:'La serveuse'},
  turns:[
   ['M',"Bonjour, madame. Je voudrais un café, s'il vous plaît."],
   ['F',"Bonjour, monsieur. Un grand ou un petit café ?"],
   ['M',"Un petit, merci. Et vous avez des croissants ?"],
   ['F',"Non, désolée, il n'y a plus de croissants. Mais nous avons des tartines avec du beurre et de la confiture."],
   ['M',"Très bien, alors une tartine, s'il vous plaît."],
   ['F',"Vous voulez autre chose ?"],
   ['M',"Non, merci. C'est combien ?"],
   ['F',"Cinq euros cinquante."],
   ['M',"Voilà. Merci, madame."],
   ['F',"Merci à vous, et bonne journée !"]],
  qs:[
   {q:"Que boit le client ?", en:'What does the customer drink?', zh:'顾客喝什么？',
    o:["Un petit café","Un grand café","Un thé","Un jus d'orange"], e:"« Un grand ou un petit café ? — Un petit, merci. »"},
   {q:"Que mange le client ?", en:'What does the customer eat?', zh:'顾客吃什么？',
    o:["Une tartine","Un croissant","Un gâteau","Un sandwich"], e:"« … il n'y a plus de croissants. » Le client prend donc une tartine."},
   {q:"Combien paie le client ?", en:'How much does the customer pay?', zh:'顾客付多少钱？',
    o:["5,50 €","2,50 €","4,50 €","15,50 €"], e:"« Cinq euros cinquante. »"} ]},
{ id:'d-a1-02', level:'A1', kind:CO_CONV, title:'Au marché', who:{M:'Le marchand',F:'La cliente'},
  turns:[
   ['M',"Bonjour, madame ! Qu'est-ce que vous voulez aujourd'hui ?"],
   ['F',"Bonjour ! Je voudrais un kilo de tomates, s'il vous plaît."],
   ['M',"Voilà, un kilo de tomates. Et avec ça ?"],
   ['F',"Les fraises sont à combien ?"],
   ['M',"Quatre euros la barquette. Elles sont très bonnes !"],
   ['F',"D'accord, je prends deux barquettes."],
   ['M',"Très bien. Vous voulez des pommes ? Elles viennent de Normandie."],
   ['F',"Non, merci, j'ai déjà des pommes à la maison. Ça fait combien ?"],
   ['M',"Trois euros pour les tomates et huit euros pour les fraises. Ça fait onze euros."],
   ['F',"Voilà, onze euros. Merci, au revoir !"]],
  qs:[
   {q:"Combien de barquettes de fraises achète la cliente ?", en:'How many punnets of strawberries does the customer buy?', zh:'顾客买几盒草莓？',
    o:["Deux barquettes","Une barquette","Trois barquettes","Quatre barquettes"], e:"« D'accord, je prends deux barquettes. »"},
   {q:"Pourquoi n'achète-t-elle pas de pommes ?", en:"Why doesn't she buy any apples?", zh:'她为什么不买苹果？',
    o:["Elle a déjà des pommes.","Elle n'aime pas les pommes.","Les pommes sont trop chères.","Il n'y a plus de pommes."], e:"« Non, merci, j'ai déjà des pommes à la maison. »"},
   {q:"Combien paie la cliente ?", en:'How much does the customer pay?', zh:'顾客付多少钱？',
    o:["11 €","4 €","8 €","12 €"], e:"« Ça fait onze euros. »"} ]},
{ id:'d-a1-03', level:'A1', kind:CO_CONV, title:'Demander son chemin', who:{M:'Le passant',F:'La voyageuse'},
  turns:[
   ['F',"Excusez-moi, monsieur. Je cherche la gare, s'il vous plaît."],
   ['M',"La gare ? C'est facile. Vous allez tout droit, puis vous tournez à gauche après la banque."],
   ['F',"Tout droit, puis à gauche après la banque. C'est loin ?"],
   ['M',"Non, c'est à dix minutes à pied."],
   ['F',"Il y a un bus ?"],
   ['M',"Oui, le bus numéro six. L'arrêt est devant la pharmacie. Votre train est à quelle heure ?"],
   ['F',"À seize heures trente."],
   ['M',"Il est seize heures. Vous avez le temps !"],
   ['F',"Merci beaucoup, monsieur."],
   ['M',"Je vous en prie. Bon voyage !"]],
  qs:[
   {q:"Où va la dame ?", en:'Where is the woman going?', zh:'这位女士要去哪里？',
    o:["À la gare","À la banque","À la pharmacie","À l'hôtel"], e:"« Je cherche la gare, s'il vous plaît. »"},
   {q:"Combien de temps faut-il à pied ?", en:'How long does it take on foot?', zh:'走路需要多长时间？',
    o:["10 minutes","6 minutes","16 minutes","30 minutes"], e:"« … c'est à dix minutes à pied. »"},
   {q:"Où est l'arrêt de bus ?", en:'Where is the bus stop?', zh:'公交车站在哪里？',
    o:["Devant la pharmacie","Devant la gare","Après la banque","À côté du café"], e:"« L'arrêt est devant la pharmacie. »"} ]},
{ id:'d-a1-04', level:'A1', kind:CO_CONV, title:'Au cours de danse', who:{M:'Hugo',F:'Sofia'},
  turns:[
   ['M',"Salut ! Tu es nouvelle dans le cours de danse ?"],
   ['F',"Oui, c'est mon premier jour. Je m'appelle Sofia."],
   ['M',"Enchanté, Sofia. Moi, c'est Hugo. Tu viens d'où ?"],
   ['F',"Je suis italienne, mais j'habite à Paris depuis six mois."],
   ['M',"Et qu'est-ce que tu fais dans la vie ?"],
   ['F',"Je suis infirmière. Et toi ?"],
   ['M',"Moi, je suis étudiant. J'étudie l'histoire."],
   ['F',"C'est super ! Le cours est tous les jours ?"],
   ['M',"Non, c'est le mardi et le jeudi, à dix-neuf heures."],
   ['F',"Parfait ! Alors, à jeudi !"]],
  qs:[
   {q:"D'où vient Sofia ?", en:'Where does Sofia come from?', zh:'Sofia来自哪里？',
    o:["D'Italie","D'Espagne","De France","Du Brésil"], e:"« Je suis italienne, mais j'habite à Paris depuis six mois. »"},
   {q:"Quel est le travail de Sofia ?", en:"What is Sofia's job?", zh:'Sofia做什么工作？',
    o:["Elle est infirmière.","Elle est étudiante.","Elle est professeure.","Elle est danseuse."], e:"« Je suis infirmière. » C'est Hugo qui est étudiant."},
   {q:"Quand a lieu le cours de danse ?", en:'When is the dance class?', zh:'舞蹈课是什么时候？',
    o:["Le mardi et le jeudi","Le lundi et le jeudi","Le mardi et le samedi","Tous les jours"], e:"« … c'est le mardi et le jeudi, à dix-neuf heures. »"} ]},
/* ───────────── A2 ───────────── */
{ id:'d-a2-01', level:'A2', kind:CO_CONV, title:"À l'hôtel", who:{M:'Le client',F:'La réceptionniste'},
  turns:[
   ['F',"Bonjour, monsieur, bienvenue à l'hôtel Bellevue !"],
   ['M',"Bonjour, madame. J'ai réservé une chambre au nom de Martin, pour deux nuits."],
   ['F',"Un instant, je vérifie. Oui, une chambre double avec salle de bains, au troisième étage."],
   ['M',"C'est ça. Est-ce que le petit déjeuner est compris ?"],
   ['F',"Non, il coûte neuf euros par personne. Il est servi de sept heures à dix heures, dans la salle à côté du jardin."],
   ['M',"D'accord. Une dernière question : est-ce que la chambre donne sur la rue ? J'ai peur du bruit."],
   ['F',"Oui, elle donne sur la rue. Mais je peux vous proposer une chambre côté jardin, au même prix. Elle est plus petite, mais beaucoup plus calme."],
   ['M',"C'est parfait, je la prends. Il y a un ascenseur ? J'ai une grosse valise."],
   ['F',"Oui, bien sûr, il est au bout du couloir. Voici votre clé. Bon séjour, monsieur !"]],
  qs:[
   {q:"Combien de temps le client reste-t-il à l'hôtel ?", en:'How long is the guest staying at the hotel?', zh:'客人在酒店住多久？',
    o:["Deux nuits","Une nuit","Trois nuits","Une semaine"], e:"« J'ai réservé une chambre au nom de Martin, pour deux nuits. »"},
   {q:"Que dit la réceptionniste sur le petit déjeuner ?", en:'What does the receptionist say about breakfast?', zh:'关于早餐，前台说了什么？',
    o:["Il faut le payer en plus.","Il est compris dans le prix.","Il est servi dans la chambre.","Il commence à neuf heures."], e:"« Non, il coûte neuf euros par personne. »"},
   {q:"Pourquoi le client change-t-il de chambre ?", en:'Why does the guest change rooms?', zh:'客人为什么换房间？',
    o:["Il veut être au calme.","Il veut une chambre plus grande.","Il veut payer moins cher.","Il veut être près de l'ascenseur."], e:"« J'ai peur du bruit. » La chambre côté jardin est « beaucoup plus calme »."} ]},
{ id:'d-a2-02', level:'A2', kind:CO_CONV, title:'Au restaurant', who:{M:'Le serveur',F:'La cliente'},
  turns:[
   ['M',"Bonsoir, madame. Vous avez choisi ?"],
   ['F',"Oui. Comme entrée, je vais prendre la soupe de légumes. Et comme plat, le poulet, s'il vous plaît."],
   ['M',"Je suis désolé, il n'y a plus de poulet ce soir. Mais je vous conseille le poisson, c'est le plat du jour."],
   ['F',"Qu'est-ce qu'il y a avec le poisson ?"],
   ['M',"Il est servi avec du riz et des haricots verts."],
   ['F',"Très bien, je prends le poisson. Mais est-ce que je pourrais avoir des pommes de terre à la place du riz ?"],
   ['M',"Bien sûr, pas de problème. Et comme boisson ?"],
   ['F',"Juste une carafe d'eau, merci. Au fait, vous avez des desserts sans lait ?"],
   ['M',"Oui, nous avons une salade de fruits et un sorbet au citron."],
   ['F',"Parfait, je prendrai le sorbet. Merci !"]],
  qs:[
   {q:"Pourquoi la cliente ne prend-elle pas de poulet ?", en:"Why doesn't the customer have the chicken?", zh:'顾客为什么没点鸡肉？',
    o:["Il n'y en a plus.","C'est trop cher.","Elle ne mange pas de viande.","Elle n'aime pas le poulet."], e:"« Je suis désolé, il n'y a plus de poulet ce soir. »"},
   {q:"Qu'est-ce qu'elle va manger avec le poisson ?", en:'What will she have with the fish?', zh:'她会配什么吃鱼？',
    o:["Des pommes de terre et des haricots verts","Du riz et des haricots verts","Du riz et des pommes de terre","De la soupe et de la salade"], e:"« … est-ce que je pourrais avoir des pommes de terre à la place du riz ? » « À la place de » = le riz est remplacé."},
   {q:"Quel dessert choisit-elle ?", en:'Which dessert does she choose?', zh:'她选了什么甜点？',
    o:["Un sorbet au citron","Une salade de fruits","Une glace au café","Une tarte aux pommes"], e:"« Parfait, je prendrai le sorbet. »"} ]},
{ id:'d-a2-03', level:'A2', kind:CO_CONV, title:'Un cadeau pour ma sœur', who:{M:'Le client',F:'La vendeuse'},
  turns:[
   ['F',"Bonjour, je peux vous aider ?"],
   ['M',"Oui, je cherche un cadeau pour ma sœur. C'est son anniversaire dimanche."],
   ['F',"Vous avez une idée ? Un pull, une robe, un foulard ?"],
   ['M',"Plutôt un pull. Elle a toujours froid !"],
   ['F',"Celui-ci est très doux, il est en laine. Il existe en bleu, en rouge et en gris."],
   ['M',"J'aime bien le bleu. Vous l'avez en taille moyenne ?"],
   ['F',"Attendez, je regarde. Non, en bleu, il me reste seulement des petites tailles. Mais en rouge, j'ai la bonne taille."],
   ['M',"D'accord, je prends le rouge, alors. Il coûte combien ?"],
   ['F',"Quarante-cinq euros, mais aujourd'hui, il y a une réduction : il est à trente-six euros."],
   ['M',"Super ! Et si la taille ne va pas, est-ce qu'elle peut l'échanger ?"],
   ['F',"Bien sûr, pendant un mois, avec le ticket de caisse."]],
  qs:[
   {q:"Pourquoi ne prend-il pas le pull bleu ?", en:"Why doesn't he take the blue jumper?", zh:'他为什么不买蓝色的毛衣？',
    o:["Il n'y a pas la bonne taille.","Il n'aime pas la couleur.","Il est trop cher.","Il n'est pas assez chaud."], e:"« … en bleu, il me reste seulement des petites tailles. »"},
   {q:"Combien paie le client ?", en:'How much does the customer pay?', zh:'顾客付多少钱？',
    o:["36 €","26 €","40 €","45 €"], e:"« Quarante-cinq euros, mais aujourd'hui, il y a une réduction : il est à trente-six euros. »"},
   {q:"Que faut-il pour échanger le pull ?", en:'What is needed to exchange the jumper?', zh:'换毛衣需要什么？',
    o:["Le ticket de caisse","Une pièce d'identité","Le sac du magasin","Un rendez-vous"], e:"« Bien sûr, pendant un mois, avec le ticket de caisse. »"} ]},
{ id:'d-a2-04', level:'A2', kind:{fr:'Conversation au téléphone',en:'Phone call',zh:'电话对话'}, title:'On sort ce week-end ?', who:{M:'Antoine',F:'Camille'},
  turns:[
   ['M',"Allô, Camille ? C'est Antoine. Tu es libre samedi soir ?"],
   ['F',"Samedi soir ? Non, je dîne chez mes parents. Pourquoi ?"],
   ['M',"Il y a un concert de jazz au parc, et c'est gratuit. J'ai pensé à toi."],
   ['F',"Oh, dommage ! Et dimanche, tu fais quoi ?"],
   ['M',"Dimanche après-midi, je vais au cinéma avec Paul. On va voir une comédie. Tu veux venir ?"],
   ['F',"Avec plaisir ! C'est à quelle heure ?"],
   ['M',"Le film commence à seize heures."],
   ['F',"D'accord. Je vais prendre le métro, parce que ma voiture est en panne."],
   ['M',"Mais non, je peux venir te chercher en voiture, c'est sur ma route !"],
   ['F',"C'est gentil, merci ! Alors, viens à quinze heures, comme ça, on ne sera pas en retard."]],
  qs:[
   {q:"Pourquoi Camille ne peut-elle pas aller au concert ?", en:"Why can't Camille go to the concert?", zh:'Camille为什么不能去音乐会？',
    o:["Elle mange chez ses parents.","Le concert est trop cher.","Elle n'aime pas le jazz.","Elle travaille samedi soir."], e:"« Samedi soir ? Non, je dîne chez mes parents. »"},
   {q:"Que vont-ils faire dimanche ?", en:'What are they going to do on Sunday?', zh:'他们星期天要做什么？',
    o:["Voir un film","Écouter du jazz","Se promener au parc","Réparer la voiture"], e:"« Dimanche après-midi, je vais au cinéma avec Paul. »"},
   {q:"Comment Camille ira-t-elle au cinéma ?", en:'How will Camille get to the cinema?', zh:'Camille怎么去电影院？',
    o:["Dans la voiture d'Antoine","Dans sa voiture","En métro","À pied"], e:"« … je peux venir te chercher en voiture, c'est sur ma route ! »"} ]},
{ id:'d-a2-05', level:'A2', kind:CO_CONV, title:"À l'aéroport", who:{M:'Le voyageur',F:"L'agente"},
  turns:[
   ['F',"Bonjour, monsieur. Votre passeport, s'il vous plaît. Vous allez où ?"],
   ['M',"Bonjour. Je vais à Montréal. Voici mon passeport."],
   ['F',"Merci. Vous avez des bagages à enregistrer ?"],
   ['M',"Oui, j'ai une valise. Et je garde mon sac à dos avec moi."],
   ['F',"Posez la valise ici, s'il vous plaît. Ah, elle est trop lourde. Elle pèse vingt-cinq kilos, et le maximum, c'est vingt-trois."],
   ['M',"D'accord. Je vais mettre mes livres dans mon sac à dos."],
   ['F',"Parfait. Vous préférez une place côté hublot ou côté couloir ?"],
   ['M',"Côté hublot, s'il vous plaît. Est-ce que le vol est à l'heure ?"],
   ['F',"Non, il a trente minutes de retard. L'embarquement commence à quinze heures, porte douze."],
   ['M',"Très bien. Où est-ce que je dois aller maintenant ?"],
   ['F',"Passez d'abord le contrôle de sécurité, tout droit, puis tournez à gauche. Voici votre carte d'embarquement. Bon voyage !"],
   ['M',"Merci beaucoup. Au revoir !"]],
  qs:[
   {q:"Quel est le problème avec la valise ?", en:'What is the problem with the suitcase?', zh:'行李箱有什么问题？',
    o:["Elle est trop lourde.","Elle est trop grande.","Elle est cassée.","Elle est perdue."], e:"« Ah, elle est trop lourde. Elle pèse vingt-cinq kilos, et le maximum, c'est vingt-trois. »"},
   {q:"Que fait le voyageur avec ses livres ?", en:'What does the traveller do with his books?', zh:'旅客怎么处理他的书？',
    o:["Il les met dans son sac à dos.","Il les laisse à l'agente.","Il les met dans sa valise.","Il les donne à un ami."], e:"« Je vais mettre mes livres dans mon sac à dos. »"},
   {q:"Que dit l'agente sur le vol ?", en:'What does the agent say about the flight?', zh:'关于航班，工作人员说了什么？',
    o:["Il est en retard.","Il est annulé.","Il est à l'heure.","Il part de la porte deux."], e:"« Non, il a trente minutes de retard. »"} ]},
/* ───────────── B1 ───────────── */
{ id:'d-b1-01', level:'B1', kind:CO_CONV, title:"La visite de l'appartement", who:{M:'Le visiteur',F:"L'agente immobilière"},
  turns:[
   ['F',"Voilà, c'est ici. L'appartement fait quarante-cinq mètres carrés. Il a été entièrement rénové l'année dernière."],
   ['M',"C'est lumineux, j'aime bien. Le salon donne sur la cour ?"],
   ['F',"Oui, c'est très calme. La cuisine est équipée, mais il faudra prévoir une machine à laver."],
   ['M',"D'accord. Et le quartier, il est comment ? Je n'ai pas de voiture."],
   ['F',"Aucun problème : le métro est à cinq minutes, et vous avez tous les commerces dans la rue."],
   ['M',"Et le loyer, c'est bien huit cents euros, charges comprises ?"],
   ['F',"Huit cents euros, oui, mais sans le chauffage. Comptez environ soixante euros de plus par mois en hiver."],
   ['M',"Ah, ce n'était pas précisé dans l'annonce. C'est un peu au-dessus de mon budget."],
   ['F',"Je comprends. Écoutez, le propriétaire cherche quelqu'un de sérieux, qui reste longtemps. Je peux lui demander de baisser un peu le loyer."],
   ['M',"Ce serait gentil. S'il accepte, je signe tout de suite ! Vous pensez avoir une réponse quand ?"],
   ['F',"Je l'appelle ce soir, et je vous tiens au courant demain matin."]],
  qs:[
   {q:"Que faudra-t-il acheter pour cet appartement ?",
    o:["Un lave-linge","Un réfrigérateur","Un radiateur","Un four"], e:"« La cuisine est équipée, mais il faudra prévoir une machine à laver. »"},
   {q:"Quel problème le visiteur découvre-t-il ?",
    o:["Le chauffage n'est pas compris.","Le quartier est bruyant.","Le métro est trop loin.","Des travaux sont prévus."], e:"« Huit cents euros, oui, mais sans le chauffage. »"},
   {q:"Que va faire l'agente immobilière ?",
    o:["Essayer d'obtenir un loyer moins cher","Chercher un autre appartement","Préparer tout de suite le contrat","Corriger l'annonce"], e:"« Je peux lui demander de baisser un peu le loyer. »"} ]},
{ id:'d-b1-02', level:'B1', kind:{fr:"Entretien d'embauche",en:'Job interview',zh:'求职面试'}, title:'Travailler dans une librairie', who:{M:'Nicolas',F:'La directrice'},
  turns:[
   ['F',"Bonjour, Nicolas, asseyez-vous. Alors, pourquoi voulez-vous travailler dans notre librairie ?"],
   ['M',"Bonjour. D'abord parce que je suis passionné de lecture, mais surtout parce que j'aime conseiller les gens."],
   ['F',"Vous avez déjà travaillé dans la vente ?"],
   ['M',"Oui, pendant deux ans, dans un magasin de sport. J'ai appris à écouter les clients et à garder mon calme, même le samedi !"],
   ['F',"Pourquoi avez-vous quitté cet emploi ?"],
   ['M',"Le magasin a fermé. Depuis, j'ai suivi une formation pour apprendre à créer des sites internet."],
   ['F',"C'est intéressant. Justement, le nôtre est un peu vieux. Par contre, il faut travailler un dimanche sur deux. Est-ce que cela vous pose un problème ?"],
   ['M',"Non, à condition de le savoir à l'avance. Je suis bénévole dans une association, et je dois m'organiser."],
   ['F',"Bien sûr, le planning est fait un mois avant. Quand pourriez-vous commencer ?"],
   ['M',"Dès lundi prochain, si vous voulez !"],
   ['F',"Parfait. Je dois encore rencontrer deux candidats, et je vous appelle jeudi."]],
  qs:[
   {q:"Pourquoi Nicolas a-t-il quitté son ancien emploi ?",
    o:["Le magasin n'existe plus.","Il n'aimait pas la vente.","Il voulait être bénévole.","Il travaillait trop le samedi."], e:"« Le magasin a fermé. »"},
   {q:"Que pourrait-il apporter à la librairie ?",
    o:["Son aide pour le site internet","Son expérience de libraire","Ses contacts dans le sport","Ses connaissances en langues"], e:"« … j'ai suivi une formation pour apprendre à créer des sites internet. — Justement, le nôtre est un peu vieux. »"},
   {q:"À quelle condition accepte-t-il de travailler le dimanche ?",
    o:["Être prévenu à l'avance","Être mieux payé","Commencer plus tard","Ne pas travailler le samedi"], e:"« Non, à condition de le savoir à l'avance. »"} ]},
/* ───────────── B2 ───────────── */
{ id:'d-b2-01', level:'B2', kind:CO_CONV, title:'Quitter la ville ?', who:{M:'Le mari',F:'La femme'},
  turns:[
   ['F',"J'ai encore reçu une annonce pour une maison à la campagne. Regarde, il y a même un jardin !"],
   ['M',"Elle est magnifique, je ne dis pas le contraire. Mais tu te vois vraiment vivre à quarante kilomètres de tout ?"],
   ['F',"Honnêtement, oui. Je n'en peux plus du bruit, et on travaille tous les deux à distance trois jours par semaine."],
   ['M',"Trois jours, justement, pas cinq. Les deux autres jours, on passerait trois heures dans les transports. Sans parler du prix de l'essence."],
   ['F',"Certes, mais on économiserait sur le loyer. Et puis, pense aux enfants : ils pourraient jouer dehors au lieu d'être enfermés."],
   ['M',"Les enfants, parlons-en ! Léa vient d'entrer au collège, elle s'est enfin fait des amis. Je n'ai pas envie de tout recommencer."],
   ['F',"C'est vrai que le moment n'est pas idéal, je te l'accorde."],
   ['M',"Ce que je te propose, c'est de louer quelque chose là-bas pendant l'été. Si, au bout de deux mois, on en rêve encore, on en reparlera sérieusement."],
   ['F',"Un essai avant de se décider… Ça me paraît raisonnable. Mais promets-moi de jouer le jeu !"],
   ['M',"Promis. Je m'occuperai même du jardin."]],
  qs:[
   {q:"Pourquoi la femme veut-elle déménager ?",
    o:["Elle ne supporte plus le bruit.","Elle veut se rapprocher de son travail.","Elle souhaite changer de métier.","Elle veut habiter près de ses parents."], e:"« Je n'en peux plus du bruit. » Cette expression signifie qu'elle ne le supporte plus."},
   {q:"Quel argument le mari donne-t-il à propos de leur fille ?",
    o:["Elle perdrait ses nouveaux amis.","Elle n'aime pas la nature.","Elle changerait de niveau de classe.","Elle serait trop souvent seule à la maison."], e:"« Léa vient d'entrer au collège, elle s'est enfin fait des amis. Je n'ai pas envie de tout recommencer. »"},
   {q:"Que décident-ils finalement ?",
    o:["De faire un essai pendant l'été","D'acheter la maison de l'annonce","D'abandonner définitivement le projet","D'attendre que les enfants soient grands"], e:"« … louer quelque chose là-bas pendant l'été. — Un essai avant de se décider… »"} ]},
{ id:'d-b2-02', level:'B2', kind:{fr:'Interview',en:'Interview',zh:'采访'}, title:'Un collège sans téléphone', who:{M:'Le journaliste',F:'La directrice'},
  turns:[
   ['M',"Vous dirigez un collège où les téléphones sont interdits depuis un an, même pendant la récréation. Quel bilan en tirez-vous ?"],
   ['F',"Globalement positif, même si je me méfie des conclusions trop rapides. Ce qui m'a le plus frappée, c'est l'ambiance dans la cour : les élèves se parlent à nouveau."],
   ['M',"Et les résultats scolaires, se sont-ils améliorés ?"],
   ['F',"On me pose souvent la question, et je vais vous décevoir : il est beaucoup trop tôt pour le dire. En revanche, les professeurs constatent moins de conflits liés aux réseaux sociaux."],
   ['M',"Certains parents vous reprochent pourtant de couper leurs enfants du monde réel."],
   ['F',"Je comprends leur inquiétude, d'autant plus que beaucoup veulent pouvoir joindre leur enfant à tout moment. Nous avons donc installé une ligne téléphonique réservée aux familles."],
   ['M',"N'est-ce pas une façon d'éviter le vrai problème, à savoir l'éducation au numérique ?"],
   ['F',"Vous avez raison, interdire ne suffit pas. C'est pourquoi nous avons créé un atelier où les élèves apprennent à vérifier une information et à protéger leurs données."],
   ['M',"Si c'était à refaire, changeriez-vous quelque chose ?"],
   ['F',"Oui, j'associerais les élèves à la décision dès le départ. Ils l'ont vécue comme une punition, alors qu'ils avaient des idées très pertinentes."]],
  qs:[
   {q:"Qu'est-ce qui a le plus marqué la directrice ?",
    o:["Les élèves discutent davantage entre eux.","Les notes ont beaucoup augmenté.","Les professeurs sont moins fatigués.","Les parents viennent plus souvent."], e:"« Ce qui m'a le plus frappée, c'est l'ambiance dans la cour : les élèves se parlent à nouveau. »"},
   {q:"Que dit-elle des résultats scolaires ?",
    o:["On ne peut pas encore conclure.","Ils se sont nettement améliorés.","Ils ont légèrement baissé.","Ils ne l'intéressent pas."], e:"« … il est beaucoup trop tôt pour le dire. »"},
   {q:"Que ferait-elle différemment ?",
    o:["Elle consulterait les élèves plus tôt.","Elle autoriserait les téléphones en classe.","Elle demanderait l'avis des professeurs.","Elle supprimerait l'atelier numérique."], e:"« … j'associerais les élèves à la décision dès le départ. »"} ]}
];

CO_DOCS = CO_DOCS.concat(CO_DIALOGUES);

/* ── Logique ─────────────────────────────────────────────────── */
var coTab = 'conv';   // 'conv' = conversations, 'solo' = une seule voix
function coSetTab(t) { coTab = t; coRenderList(); }
var coState = { doc:null, q:0, score:0, audio:null, plays:0, rate:1 };

function _coL(fr, en, zh) { return lang==='en' ? en : lang==='zh' ? zh : fr; }
function _coGet() { try { return JSON.parse(localStorage.getItem('ff_co') || '{}'); } catch(e) { return {}; } }
function _coSave(id, score, total) {
  var d = _coGet(), prev = d[id], best = prev ? Math.max(prev.s, score) : score;
  d[id] = { s:best, t:total };
  try { localStorage.setItem('ff_co', JSON.stringify(d)); } catch(e) {}
  return prev ? Math.max(0, score - prev.s) : score;   // bonnes réponses en plus : pas d'XP en boucle
}
function _coView(open) {
  document.getElementById('co-list').style.display = open ? 'none' : '';
  document.getElementById('co-view').style.display = open ? '' : 'none';
}
function _coFmt(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s/60) + ':' + ('0' + s%60).slice(-2); }

/* Liste des documents : onglet « Compréhension orale » */
function coRenderList() {
  var box = document.getElementById('co-list');
  if (!box) return;
  coStop();
  _coView(false);
  var ready = CO_DOCS.filter(function(d) { return CO_READY.indexOf(d.id) !== -1; });
  var docs = ready.filter(function(d) { return !!d.turns === (coTab === 'conv'); });
  var done = _coGet(), html =
    '<button class="back-btn" onclick="showTab(\'pratique\')">← ' + _coL('Pratiquer','Practice','练习') + '</button>' +
    '<div class="dlg-header-title">' + _coL('Compréhension orale','Listening comprehension','听力理解') + '</div>' +
    '<div class="dlg-header-sub">' + _coL('Écoute Leo, puis réponds aux questions, comme au TCF et au TEF.',
      'Listen to Leo, then answer the questions, like in the TCF and TEF.','听Leo的录音，然后像TCF和TEF考试一样回答问题。') + '</div>';
  html += '<div class="co-tabs" role="tablist">' + [
      ['conv', _coL('Conversations','Conversations','对话')],
      ['solo', _coL('Une seule voix','One speaker','单人录音')]
    ].map(function(t) {
      var n = ready.filter(function(d) { return !!d.turns === (t[0] === 'conv'); }).length;
      return '<button role="tab" aria-selected="' + (coTab === t[0]) + '" class="co-tab' + (coTab === t[0] ? ' on' : '') + '" onclick="coSetTab(\'' + t[0] + '\')">' + t[1] + ' <span>' + n + '</span></button>';
    }).join('') + '</div>';
  CO_LEVELS.forEach(function(lv) {
    var items = docs.filter(function(d) { return d.level === lv.level; });
    if (!items.length) return;
    html += '<div class="co-lvl"><span class="co-badge" style="background:' + lv.color + '">' + lv.level + '</span>' + _coL(lv.fr, lv.en, lv.zh) + '</div>';
    items.forEach(function(d) {
      var r = done[d.id];
      html += '<button class="co-item" onclick="coOpen(\'' + d.id + '\')"><span class="co-item-txt"><span class="co-item-title" lang="fr">' + _esc(d.title) +
        '</span><span class="co-item-kind">' + _esc(_coL(d.kind.fr, d.kind.en, d.kind.zh)) + '</span></span>' +
        (r ? '<span class="co-score' + (r.s === r.t ? ' full' : '') + '">' + r.s + '/' + r.t + '</span>' : '<span class="co-go">›</span>') + '</button>';
    });
  });
  html += '<div class="co-note">' + (coTab === 'conv' ? _coL('Voix de Leo et voix féminine, reproduites par IA.','Leo\'s voice and a female voice, both generated with AI.','Leo的声音和女声均由AI合成。') : _coL('Voix de Leo, reproduite par IA.','Leo\'s voice, reproduced with AI.','Leo的声音，由AI合成。')) + '</div>';
  box.innerHTML = html;
}

function coStop() {
  if (coState.audio) { try { coState.audio.pause(); } catch(e) {} }
  coState.audio = null;
}

function coOpen(id) {
  var d = CO_DOCS.filter(function(x) { return x.id === id; })[0];
  if (!d) return;
  if (typeof stopFr === 'function') stopFr();
  coStop();
  coState = { doc:d, q:0, score:0, plays:0, rate:coState.rate || 1, audio:new Audio('/audio/co/' + d.id + '.mp3') };
  var a = coState.audio;
  a.preload = 'auto';
  var lv = CO_LEVELS.filter(function(l) { return l.level === d.level; })[0];
  document.getElementById('co-view').innerHTML =
    '<button class="back-btn" onclick="coBack()" aria-label="' + _coL('Retour','Back','返回') + '">←</button>' +
    '<div class="ecoute-player-card">' +
      '<div class="ecoute-level-badge" style="background:' + lv.color + '">' + d.level + ' · ' + _esc(_coL(d.kind.fr, d.kind.en, d.kind.zh)) + '</div>' +
      '<div class="co-title" lang="fr">' + _esc(d.title) + '</div>' +
      '<button class="ecoute-play-btn" id="co-play" onclick="coToggle()"></button>' +
      '<div class="ecoute-play-label" id="co-label" aria-live="polite"></div>' +
      '<input type="range" id="co-seek" min="0" max="1000" value="0" aria-label="' + _coL('Position dans l\'audio','Audio position','播放进度') + '">' +
      '<div class="co-time"><span id="co-cur">0:00</span><span id="co-dur">–:––</span></div>' +
      '<div class="co-ctrl"><button class="tts-speed-btn" onclick="coBack10()">↺ 10 s</button>' +
      '<button class="tts-speed-btn' + (coState.rate < 1 ? ' slow' : '') + '" id="co-rate" onclick="coRate()">' + _coL('Plus lent','Slower','慢速') + '</button></div>' +
    '</div><div id="co-body"></div>';
  a.playbackRate = coState.rate;
  var seek = document.getElementById('co-seek');
  a.onloadedmetadata = function() { document.getElementById('co-dur').textContent = _coFmt(a.duration); };
  a.ontimeupdate = function() {
    if (a !== coState.audio || !a.duration) return;
    seek.value = Math.round(a.currentTime / a.duration * 1000);
    document.getElementById('co-cur').textContent = _coFmt(a.currentTime);
  };
  a.onplay = a.onpause = function() { if (a === coState.audio) coPlayUI(); };
  a.onended = function() { if (a === coState.audio) { coState.plays++; coPlayUI(); } };
  a.onerror = function() {
    if (a !== coState.audio) return;
    document.getElementById('co-label').textContent = _coL('Audio indisponible. Vérifie ta connexion et réessaie.','Audio unavailable. Check your connection and try again.','音频不可用，请检查网络后重试。');
  };
  seek.oninput = function() { if (a.duration) a.currentTime = seek.value / 1000 * a.duration; };
  _coView(true);
  coPlayUI();
  coQuestion();
  window.scrollTo(0, 0);
}
function coPlayUI() {
  var a = coState.audio, b = document.getElementById('co-play'), l = document.getElementById('co-label');
  if (!a || !b) return;
  var on = !a.paused && !a.ended;
  b.className = 'ecoute-play-btn' + (on ? ' playing' : '');
  b.innerHTML = on ? '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
                   : '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  b.setAttribute('aria-label', on ? 'Pause' : _coL('Écouter','Play','播放'));
  l.textContent = on ? _coL('Lecture…','Playing…','播放中…')
    : coState.plays ? _coL('Écouter encore','Listen again','再听一次')
    : _coL('Lis les questions, puis écoute','Read the questions, then listen','先看问题，再听录音');
}
function coToggle() {
  var a = coState.audio; if (!a) return;
  if (a.paused || a.ended) {
    a.playbackRate = coState.rate;
    if (a.error) a.load();
    var p = a.play(); if (p && p.catch) p.catch(function() {});
  } else a.pause();
}
function coBack10() { var a = coState.audio; if (a) a.currentTime = Math.max(0, a.currentTime - 10); }
function coRate() {
  coState.rate = coState.rate < 1 ? 1 : 0.8;
  if (coState.audio) coState.audio.playbackRate = coState.rate;
  document.getElementById('co-rate').classList.toggle('slow', coState.rate < 1);
}

function coQuestion() {
  var d = coState.doc, q = d.qs[coState.q], good = q.o[0];
  var opts = /^(À )?\d/.test(good) ? q.o.slice().sort(function(x, y) {          // heures, prix… : ordre croissant
      return x.localeCompare(y, 'fr', { numeric:true }); }) : _shuffle(q.o.slice());
  var help = lang==='en' ? q.en : lang==='zh' ? q.zh : '';
  var body = document.getElementById('co-body');
  body.innerHTML = '<div class="ecoute-prog-txt">Question ' + (coState.q + 1) + ' / ' + d.qs.length + '</div>' +
    '<div class="co-q" lang="fr">' + _esc(q.q) + '</div>' + (help ? '<div class="co-help">' + _esc(help) + '</div>' : '') +
    '<div class="dlg-choices-area" id="co-opts"></div><div id="co-fb" aria-live="polite"></div>';
  var area = document.getElementById('co-opts');
  opts.forEach(function(o) {
    var b = document.createElement('button');
    b.className = 'dlg-choice-btn'; b.lang = 'fr'; b.textContent = o;
    b.onclick = function() { coAnswer(b, o === good, good); };
    area.appendChild(b);
  });
}
function coAnswer(btn, ok, good) {
  var d = coState.doc, q = d.qs[coState.q], last = coState.q === d.qs.length - 1;
  if (ok) { coState.score++; if (typeof playTickSound === 'function') playTickSound(); }
  Array.prototype.forEach.call(document.getElementById('co-opts').children, function(b) {
    b.disabled = true;
    if (b.textContent === good) b.classList.add('selected-good');
    else if (b === btn) b.classList.add('selected-bad');
  });
  document.getElementById('co-fb').innerHTML =
    '<div class="dlg-feedback-area ' + (ok ? 'good' : 'bad') + '"><strong>' + (ok ? _coL('Bonne réponse !','Correct!','正确！') : _coL('Pas tout à fait.','Not quite.','不太对。')) +
    '</strong><br><span lang="fr">' + _esc(q.e) + '</span></div>' +
    '<button class="dlg-next-btn" onclick="' + (last ? 'coResult()' : 'coNext()') + '">' + (last ? _coL('Voir mon résultat','See my result','查看结果') : _coL('Question suivante','Next question','下一题')) + '</button>';
}
function coNext() { coState.q++; coQuestion(); }
function coResult() {
  var d = coState.doc, n = d.qs.length, s = coState.score, gain = _coSave(d.id, s, n);
  if (gain && typeof addBonusXP === 'function') addBonusXP(gain * 5);
  var msg = s === n ? _coL('Tu as tout compris. Passe au document suivant !','You understood everything. Try the next one!','你全都听懂了，继续下一段吧！')
    : _coL('Réécoute l\'audio en lisant le texte, puis recommence.','Listen again while reading the text, then retry.','边看文本边再听一遍，然后重试。');
  document.getElementById('co-body').innerHTML =
    '<div class="dlg-result-card co-res"><div class="dlg-result-title">' + s + ' / ' + n + '</div><div class="dlg-result-tips">' + msg + '</div>' +
    '<button class="dlg-retry-btn" onclick="coOpen(\'' + d.id + '\')">' + _coL('Recommencer','Retry','重试') + '</button>' +
    '<button class="dlg-back-btn2" onclick="coBack()">' + _coL('Tous les documents','All recordings','所有录音') + '</button></div>' +
    '<div class="co-script"><div class="co-h3">' + _coL('Le texte de l\'audio','Transcript','录音文本') + '</div>' +
    (d.turns ? d.turns.map(function(t) { return '<p class="co-turn" lang="fr"><strong class="co-' + t[0] + '">' + _esc(d.who[t[0]]) + '</strong>' + _esc(t[1]) + '</p>'; }).join('')
             : '<p lang="fr">' + _esc(d.text) + '</p>') + '</div>';
}
function coBack() { coRenderList(); window.scrollTo(0, 0); }
