import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import GitHubIcon from "@mui/icons-material/GitHub";
import { useLanguage } from "../hooks/useContextLanguage";
import { profile, publicAsset } from "../data/portfolio";

export default function Main() {
  const { t } = useLanguage();
  const localAvatar = publicAsset(profile.avatar);

  return (
    <section className="shell hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow hero-role"><span />{t.hero.role}</p>
        <h1 id="hero-title">Andrés <strong>Flórez<span>.</span></strong></h1>
        <p className="hero-intro">{profile.bio || t.hero.intro}</p>
        <div className="hero-actions">
          <a className="button primary-button" href="#projects">
            {t.hero.projects}<ArrowDownwardIcon aria-hidden="true" />
          </a>
          <a className="button secondary-button" href={profile.url}>
            <GitHubIcon aria-hidden="true" /> GitHub <NorthEastIcon aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="profile-photo">
        <img
          src={profile.avatarUrl}
          alt={t.hero.portrait}
          width="460"
          height="460"
          referrerPolicy="no-referrer"
          onError={({ currentTarget }) => {
            if (currentTarget.getAttribute("src") !== localAvatar) {
              currentTarget.src = localAvatar;
            }
          }}
        />
      </div>
    </section>
  );
}
