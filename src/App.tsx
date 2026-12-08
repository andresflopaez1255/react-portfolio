import Main from "./components/Main";
import Timeline from "./components/Timeline";
import Expertise from "./components/Expertise";
import Project from "./components/Project";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import { LanguageProvider, useLanguage } from "./hooks/useContextLanguage";

function Portfolio() {
  const { t } = useLanguage();

  return (
    <>
      <a className="skip-link" href="#main">{t.skipLink}</a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Main />
        <Expertise />
        <Project />
        <Timeline />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Portfolio />
    </LanguageProvider>
  );
}
