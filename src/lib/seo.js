// ============================================================
// Métadonnées SEO — source unique de vérité.
// Utilisée à la fois par :
//   - scripts/prerender.mjs  (HTML statique généré au build)
//   - src/components/SEO.jsx (mise à jour lors de la navigation)
// Toute nouvelle page/route doit être décrite ici.
// ============================================================
import articles, { articlesBySlug } from "../data/articles.js";

// Vidéos YouTube de présentation BatLife (34 s) affichées sur l'accueil.
// Titre, description et date de publication viennent de la chaîne « BatLife Appli ».
const HOME_VIDEOS = {
  fr: {
    id: "Le18WVFCVv4",
    name: "BatLife — suivez la santé de votre batterie de VAE",
    description:
      "BatLife en 30 secondes : suivez votre autonomie, enregistrez vos trajets GPS, consultez vos statistiques, échangez avec le coach batterie, gagnez des badges et utilisez les outils d'entretien.",
    uploadDate: "2026-12-31T11:50:59+00:00",
  },
  en: {
    id: "WXSuj4BV2ZM",
    name: "BatLife — track your e-bike battery health",
    description:
      "BatLife in 30 seconds: track your range, record GPS rides, check your stats, meet the battery coach, earn badges and use the handy tools.",
    uploadDate: "2026-12-31T13:04:49+00:00",
  },
};

export const SITE = {
  name: "BatLife",
  url: "https://blog.batlife.app",
  defaultDescription:
    "BatLife prolonge la durée de vie de votre batterie de vélo ou trottinette électrique. Guides gratuits : hivernage, calibration, SoH, installation iPhone & Android.",
  defaultImage: "/og-cover.png",
  locale: "fr_FR",
};

const abs = (p) => new URL(p, SITE.url).href;

// Image de couverture d'un article : champ `image` sinon image du sujet (`pair`).
export const coverFor = (article) =>
  article?.image || (article?.pair ? `/og/${article.pair}.jpg` : null);

// Image légère pour les cartes (600 × 315, WebP), générée par scripts/make-cards.mjs.
// Si l'article a une image `image` sur mesure, on garde cette image.
export const cardCoverFor = (article) =>
  article?.image || (article?.pair ? `/og/card/${article.pair}.webp` : null);

// Date de mise à jour d'un article : champ `updated` (AAAA-MM-JJ) si le texte a changé,
// sinon la date de publication `date`. Aucune date n'est inventée.
export const modifiedFor = (article) => article?.updated || article?.date || null;

// Correspondance entre les slugs des langues d'un même article, déduite du champ `pair`.
// Utilisée ici (hreflang) et par LanguageSwitcher : rien à maintenir à la main.
export const slugTranslations = (() => {
  const byPair = new Map();
  for (const article of articles) {
    if (!article.pair) continue;
    if (!byPair.has(article.pair)) byPair.set(article.pair, {});
    byPair.get(article.pair)[article.lang] = article.slug;
  }
  const map = {};
  for (const langs of byPair.values()) {
    for (const [fromLang, slug] of Object.entries(langs)) {
      const other = Object.entries(langs).find(([lang]) => lang !== fromLang);
      if (other) map[slug] = other[1];
    }
  }
  return map;
})();

/**
 * Retourne les métadonnées complètes d'une route (chemin sans origine).
 * { title, description, canonical, robots, ogType, image, publishedTime, modifiedTime, alternates, jsonld }
 */
