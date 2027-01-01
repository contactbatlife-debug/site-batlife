# Compte rendu : Blog BatLife

**Adresse :** blog.batlife.app
**Mise à jour :** décembre 2026
**Objet :** faire connaître l'application BatLife et attirer un trafic organique durable, sans publicité payante.

> Version corrigée le 15/12/2026. Les chiffres et les faits ont été vérifiés dans le code, dans les pages générées par le build, et sur le site en ligne.
>
> Mise à jour du 16/12/2026 : 14 paires d'articles (28 pages), FAQ avec données structurées, image de partage par article, CTA adapté au sujet, accessibilité Lighthouse à 100, sélecteur de langue FR/EN sur l'accueil synchronisé avec le blog.
>
> Mise à jour du 19/12/2026 : images de couverture affichées dans les articles et sur les cartes, filigrane retiré des 14 images, sommaire cliquable dans les articles longs, signature de l'auteur en fin d'article, accueil qui montre les 3 derniers articles dans la langue du visiteur avec un lien vers l'autre langue, page « Guide complet » (`/guide`), page « À propos » (`/a-propos`), liens « Pour aller plus loin » en fin d'article, menu et pied de page en anglais sur les pages anglaises, texte alternatif sur toutes les images.
>
> Mise à jour du 22/12/2026 : 15 paires d'articles (30 pages), encadré « À retenir » en 3 points sur chaque article, cartes en WebP léger (600 × 315), article sécurité « batterie gonflée, chaude ou qui sent bizarre » FR/EN et section « 5. Sécurité » dans `/guide`.
>
> Mise à jour du 27/12/2026 : déploiement automatique sur Cloudflare Pages par GitHub Actions à chaque push sur `main` ; demandes d'indexation des 18 adresses anglaises faites dans Search Console ; nouveau logo préparé en local (mise en ligne prévue le 31/12/2026 avec les cartes de vœux).
>
> Mise à jour du 29/12/2026 (en local) : nouvel accueil du blog = liste des articles, avec le bloc « BatLife en bref » / « BatLife in brief », un bouton vers batlife.app et la carte de vœux, en FR sur `/` et en EN sur `/en/articles` ; une seule liste par langue et redirection de `/articles` vers `/` ; nettoyage du code de langue et du SEO. Mise en ligne prévue le 31/12/2026 avec le logo et les cartes de vœux.
>
> Mise à jour du 30/12/2026 (en local, pas publié) : 16 paires d'articles (32 articles). Nouvel article du sujet 1 : « Batterie de vélo électrique qui ne charge plus : causes et solutions » en FR et EN. Image de vœux 2027 corrigée. Sources du sujet 7 (transporter sa batterie) revérifiées pour l'avion et le train. Le tout est commité et poussé sur la branche `brouillon`, sans déploiement. Mise en ligne prévue le 31/12/2026.
>
> Mise à jour du 31/12/2026 (publié le même jour) : les vidéos YouTube de présentation de BatLife (34 s) sont intégrées sur l'accueil, dans le bloc « BatLife en bref » / « BatLife in brief » : version française sur `/`, version anglaise sur `/en/articles`, les deux en cadre vertical 9:16 (les deux vidéos sont au format Short). Documentation mise à jour.
>
> Mise à jour du 01/01/2027 : données structurées `VideoObject` pour les deux vidéos de présentation de l'accueil, dans le HTML pré-rendu de `/` et de `/en/articles` (dans le même bloc JSON-LD que `Blog`, avec `@graph`). Même jour : paramètres UTM sur les liens de partage et report du canal d'arrivée dans `utm_content` des liens vers l'appli.

# 1. Stack technique

- **Framework :** React + Vite
- **Génération :** pré-rendu statique (SSG) par un script maison, `prerender.mjs`
- **Hébergement :** Cloudflare Pages, avec déploiement automatique par GitHub Actions à chaque push sur `main`
- **Style :** Tailwind CSS (mode sombre natif, animations fade-up)
- **Coût :** 0 €

# 2. Optimisations SEO réalisées

