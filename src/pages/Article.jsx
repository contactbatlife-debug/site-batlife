import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import articles, { articlesBySlug } from "../data/articles";
import ArticleCard, { formatDate } from "../components/ArticleCard";
import VideoEmbed from "../components/VideoEmbed";
import { coverFor } from "../lib/seo";
import { imageAlt } from "../data/imageAlts";
import { relatedFor } from "../data/guide";
import { withLang } from "../lib/lang";
import { socialShareUrl } from "../lib/utm";

// Transforme les liens internes au format [texte](/slug) en vrais liens.
function renderText(text) {
  if (typeof text !== "string") return text;
  const linkRe = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;
  const parts = [];
  let last = 0;
  let m;
  while ((m = linkRe.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} to={m[2]} className="underline underline-offset-2" style={{ color: "var(--accent-cyan)" }}>
        {m[1]}
      </Link>
    );
    last = m.index + m[0].length;
  }
  if (!parts.length) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

// CTA adapté au sujet de l'article (par paire de langues).
const CTA_BY_PAIR = {
  calibration: {
    fr: { title: "Recalibrez la jauge de votre batterie", text: "L'outil Calibration de BatLife convertit la tension au repos en charge réelle. Gratuit et sans compte." },
    en: { title: "Recalibrate your battery gauge", text: "BatLife's Calibration tool converts resting voltage into actual charge. Free, no account required." },
  },
  soh: {
    fr: { title: "Suivez votre SoH cycle après cycle", text: "Enregistrez vos charges, voyez la santé de votre batterie évoluer et exportez un certificat PDF pour la revente." },
    en: { title: "Track your SoH cycle after cycle", text: "Record your charges, watch your battery's health change and export a PDF certificate for resale." },
  },
  "winter-storage": {
    fr: { title: "Préparez l'hiver avec le mode Hivernage", text: "BatLife calcule la tension cible et le temps de charge pour stocker votre batterie au bon niveau." },
    en: { title: "Get ready for winter with Winter Storage mode", text: "BatLife calculates the target voltage and charging time to store your battery at the right level." },
  },
  "winter-range": {
    fr: { title: "Mesurez votre SoH plutôt que de deviner", text: "En hiver, BatLife distingue une baisse due au froid d'une vraie usure de la batterie." },
    en: { title: "Measure your SoH instead of guessing", text: "In winter, BatLife tells a cold-related drop apart from real battery wear." },
  },
  "install-app": {
    fr: { title: "Ouvrez BatLife et suivez votre batterie", text: "Aucun compte, gratuit, et vos données restent sur votre appareil." },
    en: { title: "Open BatLife and track your battery", text: "No account, free, and your data stays on your device." },
  },
  "configure-app": {
    fr: { title: "Configurez votre batterie en quelques secondes", text: "Ajoutez votre vélo et sa batterie, puis lancez votre premier suivi de charge." },
    en: { title: "Set up your battery in seconds", text: "Add your bike and its battery, then start your first charge tracking." },
  },
  lifespan: {
    fr: { title: "Suivez l'usure de votre batterie", text: "BatLife compte vos cycles et estime votre SoH après chaque charge enregistrée." },
    en: { title: "Track your battery's wear", text: "BatLife counts your cycles and estimates your SoH after every recorded charge." },
  },
  "replacement-cost": {
    fr: { title: "Sachez où en est votre batterie avant de la remplacer", text: "Le SoH BatLife et son certificat PDF vous aident à décider, et à valoriser votre vélo à la revente." },
    en: { title: "Know where your battery stands before replacing it", text: "BatLife's SoH and PDF certificate help you decide, and support your resale price." },
  },
  "battery-voltage": {
    fr: { title: "Configurez votre tension dans BatLife", text: "Entrez la tension et la capacité de votre batterie pour des estimations justes." },
    en: { title: "Set your voltage in BatLife", text: "Enter your battery's voltage and capacity for accurate estimates." },
  },
  "battery-safety": {
    fr: { title: "Vérifiez l'état de votre batterie", text: "BatLife estime la santé de votre batterie à chaque charge. Si elle faiblit, vous le voyez avant la panne." },
    en: { title: "Check your battery's health", text: "BatLife estimates your battery's health after every charge. If it weakens, you see it before it fails." },
  },
  "wont-charge": {
    fr: { title: "Suivez la santé de votre batterie dans BatLife", text: "Après une réparation ou une longue décharge, BatLife estime le SoH de votre batterie à chaque charge. Gratuit et sans compte." },
    en: { title: "Track your battery's health in BatLife", text: "After a repair or a long discharge, BatLife estimates your battery's SoH after every charge. Free, no account required." },
  },
};

