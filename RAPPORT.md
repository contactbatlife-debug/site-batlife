# Compte rendu — 14 décembre 2026

Revue du site, corrections faites, et ce qu'il reste à faire.
Mis à jour le 23 décembre 2026 : les lots accessibilité, contenu, images, sommaire, signature, accueil par langue, le nettoyage des images, la langue pilotée par l'adresse, l'encadré « À retenir », les cartes WebP, l'article sécurité et la surveillance de `public/og` sont commités et poussés.

---

## Mise à jour du 16 décembre 2026

- **Accessibilité (déployée)** : contrastes corrigés (`--text-secondary`, `--text-label`, `--accent-purple`), niveau de titre des cartes d'articles (`h2` sur `/articles`), titre ajouté au cadre Instagram. Lighthouse accessibilité : 100/100 sur l'accueil, `/articles`, un article FR, un article EN et les deux tutoriels Instagram.
- **FAQ** : 2 à 4 questions/réponses par article, affichées en fin d'article (titres `h3`) et déclarées aux moteurs dans les données structurées `FAQPage`.
- **Nouveaux articles** : 2 paires FR/EN (prix d'une batterie de remplacement ; tension 36 V, 48 V, 52 V). Total : 14 paires, 28 articles (32 pages générées avec l'accueil, la liste, le guide et la page À propos).
- **Images de partage** : une image par sujet dans `public/og/` (14 JPEG 1200×630, 15 à 38 Ko chacun, 320 Ko au total), utilisée dans `og:image`. Le champ `image` par article est supprimé : le chemin est déduit du champ `pair`.
- **Liens internes dans le texte** : syntaxe `[texte](/slug)` rendue en vrais liens.
- **CTA par sujet** : texte adapté au thème de l'article, lien vers le guide d'installation, événement `app_click` enrichi de `topic`.
- **Technique** : `slugTranslations` déduit du champ `pair` (plus de liste à recopier), lien d'évitement clavier « Aller au contenu », CSS intégré au HTML au build, ancien `public/sitemap.xml` supprimé.
- **Relecture** : chiffres et conseils de sécurité des FAQ et des 2 nouveaux sujets corrigés (fourchette de prix élargie, tensions de coupure du BMS corrigées, conseils batterie gonflée et chargeur inadapté complétés).
- **Sélecteur de langue FR/EN sur l'accueil** : bouton « 🌐 EN / 🌐 FR » dans le menu de l'accueil. Il traduit l'accueil, la barre de menu et le pied de page, et mémorise le choix dans le navigateur (`localStorage`). Le filtre de langue du blog pilote la même langue : choisir EN ou FR dans `/articles` met aussi l'accueil dans cette langue, et « FR + EN » remet l'accueil en français. Sur un article, le bouton mène toujours à la version traduite.
- **Synchronisation simplifiée** : la langue de l'application (`src/App.jsx`) est la seule source. L'effet de synchronisation au montage a été retiré ; le lien « Tout le blog » pointe vers `/articles`.
- **Paramètre `?lang=` (précision du 19/12/2026)** : il avait été retiré le 16/12, puis remis le 19/12 pour le lien « English articles → » de l'accueil. Voir la mise à jour du 20 décembre 2026 : `?lang=` pilote maintenant la langue de `/articles`, `/guide` et `/a-propos` par l'adresse.

---

## Mise à jour du 19 décembre 2026

