import { DossierProvider } from './context/DossierContext';
import { useLang } from './i18n/LanguageProvider';
import { Preloader } from './components/Preloader';
import { SmoothScroll } from './components/SmoothScroll';
import { ChapterRail } from './components/ChapterRail';
import { Nav } from './components/Nav';
import { SearchOverlay } from './components/SearchOverlay';
import { DossierDrawer } from './components/DossierDrawer';
import { FitGuideModal } from './components/FitGuideModal';
import { Hero } from './components/Hero';
import { House } from './components/House';
import { Collection } from './components/Collection';
import { StudioPresence } from './components/StudioPresence';
import { SwatchBox } from './components/SwatchBox';
import { Ritual } from './components/Ritual';
import { Salons } from './components/Salons';
import { Concierge } from './components/Concierge';
import { Footer } from './components/Footer';

export function App() {
  const { t } = useLang();

  return (
    <DossierProvider>
      <Preloader />
      <SmoothScroll />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50 bg-obsidian text-ivory border border-gold px-4 py-2 f-body"
      >
        {t.skip}
      </a>
      <Nav />
      <SearchOverlay />
      <DossierDrawer />
      <FitGuideModal />
      <ChapterRail />
      <Hero />
      <main id="main">
        <House />
        <Collection />
        <StudioPresence />
        <SwatchBox />
        <Ritual />
        <Salons />
        <Concierge />
      </main>
      <Footer />
    </DossierProvider>
  );
}

export default App;
