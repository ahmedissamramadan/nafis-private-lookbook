import { useState } from 'react';
import collection from '../content/collection.json';
import manifest from '../content/image-manifest.json';
import { useLang } from '../i18n/LanguageProvider';
import { Lightbox, type LightboxItem } from './Lightbox';
import { ResponsiveImage } from './ResponsiveImage';
import { Reveal } from './Reveal';

type ManifestEntry = { w: number; h: number; widths: number[] };
const manifestMap = manifest as Record<string, ManifestEntry>;

function getFullSrc(base: string): string {
  const entry = manifestMap[base];
  const maxW = entry ? entry.widths[entry.widths.length - 1] : 1200;
  return `${base.replace(/^\//, '')}-${maxW}.jpg`;
}

export function StudioPresence() {
  const { t, L } = useLang();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { panorama, plates } = collection.studioPresence;

  const lightboxItems: LightboxItem[] = [
    {
      src: getFullSrc(panorama.src),
      alt: L(panorama.alt),
      caption: L(panorama.caption),
      pieceName: t.studioPresence.title,
    },
    ...plates.map((plate) => ({
      src: getFullSrc(plate.src),
      alt: L(plate.alt),
      caption: L(plate.caption),
      pieceName: t.studioPresence.title,
    })),
  ];

  return (
    <section id="studio-presence" className="section border-t border-plaster/20 bg-obsidian">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="eyebrow text-gold mb-4">{t.studioPresence.eyebrow}</p>
              <h2 className="f-display display-xl text-ivory">{t.studioPresence.title}</h2>
            </div>
            <p className="f-body text-plaster max-w-[44ch]">{t.studioPresence.subtitle}</p>
          </div>
        </Reveal>

        <Reveal>
          <figure className="group mb-8 border border-plaster/20 bg-navy overflow-hidden">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              aria-label={t.studioPresence.expandLabel}
              className="block w-full text-start cursor-zoom-in overflow-hidden"
            >
              <div className="aspect-[21/9] w-full overflow-hidden">
                <ResponsiveImage
                  base={panorama.src}
                  alt={L(panorama.alt)}
                  sizes="(min-width: 1024px) 90vw, 100vw"
                  focal={panorama.focal}
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </div>
            </button>
            <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-plaster/20 px-6 py-4">
              <span className="eyebrow text-plaster">{L(panorama.caption)}</span>
              <span className="eyebrow text-gold">{t.studioPresence.modelCredit}</span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {plates.map((plate, idx) => (
            <Reveal key={plate.id} delay={idx * 0.08}>
              <figure className="group border border-plaster/20 bg-navy overflow-hidden">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx + 1)}
                  aria-label={t.studioPresence.expandLabel}
                  className="block w-full text-start cursor-zoom-in overflow-hidden"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <ResponsiveImage
                      base={plate.src}
                      alt={L(plate.alt)}
                      sizes="(min-width: 768px) 45vw, 100vw"
                      focal={plate.focal}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                </button>
                <figcaption className="border-t border-plaster/20 px-6 py-4">
                  <span className="eyebrow text-plaster">{L(plate.caption)}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        items={lightboxItems}
        index={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </section>
  );
}