export function headForRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const canonical = abs(path);
  const alternatesFor = (frPath, enPath) => [
    { hreflang: "fr", href: abs(frPath) },
    { hreflang: "en", href: abs(enPath) },
    { hreflang: "x-default", href: abs(frPath) },
  ];

  const base = {
    description: SITE.defaultDescription,
    canonical,
    robots: "index, follow",
    ogType: "website",
    image: abs(SITE.defaultImage),
    publishedTime: null,
    modifiedTime: null,
    lang: "fr",
    ogLocale: "fr_FR",
    alternates: [],
  };

  // 1. Page d'accueil = liste des articles FR ; liste EN sur /en/articles.
  if (path === "/" || path === "/en/articles") {
    const isEn = path === "/en/articles";
    const title = isEn
      ? `The BatLife blog: e-bike & scooter battery guides | ${SITE.name}`
      : `Blog : guides batterie VAE & trottinette | ${SITE.name}`;
    const description = isEn
      ? "Tutorials and care tips to make your e-bike or scooter battery last longer: winter storage, calibration, SoH, installing the app."
      : "Tutoriels et conseils d'entretien pour prolonger la durée de vie de votre batterie : hivernage, calibration, SoH, installation de l'app.";
    const video = HOME_VIDEOS[isEn ? "en" : "fr"];
    return {
      ...base,
      title,
      description,
      alternates: alternatesFor("/", "/en/articles"),
      lang: isEn ? "en" : "fr",
      ogLocale: isEn ? "en_US" : "fr_FR",
      jsonld: {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Blog",
            name: isEn ? `The ${SITE.name} blog` : `Le blog ${SITE.name}`,
            url: canonical,
            description,
            inLanguage: isEn ? "en-US" : "fr-FR",
            blogPost: articles
              .filter((a) => a.lang === (isEn ? "en" : "fr"))
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((a) => ({
                "@type": "BlogPosting",
                headline: a.title,
                url: abs(`/${a.slug}`),
                datePublished: a.date,
                dateModified: modifiedFor(a),
              })),
          },
          // Vidéo de présentation de l'accueil, dans la langue de la page.
          {
            "@type": "VideoObject",
            name: video.name,
            description: video.description,
            thumbnailUrl: [`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`],
            uploadDate: video.uploadDate,
            duration: "PT34S",
            embedUrl: `https://www.youtube.com/embed/${video.id}`,
            publisher: {
              "@type": "Organization",
              name: SITE.name,
              url: abs("/"),
              logo: { "@type": "ImageObject", url: abs("/icon-512.png") },
            },
          },
        ],
      },
    };
  }

  // 2b. Page « Guide complet » — FR sur /guide, EN sur /en/guide.
  if (path === "/guide" || path === "/en/guide") {
    const isEn = path === "/en/guide";
    const title = isEn
      ? `The complete e-bike battery guide | ${SITE.name}`
      : `Guide complet de la batterie VAE | ${SITE.name}`;
    const description = isEn
      ? "The complete guide: understanding SoH, winter storage, calibration, checking a used battery, using BatLife. Every article in order."
      : "Le guide complet : comprendre le SoH, l'hivernage, la calibration, vérifier une batterie d'occasion, utiliser BatLife. Tous les articles dans l'ordre.";
    return {
      ...base,
      title,
      description,
      lang: isEn ? "en" : "fr",
      ogLocale: isEn ? "en_US" : "fr_FR",
      alternates: alternatesFor("/guide", "/en/guide"),
      jsonld: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: isEn ? "The complete e-bike battery guide" : "Guide complet de la batterie VAE",
        url: canonical,
        description,
        inLanguage: isEn ? "en-US" : "fr-FR",
      },
    };
  }

  // 2c. Page « À propos » — FR sur /a-propos, EN sur /en/about.
  if (path === "/a-propos" || path === "/en/about") {
    const isEn = path === "/en/about";
    const title = isEn ? `About BatLife | ${SITE.name}` : `À propos | ${SITE.name}`;
    const description = isEn
      ? "Who writes the BatLife blog: Marc P., creator of the app. A free blog, with no ads and no data collection."
      : "Qui écrit sur le blog BatLife : Marc P., créateur de l'application. Un blog gratuit, sans publicité et sans collecte de données.";
    return {
      ...base,
      title,
      description,
      lang: isEn ? "en" : "fr",
      ogLocale: isEn ? "en_US" : "fr_FR",
      alternates: alternatesFor("/a-propos", "/en/about"),
      jsonld: {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: title,
        url: canonical,
        description,
        inLanguage: isEn ? "en-US" : "fr-FR",
        mainEntity: { "@type": "Organization", name: SITE.name, url: abs("/") },
      },
    };
  }

  // 3. Page d'article individuel
  const slug = path.startsWith("/") ? path.substring(1) : path;
  const article = articlesBySlug.get(slug);

  if (article) {
    const isFr = article.lang === "fr";
    const counterpartSlug = slugTranslations[slug];
    
    // ➕ NOUVEAU : Génération des balises hreflang (alternates)
    const alternates = [];
    // Auto-référence (recommandé par Google : chaque page se liste elle-même)
    alternates.push({ hreflang: isFr ? "fr" : "en", href: canonical });
    if (counterpartSlug) {
      // Lien vers la version alternative (EN si on est en FR, FR si on est en EN)
      alternates.push({
        hreflang: isFr ? "en" : "fr",
        href: abs(`/${counterpartSlug}`),
      });
      // Lien x-default (indique à Google la version principale, ici le FR)
      alternates.push({
        hreflang: "x-default",
        href: isFr ? canonical : abs(`/${counterpartSlug}`),
      });
    }

    // Image de partage : déduite du sujet (`pair`), avec possibilité de la surcharger par `image`.
    const image = coverFor(article) || SITE.defaultImage;
    const articleNode = {
      "@type": "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.date,
      dateModified: modifiedFor(article),
      image: abs(image),
      inLanguage: isFr ? "fr-FR" : "en-US",
      author: { "@type": "Organization", name: SITE.name, url: abs("/") },
      publisher: {
        "@type": "Organization",
        name: SITE.name,
        logo: { "@type": "ImageObject", url: abs("/icon-512.png") },
      },
      mainEntityOfPage: canonical,
    };
    const faqNode = article.faq?.length
      ? {
          "@type": "FAQPage",
          mainEntity: article.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

    return {
      ...base,
      // Titre d'onglet court si l'article a un champ `seoTitle` (le titre long reste le h1).
      title: `${article.seoTitle || article.title} | ${SITE.name}`,
      description: article.description,
      ogType: "article",
      publishedTime: article.date,
      modifiedTime: modifiedFor(article),
      lang: isFr ? "fr" : "en",
      ogLocale: isFr ? "fr_FR" : "en_US",
      image: abs(image),
      alternates,
      jsonld: faqNode
        ? { "@context": "https://schema.org", "@graph": [articleNode, faqNode] }
        : { "@context": "https://schema.org", ...articleNode },
    };
  }

  // 4. Route inconnue → page 404 (non indexable)
  return {
    ...base,
    title: `Page introuvable | ${SITE.name}`,
    robots: "noindex, nofollow",
    jsonld: null,
  };
}
