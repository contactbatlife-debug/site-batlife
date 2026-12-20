import { Link } from "react-router-dom";
import { withLang } from "../lib/lang";

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=app.batlife.twa";
const WEB_APP_URL = "https://batlife.app/?utm_source=blog&utm_medium=about&utm_campaign=about";

const T = {
  fr: {
    title: "À propos",
    lead: "BatLife aide les cyclistes à prendre soin de la batterie de leur vélo ou trottinette électrique.",
    whoTitle: "Qui écrit ici ?",
    who:
      "Je m'appelle Marc P. Je suis à la retraite et passionné de code. J'ai créé BatLife pour aider à suivre simplement la santé d'une batterie de vélo électrique, chez soi, sans compte et sans installation compliquée. Les articles de ce blog viennent de ce que mesure l'application, des notices des fabricants et des retours des utilisateurs.",
    trustTitle: "Ce que ce blog n'est pas",
    trust:
      "Les articles sont des conseils d'entretien tirés de la pratique et des notices des fabricants. Ce ne sont pas des recommandations officielles d'une marque de batterie ou de vélo. En cas de batterie gonflée, d'odeur inhabituelle ou de dégât, arrêtez de l'utiliser et contactez le fabricant ou un professionnel.",
    freeTitle: "Gratuit et sans publicité",
    free:
      "Le blog et l'application sont gratuits. Aucune publicité, aucun compte, aucune donnée personnelle collectée : l'application fonctionne sur votre appareil.",
    contactTitle: "Écrire",
    contact:
      "Une question, une erreur à signaler, un sujet à proposer ? Écrivez-moi à l'adresse ci-dessous. Je lis tous les messages.",
    guide: "Ouvrir le guide complet →",
    articles: "Tous les articles →",
    web: "🔋 Ouvrir l'app web",
  },
  en: {
    title: "About",
    lead: "BatLife helps cyclists take care of their e-bike or electric scooter battery.",
    whoTitle: "Who writes here?",
    who:
      "My name is Marc P. I am retired and passionate about code. I built BatLife to help people track the health of an e-bike battery simply, at home, without an account or a complicated setup. The articles on this blog come from what the app measures, from manufacturer manuals and from user feedback.",
    trustTitle: "What this blog is not",
    trust:
      "The articles are care advice drawn from hands-on experience and manufacturer manuals. They are not official recommendations from a battery or bike brand. If a battery is swollen, smells unusual or is damaged, stop using it and contact the manufacturer or a professional.",
    freeTitle: "Free and ad-free",
    free:
      "The blog and the app are free. No ads, no account, no personal data collected: the app runs on your device.",
    contactTitle: "Contact",
    contact:
      "A question, an error to report, a topic to suggest? Write to me at the address below. I read every message.",
    guide: "Open the complete guide →",
    articles: "All articles →",
    web: "🔋 Open the web app",
  },
};

export default function About({ uiLang = "fr" }) {
  const isEn = uiLang === "en";
  const t = T[isEn ? "en" : "fr"];

  const sections = [
    { title: t.whoTitle, text: t.who },
    { title: t.trustTitle, text: t.trust },
    { title: t.freeTitle, text: t.free },
  ];

  return (
    <div className="space-y-6 pb-8">
      <header className="fade-up">
        <h1 className="text-2xl sm:text-3xl font-black mb-3" style={{
          background: "linear-gradient(135deg,#38bdf8,#818cf8,#4ade80)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}>{t.title}</h1>
        <p className="text-[15px] sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {t.lead}
        </p>
      </header>

      {sections.map((s, i) => (
        <section key={s.title} className="rounded-2xl p-5 fade-up"
          style={{ background: "var(--bg-card)", border: "var(--border-card)", animationDelay: `${i * 60}ms` }}>
          <h2 className="text-base font-bold mb-2" style={{ color: "var(--text-primary)" }}>{s.title}</h2>
          <p className="text-[15px] leading-relaxed" style={{ color: "var(--text-secondary)" }}>{s.text}</p>
        </section>
      ))}

      <section className="fade-up" style={{ animationDelay: "180ms" }}>
        <h2 className="text-base font-bold mb-2" style={{ color: "var(--text-primary)" }}>{t.contactTitle}</h2>
        <p className="text-[15px] leading-relaxed mb-2" style={{ color: "var(--text-secondary)" }}>{t.contact}</p>
        <a href="mailto:contact.batlife@gmail.com" className="text-sm font-semibold underline underline-offset-2" style={{ color: "var(--accent-cyan)" }}>
          contact.batlife@gmail.com
        </a>
      </section>

      <div className="flex flex-wrap gap-3 pt-2 fade-up" style={{ animationDelay: "240ms" }}>
        <a href={WEB_APP_URL} target="_blank" rel="noopener noreferrer"
          data-umami-event="app_click" data-umami-event-placement="about_web"
          className="px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg,#38bdf8,#818cf8)", color: "#0a1830" }}>
          {t.web}
        </a>
        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer"
          data-umami-event="app_click" data-umami-event-placement="about_play_store"
          className="px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5"
          style={{ background: "rgba(255,255,255,0.06)", border: "0.5px solid rgba(255,255,255,0.15)", color: "var(--text-primary)" }}>
          ▶ Play Store
        </a>
      </div>

      <p className="flex flex-wrap gap-4 text-sm fade-up">
        <Link to={withLang("/guide", isEn)} className="font-semibold" style={{ color: "var(--accent-cyan)" }}>{t.guide}</Link>
        <Link to={withLang("/articles", isEn)} className="font-semibold" style={{ color: "var(--accent-cyan)" }}>{t.articles}</Link>
      </p>
    </div>
  );
}
