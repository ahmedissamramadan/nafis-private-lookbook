import { useState } from 'react';
import { useReducedMotion } from 'motion/react';
import collection from '../content/collection.json';
import manifest from '../content/image-manifest.json';
import { useLang } from '../i18n/LanguageProvider';
import { ResponsiveImage } from './ResponsiveImage';
import { Reveal } from './Reveal';
import { ArrowIcon } from './icons';

type ManifestEntry = { w: number; h: number; widths: number[] };
const manifestMap = manifest as Record<string, ManifestEntry>;

export function Hero() {
  const { t, L } = useLang();
  const reduced = useReducedMotion();
  const [filmFailed, setFilmFailed] = useState(false);
  const heroPiece = collection.pieces[0];
  const heroImg = heroPiece.images.hero;
  const heroFilm = collection.heroFilm;

  if (heroFilm?.src && !filmFailed) {
    const posterBase = heroFilm.poster || heroImg.src!;
    const posterEntry = manifestMap[posterBase];
    const posterMaxW = posterEntry ? posterEntry.widths[posterEntry.widths.length - 1] : 1200;
    const posterSrc = `${posterBase.replace(/^\//, '')}-${posterMaxW}.jpg`;
    const filmSrc = heroFilm.src.replace(/^\//, '');

    return (
      <header id="top" className="relative min-h-svh flex items-center justify-center pt-[72px] overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={filmSrc}
          poster={posterSrc}
          muted
          loop
          playsInline
          autoPlay={!reduced}
          preload="metadata"
          aria-label={L(heroFilm.alt)}
          onError={() => setFilmFailed(true)}
        />
        <div className="absolute inset-0 bg-obsidian/50" aria-hidden="true" />
        <div className="relative z-10 container-x text-center flex flex-col items-center">
          <Reveal>
            <img src="assets/brand/nun-needle-gold.svg" alt={t.meta.title} className="h-16 w-auto mb-6 mx-auto" />
            <p className="eyebrow text-plaster mb-6">{t.hero.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="f-display display-l text-ivory max-w-[16ch] mb-10">{t.hero.line}</h1>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <a
                href="#concierge"
                className="inline-flex items-center gap-4 border border-ivory/40 px-9 py-[18px] f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300"
              >
                <span>{t.hero.cta}</span>
                <ArrowIcon className="w-4 h-4" />
              </a>
              <a
                href="#collection"
                className="eyebrow text-plaster hover:text-ivory transition-colors duration-300 py-2"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </Reveal>
        </div>
      </header>
    );
  }

  return (
    <header id="top" className="relative min-h-svh pt-[72px] lg:pt-0 flex flex-col-reverse justify-end lg:grid lg:grid-cols-12">
      {/* Text column first in DOM on desktop, below portrait on mobile so head is never cropped */}
      <div className="relative z-10 lg:col-span-5 flex flex-col justify-center bg-obsidian lg:min-h-svh py-8 md:py-12 lg:py-0 px-6 md:px-12 lg:ps-[clamp(24px,6vw,120px)] lg:pe-12 border-t border-plaster/20 lg:border-t-0">
        <div>
          <Reveal>
            <img
              src="assets/brand/nun-needle-gold.svg"
              alt={t.meta.title}
              className="hidden lg:block h-16 w-auto mb-8"
            />
            <p className="eyebrow text-plaster mb-4 lg:mb-5">{t.hero.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.12}>
            <h1 className="f-display display-l text-ivory max-w-[14ch] mb-6 lg:mb-10">
              {t.hero.line}
            </h1>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="flex flex-col items-start gap-4 lg:gap-5">
              <a
                href="#concierge"
                className="inline-flex items-center justify-center gap-4 border border-ivory/40 px-8 py-4 lg:py-[18px] f-body text-ivory whitespace-nowrap hover:border-ivory hover:bg-navy transition-colors duration-300"
              >
                <span>{t.hero.cta}</span>
                <ArrowIcon className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#collection"
                className="inline-flex items-center gap-2 eyebrow text-plaster hover:text-ivory transition-colors duration-300 py-1 whitespace-nowrap"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Image column: compact above-the-fold portrait on mobile, 7 cols inline-end on lg+ */}
      <div className="relative w-full h-[38svh] sm:h-[46svh] lg:h-auto lg:col-span-7 lg:min-h-svh overflow-hidden">
        <div className="h-full w-full hero-scale">
          <ResponsiveImage
            base={heroImg.src!}
            alt={L(heroImg.alt!)}
            sizes="(min-width: 1024px) 58vw, 100vw"
            focal="50% 10%"
            priority
          />
        </div>
      </div>
    </header>
  );
}
