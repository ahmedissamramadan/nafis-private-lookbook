import { useEffect, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useLang } from '../i18n/LanguageProvider';
import { ArrowIcon, CloseIcon } from './icons';

export interface LightboxItem {
  src: string;
  alt: string;
  caption: string;
  pieceName: string;
  isBlueprint?: boolean;
}

interface LightboxProps {
  items: LightboxItem[];
  index: number | null;
  onChangeIndex: (next: number) => void;
  onClose: () => void;
}

export function Lightbox({ items, index, onChangeIndex, onClose }: LightboxProps) {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const [zoomed, setZoomed] = useState(false);

  const active = index !== null ? items[index] : null;

  useEffect(() => {
    setZoomed(false);
  }, [index]);

  useEffect(() => {
    if (index === null) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [index, items.length, onChangeIndex, onClose]);

  return (
    <AnimatePresence>
      {active && index !== null && (
        <m.div
          role="dialog"
          aria-modal="true"
          aria-label={`${active.pieceName} - ${active.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.15 : 0.35 }}
          className="fixed inset-0 z-50 bg-obsidian flex flex-col justify-between p-6 md:p-10"
        >
          <div className="flex items-center justify-between border-b border-plaster/20 pb-4 shrink-0">
            <div className="flex items-baseline gap-4">
              <span dir="ltr" className="num text-gold text-sm">
                0{index + 1} / 0{items.length}
              </span>
              <span className="f-display text-lg text-ivory">{active.pieceName}</span>
              <span className="eyebrow text-plaster hidden sm:inline">{active.caption}</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="eyebrow text-plaster hover:text-gold border border-plaster/30 px-3 py-1.5 transition-colors cursor-pointer"
              >
                {zoomed ? t.collection.zoomOut : t.collection.zoomIn}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.nav.close}
                className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            onClick={() => setZoomed((z) => !z)}
            className={`relative flex-1 overflow-auto my-6 flex ${
              zoomed ? 'items-start justify-center cursor-zoom-out' : 'items-center justify-center cursor-zoom-in'
            }`}
          >
            <div
              className={
                active.isBlueprint
                  ? 'bg-obsidian border border-plaster/20 p-4 md:p-8 flex items-center justify-center'
                  : 'flex items-center justify-center'
              }
            >
              <img
                src={active.src}
                alt={active.alt}
                className={`transition-all duration-500 object-contain ${
                  active.isBlueprint ? 'invert hue-rotate-180 brightness-[0.95] contrast-[1.2] mix-blend-screen' : ''
                } ${
                  zoomed
                    ? 'w-[145vw] md:w-[1100px] max-w-none h-auto'
                    : 'max-h-[72vh] max-w-full'
                }`}
              />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-plaster/20 pt-4 shrink-0">
            <span className="eyebrow text-plaster sm:hidden">{active.caption}</span>
            <div className="flex items-center gap-4 ms-auto">
              <button
                type="button"
                onClick={() => onChangeIndex((index - 1 + items.length) % items.length)}
                aria-label={t.collection.prev}
                className="inline-flex items-center gap-2 border border-plaster/30 px-4 py-2 eyebrow text-ivory hover:border-gold hover:text-gold transition-colors cursor-pointer"
              >
                <ArrowIcon className="w-4 h-4 rotate-180" />
                <span>{t.collection.prev}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((index + 1) % items.length)}
                aria-label={t.collection.next}
                className="inline-flex items-center gap-2 border border-plaster/30 px-4 py-2 eyebrow text-ivory hover:border-gold hover:text-gold transition-colors cursor-pointer"
              >
                <span>{t.collection.next}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
