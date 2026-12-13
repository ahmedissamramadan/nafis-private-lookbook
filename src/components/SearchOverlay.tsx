import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import collection from '../content/collection.json';
import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { ArrowIcon, CloseIcon, SearchIcon } from './icons';
import { ResponsiveImage } from './ResponsiveImage';

export function SearchOverlay() {
  const { t, L } = useLang();
  const { searchOpen, setSearchOpen } = useDossier();
  const reduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [activeLine, setActiveLine] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [searchOpen, setSearchOpen]);

  const lines = useMemo(
    () =>
      collection.pieces.map((p) => ({
        id: p.id,
        label: L(p.line),
      })),
    [L]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return collection.pieces.filter((piece) => {
      if (activeLine && piece.id !== activeLine) return false;
      if (!q) return true;
      const haystack = [
        piece.number,
        piece.name.ar,
        piece.name.en,
        piece.line.ar,
        piece.line.en,
        piece.intro.ar,
        piece.intro.en,
        ...Object.values(piece.atelier).flatMap((v) => [v.ar, v.en]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, activeLine]);

  const jumpToPiece = (pieceNumber: string) => {
    setSearchOpen(false);
    const target = document.getElementById(`piece-${pieceNumber}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-50">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.35 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-obsidian/85"
            aria-hidden="true"
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.searchAria}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: -20 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: reduced ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 bg-navy border-b border-plaster/20 max-h-[88svh] overflow-y-auto"
          >
            <div className="container-x py-8 md:py-10">
              <div className="flex items-center justify-between gap-4 border-b border-plaster/20 pb-5 mb-8">
                <div className="flex items-center gap-4 flex-1">
                  <SearchIcon className="w-5 h-5 text-gold shrink-0" />
                  <input
                    ref={inputRef}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t.search.placeholder}
                    className="w-full bg-transparent border-0 outline-none f-body text-ivory placeholder:text-plaster/70"
                  />
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <span className="hidden md:inline eyebrow text-plaster">{t.search.hint}</span>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    aria-label={t.nav.close}
                    className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-3 lg:border-e lg:border-plaster/20 lg:pe-8">
                  <p className="eyebrow text-plaster mb-5">{t.search.linesTitle}</p>
                  <div className="flex flex-wrap lg:flex-col gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveLine(null)}
                      className={`text-start f-body transition-colors cursor-pointer py-1 ${
                        activeLine === null
                          ? 'text-gold'
                          : 'text-ivory/80 hover:text-ivory'
                      }`}
                    >
                      {t.search.allLines}
                    </button>
                    {lines.map((line) => (
                      <button
                        key={line.id}
                        type="button"
                        onClick={() =>
                          setActiveLine((prev) => (prev === line.id ? null : line.id))
                        }
                        className={`text-start f-body transition-colors cursor-pointer py-1 ${
                          activeLine === line.id
                            ? 'text-gold'
                            : 'text-ivory/80 hover:text-ivory'
                        }`}
                      >
                        {line.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-9">
                  <p className="eyebrow text-plaster mb-5">{t.search.editionsTitle}</p>
                  {results.length === 0 ? (
                    <p className="f-body text-plaster py-6">{t.search.empty}</p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {results.map((piece) => {
                        const remaining = Math.max(0, piece.editionCap - piece.allocated);
                        return (
                          <button
                            key={piece.id}
                            type="button"
                            onClick={() => jumpToPiece(piece.number)}
                            className="group text-start border border-plaster/20 bg-obsidian hover:border-ivory/50 transition-colors duration-300 cursor-pointer flex flex-col"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden">
                              <ResponsiveImage
                                base={piece.images.hero.src}
                                alt={L(piece.images.hero.alt)}
                                sizes="(min-width: 1024px) 22vw, 100vw"
                                focal={piece.images.hero.focal}
                                className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                              />
                            </div>
                            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                              <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <span className="eyebrow text-plaster">{L(piece.line)}</span>
                                  <span dir="ltr" className="num text-gold text-sm">
                                    0{remaining} / 0{piece.editionCap}
                                  </span>
                                </div>
                                <h3 className="f-display text-xl text-ivory mb-2">
                                  {L(piece.name)}
                                </h3>
                                <p className="text-sm text-plaster line-clamp-2">
                                  {L(piece.atelier.fabric)}
                                </p>
                              </div>
                              <span className="inline-flex items-center gap-2 eyebrow text-ivory group-hover:text-gold transition-colors">
                                <span>{t.search.openChapter}</span>
                                <ArrowIcon className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
