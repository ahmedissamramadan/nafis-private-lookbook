import { useRef, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import collection from '../content/collection.json';
import { useLang } from '../i18n/LanguageProvider';
import { AtelierDrawer, type PieceData } from './AtelierDrawer';
import { EditionGauge } from './EditionGauge';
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

export function Collection() {
  const { t, L } = useLang();
  const reduced = useReducedMotion();
  const [activePiece, setActivePiece] = useState<PieceData | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const renderSlot = (slot: ImageSlot, shotTitle: string, aspectClass: string, sizes: string) => {
    const content = slot.placeholder ? (
      <PlaceholderPanel
        shotTitle={shotTitle}
        description={L(slot.shot!)}
        aspectClass={aspectClass}
      />
    ) : (
      <div className={aspectClass}>
        <ResponsiveImage
          base={slot.src!}
          alt={L(slot.alt!)}
          sizes={sizes}
          focal={slot.focal}
        />
      </div>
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
            {renderSlot(
              piece.images.hero as ImageSlot,
              t.collection.shots.hero,
              'aspect-[3/4]',
              '(min-width: 1024px) 55vw, 100vw'
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {renderSlot(
                piece.images.blueprint as ImageSlot,
                t.collection.shots.blueprint,
                'aspect-[4/3]',
                '(min-width: 1024px) 26vw, 100vw'
              )}
              {renderSlot(
                piece.images.macro as ImageSlot,
                t.collection.shots.macro,
                'aspect-[4/3]',
                '(min-width: 1024px) 26vw, 100vw'
              )}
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
    </section>
  );
}
