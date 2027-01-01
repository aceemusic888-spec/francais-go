/* ═══════════════════════════════════════════════════════════════
   js/data-practice.js — Dialogues, verbes conjugués, exercices d'écoute
═══════════════════════════════════════════════════════════════ */

var dlgData = [
  {
    id: 'restaurant',
    emoji: '🍽️',
    level: 'A1',
    nameKey: { en: 'At the Restaurant', fr: 'Au restaurant', zh: '在餐厅' },
    descKey: { en: 'Order a meal and pay', fr: 'Commander un repas et régler', zh: '点餐和结账' },
    npcKey:  { en: 'Waiter', fr: 'Serveur', zh: '服务员' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Good evening! Do you have a reservation?', fr: 'Bonsoir ! Vous avez réservé ?', zh: '晚上好！您有预订吗？' },
        choices: [
          { text: { en: 'Yes, a table for two under "Martin".', fr: 'Oui, une table pour deux au nom de Martin.', zh: '是的，以"Martin"预订了两人桌。' }, score: 3,
            fb: { en: 'Perfect! Natural and polite.', fr: 'Parfait ! Naturel et poli.', zh: '完美！自然礼貌。' } },
          { text: { en: 'No, but we are two people.', fr: 'Non, mais nous sommes deux.', zh: '没有，但我们是两个人。' }, score: 2,
            fb: { en: 'OK, but you could add "Is that possible?"', fr: "Acceptable, mais ajoutez \"C'est possible ?\"", zh: '可以，但可以加上"可以吗？"' } },
          { text: { en: 'I want to eat.', fr: 'Je veux manger.', zh: '我要吃饭。' }, score: 0,
            fb: { en: 'Too direct. Try to be more polite.', fr: 'Trop direct. En français, on est plus poli.', zh: '太直接了，应该更礼貌。' } }
        ]
      },
      {
        npc: { en: 'Of course! Would you like the menu?', fr: 'Bien sûr ! Vous désirez la carte ?', zh: '当然！您需要菜单吗？' },
        choices: [
          { text: { en: 'Yes please, and could we see the wine list?', fr: "Oui s'il vous plaît, et la carte des vins aussi ?", zh: '是的，谢谢，还有酒单吗？' }, score: 3,
            fb: { en: 'Excellent! Polite and complete.', fr: 'Excellent ! Poli et complet.', zh: '很好！礼貌而完整。' } },
          { text: { en: 'Yes, the menu please.', fr: "Oui, la carte s'il vous plaît.", zh: '是的，菜单请。' }, score: 2,
            fb: { en: 'Correct and polite. Good job.', fr: 'Correct et poli. Bien.', zh: '正确且礼貌，不错。' } },
          { text: { en: 'Give me the menu.', fr: 'Donnez-moi la carte.', zh: '给我菜单。' }, score: 0,
            fb: { en: '"Donnez-moi" without "please" sounds rude.', fr: "\"Donnez-moi\" sans \"s'il vous plaît\" est impoli.", zh: '没有"请"听起来很无礼。' } }
        ]
      },
      {
        npc: { en: 'Are you ready to order?', fr: 'Vous avez choisi ?', zh: '您准备好点菜了吗？' },
        choices: [
          { text: { en: "Yes! I'll have the salmon and a glass of white wine.", fr: 'Oui ! Je vais prendre le saumon et un verre de vin blanc.', zh: '好了！我要三文鱼和一杯白葡萄酒。' }, score: 3,
            fb: { en: 'Perfect! "Je vais prendre" is the natural way to order.', fr: '"Je vais prendre" est la formule naturelle pour commander.', zh: '"Je vais prendre"是自然的点餐方式。' } },
          { text: { en: "I'd like the steak, please.", fr: "Je voudrais le steak, s'il vous plaît.", zh: '请给我牛排。' }, score: 3,
            fb: { en: '"Je voudrais" is also perfect — very polite.', fr: '"Je voudrais" est également parfait — très poli.', zh: '"Je voudrais"也很好——非常礼貌。' } },
          { text: { en: 'Not ready yet.', fr: 'Pas encore prêt.', zh: '还没好。' }, score: 1,
            fb: { en: 'A bit abrupt. Better: "Un moment s\'il vous plaît !"', fr: 'Un peu brusque. Mieux : "Un moment s\'il vous plaît !"', zh: '有点唐突。最好说："Un moment s\'il vous plaît !"' } }
        ]
      },
      {
        npc: { en: 'Would you like anything for dessert?', fr: 'Et comme dessert ?', zh: '甜点要什么？' },
        choices: [
          { text: { en: "I'll have the crème brûlée, please.", fr: "Je prendrai la crème brûlée, s'il vous plaît.", zh: '我要焦糖布丁，谢谢。' }, score: 3,
            fb: { en: 'Great! The future "prendrai" is elegant for ordering.', fr: 'Très bien ! Le futur "prendrai" est élégant pour commander.', zh: '很好！用将来时"prendrai"点餐很优雅。' } },
          { text: { en: 'No thank you, just the check please.', fr: "Non merci, l'addition s'il vous plaît.", zh: '不用了，谢谢，请结账。' }, score: 3,
            fb: { en: 'Excellent! "L\'addition" is how you ask for the check.', fr: '"L\'addition" c\'est le mot juste.', zh: '"L\'addition"是请结账的正确说法。' } },
          { text: { en: 'Give me something sweet.', fr: 'Donnez-moi quelque chose de sucré.', zh: '给我点甜的。' }, score: 0,
            fb: { en: 'Too vague and direct. Be specific and polite.', fr: 'Trop vague et direct. Soyez précis et poli.', zh: '太含糊直接了，需要具体且礼貌。' } }
        ]
      }
    ]
  },
  {
    id: 'gare',
    emoji: '🚂',
    level: 'A2',
    nameKey: { en: 'At the Train Station', fr: 'À la gare', zh: '在火车站' },
    descKey: { en: 'Buy a ticket and find your platform', fr: 'Acheter un billet et trouver son quai', zh: '购票和找站台' },
    npcKey:  { en: 'Agent', fr: 'Agent', zh: '工作人员' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Hello, how can I help you?', fr: 'Bonjour, je peux vous aider ?', zh: '您好，有什么可以帮您？' },
        choices: [
          { text: { en: 'Hello! I\'d like a ticket to Lyon, please.', fr: "Bonjour ! Je voudrais un billet pour Lyon, s'il vous plaît.", zh: '您好！我想要一张去里昂的票，谢谢。' }, score: 3,
            fb: { en: 'Perfect! Always start with "Bonjour" in France.', fr: 'Parfait ! En France, commencez toujours par "Bonjour".', zh: '完美！在法国，总是先说"Bonjour"。' } },
          { text: { en: 'A ticket to Lyon.', fr: 'Un billet pour Lyon.', zh: '一张去里昂的票。' }, score: 1,
            fb: { en: 'Missing "Bonjour" — always greet first in France.', fr: 'Il manque "Bonjour" — toujours saluer d\'abord en France.', zh: '缺少"Bonjour"——在法国要先打招呼。' } },
          { text: { en: 'Is there a train to Paris?', fr: 'Y a-t-il un train pour Paris ?', zh: '有去巴黎的火车吗？' }, score: 2,
            fb: { en: 'Polite question but try to say what you actually want.', fr: 'Question polie, mais dites plutôt ce que vous voulez.', zh: '礼貌的问题，但最好直接说出您想要什么。' } }
        ]
      },
      {
        npc: { en: 'One way or return?', fr: 'Aller simple ou aller-retour ?', zh: '单程还是往返？' },
        choices: [
          { text: { en: "A return ticket, please. I'm coming back on Sunday.", fr: "Un aller-retour s'il vous plaît. Je reviens dimanche.", zh: '往返票，谢谢。我周日回来。' }, score: 3,
            fb: { en: 'Great! You gave all necessary info at once.', fr: 'Excellent ! Vous avez donné toutes les infos nécessaires.', zh: '很好！您一次给出了所有必要信息。' } },
          { text: { en: 'One way.', fr: 'Aller simple.', zh: '单程。' }, score: 2,
            fb: { en: 'Correct but a bit short. Add "please" to be polite.', fr: "Correct mais un peu court. Ajoutez \"s'il vous plaît\".", zh: '正确但稍短，加上"谢谢"会更礼貌。' } },
          { text: { en: 'What does aller-retour mean?', fr: 'Qu\'est-ce que ça veut dire aller-retour ?', zh: '"往返"是什么意思？' }, score: 1,
            fb: { en: 'Aller-retour = round trip! Good to ask but learn key travel vocabulary.', fr: 'Aller-retour = round trip ! Bon reflexe de demander.', zh: '"往返"=round trip！问一下很好，但要学关键旅行词汇。' } }
        ]
      },
      {
        npc: { en: 'First or second class?', fr: 'Première ou deuxième classe ?', zh: '一等座还是二等座？' },
        choices: [
          { text: { en: 'Second class please. How much is it?', fr: "Deuxième classe s'il vous plaît. C'est combien ?", zh: '二等座，谢谢。多少钱？' }, score: 3,
            fb: { en: 'Perfect combination — choice + question!', fr: 'Combinaison parfaite — choix + question !', zh: '完美组合——选择+询问价格！' } },
          { text: { en: 'First class.', fr: 'Première classe.', zh: '一等座。' }, score: 2,
            fb: { en: 'Clear answer. Add "s\'il vous plaît" for politeness.', fr: "Réponse claire. N'oubliez pas \"s'il vous plaît\".", zh: '回答清楚，记得加"谢谢"更礼貌。' } },
          { text: { en: 'Is the train fast?', fr: 'Est-ce que le train est rapide ?', zh: '火车快吗？' }, score: 0,
            fb: { en: "Off-topic! Answer the agent's direct question first.", fr: 'Hors sujet ! Répondez d\'abord à la question de l\'agent.', zh: '跑题了！先回答工作人员的问题。' } }
        ]
      },
      {
        npc: { en: "That's 47 euros. Platform 5, departure at 14:32.", fr: 'Ça fait 47 euros. Quai 5, départ à 14h32.', zh: '47欧元。5号站台，14:32出发。' },
        choices: [
          { text: { en: 'Thank you very much. Do I have time to grab a coffee?', fr: "Merci beaucoup. J'ai le temps de prendre un café ?", zh: '非常感谢。我有时间喝咖啡吗？' }, score: 3,
            fb: { en: 'Excellent! Natural end to the conversation.', fr: 'Excellent ! Fin naturelle de la conversation.', zh: '很好！对话的自然结尾。' } },
          { text: { en: 'Thank you, goodbye.', fr: 'Merci, au revoir.', zh: '谢谢，再见。' }, score: 2,
            fb: { en: 'Polite and correct. Well done.', fr: 'Poli et correct. Bien fait.', zh: '礼貌正确，做得好。' } },
          { text: { en: 'Why is it so expensive?', fr: "Pourquoi c'est si cher ?", zh: '为什么这么贵？' }, score: 0,
            fb: { en: 'Impolite in this context!', fr: 'Impoli dans ce contexte !', zh: '在此语境中不礼貌！' } }
        ]
      }
    ]
  },
  {
    id: 'hotel',
    emoji: '🏨',
    level: 'A2',
    nameKey: { en: 'At the Hotel', fr: "À l'hôtel", zh: '在酒店' },
    descKey: { en: 'Check in and handle a problem', fr: "S'enregistrer et gérer un problème", zh: '入住和解决问题' },
    npcKey:  { en: 'Receptionist', fr: 'Réceptionniste', zh: '前台' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Good evening, welcome! Do you have a reservation?', fr: 'Bonsoir, bienvenue ! Vous avez une réservation ?', zh: '晚上好，欢迎！您有预订吗？' },
        choices: [
          { text: { en: 'Good evening! Yes, under the name Dupont, two nights.', fr: 'Bonsoir ! Oui, au nom de Dupont, pour deux nuits.', zh: '晚上好！是的，以"Dupont"名义预订了两晚。' }, score: 3,
            fb: { en: 'Perfect! You gave all the needed info right away.', fr: "Parfait ! Vous avez donné toutes les infos d'emblée.", zh: '完美！您一下子给出了所有必要信息。' } },
          { text: { en: 'Yes, I reserved online.', fr: "Oui, j'ai réservé sur Internet.", zh: '是的，我在网上预订了。' }, score: 2,
            fb: { en: 'Good, but also say your name and number of nights.', fr: 'Bien, mais indiquez aussi votre nom et le nombre de nuits.', zh: '好的，但也要说您的名字和住几晚。' } },
          { text: { en: 'I want a room.', fr: 'Je veux une chambre.', zh: '我要一个房间。' }, score: 0,
            fb: { en: 'Too direct. Say "Bonsoir" and give your reservation details.', fr: 'Trop direct. Dites "Bonsoir" et donnez vos détails de réservation.', zh: '太直接了。先说"晚上好"并给出预订信息。' } }
        ]
      },
      {
        npc: { en: 'Your room is 214. Breakfast 7–10 AM. Need help with luggage?', fr: 'Votre chambre est le 214. Petit-déjeuner de 7h à 10h. Vous avez besoin d\'aide pour vos bagages ?', zh: '您的房间是214号。早餐7到10点。需要帮助搬行李吗？' },
        choices: [
          { text: { en: "Thank you! No need. Could I have the WiFi password?", fr: "Merci ! Non merci, ça ira. Le code WiFi s'il vous plaît ?", zh: '谢谢！不需要。请问WiFi密码是什么？' }, score: 3,
            fb: { en: 'Great! Polite refusal + asking for WiFi is very natural.', fr: 'Super ! Refus poli + demande du WiFi, très naturel.', zh: '很好！礼貌地拒绝并询问WiFi，非常自然。' } },
          { text: { en: 'Yes please, I have a heavy suitcase.', fr: "Oui s'il vous plaît, j'ai une valise lourde.", zh: '好的，谢谢，我有个很重的行李箱。' }, score: 3,
            fb: { en: 'Perfect! Accepting help politely with an explanation.', fr: "Parfait ! Accepter de l'aide poliment avec une explication.", zh: '完美！礼貌地接受帮助并说明原因。' } },
          { text: { en: 'OK.', fr: 'OK.', zh: '好。' }, score: 1,
            fb: { en: 'Too terse. Always acknowledge and respond properly.', fr: 'Trop bref. Répondez toujours correctement.', zh: '太简短了。要给出适当的回应。' } }
        ]
      },
      {
        npc: { en: '(Next morning) Good morning! Is everything OK with your room?', fr: '(Le lendemain matin) Bonjour ! Tout va bien dans votre chambre ?', zh: '（第二天早上）早上好！房间一切都好吗？' },
        choices: [
          { text: { en: "Actually, the air conditioning isn't working. Could you send someone?", fr: "En fait, la climatisation ne fonctionne pas. Pourriez-vous envoyer quelqu'un ?", zh: '其实，空调不工作了。能派人来看看吗？' }, score: 3,
            fb: { en: 'Excellent! "Pourriez-vous" (conditional) is very polite for requests.', fr: '"Pourriez-vous" (conditionnel) est très poli pour les demandes.', zh: '"Pourriez-vous"（条件式）是表达请求最礼貌的方式。' } },
          { text: { en: 'The AC is broken.', fr: 'La clim est cassée.', zh: '空调坏了。' }, score: 1,
            fb: { en: 'Conveys the problem but sounds abrupt. Add a polite request.', fr: "Le problème est clair mais c'est brusque. Ajoutez une demande polie.", zh: '传达了问题但听起来唐突，加上礼貌的请求。' } },
          { text: { en: 'Everything is perfect, thank you!', fr: 'Tout est parfait, merci !', zh: '一切都很完美，谢谢！' }, score: 2,
            fb: { en: "Polite and positive — great if it's true!", fr: "Poli et positif — parfait si c'est vrai !", zh: '礼貌积极——如果真是这样就太好了！' } }
        ]
      },
      {
        npc: { en: "Of course, sorry for the inconvenience. What time are you checking out?", fr: 'Bien sûr, je suis désolé pour le désagrément. À quelle heure partez-vous ?', zh: '当然，对于不便我们深感抱歉。您什么时候退房？' },
        choices: [
          { text: { en: 'Around 11 AM. Is late check-out possible?', fr: 'Vers 11h. Est-il possible de partir un peu plus tard ?', zh: '大约11点。能晚退房一会儿吗？' }, score: 3,
            fb: { en: '"Est-il possible de..." is a perfect polite way to make a request.', fr: '"Est-il possible de..." est une formulation parfaite pour une demande polie.', zh: '"Est-il possible de..."是礼貌请求的完美表达。' } },
          { text: { en: 'At noon.', fr: 'À midi.', zh: '中午。' }, score: 2,
            fb: { en: 'Clear and direct. Correct answer.', fr: 'Clair et direct. Réponse correcte.', zh: '清晰直接，回答正确。' } },
          { text: { en: "I don't know yet.", fr: 'Je ne sais pas encore.', zh: '还不知道。' }, score: 1,
            fb: { en: 'Understandable but try to give a rough time.', fr: 'Compréhensible mais essayez de donner une heure approximative.', zh: '可以理解，但尽量给出大概时间。' } }
        ]
      }
    ]
  },
  {
    id: 'medecin',
    emoji: '👨‍⚕️',
    level: 'B1',
    nameKey: { en: 'At the Doctor', fr: 'Chez le médecin', zh: '看医生' },
    descKey: { en: 'Describe symptoms and understand advice', fr: 'Décrire ses symptômes et comprendre les conseils', zh: '描述症状并理解建议' },
    npcKey:  { en: 'Doctor', fr: 'Médecin', zh: '医生' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Good morning! What brings you in today?', fr: 'Bonjour ! Qu\'est-ce qui vous amène ?', zh: '早上好！您今天来是因为什么？' },
        choices: [
          { text: { en: "I've had a sore throat and fever for two days.", fr: "J'ai mal à la gorge et de la fièvre depuis deux jours.", zh: '我喉咙痛和发烧已经两天了。' }, score: 3,
            fb: { en: 'Perfect! "J\'ai mal à..." + duration is exactly what doctors need.', fr: '"J\'ai mal à..." + durée, c\'est exactement ce dont un médecin a besoin.', zh: '"J\'ai mal à..."加上持续时间，正是医生需要的信息。' } },
          { text: { en: "I'm sick.", fr: 'Je suis malade.', zh: '我生病了。' }, score: 1,
            fb: { en: 'Too vague — describe your symptoms specifically.', fr: 'Trop vague — décrivez précisément vos symptômes.', zh: '太笼统了——具体描述您的症状。' } },
          { text: { en: 'I feel bad since yesterday.', fr: 'Je me sens mal depuis hier.', zh: '从昨天开始我感觉不好。' }, score: 2,
            fb: { en: 'Good start but be more specific about which symptoms.', fr: 'Bon début mais soyez plus précis sur les symptômes.', zh: '好的开始，但请更具体地说明哪些症状。' } }
        ]
      },
      {
        npc: { en: 'Any other symptoms? Cough or headache?', fr: 'Vous avez d\'autres symptômes ? De la toux ou des maux de tête ?', zh: '您还有其他症状吗？咳嗽或头痛？' },
        choices: [
          { text: { en: "Yes, I have a slight cough and I'm very tired.", fr: "Oui, j'ai une légère toux et je suis très fatigué(e).", zh: '是的，我有点轻微咳嗽，也非常疲倦。' }, score: 3,
            fb: { en: 'Excellent! "Légère" (slight) shows a good vocabulary level.', fr: 'Excellent ! "Légère" montre un bon niveau de vocabulaire.', zh: '"Légère"（轻微的）显示了良好的词汇水平。' } },
          { text: { en: 'Yes, I have a headache too.', fr: "Oui, j'ai aussi mal à la tête.", zh: '是的，我也头痛。' }, score: 2,
            fb: { en: 'Good, but could mention if mild or severe.', fr: 'Bien, mais précisez si c\'est léger ou fort.', zh: '不错，但可以说明是轻微还是严重。' } },
          { text: { en: 'No, nothing else.', fr: "Non, rien d'autre.", zh: '没有，没有其他了。' }, score: 2,
            fb: { en: "Clear answer. If you have symptoms don't forget to mention them.", fr: "Réponse claire. N'oubliez pas de mentionner tous vos symptômes.", zh: '回答清楚，但如果有症状别忘记提及。' } }
        ]
      },
      {
        npc: { en: "It looks like a throat infection. I'll prescribe antibiotics. Any allergies?", fr: "On dirait une angine. Je vais vous prescrire des antibiotiques. Vous avez des allergies ?", zh: '看起来是咽炎。我给您开抗生素。您有过敏症状吗？' },
        choices: [
          { text: { en: "I'm allergic to penicillin.", fr: 'Je suis allergique à la pénicilline.', zh: '我对青霉素过敏。' }, score: 3,
            fb: { en: 'Critical info! "Je suis allergique à..." is essential vocabulary.', fr: '"Je suis allergique à..." est un vocabulaire essentiel.', zh: '关键信息！"Je suis allergique à..."是重要词汇。' } },
          { text: { en: 'No allergies.', fr: "Pas d'allergies.", zh: '没有过敏。' }, score: 2,
            fb: { en: 'Correct. You could also say "Non, aucune allergie."', fr: 'Correct. Vous pouvez aussi dire "Non, aucune allergie."', zh: '正确。也可以说"Non, aucune allergie."' } },
          { text: { en: 'What are antibiotics?', fr: "C'est quoi des antibiotiques ?", zh: '抗生素是什么？' }, score: 0,
            fb: { en: 'Important to know "antibiotiques" — a common prescription word.', fr: '"Antibiotiques" est un mot essentiel à connaître.', zh: '需要知道"antibiotiques"——这是常见的处方词。' } }
        ]
      },
      {
        npc: { en: 'Take these 3 times a day for 7 days, and rest. Any questions?', fr: 'Prenez-les 3 fois par jour pendant 7 jours, et reposez-vous. Des questions ?', zh: '一天三次，服用7天，并且注意休息。有问题吗？' },
        choices: [
          { text: { en: 'Should I take them with food? And can I go back to work tomorrow?', fr: "Je dois les prendre avec de la nourriture ? Et je peux reprendre le travail demain ?", zh: '我需要随餐服用吗？明天可以回去工作吗？' }, score: 3,
            fb: { en: 'Great! Asking the right practical questions.', fr: 'Super ! Vous posez les bonnes questions pratiques.', zh: '很好！提出了正确的实际问题。' } },
          { text: { en: "No, that's clear. Thank you Doctor.", fr: "Non, c'est clair. Merci Docteur.", zh: '没有，很清楚了。谢谢医生。' }, score: 2,
            fb: { en: 'Polite and correct. "Merci Docteur" is the standard way to end.', fr: '"Merci Docteur" est la formule standard.', zh: '"Merci Docteur"是标准的结束语。' } },
          { text: { en: 'Can you write it down?', fr: 'Vous pouvez écrire ça ?', zh: '您能写下来吗？' }, score: 1,
            fb: { en: 'Understandable, but doctors give written prescriptions anyway!', fr: 'Compréhensible, mais les médecins donnent des ordonnances écrites de toute façon !', zh: '可以理解，但医生无论如何都会开书面处方的！' } }
        ]
      }
    ]
  },
  {
    id: 'marche',
    emoji: '🛒',
    level: 'A1',
    nameKey: { en: 'At the Market', fr: 'Au marché', zh: '在市场' },
    descKey: { en: 'Buy fresh produce', fr: 'Acheter des produits frais', zh: '购买新鲜食品' },
    npcKey:  { en: 'Vendor', fr: 'Vendeur', zh: '摊主' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Hello! Everything is fresh from this morning!', fr: 'Bonjour ! Tout est frais du matin !', zh: '你好！所有东西都是今早新鲜的！' },
        choices: [
          { text: { en: "Hello! I'd like a kilo of tomatoes please.", fr: "Bonjour ! Je voudrais un kilo de tomates, s'il vous plaît.", zh: '你好！我想要一公斤西红柿，谢谢。' }, score: 3,
            fb: { en: 'Perfect! Specific quantity + "s\'il vous plaît" = ideal.', fr: '"s\'il vous plaît" = idéal.', zh: '完美！具体数量加上"谢谢"=理想。' } },
          { text: { en: 'What do you have?', fr: "Qu'est-ce que vous avez ?", zh: '你有什么？' }, score: 2,
            fb: { en: "Fine if you're browsing — but don't forget \"Bonjour\" first!", fr: 'OK si vous cherchez — mais n\'oubliez pas "Bonjour" d\'abord !', zh: '如果在逛的话没问题——但别忘了先说"Bonjour"！' } },
          { text: { en: 'Tomatoes, how much?', fr: "Les tomates, c'est combien ?", zh: '西红柿多少钱？' }, score: 1,
            fb: { en: 'Acceptable but skipped the greeting — in France always say "Bonjour" first.', fr: 'Acceptable mais pas de salutation — "Bonjour" d\'abord en France.', zh: '可以，但没有打招呼——在法国一定要先说"Bonjour"。' } }
        ]
      },
      {
        npc: { en: 'Nice tomatoes, 2.50€ per kilo. Anything else?', fr: "Belles tomates, 2,50€ le kilo. Et avec ça ?", zh: '漂亮的西红柿，每公斤2.50欧元。还需要别的吗？' },
        choices: [
          { text: { en: 'Yes, do you have zucchini? And some fresh basil if possible.', fr: 'Oui, vous avez des courgettes ? Et du basilic frais si possible.', zh: '是的，您有西葫芦吗？如果可以的话，还要新鲜罗勒。' }, score: 3,
            fb: { en: '"If possible" is very natural French.', fr: '"Si possible" rend la demande très naturelle en français.', zh: '"Si possible"（如果可以的话）让请求非常自然。' } },
          { text: { en: "No that's all, thank you.", fr: "Non merci, c'est tout.", zh: '不了，谢谢，就这些。' }, score: 2,
            fb: { en: '"C\'est tout" is the perfect phrase to end your order.', fr: '"C\'est tout" est la formule parfaite pour terminer votre commande.', zh: '"C\'est tout"是结束点单的完美短语。' } },
          { text: { en: 'Are they organic?', fr: 'Elles sont bio ?', zh: '是有机的吗？' }, score: 2,
            fb: { en: 'Good question! "Bio" (organic) is very used in France.', fr: '"Bio" est très utilisé en France.', zh: '"Bio"（有机）在法国是常用词。' } }
        ]
      },
      {
        npc: { en: 'I have beautiful zucchini, 1.80€/kg, and fresh basil at 1€ a bunch.', fr: "J'ai de belles courgettes à 1,80€/kg, et du basilic à 1€ la botte.", zh: '我有漂亮的西葫芦，每公斤1.80欧元，新鲜罗勒每束1欧元。' },
        choices: [
          { text: { en: 'A kilo of zucchini and two bunches of basil. How much total?', fr: "Un kilo de courgettes et deux bottes de basilic s'il vous plaît. Ça fait combien en tout ?", zh: '一公斤西葫芦和两束罗勒，谢谢。总共多少钱？' }, score: 3,
            fb: { en: 'Excellent! "En tout" (in total) is a very useful phrase.', fr: '"En tout" (au total) est une expression très utile.', zh: '"En tout"（总共）是非常有用的表达。' } },
          { text: { en: 'OK, give me the zucchini.', fr: 'OK, donnez-moi les courgettes.', zh: '好的，给我西葫芦。' }, score: 1,
            fb: { en: '"Donnez-moi" without "please" is rude. Try "Je vais prendre".', fr: '"Donnez-moi" sans "s\'il vous plaît" est impoli.', zh: '"Donnez-moi"没有"请"是不礼貌的。' } },
          { text: { en: "That's too expensive!", fr: "C'est trop cher !", zh: '太贵了！' }, score: 1,
            fb: { en: 'French markets don\'t usually bargain. Better: "Vous pouvez faire un geste ?"', fr: 'On ne marchande pas au marché français. Mieux : "Vous pouvez faire un geste ?"', zh: '法国市场通常不讨价还价。最好礼貌地问："Vous pouvez faire un geste ?"' } }
        ]
      },
      {
        npc: { en: "That's 6.30€ altogether. I'll throw in some parsley for free!", fr: "Ça fait 6,30€ en tout. Je vous mets du persil en cadeau !", zh: '总共6.30欧元。我送您一把欧芹！' },
        choices: [
          { text: { en: "Oh thank you, that's very kind! Here's 7 euros.", fr: "Oh merci, c'est très gentil ! Voilà 7 euros.", zh: '哦谢谢，您太好了！给您7欧元。' }, score: 3,
            fb: { en: 'Perfect! Acknowledging the gesture is important in French culture.', fr: 'Parfait ! Reconnaître le geste est important dans la culture française.', zh: '完美！在法国文化中，感谢对方的好意很重要。' } },
          { text: { en: 'Thanks. Here you go.', fr: 'Merci. Voilà.', zh: '谢谢，给您。' }, score: 2,
            fb: { en: 'Polite but "c\'est très gentil" would show more appreciation.', fr: '"c\'est très gentil" montrerait plus d\'appréciation.', zh: '"c\'est très gentil"会表达更多感谢。' } },
          { text: { en: "I don't like parsley.", fr: "Je n'aime pas le persil.", zh: '我不喜欢欧芹。' }, score: 1,
            fb: { en: 'Honest but could be more diplomatic: "C\'est gentil mais je n\'en mange pas, merci quand même."', fr: '"C\'est gentil mais je n\'en mange pas, merci quand même."', zh: '"C\'est gentil mais je n\'en mange pas, merci quand même."' } }
        ]
      }
    ]
  }
  ,
  {
    id: 'pharmacie',
    emoji: '💊',
    level: 'A1',
    nameKey: { en: 'At the Pharmacy', fr: 'En pharmacie', zh: '在药店' },
    descKey: { en: 'Buy medicine and ask for advice', fr: 'Acheter un médicament et demander conseil', zh: '购买药品并咨询' },
    npcKey:  { en: 'Pharmacist', fr: 'Pharmacien', zh: '药剂师' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Hello! What can I do for you?', fr: 'Bonjour ! Je peux vous aider ?', zh: '您好！我能帮您吗？' },
        choices: [
          { text: { en: 'Hello! I have a headache. Do you have something for that?', fr: "Bonjour ! J'ai mal à la tête. Vous avez quelque chose pour ça ?", zh: '您好！我头痛。您有什么药吗？' }, score: 3,
            fb: { en: 'Perfect! "J\'ai mal à la tête" is the exact expression.', fr: '"J\'ai mal à la tête" est l\'expression exacte.', zh: '"J\'ai mal à la tête"是头痛的准确表达。' } },
          { text: { en: 'I need aspirin.', fr: "J'ai besoin d'aspirine.", zh: '我需要阿司匹林。' }, score: 2,
            fb: { en: 'Clear, but add "Bonjour" first and "please" at the end.', fr: 'Clair, mais ajoutez "Bonjour" et "s\'il vous plaît".', zh: '清楚，但先说"Bonjour"，最后加"请"。' } },
          { text: { en: 'Give me medicine.', fr: 'Donnez-moi des médicaments.', zh: '给我药。' }, score: 0,
            fb: { en: 'Too vague and rude. Describe your symptom and say "please".', fr: 'Trop vague et impoli. Décrivez votre symptôme et dites "s\'il vous plaît".', zh: '太笼统且不礼貌。描述症状并说"请"。' } }
        ]
      },
      {
        npc: { en: 'I can give you paracetamol. Do you have any allergies?', fr: 'Je peux vous donner du paracétamol. Vous avez des allergies ?', zh: '我可以给您扑热息痛。您有过敏症状吗？' },
        choices: [
          { text: { en: 'No allergies. How many should I take?', fr: "Non, pas d'allergies. J'en prends combien ?", zh: '没有过敏。我需要服用多少？' }, score: 3,
            fb: { en: 'Great! "J\'en prends combien ?" uses the pronoun "en" naturally.', fr: '"J\'en prends combien ?" utilise le pronom "en" naturellement.', zh: '"J\'en prends combien ?"自然地使用了代词"en"。' } },
          { text: { en: "I'm allergic to aspirin.", fr: 'Je suis allergique à l\'aspirine.', zh: '我对阿司匹林过敏。' }, score: 3,
            fb: { en: 'Very important info! "Je suis allergique à..." is essential.', fr: '"Je suis allergique à..." est une information vitale.', zh: '"Je suis allergique à..."是重要的医疗信息。' } },
          { text: { en: 'OK.', fr: 'OK.', zh: '好。' }, score: 1,
            fb: { en: 'Too short — also ask the dosage, it\'s important!', fr: 'Trop court — demandez aussi la posologie, c\'est important !', zh: '太简短——也要问一下用量，这很重要！' } }
        ]
      },
      {
        npc: { en: 'Two tablets every 6 hours. Do you need anything else?', fr: 'Deux comprimés toutes les 6 heures. Autre chose ?', zh: '每6小时服用两片。还需要别的吗？' },
        choices: [
          { text: { en: 'Yes, do you have something for a sore throat too?', fr: "Oui, vous avez aussi quelque chose pour le mal de gorge ?", zh: '是的，您也有治喉咙痛的药吗？' }, score: 3,
            fb: { en: 'Great! Using "aussi" (also) makes the sentence flow naturally.', fr: '"Aussi" rend la phrase très fluide et naturelle.', zh: '"Aussi"让句子非常流畅自然。' } },
          { text: { en: "No, that's all. How much is it?", fr: "Non, c'est tout. C'est combien ?", zh: '不了，就这些。多少钱？' }, score: 2,
            fb: { en: '"C\'est tout" + asking the price — good reflexes.', fr: '"C\'est tout" + demande du prix — bons réflexes.', zh: '"C\'est tout"加上问价格——反应很好。' } },
          { text: { en: 'Where are the vitamins?', fr: 'Les vitamines, elles sont où ?', zh: '维生素在哪里？' }, score: 2,
            fb: { en: 'Good question! Natural French word order.', fr: 'Bonne question ! Ordre des mots naturel en français.', zh: '好问题！法语的自然词序。' } }
        ]
      },
      {
        npc: { en: 'That comes to 8.50€ please.', fr: "Ça fait 8,50€ s'il vous plaît.", zh: '总共8.50欧元，谢谢。' },
        choices: [
          { text: { en: 'Here you go. Do I need a prescription for these?', fr: "Voilà. Il faut une ordonnance pour ça ?", zh: '给您。这个需要处方吗？' }, score: 3,
            fb: { en: '"Il faut une ordonnance ?" is a very useful question.', fr: '"Il faut une ordonnance ?" est une question très utile.', zh: '"Il faut une ordonnance ?"是非常有用的问题。' } },
          { text: { en: 'Here is 10 euros. Keep the change.', fr: "Voilà 10 euros. Gardez la monnaie.", zh: '给您10欧元，不用找零了。' }, score: 2,
            fb: { en: '"Gardez la monnaie" (keep the change) — great cultural phrase!', fr: '"Gardez la monnaie" — expression culturelle utile !', zh: '"Gardez la monnaie"（不用找零）——很有用的文化表达！' } },
          { text: { en: "It's too expensive!", fr: "C'est trop cher !", zh: '太贵了！' }, score: 0,
            fb: { en: 'This is a pharmacy with fixed prices — not the place to complain!', fr: "En pharmacie les prix sont fixes — c'est pas l'endroit pour se plaindre !", zh: '药店的价格是固定的——这里不是抱怨的地方！' } }
        ]
      }
    ]
  },
  {
    id: 'banque',
    emoji: '🏦',
    level: 'A2',
    nameKey: { en: 'At the Bank', fr: 'À la banque', zh: '在银行' },
    descKey: { en: 'Open an account and make a transfer', fr: 'Ouvrir un compte et faire un virement', zh: '开户并转账' },
    npcKey:  { en: 'Advisor', fr: 'Conseiller', zh: '顾问' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Good morning! Do you have an appointment?', fr: 'Bonjour ! Vous avez rendez-vous ?', zh: '早上好！您有预约吗？' },
        choices: [
          { text: { en: 'Good morning! No, but I\'d like to open a bank account.', fr: "Bonjour ! Non, mais je voudrais ouvrir un compte bancaire.", zh: '早上好！没有，但我想开一个银行账户。' }, score: 3,
            fb: { en: 'Perfect! Clear purpose + polite request.', fr: "Parfait ! Objectif clair + demande polie.", zh: '完美！目的明确+礼貌请求。' } },
          { text: { en: 'No appointment. I need a bank account.', fr: "Pas de rendez-vous. J'ai besoin d'un compte.", zh: '没有预约。我需要一个账户。' }, score: 1,
            fb: { en: 'Missing greeting and too direct. Start with "Bonjour" and use "Je voudrais".', fr: 'Pas de salutation et trop direct. Commencez par "Bonjour" et utilisez "Je voudrais".', zh: '缺少问候语，太直接了。先说"Bonjour"，用"Je voudrais"。' } },
          { text: { en: 'Yes, for 2 o\'clock.', fr: "Oui, pour 14h.", zh: '是的，2点钟的预约。' }, score: 2,
            fb: { en: 'Clear answer! Note: in French, say "14h" not "2 heures".', fr: 'Réponse claire ! Note : en français formel on dit "14h".', zh: '回答清楚！注意：在正式法语中说"14h"。' } }
        ]
      },
      {
        npc: { en: 'Of course! What type of account — checking or savings?', fr: "Bien sûr ! Quel type de compte — courant ou épargne ?", zh: '当然！什么类型的账户——活期还是储蓄？' },
        choices: [
          { text: { en: 'A checking account for daily use, and maybe a savings account too.', fr: "Un compte courant pour le quotidien, et peut-être un livret d'épargne aussi.", zh: '一个用于日常使用的活期账户，也许还要一个储蓄账户。' }, score: 3,
            fb: { en: '"Pour le quotidien" (for daily use) shows great vocabulary.', fr: '"Pour le quotidien" montre un excellent vocabulaire.', zh: '"Pour le quotidien"（用于日常）显示了很好的词汇量。' } },
          { text: { en: 'A checking account please.', fr: "Un compte courant s'il vous plaît.", zh: '活期账户，谢谢。' }, score: 2,
            fb: { en: 'Correct and polite. Good choice.', fr: 'Correct et poli. Bon choix.', zh: '正确且礼貌，选择很好。' } },
          { text: { en: 'What is the difference?', fr: "Quelle est la différence ?", zh: '有什么区别？' }, score: 2,
            fb: { en: 'Good reflex to ask — but phrased well with "Quelle est la différence ?".', fr: 'Bon réflexe de demander — bien formulé avec "Quelle est la différence ?".', zh: '问一下很好——"Quelle est la différence ?"表达很好。' } }
        ]
      },
      {
        npc: { en: 'I\'ll need an ID and proof of address. Do you have those with you?', fr: "J'aurai besoin d'une pièce d'identité et d'un justificatif de domicile. Vous les avez avec vous ?", zh: '我需要身份证明和住址证明。您带来了吗？' },
        choices: [
          { text: { en: 'Yes, I have my passport and a recent electricity bill.', fr: "Oui, j'ai mon passeport et une facture d'électricité récente.", zh: '是的，我带了护照和最近的电费账单。' }, score: 3,
            fb: { en: 'Perfect! "Facture d\'électricité" (electricity bill) is a common proof of address.', fr: '"Facture d\'électricité" est un justificatif de domicile classique.', zh: '"Facture d\'électricité"（电费账单）是常见的住址证明。' } },
          { text: { en: "I have my ID card but not my address proof.", fr: "J'ai ma carte d'identité mais pas de justificatif.", zh: '我有身份证但没有住址证明。' }, score: 2,
            fb: { en: 'Honest and clear. You\'ll need to come back with the missing document.', fr: 'Honnête et clair. Vous devrez revenir avec le document manquant.', zh: '诚实而清楚。您需要带齐文件再来一次。' } },
          { text: { en: 'What is a justificatif de domicile?', fr: "C'est quoi un justificatif de domicile ?", zh: '"住址证明"是什么？' }, score: 1,
            fb: { en: 'Good to ask! It\'s a document proving your address — utility bill, rent receipt, etc.', fr: "C'est un document prouvant votre adresse — facture, quittance de loyer, etc.", zh: '问得好！这是证明您住址的文件——水电账单、租金收据等。' } }
        ]
      },
      {
        npc: { en: 'Great! Your account will be active in 48 hours. Any other questions?', fr: "Parfait ! Votre compte sera actif dans 48 heures. D'autres questions ?", zh: '太好了！您的账户将在48小时内激活。还有其他问题吗？' },
        choices: [
          { text: { en: 'Yes — can I do online banking? And is there a monthly fee?', fr: "Oui — est-ce que je peux faire de la banque en ligne ? Et il y a des frais mensuels ?", zh: '是的——我可以网上银行吗？有月费吗？' }, score: 3,
            fb: { en: 'Excellent! Asking about online banking and fees — very practical.', fr: 'Excellent ! Demander la banque en ligne et les frais — très pratique.', zh: '很好！询问网上银行和费用——非常实际。' } },
          { text: { en: 'No, everything is clear. Thank you.', fr: "Non, c'est clair. Merci.", zh: '没有，都清楚了。谢谢。' }, score: 2,
            fb: { en: 'Polite ending. Well done.', fr: 'Fin polie. Bien fait.', zh: '礼貌的结束，做得好。' } },
          { text: { en: 'When will I get my card?', fr: "Quand est-ce que j'aurai ma carte ?", zh: '我什么时候能拿到卡？' }, score: 2,
            fb: { en: 'Practical question! The future "j\'aurai" is used correctly.', fr: 'Question pratique ! Le futur "j\'aurai" est bien utilisé.', zh: '实际的问题！将来时"j\'aurai"使用正确。' } }
        ]
      }
    ]
  },
  {
    id: 'poste',
    emoji: '📬',
    level: 'A1',
    nameKey: { en: 'At the Post Office', fr: 'À la poste', zh: '在邮局' },
    descKey: { en: 'Send a package and buy stamps', fr: 'Envoyer un colis et acheter des timbres', zh: '寄包裹并购买邮票' },
    npcKey:  { en: 'Postal worker', fr: 'Employé', zh: '工作人员' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Hello! Next please!', fr: 'Bonjour ! Au suivant !', zh: '您好！下一位！' },
        choices: [
          { text: { en: 'Hello! I\'d like to send this package to Canada, please.', fr: "Bonjour ! Je voudrais envoyer ce colis au Canada, s'il vous plaît.", zh: '您好！我想把这个包裹寄到加拿大，谢谢。' }, score: 3,
            fb: { en: 'Perfect! Destination + object + "s\'il vous plaît" = ideal.', fr: 'Parfait ! Destination + objet + "s\'il vous plaît" = idéal.', zh: '完美！目的地+物品+"谢谢"=理想。' } },
          { text: { en: 'I want to send a package.', fr: 'Je veux envoyer un colis.', zh: '我要寄一个包裹。' }, score: 1,
            fb: { en: '"Je veux" sounds direct. Use "Je voudrais" and add the destination.', fr: '"Je veux" est direct. Utilisez "Je voudrais" et ajoutez la destination.', zh: '"Je veux"听起来直接。用"Je voudrais"并加上目的地。' } },
          { text: { en: 'Canada — how much?', fr: 'Canada — c\'est combien ?', zh: '加拿大——多少钱？' }, score: 1,
            fb: { en: 'Missing greeting and not very clear. Give a complete sentence.', fr: 'Pas de salutation et peu clair. Donnez une phrase complète.', zh: '缺少问候语，不够清楚。请给出完整的句子。' } }
        ]
      },
      {
        npc: { en: 'What\'s in it? And is it urgent?', fr: "Qu'est-ce qu'il y a dedans ? Et c'est urgent ?", zh: '里面是什么？急件吗？' },
        choices: [
          { text: { en: 'Books and clothes, nothing fragile. No rush — economy is fine.', fr: "Des livres et des vêtements, rien de fragile. Pas urgent — l'économique c'est bien.", zh: '书籍和衣服，没有易碎品。不着急——经济快递就好。' }, score: 3,
            fb: { en: 'Excellent! "Rien de fragile" and "l\'économique" — perfect vocabulary.', fr: '"Rien de fragile" et "l\'économique" — vocabulaire parfait.', zh: '"Rien de fragile"和"l\'économique"——完美词汇。' } },
          { text: { en: 'Books. Not urgent.', fr: 'Des livres. Pas urgent.', zh: '书籍。不着急。' }, score: 2,
            fb: { en: 'Correct but a bit short. Complete sentences are better.', fr: 'Correct mais un peu court. Des phrases complètes sont mieux.', zh: '正确但稍短。完整的句子更好。' } },
          { text: { en: 'Personal items.', fr: 'Des affaires personnelles.', zh: '私人物品。' }, score: 2,
            fb: { en: '"Affaires personnelles" is correct but vague — customs may require more detail.', fr: '"Affaires personnelles" est correct mais vague — la douane peut demander plus de détails.', zh: '"Affaires personnelles"正确但模糊——海关可能需要更多细节。' } }
        ]
      },
      {
        npc: { en: 'Economy to Canada: 12.40€ and about 2 weeks. Would you also like to buy stamps?', fr: "Économique pour le Canada : 12,40€ et environ 2 semaines. Vous voulez aussi des timbres ?", zh: '寄加拿大经济邮件：12.40欧元，约2周。您还要买邮票吗？' },
        choices: [
          { text: { en: 'Yes please, 10 stamps for postcards to France.', fr: "Oui s'il vous plaît, 10 timbres pour des cartes postales en France.", zh: '是的，谢谢，10张法国明信片邮票。' }, score: 3,
            fb: { en: 'Perfect! Specifying the quantity and purpose is very useful.', fr: 'Parfait ! Préciser la quantité et l\'usage est très utile.', zh: '完美！指定数量和用途非常有用。' } },
          { text: { en: 'No thanks, just the package.', fr: "Non merci, juste le colis.", zh: '不用了，谢谢，就寄包裹。' }, score: 2,
            fb: { en: '"Juste le colis" — clear and polite. Good.', fr: '"Juste le colis" — clair et poli. Bien.', zh: '"Juste le colis"——清楚礼貌，很好。' } },
          { text: { en: 'Two weeks is too long!', fr: "Deux semaines c'est trop long !", zh: '两周太长了！' }, score: 0,
            fb: { en: 'That\'s international mail — complaining won\'t help. Accept it or choose express.', fr: "C'est le délai normal. Acceptez ou choisissez l'express.", zh: '这是正常的国际邮件时间。接受或选择快递。' } }
        ]
      },
      {
        npc: { en: 'That\'s 16.30€ in total. Do you need a receipt?', fr: "Ça fait 16,30€ en tout. Vous voulez un reçu ?", zh: '总共16.30欧元。您需要收据吗？' },
        choices: [
          { text: { en: 'Yes please. And can I track the package online?', fr: "Oui s'il vous plaît. Et je peux suivre le colis en ligne ?", zh: '是的，谢谢。我可以在线追踪包裹吗？' }, score: 3,
            fb: { en: '"Suivre le colis" (track the package) — great modern vocabulary!', fr: '"Suivre le colis" — excellent vocabulaire moderne !', zh: '"Suivre le colis"（追踪包裹）——很好的现代词汇！' } },
          { text: { en: 'Yes, and is there a tracking number?', fr: "Oui, et il y a un numéro de suivi ?", zh: '是的，有追踪号吗？' }, score: 3,
            fb: { en: '"Numéro de suivi" (tracking number) — perfect practical vocabulary.', fr: '"Numéro de suivi" — vocabulaire pratique parfait.', zh: '"Numéro de suivi"（追踪号）——完美的实用词汇。' } },
          { text: { en: 'No thanks, goodbye.', fr: "Non merci, au revoir.", zh: '不用了，谢谢，再见。' }, score: 2,
            fb: { en: 'Polite ending. "Au revoir" is always correct.', fr: '"Au revoir" est toujours la bonne formule de politesse.', zh: '"Au revoir"（再见）总是正确的礼貌用语。' } }
        ]
      }
    ]
  },
  {
    id: 'coiffeur',
    emoji: '✂️',
    level: 'B1',
    nameKey: { en: 'At the Hairdresser', fr: 'Chez le coiffeur', zh: '在理发店' },
    descKey: { en: 'Book and describe your desired haircut', fr: 'Prendre RDV et décrire sa coupe souhaitée', zh: '预约并描述所需发型' },
    npcKey:  { en: 'Hairdresser', fr: 'Coiffeur', zh: '发型师' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Hello! Do you have an appointment?', fr: 'Bonjour ! Vous avez rendez-vous ?', zh: '您好！您有预约吗？' },
        choices: [
          { text: { en: 'Hello! Yes, at 3 PM under the name Leroy.', fr: "Bonjour ! Oui, à 15h au nom de Leroy.", zh: '您好！是的，3点钟以"Leroy"预约的。' }, score: 3,
            fb: { en: 'Perfect! Name + time = everything the receptionist needs.', fr: 'Parfait ! Nom + heure = tout ce dont le coiffeur a besoin.', zh: '完美！姓名+时间=发型师需要的一切。' } },
          { text: { en: "No, but I'd like a quick trim if possible.", fr: "Non, mais je voudrais une petite coupe si c'est possible.", zh: '没有，但如果可以的话，我想简单修剪一下。' }, score: 3,
            fb: { en: '"Si c\'est possible" is a very polite way to ask a favor.', fr: '"Si c\'est possible" est une façon très polie de demander un service.', zh: '"Si c\'est possible"是请求帮助的非常礼貌的方式。' } },
          { text: { en: 'I want a haircut.', fr: 'Je veux une coupe.', zh: '我要剪头发。' }, score: 0,
            fb: { en: 'Too abrupt. Use "Je voudrais" and say "Bonjour" first.', fr: 'Trop brusque. Utilisez "Je voudrais" et dites "Bonjour" d\'abord.', zh: '太唐突了。用"Je voudrais"并先说"Bonjour"。' } }
        ]
      },
      {
        npc: { en: 'Great! What would you like today?', fr: "Super ! Qu'est-ce que vous voulez comme coupe ?", zh: '太好了！您今天想要什么发型？' },
        choices: [
          { text: { en: 'I\'d like 3 cm off the length, and layers to add volume.', fr: "Je voudrais enlever 3 cm de longueur, et des dégradés pour ajouter du volume.", zh: '我想剪掉3厘米，做一些层次来增加发量。' }, score: 3,
            fb: { en: 'Excellent! Precise length + technique — this is exactly what hairdressers need.', fr: 'Excellent ! Longueur précise + technique — c\'est exactement ce dont les coiffeurs ont besoin.', zh: '很好！精确的长度+技术——这正是发型师需要的。' } },
          { text: { en: 'Just a trim — keep the length but clean up the ends.', fr: "Juste un rafraîchissement — garder la longueur mais couper les pointes.", zh: '只是修剪一下——保持长度但修整发梢。' }, score: 3,
            fb: { en: '"Rafraîchissement" (touch-up) and "couper les pointes" (trim ends) — perfect vocabulary.', fr: '"Rafraîchissement" et "couper les pointes" — vocabulaire parfait.', zh: '"Rafraîchissement"（修整）和"couper les pointes"（修剪发梢）——完美词汇。' } },
          { text: { en: 'Like the photo.', fr: 'Comme la photo.', zh: '像照片上那样。' }, score: 1,
            fb: { en: 'Practical but you should also describe verbally — "les cheveux comme sur cette photo" is better.', fr: 'Pratique mais décrivez aussi en mots — "les cheveux comme sur cette photo" est mieux.', zh: '实用，但也应该口头描述——"les cheveux comme sur cette photo"更好。' } }
        ]
      },
      {
        npc: { en: 'What about the sides? And would you like a blow-dry?', fr: "Et sur les côtés ? Et vous voulez un brushing ?", zh: '两侧呢？您需要吹干吗？' },
        choices: [
          { text: { en: 'Keep the sides natural. Yes to the blow-dry, please.', fr: "Gardez les côtés naturels. Oui pour le brushing, s'il vous plaît.", zh: '两侧保持自然。需要吹干，谢谢。' }, score: 3,
            fb: { en: 'Clear and complete answer. "Brushing" is the French word for blow-dry styling.', fr: '"Brushing" est le mot français pour séchage + mise en forme.', zh: '"Brushing"是法语中吹干造型的说法。' } },
          { text: { en: 'Short on the sides and no blow-dry thanks.', fr: "Court sur les côtés et pas de brushing merci.", zh: '两侧短，不需要吹干，谢谢。' }, score: 2,
            fb: { en: 'Clear! You could add "s\'il vous plaît" instead of "merci" here.', fr: 'Clair ! On pourrait dire "s\'il vous plaît" plutôt que "merci" ici.', zh: '清楚！这里可以用"s\'il vous plaît"代替"merci"。' } },
          { text: { en: 'Same as before.', fr: 'Pareil que d\'habitude.', zh: '和以前一样。' }, score: 1,
            fb: { en: '"Pareil que d\'habitude" only works if it\'s your regular hairdresser!', fr: '"Pareil que d\'habitude" ne marche que chez votre coiffeur habituel !', zh: '"Pareil que d\'habitude"只在您的固定发型师那里才有效！' } }
        ]
      },
      {
        npc: { en: '(After the cut) Here you go! Are you happy with the result?', fr: "(Après la coupe) Voilà ! Vous êtes content(e) du résultat ?", zh: '（剪完后）好了！您对结果满意吗？' },
        choices: [
          { text: { en: 'Yes, it\'s exactly what I wanted! How much is it?', fr: "Oui, c'est exactement ce que je voulais ! C'est combien ?", zh: '是的，这正是我想要的！多少钱？' }, score: 3,
            fb: { en: '"C\'est exactement ce que je voulais" — perfect past tense use!', fr: '"C\'est exactement ce que je voulais" — parfaite utilisation de l\'imparfait !', zh: '"C\'est exactement ce que je voulais"——完美的过去时使用！' } },
          { text: { en: 'Could you take a little more off the back?', fr: "Vous pourriez couper un peu plus derrière ?", zh: '后面能再剪短一点吗？' }, score: 3,
            fb: { en: '"Vous pourriez" (conditional) is the polite way to ask for a correction.', fr: '"Vous pourriez" (conditionnel) — la façon polie de demander une correction.', zh: '"Vous pourriez"（条件式）——礼貌地要求修正的方式。' } },
          { text: { en: 'It\'s OK.', fr: "C'est bien.", zh: '还好吧。' }, score: 1,
            fb: { en: 'A little lukewarm! Be more expressive — "C\'est très bien" or "J\'adore !"', fr: 'Un peu tiède ! Soyez plus expressif — "C\'est très bien" ou "J\'adore !"', zh: '有点平淡！更有表现力一些——"C\'est très bien"或"J\'adore !"' } }
        ]
      }
    ]
  },
  {
    id: 'aeroport',
    emoji: '✈️',
    level: 'A2',
    nameKey: { en: 'At the Airport', fr: "À l'aéroport", zh: '在机场' },
    descKey: { en: 'Check in and handle a delay', fr: "S'enregistrer et gérer un retard", zh: '办理登机和处理延误' },
    npcKey:  { en: 'Agent', fr: 'Agent', zh: '工作人员' },
    userKey: { en: 'You', fr: 'Vous', zh: '你' },
    turns: [
      {
        npc: { en: 'Good morning! Your boarding pass and ID please.', fr: "Bonjour ! Votre carte d'embarquement et pièce d'identité s'il vous plaît.", zh: '早上好！请出示您的登机牌和身份证件。' },
        choices: [
          { text: { en: 'Good morning! Here they are. I also have a checked bag.', fr: "Bonjour ! Les voici. J'ai aussi un bagage en soute.", zh: '早上好！给您。我还有一件托运行李。' }, score: 3,
            fb: { en: '"Les voici" (here they are) + proactively mentioning the bag — excellent!', fr: '"Les voici" + mentionner proactivement le bagage — excellent !', zh: '"Les voici"（给您）+主动提到行李——非常好！' } },
          { text: { en: 'Here.', fr: 'Voilà.', zh: '给。' }, score: 1,
            fb: { en: 'Too short. Add "Bonjour" and hand the documents politely.', fr: 'Trop court. Ajoutez "Bonjour" et tendez les documents poliment.', zh: '太简短了。加上"Bonjour"并礼貌地递上证件。' } },
          { text: { en: 'I can\'t find my boarding pass.', fr: "Je ne retrouve pas ma carte d'embarquement.", zh: '我找不到我的登机牌了。' }, score: 2,
            fb: { en: 'Honest! "Je ne retrouve pas" (I can\'t find) is more natural than "je n\'ai pas".', fr: '"Je ne retrouve pas" est plus naturel que "je n\'ai pas".', zh: '"Je ne retrouve pas"（找不到）比"je n\'ai pas"更自然。' } }
        ]
      },
      {
        npc: { en: 'Window or aisle?', fr: 'Fenêtre ou couloir ?', zh: '靠窗还是靠走廊？' },
        choices: [
          { text: { en: 'Window please. And can I sit near the emergency exit for more legroom?', fr: "Fenêtre s'il vous plaît. Et est-ce que je peux avoir un siège près des sorties de secours pour plus d'espace ?", zh: '靠窗，谢谢。我能坐在紧急出口旁边获得更多空间吗？' }, score: 3,
            fb: { en: 'Excellent! "Sorties de secours" (emergency exits) + "espace" — great practical vocabulary.', fr: '"Sorties de secours" + "espace" — excellent vocabulaire pratique.', zh: '"Sorties de secours"（紧急出口）+"espace"——很好的实用词汇。' } },
          { text: { en: 'Aisle please.', fr: "Couloir s'il vous plaît.", zh: '靠走廊，谢谢。' }, score: 2,
            fb: { en: 'Clear and polite. Perfect.', fr: 'Clair et poli. Parfait.', zh: '清楚礼貌，完美。' } },
          { text: { en: 'No preference.', fr: "Pas de préférence.", zh: '没有偏好。' }, score: 2,
            fb: { en: '"Pas de préférence" is natural and correct.', fr: '"Pas de préférence" est naturel et correct.', zh: '"Pas de préférence"自然正确。' } }
        ]
      },
      {
        npc: { en: 'Sir/Madam — your flight is delayed by 2 hours due to weather.', fr: "Monsieur/Madame — votre vol est retardé de 2 heures en raison de la météo.", zh: '先生/女士——由于天气原因，您的航班延误2小时。' },
        choices: [
          { text: { en: 'I understand. Will we be compensated? And where can I wait?', fr: "Je comprends. Est-ce qu'il y a une compensation ? Et où puis-je patienter ?", zh: '我理解。会有补偿吗？我可以在哪里等候？' }, score: 3,
            fb: { en: 'Perfect! "Compensation" + "patienter" (to wait politely) — excellent.', fr: '"Compensation" + "patienter" — excellent vocabulary.', zh: '"Compensation"（补偿）+"patienter"（等候）——非常好。' } },
          { text: { en: 'Two hours! That\'s unacceptable!', fr: "Deux heures ! C'est inadmissible !", zh: '两个小时！这不能接受！' }, score: 1,
            fb: { en: 'Frustration is understandable but being rude won\'t help. Try to stay calm.', fr: 'La frustration est compréhensible mais l\'impolitesse n\'aide pas. Restez calme.', zh: '沮丧可以理解，但无礼无济于事。尽量保持冷静。' } },
          { text: { en: 'OK, no problem.', fr: "OK, pas de problème.", zh: '好的，没问题。' }, score: 2,
            fb: { en: 'Calm and polite, though you could also ask about vouchers or waiting areas.', fr: 'Calme et poli, mais vous pourriez aussi demander un bon ou la salle d\'attente.', zh: '冷静礼貌，但也可以询问优惠券或等候区。' } }
        ]
      },
      {
        npc: { en: 'Your gate is B12. Boarding starts in 3 hours. Have a good flight!', fr: "Votre porte est B12. L'embarquement commence dans 3 heures. Bon vol !", zh: '您的登机口是B12。3小时后开始登机。祝您旅途愉快！' },
        choices: [
          { text: { en: 'Thank you! Is there a lounge where I can wait?', fr: "Merci ! Il y a un salon d'attente où je peux me reposer ?", zh: '谢谢！有候机室可以休息吗？' }, score: 3,
            fb: { en: '"Salon d\'attente" (lounge) — great vocabulary for airports.', fr: '"Salon d\'attente" — excellent vocabulaire aéroportuaire.', zh: '"Salon d\'attente"（候机室）——很好的机场词汇。' } },
          { text: { en: 'Thank you, and you too!', fr: "Merci, vous aussi !", zh: '谢谢，您也是！' }, score: 2,
            fb: { en: '"Vous aussi" is the natural response to "Bon vol". Perfect reflex.', fr: '"Vous aussi" est la réponse naturelle à "Bon vol". Parfait réflexe.', zh: '"Vous aussi"是对"Bon vol"的自然回应，反应完美。' } },
          { text: { en: 'Where is gate B12?', fr: "La porte B12, elle est où ?", zh: 'B12登机口在哪里？' }, score: 2,
            fb: { en: 'Practical question! Good French word order for asking directions.', fr: 'Question pratique ! Bon ordre des mots en français pour demander un chemin.', zh: '实际的问题！问路时很好的法语词序。' } }
        ]
      }
    ]
  }
  ,
  {
    id: 'histoire1',
    emoji: '📖',
    level: 'B1',
    story: true, episode: 1,
    nameKey: { en: 'Ep.1 — Lucas Arrives', fr: 'Ép.1 — Lucas arrive', zh: '第1集——卢卡斯到达' },
    descKey: { en: 'Arrival at Charles de Gaulle airport', fr: 'Arrivée à l\'aéroport CDG', zh: '抵达戴高乐机场' },
    npcKey:  { en: 'Agent', fr: 'Agent', zh: '工作人员' },
    userKey: { en: 'Lucas', fr: 'Lucas', zh: '卢卡斯' },
    turns: [
      {
        npc: { en: 'Welcome to France! Purpose of your visit?', fr: 'Bienvenue en France ! Quel est l\'objet de votre visite ?', zh: '欢迎来法国！您此行的目的是什么？' },
        choices: [
          { text: { en: 'I\'m coming for a 6-month internship at a Paris company.', fr: 'Je viens effectuer un stage de 6 mois dans une entreprise parisienne.', zh: '我来巴黎一家公司实习6个月。' }, score: 3,
            fb: { en: 'Perfect! Clear and complete answer.', fr: 'Parfait ! Réponse claire et complète.', zh: '完美！回答清晰完整。' } },
          { text: { en: 'Tourism.', fr: 'Tourisme.', zh: '旅游。' }, score: 1,
            fb: { en: 'Too vague for a 6-month stay. Give more details.', fr: 'Trop vague pour un séjour de 6 mois. Donnez plus de détails.', zh: '6个月的停留太模糊，请提供更多详情。' } },
          { text: { en: 'Work.', fr: 'Travail.', zh: '工作。' }, score: 0,
            fb: { en: 'Clarify: internship (stage) ≠ work contract.', fr: 'Précisez : stage ≠ contrat de travail.', zh: '请说明：实习(stage)≠工作合同。' } }
        ]
      },
      {
        npc: { en: 'Do you have your convention de stage?', fr: 'Avez-vous votre convention de stage ?', zh: '您有实习协议吗？' },
        choices: [
          { text: { en: 'Yes, here it is, signed by both parties.', fr: 'Oui, la voici, signée par les deux parties.', zh: '有的，这里，双方都已签署。' }, score: 3,
            fb: { en: 'Excellent preparation!', fr: 'Excellente préparation !', zh: '准备充分！' } },
          { text: { en: 'I have a letter from my university.', fr: 'J\'ai une lettre de mon université.', zh: '我有大学的信函。' }, score: 1,
            fb: { en: 'The convention de stage is the key document, not a simple letter.', fr: 'La convention de stage est le document clé, pas une simple lettre.', zh: '实习协议才是关键文件，不是简单的信。' } },
          { text: { en: 'I left it in my bag.', fr: 'Je l\'ai laissée dans ma valise.', zh: '我把它放在行李箱里了。' }, score: 0,
            fb: { en: 'Always keep important documents at hand!', fr: 'Gardez toujours vos documents importants à portée de main !', zh: '重要文件要随时备好！' } }
        ]
      },
      {
        npc: { en: 'Everything is in order. Need information about transport?', fr: 'Tout est en ordre. Besoin d\'informations sur les transports ?', zh: '一切正常。需要交通信息吗？' },
        choices: [
          { text: { en: 'Which RER line goes to Paris center?', fr: 'Quelle ligne de RER va jusqu\'au centre de Paris ?', zh: '哪条RER线去巴黎市中心？' }, score: 3,
            fb: { en: 'Great! The RER B is the direct connection CDG ↔ Paris.', fr: 'Super ! Le RER B est la liaison directe CDG ↔ Paris.', zh: '很好！RER B线直达CDG ↔ 巴黎。' } },
          { text: { en: 'Is there a taxi stand?', fr: 'Y a-t-il une station de taxis ?', zh: '有出租车站吗？' }, score: 2,
            fb: { en: 'Valid but more expensive. The RER is cheaper and faster.', fr: 'Valable mais plus cher. Le RER est moins cher et plus rapide.', zh: '可以，但更贵。RER更便宜快速。' } },
          { text: { en: 'I\'ll figure it out on my own.', fr: 'Je me débrouillerai tout seul.', zh: '我自己想办法。' }, score: 0,
            fb: { en: 'Use the resources available! A question is always better than getting lost.', fr: 'Profitez des ressources disponibles ! Une question vaut mieux que se perdre.', zh: '利用现有资源！问问题总比迷路好。' } }
        ]
      }
    ]
  },
  {
    id: 'histoire2',
    emoji: '📖',
    level: 'B1',
    story: true, episode: 2,
    nameKey: { en: 'Ep.2 — Lucas Finds a Flat', fr: 'Ép.2 — Lucas cherche un appart', zh: '第2集——卢卡斯找公寓' },
    descKey: { en: 'Meeting with a real estate agent', fr: 'Rendez-vous avec une agence immobilière', zh: '与房产中介会面' },
    npcKey:  { en: 'Agent', fr: 'Agent immo', zh: '中介' },
    userKey: { en: 'Lucas', fr: 'Lucas', zh: '卢卡斯' },
    turns: [
      {
        npc: { en: 'Hello! What kind of apartment are you looking for?', fr: 'Bonjour ! Quel type de logement recherchez-vous ?', zh: '您好！您在找什么类型的住所？' },
        choices: [
          { text: { en: 'A studio or one-bedroom near a metro, max 900€/month.', fr: 'Un studio ou un F1 proche du métro, maximum 900€/mois.', zh: '靠近地铁的单间或一居室，最高900欧/月。' }, score: 3,
            fb: { en: 'Perfect criteria! Clear and realistic for Paris.', fr: 'Critères parfaits ! Clairs et réalistes pour Paris.', zh: '条件完美！明确且对巴黎来说很实际。' } },
          { text: { en: 'Something not too expensive.', fr: 'Quelque chose pas trop cher.', zh: '不太贵的地方。' }, score: 1,
            fb: { en: 'Too vague. Always specify a budget and location.', fr: 'Trop vague. Précisez toujours le budget et la localisation.', zh: '太模糊。要说明预算和位置。' } },
          { text: { en: 'A big apartment, modern, with a view.', fr: 'Un grand appartement, moderne, avec vue.', zh: '一个大的、现代的、有风景的公寓。' }, score: 0,
            fb: { en: 'Unrealistic for a student budget in Paris!', fr: 'Irréaliste pour un budget étudiant à Paris !', zh: '对巴黎学生预算来说不现实！' } }
        ]
      },
      {
        npc: { en: 'We have a studio in the 11th, 820€/month. What documents do you have?', fr: 'Nous avons un studio dans le 11e, 820€/mois. Quels documents avez-vous ?', zh: '我们在11区有一个单间，820欧/月。您有哪些文件？' },
        choices: [
          { text: { en: 'My internship contract, my last 3 pay slips and a guarantor.', fr: 'Mon contrat de stage, mes 3 dernières fiches de paie et un garant.', zh: '我的实习合同、最近3张工资单和一位担保人。' }, score: 3,
            fb: { en: 'Complete file! That\'s exactly what\'s needed in France.', fr: 'Dossier complet ! C\'est exactement ce qu\'il faut en France.', zh: '材料完整！这正是法国所需要的。' } },
          { text: { en: 'I have my passport.', fr: 'J\'ai mon passeport.', zh: '我有护照。' }, score: 0,
            fb: { en: 'Insufficient. You need proof of income and a guarantor.', fr: 'Insuffisant. Il faut des justificatifs de revenus et un garant.', zh: '不够。需要收入证明和担保人。' } },
          { text: { en: 'I can pay 3 months in advance.', fr: 'Je peux payer 3 mois d\'avance.', zh: '我可以预付3个月。' }, score: 1,
            fb: { en: 'Helpful but not a substitute for the required documents.', fr: 'Utile mais ça ne remplace pas les documents exigés.', zh: '有帮助，但不能替代所需文件。' } }
        ]
      },
      {
        npc: { en: 'When would you be available to visit?', fr: 'Quand seriez-vous disponible pour visiter ?', zh: '您什么时候方便来看房？' },
        choices: [
          { text: { en: 'I\'m free tomorrow afternoon, if that suits you.', fr: 'Je suis libre demain après-midi, si cela vous convient.', zh: '如果方便的话，我明天下午有空。' }, score: 3,
            fb: { en: 'Polite and flexible formula.', fr: 'Formule polie et flexible.', zh: '礼貌且灵活的表达。' } },
          { text: { en: 'Now.', fr: 'Maintenant.', zh: '现在。' }, score: 1,
            fb: { en: 'Too abrupt. Propose a specific time more politely.', fr: 'Trop abrupt. Proposez un créneau de façon plus polie.', zh: '太突然了。请更礼貌地提议一个时间。' } },
          { text: { en: 'Send me an email.', fr: 'Envoyez-moi un e-mail.', zh: '发邮件给我吧。' }, score: 0,
            fb: { en: 'Inefficient when you\'re already in conversation! Confirm directly.', fr: 'Inefficace quand vous êtes déjà en conversation ! Confirmez directement.', zh: '已经在对话了，发邮件效率太低！直接确认。' } }
        ]
      }
    ]
  },
  {
    id: 'histoire3',
    emoji: '📖',
    level: 'B1',
    story: true, episode: 3,
    nameKey: { en: 'Ep.3 — Lucas at the Office', fr: 'Ép.3 — Lucas au bureau', zh: '第3集——卢卡斯在办公室' },
    descKey: { en: 'First day at the company', fr: 'Premier jour dans l\'entreprise', zh: '公司第一天' },
    npcKey:  { en: 'Colleague', fr: 'Collègue', zh: '同事' },
    userKey: { en: 'Lucas', fr: 'Lucas', zh: '卢卡斯' },
    turns: [
      {
        npc: { en: 'Hi! I\'m Sophie, your tutor. How was your arrival in France?', fr: 'Salut ! Je suis Sophie, votre tutrice. Comment s\'est passée votre arrivée en France ?', zh: '你好！我是Sophie，你的导师。你抵达法国的过程怎么样？' },
        choices: [
          { text: { en: 'It went well, thank you. I was a little lost at the airport but I found the RER quickly.', fr: 'Ça s\'est bien passé, merci. J\'étais un peu perdu à l\'aéroport mais j\'ai vite trouvé le RER.', zh: '还不错，谢谢。我在机场有点迷路，但很快找到了RER。' }, score: 3,
            fb: { en: 'Natural and friendly tone, perfect for a first conversation!', fr: 'Ton naturel et sympathique, parfait pour une première conversation !', zh: '语气自然友好，非常适合初次见面！' } },
          { text: { en: 'Fine.', fr: 'Bien.', zh: '还好。' }, score: 1,
            fb: { en: 'Too brief. French colleagues appreciate a little anecdote.', fr: 'Trop bref. Les collègues français apprécient une petite anecdote.', zh: '太简短了。法国同事喜欢听一个小故事。' } },
          { text: { en: 'I had problems.', fr: 'J\'ai eu des problèmes.', zh: '我遇到了一些问题。' }, score: 0,
            fb: { en: 'Too negative for a first meeting. Stay positive!', fr: 'Trop négatif pour une première rencontre. Restez positif !', zh: '初次见面太消极了，保持积极！' } }
        ]
      },
      {
        npc: { en: 'The team uses tutoiement. Is that okay for you?', fr: 'L\'équipe utilise le tutoiement. Ça vous convient ?', zh: '团队内部用"tu"互称，您可以吗？' },
        choices: [
          { text: { en: 'Of course, that suits me perfectly. I\'ll follow your lead.', fr: 'Bien sûr, ça me convient tout à fait. Je suivrai votre… ton exemple !', zh: '当然，完全没问题。我会跟着你们来。' }, score: 3,
            fb: { en: 'Perfect! And the little slip "votre → ton" is funny and very natural.', fr: 'Parfait ! Et le petit lapsus "votre → ton" est drôle et très naturel.', zh: '完美！那个小失误"votre→ton"很幽默且自然。' } },
          { text: { en: 'I prefer vouvoiement.', fr: 'Je préfère le vouvoiement.', zh: '我更喜欢用"vous"。' }, score: 1,
            fb: { en: 'Acceptable but may seem stiff in a startup. Adapting is better.', fr: 'Acceptable mais peut sembler guindé dans une startup. Mieux vaut s\'adapter.', zh: '可以接受，但在创业公司可能显得正式。最好适应一下。' } },
          { text: { en: 'What is tutoiement?', fr: 'C\'est quoi le tutoiement ?', zh: '"tu"互称是什么意思？' }, score: 0,
            fb: { en: 'Tutoiement = using "tu" (informal you). Vouvoiement = using "vous" (formal you).', fr: 'Tutoiement = utiliser "tu". Vouvoiement = utiliser "vous" (formel).', zh: 'Tutoiement=用"tu"，Vouvoiement=用"vous"（正式）。' } }
        ]
      },
      {
        npc: { en: 'We have a team lunch at noon. Do you join us?', fr: 'On a un déjeuner d\'équipe à midi. Tu nous rejoins ?', zh: '中午我们有团队午餐，你来吗？' },
        choices: [
          { text: { en: 'With pleasure! It\'s a great opportunity to get to know everyone.', fr: 'Avec plaisir ! C\'est une super occasion de faire connaissance avec tout le monde.', zh: '很乐意！这是认识大家的好机会。' }, score: 3,
            fb: { en: 'Enthusiastic and social — exactly the right attitude!', fr: 'Enthousiaste et sociable — exactement la bonne attitude !', zh: '热情而友善——正是正确的态度！' } },
          { text: { en: 'I have things to do.', fr: 'J\'ai des choses à faire.', zh: '我有事要做。' }, score: 0,
            fb: { en: 'Never refuse a first team lunch! It\'s important for integration.', fr: 'Ne refusez jamais un premier déjeuner d\'équipe ! C\'est important pour l\'intégration.', zh: '绝对不要拒绝第一次团队午餐！对融入团队很重要。' } },
          { text: { en: 'I\'m not very hungry.', fr: 'Je n\'ai pas très faim.', zh: '我不太饿。' }, score: 1,
            fb: { en: 'Understandable but it\'s more about meeting people than eating!', fr: 'Compréhensible mais c\'est plus pour faire connaissance que pour manger !', zh: '可以理解，但午餐更多是为了认识彼此，不只是吃饭！' } }
        ]
      }
    ]
  },
  {
    id: 'histoire4',
    emoji: '📖',
    level: 'B2',
    story: true, episode: 4,
    nameKey: { en: 'Ep.4 — A Problem with the Landlord', fr: 'Ép.4 — Un souci avec le propriétaire', zh: '第4集——与房东的麻烦' },
    descKey: { en: 'The heating is broken: negotiate a solution', fr: 'Le chauffage est en panne : négocier une solution', zh: '暖气坏了：协商解决' },
    npcKey:  { en: 'Landlord', fr: 'Propriétaire', zh: '房东' },
    userKey: { en: 'Lucas', fr: 'Lucas', zh: '卢卡斯' },
    turns: [
      {
        npc: { en: 'Hello Lucas. You have a problem?', fr: 'Allô Lucas. Vous avez un problème ?', zh: '喂，卢卡斯，有什么问题吗？' },
        choices: [
          { text: { en: 'Hello, sorry to disturb you. The heating has been broken since yesterday and it\'s 8°C inside.', fr: 'Bonjour, désolé de vous déranger. Le chauffage est en panne depuis hier et il fait 8°C à l\'intérieur.', zh: '您好，很抱歉打扰您。暖气从昨天起就坏了，室内只有8°C。' }, score: 3,
            fb: { en: 'Perfect: polite, factual, with precise details (temperature, duration).', fr: 'Parfait : poli, factuel, avec des détails précis (température, durée).', zh: '完美：礼貌、客观，包含精确信息（温度、时间）。' } },
          { text: { en: 'The heating doesn\'t work. You need to fix it.', fr: 'Le chauffage marche pas. Faut réparer.', zh: '暖气不工作，得修。' }, score: 1,
            fb: { en: 'Too direct and lacking politeness. French requires more diplomacy.', fr: 'Trop direct et sans politesse. Le français exige plus de diplomatie.', zh: '太直接，缺乏礼貌。法语需要更多外交技巧。' } },
          { text: { en: 'I\'m cold.', fr: 'J\'ai froid.', zh: '我很冷。' }, score: 0,
            fb: { en: 'Too vague. Describe the actual problem clearly.', fr: 'Trop vague. Décrivez le vrai problème clairement.', zh: '太模糊了。请清楚描述实际问题。' } }
        ]
      },
      {
        npc: { en: 'I understand. The plumber can come... next week.', fr: 'Je comprends. Le plombier peut venir... la semaine prochaine.', zh: '我理解。水暖工下周可以来……' },
        choices: [
          { text: { en: 'Next week is too late. The law requires a habitable temperature. Could you find a solution sooner?', fr: 'La semaine prochaine c\'est trop tard. La loi impose une température habitable. Pourriez-vous trouver une solution plus tôt ?', zh: '下周太晚了。法律要求居住温度达标。您能更快找到解决方案吗？' }, score: 3,
            fb: { en: 'Excellent: you invoke the law (legitimate) while staying polite.', fr: 'Excellent : vous invoquez la loi (légitime) tout en restant poli.', zh: '很好：依法维权，同时保持礼貌。' } },
          { text: { en: 'I\'ll call a plumber myself.', fr: 'Je vais appeler un plombier moi-même.', zh: '我自己叫水暖工。' }, score: 1,
            fb: { en: 'You can, but it\'s the landlord\'s responsibility. Keep the invoice!', fr: 'Vous pouvez, mais c\'est la responsabilité du propriétaire. Gardez la facture !', zh: '可以，但这是房东的责任。记得保留发票！' } },
          { text: { en: 'OK, I\'ll wait.', fr: 'D\'accord, j\'attendrai.', zh: '好的，我等。' }, score: 0,
            fb: { en: 'You have rights! Don\'t accept unacceptable conditions without reacting.', fr: 'Vous avez des droits ! N\'acceptez pas des conditions inacceptables sans réagir.', zh: '您有权利！不要默默接受不合理的条件。' } }
        ]
      },
      {
        npc: { en: 'I\'ll call someone for Thursday. Does that work?', fr: 'Je vais appeler quelqu\'un pour jeudi. Ça vous convient ?', zh: '我叫人周四来，这样可以吗？' },
        choices: [
          { text: { en: 'Thursday works. Thank you. Could you confirm by message?', fr: 'Jeudi me convient. Merci. Pourriez-vous confirmer par message ?', zh: '周四可以。谢谢。能发短信确认吗？' }, score: 3,
            fb: { en: 'Smart! Always get a written trace.', fr: 'Malin ! Toujours obtenir une trace écrite.', zh: '聪明！要求书面确认是好习惯。' } },
          { text: { en: 'OK.', fr: 'D\'accord.', zh: '好的。' }, score: 1,
            fb: { en: 'Acceptable but request written confirmation to protect yourself.', fr: 'Acceptable mais demandez une confirmation écrite pour vous protéger.', zh: '可以，但要求书面确认以保护自己。' } },
          { text: { en: 'I expected sooner.', fr: 'J\'espérais plus tôt.', zh: '我希望能更早。' }, score: 2,
            fb: { en: 'Reasonable reaction but don\'t block: Thursday is a good compromise.', fr: 'Réaction raisonnable mais ne bloquez pas : jeudi est un bon compromis.', zh: '反应合理，但不要僵持：周四是个好折中。' } }
        ]
      }
    ]
  },
  {
    id: 'histoire5',
    emoji: '📖',
    level: 'B2',
    story: true, episode: 5,
    nameKey: { en: 'Ep.5 — Lucas\' Farewell Party', fr: 'Ép.5 — La fête d\'adieu de Lucas', zh: '第5集——卢卡斯的告别派对' },
    descKey: { en: 'End of internship: speeches and goodbyes', fr: 'Fin de stage : discours et au-revoir', zh: '实习结束：致辞与道别' },
    npcKey:  { en: 'Manager', fr: 'Responsable', zh: '经理' },
    userKey: { en: 'Lucas', fr: 'Lucas', zh: '卢卡斯' },
    turns: [
      {
        npc: { en: 'Lucas, would you like to say a few words to the team?', fr: 'Lucas, tu voudrais dire quelques mots à l\'équipe ?', zh: '卢卡斯，你想对团队说几句话吗？' },
        choices: [
          { text: { en: 'I\'d love to. These 6 months have been an incredible experience. I\'ve learned enormously, both professionally and personally.', fr: 'Avec plaisir. Ces 6 mois ont été une expérience incroyable. J\'ai énormément appris, professionnellement et personnellement.', zh: '很乐意。这6个月是难忘的经历。我学到了很多，无论是职业上还是个人成长上。' }, score: 3,
            fb: { en: 'Excellent! Warm, sincere and well structured.', fr: 'Excellent ! Chaleureux, sincère et bien structuré.', zh: '非常好！热情、真诚且有条理。' } },
          { text: { en: 'Thank you.', fr: 'Merci.', zh: '谢谢。' }, score: 1,
            fb: { en: 'Too brief for a farewell speech. Say something personal!', fr: 'Trop bref pour un discours d\'adieu. Dites quelque chose de personnel !', zh: '告别演讲太简短了。说点个人感受！' } },
          { text: { en: 'I\'m very tired.', fr: 'Je suis très fatigué.', zh: '我很累。' }, score: 0,
            fb: { en: 'Not appropriate at all for a farewell party!', fr: 'Vraiment pas approprié pour une fête d\'adieu !', zh: '完全不适合告别派对！' } }
        ]
      },
      {
        npc: { en: 'Is there something in France that really surprised you?', fr: 'Il y a quelque chose en France qui t\'a vraiment surpris ?', zh: '在法国有什么让你真正感到惊讶的吗？' },
        choices: [
          { text: { en: 'The culture of debate! In France, people discuss everything, including with the boss, and I found that fascinating.', fr: 'La culture du débat ! En France, on discute de tout, même avec le patron, et j\'ai trouvé ça fascinant.', zh: '讨论文化！在法国，什么都可以讨论，甚至跟老板，这让我很着迷。' }, score: 3,
            fb: { en: 'Brilliant observation! You\'ve really understood French culture.', fr: 'Observation brillante ! Vous avez vraiment compris la culture française.', zh: '观察精到！您真正理解了法国文化。' } },
          { text: { en: 'The food.', fr: 'La nourriture.', zh: '食物。' }, score: 1,
            fb: { en: 'True but a bit clichéd. Try to be more specific and original.', fr: 'Vrai mais un peu cliché. Essayez d\'être plus spécifique et original.', zh: '确实，但有点陈套。试着更具体更有新意。' } },
          { text: { en: 'Nothing in particular.', fr: 'Rien de particulier.', zh: '没什么特别的。' }, score: 0,
            fb: { en: 'Miss the opportunity to share a genuine observation!', fr: 'Manquez une occasion de partager une vraie observation !', zh: '错失分享真实感受的好机会！' } }
        ]
      },
      {
        npc: { en: 'Will you come back to France one day?', fr: 'Tu reviendras en France un jour ?', zh: '你以后会再来法国吗？' },
        choices: [
          { text: { en: 'Absolutely! I\'ve fallen in love with this country and I hope to find a job here after my studies.', fr: 'Sans aucun doute ! Je suis tombé amoureux de ce pays et j\'espère trouver un poste ici après mes études.', zh: '当然！我爱上了这个国家，希望毕业后能在这里找到工作。' }, score: 3,
            fb: { en: 'Wonderful! "Tomber amoureux de" is a beautiful expression to remember.', fr: 'Magnifique ! "Tomber amoureux de" est une belle expression à retenir.', zh: '"Tomber amoureux de（爱上）"是个美丽的表达！' } },
          { text: { en: 'Maybe.', fr: 'Peut-être.', zh: '也许吧。' }, score: 1,
            fb: { en: 'Non-committal. On a farewell evening, be warmer!', fr: 'Peu engagé. Lors d\'une soirée d\'adieu, soyez plus chaleureux !', zh: '不置可否。在告别晚上，要更热情！' } },
          { text: { en: 'I don\'t know.', fr: 'Je ne sais pas.', zh: '不知道。' }, score: 0,
            fb: { en: 'Keep the connections you\'ve made. France awaits you!', fr: 'Gardez les liens que vous avez créés. La France vous attend !', zh: '保持联系，法国等着你！' } }
        ]
      }
    ]
  }
];

