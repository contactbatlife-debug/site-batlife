import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import articles from "../data/articles";
import ArticleCard from "../components/ArticleCard";

// Les catégories anglaises sont les mêmes thèmes que les françaises :
// on les regroupe sous un seul libellé quand on affiche les deux langues.
const CATEGORY_LABELS = {
  Maintenance: "Entretien",
  Tutorials: "Tutoriels",
  Understanding: "Comprendre",
};
const labelOf = (article) => CATEGORY_LABELS[article.category] || article.category;

const LANGS = [
  { key: "all", label: "FR + EN" },
  { key: "fr", label: "FR" },
  { key: "en", label: "EN" },
];

export default function Blog({ uiLang = "fr", onChangeLang }) {
  const [query, setQuery] = useState("");
  // Langue de départ : le paramètre ?lang=fr|en (lien depuis l'accueil), sinon celle de l'application.
  // Les filtres la mettent ensuite à jour.
  const { search } = useLocation();
  const langParam = new URLSearchParams(search).get("lang");
  const startLang = langParam === "en" || langParam === "fr" ? langParam : null;
  const navigate = useNavigate();
  // Interface française : on démarre sur les articles FR (pas de doublons FR + EN).
  const [lang, setLang] = useState(startLang || (uiLang === "en" ? "en" : "fr"));
  const [category, setCategory] = useState(null); // null = tous les thèmes

  const isEn = lang === "en";

  useEffect(() => {
    document.documentElement.lang = isEn ? "en" : "fr";
  }, [isEn]);

  const pickLang = (key) => {
    setLang(key);
    setCategory(null);
    onChangeLang?.(key === "en" ? "en" : "fr");
    // L'adresse suit le filtre choisi : /articles?lang=en ou /articles pour FR + EN.
    navigate(key === "all" ? "/articles" : `/articles?lang=${key}`, { replace: true });
  };
  // Textes de la page : ils suivent la langue choisie.
  const t = isEn
    ? {
      title: "The BatLife blog",
      subtitle: "Guides, tutorials and tips to make your battery last longer.",
      search: "Search an article…",
      language: "Language:",
      theme: "Theme:",
      all: "All",
      empty: "No article matches your search.",
      count: (n) => `${n} article${n > 1 ? "s" : ""}`,
    }
    : {
      title: "Le blog BatLife",
      subtitle: "Guides, tutoriels et conseils pour prolonger la durée de vie de votre batterie.",
      search: "Rechercher un article…",
      language: "Langue :",
      theme: "Thème :",
      all: "Tous",
      empty: "Aucun article ne correspond à votre recherche.",
      count: (n) => `${n} article${n > 1 ? "s" : ""}`,
    };
  const allLabel = t.all;
  // En anglais, on garde les noms de catégories anglais ; sinon, les libellés français.
  const themeLabel = (article) => (isEn ? article.category : labelOf(article));

  const byLang = useMemo(
    () => (lang === "all" ? articles : articles.filter(a => a.lang === lang)),
    [lang]
  );

  const categories = useMemo(
    () => [...new Set([...byLang].sort((a, b) => b.date.localeCompare(a.date)).map(themeLabel))],
    [byLang, lang]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...byLang]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter(a => category === null || themeLabel(a) === category)
      .filter(a => !q || a.title.toLowerCase().includes(q) || a.description.toLowerCase().includes(q));
  }, [byLang, query, category, lang]);

  const chipActive = {
    background: "linear-gradient(135deg,rgba(56,189,248,0.25),rgba(99,102,241,0.2))",
    border: "0.5px solid rgba(56,189,248,0.5)",
    color: "var(--accent-cyan)",
  };
  const chipIdle = {
    background: "rgba(255,255,255,0.04)",
    border: "0.5px solid rgba(255,255,255,0.1)",
    color: "var(--text-secondary)",
  };

  return (
    <div className="space-y-6 pb-8">
      <header className="fade-up">
        <h1 className="text-2xl font-black mb-2" style={{
          background: "linear-gradient(135deg,#38bdf8,#818cf8)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>{t.title}</h1>
        <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
          {t.subtitle}
        </p>
      </header>

      {/* Recherche + filtres */}
      <div className="space-y-3 fade-up" style={{ animationDelay: "80ms" }}>
        <input type="search" value={query} onChange={e => setQuery(e.target.value)}
          placeholder={t.search}
          aria-label={t.search}
          className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
          style={{ background: "var(--bg-input)", border: "var(--border-input)", color: "var(--text-primary)" }} />

        {/* Langue */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold" style={{ color: "var(--text-label)" }}>
            {t.language}
          </span>
          {LANGS.map(l => (
            <button key={l.key} onClick={() => pickLang(l.key)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={lang === l.key ? chipActive : chipIdle}>
              {l.label}
            </button>
          ))}
        </div>

        {/* Thème */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold" style={{ color: "var(--text-label)" }}>
            {t.theme}
          </span>
          {[allLabel, ...categories].map(c => {
            const value = c === allLabel ? null : c;
            return (
              <button key={c} onClick={() => setCategory(value)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                style={category === value ? chipActive : chipIdle}>
                {c}
              </button>
            );
          })}
        </div>

        <p className="text-xs" style={{ color: "var(--text-label)" }}>
          {t.count(filtered.length)}
        </p>
      </div>

      {filtered.length > 0 ? (
        <div className="grid sm:grid-cols-2 gap-3">
          {filtered.map((a, i) => <ArticleCard key={a.slug} article={a} delay={i * 50} headingLevel="h2" />)}
        </div>
      ) : (
        <div className="text-center py-12 rounded-2xl" style={{ background: "var(--bg-card)", border: "var(--border-card)" }}>
          <div className="text-3xl mb-2">🔍</div>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{t.empty}</p>
        </div>
      )}
    </div>
  );
}
