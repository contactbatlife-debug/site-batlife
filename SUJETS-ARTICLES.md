# Sujets d'articles pour le blog BatLife

**Date :** 28/12/2026
**Mise à jour :** 29/12/2026 ; sources du sujet 7 revérifiées le 30/12/2026
**Objet :** sujets nouveaux, qui complètent les 15 paires FR/EN déjà publiées (30 articles) dans `src/data/articles.js`.

- **Sujets 1 à 8** : entretien, pannes, usages (proposés le 28/12/2026).
- **Sujets 9 et 10** : orientés **achat** (proposés le 28/12/2026), pour répondre aux questions « quel vélo choisir / est-il bien / d'occasion » vues dans les groupes.
- Voir en fin de fichier les conseils pour adapter ces sujets aux questions d'achat.
- **Fusion du 28/12/2026 :** les anciens sujets 2 (autonomie par capacité) et 10 (capacité selon les trajets) sont réunis en un seul article, le **sujet 2**.
- **Mise à jour du 29/12/2026 :** ordre complet avec les sujets 9 et 10, rythme de publication, titres courts (`seoTitle`), liens internes pour chaque sujet, sources et date pour le transport, procédure pour le dossier `public/og`.

Sujets déjà couverts (à ne pas refaire) : laisser la batterie branchée, reset du BMS, batterie d'occasion, Wh/km, décharge toute seule, durée de vie, configurer BatLife, installer BatLife, calibrer, hivernage, SoH, autonomie en hiver, prix d'une batterie, tension 36/48/52 V, batterie gonflée / chaude / qui sent bizarre.

**Rythme retenu :** 1 article par semaine, en alternant FR et EN. Une paire FR/EN est donc terminée toutes les 2 semaines. Les 10 paires (20 articles) prennent 20 semaines, soit environ 5 mois.

**Ordre complet :** 1 → 5 → 2 → 3 → 9 → 10 → 8 → 4 → 6 → 7.

- Semaines 1–2 : sujet 1 — Batterie qui ne charge plus
- Semaines 3–4 : sujet 5 — Batterie de remplacement compatible
- Semaines 5–6 : sujet 2 — Autonomie et capacité
- Semaines 7–8 : sujet 3 — Chargeur rapide
- Semaines 9–10 : sujet 9 — Critères batterie pour choisir un VAE
- Semaines 11–12 : sujet 10 — Marques de batteries
- Semaines 13–14 : sujet 8 — Reconditionner une batterie
- Semaines 15–16 : sujet 4 — Batterie de trottinette
- Semaines 17–18 : sujet 6 — Batterie et forte chaleur
- Semaines 19–20 : sujet 7 — Transporter sa batterie

Les questions « panne » et « compatibilité » amènent vite du trafic. Les sujets 6 (chaleur) et 7 (vacances) sont saisonniers : si le premier article sort début janvier 2027, ils tombent fin avril et mai, juste avant l'été. Si le calendrier glisse, publier 6 et 7 avant les autres sujets restants.

