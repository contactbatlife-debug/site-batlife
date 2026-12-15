# Compte rendu : Blog BatLife

**Adresse :** blog.batlife.app
**Mise à jour :** décembre 2026
**Objet :** faire connaître l'application BatLife et attirer un trafic organique durable, sans publicité payante.

> Version corrigée le 15/12/2026. Les chiffres et les faits ont été vérifiés dans le code, dans les pages générées par le build, et sur le site en ligne.

# 1. Stack technique

- **Framework :** React + Vite
- **Génération :** pré-rendu statique (SSG) par un script maison, `prerender.mjs`
- **Hébergement :** Cloudflare Pages
- **Style :** Tailwind CSS (mode sombre natif, animations fade-up)
- **Coût :** 0 €

# 2. Optimisations SEO réalisées

- **URLs courtes :** le préfixe `/blog/` a été supprimé. Les articles sont servis à la racine (exemple : `/duree-vie-batterie-vae`).
- **Redirections 301 :** fichier `_redirects` dans `public/` (`/blog/*  /:splat  301`). Vérifié : une ancienne URL redirige bien en 301.
- **Métadonnées dynamiques :** chaque page pré-rendue contient son propre `<title>`, sa description, sa balise `canonical` et ses données structurées JSON-LD (Article / BlogPosting).
- **Fichiers automatiques :** `sitemap.xml` et `rss.xml` sont générés à chaque build depuis `src/data/articles.js`.
- **Search Console :** sitemap soumis et URLs inspectées pour accélérer la réindexation.
- **Bilingue :** balises `hreflang` en place sur les **12 paires** d'articles (24 pages), soit 3 balises par page (`fr`, `en`, `x-default`). Vérifié sur les 24 pages du build : 3 balises partout, aucune page sans paire.
- **Page 404 :** vérifié en ligne, une URL inexistante renvoie un vrai code 404 avec la page « Page introuvable » (pas une page vide en 200).

# 3. Fonctionnalités de l'interface

- **Recherche et filtres :** recherche en temps réel, filtre par **langue** (FR + EN / FR / EN) et filtre par **thème**. Les thèmes anglais sont regroupés sous le libellé français quand les deux langues sont affichées, pour éviter les doublons (Entretien / Maintenance, Tutoriels / Tutorials, Comprendre / Understanding).
- **Textes qui suivent la langue :** titre de la page, sous-titre, champ de recherche, libellés, compteur d'articles et message « aucun résultat » passent en anglais quand on choisit EN. De même, les dates, « Lire / Read », « min de lecture / min read », le partage et « À lire aussi » suivent la langue de l'article.
- **Confort de lecture :** barre de progression en haut de page, estimation du temps de lecture, texte à 15 px sur mobile et 16 px sur ordinateur.
- **Partage :** boutons LinkedIn, copie du lien et partage natif mobile (Web Share API).
- **Composants riches :** encadrés « Astuce » (vert) et « Attention » (orange), intégration YouTube via `VideoEmbed`, intégration Instagram via un composant `{ type: "instagram" }`. Le script Instagram ne se charge que sur les pages qui en contiennent un.
- **Appel à l'action :** bouton « Découvrir BatLife » en fin d'article, en français et en anglais.
- **Liens internes :** blocs « Lire aussi » entre les articles, choisis par thème et par langue en priorité.
- **Sélecteur de langue :** pastille « 🌐 FR / 🌐 EN » sur les articles uniquement. Sur l'accueil et sur la liste, il est remplacé par le filtre de langue.
- **Téléchargement de l'app :** bouton « ▶ Play Store » vers la fiche officielle (`play.google.com/store/apps/details?id=app.batlife.twa`) sur l'accueil et dans le pied de page.

# 4. Contenu publié

**12 paires**, toutes en français et en anglais, soit **24 pages** (26 pages générées avec l'accueil et la liste).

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

**Rythme visé :** 1 article par semaine.

# 5. Accès au blog depuis l'application

- Lien « 📝 Conseils & articles » dans le pied de page de l'onglet **Réglages**.
- Même lien dans la section « Soutenez BatLife » de l'onglet **Outils**.
- Lien traduit dans les 5 langues de l'app (FR, EN, ES, DE, NL).

# 6. Mesure et analytics

**Umami Cloud** est l'outil retenu pour le blog : plan Hobby gratuit (100 000 événements par mois, 1 site, 6 mois d'historique), sans cookies et respectueux de la vie privée. Cloudflare Web Analytics a été écarté : il ne sait ni compter les clics sur les boutons ni lire les UTM, et aucun script de mesure n'était présent sur le site en ligne le 15/12/2026.

**Mesure active dans le code :** le blog charge le script `https://cloud.umami.is/script.js` avec l'identifiant public du site `f82d53dc-a56c-4818-ab02-e7ae15f8016b`, intégré dans `src/main.jsx`. La variable de build `VITE_UMAMI_WEBSITE_ID` peut remplacer cette valeur si elle est définie dans Cloudflare Pages. Les pages vues sont suivies automatiquement, y compris les navigations React.

Ce que le code envoie déjà :

