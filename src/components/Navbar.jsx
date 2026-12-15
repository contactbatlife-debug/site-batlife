import { Link } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md"
      style={{ background: "rgba(10,24,48,0.85)", borderBottom: "0.5px solid rgba(255,255,255,0.08)" }}>
      <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <span className="text-xl">🔋</span>
          <span className="text-lg font-bold" style={{
            background: "linear-gradient(135deg,#38bdf8,#818cf8)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>BatLife</span>
        </Link>
        <nav className="flex min-w-0 items-center gap-3 sm:gap-4 text-sm">
          {/* Sur mobile, le logo ramène déjà à l'accueil : on garde la place pour le reste */}
          <Link to="/" className="hidden sm:inline whitespace-nowrap" style={{ color: "var(--text-secondary)" }}>Accueil</Link>
          <Link to="/articles" className="whitespace-nowrap" style={{ color: "var(--text-secondary)" }}>Blog</Link>

          <LanguageSwitcher />

          <a href="https://batlife.app/?utm_source=blog&utm_medium=nav&utm_campaign=all_pages"
            target="_blank" rel="noopener noreferrer"
            data-umami-event="app_click" data-umami-event-placement="navbar"
            className="shrink-0 whitespace-nowrap px-3 py-1.5 rounded-lg font-semibold text-xs sm:text-sm"
            style={{ background: "linear-gradient(135deg,rgba(56,189,248,0.2),rgba(99,102,241,0.15))", border: "0.5px solid rgba(56,189,248,0.4)", color: "var(--accent-cyan)" }}>
            Ouvrir l'app
          </a>
        </nav>
      </div>
    </header>
  );
}
