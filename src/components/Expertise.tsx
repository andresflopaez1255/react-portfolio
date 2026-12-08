import CodeIcon from "@mui/icons-material/Code";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import { useLanguage } from "../hooks/useContextLanguage";

export default function Expertise() {
  const { t } = useLanguage();

  const areas = [
    { ...t.expertise.mobile, icon: SmartphoneIcon, tools: ["Flutter", "React Native", "Bloc", "Expo"] },
    { ...t.expertise.js, icon: CodeIcon, tools: ["TypeScript", "React", "Node.js", "GraphQL"] },
  ];

  return (
    <section className="shell content-section" id="expertise" aria-labelledby="expertise-title">
      <div className="section-heading"><h2 id="expertise-title">{t.expertise.title}</h2></div>
      <div className="expertise-grid">
        {areas.map(({ title, description, icon: Icon, tools }) => (
          <article className="expertise-card" key={title}>
            <span className="expertise-icon"><Icon aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul className="tags" aria-label={t.expertise.title}>
              {tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
