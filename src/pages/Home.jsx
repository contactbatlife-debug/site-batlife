import Blog from "./Blog";
import HomeIntro from "../components/HomeIntro";

// Accueil du blog : liste des articles + bloc « BatLife en bref » + vœux.
// FR sur /, EN sur /en/articles : même page, même mise en page.
export default function Home({ lang = "fr" }) {
  return <Blog key={lang} lang={lang} intro={<HomeIntro lang={lang} />} />;
}
