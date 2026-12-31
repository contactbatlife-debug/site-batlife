import VideoEmbed from "./VideoEmbed";

const WEB_APP_URL = "https://batlife.app/?utm_source=blog&utm_medium=home_brief&utm_campaign=home";

// Vidéos YouTube de présentation de BatLife (34 s) : version française et version anglaise.
// Les deux vidéos sont au format vertical (Short) : cadre 9:16.
const VIDEO_IDS = { fr: "Le18WVFCVv4", en: "WXSuj4BV2ZM" };

// Les vœux 2027 s'affichent jusqu'au 31 janvier 2027 inclus (1er février 2027 à minuit, heure locale).
const WISH_END = new Date(2027, 1, 1);

const T = {
  fr: {
    title: "BatLife en bref",
    text: "BatLife est une application gratuite pour suivre la santé de la batterie de votre vélo ou trottinette électrique. Elle fonctionne sur votre appareil, sans compte et sans publicité. Ce blog publie des guides pratiques pour prolonger la durée de vie de votre batterie.",
    button: "Ouvrir batlife.app →",
    videoNote: "BatLife en vidéo (34 s)",
    videoTitle: "BatLife — suivez la santé de votre batterie de VAE",
    wishTitle: "Bonne année 2027 !",
    wishAlt: "Carte de vœux BatLife 2027 : boules de Noël, fleurs en papier et médaillon doré avec le message « Je vous souhaite à tous une magnifique année 2027, remplie de santé, de bonheur et de réussite. Que chaque jour vous apporte de la joie et de beaux souvenirs. Bonne année ! »",
  },
  en: {
    title: "BatLife in brief",
    text: "BatLife is a free app that tracks the health of your e-bike or electric scooter battery. It runs on your device, with no account and no ads. This blog publishes practical guides to make your battery last longer.",
    button: "Open batlife.app →",
    videoNote: "BatLife in video (34 s)",
    videoTitle: "BatLife — track the health of your e-bike battery",
    wishTitle: "Happy New Year 2027!",
    wishAlt: "BatLife 2027 greeting card: Christmas baubles, paper flowers and a golden medallion with the French message “Je vous souhaite à tous une magnifique année 2027, remplie de santé, de bonheur et de réussite. Que chaque jour vous apporte de la joie et de beaux souvenirs. Bonne année !”",
  },
};

// Le contrôle est fait au rendu : en pré-rendu (build) et dans le navigateur.
// La section disparaît d'elle-même après la date, sans nouvelle mise en ligne.
export default function HomeIntro({ lang = "fr" }) {
  const isEn = lang === "en";
  const t = T[isEn ? "en" : "fr"];
  const videoId = VIDEO_IDS[isEn ? "en" : "fr"];
  const showWish = new Date() < WISH_END;

  return (
    <>
      {/* BatLife en bref */}
      <section className="rounded-2xl p-5 fade-up"
        style={{ background: "rgba(56,189,248,0.08)", border: "0.5px solid rgba(56,189,248,0.3)" }}>
        <h2 className="text-base font-bold mb-1" style={{ color: "var(--text-primary)" }}>{t.title}</h2>
        <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
          {t.text}
        </p>
        <p className="text-xs mb-1" style={{ color: "var(--text-label)" }}>
          {t.videoNote}
        </p>
        <VideoEmbed videoId={videoId} title={t.videoTitle} vertical />
        <a href={WEB_APP_URL} target="_blank" rel="noopener noreferrer"
          data-umami-event="app_click" data-umami-event-placement="home_brief"
          className="inline-block px-4 py-2 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg,#38bdf8,#818cf8)", color: "#0a1830", boxShadow: "0 0 20px rgba(56,189,248,0.25)" }}>
          {t.button}
        </a>
      </section>

      {/* Vœux 2027 (image réseaux sociaux) */}
      {showWish && (
        <section className="flex flex-col items-center text-center gap-3 fade-up">
          <h2 className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{t.wishTitle}</h2>
          <img
            src="/voeux/voeux-2027-reseaux-web.jpg"
            alt={t.wishAlt}
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async"
            className="w-full max-w-xs sm:max-w-sm rounded-2xl"
            style={{ border: "var(--border-card)", boxShadow: "0 0 24px rgba(56,189,248,0.15)" }}
          />
        </section>
      )}
    </>
  );
}