- **URLs courtes :** le préfixe `/blog/` a été supprimé. Les articles sont servis à la racine (exemple : `/duree-vie-batterie-vae`).
- **Redirections 301 :** fichier `_redirects` dans `public/`. Deux règles : `/blog/*  /:splat  301` (vérifiée en ligne) et `/articles  /  301` (nouvelle liste unique en FR ; en local, à vérifier en ligne après la mise en ligne). Dans l'application, `/articles` renvoie aussi vers `/` et un ancien lien `/articles?lang=en` mène à `/en/articles`.
- **Métadonnées dynamiques :** chaque page pré-rendue contient son propre `<title>`, sa description, sa balise `canonical` et ses données structurées JSON-LD : `Article` sur chaque article, `FAQPage` en plus quand l'article a des questions fréquentes, et `Blog` avec les 16 sujets de la langue sur chaque accueil (`/` en FR, `/en/articles` en EN), plus `VideoObject` pour la vidéo de présentation de l'accueil (les deux nœuds sont dans un `@graph`).
- **Images de partage et de couverture :** une image 1200×630 par sujet dans `public/og/` (16 JPEG), reprise dans `og:image` et le JSON-LD. Les cartes utilisent en plus une version WebP légère 600×315 dans `public/og/card/` (16 images, environ 62 Ko au total), générée par `scripts/make-cards.mjs`. Le chemin est déduit du champ `pair` de l'article (`/og/<pair>.jpg`). La même image s'affiche désormais **dans la page** : en tête de chaque article et sur les cartes de l'accueil, de la liste et des articles liés. Le filigrane « I am Sorry !!!!! » qui se trouvait dans le coin bas gauche des 14 images a été retiré (zone x 0-165, y 572-626 remplie par interpolation verticale du fond ; format 1200×630 conservé).
- **CSS intégré :** au build, la feuille de style est insérée dans le HTML ; plus de fichier CSS qui bloque l'affichage.
- **Fichiers automatiques :** `sitemap.xml` (38 URL : accueils `/` et `/en/articles`, `/guide` et `/en/guide`, `/a-propos` et `/en/about`, et 32 articles), `rss.xml` (16 articles FR) et `rss-en.xml` (16 articles EN) sont générés à chaque build depuis `src/data/articles.js`.
- **Search Console :** le sitemap soumis le 27/12/2026 comptait 37 URL, et les demandes d'indexation ont été faites pour les 18 adresses anglaises (15 articles et `/en/articles`, `/en/guide`, `/en/about`). Après la mise en ligne du nouvel accueil, renvoyer le sitemap (38 URL, sans `/articles`) et demander l'indexation de `/` et `/en/articles`.
- **Bilingue :** balises `hreflang` en place sur les **16 paires** d'articles (32 pages), soit 3 balises par page (`fr`, `en`, `x-default`). Vérifié sur le build : 3 balises sur chaque article, aucune page sans paire.
- **Page 404 :** vérifié en ligne, une URL inexistante renvoie un vrai code 404 avec la page « Page introuvable » (pas une page vide en 200).

# 3. Fonctionnalités de l'interface

