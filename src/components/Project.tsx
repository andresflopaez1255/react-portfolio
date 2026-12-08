import { useEffect, useRef, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import GitHubIcon from "@mui/icons-material/GitHub";
import LanguageIcon from "@mui/icons-material/Language";
import NorthEastIcon from "@mui/icons-material/NorthEast";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import ShopOutlinedIcon from "@mui/icons-material/ShopOutlined";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import ZoomOutMapIcon from "@mui/icons-material/ZoomOutMap";
import { projects, profile, publicAsset, ProjectDemo } from "../data/portfolio";
import { useLanguage } from "../hooks/useContextLanguage";

type MediaPreview = {
  title: string;
  cover: string;
  demo?: ProjectDemo;
};

function ProjectMedia({ media, onClose }: { media: MediaPreview; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const { language, t } = useLanguage();
  const { title, cover, demo } = media;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog className={demo ? "project-media" : "project-media project-media-image"} ref={dialog} onClose={onClose} aria-labelledby="media-title">
      <div className="media-header">
        <h3 id="media-title">{title}</h3>
        <div className="media-actions">
          {!demo && (
            <button
              className="media-control"
              type="button"
              aria-label={t.projects.zoom}
              aria-pressed={zoomed}
              onClick={() => setZoomed(!zoomed)}
            >
              {zoomed ? <ZoomOutIcon aria-hidden="true" /> : <ZoomInIcon aria-hidden="true" />}
            </button>
          )}
          <form method="dialog">
            <button className="media-control" aria-label={t.projects.closeMedia} autoFocus>
              <CloseIcon aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>
      {demo ? (
        <figure className="media-figure">
          <video
            controls
            playsInline
            preload="metadata"
            src={publicAsset(demo.video)}
            aria-label={`${t.projects.demo} · ${title}`}
            aria-describedby="demo-description"
          >
            <track kind="captions" src={publicAsset(demo.captions.es)} srcLang="es" label="Español" />
            <track kind="captions" src={publicAsset(demo.captions.en)} srcLang="en" label="English" />
          </video>
          <figcaption id="demo-description">{demo.description[language]}</figcaption>
        </figure>
      ) : (
        <div
          className={zoomed ? "media-cover-viewport is-zoomed" : "media-cover-viewport"}
          tabIndex={zoomed ? 0 : undefined}
          role="region"
          aria-label={t.projects.cover}
        >
          <img className="media-cover" src={publicAsset(cover)} alt={`${t.projects.cover} · ${title}`} />
        </div>
      )}
    </dialog>
  );
}

export default function Project() {
  const { language, t } = useLanguage();
  const [media, setMedia] = useState<MediaPreview | null>(null);
  const mediaTrigger = useRef<HTMLElement | null>(null);

  function openMedia(preview: MediaPreview, trigger: HTMLElement) {
    mediaTrigger.current = trigger;
    setMedia(preview);
  }

  function closeMedia() {
    setMedia(null);
    mediaTrigger.current?.focus();
  }

  return (
    <section className="shell content-section" id="projects" aria-labelledby="projects-title">
      <div className="section-heading">
        <div>
          <h2 id="projects-title">{t.projects.title}</h2>
          <p>{t.projects.intro}</p>
        </div>
        <a className="text-link" href={`${profile.url}?tab=repositories`}>
          {t.projects.more}<NorthEastIcon aria-hidden="true" />
        </a>
      </div>
      <div className="project-grid">
        {projects.map(({ id, title, repo, store, website, description, cover, coverSize, stack, demo, interactiveDemoUrl }) => (
          <article className="project-card" key={id}>
            <button
              className="project-cover-button"
              type="button"
              aria-label={`${t.projects.screenshots} · ${title}`}
              aria-haspopup="dialog"
              onClick={(event) => openMedia({ title, cover }, event.currentTarget)}
            >
              <img
                className="project-cover"
                src={publicAsset(cover)}
                alt=""
                width={coverSize?.width ?? 1160}
                height={coverSize?.height ?? 764}
                loading="lazy"
              />
              <span className="project-zoom"><ZoomOutMapIcon aria-hidden="true" />{t.projects.screenshots}</span>
            </button>
            <div className="project-content">
              <ul className="tags" aria-label={t.expertise.title}>
                {(stack.length ? stack : repo?.language ? [repo.language] : []).map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <h3>{title}</h3>
              <p>{repo?.description || description[language]}</p>
              {(repo || store || website || demo || interactiveDemoUrl) && (
                <div className="project-links">
                  {interactiveDemoUrl && (
                    <a
                      className="text-link"
                      href={interactiveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${t.projects.demo} · ${title}`}
                    >
                      <PlayCircleOutlineIcon aria-hidden="true" />{t.projects.demo}
                    </a>
                  )}
                  {demo && (
                    <button
                      type="button"
                      className="text-link"
                      aria-haspopup="dialog"
                      aria-label={`${t.projects.demo} · ${title}`}
                      onClick={(event) => openMedia({ title, cover, demo }, event.currentTarget)}
                    >
                      <PlayCircleOutlineIcon aria-hidden="true" />{t.projects.demo}
                    </button>
                  )}
                  {repo && <a className="text-link" href={repo.url} aria-label={`${t.projects.code} · ${title}`}><GitHubIcon aria-hidden="true" />{t.projects.code}</a>}
                  {website && <a className="text-link" href={website} aria-label={`${t.projects.website} · ${title}`}><LanguageIcon aria-hidden="true" />{t.projects.website}</a>}
                  {store && <a className="text-link" href={store} aria-label={`Google Play · ${title}`}><ShopOutlinedIcon aria-hidden="true" />Google Play</a>}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      {media && <ProjectMedia media={media} onClose={closeMedia} />}
    </section>
  );
}
