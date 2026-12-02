import { useReducedMotion } from 'motion/react';
import collection from '../content/collection.json';
import { useLang } from '../i18n/LanguageProvider';
import { ResponsiveImage } from './ResponsiveImage';
import { Reveal } from './Reveal';
import { ArrowIcon } from './icons';

export function Hero() {
  const { t, L } = useLang();
  const reduced = useReducedMotion();
  const heroPiece = collection.pieces[0];
  const heroImg = heroPiece.images.hero;

  if (collection.heroFilm) {
    return (
      <header id="top" className="relative min-h-svh flex items-center justify-center">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={collection.heroFilm}
          poster="/assets/pieces/01_midnight_accord/hero-896.jpg"
          muted
          loop
          playsInline
          autoPlay={!reduced}
        />
        <div className="absolute inset-0 bg-obsidian/40" aria-hidden="true" />
        <div className="relative z-10 container-x text-center flex flex-col items-center">
          <Reveal>
            <img src="/assets/brand/nun-needle-gold.svg" alt={t.meta.title} className="h-16 w-auto mb-8 mx-auto" />
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="f-display display-l text-ivory max-w-[16ch] mb-10">{t.hero.line}</h1>
          </Reveal>
          <Reveal delay={0.24}>
            <a
              href="#concierge"
              className="inline-flex items-center gap-4 border border-ivory/40 px-9 py-4 f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300"
            >
              <span>{t.hero.cta}</span>
              <ArrowIcon className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </header>
    );
  }

  return (
    <header id="top" className="relative min-h-svh lg:grid lg:grid-cols-12">
      {/* Text column first in DOM so image sits at inline-end on lg+ */}
      <div className="relative z-10 lg:col-span-5 flex flex-col justify-end lg:justify-center min-h-svh pt-24 pb-12 lg:py-0 px-6 md:px-12 lg:ps-[clamp(24px,6vw,120px)] lg:pe-12">
        <div className="bg-obsidian/45 p-6 lg:bg-transparent lg:p-0">
          <Reveal>
            <img
              src="/assets/brand/nun-needle-gold.svg"
              alt={t.meta.title}
              className="h-14 lg:h-16 w-auto mb-8"
            />
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="f-display display-l text-ivory max-w-[14ch] mb-10">
              {t.hero.line}
            </h1>
          </Reveal>
          <Reveal delay={0.24}>
            <a
              href="#concierge"
              className="inline-flex items-center gap-4 border border-ivory/40 px-9 py-[18px] f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300"
            >
              <span>{t.hero.cta}</span>
              <ArrowIcon className="w-4 h-4" />
            </a>
          </Reveal>
        </div>
      </div>

      {/* Image column: full-bleed on mobile behind text, 7 cols inline-end on lg+ */}
      <div className="absolute inset-0 lg:static lg:col-span-7 lg:min-h-svh overflow-hidden">
        <div className="h-full w-full hero-scale">
          <ResponsiveImage
            base={heroImg.src!}
            alt={L(heroImg.alt!)}
            sizes="(min-width: 1024px) 58vw, 100vw"
            focal={heroImg.focal}
            priority
          />
        </div>
      </div>
    </header>
  );
}