- **Recherche et filtres :** recherche en temps réel et filtre par **thème**. Il n'y a plus de filtre de langue dans la liste : chaque accueil n'affiche qu'une seule langue (FR sur `/`, EN sur `/en/articles`). La recherche et le thème sont remis à zéro quand on change de langue.
- **Textes qui suivent la langue :** les deux accueils, la barre de menu et le pied de page existent en français et en anglais. Sur `/en/articles`, le titre, le sous-titre, le champ de recherche, les libellés, le compteur d'articles et le message « aucun résultat » sont en anglais. De même, les dates, « Lire / Read », « min de lecture / min read », le partage et « À lire aussi » suivent la langue de l'article.
- **Confort de lecture :** barre de progression en haut de page, estimation du temps de lecture, texte à 15 px sur mobile et 16 px sur ordinateur.
- **Sommaire :** dans tout article qui a au moins 3 titres de section (`h2`), un encadré « Sommaire » cliquable (ou « Contents » en anglais) s'affiche avant le texte. Chaque entrée mène à son titre (ancres `#section-…`). Il est construit automatiquement à partir des titres : rien à saisir dans l'article.
- **Signature :** chaque article se termine par « Écrit par Marc P., créateur de BatLife. » (en anglais : « Written by Marc P., creator of BatLife. »).
- **Pages « Guide complet » et « À propos » :** `/guide` range les 16 sujets dans l'ordre de lecture (comprendre, entretenir, acheter, utiliser l'app, sécurité) ; `/a-propos` présente l'auteur, ce que le blog n'est pas, la gratuité et l'adresse de contact. Les deux pages existent en FR et en EN, avec le bouton 🌐 du menu (la langue suit l'adresse : `/guide` ou `/en/guide`, `/a-propos` ou `/en/about`).
- **Liens entre articles :** un encadré « Pour aller plus loin » (ou « Go further ») en fin de texte, avant la FAQ, donne 3 liens vers les sujets voisins, dans la langue de l'article. Choix des voisins dans `src/data/guide.js` (`RELATED_PAIRS`).
- **Texte alternatif des images :** une phrase par sujet et par langue dans `src/data/imageAlts.js`, utilisée en tête d'article et sur les cartes. Les lecteurs d'écran et Google Images disposent donc d'une description.
- **Menu et pied de page sur les pages anglaises :** la langue du menu, du bouton « Ouvrir l'app » / « Open app » et du pied de page suit celle de l'article affiché ou de l'adresse (`src/App.jsx`, `viewLang`). Un article anglais est en anglais de haut en bas.
- **Partage :** boutons LinkedIn, copie du lien et partage natif mobile (Web Share API). Chaque lien partagé porte des paramètres UTM : `utm_source=linkedin` (LinkedIn), `utm_source=copy` (copie du lien) ou `utm_source=share` (partage natif), `utm_medium=social` et `utm_campaign=article_<slug>`. Si un visiteur arrive avec un `utm_source` dans l'adresse, ce canal est reporté dans `utm_content` sur les liens vers batlife.app (voir section 6).
- **Composants riches :** encadrés « Astuce » (vert) et « Attention » (orange), intégration YouTube via `VideoEmbed`, intégration Instagram via un bloc `{ type: "instagram" }`. Le script Instagram ne se charge que sur les pages qui en contiennent un ; un titre (« Publication Instagram » / « Instagram post ») est ajouté au cadre après son chargement. La vidéo YouTube de présentation de BatLife est intégrée sur l'accueil (voir « Accueil FR et EN »). Le cadre YouTube se charge en différé (`loading="lazy"`). Cadre 16:9 par défaut ; l'option `vertical` donne un cadre 9:16 (format Short), limité à 280 px de large. Les deux vidéos de l'accueil utilisent `vertical`.
- **Questions fréquentes :** 2 à 4 questions/réponses par article, affichées en fin d'article sous « Questions fréquentes » (titres `h3`), et déclarées en `FAQPage` pour Google.
- **Appel à l'action :** bouton « Découvrir BatLife » en fin d'article, dont le texte s'adapte au thème (calibration, SoH, hivernage, prix…) et qui renvoie aussi vers le guide d'installation.
- **Liens internes :** blocs « Lire aussi » choisis par thème et par langue en priorité, plus des liens dans le corps du texte avec la syntaxe `[texte](/slug)`.
- **Accessibilité :** contrastes vérifiés (seuil 4,5:1), hiérarchie des titres correcte, lien clavier « Aller au contenu / Skip to content ». Lighthouse accessibilité : 100/100 sur l'accueil, la liste, les articles et les tutoriels Instagram.
- **Accueil FR et EN :** l'accueil est la liste des articles. `/` affiche les 16 articles FR et `/en/articles` les 16 articles EN. Les deux pages ont la même mise en page : bloc « BatLife en bref » / « BatLife in brief », vidéo YouTube de présentation (34 s : version française sur `/` et version anglaise sur `/en/articles`, les deux en cadre vertical 9:16), bouton « Ouvrir batlife.app » / « Open batlife.app », carte de vœux 2027 (affichée jusqu'au 31/01/2027 inclus), recherche, filtre par thème et cartes d'articles. Il n'y a qu'une seule liste par langue : l'ancienne page `/articles` redirige vers `/`.
- **Sélecteur de langue :** bouton « 🌐 EN / 🌐 FR » dans le menu de l'accueil, du guide et de la page À propos. Il mène à l'adresse de l'autre langue (`/` ↔ `/en/articles`, `/guide` ↔ `/en/guide`, `/a-propos` ↔ `/en/about`). La langue n'est plus mémorisée dans le navigateur : elle suit l'adresse ou l'article. Sur un article, la pastille « 🌐 FR / 🌐 EN » mène à la version traduite.
- **Lien vers l'application :** bouton « Ouvrir batlife.app » / « Open batlife.app » dans le bloc « BatLife en bref » (avec UTM), bouton « Ouvrir l'app » / « Open app » dans le menu, et bouton « ▶ Play Store » vers la fiche officielle (`play.google.com/store/apps/details?id=app.batlife.twa`) dans le pied de page. La présentation complète de l'application reste sur batlife.app.

