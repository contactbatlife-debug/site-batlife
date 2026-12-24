// ============================================================
// PRÉ-RENDU STATIQUE (SSG) — exécuté après `vite build`.
// ============================================================
import { createServer } from "vite";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import articles from "../src/data/articles.js";
import { SITE, headForRoute } from "../src/lib/seo.js";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, "dist");
// CSS intégré au HTML : supprime la requête de feuille de style qui bloque l'affichage.
let template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");
template = template.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (match, href) => {
  const cssPath = path.join(dist, href.replace(/^\//, ""));
  if (!fs.existsSync(cssPath)) return match;
  const css = fs.readFileSync(cssPath, "utf-8").replace(/<\/style/gi, "<\\/style");
  return `<style>${css}</style>`;
});

const escAttr = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escXml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function fillTemplate(html, head, markup) {
  let out = html;
  const sub = (pattern, replacement) => {
    const found = typeof pattern === "string" ? out.includes(pattern) : pattern.test(out);
    if (!found) throw new Error(`Motif introuvable dans le gabarit : ${pattern}`);
    out = out.replace(pattern, typeof replacement === "function" ? replacement : () => replacement);
  };

  sub(/<title>[\s\S]*?<\/title>/, `<title>${escAttr(head.title)}</title>`);
  sub(/(<meta name="description" content=")[^"]*(")/, (m, a, b) => `${a}${escAttr(head.description)}${b}`);
  sub(/(<meta name="robots" content=")[^"]*(")/, (m, a, b) => `${a}${head.robots}${b}`);
  sub(/(<link rel="canonical" href=")[^"]*(")/, (m, a, b) => `${a}${escAttr(head.canonical)}${b}`);

  sub(/<html lang="fr">/, `<html lang="${head.lang || "fr"}">`);

  for (const [prop, val] of [
    ["og:type", head.ogType],
    ["og:locale", head.ogLocale || "fr_FR"],
    ["og:title", head.title],
    ["og:description", head.description],
    ["og:url", head.canonical],
    ["og:image", head.image],
  ]) {
    sub(new RegExp(`(<meta property="${prop}" content=")[^"]*(")`), (m, a, b) => `${a}${escAttr(val)}${b}`);
  }
  for (const [name, val] of [
    ["twitter:title", head.title],
    ["twitter:description", head.description],
    ["twitter:image", head.image],
  ]) {
    sub(new RegExp(`(<meta name="${name}" content=")[^"]*(")`), (m, a, b) => `${a}${escAttr(val)}${b}`);
  }

  const ld = head.jsonld ? JSON.stringify(head.jsonld, null, 2).replace(/</g, "\\u003c") : "";
  sub(
    /(<script type="application\/ld\+json" id="seo-jsonld">)[\s\S]*?(<\/script>)/,
    (m, a, b) => `${a}\n${ld}\n    ${b}`
  );

  // Balises hreflang (FR ↔ EN + x-default) + date de publication, dans le HTML statique
  let extraHead = "";
  for (const alt of head.alternates || []) {
    extraHead += `  <link rel="alternate" hreflang="${alt.hreflang}" href="${escAttr(alt.href)}" />\n`;
  }
  if (head.publishedTime) {
    extraHead += `  <meta property="article:published_time" content="${head.publishedTime}" />\n`;
  }
  if (head.modifiedTime) {
    extraHead += `  <meta property="article:modified_time" content="${head.modifiedTime}" />\n`;
  }
  if (extraHead) sub("</head>", `${extraHead}  </head>`);

  sub('<div id="root"></div>', `<div id="root">${markup}</div>`);
  return out;
}

const vite = await createServer({
  root,
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "warn",
  ssr: {
    noExternal: ["react-router", "react-router-dom"],
    resolve: { conditions: ["module-sync", "module", "node", "development|production"] },
  },
});
const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");

// ✅ Correction : /articles et /:slug (plus de /blog/)
// ✅ Pages bilingues : FR à la racine, EN sous /en/ (/en/articles, /en/guide, /en/about)
const routes = [
  "/",
  "/articles",
  "/en/articles",
  "/guide",
  "/en/guide",
  "/a-propos",
  "/en/about",
  ...articles.map((a) => `/${a.slug}`),
];
for (const route of routes) {
  const head = headForRoute(route);
  const html = fillTemplate(template, head, render(route));
  // Fichiers PLATS (slug.html, en/guide.html) : Cloudflare Pages sert alors /slug et /en/guide SANS slash final,
  // ce qui aligne URL servie = canonical = sitemap (fin des doublons avec/sans slash).
  const file = route === "/" ? "index.html" : route.slice(1) + ".html";
  const dest = path.join(dist, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  console.log(`  ✔ ${route.padEnd(42)} → dist/${file} (${(html.length / 1024).toFixed(1)} Ko)`);
}

const html404 = fillTemplate(template, headForRoute("/404"), render("/404"));
fs.writeFileSync(path.join(dist, "404.html"), html404);
console.log(`  ✔ (404)                                      → dist/404.html`);

await vite.close();

// --- Flux RSS : un flux par langue ----------------------------
const sorted = [...articles].sort((a, b) => b.date.localeCompare(a.date));
const rssFor = (list, { file, title, description, lang }) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escXml(title)}</title>
    <link>${SITE.url}/</link>
    <atom:link href="${SITE.url}/${file}" rel="self" type="application/rss+xml" />
    <description>${escXml(description)}</description>
    <language>${lang}</language>
    <lastBuildDate>${new Date(list[0].date + "T12:00:00Z").toUTCString()}</lastBuildDate>
${list
      .map(
    (a) => `    <item>
      <title>${escXml(a.title)}</title>
      <link>${SITE.url}/${a.slug}</link>
      <guid isPermaLink="true">${SITE.url}/${a.slug}</guid>
      <pubDate>${new Date(a.date + "T12:00:00Z").toUTCString()}</pubDate>
      <category>${escXml(a.category)}</category>
      <description>${escXml(a.description)}</description>
    </item>`
  )
  .join("\n")}
  </channel>
</rss>
`;
fs.writeFileSync(
  path.join(dist, "rss.xml"),
  rssFor(sorted.filter((a) => a.lang === "fr"), {
    file: "rss.xml",
    title: `${SITE.name} — Blog`,
    description: SITE.defaultDescription,
    lang: "fr-FR",
  })
);
console.log("  ✔ flux RSS FR                                → dist/rss.xml");
fs.writeFileSync(
  path.join(dist, "rss-en.xml"),
  rssFor(sorted.filter((a) => a.lang === "en"), {
    file: "rss-en.xml",
    title: `${SITE.name} — Blog (English)`,
    description: "Guides, tutorials and tips to make your e-bike or scooter battery last longer.",
    lang: "en-US",
  })
);
console.log("  ✔ flux RSS EN                                → dist/rss-en.xml");

// --- Sitemap --------------------------------------------------
const lastmod = sorted[0].date;
// Pages bilingues par l'adresse : FR sans préfixe, EN sous /en/.
// Chaque version porte les trois balises hreflang (fr, en, x-default).
// Date de dernière modification réelle de ces pages (adresses EN séparées, le 24/12/2026).
const langPages = [
  { fr: "/articles", en: "/en/articles", priority: "0.9", lastmod: "2026-12-24" },
  { fr: "/guide", en: "/en/guide", priority: "0.9", lastmod: "2026-12-24" },
  { fr: "/a-propos", en: "/en/about", priority: "0.5", lastmod: "2026-12-24" },
];
const urls = [
  { loc: `${SITE.url}/`, lastmod, priority: "1.0" },
  ...langPages.flatMap((p) => {
    const fr = `${SITE.url}${p.fr}`;
    const en = `${SITE.url}${p.en}`;
    const alternates = [
      { hreflang: "fr", href: fr },
      { hreflang: "en", href: en },
      { hreflang: "x-default", href: fr },
    ];
    return [
      { loc: fr, lastmod: p.lastmod, priority: p.priority, alternates },
      { loc: en, lastmod: p.lastmod, priority: p.priority, alternates },
    ];
  }),
  ...sorted.map((a) => ({ loc: `${SITE.url}/${a.slug}`, lastmod: a.date, priority: "0.8" })),
];
const urlXml = (u) => {
  const links = (u.alternates || [])
    .map((a) => `\n    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
    .join("");
  if (!links) return `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod><priority>${u.priority}</priority></url>`;
  return `  <url>\n    <loc>${u.loc}</loc>${links}\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`;
};
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(urlXml).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
console.log("  ✔ sitemap                                    → dist/sitemap.xml");

console.log(`\nPré-rendu terminé : ${routes.length} pages + 404 + RSS + sitemap.`);
