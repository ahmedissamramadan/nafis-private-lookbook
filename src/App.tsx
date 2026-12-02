import { useLang } from './i18n/LanguageProvider';
import { Preloader } from './components/Preloader';
import { SmoothScroll } from './components/SmoothScroll';
import { ChapterRail } from './components/ChapterRail';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { House } from './components/House';
import { Collection } from './components/Collection';
import { Ritual } from './components/Ritual';
import { Concierge } from './components/Concierge';
import { Footer } from './components/Footer';

export function App() {
  const { t } = useLang();

  return (
    <>
      <Preloader />
      <SmoothScroll />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 bg-obsidian text-ivory border border-gold px-4 py-2 f-body"
      >
        {t.skip}
      </a>
      <Nav />
      <ChapterRail />
      <Hero />
      <main id="main">
        <House />
        <Collection />
        <Ritual />
        <Concierge />
      </main>
      <Footer />
    </>
  );
}

export default App;