- **Images affichées** : les 14 images `public/og/<pair>.jpg` servaient seulement au partage (`og:image`). Elles s'affichent maintenant en haut de chaque article (1200×630) et sur les cartes de l'accueil, de la liste et des articles liés. Le champ `image` n'est pas nécessaire : le chemin vient du champ `pair`.
- **Filigrane retiré** : les 14 images portaient « I am Sorry !!!!! » dans le coin bas gauche. Zone x 0-165, y 572-626 remplie par interpolation verticale du fond (le coin est uni). Format 1200×630 conservé. Vérifié : plus aucun pixel de texte dans le coin, et l'image en ligne est identique à la version corrigée.
- **Sommaire** : encadré cliquable avant le texte dès que l'article a 3 titres de section (`h2`) ou plus. Construit automatiquement (ancres `#section-…`). 11 entrées sur l'article hiver.
- **Signature** : « Écrit par Marc P., créateur de BatLife. » en bas de chaque article (version anglaise : « Written by Marc P., creator of BatLife. »).
- **Accueil par langue** : les 3 « Derniers articles » sont ceux de la langue du visiteur. Un lien « English articles → » (ou « Articles en français → ») mène à `/articles?lang=en` (ou `?lang=fr`), que la liste lit au premier affichage.
- **Vérifié en ligne** le 19/12/2026 : article hiver avec sommaire et image, accueil avec lien « English articles → », liste avec les 14 images. Sitemap : 34 URL (28 articles, accueil, `/articles`, `/guide` et `/a-propos` en FR et EN).
- **Menu et pied de page en anglais** : la langue du menu (bouton « Open app »), du pied de page et de la phrase de compatibilité suit celle de l'article affiché (`viewLang` dans `src/App.jsx`). Un article anglais est en anglais de haut en bas, même si l'interface est en français. Sur `/articles`, `/guide` et `/a-propos`, la langue suit l'adresse (voir la mise à jour du 20 décembre 2026).
- **Texte alternatif des images** : `src/data/imageAlts.js` donne une phrase par sujet et par langue (14 × 2), utilisée par la carte et par l'en-tête d'article. Plus aucun `alt=""` dans les pages.
- **Page « Guide complet »** (`/guide`) : les 14 sujets rangés en 4 sections (comprendre, entretenir, acheter, utiliser l'app), en FR et EN. Plan dans `src/data/guide.js` (`GUIDE_SECTIONS`).
- **Page « À propos »** (`/a-propos`) : qui écrit (Marc P., créateur de BatLife), ce que le blog n'est pas, gratuité et absence de collecte, adresse de contact. En FR et EN.
- **Liens entre articles** : encadré « Pour aller plus loin » / « Go further » avant la FAQ, 3 liens vers des sujets voisins dans la langue de l'article (`RELATED_PAIRS` dans `src/data/guide.js`).
- **Liens dans le pied de page** : Guide, À propos, Articles. **SEO** : `/guide` et `/a-propos` pré-rendues, titre et description propres, JSON-LD `CollectionPage` et `AboutPage` ; sitemap à 34 URL. Build : 32 pages.

---

## Mise à jour du 20 décembre 2026

- **Langue pilotée par l'adresse sur `/articles`, `/guide` et `/a-propos`** : ces trois pages suivent uniquement le paramètre `?lang=`. Sans paramètre : français. Avec `?lang=en` : anglais. Le titre de l'onglet, la description, `lang`, `og:locale`, le JSON-LD et les liens internes (menu et pied de page) passent en anglais avec `?lang=en`. Un visiteur qui arrive avec `?lang=en` voit donc la page en anglais, même sans choix mémorisé. Le choix n'est plus écrit dans `localStorage` sur ces pages.
- **Bouton 🌐** : sur ces trois pages, il change seulement l'adresse (`?lang=en` ou retour sans paramètre). Il n'y a plus d'état local de langue dans `src/pages/Blog.jsx` : la liste, le menu et le titre de l'onglet restent toujours d'accord. Un seul endroit lit et écrit `?lang=` : `src/lib/lang.js` (`langParam`, `URL_LANG_PAGES`, `withLang`).
- **Filtre de langue de `/articles`** : `/articles` → articles FR, `?lang=fr` → articles FR, `?lang=en` → articles EN, `?lang=all` → FR + EN. Le filtre met à jour l'adresse, et la page suit l'adresse.
- **Canonique de `/articles`** : il reste `https://blog.batlife.app/articles` avec ou sans `?lang=en`, car `?lang=` n'est qu'un filtre. Pas de balise `hreflang` sur `/articles`. Pour `/guide` et `/a-propos`, le canonique est `?lang=en` en anglais, et les balises `hreflang` fr / en / x-default sont présentes.
- **Limite** : le HTML statique de `/articles?lang=en`, `/guide?lang=en` et `/a-propos?lang=en` reste celui du français. Le titre et la langue basculent par JavaScript. Google exécute le JavaScript, mais les robots de partage lisent le titre français pour ces liens.
- **Images OG sans filigrane** : les 14 images `public/og/*.jpg` ont été refaites dans Photoshop par vous (texte « I am Sorry !!!!! » du coin bas gauche retiré). Mêmes noms, format 1200 × 630, poids plus lourd qu'avant (réglage de qualité Photoshop). Commit `d78786f`.
- **Commits** : `d78786f` (images) et `a885845` (langue), poussés sur `main` et déployés.
- **Vérifié en ligne** le 20/12/2026 : `/articles?lang=en`, `/guide?lang=en` et `/a-propos?lang=en` en anglais (titre, `lang`, `og:locale`, canonique, liens) ; `/articles`, `/guide`, `/a-propos` en français avec `hreflang` sur les deux dernières ; clic 🌐 sur `/articles?lang=en` → `/articles` en français, sans `localStorage` ; images `/og/` en ligne identiques aux images du PC.
- **Sitemap bilingue** : `scripts/prerender.mjs` ajoute `/guide?lang=en` et `/a-propos?lang=en`. Les quatre pages bilingues (`/guide` et `/a-propos`, en FR et EN) portent les trois balises `xhtml:link hreflang` (fr, en, x-default). Sitemap à 34 URL (32 + 2). Vérifié après build : XML valide, 34 `<url>`, 12 balises `xhtml:link`.
- **Corrections d'audit (20/12)** : titres d'onglet courts pour 13 articles (champ `seoTitle`, le `h1` reste le titre complet) et pour l'accueil ; description de l'article `hivernage-batterie-vae` raccourcie (185 → 154 caractères) ; `lastmod` réel (2026-12-20) pour `/guide` et `/a-propos` dans le sitemap ; flux RSS séparés par langue (`rss.xml` pour les 14 articles FR, `rss-en.xml` pour les 14 articles EN), déclarés dans `index.html`. Commit `83ddefd`.

## Mise à jour du 22 décembre 2026

- **Encadré « À retenir »** : chaque article affiche 3 points clés en haut, entre l'image de couverture et le sommaire. Les phrases sont dans le champ `keyPoints` de `src/data/articles.js`, dans la langue de l'article. Titre « À retenir » en FR, « Key takeaways » en EN. Commit `5567037`.
- **Images WebP des cartes** : les cartes d'articles (accueil, `/articles`, « À lire aussi ») chargent 15 images WebP 600 × 315 dans `public/og/card/` (2 à 8 Ko chacune, 59 Ko au total, contre 513 Ko pour les JPG). Elles sont générées depuis les JPG 1200 × 630 par `scripts/make-cards.mjs` (`cardCoverFor` dans `src/lib/seo.js`). Le haut d'article et `og:image` gardent le JPG 1200 × 630. Commit `6b298e0`.
- **Article sécurité** : « Batterie qui gonfle, chauffe ou sent bizarre : que faire ? » en FR (`/batterie-vae-gonflee-chaude-que-faire`) et « Battery swelling, overheating or smelling odd: what should you do? » en EN (`/ebike-battery-swollen-hot-smell`). Signes d'alerte, gestes immédiats, appel aux pompiers (18 ou 112), mise au rebut, causes et prévention. Nouvelle couverture `public/og/battery-safety.jpg` (1200 × 630, 16,6 Ko) et sa carte WebP (3,3 Ko), texte alternatif, CTA du sujet, liens « Pour aller plus loin ». Section « 5. Sécurité » / « 5. Safety » ajoutée dans `/guide` (`GUIDE_SECTIONS`). Commit `bcc2abd`.
- **Totaux** : 15 paires FR/EN, soit 30 articles ; 15 images de couverture JPG et 15 cartes WebP ; build à 34 pages + 404 + RSS + sitemap à 36 URL ; RSS à 15 articles par langue.
- **Commits** : `83ddefd` (corrections d'audit), `5567037` (encadré « À retenir »), `6b298e0` (WebP des cartes), `ab1e2c2` (docs) et `bcc2abd` (article sécurité), poussés sur `main` et déployés. Vérifié en ligne : 30 encadrés (15 FR, 15 EN), 15 WebP en `200 image/webp`, les 2 pages de l'article sécurité en `200` avec `hreflang`, FAQ et `og:image`, JPG et `og:image` inchangés.

## Surveillance de `public/og` (23 décembre 2026)

Les images `public/og/*.jpg` et `public/og/card/*.webp` sont maintenant sous surveillance. Le script d'installation `scripts/og-watch-setup.ps1` (à lancer en administrateur, une seule fois) active l'audit Windows des échecs d'écriture, retire le droit d'écriture sur les 30 images et installe la tâche planifiée. Le veilleur `scripts/og-watch.ps1` tourne en tâche de fond sous le compte SYSTEM, par la tâche planifiée `BatLife-OgWatch`, relancée à chaque démarrage de Windows. Il note dans le journal `scripts/og-watch.log` chaque modification, chaque changement de contenu et chaque tentative refusée, avec l'heure, le fichier, les droits demandés et le nom du programme. Les journaux `scripts/og-watch.log` et `scripts/og-watch-setup.log` sont ignorés par Git (`*.log`). Pour modifier une image, retirez d'abord le refus d'écriture (`icacls "public\og\<nom>.jpg" /remove:d *S-1-1-0`), puis relancez le script d'installation en administrateur. Commit `80f9a26`.

---

## 1. Ce qui a été fait

### Navigation (mobile)

| Problème | Correction | Fichier |
|---|---|---|
| À 375 px, « Ouvrir l'app » passait sur 2 lignes, le logo touchait « Accueil » | Une seule ligne : espacement ajouté, texte du bouton sur une ligne, « Accueil » masqué sur mobile (le logo ramène à l'accueil) | `src/components/Navbar.jsx` |

### Blog bilingue

| Problème | Correction | Fichier |
|---|---|---|
| 6 catégories mélangées (Entretien / Maintenance, Tutoriels / Tutorials, Comprendre / Understanding) | Deux filtres : « Langue » (FR + EN, FR, EN) et « Thème ». Les thèmes anglais sont regroupés sous le libellé français quand on affiche les deux langues | `src/pages/Blog.jsx` |
| Texte de la page toujours en français | Les titres, la recherche, les libellés, le compteur et le message « aucun résultat » suivent la langue choisie | `src/pages/Blog.jsx` |
| Le thème choisi pouvait vider la liste après un changement de langue | Le thème revient sur « tous » quand on change de langue | `src/pages/Blog.jsx` |
| Bouton « 🌐 EN / FR » de l'accueil qui ne changeait pas la langue | Supprimé. Le filtre de langue du blog le remplace | `src/components/LanguageSwitcher.jsx` |

### Dates et textes anglais

| Problème | Correction | Fichier |
|---|---|---|
| Un article anglais affichait « 5 décembre 2026 » | La date suit la langue de l'article : « 5 December 2026 » | `src/components/ArticleCard.jsx` |
| « Lire → » sur une carte anglaise | « Read → » pour les articles anglais | `src/components/ArticleCard.jsx` |
| « min de lecture » sur un article anglais | « min read » | `src/pages/Article.jsx` |
| « Tous les articles », « Partager : », « Copier le lien », « À lire aussi » en français sur une page anglaise | Traduits : « All articles », « Share: », « Copy link », « Read also » | `src/pages/Article.jsx` |

### SEO

| Problème | Correction | Fichier |
|---|---|---|
| La paire « tutoriel-configurer-batterie-batlife » ↔ « tutorial-configure-battery-batlife » n'avait pas de balise `hreflang` en/x-default | Paire ajoutée. Vérifié dans `dist/` : les 3 balises (fr, en, x-default) sont présentes | `src/lib/seo.js` |
| Le sélecteur de langue avait sa propre liste de paires, différente de celle du SEO | Une seule source : `slugTranslations` de `src/lib/seo.js`. Un bouton de langue ne peut plus exister sans la balise `hreflang` | `src/lib/seo.js`, `src/components/LanguageSwitcher.jsx` |

### Contenu et finition

| Problème | Correction | Fichier |
|---|---|---|
| Bouton « Play Store » vers une page de recherche | Lien direct vers la fiche de l'app : `play.google.com/store/apps/details?id=app.batlife.twa` (lien vérifié par vous) | `src/pages/Home.jsx` |
| Pas de lien Play Store dans le pied de page | Ajouté à côté de Linktree, Instagram et Contact | `src/components/Footer.jsx` |
| Pied de page mal aligné (encadré à côté du logo) | Logo centré, encadré de compatibilité en dessous, puis les liens | `src/components/Footer.jsx` |
| Texte des articles petit (14 px) | 15 px sur mobile, 16 px sur ordinateur | `src/pages/Article.jsx` |
| Articles liés choisis au hasard | Même thème et même langue en priorité | `src/pages/Article.jsx` |
| Script Instagram chargé sur tous les articles | Chargé seulement sur les articles qui contiennent une publication. Le `case "instagram"` est rangé avant `default` | `src/pages/Article.jsx` |

### Vérifications faites

- `npm run build` passe : 24 pages + `404.html` + RSS + sitemap.
- Pages regardées dans le navigateur, en 375 px et 1280 px : accueil, blog, article FR, article EN.
- Filtres testés par clic : 22 articles (FR + EN) → 11 (EN) → 3 (EN + Maintenance).
- Aucune erreur dans la console du navigateur.

AJOUT D'UN ARTICLES EN FR/EN : 
Pourquoi votre autonomie VAE chute en hiver (et comment la récupérer)
---

## 2. Ce qu'il reste à faire

### Décisions prises

1. **« 280+ modèles de véhicules »** : conservé tel quel sur l'accueil, confirmé par vous le 15 décembre 2026.
2. **Mesure Umami** : Umami Cloud remplace Cloudflare Web Analytics. Le code charge Umami avec l'identifiant public du site ; la variable de build `VITE_UMAMI_WEBSITE_ID` peut le remplacer (voir `COMPTE-RENDU-BLOG.md`, section 6). Aucune mention de confidentialité visible n'est ajoutée.

### Priorité haute

3. Rien d'urgent. Les deux commits en attente (`9c8b67a` et `508fdfe`) sont poussés et déployés.

### Priorité moyenne

4. **Vérifications après mise en ligne :**
   - Le lien Play Store n'est pas vérifié côté site : vous l'avez testé, pas moi. Cliquez dessus une fois en ligne.
   - Google Search Console : renvoyez `sitemap.xml` (37 URL) et demandez l'indexation des pages récentes (méthode détaillée dans l'échange du 19/12 : Indexation → Sitemaps, puis Inspection de l'URL → Demander une indexation, environ 10 à 15 demandes par jour).
   - Facebook Sharing Debugger et LinkedIn Post Inspector : forcez le re-scrapage de l'accueil.
   - Testez une URL inventée (ex. `/blog/test-404`) : elle doit afficher la page « introuvable ».

### Priorité basse (confort de lecture, pas urgent)

5. ~~Date de mise à jour (`dateModified`)~~ : faite le 19/12. Champ `updated` dans `src/data/articles.js` ; sans ce champ, la date de publication est reprise pour `dateModified` et `article:modified_time`.
6. ~~Page « À propos »~~ : faite le 19/12 (`/a-propos`).
7. ~~Page « Guide complet »~~ : faite le 19/12 (`/guide`).
8. ~~Liens dans le texte~~ : remplacés par un encadré « Pour aller plus loin » de 3 liens par article (19/12). Si vous voulez en plus des liens dans les phrases, c'est du travail de rédaction article par article.
9. Un **README** court dans le dépôt : comment ajouter un article, comment lancer le build.

---

## 3. État actuel du dossier

- Historique des commits : cette liste n'est plus tenue à jour ici. Pour voir tous les commits en ligne, avec leur numéro et leur message, lancez `git log --oneline` ou ouvrez la page Commits du dépôt GitHub.
- Dossier de travail propre : rien en attente de commit.
- Les fichiers temporaires `.wrangler/` sont ignorés par Git.
- `dist/` est reconstruit avec ces changements (37 pages, 30 articles, `/guide` à 5 sections, `/a-propos`, `/en/articles`, `/en/guide`, `/en/about`, sitemap à 37 URL).
- Fichier `CORRECTIONS.md` : il décrit l'ancien travail SEO (16 novembre 2026). Il reste valable, ce rapport le complète.

---

## Mise à jour du 24 décembre 2026

- **Pages anglaises sur de vraies adresses** : `/en/articles`, `/en/guide` et `/en/about` remplacent `/articles?lang=en`, `/guide?lang=en` et `/a-propos?lang=en`. Chaque page est pré-rendue en anglais (HTML, `<title>`, description, `lang`, `og:locale`, canonique auto-référente, JSON-LD).
- **Redirections** : une visite sur une ancienne adresse `?lang=en` (ou `?lang=fr`) mène à la nouvelle adresse via JavaScript ; les liens internes, le bouton 🌐, le menu et le pied de page utilisent les nouvelles adresses.
- **Sitemap** : plus aucun `?lang=` ; 37 URL, avec `/articles` et `/en/articles`, `/guide` et `/en/guide`, `/a-propos` et `/en/about`, chacun avec les trois balises `hreflang` (fr, en, x-default).
- **Filtre de langue de la liste** : `/articles` (FR), `/en/articles` (EN), `/articles?lang=all` (FR + EN).
- **Vérifié après build** : 37 pages, 37 `<url>` dans le sitemap, aucun `?lang=`, HTML anglais et canoniques corrects sur les trois pages EN ; servi en local en `200` sur `/en/articles`, `/en/guide` et `/en/about`.