Le **titre court** sert de `seoTitle` (titre d'onglet et de partage) ; le titre long reste le `h1` de l'article.

---

## 1. Batterie VAE qui ne charge plus

- **Titre FR :** Batterie de vélo électrique qui ne charge plus : causes et solutions
- **Titre EN :** E-bike battery won't charge: causes and fixes
- **Titre court (seoTitle) FR :** Batterie VAE qui ne charge plus : causes et solutions
- **Titre court (seoTitle) EN :** E-bike battery won't charge: causes and fixes
- **Slug FR (proposé) :** `batterie-vae-ne-charge-plus`
- **Slug EN (proposé) :** `ebike-battery-wont-charge`
- **Pair (proposé) :** `wont-charge`
- **Thème :** Entretien / Maintenance
- **Angle :** rassurer et guider pas à pas, sans rien démonter (sécurité d'abord).
- **Plan :**
  1. Les premiers réflexes (prise, chargeur, LED verte dès le début, fusible)
  2. Chargeur ou batterie : comment savoir qui est en cause
  3. Batterie restée vide longtemps : le BMS bloque la charge
  4. Batterie froide ou chaude : la sécurité de charge
  5. Quand ne pas insister (gonflement, odeur, chaleur)
  6. Les solutions : garantie, réparateur, batterie de remplacement
- **Liens internes conseillés :** `reinitialiser-batterie-vae`, `batterie-vae-gonflee-chaude-que-faire`, `prix-batterie-vae-remplacement`, `verifier-batterie-vae-occasion` ; plus tard `reconditionner-batterie-vae` (sujet 8).
- **Requêtes visées :** « batterie vélo électrique ne charge plus », « chargeur vélo électrique LED verte », « batterie VAE bloquée ».

## 2. Autonomie et capacité : combien de km avec 400, 500 ou 625 Wh ?

- **Titre FR :** Autonomie d'un VAE : combien de km avec 400, 500 ou 625 Wh ?
- **Titre EN :** E-bike range: how many km with 400, 500 or 625 Wh?
- **Titre court (seoTitle) FR :** Autonomie VAE : combien de km avec 400, 500 ou 625 Wh ?
- **Titre court (seoTitle) EN :** E-bike range: how many km with 400, 500 or 625 Wh?
- **Slug FR (proposé) :** `autonomie-batterie-vae-capacite-trajets`
- **Slug EN (proposé) :** `ebike-battery-range-capacity-trips`
- **Pair (proposé) :** `range-capacity-trips`
- **Thème :** Comprendre / Understanding
- **Angle :** répondre aux deux questions liées : « combien de km avec cette batterie ? » et « quelle capacité pour mes trajets ? ». Un tableau clair, la formule de calcul, puis le choix selon la distance quotidienne.
- **Plan :**
  1. Ordres de grandeur : tableau par capacité (400, 500, 625 Wh)
  2. Ce qui change tout : poids, assistance, relief, pneus, vent
  3. La formule simple : capacité ÷ consommation en Wh/km (moyenne 15 Wh/km)
  4. Mesurer sa consommation réelle avec BatLife
  5. Partir de son trajet : 10, 20, 30, 50 km par jour
  6. Ajouter une marge : froid, vent, relief, poids, dénivelé
  7. Recharger au travail ou rentrer avec la même batterie ? Vélo cargo et longue distance : deux batteries ou une grosse ?
  8. Conclusion : tableau « trajet → capacité conseillée »
- **Liens internes conseillés :** `consommation-batterie-vae-wh-km`, `autonomie-vae-hiver`, `duree-vie-batterie-vae`, `tension-batterie-vae-36v-48v` ; plus tard `quel-velo-electrique-choisir-criteres-batterie` (sujet 9).
- **Requêtes visées :** « autonomie batterie vélo électrique 500wh », « combien de km avec un vélo électrique », « quelle batterie pour vélo électrique », « 400 ou 500wh vélo électrique », « capacité batterie VAE distance », « batterie vélo électrique pour aller au travail ».

## 3. Chargeur rapide et temps de charge

- **Titre FR :** Chargeur rapide pour batterie VAE : 2 A, 4 A ou 6 A, que choisir ?
- **Titre EN :** Fast chargers for e-bike batteries: 2 A, 4 A or 6 A?
- **Titre court (seoTitle) FR :** Chargeur rapide VAE : 2 A, 4 A ou 6 A, que choisir ?
- **Titre court (seoTitle) EN :** Fast chargers for e-bike batteries: 2 A, 4 A or 6 A?
- **Slug FR (proposé) :** `chargeur-rapide-batterie-vae`
- **Slug EN (proposé) :** `fast-charger-ebike-battery`
- **Pair (proposé) :** `fast-charger`
- **Thème :** Entretien / Maintenance
- **Angle :** expliquer le courant et le temps de charge, et dire clairement quand c'est risqué.
- **Plan :**
  1. Ce que veulent dire 2 A, 4 A, 6 A (temps de charge concret)
  2. Ce que la batterie accepte (cellules, BMS, capacité)
  3. Chargeur d'origine ou universel, connecteur
  4. Les bons réflexes : jamais dans le froid, surveillance, surface non inflammable
  5. Les erreurs à éviter
- **Liens internes conseillés :** `tension-batterie-vae-36v-48v`, `laisser-batterie-vae-branchee`, `batterie-vae-gonflee-chaude-que-faire` ; plus tard `batterie-vae-forte-chaleur` (sujet 6).
- **Requêtes visées :** « chargeur rapide vélo électrique », « chargeur 4A batterie VAE », « temps de charge batterie VAE ».

## 4. Batterie de trottinette électrique

- **Titre FR :** Batterie de trottinette électrique : entretien, durée de vie et erreurs à éviter
- **Titre EN :** Electric scooter battery: care, lifespan and mistakes to avoid
- **Titre court (seoTitle) FR :** Batterie de trottinette : entretien et durée de vie
- **Titre court (seoTitle) EN :** Electric scooter battery: care and lifespan
- **Slug FR (proposé) :** `batterie-trottinette-electrique-entretien`
- **Slug EN (proposé) :** `electric-scooter-battery-care`
- **Pair (proposé) :** `scooter-battery`
- **Thème :** Entretien / Maintenance
- **Angle :** ouvrir le blog au public trottinette, mal couvert aujourd'hui.
- **Plan :**
  1. Différences avec un VAE (capacité, chocs, chaleur)
  2. Combien de temps dure une batterie de trottinette
  3. Les erreurs classiques (stockage à 0 %, gonflage des pneus, vitesse max)
  4. Hivernage et forte chaleur
  5. Suivre sa batterie de trottinette dans BatLife
- **Liens internes conseillés :** `hivernage-batterie-vae`, `comprendre-le-soh`, `duree-vie-batterie-vae`, `installer-batlife-iphone-android` ; plus tard `batterie-vae-forte-chaleur` (sujet 6).
- **Requêtes visées :** « batterie trottinette électrique durée de vie », « entretien batterie trottinette », « batterie trottinette ne tient plus ».

## 5. Choisir une batterie de remplacement compatible

- **Titre FR :** Remplacer la batterie de son VAE : tension, connecteur et chargeur à vérifier
- **Titre EN :** Replacing your e-bike battery: voltage, connector and charger check
- **Titre court (seoTitle) FR :** Batterie VAE compatible : tension, connecteur, chargeur
- **Titre court (seoTitle) EN :** E-bike battery replacement: voltage, connector, charger
- **Slug FR (proposé) :** `remplacer-batterie-vae-compatible`
- **Slug EN (proposé) :** `replace-ebike-battery-compatible`
- **Pair (proposé) :** `battery-compatibility`
- **Thème :** Comprendre / Understanding
- **Angle :** complète l'article sur le prix : ici, on apprend à choisir la bonne batterie sans se tromper.
- **Plan :**
  1. Relever les infos sur l'ancienne batterie (tension, Ah, connecteur, marque)
  2. Les règles de compatibilité : tension identique, connecteur, logement, chargeur
  3. Batterie d'origine, générique ou reconditionnée
  4. Les erreurs interdites (tension supérieure, bricolage du connecteur)
  5. Vérifier le niveau à la réception (et après quelques semaines)
- **Liens internes conseillés :** `prix-batterie-vae-remplacement`, `tension-batterie-vae-36v-48v`, `verifier-batterie-vae-occasion` ; plus tard `reconditionner-batterie-vae` (sujet 8) et `marques-batteries-vae-reparation-remplacement` (sujet 10).
- **Requêtes visées :** « changer batterie vélo électrique », « batterie VAE compatible », « batterie de remplacement 36V 48V ».

## 6. Batterie VAE et forte chaleur

- **Titre FR :** Batterie de vélo électrique et forte chaleur : rouler, stocker, recharger
- **Titre EN :** E-bike battery in hot weather: riding, storing, charging
- **Titre court (seoTitle) FR :** Batterie VAE et forte chaleur : rouler, stocker, recharger
- **Titre court (seoTitle) EN :** E-bike battery in hot weather: care and charging
- **Slug FR (proposé) :** `batterie-vae-forte-chaleur`
- **Slug EN (proposé) :** `ebike-battery-hot-weather`
- **Pair (proposé) :** `hot-weather`
- **Thème :** Entretien / Maintenance
- **Angle :** article de saison (printemps/été), différent de l'article sécurité (batterie gonflée ou qui chauffe anormalement).
- **Plan :**
  1. Pourquoi la chaleur use une batterie
  2. Rouler par 30-35 °C : ce qui reste raisonnable
  3. Stocker : garage, voiture, cave
  4. Recharger : jamais une batterie encore chaude
  5. Surveiller la température avec BatLife
- **Liens internes conseillés :** `batterie-vae-gonflee-chaude-que-faire`, `hivernage-batterie-vae`, `comprendre-le-soh` ; plus tard `transporter-batterie-vae-train-avion` (sujet 7).
- **Requêtes visées :** « batterie vélo électrique chaleur », « stocker batterie VAE au chaud », « recharger batterie VAE quand il fait chaud ».

## 7. Transporter sa batterie VAE

- **Titre FR :** Peut-on transporter une batterie de vélo électrique en train, en avion ou en voiture ?
- **Titre EN :** Can you take an e-bike battery on a train, plane or car?
- **Titre court (seoTitle) FR :** Transporter une batterie VAE : train, avion, voiture
- **Titre court (seoTitle) EN :** E-bike battery on a train, plane or car?
- **Slug FR (proposé) :** `transporter-batterie-vae-train-avion`
- **Slug EN (proposé) :** `transport-ebike-battery-train-plane`
- **Pair (proposé) :** `transport`
- **Thème :** Comprendre / Understanding
- **Angle :** question pratique très recherchée pour les vacances et les déplacements.
- **Plan :**
  1. La règle du Wh (la capacité compte plus que le poids)
  2. En train : règles SNCF, TER et Eurostar (recharge interdite, housse, règles selon la région)
  3. En avion : la limite en Wh et la règle de la compagnie (batterie de VAE souvent interdite)
  4. En voiture : où et à quelle température (lien chaleur)
  5. Le bon réflexe : batterie à 30-60 % pour le voyage (recommandation, pas obligation)
- **Sources et date (vérifiées le 29/12/2026) :**
  - **Avion :** seuils IATA/FAA : jusqu'à 100 Wh autorisé en cabine, 100 à 160 Wh avec l'accord de la compagnie (2 batteries de rechange maximum, en cabine), plus de 160 Wh interdit. Une batterie de VAE (souvent 400 à 750 Wh) dépasse 160 Wh. Air France interdit le VAE avec sa batterie et la batterie même retirée. easyJet interdit les véhicules motorisés personnels, dont les vélos électriques (« strictly prohibited »). Ryanair n'accepte pas les batteries de plus de 100 Wh, en cabine ni en soute. Sources : https://www.iata.org/batteries ; https://www.faa.gov/hazmat/packsafe/resources/airline-passengers-batteries ; https://wwws.airfrance.fr/information/bagages/popin_produits-interdits-et-reglementes/produits-interdits-et-reglementes-8 ; https://wwws.airfrance.fr/information/bagages/popin_produits-interdits-et-reglementes/produits-interdits-et-reglementes-3 ; https://www.easyjet.com/en/help-centre/baggage/dangerous-goods ; https://help.ryanair.com/hc/en-gb/articles/12890774807569-What-items-are-permitted-on-board
  - **Train :** SNCF Voyageurs (page mise à jour le 09/11/2026) : la recharge des batteries d'engins motorisés est interdite à bord, même batterie séparée (150 € d'amende sur TGV INOUI). Un vélo non démonté demande une place vélo ; un vélo plié ou démonté sous housse 90 × 130 × 50 cm voyage comme bagage. Depuis le 13/12/2026, les vélos de plus de 185 cm, les pneus de plus de 6 cm, les fatbikes, les vélos à plus de 2 roues, les gyropodes et les hoverboards sont interdits sur TGV INOUI et Intercités. Eurostar accepte le vélo pliant électrique de moins de 85 cm sous housse, mais interdit les batteries de VAE transportées séparément. La SNCF ne précise pas clairement le cas d'une batterie détachée seule : à confirmer. La règle de retrait de la batterie selon la région n'est confirmée par aucune page TER consultée : ne pas l'affirmer. Page TER Centre-Val de Loire (réseau Rémi) vérifiée le 30/12/2026 : la recharge de la batterie du vélo ou de la trottinette est interdite à bord ; la page ne demande pas de retirer la batterie. Sources : https://www.sncf-voyageurs.com/fr/voyagez-avec-nous/train-et-velo/votre-velo-a-bord ; https://www.sncf-voyageurs.com/fr/voyagez-avec-nous/en-france/tgv-inoui/vos-bagages-et-consignes ; https://www.service-public.gouv.fr/particuliers/actualites/A19110 ; https://www.eurostar.com/fr-fr/voyage/preparez-votre-voyage/bagages/velos ; https://www.ter.sncf.com/centre-val-de-loire/services-contacts/voyager-avec-velo/reservation-velo
  - **Voiture :** l'ADR (édition 2025 applicable au 29/12/2026 ; édition 2027 à partir du 01/01/2027) ne s'applique pas au transport par un particulier de marchandises emballées pour la vente au détail, pour son usage personnel ou de loisir (1.1.3.1 a) i)). Pour une batterie usagée sans emballage d'origine, aucune exemption spécifique n'est claire : rester prudent. Le code de la route (art. R312-19) impose de sécuriser le chargement. Aucun taux de charge ni température maximale ne sont imposés par la loi ; recommandations : batterie à 30–60 % (Bosch), à moitié (INRS), dans l'habitacle à l'abri du soleil, bornes protégées, batterie calée ; ne pas la laisser dans une voiture chaude. Sources : https://unece.org/sites/default/files/2025-01/2412006_F_ECE_TRANS_352_Vol.I_WEB.pdf ; https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042266036 ; https://www.bosch-ebike.com/en/service/battery-safety ; https://www.inrs.fr/dam/inrs/CataloguePapier/ED/TI-ED-6476.pdf
  - **Compagnies revérifiées le 30/12/2026 :** easyJet et Ryanair sont sourcées ci-dessus. Transavia et Lufthansa ont été retirées : leurs pages n'ont pas pu être consultées (accès bloqué).
  - **À revérifier avant publication :** les règles IATA et compagnies changent au 1er janvier ; l'ADR 2027 entre en vigueur le 01/01/2027 ; vérifier la page TER de chaque région et la compagnie aérienne.
