import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import { linkedinUrl, profile } from "../data/portfolio";
import { useLanguage } from "../hooks/useContextLanguage";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer" id="contact">
      <div className="shell">
        <div className="footer-main">
          <h2>{t.contact.title}</h2>
          <div className="footer-links">
            <a className="button" href={linkedinUrl}><LinkedInIcon aria-hidden="true" /> LinkedIn <NorthEastIcon aria-hidden="true" /></a>
            <a className="button" href={profile.url}><GitHubIcon aria-hidden="true" /> GitHub <NorthEastIcon aria-hidden="true" /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Andrés Flórez</span>
          <a className="text-link" href="#top">{t.contact.top}<ArrowUpwardIcon aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  );
}
