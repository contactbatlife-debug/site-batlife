// Paramètres UTM des liens partagés sur les réseaux sociaux.
// Le canal d'arrivée (utm_source de l'adresse) est reporté sur les liens vers l'appli dans main.jsx.

// Lien d'un article à partager : utm_source = canal (linkedin, copy, share),
// utm_medium = social, utm_campaign = article_<slug>.
export function socialShareUrl(url, channel, slug) {
  if (!url) return "";
  const u = new URL(url);
  u.search = "";
  u.hash = "";
  u.searchParams.set("utm_source", channel);
  u.searchParams.set("utm_medium", "social");
  u.searchParams.set("utm_campaign", `article_${slug}`);
  return u.toString();
}