- **Liens internes conseillés :** `batterie-vae-forte-chaleur` (sujet 6), `hivernage-batterie-vae`, `batterie-vae-gonflee-chaude-que-faire`.
- **Requêtes visées :** « batterie vélo électrique en avion », « vélo électrique en train batterie », « transporter batterie VAE ».

## 8. Reconditionner une batterie VAE

- **Titre FR :** Reconditionner une batterie de vélo électrique : est-ce rentable et sans risque ?
- **Titre EN :** Reconditioning an e-bike battery: worth it and safe?
- **Titre court (seoTitle) FR :** Reconditionner une batterie VAE : rentable et sans risque ?
- **Titre court (seoTitle) EN :** Reconditioning an e-bike battery: worth it and safe?
- **Slug FR (proposé) :** `reconditionner-batterie-vae`
- **Slug EN (proposé) :** `recondition-ebike-battery`
- **Pair (proposé) :** `recondition`
- **Thème :** Comprendre / Understanding
- **Angle :** complète « batterie d'occasion » et « prix » avec le reconditionnement.
- **Plan :**
  1. Ce que veut dire reconditionner (changer les cellules, garder le boîtier)
  2. Prix et économies par rapport à une batterie neuve
  3. Les risques : soudure de cellules, BMS, garantie
  4. Questions à poser au reconditionneur
  5. Comment vérifier la batterie une fois récupérée