# 4. Contenu publié

**16 paires**, toutes en français et en anglais, soit **32 pages** (38 pages générées avec les deux accueils, le guide et la page À propos en FR et EN).

1. Batterie qui se décharge toute seule
2. Durée de vie d'une batterie VAE
3. Installer BatLife (iPhone / Android)
4. Calibrer sa batterie VAE
5. Hivernage de la batterie
6. Comprendre le SoH
7. Vérifier l'état d'une batterie VAE d'occasion
8. Suivre et réduire sa consommation en Wh/km
9. Faut-il laisser sa batterie branchée ?
10. Réinitialiser une batterie VAE : reset du BMS
11. Configurer sa batterie dans BatLife (tutoriel) — *manquait dans la version précédente*
12. Pourquoi votre autonomie VAE chute en hiver (et comment la récupérer) — *publié le 14/12/2026*
13. Combien coûte une batterie de vélo électrique de remplacement ? — *publié le 16/12/2026*
14. Tension d'une batterie de vélo électrique : 36 V, 48 V ou 52 V ? — *publié le 16/12/2026*
15. Batterie qui gonfle, chauffe ou sent bizarre : que faire ? — *publié le 22/12/2026*
16. Batterie de vélo électrique qui ne charge plus : causes et solutions — *écrit le 30/12/2026, en local, pas encore publié*

**Rythme visé :** 1 article par semaine.

# 5. Accès au blog depuis l'application

- Lien « 📝 Conseils & articles » dans le pied de page de l'onglet **Réglages**.
- Même lien dans la section « Soutenez BatLife » de l'onglet **Outils**.
- Lien traduit dans les 5 langues de l'app (FR, EN, ES, DE, NL).

# 6. Mesure et analytics

**Umami Cloud** est l'outil retenu pour le blog : plan Hobby gratuit (100 000 événements par mois, 1 site, 6 mois d'historique), sans cookies et respectueux de la vie privée. Cloudflare Web Analytics a été écarté : il ne sait ni compter les clics sur les boutons ni lire les UTM, et aucun script de mesure n'était présent sur le site en ligne le 15/12/2026.

**Mesure active dans le code :** le blog charge le script `https://cloud.umami.is/script.js` avec l'identifiant public du site `f82d53dc-a56c-4818-ab02-e7ae15f8016b`, intégré dans `src/main.jsx`. La variable de build `VITE_UMAMI_WEBSITE_ID` peut remplacer cette valeur si elle est définie dans Cloudflare Pages. Les pages vues sont suivies automatiquement, y compris les navigations React.

Ce que le code envoie déjà :

- un événement `app_click`, avec l'emplacement dans `placement` : `navbar` (menu « Ouvrir l'app »), `home_brief` (bloc « BatLife en bref » sur les deux accueils), `about_web` et `about_play_store` (page À propos), `article_cta` (bouton de fin d'article, avec le slug dans l'URL de la page et le thème dans `topic`) et `footer_play_store` (pied de page « Play Store ») ;
- des UTM cohérents sur les liens vers l'app web : `utm_source=blog`, `utm_medium=nav` (menu), `utm_medium=home_brief` (accueil) ou `utm_medium=cta` (article), avec `utm_campaign=all_pages`, `home` ou `article_<slug>`. Si la page a été ouverte depuis un lien partagé (`utm_source` dans l'adresse, par exemple `linkedin`), ce canal est ajouté au clic dans `utm_content` (`utm_content=linkedin`).

**Compte et site :** le compte Umami Cloud est créé (plan Hobby, région UE) et le site `blog.batlife.app` est ajouté.

**Mesure en ligne :** les pages vues et les événements `app_click` avec `placement` sont vérifiés dans Umami.

**Limites à connaître :**
- les bloqueurs de publicité peuvent empêcher le chargement du script et réduire les chiffres ;
- les UTM mesurent les clics vers l'app, pas les installations : les magasins d'applications ne transmettent pas ces paramètres à l'application. Pour relier un clic à une installation, il faudra plus tard un outil de suivi de lien ou une page intermédiaire ;
- Google Search Console reste l'outil de référence pour le SEO. Umami ne donne pas les requêtes de recherche.

**Signal de réussite :** 30 jours de pages vues et de clics `app_click` fiables, avec les clics par article et par emplacement.

# 7. Communication et réseaux sociaux

