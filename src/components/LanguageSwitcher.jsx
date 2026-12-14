import { useLocation, Link } from "react-router-dom";
import articles from "../data/articles";
import { slugTranslations } from "../lib/seo";

// La correspondance FR ↔ EN vient de src/lib/seo.js : une seule source,
// donc jamais de bouton de langue sans balise hreflang correspondante.
export default function LanguageSwitcher() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/+|\/+$/g, "");

  if (!slug || !slugTranslations[slug]) return null;

  const current = articles.find(a => a.slug === slug);
  const isFr = current?.lang !== "en";

  return (
    <Link
      to={`/${slugTranslations[slug]}`}
      title={isFr ? "Read in English" : "Lire en français"}
      lang={isFr ? "en" : "fr"}
      className="flex shrink-0 items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap"
      style={{
        background: "rgba(56,189,248,0.1)",
        border: "0.5px solid rgba(56,189,248,0.3)",
        color: "var(--accent-cyan)",
      }}
    >
      🌐 {isFr ? "EN" : "FR"}
    </Link>
  );
}