function Block({ block, id }) {
  switch (block.type) {
    case "h2":
      return <h2 id={id} className="text-lg font-bold mt-8 mb-3 scroll-mt-24" style={{ color: "var(--text-primary)" }}>{block.text}</h2>;
    case "p":
      return <p className="text-[15px] sm:text-base leading-relaxed mb-4" style={{ color: "var(--text-secondary)" }}>{renderText(block.text)}</p>;
    case "list":
      return (
        <ul className="space-y-2 mb-4 pl-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-2 text-[15px] sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              <span style={{ color: "var(--accent-cyan)" }}>▸</span>{renderText(item)}
            </li>
          ))}
        </ul>
      );
    case "tip":
      return (
        <div className="rounded-xl p-4 mb-4 flex gap-3" style={{ background: "rgba(74,222,128,0.06)", border: "0.5px solid rgba(74,222,128,0.25)" }}>
          <span>💡</span>
          <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: "var(--accent-green)" }}>{renderText(block.text)}</p>
        </div>
      );
    case "warning":
      return (
        <div className="rounded-xl p-4 mb-4 flex gap-3" style={{ background: "rgba(245,158,11,0.08)", border: "0.5px solid rgba(245,158,11,0.3)" }}>
          <span>⚠️</span>
          <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: "#fbbf24" }}>{renderText(block.text)}</p>
        </div>
      );
    case "video":
      return <VideoEmbed videoId={block.videoId} title={block.title} />;
    case "instagram":
      return (
        <div className="my-6 flex justify-center">
          <blockquote
            className="instagram-media"
            data-instgrm-permalink={block.url}
            data-instgrm-version="14"
            style={{
              background: '#FFF',
              border: 0,
              borderRadius: '12px',
              boxShadow: '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)',
              margin: '1px',
              maxWidth: '540px',
              minWidth: '326px',
              padding: 0,
              width: '99.375%'
            }}
          >
            <a href={block.url} target="_blank" rel="noopener noreferrer">
              Voir cette publication sur Instagram
            </a>
          </blockquote>
        </div>
      );
    default:
      return null;
  }
}

