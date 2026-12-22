// ============================================================
// Métadonnées SEO — source unique de vérité.
// Utilisée à la fois par :
//   - scripts/prerender.mjs  (HTML statique généré au build)
//   - src/components/SEO.jsx (mise à jour lors de la navigation)
// Toute nouvelle page/route doit être décrite ici.
// ============================================================
import articles, { articlesBySlug } from "../data/articles.js";
import { langParam } from "./lang.js";

export const SITE = {
  name: "BatLife",
  url: "https://blog.batlife.app",
  defaultTitle: "BatLife — santé et autonomie de votre batterie VAE",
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
export function headForRoute(pathname, search = "") {
  const path = pathname.replace(/\/+$/, "") || "/";
  // Langue lue dans l'adresse (?lang=en) pour /articles, /guide et /a-propos.
  const queryLang = langParam(search);
  const canonical = abs(path);
  const alternatesFor = (frUrl, enUrl) => [
    { hreflang: "fr", href: frUrl },
    { hreflang: "en", href: enUrl },
    { hreflang: "x-default", href: frUrl },
  ];

  const base = {
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    canonical,
    robots: "index, follow",
    ogType: "website",
    image: abs(SITE.defaultImage),
    publishedTime: null,
    modifiedTime: null,
    lang: "fr",
    ogLocale: "fr_FR",
    alternates: [], // ➕ NOUVEAU
    jsonld: {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.name,
      url: abs("/"),
      description: SITE.defaultDescription,
      inLanguage: "fr-FR",
    },
  };

  // 1. Page d'accueil
  if (path === "/") return base;

  // 2. Page de liste des articles — texte FR par défaut, EN avec ?lang=en.
  // Le canonique reste /articles dans les deux cas : ?lang= n'est qu'un filtre.
  if (path === "/articles") {
    const isEn = queryLang === "en";
    const title = isEn
      ? `The BatLife blog: e-bike & scooter battery guides | ${SITE.name}`
      : `Blog : guides batterie VAE & trottinette | ${SITE.name}`;
    const description = isEn
      ? "Tutorials and care tips to make your e-bike or scooter battery last longer: winter storage, calibration, SoH, installing the app."
      : "Tutoriels et conseils d'entretien pour prolonger la durée de vie de votre batterie : hivernage, calibration, SoH, installation de l'app.";
    return {
      ...base,
      title,
      description,
      lang: isEn ? "en" : "fr",
      ogLocale: isEn ? "en_US" : "fr_FR",
      jsonld: {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: isEn ? `The ${SITE.name} blog` : `Le blog ${SITE.name}`,
        url: canonical,
        description,
        inLanguage: isEn ? "en-US" : "fr-FR",
        blogPost: [...articles]
          .sort((a, b) => b.date.localeCompare(a.date))
          .map((a) => ({
            "@type": "BlogPosting",
            headline: a.title,
            url: abs(`/${a.slug}`),
            datePublished: a.date,
            dateModified: modifiedFor(a),
          })),
      },
    };
  }

  // 2b. Page « Guide complet » — texte FR par défaut, EN avec ?lang=en
  if (path === "/guide") {
    const isEn = queryLang === "en";
    const title = isEn
      ? `The complete e-bike battery guide | ${SITE.name}`
      : `Guide complet de la batterie VAE | ${SITE.name}`;
    const description = isEn
      ? "The complete guide: understanding SoH, winter storage, calibration, checking a used battery, using BatLife. Every article in order."
      : "Le guide complet : comprendre le SoH, l'hivernage, la calibration, vérifier une batterie d'occasion, utiliser BatLife. Tous les articles dans l'ordre.";
    const enUrl = abs("/guide?lang=en");
    return {
      ...base,
      title,
      description,
      canonical: isEn ? enUrl : canonical,
      lang: isEn ? "en" : "fr",
      ogLocale: isEn ? "en_US" : "fr_FR",
      alternates: alternatesFor(canonical, enUrl),
      jsonld: {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: isEn ? "The complete e-bike battery guide" : "Guide complet de la batterie VAE",
        url: isEn ? enUrl : canonical,
        description,
        inLanguage: isEn ? "en-US" : "fr-FR",
      },
    };
  }

  // 2c. Page « À propos » — texte FR par défaut, EN avec ?lang=en
  if (path === "/a-propos") {
    const isEn = queryLang === "en";
    const title = isEn ? `About BatLife | ${SITE.name}` : `À propos | ${SITE.name}`;
    const description = isEn
      ? "Who writes the BatLife blog: Marc P., creator of the app. A free blog, with no ads and no data collection."
      : "Qui écrit sur le blog BatLife : Marc P., créateur de l'application. Un blog gratuit, sans publicité et sans collecte de données.";
    const enUrl = abs("/a-propos?lang=en");
    return {
      ...base,
      title,
      description,
      canonical: isEn ? enUrl : canonical,
      lang: isEn ? "en" : "fr",
      ogLocale: isEn ? "en_US" : "fr_FR",
      alternates: alternatesFor(canonical, enUrl),
      jsonld: {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: title,
        url: isEn ? enUrl : canonical,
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
        logo: { "@type": "ImageObject", url: abs("/favicon.svg") },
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
