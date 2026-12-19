import Bio from "./components/Bio";
import Header from "./components/Header";
import { LightingProvider } from "./components/Lighting";
import NewsTicker from "./components/NewsTicker";
import Projects from "./components/Projects";
import SelectedWork from "./components/SelectedWork";
import SiteFooter from "./components/SiteFooter";
import Updates from "./components/Updates";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { profile } from "./lib/site-identity";

export const revalidate = 300;

export default function Home() {
  return (
    <LightingProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <a href="#main-content" className="skip">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Bio />
        <div className="wrap">
          <section id="work" className="chapter" aria-labelledby="work-title">
            <SelectedWork />
          </section>
          <section id="projects" className="chapter" aria-labelledby="projects-title">
            <h2 id="projects-title" className="section-title">Things I’ve made</h2>
            <Projects />
          </section>
          <section id="updates" className="chapter" aria-labelledby="diary-title">
            <h2 id="diary-title" className="section-title">Diary</h2>
            <Updates />
          </section>
          <ErrorBoundary>
            <NewsTicker />
          </ErrorBoundary>
        </div>
      </main>
      <SiteFooter />
    </LightingProvider>
  );
}