var conjVerbs = [
  // ── 1er groupe — verbes en -ER ──────────────────────────────────────
  {grp:'1', inf:'parler',    en:'to speak',          zh:'说话',
   P:  ['parle','parles','parle','parlons','parlez','parlent'],
   PC: ['ai parlé','as parlé','a parlé','avons parlé','avez parlé','ont parlé'],
   I:  ['parlais','parlais','parlait','parlions','parliez','parlaient'],
   F:  ['parlerai','parleras','parlera','parlerons','parlerez','parleront'],
   CO: ['parlerais','parlerais','parlerait','parlerions','parleriez','parleraient']},
  {grp:'1', inf:'manger',    en:'to eat',            zh:'吃',
   P:  ['mange','manges','mange','mangeons','mangez','mangent'],
   PC: ['ai mangé','as mangé','a mangé','avons mangé','avez mangé','ont mangé'],
   I:  ['mangeais','mangeais','mangeait','mangions','mangiez','mangeaient'],
   F:  ['mangerai','mangeras','mangera','mangerons','mangerez','mangeront'],
   CO: ['mangerais','mangerais','mangerait','mangerions','mangeriez','mangeraient']},
  {grp:'1', inf:'donner',    en:'to give',           zh:'给',
   P:  ['donne','donnes','donne','donnons','donnez','donnent'],
   PC: ['ai donné','as donné','a donné','avons donné','avez donné','ont donné'],
   I:  ['donnais','donnais','donnait','donnions','donniez','donnaient'],
   F:  ['donnerai','donneras','donnera','donnerons','donnerez','donneront'],
   CO: ['donnerais','donnerais','donnerait','donnerions','donneriez','donneraient']},
  {grp:'1', inf:'trouver',   en:'to find',           zh:'找到',
   P:  ['trouve','trouves','trouve','trouvons','trouvez','trouvent'],
   PC: ['ai trouvé','as trouvé','a trouvé','avons trouvé','avez trouvé','ont trouvé'],
   I:  ['trouvais','trouvais','trouvait','trouvions','trouviez','trouvaient'],
   F:  ['trouverai','trouveras','trouvera','trouverons','trouverez','trouveront'],
   CO: ['trouverais','trouverais','trouverait','trouverions','trouveriez','trouveraient']},
  {grp:'1', inf:'aimer',     en:'to love / like',    zh:'爱/喜欢',
   P:  ['aime','aimes','aime','aimons','aimez','aiment'],
   PC: ['ai aimé','as aimé','a aimé','avons aimé','avez aimé','ont aimé'],
   I:  ['aimais','aimais','aimait','aimions','aimiez','aimaient'],
   F:  ['aimerai','aimeras','aimera','aimerons','aimerez','aimeront'],
   CO: ['aimerais','aimerais','aimerait','aimerions','aimeriez','aimeraient']},
  {grp:'1', inf:'travailler',en:'to work',           zh:'工作',
   P:  ['travaille','travailles','travaille','travaillons','travaillez','travaillent'],
   PC: ['ai travaillé','as travaillé','a travaillé','avons travaillé','avez travaillé','ont travaillé'],
   I:  ['travaillais','travaillais','travaillait','travaillions','travailliez','travaillaient'],
   F:  ['travaillerai','travailleras','travaillera','travaillerons','travaillerez','travailleront'],
   CO: ['travaillerais','travaillerais','travaillerait','travaillerions','travailleriez','travailleraient']},
  {grp:'1', inf:'habiter',   en:'to live / reside',  zh:'居住',
   P:  ['habite','habites','habite','habitons','habitez','habitent'],
   PC: ['ai habité','as habité','a habité','avons habité','avez habité','ont habité'],
   I:  ['habitais','habitais','habitait','habitions','habitiez','habitaient'],
   F:  ['habiterai','habiteras','habitera','habiterons','habiterez','habiteront'],
   CO: ['habiterais','habiterais','habiterait','habiterions','habiteriez','habiteraient']},
  {grp:'1', inf:'regarder',  en:'to watch / look',   zh:'看/观看',
   P:  ['regarde','regardes','regarde','regardons','regardez','regardent'],
   PC: ['ai regardé','as regardé','a regardé','avons regardé','avez regardé','ont regardé'],
   I:  ['regardais','regardais','regardait','regardions','regardiez','regardaient'],
   F:  ['regarderai','regarderas','regardera','regarderons','regarderez','regarderont'],
   CO: ['regarderais','regarderais','regarderait','regarderions','regarderiez','regarderaient']},
  {grp:'1', inf:'chanter',   en:'to sing',           zh:'唱歌',
   P:  ['chante','chantes','chante','chantons','chantez','chantent'],
   PC: ['ai chanté','as chanté','a chanté','avons chanté','avez chanté','ont chanté'],
   I:  ['chantais','chantais','chantait','chantions','chantiez','chantaient'],
   F:  ['chanterai','chanteras','chantera','chanterons','chanterez','chanteront'],
   CO: ['chanterais','chanterais','chanterait','chanterions','chanteriez','chanteraient']},
  {grp:'1', inf:'acheter',   en:'to buy',            zh:'买',
   P:  ['achète','achètes','achète','achetons','achetez','achètent'],
   PC: ['ai acheté','as acheté','a acheté','avons acheté','avez acheté','ont acheté'],
   I:  ['achetais','achetais','achetait','achetions','achetiez','achetaient'],
   F:  ['achèterai','achèteras','achètera','achèterons','achèterez','achèteront'],
   CO: ['achèterais','achèterais','achèterait','achèterions','achèteriez','achèteraient']},
  // ── 2ème groupe — verbes en -IR réguliers ───────────────────────────
  {grp:'2', inf:'finir',     en:'to finish',         zh:'结束/完成',
   P:  ['finis','finis','finit','finissons','finissez','finissent'],
   PC: ['ai fini','as fini','a fini','avons fini','avez fini','ont fini'],
   I:  ['finissais','finissais','finissait','finissions','finissiez','finissaient'],
   F:  ['finirai','finiras','finira','finirons','finirez','finiront'],
   CO: ['finirais','finirais','finirait','finirions','finiriez','finiraient']},
  {grp:'2', inf:'choisir',   en:'to choose',         zh:'选择',
   P:  ['choisis','choisis','choisit','choisissons','choisissez','choisissent'],
   PC: ['ai choisi','as choisi','a choisi','avons choisi','avez choisi','ont choisi'],
   I:  ['choisissais','choisissais','choisissait','choisissions','choisissiez','choisissaient'],
   F:  ['choisirai','choisiras','choisira','choisirons','choisirez','choisiront'],
   CO: ['choisirais','choisirais','choisirait','choisirions','choisiriez','choisiraient']},
  {grp:'2', inf:'réussir',   en:'to succeed',        zh:'成功',
   P:  ['réussis','réussis','réussit','réussissons','réussissez','réussissent'],
   PC: ['ai réussi','as réussi','a réussi','avons réussi','avez réussi','ont réussi'],
   I:  ['réussissais','réussissais','réussissait','réussissions','réussissiez','réussissaient'],
   F:  ['réussirai','réussiras','réussira','réussirons','réussirez','réussiront'],
   CO: ['réussirais','réussirais','réussirait','réussirions','réussiriez','réussiraient']},
  {grp:'2', inf:'grandir',   en:'to grow up',        zh:'成长',
   P:  ['grandis','grandis','grandit','grandissons','grandissez','grandissent'],
   PC: ['ai grandi','as grandi','a grandi','avons grandi','avez grandi','ont grandi'],
   I:  ['grandissais','grandissais','grandissait','grandissions','grandissiez','grandissaient'],
   F:  ['grandirai','grandiras','grandira','grandirons','grandirez','grandiront'],
   CO: ['grandirais','grandirais','grandirait','grandirions','grandiriez','grandiraient']},
  {grp:'2', inf:'remplir',   en:'to fill',           zh:'填充',
   P:  ['remplis','remplis','remplit','remplissons','remplissez','remplissent'],
   PC: ['ai rempli','as rempli','a rempli','avons rempli','avez rempli','ont rempli'],
   I:  ['remplissais','remplissais','remplissait','remplissions','remplissiez','remplissaient'],
   F:  ['remplirai','rempliras','remplira','remplirons','remplirez','rempliront'],
   CO: ['remplirais','remplirais','remplirait','remplirions','rempliriez','rempliraient']},
  {grp:'2', inf:'obéir',     en:'to obey',           zh:'服从',
   P:  ['obéis','obéis','obéit','obéissons','obéissez','obéissent'],
   PC: ['ai obéi','as obéi','a obéi','avons obéi','avez obéi','ont obéi'],
   I:  ['obéissais','obéissais','obéissait','obéissions','obéissiez','obéissaient'],
   F:  ['obéirai','obéiras','obéira','obéirons','obéirez','obéiront'],
   CO: ['obéirais','obéirais','obéirait','obéirions','obéiriez','obéiraient']},
  {grp:'2', inf:'réfléchir', en:'to think / reflect',zh:'思考',
   P:  ['réfléchis','réfléchis','réfléchit','réfléchissons','réfléchissez','réfléchissent'],
   PC: ['ai réfléchi','as réfléchi','a réfléchi','avons réfléchi','avez réfléchi','ont réfléchi'],
   I:  ['réfléchissais','réfléchissais','réfléchissait','réfléchissions','réfléchissiez','réfléchissaient'],
   F:  ['réfléchirai','réfléchiras','réfléchira','réfléchirons','réfléchirez','réfléchiront'],
   CO: ['réfléchirais','réfléchirais','réfléchirait','réfléchirions','réfléchiriez','réfléchiraient']},
  {grp:'2', inf:'grossir',   en:'to gain weight',    zh:'增重',
   P:  ['grossis','grossis','grossit','grossissons','grossissez','grossissent'],
   PC: ['ai grossi','as grossi','a grossi','avons grossi','avez grossi','ont grossi'],
   I:  ['grossissais','grossissais','grossissait','grossissions','grossissiez','grossissaient'],
   F:  ['grossirai','grossiras','grossira','grossirons','grossirez','grossiront'],
   CO: ['grossirais','grossirais','grossirait','grossirions','grossiriez','grossiraient']},
  {grp:'2', inf:'maigrir',   en:'to lose weight',    zh:'减重',
   P:  ['maigris','maigris','maigrit','maigrissons','maigrissez','maigrissent'],
   PC: ['ai maigri','as maigri','a maigri','avons maigri','avez maigri','ont maigri'],
   I:  ['maigrissais','maigrissais','maigrissait','maigrissions','maigrissiez','maigrissaient'],
   F:  ['maigrirai','maigriras','maigrira','maigrirons','maigrirez','maigriront'],
   CO: ['maigrirais','maigrirais','maigrirait','maigririons','maigririez','maigriraient']},
  {grp:'2', inf:'bâtir',     en:'to build',          zh:'建造',
   P:  ['bâtis','bâtis','bâtit','bâtissons','bâtissez','bâtissent'],
   PC: ['ai bâti','as bâti','a bâti','avons bâti','avez bâti','ont bâti'],
   I:  ['bâtissais','bâtissais','bâtissait','bâtissions','bâtissiez','bâtissaient'],
   F:  ['bâtirai','bâtiras','bâtira','bâtirons','bâtirez','bâtiront'],
   CO: ['bâtirais','bâtirais','bâtirait','bâtirions','bâtiriez','bâtiraient']},
  // ── 3ème groupe — verbes irréguliers ────────────────────────────────
  {grp:'3', inf:'être',      en:'to be',             zh:'是/存在',
   P:  ['suis','es','est','sommes','êtes','sont'],
   PC: ['ai été','as été','a été','avons été','avez été','ont été'],
   I:  ['étais','étais','était','étions','étiez','étaient'],
   F:  ['serai','seras','sera','serons','serez','seront'],
   CO: ['serais','serais','serait','serions','seriez','seraient']},
  {grp:'3', inf:'avoir',     en:'to have',           zh:'有',
   P:  ['ai','as','a','avons','avez','ont'],
   PC: ['ai eu','as eu','a eu','avons eu','avez eu','ont eu'],
   I:  ['avais','avais','avait','avions','aviez','avaient'],
   F:  ['aurai','auras','aura','aurons','aurez','auront'],
   CO: ['aurais','aurais','aurait','aurions','auriez','auraient']},
  {grp:'3', inf:'faire',     en:'to do / make',      zh:'做',
   P:  ['fais','fais','fait','faisons','faites','font'],
   PC: ['ai fait','as fait','a fait','avons fait','avez fait','ont fait'],
   I:  ['faisais','faisais','faisait','faisions','faisiez','faisaient'],
   F:  ['ferai','feras','fera','ferons','ferez','feront'],
   CO: ['ferais','ferais','ferait','ferions','feriez','feraient']},
  {grp:'3', inf:'aller',     en:'to go',             zh:'去',
   P:  ['vais','vas','va','allons','allez','vont'],
   PC: ['suis allé(e)','es allé(e)','est allé(e)','sommes allé(e)s','êtes allé(e)s','sont allé(e)s'],
   I:  ['allais','allais','allait','allions','alliez','allaient'],
   F:  ['irai','iras','ira','irons','irez','iront'],
   CO: ['irais','irais','irait','irions','iriez','iraient']},
  {grp:'3', inf:'venir',     en:'to come',           zh:'来',
   P:  ['viens','viens','vient','venons','venez','viennent'],
   PC: ['suis venu(e)','es venu(e)','est venu(e)','sommes venu(e)s','êtes venu(e)s','sont venu(e)s'],
   I:  ['venais','venais','venait','venions','veniez','venaient'],
   F:  ['viendrai','viendras','viendra','viendrons','viendrez','viendront'],
   CO: ['viendrais','viendrais','viendrait','viendrions','viendriez','viendraient']},
  {grp:'3', inf:'pouvoir',   en:'to be able to',     zh:'能/可以',
   P:  ['peux','peux','peut','pouvons','pouvez','peuvent'],
   PC: ['ai pu','as pu','a pu','avons pu','avez pu','ont pu'],
   I:  ['pouvais','pouvais','pouvait','pouvions','pouviez','pouvaient'],
   F:  ['pourrai','pourras','pourra','pourrons','pourrez','pourront'],
   CO: ['pourrais','pourrais','pourrait','pourrions','pourriez','pourraient']},
  {grp:'3', inf:'vouloir',   en:'to want',           zh:'想要',
   P:  ['veux','veux','veut','voulons','voulez','veulent'],
   PC: ['ai voulu','as voulu','a voulu','avons voulu','avez voulu','ont voulu'],
   I:  ['voulais','voulais','voulait','voulions','vouliez','voulaient'],
   F:  ['voudrai','voudras','voudra','voudrons','voudrez','voudront'],
   CO: ['voudrais','voudrais','voudrait','voudrions','voudriez','voudraient']},
  {grp:'3', inf:'devoir',    en:'to have to / must', zh:'必须/应该',
   P:  ['dois','dois','doit','devons','devez','doivent'],
   PC: ['ai dû','as dû','a dû','avons dû','avez dû','ont dû'],
   I:  ['devais','devais','devait','devions','deviez','devaient'],
   F:  ['devrai','devras','devra','devrons','devrez','devront'],
   CO: ['devrais','devrais','devrait','devrions','devriez','devraient']},
  {grp:'3', inf:'savoir',    en:'to know (a fact)',  zh:'知道',
   P:  ['sais','sais','sait','savons','savez','savent'],
   PC: ['ai su','as su','a su','avons su','avez su','ont su'],
   I:  ['savais','savais','savait','savions','saviez','savaient'],
   F:  ['saurai','sauras','saura','saurons','saurez','sauront'],
   CO: ['saurais','saurais','saurait','saurions','sauriez','sauraient']},
  {grp:'3', inf:'prendre',   en:'to take',           zh:'拿/取',
   P:  ['prends','prends','prend','prenons','prenez','prennent'],
   PC: ['ai pris','as pris','a pris','avons pris','avez pris','ont pris'],
   I:  ['prenais','prenais','prenait','prenions','preniez','prenaient'],
   F:  ['prendrai','prendras','prendra','prendrons','prendrez','prendront'],
   CO: ['prendrais','prendrais','prendrait','prendrions','prendriez','prendraient']},
  {grp:'3', inf:'voir',      en:'to see',            zh:'看见',
   P:  ['vois','vois','voit','voyons','voyez','voient'],
   PC: ['ai vu','as vu','a vu','avons vu','avez vu','ont vu'],
   I:  ['voyais','voyais','voyait','voyions','voyiez','voyaient'],
   F:  ['verrai','verras','verra','verrons','verrez','verront'],
   CO: ['verrais','verrais','verrait','verrions','verriez','verraient']},
  {grp:'3', inf:'dire',      en:'to say / tell',     zh:'说',
   P:  ['dis','dis','dit','disons','dites','disent'],
   PC: ['ai dit','as dit','a dit','avons dit','avez dit','ont dit'],
   I:  ['disais','disais','disait','disions','disiez','disaient'],
   F:  ['dirai','diras','dira','dirons','direz','diront'],
   CO: ['dirais','dirais','dirait','dirions','diriez','diraient']},
  {grp:'3', inf:'mettre',    en:'to put / place',    zh:'放置',
   P:  ['mets','mets','met','mettons','mettez','mettent'],
   PC: ['ai mis','as mis','a mis','avons mis','avez mis','ont mis'],
   I:  ['mettais','mettais','mettait','mettions','mettiez','mettaient'],
   F:  ['mettrai','mettras','mettra','mettrons','mettrez','mettront'],
   CO: ['mettrais','mettrais','mettrait','mettrions','mettriez','mettraient']},
  {grp:'3', inf:'partir',    en:'to leave',          zh:'离开',
   P:  ['pars','pars','part','partons','partez','partent'],
   PC: ['suis parti(e)','es parti(e)','est parti(e)','sommes parti(e)s','êtes parti(e)s','sont parti(e)s'],
   I:  ['partais','partais','partait','partions','partiez','partaient'],
   F:  ['partirai','partiras','partira','partirons','partirez','partiront'],
   CO: ['partirais','partirais','partirait','partirions','partiriez','partiraient']},
  {grp:'3', inf:'lire',      en:'to read',           zh:'阅读',
   P:  ['lis','lis','lit','lisons','lisez','lisent'],
   PC: ['ai lu','as lu','a lu','avons lu','avez lu','ont lu'],
   I:  ['lisais','lisais','lisait','lisions','lisiez','lisaient'],
   F:  ['lirai','liras','lira','lirons','lirez','liront'],
   CO: ['lirais','lirais','lirait','lirions','liriez','liraient']},
  {grp:'3', inf:'écrire',    en:'to write',          zh:'写作',
   P:  ['écris','écris','écrit','écrivons','écrivez','écrivent'],
   PC: ['ai écrit','as écrit','a écrit','avons écrit','avez écrit','ont écrit'],
   I:  ['écrivais','écrivais','écrivait','écrivions','écriviez','écrivaient'],
   F:  ['écrirai','écriras','écrira','écrirons','écrirez','écriront'],
   CO: ['écrirais','écrirais','écrirait','écririons','écririez','écriraient']},
  {grp:'3', inf:'comprendre',en:'to understand',     zh:'理解',
   P:  ['comprends','comprends','comprend','comprenons','comprenez','comprennent'],
   PC: ['ai compris','as compris','a compris','avons compris','avez compris','ont compris'],
   I:  ['comprenais','comprenais','comprenait','comprenions','compreniez','comprenaient'],
   F:  ['comprendrai','comprendras','comprendra','comprendrons','comprendrez','comprendront'],
   CO: ['comprendrais','comprendrais','comprendrait','comprendrions','comprendriez','comprendraient']},
  {grp:'3', inf:'connaître', en:'to know (s.o.)',    zh:'认识',
   P:  ['connais','connais','connaît','connaissons','connaissez','connaissent'],
   PC: ['ai connu','as connu','a connu','avons connu','avez connu','ont connu'],
   I:  ['connaissais','connaissais','connaissait','connaissions','connaissiez','connaissaient'],
   F:  ['connaîtrai','connaîtras','connaîtra','connaîtrons','connaîtrez','connaîtront'],
   CO: ['connaîtrais','connaîtrais','connaîtrait','connaîtrions','connaîtriez','connaîtraient']},
  {grp:'3', inf:'vivre',     en:'to live',           zh:'生活',
   P:  ['vis','vis','vit','vivons','vivez','vivent'],
   PC: ['ai vécu','as vécu','a vécu','avons vécu','avez vécu','ont vécu'],
   I:  ['vivais','vivais','vivait','vivions','viviez','vivaient'],
   F:  ['vivrai','vivras','vivra','vivrons','vivrez','vivront'],
   CO: ['vivrais','vivrais','vivrait','vivrions','vivriez','vivraient']},
  {grp:'3', inf:'attendre',  en:'to wait',           zh:'等待',
   P:  ['attends','attends','attend','attendons','attendez','attendent'],
   PC: ['ai attendu','as attendu','a attendu','avons attendu','avez attendu','ont attendu'],
   I:  ['attendais','attendais','attendait','attendions','attendiez','attendaient'],
   F:  ['attendrai','attendras','attendra','attendrons','attendrez','attendront'],
   CO: ['attendrais','attendrais','attendrait','attendrions','attendriez','attendraient']},
  // ── Verbes pronominaux ───────────────────────────────────────────────
  {grp:'pro', pro:true, inf:"se lever",    en:'to get up',         zh:'起床',
   P:  ["me lève","te lèves","se lève","nous levons","vous levez","se lèvent"],
   PC: ["me suis levé(e)","t'es levé(e)","s'est levé(e)","nous sommes levé(e)s","vous êtes levé(e)s","se sont levé(e)s"],
   I:  ["me levais","te levais","se levait","nous levions","vous leviez","se levaient"],
   F:  ["me lèverai","te lèveras","se lèvera","nous lèverons","vous lèverez","se lèveront"],
   CO: ["me lèverais","te lèverais","se lèverait","nous lèverions","vous lèveriez","se lèveraient"]},
  {grp:'pro', pro:true, inf:"se coucher",  en:'to go to bed',      zh:'睡觉/躺下',
   P:  ["me couche","te couches","se couche","nous couchons","vous couchez","se couchent"],
   PC: ["me suis couché(e)","t'es couché(e)","s'est couché(e)","nous sommes couché(e)s","vous êtes couché(e)s","se sont couché(e)s"],
   I:  ["me couchais","te couchais","se couchait","nous couchions","vous couchiez","se couchaient"],
   F:  ["me coucherai","te coucheras","se couchera","nous coucherons","vous coucherez","se coucheront"],
   CO: ["me coucherais","te coucherais","se coucherait","nous coucherions","vous coucheriez","se coucheraient"]},
  {grp:'pro', pro:true, inf:"s'appeler",   en:'to be called',      zh:'叫做',
   P:  ["m'appelle","t'appelles","s'appelle","nous appelons","vous appelez","s'appellent"],
   PC: ["me suis appelé(e)","t'es appelé(e)","s'est appelé(e)","nous sommes appelé(e)s","vous êtes appelé(e)s","se sont appelé(e)s"],
   I:  ["m'appelais","t'appelais","s'appelait","nous appelions","vous appeliez","s'appelaient"],
   F:  ["m'appellerai","t'appelleras","s'appellera","nous appellerons","vous appellerez","s'appelleront"],
   CO: ["m'appellerais","t'appellerais","s'appellerait","nous appellerions","vous appelleriez","s'appelleraient"]},
  {grp:'pro', pro:true, inf:"se laver",    en:'to wash oneself',   zh:'洗漱',
   P:  ["me lave","te laves","se lave","nous lavons","vous lavez","se lavent"],
   PC: ["me suis lavé(e)","t'es lavé(e)","s'est lavé(e)","nous sommes lavé(e)s","vous êtes lavé(e)s","se sont lavé(e)s"],
   I:  ["me lavais","te lavais","se lavait","nous lavions","vous laviez","se lavaient"],
   F:  ["me laverai","te laveras","se lavera","nous laverons","vous laverez","se laveront"],
   CO: ["me laverais","te laverais","se laverait","nous laverions","vous laveriez","se laveraient"]},
  {grp:'pro', pro:true, inf:"s'habiller",  en:'to get dressed',    zh:'穿衣服',
   P:  ["m'habille","t'habilles","s'habille","nous habillons","vous habillez","s'habillent"],
   PC: ["me suis habillé(e)","t'es habillé(e)","s'est habillé(e)","nous sommes habillé(e)s","vous êtes habillé(e)s","se sont habillé(e)s"],
   I:  ["m'habillais","t'habillais","s'habillait","nous habillions","vous habilliez","s'habillaient"],
   F:  ["m'habillerai","t'habilleras","s'habillera","nous habillerons","vous habillerez","s'habilleront"],
   CO: ["m'habillerais","t'habillerais","s'habillerait","nous habillerions","vous habilleriez","s'habilleraient"]},
  {grp:'pro', pro:true, inf:"se souvenir", en:'to remember',       zh:'记得',
   P:  ["me souviens","te souviens","se souvient","nous souvenons","vous souvenez","se souviennent"],
   PC: ["me suis souvenu(e)","t'es souvenu(e)","s'est souvenu(e)","nous sommes souvenu(e)s","vous êtes souvenu(e)s","se sont souvenu(e)s"],
   I:  ["me souvenais","te souvenais","se souvenait","nous souvenions","vous souveniez","se souvenaient"],
   F:  ["me souviendrai","te souviendras","se souviendra","nous souviendrons","vous souviendrez","se souviendront"],
   CO: ["me souviendrais","te souviendrais","se souviendrait","nous souviendrions","vous souviendriez","se souviendraient"]},
  {grp:'pro', pro:true, inf:"s'endormir",  en:'to fall asleep',    zh:'入睡',
   P:  ["m'endors","t'endors","s'endort","nous endormons","vous endormez","s'endorment"],
   PC: ["me suis endormi(e)","t'es endormi(e)","s'est endormi(e)","nous sommes endormi(e)s","vous êtes endormi(e)s","se sont endormi(e)s"],
   I:  ["m'endormais","t'endormais","s'endormait","nous endormions","vous endormiez","s'endormaient"],
   F:  ["m'endormirai","t'endormiras","s'endormira","nous endormirons","vous endormirez","s'endormiront"],
   CO: ["m'endormirais","t'endormirais","s'endormirait","nous endormirions","vous endormiriez","s'endormiraient"]},
  {grp:'pro', pro:true, inf:"se dépêcher", en:'to hurry',          zh:'赶快',
   P:  ["me dépêche","te dépêches","se dépêche","nous dépêchons","vous dépêchez","se dépêchent"],
   PC: ["me suis dépêché(e)","t'es dépêché(e)","s'est dépêché(e)","nous sommes dépêché(e)s","vous êtes dépêché(e)s","se sont dépêché(e)s"],
   I:  ["me dépêchais","te dépêchais","se dépêchait","nous dépêchions","vous dépêchiez","se dépêchaient"],
   F:  ["me dépêcherai","te dépêcheras","se dépêchera","nous dépêcherons","vous dépêcherez","se dépêcheront"],
   CO: ["me dépêcherais","te dépêcherais","se dépêcherait","nous dépêcherions","vous dépêcheriez","se dépêcheraient"]},
  {grp:'pro', pro:true, inf:"se promener", en:'to go for a walk',  zh:'散步',
   P:  ["me promène","te promènes","se promène","nous promenons","vous promenez","se promènent"],
   PC: ["me suis promené(e)","t'es promené(e)","s'est promené(e)","nous sommes promené(e)s","vous êtes promené(e)s","se sont promené(e)s"],
   I:  ["me promenais","te promenais","se promenait","nous promenions","vous promeniez","se promenaient"],
   F:  ["me promènerai","te promèneras","se promènera","nous promènerons","vous promènerez","se promèneront"],
   CO: ["me promènerais","te promènerais","se promènerait","nous promènerions","vous promèneriez","se promèneraient"]},
  {grp:'pro', pro:true, inf:"se disputer", en:'to argue',          zh:'争吵',
   P:  ["me dispute","te disputes","se dispute","nous disputons","vous disputez","se disputent"],
   PC: ["me suis disputé(e)","t'es disputé(e)","s'est disputé(e)","nous sommes disputé(e)s","vous êtes disputé(e)s","se sont disputé(e)s"],
   I:  ["me disputais","te disputais","se disputait","nous disputions","vous disputiez","se disputaient"],
   F:  ["me disputerai","te disputeras","se disputera","nous disputerons","vous disputerez","se disputeront"],
   CO: ["me disputerais","te disputerais","se disputerait","nous disputerions","vous disputeriez","se disputeraient"]}
];

