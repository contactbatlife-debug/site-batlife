// Langue portée par l'adresse (?lang=en|fr) : un seul endroit pour lire et écrire ce paramètre.
export const langParam = (search = "") => {
  const value = new URLSearchParams(search).get("lang");
  return value === "en" || value === "fr" ? value : null;
};

// Pages dont la langue suit uniquement l'adresse : FR sans paramètre, EN avec ?lang=en.
export const URL_LANG_PAGES = ["/articles", "/guide", "/a-propos"];

export const withLang = (path, isEn) => (isEn ? `${path}?lang=en` : path);