- **Liens internes conseillés :** `prix-batterie-vae-remplacement`, `verifier-batterie-vae-occasion`, `duree-vie-batterie-vae`, `remplacer-batterie-vae-compatible` (sujet 5), `marques-batteries-vae-reparation-remplacement` (sujet 10).
- **Requêtes visées :** « reconditionner batterie vélo électrique », « batterie VAE reconditionnée prix », « réparer batterie vélo électrique ».

---

# Sujets orientés achat

## 9. Les critères batterie pour choisir un VAE

- **Titre FR :** Quel vélo électrique choisir ? Les 6 critères batterie à vérifier avant d'acheter
- **Titre EN :** How to choose an e-bike: 6 battery criteria to check before buying
- **Titre court (seoTitle) FR :** Quel vélo électrique choisir ? 6 critères batterie
- **Titre court (seoTitle) EN :** How to choose an e-bike: 6 battery checks
- **Slug FR (proposé) :** `quel-velo-electrique-choisir-criteres-batterie`
- **Slug EN (proposé) :** `choose-ebike-battery-criteria`
- **Pair (proposé) :** `buying-battery-criteria`
- **Thème :** Comprendre / Understanding
- **Angle :** répondre aux questions « quel vélo choisir ? » et « est-ce que ce vélo est bien ? » en se concentrant sur la batterie, le point le plus cher à remplacer.
- **Plan :**
  1. La capacité (Wh) et l'autonomie réelle : ne pas se fier au chiffre du vendeur
  2. Batterie amovible ou intégrée : ce que ça change au quotidien
  3. Marque, pièces détachées et réparabilité (lien vers le sujet 10)
  4. La garantie de la batterie : durée et conditions
  5. Le chargeur fourni : d'origine, adapté, temps de charge
  6. Les questions à poser au vendeur (test de batterie, DoC / rapport SoH)
