import { useRef, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import collection from '../content/collection.json';
import manifest from '../content/image-manifest.json';
import { useLang } from '../i18n/LanguageProvider';
import { AtelierDrawer, type PieceData } from './AtelierDrawer';
import { EditionGauge } from './EditionGauge';
import { Lightbox, type LightboxItem } from './Lightbox';
import { PlaceholderPanel } from './PlaceholderPanel';
import { ResponsiveImage } from './ResponsiveImage';
import { Reveal } from './Reveal';
import { PlusIcon } from './icons';

type ImageSlot = {
  src?: string;
  focal?: string;
  alt?: { ar: string; en: string };
  placeholder?: boolean;
  shot?: { ar: string; en: string };
};

type ManifestEntry = { w: number; h: number; widths: number[] };
const manifestMap = manifest as Record<string, ManifestEntry>;

function getFullSrc(base: string): string {
  const entry = manifestMap[base];
  const maxW = entry ? entry.widths[entry.widths.length - 1] : 1200;
  return `${base.replace(/^\//, '')}-${maxW}.jpg`;
}

export function Collection() {
  const { t, L } = useLang();
  const reduced = useReducedMotion();
  const [activePiece, setActivePiece] = useState<PieceData | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = (piece: (typeof collection.pieces)[number], clickedSlot: 'hero' | 'blueprint' | 'macro') => {
    const order: Array<'hero' | 'blueprint' | 'macro'> = ['hero', 'blueprint', 'macro'];
    const items: LightboxItem[] = [];
    let targetIdx = 0;

    for (const key of order) {
      const slot = piece.images[key] as ImageSlot;
      if (slot && !slot.placeholder && slot.src) {
        if (key === clickedSlot) targetIdx = items.length;
        items.push({
          src: getFullSrc(slot.src),
          alt: L(slot.alt!),
          caption: t.collection.shots[key],
          pieceName: L(piece.name),
        });
      }
    }
    if (items.length > 0) {
      setLightboxItems(items);
      setLightboxIdx(targetIdx);
    }
  };

  const renderSlot = (
    piece: (typeof collection.pieces)[number],
    slotKey: 'hero' | 'blueprint' | 'macro',
    aspectClass: string,
    sizes: string
  ) => {
    const slot = piece.images[slotKey] as ImageSlot;
    const shotTitle = t.collection.shots[slotKey];

    const content = slot.placeholder ? (
      <PlaceholderPanel
        shotTitle={shotTitle}
        description={L(slot.shot!)}
        aspectClass={aspectClass}
      />
    ) : (
      <button
        type="button"
        onClick={() => openLightbox(piece, slotKey)}
        aria-label={`${L(piece.name)} - ${shotTitle} (${t.collection.inspect})`}
        className={`group relative block w-full overflow-hidden text-start cursor-zoom-in ${aspectClass}`}
      >
        <ResponsiveImage
          base={slot.src!}
          alt={L(slot.alt!)}
          sizes={sizes}
          focal={slot.focal}
          className="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        <span className="pointer-events-none absolute bottom-3 end-3 bg-obsidian/80 border border-plaster/30 px-3 py-1 eyebrow text-ivory opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
          {t.collection.inspect}
        </span>
      </button>
    );

    return (
      <figure>
        <m.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(6% 0 0 0)' }}
          whileInView={reduced ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: reduced ? 0.2 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {content}
        </m.div>
        <figcaption className="eyebrow text-plaster mt-3">{shotTitle}</figcaption>
      </figure>
    );
  };

  return (
    <section id="collection" className="border-t border-plaster/20">
      <div className="container-x pt-24 pb-8 lg:pt-40 lg:pb-16">
        <Reveal>
          <p className="eyebrow text-plaster mb-4">{t.collection.eyebrow}</p>
          <h2 className="f-display display-xl text-ivory">{t.collection.title}</h2>
        </Reveal>
      </div>

      {collection.pieces.map((piece, idx) => {
        const reverseOrder = idx === 1;
        const imagesCol = (
          <div className="lg:col-span-7 flex flex-col gap-8">
            {renderSlot(piece, 'hero', 'aspect-[3/4]', '(min-width: 1024px) 55vw, 100vw')}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {renderSlot(piece, 'blueprint', 'aspect-[4/3]', '(min-width: 1024px) 26vw, 100vw')}
              {renderSlot(piece, 'macro', 'aspect-[4/3]', '(min-width: 1024px) 26vw, 100vw')}
            </div>
          </div>
        );

        const textCol = (
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <Reveal>
              <div className="flex items-center gap-4 mb-6">
                <span className="h-px w-10 bg-gold" aria-hidden="true" />
                <span className="num text-gold text-base">{piece.number}</span>
              </div>
              <p className="eyebrow text-plaster mb-3">{L(piece.line)}</p>
              <h3 className="f-display display-l text-ivory mb-6">{L(piece.name)}</h3>
              <p className="f-body text-ivory/90 mb-8">{L(piece.intro)}</p>
              <EditionGauge cap={piece.editionCap} allocated={piece.allocated} />
              <button
                type="button"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setActivePiece(piece as unknown as PieceData);
                }}
                className="inline-flex items-center gap-4 border border-ivory/40 px-9 py-[18px] f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300 cursor-pointer"
              >
                <PlusIcon className="w-4 h-4 text-gold" />
                <span>{t.collection.atelierButton}</span>
              </button>
            </Reveal>
          </div>
        );

        return (
          <article
            key={piece.id}
            id={`piece-${piece.number}`}
            className="section min-h-svh border-t border-plaster/20"
          >
            <div className="container-x grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {reverseOrder ? (
                <>
                  {textCol}
                  {imagesCol}
                </>
              ) : (
                <>
                  {imagesCol}
                  {textCol}
                </>
              )}
            </div>
          </article>
        );
      })}

      <AtelierDrawer
        piece={activePiece}
        onClose={() => setActivePiece(null)}
        triggerRef={triggerRef}
      />

      <Lightbox
        items={lightboxItems}
        index={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </section>
  );
}
