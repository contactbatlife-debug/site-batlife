// Langue portée par l'adresse (?lang=en|fr) : ancien paramètre, encore lu pour rediriger.
export const langParam = (search = "") => {
  const value = new URLSearchParams(search).get("lang");
  return value === "en" || value === "fr" ? value : null;
};

// Correspondance FR ↔ EN des pages bilingues (une seule source pour toute l'application).
const EN_PATHS = {
  "/": "/en/articles",
  "/guide": "/en/guide",
  "/a-propos": "/en/about",
};
const FR_PATHS = Object.fromEntries(Object.entries(EN_PATHS).map(([fr, en]) => [en, fr]));

// Pages dont la langue suit uniquement l'adresse (FR et EN).
export const URL_LANG_PAGES = [...Object.keys(EN_PATHS), ...Object.values(EN_PATHS)];

// Langue d'une page bilingue d'après son adresse : "en" pour /en/..., "fr" sinon.
export const langFromPath = (path = "/") => (FR_PATHS[path] ? "en" : "fr");

// Adresse de la même page dans l'autre langue.
export const withLang = (path, isEn) => {
  const clean = path.replace(/\/+$/, "") || "/";
  return isEn ? (EN_PATHS[clean] || clean) : (FR_PATHS[clean] || clean);
};
