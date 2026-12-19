# Blog BatLife

Blog de BatLife sur la batterie des vélos et trottinettes électriques (VAE).
Site React + Vite, en français et en anglais. Les pages sont générées au build en HTML statique (pré-rendu) pour Google.
En ligne : https://blog.batlife.app — hébergé sur Cloudflare Pages, qui construit et déploie à chaque push sur `main`.

## Lancer le build

```bash
npm install          # une seule fois
npm run build        # build + pré-rendu dans dist/
npm run preview      # sert dist/ localement
npm run dev          # serveur de développement
```

À la fin du build, la dernière ligne indique le nombre de pages, par exemple :
`Pré-rendu terminé : 34 pages + 404 + RSS + sitemap.`
Si le nombre n'a pas augmenté après l'ajout d'un article, l'article n'est pas lu.

## Ajouter un article

Tout se passe dans `src/data/articles.js`. Ajoute un objet dans la liste `articles = [...]` :

```js
{
  id: "mon-slug",              // identifiant court, unique
  lang: "fr",                  // "fr" ou "en"
  slug: "mon-slug",            // adresse de la page : /mon-slug (unique, sans espace ni accent)
  pair: "winter-range",        // sujet partagé entre la version FR et la version EN
  title: "Titre de l'article",
  description: "Résumé en une ou deux phrases (utilisé par Google et les partages).",
  date: "2026-12-20",          // date de publication, AAAA-MM-JJ
  readTime: 5,                 // durée de lecture estimée, en minutes
  category: "Comprendre",      // FR : Comprendre, Entretien, Tutoriels — EN : Understanding, Maintenance, Tutorials
  icon: "❄️",                 // emoji affiché sur la carte
  faq: [                       // facultatif, 0 à 4 questions
    { q: "Question ?", a: "Réponse courte." },
  ],
  content: [ /* blocs du texte, voir ci-dessous */ ],
},
```

Blocs possibles dans `content` :

- `{ type: "p", text: "Paragraphe." }`
- `{ type: "h2", text: "Titre de section" }` — à partir de 3 sections, un sommaire se crée tout seul
- `{ type: "list", items: ["Point 1", "Point 2"] }`
- `{ type: "tip", text: "Conseil." }`
- `{ type: "warning", text: "Avertissement." }`
- `{ type: "video", videoId: "ID_YOUTUBE", title: "Titre" }`
- `{ type: "instagram", url: "https://www.instagram.com/p/..." }`

Liens dans le texte : écris `[texte du lien](/slug)` dans un `p`, une `list`, un `tip`, un `warning` ou une réponse de FAQ.

Pour la version anglaise, crée un second article avec le **même `pair`**, `lang: "en"` et un `slug` en anglais. Les balises de langue pour Google et le bouton FR/EN se font avec `pair`.

À faire aussi :

- **Guide et liens « Pour aller plus loin »** (facultatif) : dans `src/data/guide.js`, ajoute le `pair` dans `GUIDE_SECTIONS` pour le faire apparaître dans `/guide`, et dans `RELATED_PAIRS` pour les 3 liens de fin d'article.
- **Image de couverture** : voir la section suivante.
- **Date de modification** : voir la section suivante.

## Ajouter une image

L'image de couverture est une image de sujet : un fichier par `pair`, pour les deux langues.

1. Crée le fichier `public/og/<pair>.jpg` (exemple : `public/og/winter-range.jpg`).
2. Format : **1200 × 630 pixels**, JPEG, sans filigrane.
3. Ajoute son texte alternatif dans `src/data/imageAlts.js`, pour `fr` et `en` :

```js
"mon-pair": {
  fr: "Batterie bleue à côté d'une jauge",
  en: "Blue battery next to a gauge",
},
```

Sans texte alternatif, le titre de l'article sert de texte alternatif.

Même image que pour les partages : pas d'autre fichier à créer. Pour utiliser une image propre à un seul article, ajoute `image: "/og/mon-image.jpg"` dans l'article ; `pair` reste utile pour la langue et le guide.

## Mettre à jour la date de modification

Quand tu changes le texte d'un article déjà publié, ajoute ou mets à jour le champ `updated` :

```js
date: "2026-12-14",
updated: "2026-12-20",   // AAAA-MM-JJ, date du jour où le texte change
```

Sans champ `updated`, Google reçoit la date de publication (`date`) comme date de modification. Ne mets pas de date pour un simple changement de mise en forme.

## Mettre en ligne

```bash
git add -A
git commit -m "Article : titre du nouvel article"
git push origin main
```

Cloudflare Pages reconstruit le site et le publie. Compte quelques minutes.
Vérifie ensuite la nouvelle adresse sur https://blog.batlife.app et renvoie `sitemap.xml` dans Google Search Console si tu as ajouté des pages.
