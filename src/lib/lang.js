// Langue portée par l'adresse (?lang=en|fr) : ancien paramètre, encore lu pour rediriger.
export const langParam = (search = "") => {
  const value = new URLSearchParams(search).get("lang");
  return value === "en" || value === "fr" ? value : null;
};

// Pages dont la langue suit uniquement l'adresse :
// FR sans préfixe (/articles, /guide, /a-propos), EN sous /en/ (/en/articles, /en/guide, /en/about).
export const URL_LANG_PAGES = [
  "/articles",
  "/guide",
  "/a-propos",
  "/en/articles",
  "/en/guide",
  "/en/about",
];

// Correspondance FR ↔ EN des pages bilingues (une seule source pour toute l'application).
const EN_PATHS = {
  "/articles": "/en/articles",
  "/guide": "/en/guide",
  "/a-propos": "/en/about",
};
const FR_PATHS = Object.fromEntries(Object.entries(EN_PATHS).map(([fr, en]) => [en, fr]));

// Langue d'une page bilingue d'après son adresse : "en" pour /en/..., "fr" sinon.
export const langFromPath = (path = "/") => (FR_PATHS[path] ? "en" : "fr");

// Adresse de la même page dans l'autre langue.
export const withLang = (path, isEn) => {
  const clean = path.replace(/\/+$/, "") || "/";
  return isEn ? (EN_PATHS[clean] || clean) : (FR_PATHS[clean] || clean);
};