- **LinkedIn :** compte personnel « Marc P – retraité passionné de code ». Publications régulières sur l'histoire du projet. Portée d'environ 1 800 impressions et 1 200 membres touchés par semaine. Indicateur à suivre : les clics vers le blog, pas la portée.
- **Facebook :** partage des articles sur le compte personnel.
- **Instagram :** compte actif (batlife.app), visuels et vidéos tutoriels.
- **Threads :** partage automatique des publications Instagram.
- **Vidéos :** première vidéo vitrine au format Reel / TikTok, avec une introduction générée par IA et des captures de l'app. Chaîne YouTube « BatLife Appli » : deux vidéos de présentation (34 s) sont intégrées sur l'accueil du blog, dans le bloc « BatLife en bref » / « BatLife in brief » (`src/components/HomeIntro.jsx`, `VideoEmbed`) : « BatLife — suivez la santé de votre batterie de VAE » (version française, sur `/`) et « BatLife — track your e-bike battery health » (version anglaise, format Short, sur `/en/articles`). Les deux vidéos sont des Shorts verticaux : cadre 9:16 (largeur 280 px, centré).
- **BatLife Studio :** outil maison (`batlife-studio.html`) pour générer les visuels des réseaux sociaux et les images de partage Open Graph.
- **Groupes et forums :** partage des articles, jamais de l'app, avec une approche respectueuse et utile.

# 8. État d'avancement

## a) Sécurité et protection des données

- **Service Worker :** bug de cache `[object Object]` corrigé via `injectManifest` et `globPatterns` dans `vite.config.js`.
- **Persistance :** `storage.persist()` est appelé au démarrage.
- **iOS :** bandeau de rappel pour l'installation sur l'écran d'accueil en place.

## b) Application

- **Suppression de batterie :** bouton invisible corrigé et testé.
- **Liens vers le blog :** présents dans Réglages et Outils, traduits en 5 langues.

## c) Blog et SEO

