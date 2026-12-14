import { useRef, useState } from 'react';
import { m, useReducedMotion } from 'motion/react';
import collection from '../content/collection.json';
import manifest from '../content/image-manifest.json';
import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { AtelierDrawer, type PieceData } from './AtelierDrawer';
import { EditionGauge } from './EditionGauge';
import { Lightbox, type LightboxItem } from './Lightbox';
import { PlaceholderPanel } from './PlaceholderPanel';
import { ResponsiveImage } from './ResponsiveImage';
import { Reveal } from './Reveal';
import { ArrowIcon, BookmarkIcon, PlusIcon, RulerIcon } from './icons';

type SlotKey = 'hero' | 'studio' | 'macro' | 'blueprint';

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
  const { hasPiece, togglePiece, requestAllocation, setFitGuideOpen } = useDossier();
  const reduced = useReducedMotion();
  const [activePiece, setActivePiece] = useState<PieceData | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [filterId, setFilterId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const visiblePieces = filterId
    ? collection.pieces.filter((p) => p.id === filterId)
    : collection.pieces;

  const openLightbox = (
    piece: (typeof collection.pieces)[number],
    clickedSlot: SlotKey
  ) => {
    const order: SlotKey[] = ['hero', 'studio', 'macro', 'blueprint'];
    const items: LightboxItem[] = [];
    let targetIdx = 0;

    for (const key of order) {
      const slot = (piece.images as Record<string, ImageSlot | undefined>)[key];
      if (slot && !slot.placeholder && slot.src) {
        if (key === clickedSlot) targetIdx = items.length;
        items.push({
          src: getFullSrc(slot.src),
          alt: L(slot.alt!),
          caption: t.collection.shots[key],
          pieceName: L(piece.name),
          isBlueprint: key === 'blueprint',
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
    slotKey: SlotKey,
    aspectClass: string,
    sizes: string
  ) => {
    const slot = (piece.images as Record<string, ImageSlot | undefined>)[slotKey];
    if (!slot) return null;
    const shotTitle = t.collection.shots[slotKey];
    const isBlueprint = slotKey === 'blueprint';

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
        className={`group relative block w-full overflow-hidden text-start cursor-zoom-in ${aspectClass} ${
          isBlueprint ? 'bg-obsidian border border-plaster/20 p-3 md:p-5 flex items-center justify-center' : ''
        }`}
      >
        <ResponsiveImage
          base={slot.src!}
          alt={L(slot.alt!)}
          sizes={sizes}
          focal={slotKey === 'hero' ? '50% 8%' : slot.focal}
          className={
            isBlueprint
              ? '!object-contain invert hue-rotate-180 brightness-[0.95] contrast-[1.2] mix-blend-screen transition-transform duration-700 ease-out group-hover:scale-[1.03]'
              : 'transition-transform duration-700 ease-out group-hover:scale-[1.02]'
          }
        />
        <span className="pointer-events-none absolute bottom-3 end-3 bg-obsidian/85 border border-plaster/30 px-3 py-1 eyebrow text-ivory opacity-75 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
          {t.collection.inspect}
        </span>
      </button>
    );

    return (
      <figure>
        <m.div
          initial={reduced ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(6% 0 0 0)' }}
          whileInView={reduced ? { opacity: 1 } : { opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
          viewport={{ once: true, amount: 0.05 }}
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
      <div className="container-x pt-24 pb-16 lg:pt-40 lg:pb-24">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div>
              <p className="eyebrow text-plaster mb-4">{t.collection.eyebrow}</p>
              <h2 className="f-display display-xl text-ivory">{t.collection.title}</h2>
            </div>

            <div className="flex flex-wrap items-center gap-3" role="tablist" aria-label={t.collection.indexEyebrow}>
              <button
                type="button"
                role="tab"
                aria-selected={filterId === null}
                onClick={() => setFilterId(null)}
                className={`border px-4 py-2 eyebrow transition-colors cursor-pointer ${
                  filterId === null
                    ? 'border-gold text-gold bg-navy'
                    : 'border-plaster/30 text-plaster hover:text-ivory hover:border-ivory/60'
                }`}
              >
                {t.collection.filterAll}
              </button>
              {collection.pieces.map((p) => {
                const active = filterId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilterId((prev) => (prev === p.id ? null : p.id))}
                    className={`border px-4 py-2 eyebrow transition-colors cursor-pointer ${
                      active
                        ? 'border-gold text-gold bg-navy'
                        : 'border-plaster/30 text-plaster hover:text-ivory hover:border-ivory/60'
                    }`}
                  >
                    {L(p.line)}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Edition Index Overview: Horizontal swipe strip on mobile, responsive grid on md+ */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
          {collection.pieces.map((piece) => {
            const remaining = Math.max(0, piece.editionCap - piece.allocated);
            const saved = hasPiece(piece.id);
            const isDimmed = filterId !== null && filterId !== piece.id;
            const hoverSlot = (piece.images as Record<string, ImageSlot | undefined>).studio ?? piece.images.macro;
            return (
              <div
                key={piece.id}
                className={`group min-w-[80vw] sm:min-w-[58vw] md:min-w-0 snap-center border border-plaster/20 bg-navy flex flex-col transition-opacity duration-300 ${
                  isDimmed ? 'opacity-45 hover:opacity-100' : 'opacity-100'
                }`}
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-obsidian">
                  <ResponsiveImage
                    base={piece.images.hero.src}
                    alt={L(piece.images.hero.alt)}
                    sizes="(min-width: 768px) 30vw, 80vw"
                    focal="50% 8%"
                    className="transition-opacity duration-700 ease-out group-hover:opacity-0"
                  />
                  {hoverSlot?.src && (
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-out">
                      <ResponsiveImage
                        base={hoverSlot.src}
                        alt={L(hoverSlot.alt!)}
                        sizes="(min-width: 768px) 30vw, 100vw"
                        focal={hoverSlot.focal ?? '50% 15%'}
                        className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 bg-obsidian/90 border-t border-plaster/20 px-4 py-3 flex items-center justify-between gap-2 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300">
                    <a
                      href={`#piece-${piece.number}`}
                      onClick={() => setFilterId(null)}
                      className="inline-flex items-center gap-2 eyebrow text-ivory hover:text-gold transition-colors"
                    >
                      <span>{t.collection.inspectChapter}</span>
                      <ArrowIcon className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => togglePiece(piece.id)}
                      aria-label={saved ? t.collection.shortlisted : t.collection.shortlist}
                      className={`p-1.5 transition-colors cursor-pointer ${
                        saved ? 'text-gold' : 'text-plaster hover:text-ivory'
                      }`}
                    >
                      <BookmarkIcon className="w-4 h-4" filled={saved} />
                    </button>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5">
                        <span className="num text-gold text-sm">{piece.number}</span>
                        <span className="h-px w-4 bg-plaster/30" aria-hidden="true" />
                        <span className="eyebrow text-plaster">{L(piece.line)}</span>
                      </div>
                      <span dir="ltr" className="num text-gold text-sm">
                        0{remaining} / 0{piece.editionCap}
                      </span>
                    </div>
                    <a
                      href={`#piece-${piece.number}`}
                      onClick={() => setFilterId(null)}
                      className="block f-display text-2xl text-ivory hover:text-gold transition-colors mb-2"
                    >
                      {L(piece.name)}
                    </a>
                    <p className="text-sm text-plaster line-clamp-2">{L(piece.atelier.fabric)}</p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-plaster/20 pt-4">
                    <a
                      href={`#piece-${piece.number}`}
                      onClick={() => setFilterId(null)}
                      className="eyebrow text-ivory hover:text-gold transition-colors"
                    >
                      {t.collection.inspectChapter}
                    </a>
                    <button
                      type="button"
                      onClick={() => requestAllocation({ pieceId: piece.id })}
                      className="eyebrow text-plaster hover:text-ivory transition-colors cursor-pointer"
                    >
                      {t.collection.requestPiece}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {visiblePieces.map((piece, idx) => {
        const reverseOrder = idx % 2 === 1;
        const saved = hasPiece(piece.id);
        const secondaryKeys: SlotKey[] = (['studio', 'macro', 'blueprint'] as SlotKey[]).filter(
          (k) => Boolean((piece.images as Record<string, ImageSlot | undefined>)[k])
        );
        const imagesCol = (
          <div className="lg:col-span-7 flex flex-col gap-8">
            {renderSlot(piece, 'hero', 'aspect-[3/4]', '(min-width: 1024px) 55vw, 100vw')}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {secondaryKeys.map((key) =>
                renderSlot(
                  piece,
                  key,
                  key === 'studio' ? 'aspect-[3/4]' : 'aspect-[4/3]',
                  '(min-width: 1024px) 26vw, 100vw'
                )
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

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setActivePiece(piece as unknown as PieceData);
                    }}
                    className="inline-flex items-center gap-4 border border-ivory/40 px-8 py-[16px] f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300 cursor-pointer"
                  >
                    <PlusIcon className="w-4 h-4 text-gold" />
                    <span>{t.collection.atelierButton}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => requestAllocation({ pieceId: piece.id })}
                    className="inline-flex items-center gap-4 border border-plaster/40 px-8 py-[16px] f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300 cursor-pointer"
                  >
                    <span>{t.collection.requestPiece}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-3">
                  <button
                    type="button"
                    onClick={() => togglePiece(piece.id)}
                    className={`inline-flex items-center gap-2 eyebrow transition-colors cursor-pointer ${
                      saved ? 'text-gold' : 'text-plaster hover:text-ivory'
                    }`}
                  >
                    <BookmarkIcon className="w-3.5 h-3.5" filled={saved} />
                    <span>{saved ? t.collection.shortlisted : t.collection.shortlist}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFitGuideOpen(true)}
                    className="inline-flex items-center gap-2 eyebrow text-plaster hover:text-ivory transition-colors cursor-pointer"
                  >
                    <RulerIcon className="w-3.5 h-3.5 text-gold" />
                    <span>{t.collection.fitGuide}</span>
                  </button>
                </div>
              </div>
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