- **Liens internes conseillés :** `verifier-batterie-vae-occasion`, `duree-vie-batterie-vae`, `tension-batterie-vae-36v-48v`, `consommation-batterie-vae-wh-km`, `prix-batterie-vae-remplacement` ; plus tard `autonomie-batterie-vae-capacite-trajets` (sujet 2) et `marques-batteries-vae-reparation-remplacement` (sujet 10).
- **Requêtes visées :** « quel vélo électrique choisir », « critères achat VAE », « vélo électrique batterie laquelle choisir », « garantie batterie vélo électrique ».

## 10. Marques de batteries : lesquelles se réparent ou se remplacent ?

- **Titre FR :** Batteries Bosch, Shimano, Yamaha, Bafang : lesquelles se réparent ou se remplacent ?
- **Titre EN :** Bosch, Shimano, Yamaha, Bafang batteries: which can be repaired or replaced?
- **Titre court (seoTitle) FR :** Batteries Bosch, Shimano, Yamaha : réparation ou remplacement ?
- **Titre court (seoTitle) EN :** Bosch, Shimano, Yamaha batteries: repair or replace?
- **Slug FR (proposé) :** `marques-batteries-vae-reparation-remplacement`
- **Slug EN (proposé) :** `ebike-battery-brands-repairable`
- **Pair (proposé) :** `battery-brands`
- **Thème :** Comprendre / Understanding
- **Angle :** aider à acheter un vélo que l'on pourra entretenir : batterie propriétaire ou standard, pièces et réparateurs disponibles. Complète « prix » et « reconditionner » (sujet 8) sans les répéter.
- **Plan :**
  1. Batterie propriétaire ou batterie standard (cellules 21700, boîtier générique)
  2. Grandes marques de systèmes (Bosch, Shimano, Yamaha, Brose) : ce qu'il faut savoir sur les pièces et la réparation
  3. Bafang et moteurs sur moyeu : batteries plus faciles à remplacer
  4. Reconditionnement possible ou non : ce qu'il faut demander avant d'acheter
  5. Combien de temps une marque garde-t-elle ses batteries en pièces ?
  6. Questions à poser au vendeur ou au magasin