- un événement `app_click`, avec l'emplacement dans `placement` : `navbar` (menu « Ouvrir l'app »), `home_web` (accueil « Ouvrir l'app web »), `home_play_store` (accueil « Play Store »), `article_cta` (bouton de fin d'article, avec le slug dans l'URL de la page) et `footer_play_store` (pied de page « Play Store ») ;
- des UTM cohérents sur les liens vers l'app web : `utm_source=blog`, `utm_medium=nav` (menu), `utm_medium=hero` (accueil) ou `utm_medium=cta` (article), avec `utm_campaign=all_pages`, `home` ou `article_<slug>`.

**Compte et site :** le compte Umami Cloud est créé (plan Hobby, région UE) et le site `blog.batlife.app` est ajouté.

**Pour vérifier la mesure après déploiement :**
1. Pousser les commits et attendre la fin du déploiement Cloudflare Pages.
2. Ouvrir le blog en ligne, cliquer sur chaque bouton mesuré.
3. Vérifier dans Umami les pages vues et les événements `app_click` avec `placement`.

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
- **Vidéos :** première vidéo vitrine au format Reel / TikTok, avec une introduction générée par IA et des captures de l'app.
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

- **12 paires d'articles** bilingues publiées (24 pages).
- Balises `hreflang` vérifiées dans le code généré : 3 balises sur chacune des 24 pages.
- CTA avec UTM en place.
- Page 404 vérifiée : vrai code 404, titre « Page introuvable ».
- **Mesure Umami :** script chargé avec l'identifiant public du site et événements `app_click` en place ; premiers événements à vérifier dans Umami après le déploiement (voir section 6).

## d) Historique

- **22/11/2026 :** correction du problème d'indexation et des doublons `/blog/` ; ajout des champs `id` et `lang` dans les données.
- **Décembre 2026 :** traduction complète des 10 articles, sélecteur de langue, liens internes, CTA et UTM.
- **14/12/2026 :** filtres langue + thème sur la liste ; textes et dates localisés ; paire `hreflang` du tutoriel complétée ; source unique pour les paires FR/EN ; barre de navigation et pied de page corrigés ; lien Play Store direct ; 12ᵉ article (autonomie en hiver).
- **15/12/2026 :** préparation puis activation de la mesure Umami (identifiant public dans le code) et des événements `app_click` ; fichiers temporaires `.wrangler/` ignorés.

# 9. Feuille de route

**Court terme**

- Publier la vidéo hivernale sur les réseaux sociaux.
- Vérifier dans Search Console que les anciennes URLs redirigées ont disparu et que les nouvelles pages sont indexées.
- Contrôler les rapports `hreflang` dans Search Console. Le code est bon sur les 24 pages ; Search Console peut encore signaler d'anciennes paires.
- Ajouter les paramètres UTM aux liens partagés sur les réseaux sociaux (non fait dans le code aujourd'hui).
- Vérifier après le déploiement que Umami enregistre les visites et les clics `app_click`.
- Après 30 jours de mesure, analyser les pages vues et les clics `app_click` par article et par emplacement.

**Moyen terme**

- Tenir le rythme d'un article par semaine.
- Suivre chaque mois les clics sur le CTA et identifier les articles qui génèrent le plus d'intérêt.
- Contacter un site, un blog ou une association VAE par mois pour obtenir un lien entrant (backlink).
- Créer une image de partage (1200 × 630) par article. Aujourd'hui les 24 pages utilisent la même image `og-cover.png`.

**Long terme**

- Mettre en place une newsletter pour collecter des emails et réduire la dépendance aux moteurs de recherche.
- Étudier un outil de suivi de lien pour relier les clics du blog aux installations de l'app.

# 10. Points de vigilance

- **Deux langues, deux fois l'entretien :** toute mise à jour d'un article doit être faite dans les deux versions, sinon elles divergent. Même vigilance pour les paires de langues : `slugTranslations` dans `src/lib/seo.js` est la source unique, utilisée à la fois par les balises `hreflang` et par le bouton de langue. Ajouter un article sans y ajouter la paire désactive le bouton et les balises.
- **Sous-domaine :** `blog.batlife.app` sépare l'autorité SEO du site principal. Compenser par des liens entre le site et le blog.
- **Script maison :** `prerender.mjs` est un script personnalisé. Toute modification du format des articles doit être répercutée dans le script.
- **Types de blocs limités :** un article accepte `p`, `h2`, `list`, `tip`, `warning`, `video` et `instagram`. Pas de gras en ligne, pas de lien dans le corps du texte, pas de tableau. Le pré-rendu et la page React doivent accepter un nouveau type de bloc tous les deux.
- **Page 404 :** vérifiée le 14/12/2026, elle fonctionne.
- **Régularité :** mieux vaut 2 articles par mois pendant un an que 10 articles en deux mois puis une pause.

# 11. Ajouter un article

1. Ajouter un objet dans `src/data/articles.js` (champs : `id`, `lang`, `slug`, `title`, `description`, `date`, `readTime`, `category`, `icon`, `content`).
2. Ajouter la paire FR ↔ EN dans `slugTranslations`, dans `src/lib/seo.js`.
3. Lancer `npm run build`. Le sitemap, le flux RSS et le pré-rendu se mettent à jour automatiquement.

**Catégories :** `Entretien`, `Tutoriels`, `Comprendre` en français ; `Maintenance`, `Tutorials`, `Understanding` en anglais.
