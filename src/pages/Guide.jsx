import { Link } from "react-router-dom";
import { GUIDE_SECTIONS, articleForPair } from "../data/guide";
import { withLang } from "../lib/lang";

const T = {
  fr: {
    title: "Le guide complet de la batterie VAE",
    intro:
      "Par où commencer ? Voici l'ordre conseillé : comprendre votre batterie, l'entretenir, vérifier avant d'acheter, puis utiliser BatLife au quotidien.",
    read: "min de lecture",
    all: "Tout le blog →",
  },
  en: {
    title: "The complete guide to your e-bike battery",
    intro:
      "Where to start? Here is the recommended order: understand your battery, care for it, check it before buying, then use BatLife every day.",
    read: "min read",
    all: "All articles →",
  },
};

export default function Guide({ uiLang = "fr" }) {
  const isEn = uiLang === "en";
  const lang = isEn ? "en" : "fr";
  const t = T[lang];

  return (
    <div className="space-y-8 pb-8">
      <header className="fade-up">
        <h1
          className="text-2xl sm:text-3xl font-black leading-tight mb-3"
          style={{
            background: "linear-gradient(135deg,#38bdf8,#818cf8,#4ade80)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {t.title}
        </h1>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {t.intro}
        </p>
      </header>

      {GUIDE_SECTIONS.map((section, si) => (
        <section key={section.key} className="fade-up" style={{ animationDelay: `${si * 60}ms` }}>
          <h2 className="text-lg font-bold mb-3" style={{ color: "var(--text-primary)" }}>
            {section[lang]}
          </h2>
          <ol className="space-y-2">
            {section.pairs.map((pair) => {
              const article = articleForPair(pair, lang);
              if (!article) return null;
              return (
                <li key={pair}>
                  <Link
                    to={`/${article.slug}`}
                    className="flex items-start gap-3 rounded-xl p-3 transition-all hover:-translate-y-0.5"
                    style={{ background: "var(--bg-card)", border: "var(--border-card)" }}
                  >
                    <span className="text-xl shrink-0" aria-hidden>{article.icon}</span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold leading-snug" style={{ color: "var(--text-primary)" }}>
                        {article.title}
                      </span>
                      <span className="block text-xs mt-1" style={{ color: "var(--text-label)" }}>
                        {article.readTime} {t.read}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}

      <p className="text-sm fade-up">
        <Link to={withLang("/articles", isEn)} className="font-semibold" style={{ color: "var(--accent-cyan)" }}>{t.all}</Link>
      </p>
    </div>
  );
}
