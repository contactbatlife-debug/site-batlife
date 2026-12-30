// Pour ajouter une vidéo dans un article, insère ce bloc dans "content" :
// { type: "video", videoId: "ID_YOUTUBE", title: "Titre de la vidéo" }
//
// Date de mise à jour : quand tu modifies le texte d'un article, ajoute (ou change)
// le champ `updated: "AAAA-MM-JJ"`. Sans ce champ, Google reçoit la date de publication (`date`).

const articles = [
    {
    id: "laisser-batterie-branchee",
    lang: "fr",
    slug: "laisser-batterie-vae-branchee",
    pair: "plugged-in",
    faq: [
      { q: "Peut-on laisser le chargeur branché toute la nuit ?", a: "En général oui, avec un chargeur d'origine en bon état : le chargeur et le BMS coupent le courant une fois le plein atteint. Débranchez tout de même dès que possible, et ne chargez jamais sur une surface inflammable." },
      { q: "Recharger après 5 km abîme-t-il la batterie ?", a: "Non. Les batteries Li-Ion n'ont pas d'effet mémoire. Une petite recharge quotidienne use moins qu'un grand cycle complet." },
      { q: "Quelle est la meilleure plage de charge au quotidien ?", a: "Restez entre 20 et 80 %. Gardez le plein complet pour les longues sorties et partez peu après la fin de la charge." },
    ],
    title: "Faut-il laisser sa batterie de vélo électrique branchée ? Le vrai du faux",
    seoTitle: "Faut-il laisser sa batterie VAE branchée ?",
    keyPoints: [
      "Pas d'effet mémoire : une petite recharge quotidienne n'abîme pas la batterie.",
      "Ce qui l'use, c'est de rester à 100 % ou sous 10 % pendant des jours.",
      "Au quotidien, restez entre 20 et 80 % ; gardez le plein complet pour les longues sorties.",
    ],
    description: "Laisser le chargeur branché après la charge, charger tous les jours même après 5 km : ce qui est sans risque, ce qui use la batterie, et la routine simple à adopter.",
    date: "2026-12-05",
    readTime: 4,
    category: "Entretien",
    icon: "🔌",
    content: [
      { type: "p", text: "C'est le débat le plus courant chez les propriétaires de VAE : « je laisse branché toute la nuit, c'est grave ? » et « je recharge tous les jours même après 5 km, j'abîme ma batterie ? ». Bonne nouvelle : les deux réponses sont plutôt rassurantes, à condition de comprendre ce qui use vraiment une batterie Li-Ion." },
      { type: "h2", text: "Après la charge complète : faut-il débrancher ?" },
      { type: "p", text: "Un chargeur d'origine moderne et le BMS de la batterie coupent le courant une fois le plein atteint. Laisser la batterie branchée quelques heures après la fin de charge n'est donc pas dangereux : elle ne « continue pas de charger »." },
      { type: "list", items: [
        "Quelques heures après le plein : sans risque, la charge est coupée par le chargeur et le BMS.",
        "Plusieurs jours à 100 % : à éviter. Ce n'est pas le chargeur qui use la batterie, c'est le temps passé à tension maximale.",
        "Chargeur branché à vide, sans batterie : consommation minime mais inutile ; débranchez-le par habitude, et pour la sécurité."
      ]},
      { type: "warning", text: "Chargez toujours sur une surface non inflammable, chargeur découvert (il chauffe), avec le chargeur d'origine ou un modèle strictement compatible. Un chargeur bas de gamme sans coupure fiable est le vrai risque, pas la durée de branchement." },
      { type: "h2", text: "Charger tous les jours, même après 5 km ?" },
      { type: "p", text: "Les batteries Li-Ion n'ont pas d'« effet mémoire » : recharger après 20 % ou après 60 % de décharge ne les abîme pas. Les charges partielles répétées sont même plus douces que les grands cycles complets. Ce qui compte, c'est le temps passé aux extrêmes et la température." },
      { type: "list", items: [
        "Pas d'effet mémoire : une petite recharge quotidienne est parfaitement saine.",
        "Ce qui use : le temps passé à 100 % ou sous 10 %, la chaleur, et les décharges profondes répétées.",
        "Bonne habitude : au quotidien, restez dans la zone 20–80 % ; réservez le plein complet aux longues sorties, en partant peu après la fin de charge."
      ]},
      { type: "tip", text: "Dans BatLife, enregistrez vos charges : l'app compte les cycles réels (deux demi-charges = un cycle) et estime votre SoH. Vous verrez noir sur blanc que vos petites recharges quotidiennes ne « consomment » pas un cycle complet." },
      { type: "h2", text: "Et la nuit, dans tout ça ?" },
      { type: "p", text: "Charger la nuit n'est pas un problème en soi avec un chargeur d'origine en bon état : la coupure automatique fait son travail. Le risque vient d'un chargeur défectueux, d'une batterie endommagée ou d'un environnement inflammable — pas de l'obscurité." },
      { type: "list", items: [
        "Évitez de charger en plein soleil ou dans un garage surchauffé : la chaleur est l'ennemi n°1.",
        "Ne chargez jamais une batterie sous 0 °C : laissez-la d'abord revenir à température ambiante.",
        "Batterie gonflée, chaude ou qui sent le solvant : ne la rechargez pas, faites-la examiner."
      ]},
      { type: "h2", text: "La routine simple à retenir" },
      { type: "list", items: [
        "Au quotidien : charges partielles dans la zone 20–80 %, sans culpabiliser.",
        "Avant une longue sortie : plein complet, et départ peu après la fin de charge.",
        "Après la charge : débranchez si la batterie doit rester immobilisée plusieurs jours.",
        "Stockage prolongé : autour de 45 % de charge, au frais et au sec (mode ❄️ Hivernage de BatLife).",
        "Toujours le chargeur d'origine, à température modérée, sur surface non inflammable."
      ]},
      { type: "tip", text: "Le meilleur indicateur que votre routine est bonne : un SoH qui descend lentement, cycle après cycle. Suivez-le dans BatLife plutôt que de vous fier aux mythes — et si la jauge affiche n'importe quoi, pensez d'abord à la [recalibrer](/calibrer-sa-batterie-vae)." }
    ]
  },
  {
    id: "reinitialiser-batterie-vae",
    lang: "fr",
    slug: "reinitialiser-batterie-vae",
    pair: "reset",
    faq: [
      { q: "Un reset du BMS peut-il réparer une batterie usée ?", a: "Non. Il réveille un BMS verrouillé en protection ou efface un défaut temporaire, mais ne restaure pas des cellules usées." },
      { q: "Batterie à 0 V : faut-il insister ?", a: "Après 1 à 2 heures de charge surveillée avec le chargeur d'origine, sans changement, arrêtez et consultez un professionnel." },
      { q: "Reset ou calibration, quelle différence ?", a: "Le reset réveille le BMS. La calibration recale la jauge quand le pourcentage affiché dérive alors que la batterie charge normalement." },
    ],
    title: "Réinitialiser une batterie de vélo électrique : reset du BMS, mode d'emploi",
    seoTitle: "Réinitialiser une batterie VAE : reset du BMS",
    keyPoints: [
      "Un reset réveille un BMS bloqué en protection ; il ne répare pas des cellules usées.",
      "Laissez reposer 30 à 60 min, nettoyez les contacts, puis chargez 1 à 2 h sous surveillance.",
      "Batterie gonflée, chaude ou odorante : n'insistez pas, faites-la examiner.",
    ],
    description: "Batterie qui ne charge plus ou n'affiche plus rien ? Ce qu'un reset du BMS peut faire (et ne peut pas faire), la méthode douce pas à pas, et quand s'arrêter.",
    date: "2026-12-05",
    readTime: 5,
    category: "Tutoriels",
    icon: "🔄",
    content: [
      { type: "p", text: "Votre batterie de VAE ne charge plus, n'affiche plus rien, ou sort 0 V au multimètre ? Avant de la déclarer morte, sachez que le BMS — le circuit de protection de la batterie — s'est peut-être simplement mis en sécurité. Dans certains cas, un « reset » doux suffit à le réveiller. Voici la méthode, et ses limites." },
      { type: "h2", text: "Ce qu'un reset peut faire (et ne peut pas faire)" },
      { type: "list", items: [
        "Peut : réveiller un BMS verrouillé en protection après une décharge profonde, un court-circuit ou une surintensité.",
        "Peut : effacer un défaut temporaire et rendre la batterie à nouveau chargeable.",
        "Ne peut pas : restaurer des cellules usées ou réparer une cellule endommagée.",
        "Ne peut pas : recalibrer le pourcentage affiché — ça, c'est le rôle de la calibration, pas du reset."
      ]},
      { type: "h2", text: "Avant de toucher à quoi que ce soit : l'inspection" },
      { type: "list", items: [
        "Boîtier gonflé, déformé ou fissuré : ne tentez rien, faites examiner la batterie.",
        "Odeur de solvant, chaleur anormale, traces de fuite : stop, risque d'emballement thermique.",
        "Connecteurs oxydés ou humides : séchez et nettoyez avant toute tentative.",
        "Batterie encore sous garantie : passez par le revendeur, pas par le bricolage."
      ]},
      { type: "warning", text: "N'ouvrez jamais le boîtier d'une batterie de VAE, ne court-circuitez jamais ses bornes, et ne tentez pas de la « réveiller » avec une alimentation de laboratoire ou une autre batterie. Ces manipulations présentent un risque réel d'incendie." },
      { type: "h2", text: "La méthode douce : repos + reconnexion" },
      { type: "list", items: [
        "Éteignez le vélo et retirez la batterie (si elle est amovible).",
        "Laissez-la reposer 30 à 60 minutes à température ambiante : ce repos permet au BMS de relâcher certaines protections verrouillées.",
        "Inspectez et séchez les contacts, puis remettez la batterie en place correctement enclenchée.",
        "Branchez le chargeur d'origine et observez : voyant de charge normal, tension qui remonte progressivement.",
        "Si rien ne change après 1 à 2 heures de charge surveillée, passez à l'étape suivante."
      ]},
      { type: "tip", text: "Notez la tension au repos dans BatLife avant et après la tentative (mode expert) : vous objectivez le résultat au lieu de vous fier au seul pourcentage du display, souvent trompeur." },
      { type: "h2", text: "Selon les marques : bouton, veille profonde, revendeur" },
      { type: "list", items: [
        "Batterie avec bouton test / reset : appuyez selon la notice (souvent 5 à 10 secondes), batterie déconnectée du vélo.",
        "Batterie en veille profonde (0 V en sortie) : certains BMS se réveillent avec une charge d'origine prolongée ; laissez 1 à 2 heures sous surveillance, sans jamais quitter des yeux une batterie qui chauffe.",
        "Bosch, Shimano, Yamaha, Brose : pas de reset utilisateur prévu ; le diagnostic passe par le revendeur agréé avec l'outil de diagnostic constructeur.",
        "Chargeur qui reste vert sans batterie connectée, ou rouge fixe anormal : testez d'abord le chargeur seul, il est peut-être lui-même en cause."
      ]},
      { type: "h2", text: "Reset ≠ calibration : ne pas confondre" },
      { type: "p", text: "Si la batterie charge et fonctionne mais que le pourcentage affiché est incohérent (chute de 30 % à 5 % d'un coup, plein qui semble durer des heures), le BMS n'est pas en cause : c'est la jauge qui dérive. La solution est une calibration, pas un reset — notre [guide de calibration](/calibrer-sa-batterie-vae) détaille la méthode en 4 étapes." },
      { type: "h2", text: "Quand s'arrêter et consulter" },
      { type: "list", items: [
        "La protection se déclenche à répétition après chaque reset : cellules ou BMS fatigués.",
        "Tension toujours à 0 V après repos et charge d'origine : panne interne, professionnel requis.",
        "Gonflement, chaleur, odeur à n'importe quel moment : arrêt immédiat, stockage à l'écart, examen rapide.",
        "Code erreur affiché sur la console : notez-le et transmettez-le au revendeur, il oriente le diagnostic."
      ]},
      { type: "warning", text: "Une batterie de VAE est un système lithium de plusieurs centaines de watts-heure : le respect des procédures constructeur n'est pas une formalité, c'est ce qui vous protège, vous et votre logement. Dans le doute, un professionnel vaut mieux qu'un tutoriel de plus." }
    ]
  },
    {
    id: "leave-battery-plugged-in",
    lang: "en",
    slug: "leave-ebike-battery-plugged-in",
    pair: "plugged-in",
    faq: [
      { q: "Can I leave the charger plugged in all night?", a: "Generally yes, with a good original charger: the charger and the BMS cut the current once full. Still unplug it as soon as you can, and never charge on a flammable surface." },
      { q: "Does recharging after 5 km damage the battery?", a: "No. Li-Ion batteries have no memory effect. A small daily recharge causes less wear than one large full cycle." },
      { q: "What is the best charge range for daily use?", a: "Stay between 20 and 80%. Keep the full charge for long rides and leave shortly after charging ends." },
    ],
    title: "Should you leave your e-bike battery plugged in? Separating fact from fiction",
    seoTitle: "Should you leave your e-bike battery plugged in?",
    keyPoints: [
      "No memory effect: a short daily top-up does not harm the battery.",
      "What wears it out is sitting at 100% or below 10% for days.",
      "For daily use, stay between 20 and 80%; keep the full charge for long rides.",
    ],
    description: "Leaving the charger plugged in after charging, charging every day even after 5 km: what is safe, what wears out the battery, and the simple routine to adopt.",
    date: "2026-12-05",
    readTime: 4,
    category: "Maintenance",
    icon: "🔌",
    content: [
      { type: "p", text: "This is the most common debate among e-bike owners: \"I leave it plugged in all night, is that bad?\" and \"I recharge every day even after 5 km, am I damaging my battery?\". Good news: both answers are rather reassuring, as long as you understand what really wears out a Li-Ion battery." },
      { type: "h2", text: "After a full charge: should you unplug it?" },
      { type: "p", text: "A modern original charger and the battery's BMS cut the current once full. Leaving the battery plugged in for a few hours after charging ends is therefore not dangerous: it doesn't \"keep charging\"." },
      { type: "list", items: [
        "A few hours after full: safe, the charge is cut by the charger and the BMS.",
        "Several days at 100%: avoid. It's not the charger that wears out the battery, it's the time spent at maximum voltage.",
        "Charger plugged in empty, without a battery: minimal but unnecessary consumption; unplug it as a habit, and for safety."
      ]},
      { type: "warning", text: "Always charge on a non-flammable surface, with the charger uncovered (it heats up), using the original charger or a strictly compatible model. A low-quality charger without a reliable cut-off is the real risk, not the duration of connection." },
      { type: "h2", text: "Charging every day, even after 5 km?" },
      { type: "p", text: "Li-Ion batteries have no \"memory effect\": recharging after 20% or after 60% discharge does not damage them. Repeated partial charges are even gentler than large full cycles. What matters is the time spent at extremes and the temperature." },
      { type: "list", items: [
        "No memory effect: a small daily recharge is perfectly healthy.",
        "What wears them out: time spent at 100% or below 10%, heat, and repeated deep discharges.",
        "Good habit: for daily use, stay in the 20–80% zone; save the full charge for long rides, leaving shortly after charging ends."
      ]},
      { type: "tip", text: "In BatLife, record your charges: the app counts real cycles (two half-charges = one cycle) and estimates your SoH. You will see in black and white that your small daily recharges do not \"consume\" a full cycle." },
      { type: "h2", text: "And what about charging at night?" },
      { type: "p", text: "Charging at night is not a problem in itself with a good original charger: the automatic cut-off does its job. The risk comes from a faulty charger, a damaged battery or a flammable environment — not from the dark." },
      { type: "list", items: [
        "Avoid charging in direct sunlight or in an overheated garage: heat is enemy number one.",
        "Never charge a battery below 0 °C: let it return to room temperature first.",
        "Swollen, hot or solvent-smelling battery: do not recharge it, have it examined."
      ]},
      { type: "h2", text: "The simple routine to remember" },
      { type: "list", items: [
        "Daily: partial charges in the 20–80% zone, without guilt.",
        "Before a long ride: full charge, and leave shortly after charging ends.",
        "After charging: unplug if the battery will remain unused for several days.",
        "Long storage: around 45% charge, cool and dry (BatLife's ❄️ Winter Storage mode).",
        "Always the original charger, at moderate temperature, on a non-flammable surface."
      ]},
      { type: "tip", text: "The best indicator that your routine is good: a SoH that drops slowly, cycle after cycle. Track it in BatLife rather than relying on myths — and if the gauge shows nonsense, think about [recalibrating it](/calibrate-ebike-battery) first." }
    ]
  },
  {
    id: "reset-battery-ebike",
    lang: "en",
    slug: "reset-ebike-battery",
    pair: "reset",
    faq: [
      { q: "Can a BMS reset repair a worn battery?", a: "No. It wakes up a BMS locked in protection or clears a temporary fault, but it does not restore worn cells." },
      { q: "Battery at 0 V: should I keep trying?", a: "After 1 to 2 hours of supervised charging with the original charger, if nothing changes, stop and consult a professional." },
      { q: "Reset or calibration: what is the difference?", a: "A reset wakes up the BMS. Calibration corrects the gauge when the displayed percentage drifts while the battery charges normally." },
    ],
    title: "Resetting an e-bike battery: BMS reset guide",
    keyPoints: [
      "A reset wakes a BMS locked in protection; it does not repair worn cells.",
      "Let it rest 30 to 60 min, clean the contacts, then charge 1 to 2 h under supervision.",
      "Swollen, hot or smelly battery: stop and have it examined.",
    ],
    description: "Battery won't charge or shows nothing? What a BMS reset can do (and cannot do), the gentle step-by-step method, and when to stop.",
    date: "2026-12-05",
    readTime: 5,
    category: "Tutorials",
    icon: "🔄",
    content: [
      { type: "p", text: "Your e-bike battery won't charge, shows nothing, or reads 0 V on a multimeter? Before declaring it dead, know that the BMS — the battery's protection circuit — may have simply entered a safe mode. In some cases, a gentle \"reset\" is enough to wake it up. Here is the method, and its limits." },
      { type: "h2", text: "What a reset can do (and cannot do)" },
      { type: "list", items: [
        "Can: wake up a BMS locked in protection after a deep discharge, short circuit or overcurrent.",
        "Can: clear a temporary fault and make the battery chargeable again.",
        "Cannot: restore worn cells or repair a damaged cell.",
        "Cannot: recalibrate the displayed percentage — that is the role of calibration, not a reset."
      ]},
      { type: "h2", text: "Before touching anything: the inspection" },
      { type: "list", items: [
        "Swollen, deformed or cracked casing: do not attempt anything, have the battery examined.",
        "Solvent smell, abnormal heat, signs of leakage: stop, risk of thermal runaway.",
        "Oxidized or damp connectors: dry and clean them before any attempt.",
        "Battery still under warranty: go through the dealer, not DIY."
      ]},
      { type: "warning", text: "Never open an e-bike battery casing, never short-circuit its terminals, and do not try to \"wake it up\" with a laboratory power supply or another battery. These operations present a real fire risk." },
      { type: "h2", text: "The gentle method: rest + reconnection" },
      { type: "list", items: [
        "Turn off the bike and remove the battery (if removable).",
        "Let it rest for 30 to 60 minutes at room temperature: this rest allows the BMS to release certain locked protections.",
        "Inspect and dry the contacts, then put the battery back in place, properly clicked in.",
        "Plug in the original charger and observe: normal charging light, voltage gradually rising.",
        "If nothing changes after 1 to 2 hours of supervised charging, move to the next step."
      ]},
      { type: "tip", text: "Record the resting voltage in BatLife before and after the attempt (expert mode): you objectify the result instead of relying solely on the display's percentage, which is often misleading." },
      { type: "h2", text: "Depending on the brand: button, deep sleep, dealer" },
      { type: "list", items: [
        "Battery with a test/reset button: press according to the manual (often 5 to 10 seconds), battery disconnected from the bike.",
        "Battery in deep sleep (0 V output): some BMS wake up with a prolonged original charge; leave for 1 to 2 hours under supervision, never taking your eyes off a battery that heats up.",
        "Bosch, Shimano, Yamaha, Brose: no user reset provided; diagnosis goes through an authorized dealer with the manufacturer's diagnostic tool.",
        "Charger stays green without a battery connected, or abnormal solid red: test the charger alone first, it may be the cause."
      ]},
      { type: "h2", text: "Reset ≠ calibration: do not confuse them" },
      { type: "p", text: "If the battery charges and works but the displayed percentage is inconsistent (drops from 30% to 5% at once, full charge seems to last for hours), the BMS is not the cause: the gauge is drifting. The solution is a calibration, not a reset — our [calibration guide](/calibrate-ebike-battery) details the 4-step method." },
      { type: "h2", text: "When to stop and consult" },
      { type: "list", items: [
        "Protection triggers repeatedly after each reset: tired cells or BMS.",
        "Voltage still 0 V after rest and original charge: internal failure, professional required.",
        "Swelling, heat, smell at any time: immediate stop, store away, prompt examination.",
        "Error code displayed on the console: note it and pass it on to the dealer, it guides the diagnosis."
      ]},
      { type: "warning", text: "An e-bike battery is a lithium system of several hundred watt-hours: respecting manufacturer procedures is not a formality, it is what protects you and your home. When in doubt, a professional is better than one more tutorial." }
    ]
  },
        {
    id: "batterie-vae-occasion",
    lang: "fr",
    slug: "verifier-batterie-vae-occasion",
    pair: "used-battery",
    faq: [
      { q: "Comment tester une batterie d'occasion sans multimètre ?", a: "Faites un essai de 10 à 15 minutes en côte ou en assistance élevée. Une chute brutale du pourcentage, par exemple de 80 % à 40 %, est un signe de cellules fatiguées." },
      { q: "Combien de temps laisser reposer la batterie avant de mesurer ?", a: "Au moins 2 heures après une charge ou une sortie, pour que la tension au repos se stabilise." },
      { q: "Une batterie qui gonfle peut-elle quand même s'acheter ?", a: "Non. Un boîtier gonflé ou déformé signale des cellules endommagées : il faut renoncer à l'achat." },
    ],
    title: "Comment vérifier l'état d'une batterie VAE d'occasion avant d'acheter ?",
    seoTitle: "Vérifier une batterie VAE d'occasion avant d'acheter",
    keyPoints: [
      "Boîtier gonflé, fissuré ou connecteurs corrodés : renoncez à l'achat.",
      "Laissez reposer la batterie 2 h, puis mesurez la tension au repos avec un multimètre.",
      "Faites un essai de 10 à 15 min en côte : une chute brutale du pourcentage trahit des cellules fatiguées.",
    ],
    description: "Acheter une batterie de vélo électrique d'occasion ? Voici les 4 tests indispensables pour vérifier son état et négocier le bon prix.",
    date: "2026-11-28",
    readTime: 4,
    category: "Tutoriels",
    icon: "🔍",
    content: [
      { type: "p", text: "Acheter un vélo électrique d'occasion est une excellente affaire, mais la batterie représente souvent 30 à 50 % de la valeur du vélo. Une batterie usée peut coûter plus cher que l'économie réalisée. Voici 4 étapes concrètes pour éviter les mauvaises surprises." },
      { type: "h2", text: "1. L'inspection visuelle (les signes qui ne trompent pas)" },
      { type: "p", text: "Avant même de parler technique, observez le boîtier. Certains défauts physiques sont des signaux d'alarme immédiats." },
      { type: "list", items: [
        "Gonflement ou déformation du boîtier : signe de cellules endommagées ou de gaz interne. Fuyez.",
        "Corrosion sur les connecteurs : indique une exposition à l'humidité et une possible oxydation des circuits.",
        "Chocs importants ou fissures : un impact violent a pu endommager le BMS (Battery Management System)."
      ]},
      { type: "h2", text: "2. Le test de la tension au repos" },
      { type: "p", text: "Le pourcentage affiché sur l'écran du vélo est souvent une estimation peu fiable. Pour un vrai diagnostic, vous pouvez aussi recalibrer la jauge si elle semble incohérente (voir notre guide de calibration)." },
      { type: "list", items: [
        "Laissez la batterie reposer au moins 2 heures après une charge ou une utilisation.",
        "Si vous avez un multimètre, mesurez la tension aux bornes.",
        "Une chute de tension trop rapide par rapport aux spécifications du constructeur indique des cellules fatiguées."
      ]},
      { type: "h2", text: "3. Le test sous charge (le test de vérité)" },
      { type: "p", text: "Une batterie peut afficher 100 % au repos, mais s'effondrer dès que le moteur tire." },
      { type: "list", items: [
        "Faites un essai de 10 à 15 minutes en montée ou avec une assistance élevée.",
        "Si l'autonomie affichée chute brutalement (par exemple de 80 % à 40 % en quelques minutes), le SoH est probablement bas.",
        "Écoutez le moteur : des coupures de puissance soudaines trahissent un BMS qui protège des cellules faibles."
      ]},
      { type: "h2", text: "4. L'historique de suivi : votre meilleur argument" },
      { type: "p", text: "Ne vous fiez pas uniquement aux dires du vendeur. La transparence est la clé." },
      { type: "list", items: [
        "Si le vendeur utilise une application de suivi de batterie : demandez-lui de vous montrer son historique ou d'exporter un certificat. C'est la preuve qu'il a réellement entretenu sa batterie.",
        "S'il n'a pas de suivi : notez l'état qu'il déclare (par exemple « usagée à 80 % ») et faites un premier relevé vous-même avant l'achat, avec une application comme BatLife.",
        "Si, après quelques jours d'utilisation, la batterie se décharge beaucoup plus vite que prévu : vous avez un début de preuve objective pour renégocier le prix ou demander une garantie."
      ]},
      { type: "tip", text: "Pour comprendre comment est calculé l'état de santé d'une batterie, consultez notre [guide sur le SoH (State of Health)](/comprendre-le-soh)." },
      { type: "tip", text: "Une batterie dont le vendeur peut prouver l'entretien via un suivi régulier est un gage de confiance majeur. À l'inverse, un vendeur qui refuse de laisser tester la batterie doit vous mettre la puce à l'oreille." },
      { type: "warning", text: "Si le vendeur vous presse de conclure la vente sans essai, ou refuse catégoriquement que vous testiez la batterie, c'est un signal d'alarme majeur. Passez votre chemin." }
    ]
  },
    {
    id: "used-ebike-battery-check-en",
    lang: "en",
    slug: "check-used-ebike-battery",
    pair: "used-battery",
    faq: [
      { q: "How can I test a used battery without a multimeter?", a: "Take a 10 to 15-minute ride uphill or in high assist. A sudden drop in percentage, for example from 80% to 40%, suggests tired cells." },
      { q: "How long should the battery rest before measuring?", a: "At least 2 hours after charging or riding, so the resting voltage settles." },
      { q: "Should I buy a swollen battery?", a: "No. A swollen or deformed casing signals damaged cells: walk away from the purchase." },
    ],
    title: "How to check a used e-bike battery before buying?",
    keyPoints: [
      "Swollen or cracked casing, corroded connectors: walk away.",
      "Let the battery rest for 2 h, then measure resting voltage with a multimeter.",
      "Take a 10 to 15-minute uphill test ride: a sudden drop in percentage reveals tired cells.",
    ],
    description: "Buying a used e-bike battery? Here are the 4 essential tests to check its health and negotiate the right price.",
    date: "2026-11-28",
    readTime: 4,
    category: "Tutorials",
    icon: "🔍",
    content: [
      { type: "p", text: "Buying a used e-bike is a great deal, but the battery often represents 30 to 50% of the bike's value. A worn-out battery can cost more than the savings. Here are 4 concrete steps to avoid unpleasant surprises." },
      { type: "h2", text: "1. Visual inspection (the signs that don't lie)" },
      { type: "p", text: "Before even talking about technical specs, observe the casing. Some physical defects are immediate red flags." },
      { type: "list", items: [
        "Swelling or deformation of the casing: a sign of damaged cells or internal gas. Walk away.",
        "Corrosion on the connectors: indicates exposure to moisture and possible circuit oxidation.",
        "Major impacts or cracks: a violent shock may have damaged the BMS (Battery Management System)."
      ]},
      { type: "h2", text: "2. The resting voltage test" },
      { type: "p", text: "The percentage displayed on the bike's screen is often an unreliable estimate. For a real diagnosis, you can also recalibrate the gauge if it seems inconsistent (see our calibration guide)." },
      { type: "list", items: [
        "Let the battery rest for at least 2 hours after charging or use.",
        "If you have a multimeter, measure the voltage at the terminals.",
        "A voltage drop that is too fast compared to the manufacturer's specs indicates tired cells."
      ]},
      { type: "h2", text: "3. The load test (the truth test)" },
      { type: "p", text: "A battery can show 100% at rest, but collapse as soon as the motor draws power." },
      { type: "list", items: [
        "Take a 10 to 15-minute test ride uphill or with high assistance.",
        "If the displayed range drops abruptly (e.g., from 80% to 40% in a few minutes), the SoH is likely low.",
        "Listen to the motor: sudden power cuts betray a BMS protecting weak cells."
      ]},
      { type: "h2", text: "4. Your negotiation leverage: tracking history" },
      { type: "p", text: "Don't just rely on the seller's words. Transparency is key:" },
      { type: "list", items: [
        "If the seller uses a battery tracking app: ask them to show you their history or export a certificate. It's proof they actually maintained their battery.",
        "If they have no tracking: note the condition they claim (e.g., 'used at 80%') and take a first reading yourself before buying, using an app like BatLife.",
        "If, after a few days of use, the battery drains much faster than expected: you have objective grounds to renegotiate the price or ask for a warranty."
      ]},
      { type: "tip", text: "To understand how a battery's health is calculated, check out our [guide on SoH (State of Health)](/understand-ebike-battery-soh)." },
      { type: "tip", text: "A battery whose seller can prove maintenance via regular tracking is a major trust factor. Conversely, a seller who refuses to let you test the battery should raise a red flag." },
      { type: "warning", text: "If the seller pressures you to close the deal without a test, or flat out refuses to let you test the battery, it's a major warning sign. Walk away." }
    ]
  },
  {
    id: "wh-km-consumption-en",
    lang: "en",
    slug: "measure-reduce-ebike-wh-km-consumption",
    pair: "wh-km",
    faq: [
      { q: "What consumption is normal for an e-bike?", a: "Expect 10 to 15 Wh/km for a well-tuned bike. Above 20 Wh/km, there is room for improvement." },
      { q: "How do I calculate my Wh/km?", a: "Multiply the battery capacity in Wh by the percentage used, then divide by the distance in km." },
      { q: "What is the first lever to reduce consumption?", a: "Tyre pressure. Soft tyres increase rolling resistance and can cost several kilometres." },
    ],
    title: "Wh/km: how to measure and reduce your e-bike consumption?",
    keyPoints: [
      "A well-tuned e-bike uses 10 to 15 Wh/km; above 20 Wh/km, there is room to improve.",
      "Formula: (battery capacity in Wh × % used) ÷ distance in km.",
      "Tyre pressure is the first lever: check it every week.",
    ],
    description: "Learn to calculate and optimize your Wh/km consumption. Practical tips to extend your e-bike battery range and track it for free with BatLife.",
    date: "2026-11-28",
    readTime: 5,
    category: "Understanding",
    icon: "⚡",
    content: [
      { type: "p", text: "Knowing your actual consumption in Watt-hours per kilometer (Wh/km) is like knowing the liters per 100 km for a car. It's the key indicator to understand your battery's health and adapt your riding style. High consumption also accelerates battery wear (see our [guide on lifespan](/ebike-battery-lifespan))." },
      { type: "h2", text: "What is Wh/km and how to calculate it?" },
      { type: "p", text: "Wh/km measures the energy spent to travel one kilometer. An average consumption is between 10 and 15 Wh/km for a well-tuned e-bike. Above 20 Wh/km, there is room for optimization." },
      { type: "list", items: [
        "Simple formula: (Battery capacity in Wh × % of battery used) / Distance traveled in km.",
        "Example: You use 250 Wh to travel 10 km. Your consumption is 25 Wh/km.",
        "A progressive increase in this figure over several months is often the first sign that your battery's SoH is decreasing."
      ]},
      { type: "h2", text: "The 4 factors that skyrocket your consumption" },
      { type: "list", items: [
        "Tire pressure: Under-inflated tires increase rolling resistance. Check pressure weekly (the #1 cause of overconsumption).",
        "Total weight: Every extra kilo (backpack, luggage) demands more energy, especially uphill.",
        "Riding style: Abrupt starts and braking followed by re-acceleration consume much more than a constant speed.",
        "Assistance level: Switching from 'Eco' to 'Turbo' mode can instantly double your consumption."
      ]},
      { type: "h2", text: "How to measure your actual consumption with BatLife" },
      { type: "p", text: "It is tedious to do this calculation by hand after every ride. BatLife automates this tracking for you:" },
      { type: "list", items: [
        "Enter your data: After your ride, enter the distance and the battery level used in the app.",
        "Automatic calculation: BatLife instantly calculates your consumption in Wh/km.",
        "Long-term tracking: Thanks to CSV export, you can track the evolution of your consumption month after month."
      ]},
      { type: "tip", text: "Do a consumption test with well-inflated tires and in Eco mode. You will be surprised by the extra range you can gain without changing your battery." },
      { type: "warning", text: "Do not compare your consumption with others without taking into account the terrain, your weight, and the weather. Compare yourself to yourself on the same route." }
    ]
  },
  {
    id: "consommation-wh-km",
    lang: "fr",
    slug: "consommation-batterie-vae-wh-km",
    pair: "wh-km",
    faq: [
      { q: "Quelle consommation est normale pour un VAE ?", a: "Comptez 10 à 15 Wh/km pour un vélo bien réglé. Au-delà de 20 Wh/km, il reste une marge d'optimisation." },
      { q: "Comment calculer ses Wh/km ?", a: "Multipliez la capacité de la batterie en Wh par le pourcentage utilisé, puis divisez par la distance en km." },
      { q: "Quel est le premier levier pour réduire sa consommation ?", a: "La pression des pneus. Des pneus sous-gonflés augmentent la résistance au roulement et peuvent coûter plusieurs kilomètres." },
    ],
    title: "Wh/km : comment mesurer et réduire sa consommation sur un VAE ?",
    seoTitle: "Wh/km : mesurer et réduire sa consommation VAE",
    keyPoints: [
      "Un VAE bien réglé consomme 10 à 15 Wh/km ; au-delà de 20, il y a de la marge.",
      "Formule : (capacité de la batterie en Wh × % utilisé) ÷ distance en km.",
      "La pression des pneus est le premier levier : vérifiez-la chaque semaine.",
    ],
    description: "Apprenez à calculer et optimiser votre consommation en Wh/km. Conseils pratiques pour prolonger l'autonomie de votre batterie VAE et suivi gratuit avec BatLife.",
    date: "2026-11-28",
    readTime: 5,
    category: "Comprendre",
    icon: "⚡",
    content: [
      { type: "p", text: "Connaître sa consommation réelle en Watt-heure par kilomètre (Wh/km), c'est comme connaître la consommation en litres aux 100 km pour une voiture. C'est l'indicateur clé pour comprendre l'état de santé de votre batterie et adapter votre pilotage. Une consommation élevée accélère aussi l'usure de la batterie (voir notre [guide sur la durée de vie](/duree-vie-batterie-vae))." },
      { type: "h2", text: "Qu'est-ce que le Wh/km et comment le calculer ?" },
      { type: "p", text: "Le Wh/km mesure l'énergie dépensée pour parcourir un kilomètre. Une consommation moyenne se situe entre 10 et 15 Wh/km pour un VAE bien réglé. Au-delà de 20 Wh/km, il y a une marge d'optimisation." },
      { type: "list", items: [
        "Formule simple : (Capacité de la batterie en Wh × % de batterie utilisé) / Distance parcourue en km.",
        "Exemple : Vous utilisez 250 Wh pour faire 10 km. Votre consommation est de 25 Wh/km.",
        "Une hausse progressive de ce chiffre sur plusieurs mois est souvent le premier signe que le SoH de votre batterie diminue."
      ]},
      { type: "h2", text: "Les 4 facteurs qui font exploser votre consommation" },
      { type: "list", items: [
        "La pression des pneus : Des pneus sous-gonflés augmentent la résistance au roulement. Vérifiez la pression chaque semaine (cause n°1 de surconsommation).",
        "Le poids total : Chaque kilo supplémentaire (sac à dos, bagages) demande plus d'énergie, surtout en côte.",
        "Le style de pilotage : Les démarrages brusques et les freinages suivis de ré-accélérations consomment beaucoup plus qu'une vitesse constante.",
        "Le niveau d'assistance : Passer du mode « Eco » au mode « Turbo » peut doubler votre consommation instantanée."
      ]},
      { type: "h2", text: "Comment mesurer votre consommation réelle avec BatLife" },
      { type: "p", text: "Il est fastidieux de faire ce calcul à la main après chaque sortie. BatLife automatise ce suivi pour vous :" },
      { type: "list", items: [
        "Saisissez vos données : Après votre trajet, entrez la distance et le niveau de batterie utilisé dans l'app.",
        "Calcul automatique : BatLife calcule instantanément votre consommation en Wh/km.",
        "Suivi dans le temps : Grâce à l'export CSV, vous pouvez suivre l'évolution de votre consommation mois après mois."
      ]},
      { type: "tip", text: "Faites un test de consommation avec des pneus bien gonflés et en mode Eco. Vous serez surpris de l'autonomie supplémentaire que vous pouvez gagner sans changer de batterie." },
      { type: "warning", text: "Ne comparez pas votre consommation avec celle des autres sans prendre en compte le relief, votre poids et la météo. Comparez-vous à vous-même sur le même trajet." }
    ]
  },
  {
    id: "decharge-seule",
    lang: "fr", 
    slug: "batterie-vae-se-decharge-toute-seule",
    pair: "drains-itself",
    faq: [
      { q: "Quelle perte de charge est normale au repos ?", a: "2 à 5 % par mois correspondent à l'auto-décharge naturelle. Une perte de 10 % ou plus en quelques jours est anormale." },
      { q: "Comment savoir si c'est la batterie ou le vélo qui consomme ?", a: "Retirez la batterie et laissez-la 48 heures à température ambiante. Une perte de 1 à 2 % maximum signifie que le véhicule consommait." },
      { q: "Une batterie froide affiche moins : est-elle déchargée ?", a: "Non. Le froid réduit temporairement la capacité disponible. La batterie retrouve sa charge dès qu'elle revient à température ambiante." },
    ],
    title: "Batterie de vélo électrique qui se décharge toute seule : causes et solutions",
    seoTitle: "Batterie VAE qui se décharge toute seule : que faire ?",
    keyPoints: [
      "2 à 5 % de perte par mois est normal ; 10 % ou plus en quelques jours ne l'est pas.",
      "Test : retirez la batterie 48 h ; une perte de 1 à 2 % au maximum signifie que c'est le vélo qui consomme.",
      "Retirez la console, coupez les accessoires et stockez la batterie vers 45 % pour un arrêt long.",
    ],
    description: "Votre batterie de VAE se vide à l'arrêt, entre deux sorties ? Voici les pertes normales, les causes anormales, et la méthode simple pour les distinguer.",
    date: "2026-11-17",
    readTime: 5,
    category: "Entretien",
    icon: "🪫",
    content: [
      { type: "p", text: "Vous laissez votre vélo quelques jours et la batterie a perdu 10, 20 ou 30 % ? Pas de panique : une partie de cette perte est parfaitement normale. Mais certaines chutes sont anormales et méritent un diagnostic. Voici comment faire la différence, et quoi faire dans chaque cas." },
      { type: "h2", text: "Ce qui est normal (et ce qui ne l'est pas)" },
      { type: "p", text: "Une batterie Li-Ion n'est jamais totalement « au repos » : ses cellules s'auto-déchargent légèrement, et les électroniques du vélo (BMS, console, antivol connecté…) continuent parfois de consommer. L'ordre de grandeur :" },
      { type: "list", items: [
        "2 à 5 % par mois : l'auto-décharge naturelle des cellules, à température ambiante. C'est normal.",
        "5 à 15 % par mois : la consommation des électroniques restées actives (BMS, display, tracker GPS, alarme). Courant, et évitable.",
        "10 % ou plus en quelques jours : anormal. Il faut chercher une cause, avec la méthode plus bas.",
        "Une perte rapide accompagnée de chaleur, d'odeur ou de gonflement : arrêtez tout et lisez l'encadré sécurité.",
      ]},
      { type: "h2", text: "Les causes les plus fréquentes" },
      { type: "list", items: [
        "La console restée active : sur certains modèles, le display continue de consommer tant qu'il est clipsé ; le retirer coupe l'alimentation.",
        "Les accessoires connectés : tracker GPS, antivol connecté, alarme ou éclairage alimentés par la batterie principale, même vélo éteint.",
        "Le vélo pas vraiment « endormi » : clé laissée sur ON, bouton d'alimentation non coupé, contrôleur encore sous tension.",
        "Le froid : une batterie froide affiche une capacité réduite temporairement. Ce n'est pas une décharge : elle « revient » à température ambiante.",
        "L'usure : cellules fatiguées ou déséquilibrées, BMS qui laisse fuir un peu de courant. La perte s'aggrave avec le temps.",
        "L'humidité sur les connecteurs : oxydation et micro-courants de fuite, surtout après un lavage ou un stockage humide.",
      ]},
      { type: "h2", text: "La méthode simple : le test des 48 heures" },
      { type: "list", items: [
        "Chargez à 100 %, laissez reposer 30 minutes, puis notez la tension au repos (BatLife, mode expert) ou le pourcentage affiché.",
        "Retirez la batterie du vélo si elle est amovible, et stockez-la à température ambiante, sans rien de branché dessus.",
        "Attendez 48 heures, puis mesurez à nouveau dans les mêmes conditions.",
        "Comparez : perte de 1–2 % maximum → la batterie va bien, c'est le vélo qui consommait. Perte de 5 % ou plus, batterie isolée → la batterie elle-même est en cause.",
      ]},
      { type: "tip", text: "Notez la tension au repos plutôt que le pourcentage : c'est la mesure la plus fiable. L'outil Calibration de BatLife la convertit en charge réelle, et chaque mesure enregistrée construit votre historique." },
      { type: "h2", text: "Les solutions selon la cause" },
      { type: "list", items: [
        "Électroniques qui consomment : retirez la console au stationnement, désactivez les accessoires connectés, vérifiez la position de la clé.",
        "Stationnement prolongé : retirez la batterie et stockez-la autour de 45 % de charge, au frais et au sec — c'est exactement le mode d'hivernage.",
        "Froid : rentrez la batterie à l'intérieur et attendez qu'elle revienne à température ambiante avant de juger sa charge (et avant de la charger).",
        "Connecteurs humides ou oxydés : séchez, nettoyez les contacts, stockez dans un endroit sec.",
        "Batterie en cause (perte rapide même isolée) : faites-la examiner par un professionnel. N'ouvrez jamais une batterie de VAE vous-même.",
      ]},
      { type: "warning", text: "Une batterie qui se vide très vite ET chauffe, sent le solvant ou gonfle présente un risque d'emballement thermique. Ne la rechargez pas, stockez-la à l'extérieur loin de tout matériau inflammable, et faites-la examiner rapidement." },
      { type: "h2", text: "Et le SoH dans tout ça ?" },
      { type: "p", text: "Une auto-décharge qui augmente au fil des mois peut être un signe de vieillissement : c'est une information précieuse sur l'état réel de votre batterie. En enregistrant régulièrement la tension au repos dans BatLife, vous voyez la tendance sur la durée — bien plus parlant qu'une mesure isolée — et le SoH se calcule cycle après cycle." },
      { type: "tip", text: "Attention au faux diagnostic : si le pourcentage chute brutalement mais que la tension au repos reste bonne, c'est la jauge qui dérive, pas la batterie. Un recalibrage suffit souvent — voir notre [guide de calibration](/calibrer-sa-batterie-vae)." },
    ],
  },
    {
    id: "battery-drains-itself",
    lang: "en",
    slug: "ebike-battery-drains-itself",
    pair: "drains-itself",
    faq: [
      { q: "How much charge loss is normal when parked?", a: "2 to 5% per month is natural self-discharge. A loss of 10% or more in a few days is abnormal." },
      { q: "How do I know if the battery or the bike is draining?", a: "Remove the battery and leave it for 48 hours at room temperature. A loss of 1 to 2% at most means the bike was drawing power." },
      { q: "A cold battery shows less: is it discharged?", a: "No. Cold temporarily reduces available capacity. The battery recovers its charge once back at room temperature." },
    ],
    title: "Electric bike battery draining on its own: causes and solutions",
    seoTitle: "E-bike battery draining on its own: what to do",
    keyPoints: [
      "Losing 2 to 5% a month is normal; 10% or more in a few days is not.",
      "Test: remove the battery for 48 h; a loss of 1 to 2% at most means the bike is drawing power.",
      "Remove the display, switch off accessories and store the battery around 45% for long stops.",
    ],
    description: "Your e-bike battery loses charge when parked? Here's what's normal, what's not, and a simple 48-hour test to tell the difference.",
    date: "2026-11-17",
    readTime: 5,
    category: "Maintenance",
    icon: "🪫",
    content: [
      { type: "p", text: "You leave your bike for a few days and the battery has lost 10, 20 or 30%? Don't panic: some of this loss is perfectly normal. But some drops are abnormal and deserve a diagnosis. Here's how to tell the difference, and what to do in each case." },
      { type: "h2", text: "What's normal (and what's not)" },
      { type: "p", text: "A Li-Ion battery is never truly 'at rest': its cells self-discharge slightly, and the bike's electronics (BMS, display, connected lock…) sometimes keep drawing power. Here are the orders of magnitude:" },
      { type: "list", items: [
        "2 to 5% per month: natural self-discharge of the cells at room temperature. This is normal.",
        "5 to 15% per month: consumption by electronics left active (BMS, display, GPS tracker, alarm). Common, and avoidable.",
        "10% or more in a few days: abnormal. You need to look for a cause, using the method below.",
        "A rapid loss accompanied by heat, smell or swelling: stop everything and read the safety box."
      ]},
      { type: "h2", text: "The most common causes" },
      { type: "list", items: [
        "The display left active: on some models, the display keeps drawing power as long as it's clipped on; removing it cuts the power.",
        "Connected accessories: GPS tracker, connected lock, alarm or lights powered by the main battery, even when the bike is off.",
        "The bike not truly 'asleep': key left on ON, power button not switched off, controller still powered.",
        "Cold: a cold battery temporarily shows reduced capacity. This is not a discharge: it 'comes back' at room temperature.",
        "Wear: tired or unbalanced cells, a BMS that lets a little current leak. The loss worsens over time.",
        "Moisture on the connectors: oxidation and micro-leakage currents, especially after washing or damp storage."
      ]},
      { type: "h2", text: "The simple method: the 48-hour test" },
      { type: "list", items: [
        "Charge to 100%, let it rest for 30 minutes, then note the resting voltage (BatLife, expert mode) or the displayed percentage.",
        "Remove the battery from the bike if it's removable, and store it at room temperature with nothing plugged in.",
        "Wait 48 hours, then measure again under the same conditions.",
        "Compare: a loss of 1–2% maximum → the battery is fine, it was the bike drawing power. A loss of 5% or more, with the battery isolated → the battery itself is the cause."
      ]},
      { type: "tip", text: "Note the resting voltage rather than the percentage: it's the most reliable measurement. BatLife's Calibration tool converts it into actual charge, and each recorded measurement builds your history." },
      { type: "h2", text: "Solutions depending on the cause" },
      { type: "list", items: [
        "Electronics drawing power: remove the display when parked, disable connected accessories, check the key position.",
        "Extended parking: remove the battery and store it at around 45% charge, cool and dry — this is exactly the winter storage mode.",
        "Cold: bring the battery indoors and wait until it returns to room temperature before judging its charge (and before charging it).",
        "Damp or oxidized connectors: dry them, clean the contacts, store in a dry place.",
        "Battery at fault (rapid loss even when isolated): have it examined by a professional. Never open an e-bike battery yourself."
      ]},
      { type: "warning", text: "A battery that drains very quickly AND heats up, smells of solvent or swells presents a risk of thermal runaway. Do not recharge it, store it outdoors away from any flammable material, and have it examined quickly." },
      { type: "h2", text: "And what about SoH in all this?" },
      { type: "p", text: "A self-discharge that increases over the months can be a sign of ageing: it's valuable information about the real state of your battery. By regularly recording the resting voltage in BatLife, you see the trend over time — far more telling than an isolated measurement — and the SoH is calculated cycle after cycle." },
      { type: "tip", text: "Beware of false diagnoses: if the percentage drops suddenly but the resting voltage remains good, it's the gauge drifting, not the battery. A recalibration is often enough — see our [calibration guide](/calibrate-ebike-battery)." }
    ]
  },
  {
    id: "duree-vie",
    lang: "fr", 
    slug: "duree-vie-batterie-vae",
    pair: "lifespan",
    faq: [
      { q: "Combien de cycles supporte une batterie de VAE ?", a: "En général 500 à 1 000 cycles complets avant de passer sous 80 % de sa capacité d'origine." },
      { q: "Une batterie perd-elle sa capacité si l'on roule peu ?", a: "Oui. Le vieillissement calendaire agit aussi au repos : comptez 4 à 7 ans même avec un usage limité." },
      { q: "Quand faut-il penser à la remplacer ?", a: "Sous 70 à 75 % de SoH, l'autonomie baisse nettement. Si elle ne couvre plus vos trajets quotidiens, le remplacement se discute." },
    ],
    title: "Durée de vie d'une batterie de vélo électrique : ce qui l'use vraiment",
    seoTitle: "Durée de vie d'une batterie VAE : ce qui l'use",
    keyPoints: [
      "Comptez 500 à 1 000 cycles complets, et 4 à 7 ans même sans rouler.",
      "Ce qui l'use : la chaleur, rester à 100 % ou sous 10 %, et charger sous 0 °C.",
      "Pour la préserver : restez entre 20 et 80 %, stockez vers 45 % au frais et au sec.",
    ],
    description: "Combien d'années et de cycles espérer d'une batterie de VAE ? Ce qui l'use au quotidien, les signes d'usure, et comment repousser le remplacement.",
    date: "2026-11-16",
    readTime: 5,
    category: "Comprendre",
    icon: "⏳",
    content: [
      { type: "p", text: "C'est la question n°1 des propriétaires de vélo électrique, et pour cause : une batterie de remplacement coûte entre 400 et 900 €. La bonne nouvelle, c'est qu'à modèle identique, la durée de vie peut varier du simple au double selon la façon dont on la traite. Voici ce qu'il faut savoir pour être dans le bon camp." },
      { type: "h2", text: "Combien de temps dure une batterie de VAE ?" },
      { type: "p", text: "Deux horloges tournent en parallèle : les cycles de charge et le calendrier. Une batterie Li-Ion de vélo électrique supporte généralement 500 à 1 000 cycles complets avant de descendre sous 80 % de sa capacité d'origine, et vieillit de toute façon en 4 à 7 ans, même si vous roulez peu." },
      { type: "list", items: [
        "500 à 1 000 cycles complets : c'est la plage où la plupart des batteries de VAE gardent au moins 80 % de leur capacité.",
        "4 à 7 ans : la chimie vieillit aussi au repos (c'est le vieillissement « calendaire »), même sans rouler.",
        "Un cycle = 100 % d'énergie cumulée, pas un branchement : deux charges de 50 % comptent pour un seul cycle.",
        "80 % de capacité ne veut pas dire « morte » : la batterie fonctionne encore, simplement avec moins d'autonomie.",
      ]},
      { type: "tip", text: "BatLife compte vos cycles à chaque charge enregistrée et estime votre SoH (indice de santé) avec un indice de confiance. Vous savez ainsi où vous en êtes réellement, plutôt que de deviner." },
      { type: "h2", text: "Ce qui l'use le plus vite" },
      { type: "list", items: [
        "La chaleur : charger ou stocker en plein soleil, ou dans un garage à 35 °C, accélère fortement le vieillissement.",
        "Rester à 100 % plusieurs jours d'affilée : c'est l'état où la chimie Li-Ion est la plus sous tension.",
        "Les décharges profondes répétées : descendre régulièrement sous 10–15 % fatigue les cellules.",
        "Charger par température négative : en dessous de 0 °C, un dépôt de lithium irréversible se forme.",
        "Un chargeur inadapté : tension ou connectique incorrectes, chargeur bas de gamme sans coupure fiable.",
      ]},
      { type: "warning", text: "La combinaison la plus destructrice : une batterie stockée pleine (100 %) dans un endroit chaud, pendant des semaines. C'est typiquement le vélo laissé au garage tout l'été… ou mal hiverné." },
      { type: "h2", text: "Les signes d'une batterie qui fatigue" },
      { type: "list", items: [
        "L'autonomie fond à parcours égal : vous faisiez 60 km, vous en faites 40.",
        "Le pourcentage chute brutalement (de 30 % à 5 % d'un coup) : souvent la jauge qui dérive, pas la batterie.",
        "La charge semble plus rapide qu'avant : la capacité réelle a diminué, le « plein » arrive plus vite.",
        "Des coupures en côte ou à l'accélération : le BMS protège des cellules faibles.",
      ]},
      { type: "p", text: "Avant de conclure que la batterie est usée, pensez à recalibrer la jauge : après des mois de charges partielles, l'indicateur peut afficher n'importe quoi alors que la batterie va bien. Notre [guide de calibration](/calibrer-sa-batterie-vae) explique la méthode en 4 étapes." },
      { type: "h2", text: "Comment prolonger sa durée de vie" },
      { type: "list", items: [
        "Au quotidien, visez la zone 20–80 % quand c'est possible ; faites le plein complet juste avant de partir, pas la veille.",
        "Pour un arrêt prolongé, stockez autour de 45 % de charge, au frais et au sec (10–20 °C).",
        "Vérifiez la tension toutes les 4 à 6 semaines pendant un stockage, et redonnez un complément si besoin.",
        "Chargez à température ambiante, jamais en plein soleil ni par grand froid.",
        "Utilisez toujours le chargeur d'origine ou un modèle strictement compatible.",
      ]},
      { type: "tip", text: "Le mode ❄️ Hivernage de BatLife calcule pour vous la tension cible et le temps de charge nécessaire pour atteindre la zone de stockage idéale. Voir notre [guide hivernage](/hivernage-batterie-vae) pour le pas-à-pas." },
      { type: "h2", text: "Quand faut-il la remplacer ?" },
      { type: "p", text: "Il n'y a pas de date limite : tout dépend de votre usage. Sous 70–75 % de SoH, l'autonomie devient nettement réduite ; si elle ne couvre plus vos trajets quotidiens, le remplacement se discute. Comptez 400 à 900 € selon la capacité, ou moins avec le reconditionnement (remplacement des cellules par un spécialiste — qualité variable, choisissez un professionnel établi)." },
      { type: "p", text: "Et si vous revendez votre vélo, une batterie suivie se valorise : le certificat PDF de BatLife prouve l'historique d'entretien réel, ce qui rassure l'acheteur et défend votre prix." },
      { type: "warning", text: "Le meilleur réflexe reste de suivre sa batterie dès le premier jour : enregistrez vos charges dans BatLife, le SoH se calcule cycle après cycle, et vous savez toujours où en est votre batterie. Gratuit, sans compte, et vos données restent sur votre appareil." },
    ],
  },
  {
    id: "installation" ,
    lang: "fr",
    slug: "installer-batlife-iphone-android",
    pair: "install-app",
    faq: [
      { q: "BatLife est-elle disponible sur l'App Store ?", a: "Non, BatLife s'installe comme une application web (PWA) depuis Safari sur iPhone, ou via le Play Store sur Android." },
      { q: "Faut-il créer un compte ?", a: "Non. Aucun compte n'est demandé et vos données restent sur votre appareil." },
      { q: "Comment garder ses données en changeant de téléphone ?", a: "Exportez le Passeport BatLife (JSON) avant le changement de téléphone pour conserver votre historique." },
    ],
    title: "Installer BatLife sur iPhone et Android : le guide complet",
    keyPoints: [
      "BatLife s'installe en moins d'une minute : Safari sur iPhone, Play Store ou Chrome sur Android.",
      "Aucun compte n'est demandé : vos données restent sur votre appareil.",
      "Avant de changer de téléphone, exportez votre Passeport BatLife (JSON).",
    ],
    description: "BatLife fonctionne sur iPhone, Android et ordinateur. Voici comment l'installer en moins d'une minute, sans passer par l'App Store.",
    date: "2026-11-15",
    readTime: 4,
    category: "Tutoriels",
    icon: "📱",
    content: [
      { type: "p", text: "Bonne nouvelle : BatLife n'est pas réservée à Android. L'application fonctionne aussi parfaitement sur iPhone, iPad et ordinateur. Comme il s'agit d'une application web progressive (PWA), elle s'installe directement depuis votre navigateur, en moins d'une minute." },
      { type: "h2", text: "Sur iPhone et iPad (iOS)" },
      { type: "list", items: [
        "Ouvrez Safari (le navigateur d'Apple) et allez sur batlife.app.",
        "Touchez l'icône Partager (le carré avec une flèche vers le haut).",
        "Faites défiler le menu et choisissez « Ajouter à l'écran d'accueil ».",
        "Validez avec « Ajouter » : l'icône BatLife apparaît sur votre écran d'accueil.",
      ]},
      { type: "p", text: "Vous pouvez ensuite lancer BatLife comme n'importe quelle application : elle s'ouvre en plein écran, avec vos données conservées sur l'appareil." },
      { type: "tip", text: "Sur iPhone, l'installation passe obligatoirement par Safari. Chrome et Firefox sur iOS ne proposent pas l'option « Ajouter à l'écran d'accueil »." },
      { type: "h2", text: "Sur Android" },
            { type: "list", items: [
        "En PWA (comme sur iPhone) : ouvrez batlife.app dans Chrome, puis menu ⋮ → « Installer l'application » ou « Ajouter à l'écran d'accueil ».",
        "Ou via le Google Play Store : recherchez BatLife et installez l'app Android (la même application que la version web).",
      ]},
      { type: "h2", text: "Sur ordinateur (Windows, Mac, Linux)" },
      { type: "p", text: "Ouvrez batlife.app dans Chrome ou Edge. Cliquez sur l'icône d'installation dans la barre d'adresse pour ajouter BatLife comme application, ou utilisez-la directement dans le navigateur." },
      { type: "h2", text: "Pourquoi une application web (PWA) ?" },
      { type: "list", items: [
        "Légère : pas de téléchargement lourd, pas de compte à créer.",
        "Toujours à jour : les mises à jour sont automatiques, sans manipulation.",
        "Données 100 % locales : votre historique reste sur votre appareil, rien sur un serveur.",
        "Fonctionne hors-ligne : vos données restent accessibles même sans connexion.",
        "Gratuite et sans publicité.",
      ]},
      { type: "warning", text: "Avant de changer de téléphone, pensez à exporter votre Passeport BatLife (JSON) depuis l'application pour conserver votre historique de suivi." },
      { type: "tip", text: "Une fois installée, retrouvez le mode ❄️ Hivernage sur l'accueil pour préparer votre batterie à l'hiver, avec le temps de charge estimé." },
    ],
  },
    {
    id: "tuto-configurer-batterie",
    lang: "fr",
    slug: "tutoriel-configurer-batterie-batlife",
    pair: "configure-app",
    faq: [
      { q: "Où trouver la tension et la capacité de ma batterie ?", a: "Sur l'étiquette de la batterie ou dans la notice du vélo : tension nominale en volts et capacité en Ah." },
      { q: "Puis-je ajouter plusieurs vélos ou trottinettes ?", a: "Oui. Le mode multi-batterie permet d'ajouter chaque batterie séparément et de passer de l'une à l'autre en un clic." },
      { q: "Faut-il configurer à nouveau la batterie plus tard ?", a: "Non. Une fois les informations saisies, elles restent enregistrées." },
    ],
    title: "Tutoriel : Comment configurer votre batterie dans BatLife",
    keyPoints: [
      "Il faut trois valeurs : le nom du vélo, la tension nominale (V) et la capacité (Ah).",
      "Ces valeurs sont sur l'étiquette de la batterie ou dans la notice du vélo.",
      "Plusieurs vélos ? Le mode multi-batterie les gère séparément.",
    ],
    description: "Apprenez à ajouter et configurer votre vélo ou trottinette en quelques clics. Suivez notre guide vidéo pour démarrer du bon pied.",
    date: "2026-12-03",
    readTime: 2,
    category: "Tutoriels",
    icon: "🛠️",
    content: [
      { type: "p", text: "Bienvenue sur BatLife ! Avant de pouvoir suivre la santé de votre batterie et d'enregistrer vos trajets, il y a une première étape indispensable : configurer votre matériel. C'est très simple, et ça ne prend que quelques secondes." },
      { type: "h2", text: "Pourquoi est-il important de bien configurer sa batterie ?" },
      { type: "p", text: "Pour que BatLife calcule votre autonomie et votre état de santé (SoH) avec précision, l'application a besoin de connaître les caractéristiques de votre batterie. Une fois ces informations entrées, vous n'aurez plus jamais à y toucher." },
      { type: "list", items: [
        "Le nom de votre vélo ou trottinette (pour vous y retrouver si vous en avez plusieurs).",
        "La tension nominale (indiquée sur la batterie ou dans la notice).",
        "La capacité en Ah (Ampères-heure).",
        "Le courant de votre chargeur (facultatif, mais utile pour les temps de charge)."
      ]},
      { type: "h2", text: "La vidéo explicative" },
      { type: "p", text: "Rien de mieux qu'une démonstration en images. Regardez ci-dessous comment ajouter et configurer une batterie dans l'application :" },
      { type: "instagram", url: "https://www.instagram.com/reel/Dc0xDlbPKgj/" },
      { type: "tip", text: "Vous avez plusieurs vélos ou trottinettes ? C'est tout l'intérêt du mode multi-batterie de BatLife ! Vous pouvez ajouter chaque batterie séparément et passer de l'une à l'autre en un clic depuis l'écran d'accueil." },
      { type: "h2", text: "Et après ?" },
      { type: "p", text: "Une fois votre batterie configurée, vous êtes prêt à utiliser l'application. Vous pouvez par exemple lancer un suivi de charge pour votre prochaine recharge. Si vous avez le moindre doute sur une étape, n'hésitez pas à nous contacter !" }
    ]
  },
    {
    id: "tuto-configure-battery",
    lang: "en",
    slug: "tutorial-configure-battery-batlife",
    pair: "configure-app",
    faq: [
      { q: "Where do I find my battery's voltage and capacity?", a: "On the battery label or in the bike manual: nominal voltage in volts and capacity in Ah." },
      { q: "Can I add several bikes or scooters?", a: "Yes. Multi-battery mode lets you add each battery separately and switch between them with one click." },
      { q: "Will I need to set up the battery again later?", a: "No. Once the information is entered, it stays saved." },
    ],
    title: "Tutorial: How to set up your battery in BatLife",
    keyPoints: [
      "You need three values: the bike name, nominal voltage (V) and capacity (Ah).",
      "These values are on the battery label or in the bike manual.",
      "Several bikes? Multi-battery mode handles them separately.",
    ],
    description: "Learn how to add and configure your bike or scooter in a few clicks. Follow our video guide to get started on the right foot.",
    date: "2026-12-03",
    readTime: 2,
    category: "Tutorials",
    icon: "🛠️",
    content: [
      { type: "p", text: "Welcome to BatLife! Before you can track your battery's health and record your trips, there is one essential first step: setting up your equipment. It's very simple and only takes a few seconds." },
      { type: "h2", text: "Why is it important to set up your battery correctly?" },
      { type: "p", text: "For BatLife to calculate your range and state of health (SoH) accurately, the app needs to know your battery's specifications. Once this information is entered, you'll never have to touch it again." },
      { type: "list", items: [
        "The name of your bike or scooter (to help you find it if you have several).",
        "The nominal voltage (indicated on the battery or in the manual).",
        "The capacity in Ah (Amp-hours).",
        "Your charger's current (optional, but useful for charging times)."
      ]},
      { type: "h2", text: "The video guide" },
      { type: "p", text: "There's nothing better than a visual demonstration. Watch below how to add and configure a battery in the app:" },
      { type: "instagram", url: "https://www.instagram.com/reel/Dc0xDlbPKgj/" },
      { type: "tip", text: "Do you have several bikes or scooters? That's the whole point of BatLife's multi-battery mode! You can add each battery separately and switch between them with one click from the home screen." },
      { type: "h2", text: "What's next?" },
      { type: "p", text: "Once your battery is set up, you're ready to use the app. You can, for example, start a charge tracking session for your next recharge. If you have any doubts about a step, don't hesitate to contact us!" }
    ]
  },
  {
    id: "calibration" ,
    lang: "fr" ,
    slug: "calibrer-sa-batterie-vae",
    pair: "calibration",
    faq: [
      { q: "Pourquoi mon pourcentage chute-t-il de 30 % à 5 % d'un coup ?", a: "La jauge a dérivé après des charges partielles. Une calibration lui redonne deux repères fiables : le plein et le bas de la plage." },
      { q: "À quelle fréquence calibrer ?", a: "Tous les 20 à 30 cycles suffisent, ou dès que le pourcentage paraît incohérent." },
      { q: "Peut-on descendre jusqu'à 0 % pour calibrer ?", a: "Non. Arrêtez-vous vers 10 à 15 %, aux premiers signes de faiblesse : une décharge profonde use les cellules." },
    ],
    title: "Calibrer sa batterie VAE : le guide complet",
    keyPoints: [
      "Une jauge qui chute d'un coup a dérivé : la batterie n'est pas morte.",
      "Chargez à 100 %, roulez jusqu'à 10–15 %, puis rechargez d'un seul trait.",
      "Ne descendez jamais à 0 % : une décharge profonde use les cellules.",
    ],
    description: "Pourquoi votre indicateur de charge dérive, et comment le recalibrer simplement en 4 étapes.",
    date: "2026-11-10",
    readTime: 5,
    category: "Tutoriels",
    icon: "🎯",
    content: [
      { type: "p", text: "Après plusieurs mois de charges partielles, il arrive que le pourcentage affiché par votre vélo ne corresponde plus à la réalité : il chute brutalement de 30 % à 5 %, ou reste bloqué à 100 % pendant longtemps. Ce n'est généralement pas la batterie qui est en cause, mais son indicateur qui a besoin d'être recalibré." },
      { type: "h2", text: "Pourquoi l'indicateur dérive" },
      { type: "p", text: "Le BMS (le circuit de gestion de la batterie) estime la charge en comptant l'énergie qui entre et qui sort. À force de cycles partiels, cette estimation accumule une petite erreur. La calibration consiste à lui redonner deux repères fiables : le plein complet et le bas de la plage." },
      { type: "h2", text: "La méthode pas à pas" },
      { type: "list", items: [
        "Chargez la batterie à 100 %, jusqu'à ce que le chargeur coupe de lui-même.",
        "Laissez-la reposer 30 minutes, puis notez la tension au repos dans BatLife (Outils → Calibration).",
        "Roulez normalement jusqu'à environ 10–15 %, sans forcer la décharge.",
        "Rechargez complètement en une seule fois, sans interruption.",
      ]},
      { type: "tip", text: "L'outil Calibration de BatLife convertit automatiquement la tension au repos en pourcentage réel, pour vérifier que la jauge est cohérente." },
      { type: "h2", text: "À quelle fréquence ?" },
      { type: "p", text: "Une calibration tous les 20 à 30 cycles suffit, ou dès que le pourcentage vous semble incohérent. Inutile de le faire à chaque charge : les cycles complets répétés usent prématurément la batterie." },
      { type: "warning", text: "Ne descendez jamais volontairement jusqu'à 0 %. Arrêtez-vous aux premiers signes de faiblesse (perte de puissance, voyant bas). Une décharge profonde est l'un des pires ennemis du Li-Ion." },
    ],
  },
  {
    id: "hivernage" ,
    lang: "fr" ,
    slug: "hivernage-batterie-vae",
    pair: "winter-storage",
    faq: [
      { q: "À quel niveau de charge hiverner sa batterie ?", a: "Autour de 45 %, soit environ 47 V au repos pour une batterie 48 V. C'est la zone où la chimie Li-Ion est la plus stable." },
      { q: "À quelle température stocker la batterie en hiver ?", a: "Entre 10 et 20 °C, au sec. Évitez le garage non isolé et le plein soleil." },
      { q: "Faut-il vérifier la batterie pendant l'hiver ?", a: "Oui, toutes les 4 à 6 semaines : contrôlez la tension et redonnez un complément si elle descend sous la cible." },
    ],
    title: "Hivernage : conserver sa batterie pendant l'hiver",
    keyPoints: [
      "Stockez la batterie autour de 45 % de charge (≈ 47 V au repos pour une 48 V).",
      "Entre 10 et 20 °C, au sec, et ne chargez jamais en dessous de 0 °C.",
      "Vérifiez la tension toutes les 4 à 6 semaines pendant l'hiver.",
    ],
    description: "Niveau de charge, température, vérification : les bons réflexes pour retrouver une batterie saine au printemps. BatLife calcule votre temps de charge d'hivernage.",
    date: "2026-11-14",
    readTime: 5,
    category: "Entretien",
    icon: "❄️",
    content: [
      { type: "p", text: "Une batterie stockée pleine ou vide pendant plusieurs mois vieillit beaucoup plus vite. L'hivernage consiste à la placer dans son état de confort : mi-charge, au frais et au sec, avec une petite vérification régulière." },
      { type: "h2", text: "Le niveau de charge idéal" },
      { type: "p", text: "Visez 40 à 60 % de charge. Dans BatLife, la cible d'hivernage est d'environ 45 %, soit environ 47 V au repos pour une batterie 48 V, ou 35 V pour une 36 V. C'est la zone où la chimie Li-Ion est la plus stable." },
      { type: "h2", text: "Nouveau : le mode Hivernage dans le suivi de charge" },
      { type: "p", text: "Depuis la dernière mise à jour, plus besoin de calculer vous-même : sur l'écran d'accueil, choisissez le mode ❄️ Hivernage, puis entrez votre charge actuelle. BatLife affiche immédiatement la tension cible et le temps de charge estimé avec votre chargeur." },
      { type: "list", items: [
        "Ouvrez l'accueil et sélectionnez ❄️ Hivernage dans « Mode de charge ».",
        "Entrez votre tension (mode expert) ou votre pourcentage actuel.",
        "Lisez la cible (≈ 45 %) et le temps estimé, par exemple « 1 h 24 ».",
        "Lancez le suivi : BatLife affiche la progression jusqu'à la cible d'hivernage.",
      ]},
      { type: "h2", text: "Température et lieu de stockage" },
      { type: "list", items: [
        "Idéalement entre 10 et 20 °C, dans un endroit sec.",
        "Évitez le garage non isolé en plein hiver et le plein soleil derrière une vitre.",
        "Si possible, retirez la batterie du vélo et stockez-la à l'intérieur.",
        "Éloignez-la de tout matériau inflammable, par précaution.",
      ]},
      { type: "h2", text: "Vérifier pendant l'hiver" },
      { type: "p", text: "Contrôlez la tension toutes les 4 à 6 semaines et redonnez un petit complément si elle descend sous la cible. BatLife vous alerte automatiquement après 33 jours sans vérification d'équilibrage." },
      { type: "tip", text: "Deux outils complémentaires : le mode ❄️ Hivernage (Accueil) pour charger au bon niveau avec le temps estimé, et le Diagnostic hivernage (Outils) pour vérifier rapidement si vous êtes dans la bonne zone." },
      { type: "warning", text: "Ne chargez jamais une batterie dont la température est inférieure à 0 °C. Laissez-la d'abord revenir à température ambiante : charger à froid provoque un dépôt de lithium irréversible." },
    ],
  },
  {
    id: "soh" ,
    lang: "fr" ,
    slug: "comprendre-le-soh",
    pair: "soh",
    faq: [
      { q: "Que signifie un SoH de 90 % ?", a: "La batterie peut encore stocker environ 90 % de l'énergie de ses premiers jours." },
      { q: "Quel SoH indique qu'il faut remplacer la batterie ?", a: "Sous 70 à 75 %, l'autonomie devient nettement réduite. Si elle ne couvre plus vos trajets quotidiens, le remplacement se discute." },
      { q: "Le SoH de BatLife est-il un diagnostic de laboratoire ?", a: "Non. C'est une estimation indicative, avec un indice de confiance qui augmente avec le nombre de cycles enregistrés." },
    ],
    title: "Comprendre le SoH : l'indice de santé de votre batterie",
    keyPoints: [
      "Le SoH indique la capacité restante par rapport au neuf : 90 %, c'est 90 % de l'énergie d'origine.",
      "Sous 70 à 75 %, l'autonomie baisse nettement ; le remplacement se discute.",
      "C'est une estimation BatLife, pas un diagnostic de laboratoire : la confiance monte avec les cycles enregistrés.",
    ],
    description: "Ce que mesure le SoH, comment BatLife l'estime, et pourquoi c'est utile pour la revente de votre vélo.",
    date: "2026-10-28",
    readTime: 4,
    category: "Comprendre",
    icon: "🔋",
    content: [
      { type: "p", text: "Le SoH (State of Health, ou état de santé) exprime la capacité réelle de votre batterie par rapport à sa capacité d'origine. Un SoH de 90 % signifie qu'elle peut encore stocker environ 90 % de l'énergie de ses premiers jours." },
      { type: "h2", text: "Comment BatLife l'estime" },
      { type: "p", text: "BatLife compare la capacité mesurée lors de vos cycles de charge avec la capacité nominale de votre batterie. Plus vous enregistrez de cycles complets et cohérents, plus l'indice de confiance (Faible / Moyen / Fort) est élevé. C'est une estimation indicative, pas un diagnostic de laboratoire." },
      { type: "h2", text: "Pourquoi c'est utile" },
      { type: "list", items: [
        "Anticiper le remplacement : sous 70–75 % de SoH, l'autonomie devient nettement réduite.",
        "Valoriser la revente : le certificat PDF de suivi prouve l'entretien réel de la batterie.",
        "Détecter un vieillissement anormal : une chute rapide doit alerter (chargeur inadapté, chaleur, décharges profondes).",
      ]},
      { type: "h2", text: "Préserver son SoH au quotidien" },
      { type: "list", items: [
        "Évitez de laisser la batterie à 100 % plusieurs jours d'affilée.",
        "Évitez les décharges profondes répétées sous 10–15 %.",
        "Chargez à température modérée, jamais en plein soleil ou par grand froid.",
        "Pour un stockage long, placez-vous autour de 45 % de charge.",
      ]},
      { type: "tip", text: "Retrouvez l'explication du calcul directement dans l'app, onglet Coach, et exportez votre certificat PDF depuis l'onglet Stats." },
    ],
  },
    {
    id: "lifespan-en",
    lang: "en",
    slug: "ebike-battery-lifespan",
    pair: "lifespan",
    faq: [
      { q: "How many cycles does an e-bike battery last?", a: "Typically 500 to 1,000 full cycles before dropping below 80% of its original capacity." },
      { q: "Does a battery lose capacity if you rarely ride?", a: "Yes. Calendar ageing also acts at rest: expect 4 to 7 years even with limited use." },
      { q: "When should you consider replacing it?", a: "Below 70 to 75% SoH, range drops noticeably. If it no longer covers your daily trips, replacement is worth discussing." },
    ],
    title: "E-bike battery lifespan: what really wears it out",
    keyPoints: [
      "Expect 500 to 1,000 full cycles, and 4 to 7 years even without riding.",
      "What wears it out: heat, sitting at 100% or below 10%, and charging below 0 °C.",
      "To keep it healthy: stay between 20 and 80%, store around 45% cool and dry.",
    ],
    description: "How many years and cycles can you expect from an e-bike battery? What wears it out daily, signs of wear, and how to delay replacement.",
    date: "2026-11-16",
    readTime: 5,
    category: "Understanding",
    icon: "⏳",
    content: [
      { type: "p", text: "This is the #1 question for e-bike owners, and for good reason: a replacement battery costs between $400 and $900. The good news is that for the same model, lifespan can vary from single to double depending on how you treat it. Here's what you need to know to be on the right side." },
      { type: "h2", text: "How long does an e-bike battery last?" },
      { type: "p", text: "Two clocks are ticking in parallel: charge cycles and the calendar. A Li-Ion e-bike battery generally supports 500 to 1,000 full cycles before dropping below 80% of its original capacity, and it ages anyway in 4 to 7 years, even if you rarely ride." },
      { type: "list", items: [
        "500 to 1,000 full cycles: the range where most e-bike batteries retain at least 80% of their capacity.",
        "4 to 7 years: the chemistry also ages at rest (this is 'calendar aging'), even without riding.",
        "One cycle = 100% cumulative energy, not one plug-in: two 50% charges count as a single cycle.",
        "80% capacity does not mean 'dead': the battery still works, simply with less range."
      ]},
      { type: "tip", text: "BatLife counts your cycles with every recorded charge and estimates your SoH (State of Health) with a confidence index. This way, you know exactly where you stand, rather than guessing." },
      { type: "h2", text: "What wears it out the fastest" },
      { type: "list", items: [
        "Heat: charging or storing in direct sunlight, or in a garage at 95°F (35°C), strongly accelerates aging.",
        "Staying at 100% for several days in a row: this is the state where Li-Ion chemistry is under the most stress.",
        "Repeated deep discharges: regularly dropping below 10–15% fatigues the cells.",
        "Charging in sub-zero temperatures: below 32°F (0°C), irreversible lithium plating occurs.",
        "An unsuitable charger: incorrect voltage or connectivity, or a low-end charger without reliable cutoff."
      ]},
      { type: "warning", text: "The most destructive combination: a battery stored fully charged (100%) in a warm place for weeks. This is typically a bike left in the garage all summer... or poorly stored for winter." },
      { type: "h2", text: "Signs of a tiring battery" },
      { type: "list", items: [
        "Range melts on equal routes: you used to do 60 km, now you do 40.",
        "The percentage drops abruptly (from 30% to 5% at once): often the gauge drifting, not the battery itself.",
        "Charging seems faster than before: actual capacity has decreased, so 'full' is reached quicker.",
        "Cut-outs on hills or during acceleration: the BMS is protecting weak cells."
      ]},
      { type: "p", text: "Before concluding the battery is worn out, consider recalibrating the gauge: after months of partial charges, the indicator can display anything while the battery is actually fine. Our [calibration guide](/calibrate-ebike-battery) explains the 4-step method." },
      { type: "h2", text: "How to extend its lifespan" },
      { type: "list", items: [
        "Daily, aim for the 20–80% zone when possible; top up to full just before leaving, not the night before.",
        "For extended storage, store around 45% charge, cool and dry (50–68°F / 10–20°C).",
        "Check the voltage every 4 to 6 weeks during storage, and top up if needed.",
        "Charge at room temperature, never in direct sunlight or in severe cold.",
        "Always use the original charger or a strictly compatible model."
      ]},
      { type: "tip", text: "BatLife's ❄️ Winter Storage mode calculates the target voltage and charging time needed to reach the ideal storage zone for you. See our [winter storage guide](/ebike-battery-winter-storage) for the step-by-step." },
      { type: "h2", text: "When should you replace it?" },
      { type: "p", text: "There is no expiration date: it all depends on your usage. Below 70–75% SoH, range becomes noticeably reduced; if it no longer covers your daily trips, replacement is worth discussing. Count $400 to $900 depending on capacity, or less with repurposing (cell replacement by a specialist — variable quality, choose an established professional)." },
      { type: "p", text: "And if you resell your bike, a tracked battery holds its value: BatLife's PDF certificate proves the real maintenance history, which reassures the buyer and defends your price." },
      { type: "warning", text: "The best habit is to track your battery from day one: record your charges in BatLife, SoH is calculated cycle after cycle, and you always know where your battery stands. Free, no account, and your data stays on your device." }
    ]
  },
  {
    id: "installation-en",
    lang: "en",
    slug: "install-batlife-iphone-android",
    pair: "install-app",
    faq: [
      { q: "Is BatLife available on the App Store?", a: "No, BatLife installs as a web app (PWA) from Safari on iPhone, or through the Play Store on Android." },
      { q: "Do I need to create an account?", a: "No. No account is required and your data stays on your device." },
      { q: "How do I keep my data when changing phones?", a: "Export your BatLife Passport (JSON) before changing phones to keep your history." },
    ],
    title: "Installing BatLife on iPhone and Android: the complete guide",
    keyPoints: [
      "BatLife installs in under a minute: Safari on iPhone, Play Store or Chrome on Android.",
      "No account required: your data stays on your device.",
      "Before changing phones, export your BatLife Passport (JSON).",
    ],
    description: "BatLife works on iPhone, Android, and desktop. Here's how to install it in under a minute, without going through the App Store.",
    date: "2026-11-15",
    readTime: 4,
    category: "Tutorials",
    icon: "📱",
    content: [
      { type: "p", text: "Good news: BatLife is not reserved for Android. The application works perfectly on iPhone, iPad, and desktop. As it is a Progressive Web App (PWA), it installs directly from your browser in under a minute." },
      { type: "h2", text: "On iPhone and iPad (iOS)" },
      { type: "list", items: [
        "Open Safari (Apple's browser) and go to batlife.app.",
        "Tap the Share icon (the square with an upward arrow).",
        "Scroll down the menu and choose 'Add to Home Screen'.",
        "Confirm with 'Add': the BatLife icon appears on your home screen."
      ]},
      { type: "p", text: "You can then launch BatLife like any other app: it opens full screen, with your data kept on the device." },
      { type: "tip", text: "On iPhone, installation must go through Safari. Chrome and Firefox on iOS do not offer the 'Add to Home Screen' option." },
      { type: "h2", text: "On Android" },
      { type: "list", items: [
        "As a PWA (like on iPhone): open batlife.app in Chrome, then tap the menu ⋮ → 'Install app' or 'Add to Home screen'.",
        "Or via the Google Play Store: search for BatLife and install the Android app (the same application as the web version)."
      ]},
      { type: "h2", text: "On desktop (Windows, Mac, Linux)" },
      { type: "p", text: "Open batlife.app in Chrome or Edge. Click the install icon in the address bar to add BatLife as an app, or use it directly in the browser." },
      { type: "h2", text: "Why a web app (PWA)?" },
      { type: "list", items: [
        "Lightweight: no heavy download, no account to create.",
        "Always up to date: updates are automatic, no manual action required.",
        "100% local data: your history stays on your device, nothing on a server.",
        "Works offline: your data remains accessible even without a connection.",
        "Free and ad-free."
      ]},
      { type: "warning", text: "Before changing phones, remember to export your BatLife Passport (JSON) from the app to keep your tracking history." },
      { type: "tip", text: "Once installed, find the ❄️ Winter Storage mode on the home screen to prepare your battery for winter, with estimated charging time." }
    ]
  },
  {
    id: "calibration-en",
    lang: "en",
    slug: "calibrate-ebike-battery",
    pair: "calibration",
    faq: [
      { q: "Why does my percentage drop from 30% to 5% at once?", a: "The gauge has drifted after partial charges. A calibration gives it two reliable reference points again: full and the bottom of the range." },
      { q: "How often should I calibrate?", a: "Every 20 to 30 cycles is enough, or as soon as the percentage seems inconsistent." },
      { q: "Can I go down to 0% to calibrate?", a: "No. Stop around 10 to 15%, at the first signs of weakness: a deep discharge wears out the cells." },
    ],
    title: "Calibrating your e-bike battery: the complete guide",
    keyPoints: [
      "A gauge that drops suddenly has drifted: the battery is not dead.",
      "Charge to 100%, ride down to 10–15%, then recharge in one go.",
      "Never go down to 0%: a deep discharge wears the cells.",
    ],
    description: "Why your charge indicator drifts, and how to simply recalibrate it in 4 steps.",
    date: "2026-11-10",
    readTime: 5,
    category: "Tutorials",
    icon: "🎯",
    content: [
      { type: "p", text: "After several months of partial charges, the percentage displayed by your bike may no longer match reality: it drops abruptly from 30% to 5%, or stays stuck at 100% for a long time. It is usually not the battery at fault, but its indicator that needs recalibrating." },
      { type: "h2", text: "Why the indicator drifts" },
      { type: "p", text: "The BMS (Battery Management System) estimates the charge by counting the energy going in and out. After many partial cycles, this estimate accumulates a small error. Calibration consists of giving it two reliable reference points again: a full charge and the bottom of the range." },
      { type: "h2", text: "The step-by-step method" },
      { type: "list", items: [
        "Charge the battery to 100%, until the charger cuts off by itself.",
        "Let it rest for 30 minutes, then note the resting voltage in BatLife (Tools → Calibration).",
        "Ride normally until about 10–15%, without forcing the discharge.",
        "Recharge completely in a single go, without interruption."
      ]},
      { type: "tip", text: "BatLife's Calibration tool automatically converts the resting voltage into actual percentage, to verify that the gauge is consistent." },
      { type: "h2", text: "How often?" },
      { type: "p", text: "A calibration every 20 to 30 cycles is enough, or as soon as the percentage seems inconsistent. No need to do it at every charge: repeated full cycles prematurely wear out the battery." },
      { type: "warning", text: "Never intentionally drain down to 0%. Stop at the first signs of weakness (power loss, low light). A deep discharge is one of the worst enemies of Li-Ion." }
    ]
  },
  {
    id: "winter-storage-en",
    lang: "en",
    slug: "ebike-battery-winter-storage",
    pair: "winter-storage",
    faq: [
      { q: "At what charge level should I store a battery for winter?", a: "Around 45%, which is about 47 V at rest for a 48 V battery. This is the zone where Li-Ion chemistry is most stable." },
      { q: "At what temperature should I store the battery in winter?", a: "Between 10 and 20 °C, in a dry place. Avoid an uninsulated garage and direct sunlight." },
      { q: "Should I check the battery during winter?", a: "Yes, every 4 to 6 weeks: check the voltage and top up if it drops below the target." },
    ],
    title: "Winter storage: how to keep your battery healthy during winter",
    seoTitle: "Winter storage: keep your e-bike battery healthy",
    keyPoints: [
      "Store the battery around 45% charge (≈ 47 V at rest for a 48 V battery).",
      "Between 10 and 20 °C, dry, and never charge below 0 °C.",
      "Check the voltage every 4 to 6 weeks during winter.",
    ],
    description: "Charge level, temperature, check frequency: the right habits to find a healthy battery in spring. New: BatLife calculates your winter charging time.",
    date: "2026-11-14",
    readTime: 5,
    category: "Maintenance",
    icon: "❄️",
    content: [
      { type: "p", text: "A battery stored full or empty for several months ages much faster. Winter storage consists of placing it in its comfort state: half-charged, cool and dry, with a small regular check." },
      { type: "h2", text: "The ideal charge level" },
      { type: "p", text: "Aim for 40 to 60% charge. In BatLife, the winter storage target is around 45%, which is about 47V at rest for a 48V battery, or 35V for a 36V battery. This is the zone where Li-Ion chemistry is most stable." },
      { type: "h2", text: "New: Winter Storage mode in charge tracking" },
      { type: "p", text: "Since the latest update, no need to calculate it yourself: on the home screen, choose the ❄️ Winter Storage mode, then enter your current charge. BatLife immediately displays the target voltage and estimated charging time with your charger." },
      { type: "list", items: [
        "Open the home screen and select ❄️ Winter Storage in 'Charge Mode'.",
        "Enter your voltage (expert mode) or your current percentage.",
        "Read the target (≈ 45%) and the estimated time, for example '1 h 24'.",
        "Start tracking: BatLife displays the progress up to the winter storage target."
      ]},
      { type: "h2", text: "Temperature and storage location" },
      { type: "list", items: [
        "Ideally between 50 and 68°F (10 and 20°C), in a dry place.",
        "Avoid an uninsulated garage in the middle of winter and direct sunlight behind a window.",
        "If possible, remove the battery from the bike and store it indoors.",
        "Keep it away from any flammable material, as a precaution."
      ]},
      { type: "h2", text: "Checking during winter" },
      { type: "p", text: "Check the voltage every 4 to 6 weeks and give it a small top-up if it drops below the target. BatLife automatically alerts you after 33 days without a balancing check." },
      { type: "tip", text: "Two complementary tools: the ❄️ Winter Storage mode (Home) to charge to the right level with estimated time, and the Winter Diagnostic (Tools) to quickly check if you are in the right zone." },
      { type: "warning", text: "Never charge a battery whose temperature is below 32°F (0°C). Let it return to room temperature first: charging in the cold causes irreversible lithium plating." }
    ]
  },
  {
    id: "soh-en",
    lang: "en",
    slug: "understand-ebike-battery-soh",
    pair: "soh",
    faq: [
      { q: "What does a SoH of 90% mean?", a: "The battery can still store about 90% of the energy it held on its first day." },
      { q: "What SoH means the battery should be replaced?", a: "Below 70 to 75%, range is noticeably reduced. If it no longer covers your daily trips, replacement is worth discussing." },
      { q: "Is BatLife's SoH a laboratory diagnosis?", a: "No. It is an indicative estimate, with a confidence index that rises with the number of recorded cycles." },
    ],
    title: "Understanding SoH: your battery's health index",
    keyPoints: [
      "SoH shows the capacity left compared with new: 90% means 90% of the original energy.",
      "Below 70 to 75%, range drops noticeably; replacement is worth discussing.",
      "It is a BatLife estimate, not a lab diagnosis: confidence rises with recorded cycles.",
    ],
    description: "What SoH measures, how BatLife estimates it, and why it's useful for reselling your bike.",
    date: "2026-10-28",
    readTime: 4,
    category: "Understanding",
    icon: "🔋",
    content: [
      { type: "p", text: "SoH (State of Health) expresses the actual capacity of your battery compared to its original capacity. An SoH of 90% means it can still store about 90% of the energy of its early days." },
      { type: "h2", text: "How BatLife estimates it" },
      { type: "p", text: "BatLife compares the capacity measured during your charge cycles with the nominal capacity of your battery. The more complete and consistent cycles you record, the higher the confidence index (Low / Medium / High). This is an indicative estimate, not a laboratory diagnosis." },
      { type: "h2", text: "Why it's useful" },
      { type: "list", items: [
        "Anticipate replacement: below 70–75% SoH, range becomes noticeably reduced.",
        "Boost resale value: the PDF tracking certificate proves the real maintenance of the battery.",
        "Detect abnormal aging: a rapid drop should raise an alert (unsuitable charger, heat, deep discharges)."
      ]},
      { type: "h2", text: "Preserving your SoH daily" },
      { type: "list", items: [
        "Avoid leaving the battery at 100% for several days in a row.",
        "Avoid repeated deep discharges below 10–15%.",
        "Charge at moderate temperatures, never in direct sunlight or in severe cold.",
        "For long-term storage, keep it around 45% charge."
      ]},
      { type: "tip", text: "Find the calculation explanation directly in the app, Coach tab, and export your PDF certificate from the Stats tab." }
    ]
  },
  {
    id: "autonomie-vae-hiver",
    lang: "fr",
    slug: "autonomie-vae-hiver",
    pair: "winter-range",
    faq: [
      { q: "Pourquoi mon autonomie baisse-t-elle alors qu'il ne gèle pas ?", a: "La perte commence bien avant 0 °C. Dès 10 °C, une batterie donne déjà moins que dans sa zone de confort. Le vent et les pneus sous-gonflés font le reste." },
      { q: "Peut-on rouler avec une batterie à -5 °C ?", a: "Oui. La batterie donnera beaucoup moins, et certains BMS limitent l'assistance pour la protéger. En revanche, ne la rechargez pas dans cet état." },
      { q: "Faut-il charger la batterie dehors en hiver ?", a: "Non, si vous pouvez l'éviter. Chargez à l'intérieur, à température ambiante, et jamais dans un local en dessous de 0 °C." },
      { q: "La perte d'autonomie est-elle définitive ?", a: "La perte due au froid, non : elle disparaît avec la température. La perte due à l'âge et à l'usage, oui, c'est l'usure normale. Le SoH permet de distinguer les deux." },
    ],
    title: "Pourquoi votre autonomie VAE chute en hiver (et comment la récupérer)",
    seoTitle: "Autonomie VAE en hiver : pourquoi elle chute",
    keyPoints: [
      "Le froid réduit l'autonomie, sans abîmer la batterie : c'est réversible.",
      "Ne rechargez jamais une batterie froide : attendez 1 à 2 h à température ambiante.",
      "Rentrer la batterie au chaud et regonfler les pneus regagne l'essentiel des kilomètres.",
    ],
    description: "Votre autonomie de vélo électrique chute quand il fait froid ? C'est normal. Voici pourquoi, ce qui n'abîme pas la batterie, et 6 gestes pour regagner des kilomètres.",
    date: "2026-12-14",
    updated: "2026-12-19",
    readTime: 6,
    category: "Comprendre",
    icon: "❄️",
    content: [
      { type: "p", text: "En novembre, vous faisiez 60 km avec une charge. En janvier, vous en faites 40. Le vélo n'a pas changé, les pneus sont les mêmes, et vous n'avez pas roulé plus vite." },
      { type: "p", text: "Rien n'est cassé. Votre batterie n'a pas perdu sa capacité en une nuit d'hiver. Le froid la rend simplement moins disponible, le temps qu'il fait froid. Et dans la plupart des cas, elle retrouve tout au retour des beaux jours." },
      { type: "p", text: "Cet article explique ce qui se passe vraiment, ce qui abîme une batterie et ce qui ne l'abîme pas, puis donne six gestes simples pour regagner des kilomètres dès la prochaine sortie." },
      { type: "h2", text: "Ce qui se passe dans la batterie quand il fait froid" },
      { type: "p", text: "Une batterie lithium-ion, celle de presque tous les vélos électriques, travaille bien entre 15 et 25 °C. C'est sa zone de confort." },
      { type: "p", text: "Sous 10 °C, la réaction chimique interne ralentit. Les ions circulent moins facilement, la résistance interne augmente, et la batterie rend moins d'énergie pour la même charge. Le BMS, l'électronique qui surveille la batterie, en tient compte : il protège la batterie et réduit ce qu'il autorise en sortie." },
      { type: "p", text: "En pratique, comptez environ 10 à 20 % d'autonomie en moins autour de 5 °C, et jusqu'à 30 %, parfois plus, autour de 0 °C et en dessous." },
      { type: "tip", text: "Cette capacité n'est pas perdue. Elle est indisponible, pas détruite. Une batterie froide qui rentre au chaud retrouve ses performances normales en une à deux heures. Si votre autonomie est bonne en été et faible en hiver, votre batterie va bien." },
      { type: "p", text: "Le froid n'explique pas tout. Le vent de face, les pneus sous-gonflés, les vêtements lourds, la boue et les chemins gras ajoutent leur part. Un pneu qui perd de la pression quand la température baisse peut coûter à lui seul plusieurs kilomètres. Pour chiffrer chaque cause, mesurez votre [consommation en Wh/km](/consommation-batterie-vae-wh-km) : vous verrez ce que chaque geste vous fait gagner." },
      { type: "h2", text: "Le froid abîme-t-il ma batterie ?" },
      { type: "p", text: "C'est la vraie question, et la réponse a deux parties." },
      { type: "p", text: "Rouler par temps froid ne pose pas de problème à la batterie. Elle donne moins, mais elle ne s'use pas plus vite. Un trajet à -2 °C n'enlève pas de durée de vie." },
      { type: "p", text: "Recharger une batterie très froide, en revanche, peut l'abîmer. Sous 0 °C, charger une batterie lithium-ion peut provoquer des dépôts de lithium métallique sur les électrodes. Ces dépôts ne disparaissent pas. Ils réduisent la capacité de façon permanente, et ils peuvent, dans les cas extrêmes, créer un risque." },
      { type: "p", text: "C'est pour cette raison que la plupart des BMS refusent de charger quand la batterie est trop froide. Si votre chargeur ne démarre pas après un trajet hivernal, ce n'est pas une panne : c'est une protection." },
      { type: "warning", text: "Après un trajet par grand froid, laissez la batterie revenir à température ambiante avant de la brancher. Une à deux heures suffisent dans une pièce chauffée. Ne la mettez jamais sur un radiateur, près d'un poêle ou au soleil direct pour aller plus vite." },
      { type: "p", text: "Il y a un second piège, moins connu : la condensation. Une batterie qui passe du froid au chaud attire l'humidité. Attendre qu'elle remonte en température limite aussi ce phénomène, et l'humidité est une ennemie discrète des contacts électriques." },
      { type: "h2", text: "Six gestes pour regagner des kilomètres" },
      { type: "h2", text: "1. Rentrez la batterie au chaud" },
      { type: "p", text: "C'est le geste qui change le plus. Une batterie stockée à 20 °C part avec sa capacité presque normale, même s'il fait 2 °C dehors. Sur un trajet d'une heure, la batterie se réchauffe un peu en travaillant, mais elle ne rattrape jamais une nuit passée dans un garage non chauffé." },
      { type: "p", text: "Si vous ne pouvez pas la rentrer, retirez-la du vélo et gardez-la dans un endroit frais mais hors gel, jamais en dessous de 0 °C." },
      { type: "h2", text: "2. Vérifiez la pression des pneus" },
      { type: "p", text: "Le froid fait baisser la pression. Un pneu sous-gonflé s'écrase, la résistance au roulement augmente, et l'énergie part dans le pneu au lieu de vous emmener. Contrôlez la pression une fois par mois en hiver, et regonflez selon les indications du fabricant du pneu, pas du vélo." },
      { type: "h2", text: "3. Baissez le niveau d'assistance" },
      { type: "p", text: "Passer de Turbo à Tour, ou de Tour à Eco, augmente l'autonomie de façon nette. C'est une évidence, mais peu de cyclistes le font vraiment quand le froid arrive. Sur un trajet connu, un cran en moins suffit souvent à couvrir l'écart." },
      { type: "h2", text: "4. Pédalez plus, relancez moins" },
      { type: "p", text: "Chaque relance coûte cher en énergie, surtout en mode assistance élevé. Anticipez les feux, gardez une allure régulière, et laissez vos jambes faire une part du travail. Le moteur aide, il ne remplace pas." },
      { type: "h2", text: "5. Allégez le vélo" },
      { type: "p", text: "Sacs, porte-bagages chargés, pneus à crampons, garde-boue épais : tout pèse. Vous n'allez pas changer de pneus pour l'hiver, mais vous pouvez vider ce qui ne sert pas." },
      { type: "h2", text: "6. Chargez à 100 % avant un long trajet froid" },
      { type: "p", text: "Le conseil habituel est de [rester entre 20 et 80 % au quotidien](/laisser-batterie-vae-branchee) pour préserver la batterie. C'est valable au quotidien. Mais avant une longue sortie par temps froid, une charge complète est la bonne décision : vous compensez la perte du froid par de l'énergie disponible." },
      { type: "tip", text: "Ne laissez pas la batterie à 100 % plusieurs jours d'affilée. Chargez la veille du trajet, pas une semaine avant." },
      { type: "h2", text: "Comment savoir si ma batterie est vraiment usée" },
      { type: "p", text: "Voilà le problème : en hiver, le froid masque l'état réel de la batterie. Une batterie presque neuve et une batterie fatiguée se comportent mal toutes les deux en janvier. Vous ne pouvez pas conclure d'une baisse d'autonomie que votre batterie est morte." },
      { type: "p", text: "La seule mesure fiable se fait à température normale, après une charge complète. C'est ce qu'on appelle le SoH (State of Health, ou état de santé). Il compare la capacité actuelle de la batterie à sa capacité d'origine. Un SoH de 100 % signifie une batterie neuve. Un SoH de 70 % signifie qu'elle ne contient plus que 70 % de ce qu'elle contenait au premier jour." },
      { type: "p", text: "Pour aller plus loin sur ce chiffre et sur la façon dont il évolue, lisez notre article [« Comprendre le SoH »](/comprendre-le-soh)." },
      { type: "p", text: "C'est exactement ce que fait BatLife : mesurer le SoH de votre batterie plutôt que de deviner au ressenti. En hiver, c'est la seule façon de savoir si vous avez un problème de froid ou un problème de batterie." },
      { type: "h2", text: "En résumé" },
      { type: "list", items: [
        "Le froid réduit l'autonomie. C'est normal, et c'est réversible.",
        "Rouler par temps froid n'abîme pas la batterie. La recharger froide, oui.",
        "La batterie rentre au chaud : le gain est immédiat.",
        "La pression des pneus compte autant que la température.",
        "Une baisse d'autonomie en hiver ne prouve rien. Mesurez le SoH à température normale avant de vous inquiéter."
      ]},
    ]
  },
  {
    id: "winter-ebike-range",
    lang: "en",
    slug: "winter-ebike-range",
    pair: "winter-range",
    faq: [
      { q: "Why does my range drop when it is not even freezing?", a: "The loss starts well before 0 °C. From 10 °C, a battery already gives less than in its comfort zone. Wind and soft tyres do the rest." },
      { q: "Can I ride with a battery at -5 °C?", a: "Yes. The battery will give much less, and some BMS units limit assist to protect it. Do not charge it in that state." },
      { q: "Should I charge the battery outside in winter?", a: "No, if you can avoid it. Charge indoors, at room temperature, and never in a room below 0 °C." },
      { q: "Is the range loss permanent?", a: "The loss from cold is not: it goes away with the temperature. The loss from age and use is, and that is normal wear. SoH tells the two apart." },
    ],
    title: "Why your e-bike range drops in winter (and how to get it back)",
    seoTitle: "Why your e-bike range drops in winter",
    keyPoints: [
      "Cold cuts range without damaging the battery: it comes back when it warms up.",
      "Never charge a cold battery: wait 1 to 2 hours at room temperature.",
      "Bringing the battery indoors and checking tyre pressure wins back most of the lost range.",
    ],
    description: "Your e-bike range drops when it gets cold? That is normal. Here is why, what does not damage the battery, and 6 actions to win back kilometres.",
    date: "2026-12-14",
    updated: "2026-12-19",
    readTime: 6,
    category: "Understanding",
    icon: "❄️",
    content: [
      { type: "p", text: "In November, one charge took you 60 km. In January, it takes you 40. The bike has not changed. The tyres are the same. You are not riding faster." },
      { type: "p", text: "Nothing is broken. Your battery did not lose its capacity overnight. Cold weather simply makes less of it available, for as long as the cold lasts. In most cases, the battery gets it all back when warm weather returns." },
      { type: "p", text: "This article explains what really happens, what damages a battery and what does not, then gives six simple actions to win back range on your next ride." },
      { type: "h2", text: "What happens inside the battery in cold weather" },
      { type: "p", text: "A lithium-ion battery, the kind almost every e-bike uses, works best between 15 and 25 °C (59 and 77 °F). That is its comfort zone." },
      { type: "p", text: "Below 10 °C (50 °F), the chemical reaction inside slows down. Ions move less easily, internal resistance rises, and the battery gives less energy from the same charge. The BMS, the electronics that watches over the battery, takes this into account. It protects the battery and limits what it allows out." },
      { type: "p", text: "In practice, expect about 10 to 20 % less range around 5 °C (41 °F), and up to 30 %, sometimes more, around 0 °C (32 °F) and below." },
      { type: "tip", text: "This capacity is not lost. It is unavailable, not destroyed. A cold battery brought back indoors returns to normal performance in one to two hours. If your range is good in summer and low in winter, your battery is fine." },
      { type: "p", text: "Cold is not the only cause. Headwind, soft tyres, heavy clothing, mud and wet tracks all play a part. A tyre that loses pressure as the temperature falls can cost several kilometres on its own. To put a number on each cause, measure your [consumption in Wh/km](/measure-reduce-ebike-wh-km-consumption): you will see what each action gives back." },
      { type: "h2", text: "Does cold weather damage my battery?" },
      { type: "p", text: "This is the real question, and the answer has two parts." },
      { type: "p", text: "Riding in cold weather does not harm the battery. It gives less, but it does not wear out faster. A ride at -2 °C does not shorten its life." },
      { type: "p", text: "Charging a very cold battery, on the other hand, can damage it. Below 0 °C, charging a lithium-ion battery can cause lithium metal to deposit on the electrodes. These deposits do not go away. They reduce capacity for good, and in extreme cases they create a safety risk." },
      { type: "p", text: "This is why most BMS units refuse to charge when the battery is too cold. If your charger does not start after a winter ride, that is not a fault. It is a protection." },
      { type: "warning", text: "After a ride in very cold weather, let the battery return to room temperature before you plug it in. One to two hours in a heated room is enough. Never put it on a radiator, near a stove or in direct sunlight to speed this up." },
      { type: "p", text: "There is a second trap, less well known: condensation. A battery that moves from cold to warm attracts moisture. Waiting for it to warm up also limits this, and moisture is a quiet enemy of electrical contacts." },
      { type: "h2", text: "Six actions to win back range" },
      { type: "h2", text: "1. Bring the battery indoors" },
      { type: "p", text: "This is the action that changes the most. A battery stored at 20 °C starts with almost normal capacity, even when it is 2 °C outside. On a one-hour ride the battery warms up a little as it works, but it never makes up for a night in an unheated garage." },
      { type: "p", text: "If you cannot bring it in, take it off the bike and keep it in a cool place that stays above freezing, never below 0 °C." },
      { type: "h2", text: "2. Check your tyre pressure" },
      { type: "p", text: "Cold weather lowers pressure. A soft tyre presses down, rolling resistance rises, and your energy goes into the tyre instead of carrying you forward. Check pressure once a month in winter, and inflate to the tyre maker's figure, not the bike maker's." },
      { type: "h2", text: "3. Lower the assist level" },
      { type: "p", text: "Moving from Turbo to Tour, or from Tour to Eco, adds range quickly. It sounds obvious, but few riders really do it when the cold arrives. On a route you know, one step down is often enough to cover the gap." },
      { type: "h2", text: "4. Pedal more, accelerate less" },
      { type: "p", text: "Every start costs energy, especially in a high assist level. Plan for lights, keep a steady pace, and let your legs do part of the work. The motor helps. It does not replace you." },
      { type: "h2", text: "5. Lighten the bike" },
      { type: "p", text: "Bags, loaded racks, studded tyres, thick mudguards: it all weighs. You will not change tyres for winter, but you can empty what you do not need." },
      { type: "h2", text: "6. Charge to 100 % before a long cold ride" },
      { type: "p", text: "The usual advice is to [stay between 20 and 80 % for daily charging](/leave-ebike-battery-plugged-in) to protect the battery. That holds for daily use. But before a long ride in cold weather, a full charge is the right call. You make up for the cold loss with available energy." },
      { type: "tip", text: "Do not leave the battery at 100 % for several days in a row. Charge it the day before the ride, not a week before." },
      { type: "h2", text: "How to tell if my battery is really worn" },
      { type: "p", text: "Here is the problem: in winter, cold hides the true state of the battery. A nearly new battery and a tired battery both behave badly in January. You cannot conclude from a drop in range that your battery is finished." },
      { type: "p", text: "The only reliable measurement is taken at normal temperature, after a full charge. This is what we call SoH (State of Health). It compares the current capacity of the battery with its original capacity. An SoH of 100 % means a new battery. An SoH of 70 % means it now holds only 70 % of what it held on day one." },
      { type: "p", text: "To go further on this figure and how it changes, read our [article about understanding SoH](/understand-ebike-battery-soh)." },
      { type: "p", text: "This is exactly what BatLife does: it measures the SoH of your battery instead of leaving you to guess. In winter, that is the only way to know whether you have a cold problem or a battery problem." },
      { type: "h2", text: "In short" },
      { type: "list", items: [
        "Cold reduces range. This is normal, and it is reversible.",
        "Riding in cold weather does not damage the battery. Charging it cold does.",
        "Bring the battery indoors: the gain is immediate.",
        "Tyre pressure matters as much as temperature.",
        "A drop in range in winter proves nothing. Measure SoH at normal temperature before you worry."
      ]},
    ]
  },
  {
    id: "prix-batterie-vae",
    lang: "fr",
    slug: "prix-batterie-vae-remplacement",
    pair: "replacement-cost",
    title: "Combien coûte une batterie de vélo électrique de remplacement ?",
    seoTitle: "Combien coûte une batterie VAE de remplacement ?",
    keyPoints: [
      "Batterie neuve : 400 à 900 € selon la capacité et la marque.",
      "Reconditionné : 30 à 50 % moins cher, mais choisissez un professionnel avec garantie écrite.",
      "Gonflement, chaleur, odeur : ne rechargez pas et faites examiner la batterie.",
    ],
    description: "Prix d'une batterie VAE neuve, reconditionnée ou adaptable : les fourchettes, ce qui fait varier la facture, et comment décider si le remplacement vaut le coup.",
    date: "2026-12-16",
    readTime: 5,
    category: "Comprendre",
    icon: "💶",
    faq: [
      { q: "Quel est le prix d'une batterie de VAE neuve ?", a: "Comptez généralement 400 à 900 € selon la capacité et la marque. Les modèles génériques se trouvent parfois sous 400 €, et certaines batteries intégrées de grande marque dépassent 900 €." },
      { q: "Le reconditionnement vaut-il le coup ?", a: "Il coûte moins cher qu'une batterie neuve, souvent 30 à 50 % de moins, mais la qualité est variable. Choisissez un professionnel établi et demandez une garantie écrite." },
      { q: "Batterie d'occasion ou adaptable : quels risques ?", a: "Une batterie sans historique peut être très usée, et un modèle non certifié peut être dangereux. Privilégiez un revendeur qui teste la batterie et fournit une garantie." },
    ],
    content: [
      { type: "p", text: "Une batterie de vélo électrique de remplacement coûte généralement entre 400 et 900 €. Le marché va toutefois de moins de 300 € pour certains modèles génériques à plus de 1 000 € pour des batteries intégrées de grande marque. La facture varie surtout selon la capacité, la marque du vélo et le type de batterie. Voici comment comprendre ces prix, comparer les options et décider si le remplacement est vraiment nécessaire." },
      { type: "h2", text: "Pourquoi une batterie coûte-t-elle si cher ?" },
      { type: "p", text: "La batterie représente souvent 30 à 50 % du prix d'un vélo électrique neuf. Elle contient des cellules lithium-ion, un BMS, un boîtier étanche et, sur les vélos de marque, une électronique qui dialogue avec le moteur." },
      { type: "list", items: [
        "La capacité : une batterie de 600 Wh coûte plus cher qu'une 400 Wh, car elle contient plus de cellules.",
        "La marque et l'intégration : Bosch, Shimano, Yamaha ou Brose imposent leur format et leur électronique, avec des prix plus élevés.",
        "Le format : une batterie externe sur porte-bagages est généralement moins chère qu'une batterie intégrée au cadre.",
        "La disponibilité : un modèle ancien ou importé peut être rare, donc plus cher."
      ]},
      { type: "h2", text: "Neuve, reconditionnée ou adaptable : les trois options" },
      { type: "list", items: [
        "Batterie neuve d'origine : de 400 à 900 € selon le modèle, avec une garantie du fabricant ou du revendeur.",
        "Batterie reconditionnée : un professionnel remplace les cellules usées par des neuves. Le prix peut être inférieur de 30 à 50 % à celui du neuf, mais la qualité dépend du sérieux de l'atelier.",
        "Batterie adaptable : moins chère, à condition qu'elle soit strictement compatible et certifiée. Méfiez-vous des modèles sans marque vendus sur les places de marché."
      ]},
      { type: "warning", text: "Une batterie sans marque, sans certification ni mode d'emploi clair peut être dangereuse. Un chargeur ou des cellules de mauvaise qualité augmentent le risque d'incendie : préférez un revendeur qui engage sa garantie, et n'utilisez qu'un chargeur compatible avec la tension de la batterie." },
      { type: "h2", text: "Quand le remplacement est-il justifié ?" },
      { type: "p", text: "Avant de commander une batterie neuve, vérifiez son état réel. Sous 70 à 75 % de SoH, l'autonomie baisse nettement ; si elle ne couvre plus vos trajets quotidiens, le remplacement se discute. Consultez notre [guide pour comprendre le SoH](/comprendre-le-soh)." },
      { type: "list", items: [
        "L'autonomie ne couvre plus vos trajets habituels, même au-dessus de 10 °C.",
        "Le pourcentage chute brutalement alors que la batterie charge normalement : commencez par [calibrer la jauge](/calibrer-sa-batterie-vae).",
        "Le boîtier gonfle, chauffe ou sent le solvant : ne la rechargez pas, éloignez-la de tout matériau inflammable et faites-la examiner."
      ]},
      { type: "tip", text: "Pour connaître l'état réel de votre batterie avant de dépenser, enregistrez vos charges dans BatLife : le SoH est estimé cycle après cycle, et le certificat PDF aide aussi à valoriser le vélo à la revente." },
      { type: "h2", text: "Comment faire baisser la facture" },
      { type: "list", items: [
        "Entretenez la batterie dès le premier jour : découvrez [ce qui l'use vraiment](/duree-vie-batterie-vae).",
        "Avant d'acheter d'occasion, faites les vérifications : notre [guide d'achat d'une batterie d'occasion](/verifier-batterie-vae-occasion).",
        "Demandez plusieurs devis ; certains reconditionneurs proposent une reprise de l'ancienne batterie.",
        "Si la batterie ne tient plus la charge, testez d'abord le chargeur : il est parfois le seul coupable."
      ]},
    ]
  },
  {
    id: "replacement-cost-en",
    lang: "en",
    slug: "ebike-battery-replacement-cost",
    pair: "replacement-cost",
    title: "How much does a replacement e-bike battery cost?",
    keyPoints: [
      "New battery: $400 to $900 depending on capacity and brand.",
      "Refurbished: 30 to 50% cheaper, but choose a professional with a written warranty.",
      "Swelling, heat, smell: do not recharge and have the battery examined.",
    ],
    description: "Prices for a new, refurbished or compatible e-bike battery: the typical ranges, what drives the cost, and how to decide whether replacement is worth it.",
    date: "2026-12-16",
    readTime: 5,
    category: "Understanding",
    icon: "💶",
    faq: [
      { q: "What is the price of a new e-bike battery?", a: "Expect generally $400 to $900 depending on capacity and brand. Generic models sometimes sell below $400, and some integrated batteries from major brands cost more than $900." },
      { q: "Is refurbishment worth it?", a: "It costs less than a new battery, often 30 to 50% less, but quality varies. Choose an established professional and ask for a written warranty." },
      { q: "Used or compatible battery: what are the risks?", a: "A battery without history may be heavily worn, and an uncertified model can be dangerous. Prefer a dealer who tests the battery and provides a warranty." },
    ],
    content: [
      { type: "p", text: "A replacement e-bike battery generally costs between $400 and $900. The market nevertheless ranges from under $300 for some generic models to more than $1,000 for integrated batteries from major brands. The bill depends mainly on capacity, bike brand and battery type. Here is how these prices are built, how to compare the options, and how to decide whether replacement is really needed." },
      { type: "h2", text: "Why is a battery so expensive?" },
      { type: "p", text: "The battery often accounts for 30 to 50% of the price of a new e-bike. It contains lithium-ion cells, a BMS, a waterproof casing and, on branded bikes, electronics that talk to the motor." },
      { type: "list", items: [
        "Capacity: a 600 Wh battery costs more than a 400 Wh one, because it holds more cells.",
        "Brand and integration: Bosch, Shimano, Yamaha or Brose impose their format and electronics, at higher prices.",
        "Format: an external rack battery is usually cheaper than a battery integrated into the frame.",
        "Availability: an old or imported model can be rare, and therefore more expensive."
      ]},
      { type: "h2", text: "New, refurbished or compatible: the three options" },
      { type: "list", items: [
        "New original battery: $400 to $900 depending on the model, with a manufacturer or dealer warranty.",
        "Refurbished battery: a professional replaces the worn cells with new ones. The price can be 30 to 50% lower than new, but quality depends on how serious the workshop is.",
        "Compatible battery: cheaper, provided it is strictly compatible and certified. Be careful with unbranded models sold on marketplaces."
      ]},
      { type: "warning", text: "An unbranded battery with no certification or clear manual can be dangerous. A poor-quality charger or cells increase the fire risk: prefer a dealer who stands behind a warranty, and only use a charger compatible with the battery voltage." },
      { type: "h2", text: "When is replacement justified?" },
      { type: "p", text: "Before ordering a new battery, check its actual condition. Below 70 to 75% SoH, range drops noticeably; if it no longer covers your daily trips, replacement is worth discussing. Read our [guide to understanding SoH](/understand-ebike-battery-soh)." },
      { type: "list", items: [
        "Range no longer covers your usual trips, even above 10 °C.",
        "The percentage drops suddenly while the battery charges normally: start by [calibrating the gauge](/calibrate-ebike-battery).",
        "The casing swells, heats up or smells of solvent: do not recharge it, keep it away from anything flammable and have it examined."
      ]},
      { type: "tip", text: "To know your battery's real condition before spending, record your charges in BatLife: SoH is estimated cycle after cycle, and the PDF certificate also supports your resale price." },
      { type: "h2", text: "How to keep the bill down" },
      { type: "list", items: [
        "Look after the battery from day one: find out [what really wears it out](/ebike-battery-lifespan).",
        "Before buying used, run the checks: see our [used battery buying guide](/check-used-ebike-battery).",
        "Get several quotes; some refurbishers offer a trade-in on the old battery.",
        "If the battery no longer holds charge, test the charger first: it is sometimes the only culprit."
      ]},
    ]
  },
  {
    id: "tension-batterie-vae",
    lang: "fr",
    slug: "tension-batterie-vae-36v-48v",
    pair: "battery-voltage",
    title: "Tension d'une batterie de vélo électrique : 36 V, 48 V ou 52 V ?",
    seoTitle: "Tension batterie VAE : 36 V, 48 V ou 52 V ?",
    keyPoints: [
      "Pleine charge : 42 V pour une 36 V, 54,6 V pour une 48 V, 58,8 V pour une 52 V.",
      "L'autonomie dépend des wattheures (V × Ah), pas des volts seuls.",
      "Un chargeur doit correspondre exactement à la tension : jamais de 36 V sur une 48 V.",
    ],
    description: "Comprendre la tension nominale et la tension maximale d'une batterie de VAE, lire la tension au repos pour estimer sa charge, et choisir le bon chargeur.",
    date: "2026-12-16",
    readTime: 5,
    category: "Comprendre",
    icon: "📊",
    faq: [
      { q: "Quelle tension pour une batterie 48 V chargée à 100 % ?", a: "54,6 V pour une batterie lithium-ion 48 V (13 cellules en série), contre 42 V pour une 36 V et 58,8 V pour une 52 V." },
      { q: "Peut-on utiliser un chargeur 36 V sur une batterie 48 V ?", a: "Non. Le chargeur doit correspondre exactement à la tension du système. Un chargeur inadapté peut être dangereux." },
      { q: "Plus de volts signifie-t-il plus d'autonomie ?", a: "Pas forcément. L'énergie stockée dépend des wattheures (Wh), soit tension × capacité : une 48 V 10 Ah (480 Wh) offre moins qu'une 36 V 15 Ah (540 Wh)." },
    ],
    content: [
      { type: "p", text: "36 V, 48 V, 52 V : ces chiffres s'affichent sur presque toutes les batteries de vélo électrique. Ils ne disent pas directement l'autonomie, mais ils indiquent quel chargeur utiliser et comment lire la charge." },
      { type: "h2", text: "Tension nominale et tension maximale : deux chiffres différents" },
      { type: "p", text: "La tension nominale est la valeur moyenne de la batterie. La tension maximale est celle d'une batterie pleine. Une batterie lithium-ion dite 36 V contient le plus souvent 10 cellules en série, une 48 V en contient 13, une 52 V en contient 14." },
      { type: "list", items: [
        "36 V (10 cellules) : pleine charge à 42 V.",
        "48 V (13 cellules) : pleine charge à 54,6 V.",
        "52 V (14 cellules) : pleine charge à 58,8 V."
      ]},
      { type: "warning", text: "Un chargeur 36 V (42 V en sortie) ne recharge pas une batterie 48 V, et inversement. Utilisez toujours le chargeur marqué pour la tension de votre batterie : un chargeur inadapté peut surchauffer, endommager les cellules, voire présenter un risque d'incendie." },
      { type: "h2", text: "Comment estimer sa charge à partir de la tension au repos" },
      { type: "p", text: "Après au moins deux heures de repos à température ambiante, la tension au repos donne une bonne estimation du pourcentage. Les valeurs ci-dessous sont indicatives : chaque cellule et chaque BMS se comportent un peu différemment." },
      { type: "list", items: [
        "36 V : environ 42 V à plein, 36 à 37 V à moitié, arrêt automatique du BMS autour de 28 à 30 V.",
        "48 V : environ 54,6 V à plein, 48 à 49 V à moitié, arrêt automatique du BMS autour de 36 à 39 V.",
        "52 V : environ 58,8 V à plein, 52 V à moitié, arrêt automatique du BMS autour de 39 à 42 V."
      ]},
      { type: "p", text: "Si les valeurs mesurées ne correspondent plus au pourcentage affiché, la jauge a probablement dérivé : suivez notre [guide de calibration](/calibrer-sa-batterie-vae)." },
      { type: "tip", text: "Dans BatLife, le mode expert convertit la tension au repos en pourcentage réel. Chaque mesure enregistrée construit l'historique de santé de votre batterie." },
      { type: "h2", text: "Plus de volts veut-il dire plus d'autonomie ?" },
      { type: "p", text: "Pas forcément. L'énergie stockée se mesure en wattheures (Wh), soit la tension nominale multipliée par la capacité en Ah. Exemples :" },
      { type: "list", items: [
        "36 V × 15 Ah = 540 Wh.",
        "48 V × 10 Ah = 480 Wh.",
        "52 V × 12 Ah = 624 Wh."
      ]},
      { type: "p", text: "Une batterie 36 V de 540 Wh contient donc plus d'énergie qu'une 48 V de 480 Wh. Une tension plus élevée ne garantit pas plus de kilomètres : elle correspond souvent à un moteur plus puissant." },
      { type: "h2", text: "Où trouver ces informations sur sa batterie" },
      { type: "list", items: [
        "Sur l'étiquette de la batterie : tension nominale en volts (V) et capacité en ampères-heures (Ah).",
        "Sur le chargeur d'origine : la tension de sortie (42 V, 54,6 V ou 58,8 V) confirme la tension de la batterie.",
        "Dans la notice du vélo ou l'application de la marque."
      ]},
      { type: "tip", text: "Une fois ces valeurs en main, configurez votre batterie dans BatLife avec notre [tutoriel de configuration](/tutoriel-configurer-batterie-batlife)." },
    ]
  },
  {
    id: "battery-voltage-en",
    lang: "en",
    slug: "ebike-battery-voltage-36v-48v",
    pair: "battery-voltage",
    title: "E-bike battery voltage: 36 V, 48 V or 52 V?",
    keyPoints: [
      "Full charge: 42 V for 36 V, 54.6 V for 48 V, 58.8 V for 52 V.",
      "Range depends on watt-hours (V × Ah), not on volts alone.",
      "A charger must match the voltage exactly: never a 36 V charger on a 48 V battery.",
    ],
    description: "Understand nominal and maximum voltage on an e-bike battery, read resting voltage to estimate charge, and pick the right charger.",
    date: "2026-12-16",
    readTime: 5,
    category: "Understanding",
    icon: "📊",
    faq: [
      { q: "What voltage is a 48 V battery at 100% charge?", a: "54.6 V for a 48 V lithium-ion battery (13 cells in series), against 42 V for 36 V and 58.8 V for 52 V." },
      { q: "Can I use a 36 V charger on a 48 V battery?", a: "No. The charger must exactly match the system voltage. An unsuitable charger can be dangerous." },
      { q: "Does more volts mean more range?", a: "Not necessarily. Stored energy depends on watt-hours (Wh), i.e. voltage × capacity: a 48 V 10 Ah (480 Wh) pack holds less than a 36 V 15 Ah (540 Wh) pack." },
    ],
    content: [
      { type: "p", text: "36 V, 48 V, 52 V: these figures appear on almost every e-bike battery. They do not directly tell you the range, but they tell you which charger to use and how to read the charge." },
      { type: "h2", text: "Nominal and maximum voltage: two different figures" },
      { type: "p", text: "Nominal voltage is the average value of the battery. Maximum voltage is the value when full. A lithium-ion battery labelled 36 V usually has 10 cells in series, a 48 V has 13, and a 52 V has 14." },
      { type: "list", items: [
        "36 V (10 cells): full charge at 42 V.",
        "48 V (13 cells): full charge at 54.6 V.",
        "52 V (14 cells): full charge at 58.8 V."
      ]},
      { type: "warning", text: "A 36 V charger (42 V output) will not charge a 48 V battery, and vice versa. Always use the charger marked for your battery's voltage: an unsuitable charger can overheat, damage the cells or even pose a fire risk." },
      { type: "h2", text: "How to estimate charge from resting voltage" },
      { type: "p", text: "After at least two hours at rest at room temperature, the resting voltage gives a good estimate of the percentage. The values below are indicative: every cell and every BMS behaves a little differently." },
      { type: "list", items: [
        "36 V: around 42 V full, 36 to 37 V at half, BMS automatic cutoff around 28 to 30 V.",
        "48 V: around 54.6 V full, 48 to 49 V at half, BMS automatic cutoff around 36 to 39 V.",
        "52 V: around 58.8 V full, 52 V at half, BMS automatic cutoff around 39 to 42 V."
      ]},
      { type: "p", text: "If the measured values no longer match the displayed percentage, the gauge has probably drifted: follow our [calibration guide](/calibrate-ebike-battery)." },
      { type: "tip", text: "In BatLife, expert mode converts resting voltage into actual percentage. Each recorded measurement builds your battery's health history." },
      { type: "h2", text: "Does more volts mean more range?" },
      { type: "p", text: "Not necessarily. Stored energy is measured in watt-hours (Wh), which is nominal voltage multiplied by capacity in Ah. Examples:" },
      { type: "list", items: [
        "36 V × 15 Ah = 540 Wh.",
        "48 V × 10 Ah = 480 Wh.",
        "52 V × 12 Ah = 624 Wh."
      ]},
      { type: "p", text: "A 36 V battery of 540 Wh therefore holds more energy than a 48 V battery of 480 Wh. Higher voltage does not guarantee more kilometres: it often goes with a more powerful motor." },
      { type: "h2", text: "Where to find this information on your battery" },
      { type: "list", items: [
        "On the battery label: nominal voltage in volts (V) and capacity in amp-hours (Ah).",
        "On the original charger: the output voltage (42 V, 54.6 V or 58.8 V) confirms the battery voltage.",
        "In the bike manual or the brand's app."
      ]},
      { type: "tip", text: "Once you have these values, set up your battery in BatLife with our [setup tutorial](/tutorial-configure-battery-batlife)." },
    ]
  },
  {
    id: "batterie-gonflee-chaude-odeur",
    lang: "fr",
    slug: "batterie-vae-gonflee-chaude-que-faire",
    pair: "battery-safety",
    faq: [
      { q: "Une batterie gonflée peut-elle se remettre toute seule ?", a: "Non. Le gaz formé à l'intérieur ne s'échappe pas et le boîtier ne reprend pas sa forme. Une batterie gonflée doit être mise au rebut et remplacée." },
      { q: "Une odeur sur la batterie est-elle toujours grave ?", a: "Une légère odeur de plastique neuf ou de poussière chaude après une charge peut venir du boîtier ou du chargeur. Une odeur de solvant, de brûlé ou d'œuf pourri est anormale : arrêtez tout et faites examiner la batterie." },
      { q: "La garantie couvre-t-elle une batterie gonflée ?", a: "Cela dépend de la cause. Si vous avez utilisé le chargeur d'origine et suivi les conseils du fabricant, contactez le vendeur : beaucoup prennent en charge une batterie gonflée pendant la durée de garantie. N'essayez pas de la réparer avant de le contacter." },
      { q: "Comment transporter une batterie gonflée ?", a: "Le moins possible, et sans la secouer. Posez-la à plat dans un récipient non inflammable, à l'écart des personnes, et allez directement à la déchetterie ou chez un revendeur. Ne la laissez jamais dans une voiture au soleil." },
    ],
    title: "Batterie qui gonfle, chauffe ou sent bizarre : que faire ?",
    seoTitle: "Batterie VAE gonflée, chaude ou qui sent bizarre",
    keyPoints: [
      "Batterie gonflée, très chaude sans raison ou qui sent le solvant : arrêtez tout de suite de l'utiliser et de la charger.",
      "Ne la pressez pas, ne l'ouvrez pas, ne la percez pas : mettez-la à l'écart, loin de tout ce qui brûle, et surveillez-la.",
      "Déposez-la vite en déchetterie ou chez votre revendeur ; en cas de fumée ou de feu, évacuez et appelez les pompiers (18 ou 112).",
    ],
    description: "Batterie de VAE gonflée, anormalement chaude ou avec une odeur de solvant ? Les signes qui doivent vous alerter, les gestes immédiats et ce qu'il ne faut jamais faire.",
    date: "2026-12-22",
    readTime: 5,
    category: "Entretien",
    icon: "⚠️",
    content: [
      { type: "p", text: "Une batterie de vélo électrique qui gonfle, chauffe ou sent bizarre est un signal d'alerte sérieux. Ce n'est pas une panne ordinaire. Dans la plupart des cas, il ne se passe rien de grave si vous réagissez vite. Voici quoi faire, dans l'ordre, et ce qu'il ne faut jamais faire." },
      { type: "warning", text: "Si la batterie fume, siffle, dégage une odeur forte ou chauffe fortement : éloignez-vous, ne la touchez pas et appelez les pompiers (18 ou 112 en France)." },
      { type: "h2", text: "Les signes qui doivent vous alerter" },
      { type: "list", items: [
        "Boîtier gonflé, bombé ou déformé : le signe le plus clair. La batterie ne doit jamais être plus épaisse qu'à l'achat.",
        "Chaleur anormale : elle est tiède après une charge, c'est normal. Elle reste chaude sans raison, ou chauffe à l'arrêt, c'est anormal.",
        "Odeur inhabituelle : solvant, plastique brûlé, œuf pourri, ou une odeur sucrée et chimique.",
        "Bruit : sifflement, grésillement ou claquement à l'intérieur du boîtier.",
        "Traces : suintement, liquide collant, connecteur fondu ou noirci, boîtier fissuré.",
        "La charge ne s'arrête plus : le chargeur reste rouge très longtemps, ou la batterie ne refroidit pas après la charge."
      ]},
      { type: "h2", text: "Ce qu'il faut faire, tout de suite" },
      { type: "list", items: [
        "Arrêtez d'utiliser le vélo et débranchez le chargeur. Ne roulez pas pour rentrer avec une batterie gonflée.",
        "N'appuyez pas sur le boîtier pour voir s'il est mou. Ne l'ouvrez pas, ne le percez pas, ne le serrez pas dans un étau.",
        "Retirez la batterie du vélo, si c'est possible sans forcer. Sinon, laissez le vélo à l'écart.",
        "Posez-la à l'écart, loin des meubles, des rideaux et de tout ce qui brûle. Le mieux : dehors, à l'ombre, sur un sol en béton ou en pierre, pas sur du bois ni sur de l'herbe sèche.",
        "Ne la rechargez plus. Ne la remettez pas sur le vélo pour la décharger.",
        "Surveillez-la de loin pendant quelques heures. Si elle gonfle encore, chauffe ou fume, éloignez-vous et appelez les pompiers."
      ]},
      { type: "warning", text: "Ne stockez jamais une batterie gonflée dans un logement, un garage attenant, une cave ou un coffre de voiture. Ne la jetez pas dans l'eau et ne la mettez pas à la poubelle : elle peut s'enflammer à retardement." },
      { type: "h2", text: "Faut-il appeler les pompiers ?" },
      { type: "p", text: "Oui, sans hésiter, si la batterie fume, siffle, projette des étincelles, noircit, ou si un feu a commencé. Éloignez les personnes et les animaux, fermez la porte de la pièce et appelez le 18 ou le 112." },
      { type: "warning", text: "N'essayez pas d'éteindre seul une batterie au lithium en feu avec un seau d'eau ou un extincteur à poudre. Un feu de batterie peut reprendre plusieurs heures après. Laissez faire les pompiers, et dites-leur que c'est une batterie de vélo électrique." },
      { type: "p", text: "Si la batterie est seulement gonflée, sans fumée ni chaleur, il n'y a pas d'urgence vitale. Il faut quand même vous en débarrasser vite (voir plus bas)." },
      { type: "h2", text: "Comment s'en débarrasser sans risque" },
      { type: "list", items: [
        "Aujourd'hui ou demain, pas « ce week-end ». Plus une batterie gonflée reste chez vous, plus le risque augmente.",
        "Déchetterie : la plupart acceptent les batteries de vélo électrique. Appelez avant pour confirmer.",
        "Revendeur ou réparateur de vélos électriques : beaucoup reprennent les batteries, même d'une autre marque.",
        "Garantie : si la batterie a moins de deux ans et que vous n'avez rien fait d'anormal, contactez le vendeur. Ne l'envoyez pas par la poste : signalez-la d'abord.",
        "Transport : posez-la dans un récipient non inflammable, à plat, à l'écart des passagers. Le mieux reste de la porter soi-même, sans la secouer.",
        "Ne la déposez pas dans le bac à piles du supermarché ni dans la poubelle jaune : c'est une batterie trop grosse pour ces filières."
      ]},
      { type: "h2", text: "Pourquoi une batterie gonfle-t-elle ?" },
      { type: "p", text: "Une batterie gonfle quand ses cellules produisent du gaz à l'intérieur du boîtier étanche. Ce gaz ne peut pas sortir, la pression monte et le plastique se déforme." },
      { type: "list", items: [
        "Surchauffe : charge par temps très chaud, chargeur inadapté, batterie laissée en plein soleil.",
        "Décharge profonde : une batterie restée des mois à 0 %, ou un BMS en défaut.",
        "Cellule abîmée : chute, choc, eau entrée dans le boîtier, ou défaut d'usine.",
        "Vieillissement : en fin de vie, certaines cellules lâchent et gonflent."
      ]},
      { type: "p", text: "Il n'existe pas de réparation maison. Une batterie gonflée ne redevient jamais normale : faites-la remplacer par un professionnel." },
      { type: "tip", text: "Une batterie gonflée est dangereuse, mais une batterie qui reste à 100 % ou sous 10 % pendant des jours s'use beaucoup plus vite. Suivez votre SoH dans BatLife pour voir l'usure venir avant qu'elle n'en arrive là." },
      { type: "h2", text: "Comment éviter que ça recommence" },
      { type: "list", items: [
        "Chargez avec le chargeur d'origine, sur une surface non inflammable, chargeur découvert.",
        "Ne chargez jamais une batterie froide ou sous 0 °C : attendez qu'elle revienne à température ambiante.",
        "Ne laissez pas la batterie à 100 % pendant des semaines : pour un stockage long, gardez-la autour de 45 %.",
        "Après une chute ou un accident, inspectez le boîtier, les contacts et les fixations avant de recharger.",
        "Évitez les chargeurs et les batteries sans marque, vendus très bas prix sur les places de marché.",
        "Installez un détecteur de fumée dans le local où vous chargez, et ne chargez jamais sans surveillance sur un canapé, un tapis ou un lit."
      ]},
      { type: "tip", text: "En bon état, votre batterie reste tiède pendant la charge et refroidit vite. En cas de doute sur sa santé, découvrez [comment lire le SoH de votre batterie](/comprendre-le-soh) et [quand la remplacer](/prix-batterie-vae-remplacement)." }
    ]
  },
  {
    id: "ebike-battery-swollen-hot-smell",
    lang: "en",
    slug: "ebike-battery-swollen-hot-smell",
    pair: "battery-safety",
    faq: [
      { q: "Can a swollen battery recover on its own?", a: "No. The gas formed inside cannot escape and the case does not return to its shape. A swollen battery must be disposed of and replaced." },
      { q: "Is any smell from the battery serious?", a: "A slight smell of new plastic or hot dust after charging can come from the case or the charger. A smell of solvent, burning or rotten eggs is not normal: stop everything and have the battery examined." },
      { q: "Does the warranty cover a swollen battery?", a: "It depends on the cause. If you used the original charger and followed the manufacturer's advice, contact the seller: many cover a swollen battery during the warranty period. Do not try to repair it before contacting them." },
      { q: "How do I transport a swollen battery?", a: "As little as possible, and without shaking it. Lay it flat in a non-flammable container, away from people, and go straight to the recycling centre or a dealer. Never leave it in a car in the sun." },
    ],
    title: "Battery swelling, overheating or smelling odd: what should you do?",
    seoTitle: "Swollen, hot or odd-smelling e-bike battery: what to do",
    keyPoints: [
      "Swollen, unusually hot or solvent-smelling battery: stop using and charging it at once.",
      "Do not press, open or puncture it: move it away from anything flammable and keep an eye on it.",
      "Take it to a recycling centre or your dealer quickly; if it smokes or catches fire, evacuate and call the fire service (112).",
    ],
    description: "Swollen, unusually hot or solvent-smelling e-bike battery? The warning signs, the immediate steps and what you must never do.",
    date: "2026-12-22",
    readTime: 5,
    category: "Maintenance",
    icon: "⚠️",
    content: [
      { type: "p", text: "An e-bike battery that swells, overheats or smells odd is a serious warning sign. It is not an ordinary fault. In most cases nothing bad happens if you react quickly. Here is what to do, in order, and what you must never do." },
      { type: "warning", text: "If the battery smokes, hisses, gives off a strong smell or gets very hot: move away, do not touch it and call the fire service (112 in Europe)." },
      { type: "h2", text: "The signs that should alert you" },
      { type: "list", items: [
        "Swollen, bulging or deformed case: the clearest sign. The battery should never be thicker than when you bought it.",
        "Unusual heat: it is warm after charging, that is normal. It stays hot for no reason, or heats up at rest, that is not normal.",
        "Unusual smell: solvent, burnt plastic, rotten eggs, or a sweet chemical smell.",
        "Noise: hissing, crackling or clicking inside the case.",
        "Marks: leaking, sticky liquid, a melted or blackened connector, a cracked case.",
        "Charging never stops: the charger stays red for a very long time, or the battery does not cool down after charging."
      ]},
      { type: "h2", text: "What to do straight away" },
      { type: "list", items: [
        "Stop using the bike and unplug the charger. Do not ride home with a swollen battery.",
        "Do not press the case to see if it is soft. Do not open it, do not puncture it, do not clamp it.",
        "Remove the battery from the bike if you can do so without forcing. If not, leave the bike away from everything.",
        "Put it away from furniture, curtains and anything that burns. Best: outdoors, in the shade, on concrete or stone, not on wood or dry grass.",
        "Do not charge it again. Do not put it back on the bike to discharge it either.",
        "Watch it from a distance for a few hours. If it swells more, heats up or smokes, move away and call the fire service."
      ]},
      { type: "warning", text: "Never store a swollen battery in your home, an attached garage, a cellar or a car boot. Do not throw it in water and do not put it in the bin: it can catch fire later." },
      { type: "h2", text: "Should you call the fire service?" },
      { type: "p", text: "Yes, without hesitating, if the battery smokes, hisses, throws sparks, turns black, or if a fire has started. Move people and pets away, close the door of the room and call 112." },
      { type: "warning", text: "Do not try to put out a burning lithium battery on your own with a bucket of water or a powder extinguisher. A battery fire can start again several hours later. Let the firefighters handle it, and tell them it is an e-bike battery." },
      { type: "p", text: "If the battery is only swollen, with no smoke and no heat, there is no immediate danger. Still, get rid of it quickly (see below)." },
      { type: "h2", text: "How to dispose of it safely" },
      { type: "list", items: [
        "Today or tomorrow, not \"at the weekend\". The longer a swollen battery stays in your home, the higher the risk.",
        "Recycling centre: most accept e-bike batteries. Call before to confirm.",
        "E-bike dealer or repair shop: many take batteries back, even from another brand.",
        "Warranty: if the battery is less than two years old and you did nothing unusual, contact the seller. Do not post it: report it first.",
        "Transport: lay it flat in a non-flammable container, away from passengers. Best is to carry it yourself, without shaking it.",
        "Do not drop it in the supermarket battery bin or the recycling bin: it is too big for those channels."
      ]},
      { type: "h2", text: "Why does a battery swell?" },
      { type: "p", text: "A battery swells when its cells produce gas inside the sealed case. The gas cannot escape, pressure rises and the plastic deforms." },
      { type: "list", items: [
        "Overheating: charging in very hot weather, a mismatched charger, a battery left in direct sunlight.",
        "Deep discharge: a battery left at 0% for months, or a faulty BMS.",
        "Damaged cell: a fall, a shock, water inside the case, or a factory defect.",
        "Ageing: at the end of its life, some cells fail and swell."
      ]},
      { type: "p", text: "There is no home repair. A swollen battery never returns to normal: have it replaced by a professional." },
      { type: "tip", text: "A swollen battery is dangerous, but a battery that stays at 100% or below 10% for days wears out much faster. Track your SoH in BatLife to see wear coming before it gets that far." },
      { type: "h2", text: "How to stop it happening again" },
      { type: "list", items: [
        "Charge with the original charger, on a non-flammable surface, with the charger uncovered.",
        "Never charge a cold battery or one below 0 °C: wait until it returns to room temperature.",
        "Do not leave the battery at 100% for weeks: for long storage, keep it around 45%.",
        "After a fall or a crash, check the case, the contacts and the mount before charging again.",
        "Avoid unbranded chargers and batteries sold very cheaply on marketplaces.",
        "Fit a smoke detector in the room where you charge, and never charge unattended on a sofa, a rug or a bed."
      ]},
      { type: "tip", text: "In good condition, your battery stays warm while charging and cools down quickly. If you doubt its health, read [how to read your battery's SoH](/understand-ebike-battery-soh) and [when to replace it](/ebike-battery-replacement-cost)." }
    ]
  },
  {
    id: "batterie-vae-ne-charge-plus",
    lang: "fr",
    slug: "batterie-vae-ne-charge-plus",
    pair: "wont-charge",
    faq: [
      { q: "Pourquoi la LED du chargeur est-elle verte dès le branchement ?", a: "Le chargeur ne voit pas la batterie. Vérifiez d'abord la prise murale et le connecteur côté batterie, bien enfoncé et sans broche tordue. Vérifiez aussi le fusible externe s'il y en a un. Si tout est bon, la batterie est peut-être bloquée par son BMS après une longue décharge." },
      { q: "Peut-on réveiller une batterie restée vide longtemps ?", a: "Parfois. Laissez le chargeur d'origine branché comme l'indique la notice, en surveillant la température. Certaines batteries repartent après quelques heures. Si rien ne se passe, ne forcez pas : un réparateur peut tester la batterie et son BMS." },
      { q: "Comment savoir si le chargeur est en cause ?", a: "Essayez un chargeur d'origine identique (même tension, même connecteur) : si la batterie charge, votre chargeur est en panne. Un réparateur peut aussi mesurer la tension de sortie du chargeur au multimètre et la comparer à l'étiquette." },
      { q: "Une batterie qui ne charge plus est-elle toujours morte ?", a: "Non. Un fusible grillé, un connecteur abîmé, un BMS bloqué ou une longue décharge se réparent parfois pour bien moins cher qu'une batterie neuve. En revanche, une batterie gonflée, très chaude ou qui sent bizarre doit être remplacée." },
    ],
    title: "Batterie de vélo électrique qui ne charge plus : causes et solutions",
    seoTitle: "Batterie VAE qui ne charge plus : causes et solutions",
    keyPoints: [
      "LED verte dès le branchement : le chargeur ne voit pas la batterie. Vérifiez prise, connecteur et fusible externe.",
      "Une batterie restée des mois à 0 % peut être bloquée par son BMS. Elle se réveille parfois avec le chargeur d'origine, sinon chez un réparateur.",
      "Batterie gonflée, très chaude ou odeur inhabituelle : arrêtez la charge et ne la remettez pas en service.",
    ],
    description: "Batterie de vélo électrique qui ne charge plus ? Les vérifications simples, comment savoir si c'est le chargeur ou la batterie, le BMS bloqué et les solutions.",
    date: "2026-12-30",
    readTime: 6,
    category: "Entretien",
    icon: "🔌",
    content: [
      { type: "p", text: "Vous branchez le chargeur et rien ne se passe : la LED reste verte, la batterie ne monte pas. C'est une panne courante. Dans beaucoup de cas, la batterie n'est pas morte : un mauvais contact, un fusible ou un BMS bloqué suffisent à tout arrêter. Voici comment chercher, dans l'ordre, sans rien démonter." },
      { type: "h2", text: "Les premiers réflexes : prise, chargeur, LED, fusible" },
      { type: "p", text: "Commencez par le plus simple. Ces vérifications prennent cinq minutes et évitent souvent un déplacement." },
      { type: "list", items: [
        "La prise murale : branchez un autre appareil dessus pour vérifier qu'elle fonctionne.",
        "Les deux raccords : chargeur bien enfoncé côté batterie, prise secteur bien branchée, câble non pincé ni abîmé.",
        "La LED du chargeur : rouge ou orange, la charge est en cours. Verte dès le branchement alors que la batterie est vide, le chargeur ne détecte pas la batterie. Regardez aussi l'écran ou les voyants de la batterie.",
        "Le connecteur de charge : broches tordues, saleté, oxydation ou jeu. Soufflez, essuyez avec un chiffon sec, et ne redressez pas les broches avec un tournevis.",
        "Le fusible : certaines batteries ont un fusible externe près de la prise de charge. Consultez la notice : s'il se remplace, remettez un fusible strictement identique (même calibre).",
        "Le bon chargeur : utilisez le chargeur d'origine, avec la même tension et le même connecteur."
      ]},
      { type: "warning", text: "N'ouvrez jamais le boîtier de la batterie, même pour vérifier un fusible interne. Ne bricolez pas le connecteur et n'utilisez pas un chargeur d'une autre tension : c'est le meilleur moyen de déclencher un feu." },
      { type: "h2", text: "Chargeur ou batterie : comment savoir qui est en cause" },
      { type: "p", text: "Deux tests simples permettent de séparer les deux." },
      { type: "list", items: [
        "Test avec un chargeur identique : un magasin ou quelqu'un qui a le même modèle peut vous prêter le sien. Si la batterie charge, c'est votre chargeur qui est en panne.",
        "Mesure au multimètre : le chargeur branché au secteur mais pas à la batterie doit délivrer la tension inscrite sur son étiquette (par exemple 42 V pour une batterie 36 V, 54,6 V pour une 48 V). Si vous ne savez pas mesurer sans risquer de toucher les broches, un réparateur le fait en quelques minutes.",
        "Tension de la batterie : si elle reste à 0 V ou très basse sur les broches de charge malgré un chargeur qui fonctionne, le BMS est probablement en sécurité ou une cellule est morte. N'ouvrez pas la batterie.",
        "Symptômes à surveiller : un chargeur qui clignote, qui chauffe fort ou qui siffle ne doit plus être utilisé."
      ]},
      { type: "tip", text: "Un chargeur se remplace facilement, à condition de reprendre la même tension, le même courant et le même connecteur. En cas de doute, montrez l'ancien chargeur au vendeur." },
      { type: "h2", text: "Batterie restée vide longtemps : le BMS bloque la charge" },
      { type: "p", text: "Le BMS, le circuit de protection de la batterie, coupe le courant quand la tension descend trop bas pour protéger les cellules. C'est fréquent après un hivernage sans recharge : le chargeur voit une batterie à 0 V, ne la reconnaît pas, et sa LED reste verte." },
      { type: "p", text: "Ce que vous pouvez essayer, sans insister :" },
      { type: "list", items: [
        "Brancher le chargeur d'origine et le laisser quelques heures, en surveillant la température. Sur certains modèles, le BMS se réveille et la charge démarre.",
        "Suivre la procédure de la notice ou de l'application du vélo : certaines marques prévoient un mode de réveil.",
        "Si la batterie reste froide, sans aucun signe de charge après plusieurs heures, débranchez et arrêtez."
      ]},
      { type: "warning", text: "Ne branchez pas la batterie sur une alimentation de laboratoire, un chargeur plus puissant ou le vélo pour forcer la charge. Une batterie trop déchargée peut chauffer ou s'enflammer. Faites-la contrôler par un professionnel." },
      { type: "p", text: "Un réparateur peut tester les cellules et le BMS, remplacer le BMS ou reconditionner la batterie. Pour comprendre ce qui se passe, lisez [comment réinitialiser le BMS d'une batterie VAE](/reinitialiser-batterie-vae) et [comment vérifier une batterie d'occasion](/verifier-batterie-vae-occasion)." },
      { type: "h2", text: "Batterie froide ou chaude : la sécurité de charge" },
      { type: "p", text: "Le BMS bloque aussi la charge pour des raisons de température." },
      { type: "list", items: [
        "Froid : sous 0 °C, une batterie Li-Ion ne doit pas être chargée. Rentrez-la et attendez une à deux heures qu'elle revienne à température ambiante.",
        "Chaleur : après une sortie par forte chaleur ou une charge rapide, laissez-la refroidir avant de rebrancher.",
        "Même à température correcte, ne chargez jamais sur un canapé, un lit ou un tapis, et ne laissez pas le chargeur couvert.",
        "Après une chute ou un accident, vérifiez le boîtier et le connecteur avant de recharger."
      ]},
      { type: "warning", text: "Chargez sur une surface non inflammable, chargeur découvert, dans une pièce avec un détecteur de fumée. Voir [comment hiverner votre batterie](/hivernage-batterie-vae) pour éviter qu'elle tombe à 0 % pendant l'hiver." },
      { type: "h2", text: "Quand ne pas insister (gonflement, odeur, chaleur)" },
      { type: "p", text: "Certains signes veulent dire stop immédiatement." },
      { type: "list", items: [
        "Boîtier gonflé, bombé ou déformé.",
        "Odeur de solvant, de plastique brûlé ou d'œuf pourri.",
        "Chaleur anormale sans charge, sifflement ou grésillement.",
        "Connecteur ou boîtier fondu, noirci ou fissuré."
      ]},
      { type: "p", text: "Dans ces cas : débranchez, ne pressez pas le boîtier, ne l'ouvrez pas, éloignez la batterie de tout ce qui brûle et déposez-la vite en déchetterie ou chez un revendeur." },
      { type: "warning", text: "Si la batterie fume, projette des étincelles ou prend feu : éloignez-vous, fermez la porte de la pièce et appelez les pompiers (18 ou 112 en France). Tous les gestes sont dans [batterie gonflée, chaude ou qui sent bizarre](/batterie-vae-gonflee-chaude-que-faire)." },
      { type: "h2", text: "Les solutions : garantie, réparateur, batterie de remplacement" },
      { type: "list", items: [
        "Garantie : si la batterie a moins de deux ans et que vous avez utilisé le chargeur d'origine, contactez le vendeur avant tout. Ne démontez rien.",
        "Réparateur : il mesure la tension, teste le chargeur et le BMS, remplace un fusible ou un connecteur. Demandez un devis avant les travaux.",
        "Remplacement : si la batterie est ancienne ou abîmée, comparez le prix d'une batterie neuve avec une réparation. Vérifiez la tension, la capacité et le connecteur : [comprendre les tensions 36, 48 et 52 V](/tension-batterie-vae-36v-48v) et [prix d'une batterie de remplacement](/prix-batterie-vae-remplacement).",
        "Le remplacement n'est pas toujours urgent : avant de dépenser, faites confirmer le diagnostic."
      ]},
      { type: "tip", text: "Une batterie qui ne charge plus n'est pas forcément usée. Après la réparation, suivez son SoH dans BatLife : vous verrez si elle a retrouvé sa capacité, et [comment lire le SoH de votre batterie](/comprendre-le-soh)." }
    ]
  },
  {
    id: "ebike-battery-wont-charge",
    lang: "en",
    slug: "ebike-battery-wont-charge",
    pair: "wont-charge",
    faq: [
      { q: "Why is the charger LED green as soon as I plug it in?", a: "The charger cannot see the battery. First check the wall socket and the battery connector (fully pushed in, no bent pin), then the external fuse if there is one. If all is fine, the battery may be locked by its BMS after a long discharge." },
      { q: "Can a battery left flat for months recover?", a: "Sometimes. Leave the original charger connected as described in the manual and watch the temperature: some batteries recover after a few hours. If nothing happens, do not force it: a repair shop can test the battery and its BMS." },
      { q: "How can I tell if the charger is at fault?", a: "Try an identical original charger (same voltage, same connector): if the battery charges, your charger is faulty. A repair shop can also measure the charger output voltage with a multimeter and compare it with the label." },
      { q: "Is a battery that won't charge always dead?", a: "No. A blown fuse, a damaged connector, a locked BMS or a deep discharge can sometimes be fixed for far less than a new battery. But a swollen battery, or one that gets very hot or smells odd, must be replaced." },
    ],
    title: "E-bike battery won't charge: causes and fixes",
    seoTitle: "E-bike battery won't charge: causes and fixes",
    keyPoints: [
      "LED green as soon as you plug in: the charger does not see the battery. Check the socket, the connector and the external fuse.",
      "A battery left at 0% for months can be locked by its BMS. It sometimes recovers with the original charger, otherwise at a repair shop.",
      "Swollen, very hot or odd smell: stop charging and do not use the battery again.",
    ],
    description: "E-bike battery won't charge? The simple checks, how to tell a charger fault from a battery fault, the locked BMS and the solutions.",
    date: "2026-12-30",
    readTime: 6,
    category: "Maintenance",
    icon: "🔌",
    content: [
      { type: "p", text: "You plug in the charger and nothing happens: the LED stays green and the battery does not charge. This is a common fault. In many cases the battery is not dead: a bad contact, a fuse or a locked BMS is enough to stop everything. Here is how to check, in order, without taking anything apart." },
      { type: "h2", text: "First checks: socket, charger, LED, fuse" },
      { type: "p", text: "Start with the simplest checks. They take five minutes and often save a trip to the shop." },
      { type: "list", items: [
        "Wall socket: plug in another device to check that it works.",
        "Both connections: charger pushed fully into the battery, mains plug firmly in, cable not pinched or damaged.",
        "Charger LED: red or orange means charging. Green as soon as you plug in while the battery is empty means the charger does not detect the battery. Also check the battery display or indicator lights.",
        "Charge connector: bent pins, dirt, oxidation or play. Blow on it, wipe it with a dry cloth, and do not bend pins back with a screwdriver.",
        "Fuse: some batteries have an external fuse near the charge port. Check the manual: if it is replaceable, fit a fuse with exactly the same rating.",
        "Right charger: use the original charger, with the same voltage and the same connector."
      ]},
      { type: "warning", text: "Never open the battery case, even to check an internal fuse. Do not tamper with the connector and do not use a charger of a different voltage: that is the easiest way to start a fire." },
      { type: "h2", text: "Charger or battery: how to find the culprit" },
      { type: "p", text: "Two simple tests tell the two apart." },
      { type: "list", items: [
        "Test with an identical charger: a shop or someone with the same model can lend you theirs. If the battery charges, your charger is faulty.",
        "Multimeter reading: the charger plugged into the mains but not into the battery should deliver the voltage printed on its label (for example 42 V for a 36 V battery, 54.6 V for a 48 V one). If you cannot measure without touching the pins, a repair shop will do it in a few minutes.",
        "Battery voltage: if it stays at 0 V or very low on the charge pins even with a working charger, the BMS is probably in protection mode or a cell is dead. Do not open the battery.",
        "Watch for these signs: a charger that blinks, gets very hot or hisses should no longer be used."
      ]},
      { type: "tip", text: "A charger is easy to replace, as long as you pick the same voltage, the same current and the same connector. If in doubt, show the old charger to your dealer." },
      { type: "h2", text: "Battery left flat for months: the BMS blocks charging" },
      { type: "p", text: "The BMS, the battery protection circuit, cuts the current when the voltage drops too low to protect the cells. This often happens after winter storage without recharging: the charger sees a 0 V battery, does not recognise it, and its LED stays green." },
      { type: "p", text: "What you can try, without forcing:" },
      { type: "list", items: [
        "Leave the original charger connected for a few hours, watching the temperature. On some models the BMS wakes up and charging starts.",
        "Follow the procedure in the manual or the bike app: some brands provide a wake-up mode.",
        "If the battery stays cold with no sign of charging after several hours, unplug it and stop."
      ]},
      { type: "warning", text: "Do not connect the battery to a lab power supply, a more powerful charger or the bike to force charging. A deeply discharged battery can overheat or catch fire. Have it checked by a professional." },
      { type: "p", text: "A repair shop can test the cells and the BMS, replace the BMS or rebuild the battery. To understand what is going on, read [how to reset an e-bike battery BMS](/reset-ebike-battery) and [how to check a used battery](/check-used-ebike-battery)." },
      { type: "h2", text: "Cold or hot battery: charging safely" },
      { type: "p", text: "The BMS also blocks charging for temperature reasons." },
      { type: "list", items: [
        "Cold: below 0 °C, a Li-Ion battery must not be charged. Bring it inside and wait one to two hours until it reaches room temperature.",
        "Heat: after a ride in hot weather or a fast charge, let it cool down before plugging in again.",
        "Even at a good temperature, never charge on a sofa, a bed or a rug, and never leave the charger covered.",
        "After a fall or an accident, check the case and the connector before charging again."
      ]},
      { type: "warning", text: "Charge on a non-flammable surface, with the charger uncovered, in a room with a smoke detector. See [how to store your battery for winter](/ebike-battery-winter-storage) to stop it dropping to 0% over winter." },
      { type: "h2", text: "When not to push it (swelling, smell, heat)" },
      { type: "p", text: "Some signs mean stop at once." },
      { type: "list", items: [
        "Swollen, bulging or deformed case.",
        "Smell of solvent, burnt plastic or rotten eggs.",
        "Unusual heat while not charging, hissing or crackling.",
        "Melted, blackened or cracked connector or case."
      ]},
      { type: "p", text: "In these cases: unplug it, do not press the case, do not open it, move the battery away from anything flammable and take it quickly to a recycling centre or a dealer." },
      { type: "warning", text: "If the battery smokes, throws sparks or catches fire: move away, close the door of the room and call the fire service (112 in Europe). All the steps are in [battery swelling, overheating or smelling odd](/ebike-battery-swollen-hot-smell)." },
      { type: "h2", text: "The solutions: warranty, repair shop, replacement battery" },
      { type: "list", items: [
        "Warranty: if the battery is less than two years old and you used the original charger, contact the seller first. Do not take anything apart.",
        "Repair shop: they measure voltage, test the charger and the BMS, replace a fuse or a connector. Ask for a quote before any work.",
        "Replacement: if the battery is old or damaged, compare the price of a new battery with a repair. Check voltage, capacity and connector: [understanding 36, 48 and 52 V batteries](/ebike-battery-voltage-36v-48v) and [replacement battery cost](/ebike-battery-replacement-cost).",
        "Replacement is not always urgent: before you spend, have the diagnosis confirmed."
      ]},
      { type: "tip", text: "A battery that won't charge is not necessarily worn out. After the repair, track its SoH in BatLife: you will see whether it has recovered its capacity, and [how to read your battery's SoH](/understand-ebike-battery-soh)." }
    ]
  },
];

// Index par slug construit une seule fois : recherche en O(1) au lieu de .find() à chaque rendu.
export const articlesBySlug = new Map(articles.map((article) => [article.slug, article]));

export default articles;