- **Liens internes conseillés :** `prix-batterie-vae-remplacement`, `verifier-batterie-vae-occasion`, `duree-vie-batterie-vae`, `remplacer-batterie-vae-compatible` (sujet 5) ; plus tard `reconditionner-batterie-vae` (sujet 8).
- **Requêtes visées :** « batterie Bosch vélo électrique réparation », « batterie Shimano Steps reconditionnement », « batterie Yamaha VAE pièce détachée », « marque batterie vélo électrique fiable ».

---

## Conseils pour les sujets achat (9 et 10)

- Ces sujets servent à répondre aux questions vues dans les groupes et subreddits : « quel vélo choisir ? », « est-ce que ce vélo est bien ? », « vélo d'occasion : que vérifier ? ».
- Réponse type sans lien : donner 2 ou 3 critères batterie, puis renvoyer vers l'article quand c'est pertinent.
- Articles existants à citer en lien interne : `verifier-batterie-vae-occasion`, `duree-vie-batterie-vae`, `tension-batterie-vae-36v-48v`, `consommation-batterie-vae-wh-km`, `prix-batterie-vae-remplacement`.

---

## Images et dossier `public/og`

Le dossier `public/og` et son sous-dossier `public/og/card` sont surveillés par Windows (tâche planifiée `BatLife-OgWatch`) et protégés contre l'écriture. Pour ajouter une image ou refaire les cartes :

