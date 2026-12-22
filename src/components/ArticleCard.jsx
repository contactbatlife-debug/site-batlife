import { Link } from "react-router-dom";
import { cardCoverFor } from "../lib/seo";
import { imageAlt } from "../data/imageAlts";

export function formatDate(date, lang = "fr") {
  // "T12:00:00" évite le décalage d'un jour dans les fuseaux derrière UTC
  // La langue de l'article donne la langue de la date (un article EN affiche "5 December 2026").
  const locale = lang === "en" ? "en-GB" : "fr-FR";
  return new Date(`${date}T12:00:00`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
}

export default function ArticleCard({ article, delay = 0, headingLevel = "h3" }) {
  const Heading = headingLevel;
  const cover = cardCoverFor(article);
  return (
    // ✅ Correction : suppression de "/blog/" dans le lien
    <Link to={`/${article.slug}`}
      className="block rounded-2xl p-4 transition-all hover:-translate-y-0.5 fade-up"
      style={{
        background: "var(--bg-card)", border: "var(--border-card)", borderTop: "var(--border-top)",
        boxShadow: "var(--shadow-card)", animationDelay: `${delay}ms`,
      }}>
      {cover && (
        <img src={cover} alt={imageAlt(article)} width="600" height="315" loading="lazy" decoding="async"
          className="w-full rounded-xl mb-3 object-cover" style={{ aspectRatio: "1200 / 630" }} />
      )}
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xl">{article.icon}</span>
        <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: "rgba(56,189,248,0.1)", border: "0.5px solid rgba(56,189,248,0.3)", color: "var(--accent-cyan)" }}>
          {article.category}
        </span>
      </div>
      <Heading className="font-semibold leading-snug mb-1" style={{ color: "var(--text-primary)" }}>{article.title}</Heading>
      <p className="text-sm leading-snug mb-3" style={{ color: "var(--text-secondary)" }}>{article.description}</p>
      <div className="flex items-center justify-between text-xs" style={{ color: "var(--text-label)" }}>
        <span>{formatDate(article.date, article.lang)} · {article.readTime} min</span>
        <span style={{ color: "var(--accent-cyan)" }}>{article.lang === "en" ? "Read →" : "Lire →"}</span>
      </div>
    </Link>
  );
}