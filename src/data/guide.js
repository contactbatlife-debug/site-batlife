// Plan du guide : ordre de lecture conseillé, et liens entre sujets voisins.
// Les sujets sont désignés par leur champ `pair` : le slug et le titre sont
// retrouvés dans articles.js pour la langue demandée.
import articles from "./articles.js";

// Sections de la page /guide, dans l'ordre de lecture.
export const GUIDE_SECTIONS = [
  {
    key: "understand",
    fr: "1. Comprendre votre batterie",
    en: "1. Understand your battery",
    pairs: ["soh", "lifespan", "battery-voltage", "wh-km", "drains-itself", "winter-range"],
  },
  {
    key: "care",
    fr: "2. Entretien et calibrage",
    en: "2. Care and calibration",
    pairs: ["calibration", "winter-storage", "plugged-in", "reset", "wont-charge"],
  },
  {
    key: "buy",
    fr: "3. Acheter et vérifier une batterie",
    en: "3. Buying and checking a battery",
    pairs: ["used-battery", "replacement-cost"],
  },
  {
    key: "app",
    fr: "4. Utiliser BatLife",
    en: "4. Using BatLife",
    pairs: ["install-app", "configure-app"],
  },
  {
    key: "safety",
    fr: "5. Sécurité",
    en: "5. Safety",
    pairs: ["battery-safety"],
  },
];

// Sujets voisins : lien « Pour aller plus loin » en fin d'article.
export const RELATED_PAIRS = {
  soh: ["lifespan", "calibration", "used-battery"],
  lifespan: ["soh", "wh-km", "replacement-cost"],
  "battery-voltage": ["wh-km", "replacement-cost", "calibration"],
  "wh-km": ["battery-voltage", "winter-range", "soh"],
  "drains-itself": ["lifespan", "plugged-in", "reset"],
  "winter-range": ["winter-storage", "calibration", "lifespan"],
  calibration: ["soh", "wh-km", "battery-voltage"],
  "winter-storage": ["winter-range", "plugged-in", "drains-itself"],
  "plugged-in": ["winter-storage", "reset", "drains-itself"],
  reset: ["drains-itself", "plugged-in", "lifespan"],
  "used-battery": ["soh", "calibration", "replacement-cost"],
  "replacement-cost": ["lifespan", "used-battery", "soh"],
  "install-app": ["configure-app", "soh", "calibration"],
  "configure-app": ["install-app", "calibration", "soh"],
  "battery-safety": ["plugged-in", "reset", "lifespan"],
  "wont-charge": ["reset", "battery-safety", "replacement-cost"],
};

const byPair = new Map();
for (const a of articles) {
  if (!a.pair) continue;
  if (!byPair.has(a.pair)) byPair.set(a.pair, {});
  byPair.get(a.pair)[a.lang] = a;
}

// Article d'un sujet dans une langue donnée ; repli sur le français s'il n'existe pas.
export function articleForPair(pair, lang) {
  const entry = byPair.get(pair);
  if (!entry) return null;
  return entry[lang] || entry.fr || entry.en || null;
}

// Liste d'articles voisins pour le bloc « Pour aller plus loin ».
export function relatedFor(article) {
  const pairs = RELATED_PAIRS[article?.pair] || [];
  return pairs
    .map((p) => articleForPair(p, article.lang))
    .filter((a) => a && a.slug !== article.slug);
}
