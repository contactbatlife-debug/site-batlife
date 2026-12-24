import { useCallback, useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SEO from "./components/SEO";
import { articlesBySlug } from "./data/articles";
import { langFromPath, langParam, URL_LANG_PAGES, withLang } from "./lib/lang";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Article from "./pages/Article";
import Guide from "./pages/Guide";
import About from "./pages/About";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="text-center py-20 fade-up">
      <div className="text-5xl mb-4">🔍</div>
      <h1 className="text-xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>Page introuvable</h1>
      <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>Cette page n'existe pas ou a été déplacée.</p>
      <Link to="/" className="px-4 py-2 rounded-xl font-semibold text-sm"
        style={{ background: "linear-gradient(135deg,rgba(56,189,248,0.2),rgba(99,102,241,0.15))", border: "0.5px solid rgba(56,189,248,0.4)", color: "var(--accent-cyan)" }}>
        ← Retour à l'accueil
      </Link>
    </div>
  );
}

const LANG_KEY = "batlife-blog-lang";

export default function App() {
  const [uiLang, setUiLang] = useState(() => {
    if (typeof window === "undefined") return "fr";
    try {
      return localStorage.getItem(LANG_KEY) === "en" ? "en" : "fr";
    } catch {
      return "fr";
    }
  });
  const changeLang = useCallback((next) => {
    const value = next === "en" ? "en" : "fr";
    setUiLang(value);
    try {
      localStorage.setItem(LANG_KEY, value);
    } catch {
      // Stockage indisponible (navigation privée) : le choix reste valable pour la page.
    }
  }, []);
  // Langue du menu, du pied de page et des pages :
  // - un article suit sa propre langue ;
  // - /articles, /guide et /a-propos suivent uniquement l'adresse (FR sans préfixe, EN sous /en/) ;
  // - le reste suit la langue du visiteur (localStorage).
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const currentArticle = articlesBySlug.get(pathname.replace(/^\/+/, ""));
  const cleanPath = pathname.replace(/\/+$/, "") || "/";
  const urlOnly = URL_LANG_PAGES.includes(cleanPath);
  const viewLang = currentArticle?.lang || (urlOnly ? langFromPath(cleanPath) : uiLang);
  // Anciennes adresses ?lang=en|fr → redirection vers la vraie adresse /en/... ou /...
  useEffect(() => {
    if (!urlOnly) return;
    const query = langParam(search);
    if (!query) return;
    const pathLang = langFromPath(cleanPath);
    if (query !== pathLang) navigate(withLang(cleanPath, query === "en"), { replace: true });
  }, [urlOnly, cleanPath, search, navigate]);
  // Bouton 🌐 : choix explicite. Sur les pages bilingues, il mène à l'adresse de l'autre langue.
  const toggleViewLang = useCallback(() => {
    if (urlOnly) {
      navigate(withLang(cleanPath, langFromPath(cleanPath) === "fr"));
      return;
    }
    changeLang(viewLang === "en" ? "fr" : "en");
  }, [urlOnly, viewLang, cleanPath, changeLang, navigate]);

  return (
    <div className="min-h-screen flex flex-col relative">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
      </div>

      <ScrollToTop />
      <SEO />
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-semibold" style={{ background: "#0a1830", color: "var(--accent-cyan)", border: "1px solid var(--accent-cyan)" }}>
        Aller au contenu <span lang="en">/ Skip to content</span>
      </a>
      <Navbar uiLang={viewLang} onToggleLang={toggleViewLang} />
      <main id="contenu" tabIndex={-1} className="relative flex-1 w-full max-w-3xl mx-auto px-4 pt-8">
        <Routes>
          <Route path="/" element={<Home uiLang={uiLang} />} />
          <Route path="/articles" element={<Blog uiLang={viewLang} />} />
          <Route path="/en/articles" element={<Blog uiLang={viewLang} />} />
          <Route path="/guide" element={<Guide uiLang={viewLang} />} />
          <Route path="/en/guide" element={<Guide uiLang={viewLang} />} />
          <Route path="/a-propos" element={<About uiLang={viewLang} />} />
          <Route path="/en/about" element={<About uiLang={viewLang} />} />
          <Route path="/:slug" element={<Article />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer uiLang={viewLang} />
    </div>
  );
}