export default function Article() {
  const { slug } = useParams();
  const article = articlesBySlug.get(slug);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const canShare = typeof navigator !== "undefined" && !!navigator.share;
  // Le script Instagram ne se charge que sur les articles qui en contiennent un.
  const hasInstagram = !!article?.content?.some(b => b.type === "instagram");

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = document.documentElement;
        const max = el.scrollHeight - el.clientHeight;
        setProgress(max > 0 ? (el.scrollTop / max) * 100 : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [slug]);

  useEffect(() => {
    if (!hasInstagram) return;
    const frameTitle = article?.lang === "en" ? "Instagram post" : "Publication Instagram";
    // Le cadre Instagram est créé sans titre par leur script : on le complète dès son apparition.
    const titleFrames = () => {
      document.querySelectorAll('iframe[src*="instagram.com"]').forEach((frame) => {
        if (!frame.title) frame.title = frameTitle;
      });
    };
    const observer = new MutationObserver(titleFrames);
    observer.observe(document.body, { childList: true, subtree: true });
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    } else {
      const script = document.createElement("script");
      script.src = "https://www.instagram.com/embed.js";
      script.async = true;
      script.onload = titleFrames;
      document.body.appendChild(script);
    }
    titleFrames();
    return () => observer.disconnect();
  }, [slug, hasInstagram, article?.lang]);

  if (!article) {
    return (
      <div className="text-center py-20">
        <div className="text-4xl mb-4">🔍</div>
        <p className="text-sm mb-6" style={{ color: "var(--text-secondary)" }}>Cet article n'existe pas.</p>
        <Link to="/" className="text-sm font-semibold" style={{ color: "var(--accent-cyan)" }}>← Tous les articles</Link>
      </div>
    );
  }

  // Articles liés : même thème et même langue d'abord, puis le reste.
  const related = [
    ...articles.filter(a => a.slug !== slug && a.lang === article.lang && a.category === article.category),
    ...articles.filter(a => a.slug !== slug && (a.lang !== article.lang || a.category !== article.category)),
  ].slice(0, 2);

  const url = typeof window !== "undefined" ? window.location.href : "";
  // Liens de partage avec UTM, pour savoir quel canal amène le visiteur puis le clic vers l'appli.
  const shareUrl = (channel) => socialShareUrl(url, channel, article.slug);

  // Sommaire : construit à partir des titres de section (h2) de l'article.
  const sections = article.content
    .map((block, i) => ({ block, id: `section-${i}` }))
    .filter(({ block }) => block.type === "h2")
    .map(({ block, id }) => ({ id, text: block.text }));
  const cover = coverFor(article);
  // Date de mise à jour : affichée seulement si le texte a changé depuis la publication.
  const updated = article.updated && article.updated !== article.date ? article.updated : null;

  const cta = CTA_BY_PAIR[article.pair]?.[article.lang] || (article.lang === "en"
    ? { title: "Ready to take care of your battery?", text: "BatLife is free, no account required, and your data stays on your device." }
    : { title: "Prêt à prendre soin de votre batterie ?", text: "BatLife est gratuit, sans compte, et vos données restent sur votre appareil." });

  const copyLink = () => {
    navigator.clipboard?.writeText(shareUrl("copy")).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  return (
    <article className="pb-8">
      {/* Barre de progression de lecture */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-[60]" style={{ background: "rgba(255,255,255,0.05)" }}>
        <div className="h-full transition-[width] duration-150" style={{ width: `${progress}%`, background: "linear-gradient(90deg,#38bdf8,#818cf8,#4ade80)" }} />
      </div>

      <Link to={withLang("/", article.lang === "en")} className="inline-block text-sm mb-6 fade-up" style={{ color: "var(--accent-cyan)" }}>
        {article.lang === "en" ? "← All articles" : "← Tous les articles"}
      </Link>

      <header className="mb-6 fade-up" style={{ animationDelay: "60ms" }}>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">{article.icon}</span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: "rgba(56,189,248,0.1)", border: "0.5px solid rgba(56,189,248,0.3)", color: "var(--accent-cyan)" }}>
            {article.category}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black leading-tight mb-3" style={{ color: "var(--text-primary)" }}>{article.title}</h1>
        <p className="text-xs" style={{ color: "var(--text-label)" }}>
          {formatDate(article.date, article.lang)} · {article.readTime} min {article.lang === "en" ? "read" : "de lecture"}
          {updated && (
            <span className="block mt-0.5">
              {article.lang === "en" ? "Updated" : "Mis à jour le"} {formatDate(updated, article.lang)}
            </span>
          )}
        </p>
      </header>

      {cover && (
        <img src={cover} alt={imageAlt(article)} width="1200" height="630" decoding="async"
          className="w-full rounded-2xl mb-8 object-cover fade-up" style={{ aspectRatio: "1200 / 630", animationDelay: "90ms" }} />
      )}

      {/* À retenir : 3 points clés, dans la langue de l'article (champ keyPoints). */}
      {article.keyPoints?.length > 0 && (
        <aside aria-label={article.lang === "en" ? "Key takeaways" : "À retenir"}
          className="rounded-2xl p-4 mb-8 fade-up" style={{ background: "rgba(74,222,128,0.06)", border: "0.5px solid rgba(74,222,128,0.25)", animationDelay: "100ms" }}>
          <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "var(--text-label)" }}>
            {article.lang === "en" ? "Key takeaways" : "À retenir"}
          </p>
          <ul className="space-y-1.5 list-disc pl-5">
            {article.keyPoints.map((point, i) => (
              <li key={i} className="text-[15px] leading-snug" style={{ color: "var(--text-primary)" }}>{point}</li>
            ))}
          </ul>
        </aside>
      )}

      {sections.length >= 3 && (
        <nav aria-label={article.lang === "en" ? "Table of contents" : "Sommaire"}
          className="rounded-2xl p-4 mb-8 fade-up" style={{ background: "var(--bg-card)", border: "var(--border-card)", animationDelay: "110ms" }}>
          <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: "var(--text-label)" }}>
            {article.lang === "en" ? "Contents" : "Sommaire"}
          </p>
          <ol className="space-y-1">
            {sections.map((s) => (
              <li key={s.id} className="text-sm leading-snug">
                <a href={`#${s.id}`} className="hover:underline" style={{ color: "var(--accent-cyan)" }}>{s.text}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="fade-up" style={{ animationDelay: "120ms" }}>
        {article.content.map((block, i) => <Block key={i} block={block} id={block.type === "h2" ? `section-${i}` : undefined} />)}
      </div>

      {/* Liens vers les guides voisins */}
      {relatedFor(article).length > 0 && (
        <aside className="rounded-xl p-4 mb-8 fade-up" style={{ background: "rgba(56,189,248,0.06)", border: "0.5px solid rgba(56,189,248,0.25)" }}>
          <p className="text-sm font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            {article.lang === "en" ? "Go further" : "Pour aller plus loin"}
          </p>
          <ul className="space-y-1.5">
            {relatedFor(article).map((a) => (
              <li key={a.slug} className="text-[15px] leading-snug">
                <Link to={`/${a.slug}`} className="underline underline-offset-2" style={{ color: "var(--accent-cyan)" }}>
                  {a.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      )}

      {/* Questions fréquentes */}
      {article.faq?.length > 0 && (
        <section className="mt-10 fade-up" aria-labelledby="faq-title">
          <h2 id="faq-title" className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>
            {article.lang === "en" ? "Frequently asked questions" : "Questions fréquentes"}
          </h2>
          <div className="space-y-4">
            {article.faq.map((item, i) => (
              <div key={i}>
                <h3 className="text-base font-semibold mb-1" style={{ color: "var(--text-primary)" }}>{item.q}</h3>
                <p className="text-[15px] sm:text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>{renderText(item.a)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA de fin d'article */}
      <div className="rounded-2xl p-6 my-8 text-center fade-up" style={{
        background: "linear-gradient(135deg, rgba(56,189,248,0.1), rgba(99,102,241,0.1))",
        border: "0.5px solid rgba(56,189,248,0.3)",
        boxShadow: "0 0 24px rgba(56,189,248,0.08)"
      }}>
        <p className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>
          {cta.title}
        </p>
        <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>
          {cta.text}
        </p>
        <a
          href={`https://batlife.app/?utm_source=blog&utm_medium=cta&utm_campaign=article_${article.slug}`}
          target="_blank"
          rel="noopener noreferrer"
          data-umami-event="app_click" data-umami-event-placement="article_cta" data-umami-event-topic={article.pair}
          className="inline-block px-6 py-3 rounded-full font-bold transition-all hover:scale-105"
          style={{
            background: "linear-gradient(135deg, #38bdf8, #4ade80)",
            color: "#0a1830",
            boxShadow: "0 0 20px rgba(56,189,248,0.3)"
          }}
        >
          {article.lang === "en" ? "🔋 Discover BatLife" : "🔋 Découvrir BatLife"}
        </a>
        {article.pair !== "install-app" && (
          <p className="text-xs mt-4">
            <Link to={article.lang === "en" ? "/install-batlife-iphone-android" : "/installer-batlife-iphone-android"} style={{ color: "var(--accent-cyan)" }}>
              {article.lang === "en" ? "📱 How to install BatLife?" : "📱 Comment installer BatLife ?"}
            </Link>
          </p>
        )}
      </div>

      {/* Partage */}
      <div className="flex flex-wrap items-center gap-2 mt-8 pt-6" style={{ borderTop: "0.5px solid rgba(255,255,255,0.08)" }}>
        <span className="text-xs mr-1" style={{ color: "var(--text-label)" }}>{article.lang === "en" ? "Share:" : "Partager :"}</span>
        <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl("linkedin"))}`}
          target="_blank" rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-lg text-xs font-semibold"
          style={{ background: "rgba(56,189,248,0.1)", border: "0.5px solid rgba(56,189,248,0.3)", color: "var(--accent-cyan)" }}>
          in LinkedIn
        </a>
        <button onClick={copyLink} className="px-3 py-1.5 rounded-lg text-xs font-semibold"
          style={{ background: "rgba(255,255,255,0.05)", border: "0.5px solid rgba(255,255,255,0.12)", color: "var(--text-secondary)" }}>
          {copied
            ? (article.lang === "en" ? "✓ Link copied" : "✓ Lien copié")
            : (article.lang === "en" ? "🔗 Copy link" : "🔗 Copier le lien")}
        </button>
        {canShare && (
          <button onClick={() => navigator.share({ title: article.title, url: shareUrl("share") }).catch(() => {})}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold"
            style={{ background: "rgba(168,85,247,0.1)", border: "0.5px solid rgba(168,85,247,0.3)", color: "var(--accent-purple)" }}>
            📤 Partager
          </button>
        )}
      </div>

      {/* Signature */}
      <p className="text-sm mt-6" style={{ color: "var(--text-label)" }}>
        {article.lang === "en"
          ? <>Written by <strong style={{ color: "var(--text-secondary)" }}>Marc P.</strong>, creator of BatLife.</>
          : <>Écrit par <strong style={{ color: "var(--text-secondary)" }}>Marc P.</strong>, créateur de BatLife.</>}
      </p>

      {/* Articles liés */}
      {related.length > 0 && (
        <section className="mt-10">
          <h2 className="text-lg font-bold mb-4" style={{ color: "var(--text-primary)" }}>{article.lang === "en" ? "Read also" : "À lire aussi"}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {related.map((a, i) => <ArticleCard key={a.slug} article={a} delay={i * 60} />)}
          </div>
        </section>
      )}

      {/* Lien vers le guide complet, dans la langue de l'article */}
      <aside className="mt-8 rounded-xl p-4" style={{ background: "var(--bg-card)", border: "var(--border-card)" }}>
        <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
          {article.lang === "en" ? "New to e-bike batteries? " : "Vous débutez avec votre batterie ? "}
          <Link to={withLang("/guide", article.lang === "en")} className="font-semibold underline underline-offset-2" style={{ color: "var(--accent-cyan)" }}>
            {article.lang === "en" ? "Read the complete guide →" : "Lire le guide complet →"}
          </Link>
        </p>
      </aside>
    </article>
  );
}
