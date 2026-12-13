import { useEffect, useRef } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { ArrowIcon, CloseIcon } from './icons';

const REFERENCE_SIZES = [
  { size: '46', chest: '92', shoulder: '44.0', length: '72.0', sleeve: '62.0' },
  { size: '48', chest: '96', shoulder: '45.2', length: '73.5', sleeve: '63.0' },
  { size: '50', chest: '100', shoulder: '46.4', length: '75.0', sleeve: '64.0' },
  { size: '52', chest: '104', shoulder: '47.6', length: '76.5', sleeve: '65.0' },
  { size: '54', chest: '108', shoulder: '48.8', length: '78.0', sleeve: '66.0' },
  { size: '56', chest: '112', shoulder: '50.0', length: '79.5', sleeve: '67.0' },
  { size: '58', chest: '116', shoulder: '51.2', length: '80.5', sleeve: '67.5' },
  { size: '60', chest: '120', shoulder: '52.4', length: '81.5', sleeve: '68.0' },
];

export function FitGuideModal() {
  const { t } = useLang();
  const { fitGuideOpen, setFitGuideOpen, requestAllocation } = useDossier();
  const reduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!fitGuideOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setFitGuideOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [fitGuideOpen, setFitGuideOpen]);

  return (
    <AnimatePresence>
      {fitGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.15 : 0.35 }}
            onClick={() => setFitGuideOpen(false)}
            className="fixed inset-0 bg-obsidian/90"
            aria-hidden="true"
          />

          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="fit-guide-title"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reduced ? 0.15 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[960px] max-h-[90svh] overflow-y-auto bg-navy border border-plaster/25 p-8 md:p-12"
          >
            <div className="flex items-start justify-between gap-6 border-b border-plaster/20 pb-6 mb-8">
              <div>
                <p className="eyebrow text-plaster mb-2">{t.fitGuide.eyebrow}</p>
                <h3 id="fit-guide-title" className="f-display display-m text-ivory">
                  {t.fitGuide.title}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setFitGuideOpen(false)}
                aria-label={t.nav.close}
                className="p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            <p className="f-body text-ivory/90 max-w-[68ch] mb-10">{t.fitGuide.intro}</p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-10">
              <div className="lg:col-span-7">
                <p className="eyebrow text-plaster mb-4">{t.fitGuide.tableTitle}</p>
                <div className="overflow-x-auto border border-plaster/20 bg-obsidian">
                  <table className="w-full text-start border-collapse">
                    <thead>
                      <tr className="border-b border-plaster/25 bg-navy">
                        <th className="py-3.5 px-4 eyebrow text-gold text-start">
                          {t.fitGuide.columns.size}
                        </th>
                        <th className="py-3.5 px-4 eyebrow text-plaster text-start">
                          {t.fitGuide.columns.chest}
                        </th>
                        <th className="py-3.5 px-4 eyebrow text-plaster text-start">
                          {t.fitGuide.columns.shoulder}
                        </th>
                        <th className="py-3.5 px-4 eyebrow text-plaster text-start">
                          {t.fitGuide.columns.length}
                        </th>
                        <th className="py-3.5 px-4 eyebrow text-plaster text-start">
                          {t.fitGuide.columns.sleeve}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-plaster/15">
                      {REFERENCE_SIZES.map((row) => (
                        <tr key={row.size} className="hover:bg-navy/60 transition-colors">
                          <td className="py-3 px-4 num text-gold text-base">{row.size}</td>
                          <td className="py-3 px-4 num text-ivory text-base">{row.chest}</td>
                          <td className="py-3 px-4 num text-ivory/90 text-base">{row.shoulder}</td>
                          <td className="py-3 px-4 num text-ivory/90 text-base">{row.length}</td>
                          <td className="py-3 px-4 num text-ivory/90 text-base">{row.sleeve}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-6 border border-plaster/20 bg-obsidian p-6">
                <div>
                  <p className="eyebrow text-gold mb-3">{t.fitGuide.bespokeTitle}</p>
                  <p className="text-sm text-plaster mb-6 leading-relaxed">
                    {t.fitGuide.bespokeNote}
                  </p>

                  {/* Bespoke Jacket Architecture Line Diagram */}
                  <div className="flex justify-center py-4 mb-6 border-y border-plaster/15">
                    <svg
                      viewBox="0 0 220 210"
                      fill="none"
                      className="w-44 h-44 text-ivory/80"
                      aria-hidden="true"
                    >
                      <path
                        d="M78 24 L110 34 L142 24 L178 44 L194 148 L168 152 L156 80 L152 186 L68 186 L64 80 L52 152 L26 148 L42 44 Z"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <path d="M110 34 L94 94 L110 112 L126 94 Z" stroke="currentColor" strokeWidth="1" />
                      <line x1="110" y1="112" x2="110" y2="186" stroke="currentColor" strokeWidth="1" />
                      {/* Shoulder line (Gold) */}
                      <line x1="42" y1="40" x2="178" y2="40" stroke="#C7A340" strokeWidth="1" strokeDasharray="3 3" />
                      {/* Chest line (Gold) */}
                      <line x1="65" y1="88" x2="155" y2="88" stroke="#C7A340" strokeWidth="1" strokeDasharray="3 3" />
                      {/* Sleeve axis (Gold) */}
                      <line x1="184" y1="48" x2="198" y2="146" stroke="#C7A340" strokeWidth="1" strokeDasharray="3 3" />
                      {/* Back length axis (Gold) */}
                      <line x1="110" y1="22" x2="110" y2="196" stroke="#C7A340" strokeWidth="0.75" opacity="0.5" />
                    </svg>
                  </div>

                  <ul className="space-y-2.5">
                    {t.fitGuide.measurements.map((item, idx) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-ivory/90">
                        <span className="num text-gold text-xs mt-0.5">0{idx + 1}</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t border-plaster/20 pt-6">
              <button
                type="button"
                onClick={() => requestAllocation()}
                className="inline-flex items-center gap-4 border border-ivory/40 px-8 py-4 f-body text-ivory hover:border-ivory hover:bg-obsidian transition-colors duration-300 cursor-pointer"
              >
                <span>{t.fitGuide.cta}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