var ecouteData = [
  { level:'A1', color:'#2F6B5E',
    nameKey:{en:'Beginner',fr:'Débutant',zh:'初级'},
    descKey:{en:'Simple daily sentences',fr:'Phrases simples du quotidien',zh:'简单的日常句子'},
    emoji:'🌱',
    exercises:[
      {t:"Bonjour, je m'appelle Marie.",
       c:["Bonjour, je m'appelle Marie.","Bonsoir, je m'appelle Marie.","Bonjour, tu t'appelles Marie."],r:0},
      {t:"J'ai vingt ans.",
       c:["J'ai vingt ans.","J'ai trente ans.","Il a vingt ans."],r:0},
      {t:"Il fait beau aujourd'hui.",
       c:["Il fait beau aujourd'hui.","Il fait chaud aujourd'hui.","Il fait beau demain."],r:0},
      {t:"Je voudrais un café, s'il vous plaît.",
       c:["Je voudrais un café, s'il vous plaît.","Je voudrais un thé, s'il vous plaît.","Je veux un café, s'il vous plaît."],r:0},
      {t:"Où est la gare ?",
       c:["Où est la gare ?","Où est la mairie ?","Où est la gare centrale ?"],r:0},
      {t:"C'est combien ?",
       c:["C'est combien ?","C'est comment ?","C'est quand ?"],r:0},
      {t:"Je suis étudiant.",
       c:["Je suis étudiant.","Je suis enseignant.","Il est étudiant."],r:0},
      {t:"Merci beaucoup, au revoir !",
       c:["Merci beaucoup, au revoir !","Merci bien, au revoir !","Merci beaucoup, bonsoir !"],r:0},
      {t:"Parlez-vous français ?",
       c:["Parlez-vous français ?","Parlez-vous anglais ?","Parles-tu français ?"],r:0},
      {t:"J'habite à Paris depuis deux ans.",
       c:["J'habite à Paris depuis deux ans.","J'habite à Lyon depuis deux ans.","J'habite à Paris depuis six mois."],r:0}
    ]
  },
  { level:'A2', color:'#2B6C93',
    nameKey:{en:'Elementary',fr:'Élémentaire',zh:'基础级'},
    descKey:{en:'Everyday situations',fr:'Situations du quotidien',zh:'日常生活情境'},
    emoji:'📘',
    exercises:[
      {t:"Est-ce que vous pouvez m'aider, s'il vous plaît ?",
       c:["Est-ce que vous pouvez m'aider, s'il vous plaît ?","Est-ce que tu peux m'aider ?","Est-ce que vous voulez m'aider ?"],r:0},
      {t:"Je cherche un hôtel pas trop cher.",
       c:["Je cherche un hôtel pas trop cher.","Je cherche un appartement pas trop cher.","Il cherche un hôtel pas trop loin."],r:0},
      {t:"Le train part à quinze heures trente.",
       c:["Le train part à quinze heures trente.","Le train arrive à quinze heures trente.","Le bus part à quinze heures trente."],r:0},
      {t:"Nous sommes allés au musée hier.",
       c:["Nous sommes allés au musée hier.","Nous sommes allés au cinéma hier.","Ils sont allés au musée hier."],r:0},
      {t:"Il faut tourner à gauche après le feu rouge.",
       c:["Il faut tourner à gauche après le feu rouge.","Il faut tourner à droite après le feu rouge.","Il faut aller tout droit après le feu rouge."],r:0},
      {t:"Je préfère boire du café le matin.",
       c:["Je préfère boire du café le matin.","Je préfère boire du thé le matin.","Elle préfère boire du café le soir."],r:0},
      {t:"Vous avez réservé une table pour deux ?",
       c:["Vous avez réservé une table pour deux ?","Vous avez réservé une chambre pour deux ?","Vous avez réservé une table pour quatre ?"],r:0},
      {t:"Il y a beaucoup de monde dans ce restaurant.",
       c:["Il y a beaucoup de monde dans ce restaurant.","Il n'y a personne dans ce restaurant.","Il y a beaucoup de monde dans ce café."],r:0},
      {t:"Je ne comprends pas, vous pouvez répéter ?",
       c:["Je ne comprends pas, vous pouvez répéter ?","Je ne parle pas, vous pouvez répéter ?","Je ne comprends pas, vous pouvez parler moins vite ?"],r:0},
      {t:"Elle a acheté une belle robe rouge.",
       c:["Elle a acheté une belle robe rouge.","Elle a acheté une belle robe bleue.","Il a acheté une belle robe rouge."],r:0}
    ]
  },
  { level:'B1', color:'#4A47A3',
    nameKey:{en:'Intermediate',fr:'Intermédiaire',zh:'中级'},
    descKey:{en:'Complex structures',fr:'Structures complexes',zh:'复杂结构'},
    emoji:'🎯',
    exercises:[
      {t:"Si j'avais plus de temps, je voyagerais davantage.",
       c:["Si j'avais plus de temps, je voyagerais davantage.","Si j'avais plus d'argent, je voyagerais davantage.","Si j'avais plus de temps, je travaillerais davantage."],r:0},
      {t:"Il faudrait que tu prennes rendez-vous avant de venir.",
       c:["Il faudrait que tu prennes rendez-vous avant de venir.","Il faut que tu prennes rendez-vous avant de venir.","Il faudrait que vous preniez rendez-vous avant de venir."],r:0},
      {t:"Les résultats sont meilleurs que prévu.",
       c:["Les résultats sont meilleurs que prévu.","Les résultats sont moins bons que prévu.","Les résultats sont aussi bons que prévu."],r:0},
      {t:"Je me demande si elle a bien reçu mon message.",
       c:["Je me demande si elle a bien reçu mon message.","Je me demande si elle a bien lu mon message.","Il se demande si elle a bien reçu son message."],r:0},
      {t:"Bien que ce soit difficile, je continue mes efforts.",
       c:["Bien que ce soit difficile, je continue mes efforts.","Parce que c'est difficile, je continue mes efforts.","Bien que ce soit facile, je continue mes efforts."],r:0},
      {t:"Il m'a dit qu'il arriverait vers midi.",
       c:["Il m'a dit qu'il arriverait vers midi.","Il m'a dit qu'il partirait vers midi.","Elle m'a dit qu'il arriverait vers midi."],r:0},
      {t:"Les voisins font beaucoup trop de bruit le soir.",
       c:["Les voisins font beaucoup trop de bruit le soir.","Les voisins font beaucoup trop de bruit le matin.","Les enfants font beaucoup trop de bruit le soir."],r:0},
      {t:"Tu aurais pu me prévenir un peu plus tôt !",
       c:["Tu aurais pu me prévenir un peu plus tôt !","Tu aurais dû me prévenir un peu plus tôt !","Il aurait pu me prévenir un peu plus tôt !"],r:0},
      {t:"Le film dont tu parles est sorti l'année dernière.",
       c:["Le film dont tu parles est sorti l'année dernière.","La série dont tu parles est sortie l'année dernière.","Le film dont il parle est sorti l'année dernière."],r:0},
      {t:"Je suis en train de préparer le dîner pour ce soir.",
       c:["Je suis en train de préparer le dîner pour ce soir.","Je suis en train de préparer le déjeuner pour ce soir.","Elle est en train de préparer le dîner pour ce soir."],r:0}
    ]
  }
];
