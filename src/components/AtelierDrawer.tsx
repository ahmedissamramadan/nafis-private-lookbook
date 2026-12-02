import { useEffect, useRef } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useLang, type Localized } from '../i18n/LanguageProvider';
import { CloseIcon } from './icons';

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
            className="fixed inset-0 bg-obsidian/70"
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
            className="fixed inset-y-0 end-0 w-[min(560px,100vw)] bg-navy border-s border-plaster/20 overflow-y-auto p-8 md:p-12"
          >
            <div className="flex items-start justify-between gap-6 border-b border-plaster/20 pb-6 mb-4">
              <div>
                <span className="num text-gold text-sm block mb-2">{piece.number}</span>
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

            <dl>
              {ATELIER_KEYS.map((key) => {
                const isProposed = piece.proposed.includes(key);
                return (
                  <div key={key} className="border-b border-plaster/20 py-5">
                    <dt className="flex items-center gap-3 mb-2">
                      <span className="eyebrow text-plaster">{t.collection.labels[key]}</span>
                      {isProposed && (
                        <span className="eyebrow text-plaster/70 border border-plaster/30 px-2 py-0.5">
                          {t.collection.proposed}
                        </span>
                      )}
                    </dt>
                    <dd className="f-body text-ivory">{L(piece.atelier[key])}</dd>
                  </div>
                );
              })}
            </dl>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