1. Retirer le refus d'écriture avec `icacls`, en administrateur si Windows le demande :
   - `icacls "public\og" /remove:d *S-1-1-0`
   - `icacls "public\og\card" /remove:d *S-1-1-0`
   - pour un fichier existant : `icacls "public\og\<pair>.jpg" /remove:d *S-1-1-0` (et `public\og\card\<pair>.webp` pour la carte).
2. Déposer l'image JPG 1200×630 sous `public/og/<pair>.jpg`.
3. Générer les cartes WebP : `node scripts/make-cards.mjs`. Le script relit toutes les images de `public/og` et réécrit toutes les cartes de `public/og/card` : retirer donc le refus sur toutes les cartes existantes avant de le lancer.
4. Relancer la surveillance en administrateur : `powershell.exe -NoProfile -ExecutionPolicy Bypass -File scripts/og-watch-setup.ps1`.

Après l'étape 4, les images sont de nouveau protégées et les nouvelles sont surveillées.

## Rappels pour chaque article

- Créer la paire FR + EN avec le **même `pair`** (balises `hreflang`, bouton de langue, image `/og/<pair>.jpg`).
- Champs à remplir dans `src/data/articles.js` : `id`, `lang`, `slug`, `pair`, `title`, `seoTitle`, `keyPoints` (3), `description`, `date`, `readTime`, `category`, `icon`, `faq` (2 à 4 questions), `content`.
- Blocs autorisés dans `content` : `p`, `h2`, `list`, `tip`, `warning`, `video`, `instagram`. Liens internes : `[texte](/slug)`.
- Ajouter le sujet et son texte de bouton dans `CTA_BY_PAIR` (`src/pages/Article.jsx`).
- Ajouter le voisin dans `RELATED_PAIRS` (`src/data/guide.js`) et le texte alternatif dans `src/data/imageAlts.js`.
- Image de partage 1200×630 : voir la procédure « Images et dossier `public/og` » ci-dessus.
- Lancer `npm run build` : sitemap, RSS, `hreflang` et pré-rendu se mettent à jour.
