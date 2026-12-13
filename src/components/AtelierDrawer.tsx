import { useEffect, useRef } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useDossier } from '../context/DossierContext';
import { useLang, type Localized } from '../i18n/LanguageProvider';
import { ArrowIcon, BookmarkIcon, CloseIcon, RulerIcon } from './icons';

export interface PieceData {
  id: string;
  number: string;
  name: Localized;
  line: Localized;
  editionCap: number;
  allocated: number;
  proposed: string[];
  atelier: Record<
    'fabric' | 'construction' | 'shoulder' | 'lapel' | 'closure' | 'pockets' | 'lining' | 'trousers',
    Localized
  >;
}

interface AtelierDrawerProps {
  piece: PieceData | null;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

const ATELIER_KEYS = [
  'fabric',
  'construction',
  'shoulder',
  'lapel',
  'closure',
  'pockets',
  'lining',
  'trousers',
] as const;

export function AtelierDrawer({ piece, onClose, triggerRef }: AtelierDrawerProps) {
  const { dir, t, L } = useLang();
  const { hasPiece, togglePiece, requestAllocation, setFitGuideOpen } = useDossier();
  const reduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!piece) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      triggerRef.current?.focus();
    };
  }, [piece, onClose, triggerRef]);

  const slideX = dir === 'rtl' ? '-100%' : '100%';
  const saved = piece ? hasPiece(piece.id) : false;

  return (
    <AnimatePresence>
      {piece && (
        <div className="fixed inset-0 z-50">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.4 }}
            onClick={onClose}
            className="fixed inset-0 bg-obsidian/80"
            aria-hidden="true"
          />

          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="atelier-drawer-title"
            initial={reduced ? { opacity: 0 } : { x: slideX }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: slideX }}
            transition={{ duration: reduced ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 end-0 w-[min(560px,100vw)] bg-navy border-s border-plaster/20 flex flex-col"
          >
            <div className="flex items-start justify-between gap-6 border-b border-plaster/20 p-8 md:px-12 md:pt-10 md:pb-6 shrink-0">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="num text-gold text-sm">{piece.number}</span>
                  <span className="h-px w-6 bg-plaster/30" aria-hidden="true" />
                  <span className="eyebrow text-plaster">{L(piece.line)}</span>
                </div>
                <h3 id="atelier-drawer-title" className="f-display display-m text-ivory">
                  {L(piece.name)}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label={t.nav.close}
                className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-8 md:px-12 py-2">
              <dl>
                {ATELIER_KEYS.map((key) => (
                  <div key={key} className="border-b border-plaster/20 py-5">
                    <dt className="mb-2">
                      <span className="eyebrow text-plaster">{t.collection.labels[key]}</span>
                    </dt>
                    <dd className="f-body text-ivory">{L(piece.atelier[key])}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-plaster/20 bg-obsidian p-6 md:px-12 md:py-7 shrink-0 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => togglePiece(piece.id)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 border px-4 py-3 eyebrow transition-colors cursor-pointer ${
                    saved
                      ? 'border-gold text-gold bg-navy'
                      : 'border-plaster/40 text-ivory hover:border-ivory'
                  }`}
                >
                  <BookmarkIcon className="w-3.5 h-3.5" filled={saved} />
                  <span>{saved ? t.collection.shortlisted : t.collection.shortlist}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    setFitGuideOpen(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-plaster/40 px-4 py-3 eyebrow text-ivory hover:border-ivory transition-colors cursor-pointer"
                >
                  <RulerIcon className="w-3.5 h-3.5 text-gold" />
                  <span>{t.collection.fitGuide}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  requestAllocation({ pieceId: piece.id });
                }}
                className="w-full inline-flex items-center justify-center gap-4 border border-ivory/40 px-6 py-4 f-body text-ivory hover:border-ivory hover:bg-navy transition-colors duration-300 cursor-pointer"
              >
                <span>{t.collection.requestPiece}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
