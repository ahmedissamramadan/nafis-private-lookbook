import { useEffect, useRef } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import collection from '../content/collection.json';
import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { ResponsiveImage } from './ResponsiveImage';
import { ArrowIcon, CloseIcon } from './icons';

export function DossierDrawer() {
  const { dir, t, L } = useLang();
  const {
    selectedIds,
    removePiece,
    clearDossier,
    dossierOpen,
    setDossierOpen,
    note,
    setNote,
    requestAllocation,
  } = useDossier();
  const reduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!dossierOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setDossierOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dossierOpen, setDossierOpen]);

  const selectedPieces = collection.pieces.filter((p) => selectedIds.includes(p.id));
  const slideX = dir === 'rtl' ? '-100%' : '100%';

  return (
    <AnimatePresence>
      {dossierOpen && (
        <div className="fixed inset-0 z-50">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.35 }}
            onClick={() => setDossierOpen(false)}
            className="fixed inset-0 bg-obsidian/80"
            aria-hidden="true"
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-drawer-title"
            initial={reduced ? { opacity: 0 } : { x: slideX }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: slideX }}
            transition={{ duration: reduced ? 0.2 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 end-0 w-[min(520px,100vw)] bg-navy border-s border-plaster/20 flex flex-col"
          >
            <div className="flex items-start justify-between gap-6 border-b border-plaster/20 p-8 md:px-10 md:pt-10 md:pb-6 shrink-0">
              <div>
                <p className="eyebrow text-plaster mb-2">{t.dossier.eyebrow}</p>
                <div className="flex items-baseline gap-3">
                  <h3 id="dossier-drawer-title" className="f-display display-m text-ivory">
                    {t.dossier.title}
                  </h3>
                  {selectedPieces.length > 0 && (
                    <span dir="ltr" className="num text-gold text-base">
                      0{selectedPieces.length}
                    </span>
                  )}
                </div>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setDossierOpen(false)}
                aria-label={t.nav.close}
                className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 md:px-10">
              {selectedPieces.length === 0 ? (
                <div className="py-12">
                  <h4 className="f-display text-2xl text-ivory mb-4">{t.dossier.emptyTitle}</h4>
                  <p className="f-body text-plaster mb-8">{t.dossier.emptyBody}</p>
                  <a
                    href="#collection"
                    onClick={() => setDossierOpen(false)}
                    className="inline-flex items-center gap-3 border border-ivory/40 px-7 py-3.5 f-body text-ivory hover:border-ivory hover:bg-obsidian transition-colors"
                  >
                    <span>{t.dossier.browseCollection}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </a>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <ul className="divide-y divide-plaster/20 border-b border-plaster/20">
                    {selectedPieces.map((piece) => {
                      const remaining = Math.max(0, piece.editionCap - piece.allocated);
                      return (
                        <li key={piece.id} className="py-5 first:pt-0 flex gap-5">
                          <div className="w-20 aspect-[3/4] shrink-0 overflow-hidden bg-obsidian border border-plaster/20">
                            <ResponsiveImage
                              base={piece.images.hero.src}
                              alt={L(piece.images.hero.alt)}
                              sizes="80px"
                              focal={piece.images.hero.focal}
                            />
                          </div>
                          <div className="flex-1 flex flex-col justify-between gap-2">
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1">
                                <span className="eyebrow text-plaster">{L(piece.line)}</span>
                                <span dir="ltr" className="num text-gold text-xs">
                                  0{remaining} / 0{piece.editionCap}
                                </span>
                              </div>
                              <p className="f-display text-xl text-ivory">{L(piece.name)}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removePiece(piece.id)}
                              className="self-start eyebrow text-plaster hover:text-ivory transition-colors cursor-pointer"
                            >
                              {t.dossier.remove}
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="pt-2">
                    <label htmlFor="dossier-note" className="eyebrow text-plaster block mb-3">
                      {t.dossier.noteLabel}
                    </label>
                    <textarea
                      id="dossier-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder={t.dossier.notePlaceholder}
                      className="w-full bg-obsidian border border-plaster/30 focus:border-gold outline-none p-4 f-body text-ivory placeholder:text-plaster/60 resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {selectedPieces.length > 0 && (
              <div className="border-t border-plaster/20 bg-obsidian p-6 md:px-10 md:py-7 shrink-0 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => requestAllocation()}
                  className="w-full inline-flex items-center justify-center gap-4 border border-ivory/40 px-6 py-4 f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300 cursor-pointer"
                >
                  <span>{t.dossier.proceed}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={clearDossier}
                  className="self-center eyebrow text-plaster hover:text-ivory transition-colors py-1 cursor-pointer"
                >
                  {t.dossier.clear}
                </button>
              </div>
            )}
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
