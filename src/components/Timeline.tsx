import { useLanguage } from "../hooks/useContextLanguage";
import experience from "../data/experience.json";

export default function Timeline() {
  const { t, language } = useLanguage();
  const month = new Intl.DateTimeFormat(language, { month: "short", year: "numeric", timeZone: "UTC" });
  const displayDate = (date: string) => month.format(new Date(`${date}-01T00:00:00Z`));

  return (
    <section className="shell content-section history-section" id="history" aria-labelledby="history-title">
      <div className="section-heading"><h2 id="history-title">{t.history.title}</h2></div>
      <ol className="timeline">
        {experience.map(({ company, role, start, end, description }) => (
          <li className="timeline-item" key={`${company}-${start}`}>
            <div className="timeline-date">
              <time dateTime={start}>{displayDate(start)}</time> – <time dateTime={end}>{displayDate(end)}</time>
            </div>
            <div className="timeline-card">
              <h3>{company}</h3>
              <p className="timeline-role">{role}</p>
              <p className="timeline-description">{description[language]}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