- **16 paires d'articles** bilingues prêtes (32 pages) : 15 paires publiées, la 16e paire (sujet 1) est en local et n'est pas encore publiée.
- **Déploiement automatique :** workflow `.github/workflows/deploy.yml` (GitHub Actions) : chaque push sur `main` construit le site et le déploie sur le projet Pages `site-batlife`. Secrets GitHub `CLOUDFLARE_API_TOKEN` et `CLOUDFLARE_ACCOUNT_ID` en place. Premier déploiement automatique réussi le 27/12/2026.
- Balises `hreflang` vérifiées dans le code généré : 3 balises sur chacun des 32 articles.
- FAQ (2 à 4 questions/réponses par article) avec données structurées `FAQPage`.
- Une image de partage 1200×630 par sujet dans `public/og/` (16 JPEG), affichée aussi dans les pages (en-tête d'article et cartes) ; filigrane retiré des 14 images le 19/12/2026. Les cartes chargent une version WebP légère 600×315 dans `public/og/card/` (16 images, environ 62 Ko au total).
- Sommaire cliquable automatique (dès 3 sections) et signature de l'auteur en bas de chaque article.
- **Accueil :** liste des 16 articles FR sur `/` et des 16 articles EN sur `/en/articles`, avec le bloc « BatLife en bref » / « BatLife in brief », la vidéo YouTube de présentation (34 s, dans la langue de la page, cadre vertical 9:16), le bouton vers batlife.app et la carte de vœux 2027. Une seule liste par langue ; `/articles` redirige vers `/` (règle 301 dans `_redirects` et redirection dans l'application).
- **SEO des accueils :** canonique `/`, balises `hreflang` `/` ↔ `/en/articles`, JSON-LD `@graph` avec `Blog` (16 articles par langue) et `VideoObject` (la vidéo de présentation de l'accueil, dans la langue de la page), sitemap à 38 URL sans `/articles`.
- CTA avec UTM adapté au thème, et `topic` envoyé à Umami.
- Page 404 vérifiée : vrai code 404, titre « Page introuvable ».
- **Accessibilité :** Lighthouse à 100/100 (contrastes, hiérarchie des titres, titres des cadres, lien d'évitement).
- **Langues :** deux accueils distincts (FR sur `/`, EN sur `/en/articles`), menus et pied de page traduits. La langue suit l'adresse ou l'article, sans choix mémorisé : l'ancien état `localStorage` a été retiré le 29/12/2026.
- **Mesure Umami :** script chargé avec l'identifiant public du site et événements `app_click` en place (vérifiés dans Umami en ligne).

## d) Historique

- **22/11/2026 :** correction du problème d'indexation et des doublons `/blog/` ; ajout des champs `id` et `lang` dans les données.
- **Décembre 2026 :** traduction complète des 10 articles, sélecteur de langue, liens internes, CTA et UTM.
- **14/12/2026 :** filtres langue + thème sur la liste ; textes et dates localisés ; paire `hreflang` du tutoriel complétée ; source unique pour les paires FR/EN ; barre de navigation et pied de page corrigés ; lien Play Store direct ; 12ᵉ article (autonomie en hiver).
- **15/12/2026 :** préparation puis activation de la mesure Umami (identifiant public dans le code) et des événements `app_click` ; fichiers temporaires `.wrangler/` ignorés ; contrastes et niveaux de titres corrigés ; index des slugs ; skill React ajouté.
- **16/12/2026 :** titre ajouté au cadre Instagram ; FAQ sur tous les articles et données `FAQPage` ; 2 nouveaux sujets FR/EN (prix, tension) ; liens internes dans le texte ; 14 images de partage JPEG en 1200×630 ; CTA par sujet ; lien d'évitement ; CSS intégré ; traductions de slugs déduites du champ `pair` ; sélecteur de langue FR/EN sur l'accueil, synchronisé avec le filtre de langue du blog.
- **19/12/2026 :** images de couverture affichées dans les articles et les cartes ; filigrane retiré des 14 images `/og` ; sommaire cliquable dans les articles de 3 sections ou plus ; signature « Écrit par Marc P., créateur de BatLife » ; accueil en français par défaut avec lien « English articles → » et filtre `?lang=` ; mise en ligne vérifiée sur blog.batlife.app (sommaire, image, lien).
- **19/12/2026 (suite) :** menu et pied de page en anglais sur les articles et les listes anglaises ; texte alternatif sur les 14 images ; page `/guide` ; page `/a-propos` ; encadré « Pour aller plus loin » avec 3 liens par article ; liens Guide / À propos / Articles dans le pied de page ; 32 pages + sitemap à 34 URL.
- **20/12/2026 :** images `/og` refaites sans filigrane dans Photoshop ; `/articles`, `/guide` et `/a-propos` suivent l'adresse (FR sans paramètre, EN avec `?lang=en`) : titre, description, `lang`, `og:locale`, JSON-LD et liens ; canonique de `/articles` inchangé ; bouton 🌐 sans `localStorage` sur ces pages ; mise en ligne vérifiée ; sitemap : ajout de `/guide?lang=en` et `/a-propos?lang=en` avec les balises `hreflang` fr, en et x-default (34 URL).
- **22/12/2026 :** encadré « À retenir » (3 points clés par article, champ `keyPoints`, « Key takeaways » en anglais) sur les 28 articles (commit `5567037`) ; images WebP légères 600 × 315 pour les cartes (`public/og/card/`, 14 images, 56 Ko au total, `scripts/make-cards.mjs`), les JPG 1200 × 630 restent pour le haut d'article et le partage (commit `6b298e0`) ; les deux sont en ligne.
- **22/12/2026 (suite) :** article sécurité « Batterie qui gonfle, chauffe ou sent bizarre : que faire ? » en FR et EN (commit `bcc2abd`) ; nouvelle couverture `public/og/battery-safety.jpg` et sa carte WebP ; section « 5. Sécurité » / « 5. Safety » dans `/guide` ; total : 15 paires, 30 articles, 15 images ; build à 34 pages, sitemap à 36 URL, RSS à 15 articles par langue ; en ligne et vérifié.
- **24/12/2026 :** pages anglaises sur de vraies adresses : `/en/articles`, `/en/guide`, `/en/about` (au lieu de `?lang=en`) ; HTML pré-rendu, titre, description, `lang`, `og:locale`, canonique et JSON-LD en anglais ; redirection des anciennes adresses `?lang=en` ; sitemap à 37 URL sans `?lang=` ; build à 37 pages.
- **27/12/2026 :** déploiement automatique à chaque push sur `main` (GitHub Actions, commit `a5862f7`) ; premier run réussi ; 18 adresses anglaises demandées dans Search Console ; nouveau logo préparé en local (en-tête, pied de page, favicon, icône iPhone, logo JSON-LD), pas encore en ligne.
- **29/12/2026 (en local) :** nouvel accueil = liste des articles sur `/` (FR) et `/en/articles` (EN), avec bloc « BatLife en bref » / « BatLife in brief », bouton batlife.app et carte de vœux ; filtre de langue retiré ; redirection de `/articles` vers `/` (301 dans `_redirects` et redirection dans l'application) et des anciens liens `?lang=en` vers `/en/articles` ; SEO des accueils (canonique `/`, `hreflang`, JSON-LD à 15 articles par langue, sitemap à 36 URL) ; nettoyage du code mort (`uiLang`, `changeLang`, `localStorage`, `defaultTitle`, JSON-LD `WebSite` par défaut, `lastmod` inutilisé) et correction de la recherche qui restait active en changeant de langue. Build à 36 pages. Pas encore commité ni poussé : mise en ligne prévue le 31/12/2026.
- **30/12/2026 (en local, pas publié) :** article du sujet 1 « Batterie de vélo électrique qui ne charge plus : causes et solutions » en FR et EN (`wont-charge`), avec CTA, liens voisins, section « Entretien et calibrage » du guide, texte alternatif, couverture `public/og/wont-charge.jpg` et carte WebP ; build à 38 pages, sitemap à 38 URL, `hreflang` et `FAQPage` sur les deux pages. Image de vœux 2027 corrigée (fautes « sughaite » et « cheque ») : `public/voeux/voeux-2027-reseaux-web.jpg` et `voeux-2027-reseaux.jpg`, texte alternatif mis à jour. Sujet 7 de `SUJETS-ARTICLES.md` : easyJet et Ryanair sourcées, Transavia et Lufthansa retirées, règle TER Centre-Val de Loire vérifiée (recharge interdite à bord), liste de ce qu'il faudra revérifier avant publication. Commit local et push sur la branche `brouillon`, sans déploiement (le workflow ne déploie que `main`).
- **31/12/2026 (publié) :** vidéos YouTube de présentation de BatLife (chaîne BatLife Appli, 34 s, intégration autorisée) ajoutées sur l'accueil, dans le bloc « BatLife en bref » / « BatLife in brief » (`src/components/HomeIntro.jsx`), avant le bouton batlife.app : « BatLife — suivez la santé de votre batterie de VAE » (`Le18WVFCVv4`) sur `/` et « BatLife — track your e-bike battery health » (`WXSuj4BV2ZM`, format Short) sur `/en/articles`. Note « BatLife en vidéo (34 s) » en FR, « BatLife in video (34 s) » en EN ; titre du cadre dans la langue de la page. Les identifiants sont dans `VIDEO_IDS` (un par langue). `src/components/VideoEmbed.jsx` : chargement différé (`loading="lazy"`) et option `vertical` (cadre 9:16, largeur 280 px, centré). La vidéo française est d'abord restée en 16:9 ; corrigé le même jour : les deux vidéos sont au format Short, donc les deux sont en cadre 9:16 (`vertical` sur les deux). Documentation mise à jour (`COMPTE-RENDU-BLOG.md`, `RAPPORT.md`, `COMPTE-RENDU-BLOG.docx`). Commit `bd90ef7` et correction, poussés sur `main`, déployés sur Cloudflare Pages le 31/12/2026.
- **01/01/2027 :** données structurées `VideoObject` pour les deux vidéos de présentation de l'accueil, dans le JSON-LD pré-rendu de `/` et de `/en/articles`. Le `@graph` de chaque accueil contient maintenant deux nœuds : `Blog` (comme avant) et `VideoObject` (`name`, `description` dans la langue de la page, `thumbnailUrl` = `maxresdefault.jpg`, `uploadDate`, `duration` = `PT34S`, `embedUrl`, `publisher` BatLife avec le logo). Métadonnées reprises de la chaîne « BatLife Appli » : `Le18WVFCVv4` publiée le 31/12/2026 à 11:50:59 UTC, `WXSuj4BV2ZM` publiée le 31/12/2026 à 13:04:49 UTC. Code : `src/lib/seo.js` (`HOME_VIDEOS`, branche accueil de `headForRoute`). Documentation mise à jour (`COMPTE-RENDU-BLOG.md`, `RAPPORT.md`, `COMPTE-RENDU-BLOG.docx`). Commit `c6cee6c`, poussé sur `main`, déployé sur Cloudflare Pages le 01/01/2027.
- **01/01/2027 (liens de partage) :** les liens partagés depuis un article portent des UTM (`utm_source=linkedin`, `copy` ou `share`, `utm_medium=social`, `utm_campaign=article_<slug>`). Le canal d'arrivée (`utm_source` de l'adresse) est reporté dans `utm_content` sur les liens vers batlife.app, pour savoir quel réseau amène les clics vers l'appli. Code : `src/lib/utm.js` (`socialShareUrl`), `src/pages/Article.jsx` (LinkedIn, copie, partage natif), `src/main.jsx` (écouteur de clic sur les liens `https://batlife.app`).

# 9. Feuille de route

**Court terme**

- Après la mise en ligne du 31/12/2026 : vérifier le nouvel accueil `/` et `/en/articles` (bloc, bouton, vœux, logo), la redirection 301 `/articles` → `/`, puis renvoyer le sitemap (38 URL) dans Search Console et demander l'indexation des deux accueils et du nouvel article.
- Publier la vidéo hivernale sur les réseaux sociaux.
- Vérifier dans Search Console que les anciennes URLs redirigées ont disparu et que les nouvelles pages sont indexées.
- Contrôler dans Search Console l'indexation des 18 adresses anglaises demandées le 24 et le 27/12/2026, puis les rapports `hreflang`. Le code est bon sur les 30 articles ; Search Console peut encore signaler d'anciennes paires.
- Après 30 jours de mesure, analyser les pages vues et les clics `app_click` par article et par emplacement.

**Moyen terme**

- Tenir le rythme d'un article par semaine.
- Suivre chaque mois les clics sur le CTA et identifier les articles qui génèrent le plus d'intérêt.
- Contacter un site, un blog ou une association VAE par mois pour obtenir un lien entrant (backlink).
- Compléter les FAQ des articles quand de nouvelles questions reviennent souvent (elles servent aussi le `FAQPage` pour Google).

**Long terme**

- Mettre en place une newsletter pour collecter des emails et réduire la dépendance aux moteurs de recherche.
- Étudier un outil de suivi de lien pour relier les clics du blog aux installations de l'app.

# 10. Points de vigilance

- **Deux langues, deux fois l'entretien :** toute mise à jour d'un article doit être faite dans les deux versions, sinon elles divergent. Les versions FR et EN d'un même sujet partagent le même champ `pair` : c'est lui qui produit les balises `hreflang`, le bouton de langue et le chemin de l'image `/og/<pair>.jpg`. Un article sans `pair` perd ces trois éléments.
- **Une seule liste par langue :** `/` (FR) et `/en/articles` (EN) sont les deux seuls accueils. Ne pas recréer de page `/articles` ni de seconde liste ; les anciens liens doivent continuer à passer par la redirection.
- **Sous-domaine :** `blog.batlife.app` sépare l'autorité SEO du site principal. Compenser par des liens entre le site et le blog.
- **Script maison :** `prerender.mjs` est un script personnalisé. Toute modification du format des articles doit être répercutée dans le script.
- **Types de blocs limités :** un article accepte `p`, `h2`, `list`, `tip`, `warning`, `video` et `instagram`, plus un champ `faq` (liste de `{ q, a }`). Pas de gras en ligne ni de tableau, mais des liens internes dans le texte avec `[texte](/slug)`. Tout nouveau type de bloc doit être géré à la fois dans le pré-rendu et dans la page React.
- **Nouveau thème :** ajouter aussi son texte de bouton et son `topic` dans `CTA_BY_PAIR` (`src/pages/Article.jsx`), sinon le bouton de fin d'article reprend le texte par défaut.
- **Page 404 :** vérifiée le 14/12/2026, elle fonctionne.
- **Régularité :** mieux vaut 2 articles par mois pendant un an que 10 articles en deux mois puis une pause.

# 11. Ajouter un article

1. Ajouter un objet dans `src/data/articles.js` (champs : `id`, `lang`, `slug`, `pair`, `title`, `description`, `date`, `readTime`, `category`, `icon`, `faq`, `content`). Les versions FR et EN d'un même sujet doivent porter le même `pair`. Pour une image de partage différente, déposer `public/og/<pair>.jpg` en 1200×630. Le `topic` envoyé à Umami par le bouton de fin d'article ne se saisit pas dans l'article : il vient du champ `pair` et de la table `CTA_BY_PAIR` de `src/pages/Article.jsx`.
2. Lancer `npm run build`. Le sitemap, le flux RSS, les balises `hreflang`, le bouton de langue et le pré-rendu se mettent à jour automatiquement.

**Catégories :** `Entretien`, `Tutoriels`, `Comprendre` en français ; `Maintenance`, `Tutorials`, `Understanding` en anglais.
