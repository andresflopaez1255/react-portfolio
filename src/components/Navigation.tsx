import NorthEastIcon from "@mui/icons-material/NorthEast";
import { useLanguage } from "../hooks/useContextLanguage";

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="site-header" id="top">
      <div className="shell header-inner">
        <nav className="site-nav" aria-label={t.navigation}>
          {Object.entries(t.nav).map(([section, label]) => (
            <a href={`#${section}`} key={section}>{label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-switch" role="group" aria-label={t.language}>
            <button type="button" lang="es" aria-label="Español" aria-pressed={language === "es"} onClick={() => setLanguage("es")}>ES</button>
            <button type="button" lang="en" aria-label="English" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
          </div>
          <a className="header-contact" href="#contact">{t.contact.link}<NorthEastIcon aria-hidden="true" /></a>
        </div>
      </div>
    </header>
  );
}
