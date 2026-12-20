import { Link } from "react-router-dom";
import { withLang } from "../lib/lang";

export default function Footer({ uiLang = "fr" }) {
  const isEn = uiLang === "en";
  return (
    <footer className="mt-12 py-8 text-center" style={{ borderTop: "0.5px solid rgba(255,255,255,0.08)" }}>
      <div className="flex items-center justify-center gap-2 mb-5">
        <span className="text-xl">🔋</span>
        <span className="font-bold" style={{
          background: "linear-gradient(135deg,#38bdf8,#818cf8)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>BatLife</span>
      </div>

      {/* Compatibilité appareils */}
      <div className="mx-auto mb-5 max-w-2xl rounded-xl border border-sky-400/20 bg-sky-400/5 px-4 py-3 text-center">
        <p className="text-xs leading-relaxed text-slate-300">
          📱 <span className="font-semibold text-sky-300">{isEn ? "Compatible with iPhone, Android & desktop" : "Compatible iPhone, Android & ordinateur"}</span>
          {isEn
            ? " — BatLife is a web app (PWA). On iPhone: Safari → “Add to Home Screen”. On Android: Chrome → “Install app”. On desktop: Chrome/Edge. 100% local data, free and ad-free."
            : " — BatLife est une application web (PWA). Sur iPhone : Safari → « Ajouter à l'écran d'accueil ». Sur Android : Chrome → « Installer l'application ». Sur ordinateur : Chrome/Edge. Données 100 % locales, gratuit et sans pub."}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mb-2 text-sm">
        <Link to={withLang("/guide", isEn)} style={{ color: "var(--accent-cyan)" }}>Guide</Link>
        <Link to={withLang("/a-propos", isEn)} style={{ color: "var(--accent-cyan)" }}>{isEn ? "About" : "À propos"}</Link>
        <Link to={withLang("/articles", isEn)} style={{ color: "var(--accent-cyan)" }}>Articles</Link>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 mb-4 text-sm">
        <a href="https://play.google.com/store/apps/details?id=app.batlife.twa" target="_blank" rel="noopener noreferrer" data-umami-event="app_click" data-umami-event-placement="footer_play_store" style={{ color: "var(--accent-cyan)" }}>Play Store</a>
        <a href="https://linktr.ee/batlife.app" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-green)" }}>Linktree</a>
        <a href="https://www.instagram.com/batlife.app" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-purple)" }}>Instagram</a>
        <a href="mailto:contact.batlife@gmail.com" style={{ color: "var(--text-secondary)" }}>Contact</a>
      </div>
      <p className="text-xs" style={{ color: "var(--text-label)" }}>© 2026 Marc P. — {isEn ? "All rights reserved" : "Tous droits réservés"}</p>
    </footer>
  );
}
