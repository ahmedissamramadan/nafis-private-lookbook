import { useEffect, useRef } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'motion/react';
import collection from '../content/collection.json';
import { useDossier } from '../context/DossierContext';
import { useLang } from '../i18n/LanguageProvider';
import { ResponsiveImage } from './ResponsiveImage';
import { ArrowIcon, CloseIcon } from './icons';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function DossierDrawer() {
  const { lang, dir, t, L } = useLang();
  const {
    selectedIds,
    removePiece,
    clearDossier,
    dossierOpen,
    setDossierOpen,
    note,
    setNote,
    monogram,
    setMonogram,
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

  const handleExportPdf = () => {
    if (selectedPieces.length === 0) return;
    const win = window.open('', '_blank', 'width=920,height=1080');
    if (!win) return;

    const piecesHtml = selectedPieces
      .map((p) => {
        const remaining = Math.max(0, p.editionCap - p.allocated);
        return `
          <section class="piece">
            <div class="piece-head">
              <div>
                <div class="eyebrow">${escapeHtml(L(p.line))}</div>
                <h2>${escapeHtml(p.number)} ${escapeHtml(L(p.name))}</h2>
              </div>
              <div class="num" dir="ltr">0${remaining} / 0${p.editionCap}</div>
            </div>
            <p class="intro">${escapeHtml(L(p.intro))}</p>
            <dl>
              <div><dt>${escapeHtml(t.collection.labels.fabric)}</dt><dd>${escapeHtml(L(p.atelier.fabric))}</dd></div>
              <div><dt>${escapeHtml(t.collection.labels.construction)}</dt><dd>${escapeHtml(L(p.atelier.construction))}</dd></div>
              <div><dt>${escapeHtml(t.collection.labels.lapel)}</dt><dd>${escapeHtml(L(p.atelier.lapel))}</dd></div>
              <div><dt>${escapeHtml(t.collection.labels.lining)}</dt><dd>${escapeHtml(L(p.atelier.lining))}</dd></div>
            </dl>
          </section>`;
      })
      .join('');

    const html = `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(t.meta.title)} - ${escapeHtml(t.dossier.title)}</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 48px; font-family: Georgia, "Times New Roman", serif; color: #111; background: #fff; line-height: 1.6; }
    header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 1px solid #C7A340; padding-bottom: 20px; margin-bottom: 32px; }
    h1 { margin: 4px 0 0; font-size: 28px; font-weight: 400; }
    h2 { margin: 4px 0 0; font-size: 20px; font-weight: 400; }
    .eyebrow { font-family: system-ui, sans-serif; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #6B655D; }
    .num { color: #9A7B26; font-size: 16px; }
    .piece { border-bottom: 1px solid #E5E0D8; padding: 20px 0; page-break-inside: avoid; }
    .piece-head { display: flex; justify-content: space-between; align-items: baseline; }
    .intro { color: #3A322C; margin: 10px 0 16px; }
    dl { display: grid; grid-template-columns: 1fr 1fr; gap: 12px 24px; margin: 0; }
    dt { font-family: system-ui, sans-serif; font-size: 10px; letter-spacing: 0.14em; text-transform: uppercase; color: #6B655D; margin-bottom: 2px; }
    dd { margin: 0; font-size: 13px; }
    .meta-box { margin-top: 28px; border: 1px solid #C7A340; padding: 20px; background: #FAF8F4; }
    footer { margin-top: 40px; padding-top: 16px; border-top: 1px solid #E5E0D8; display: flex; justify-content: space-between; font-size: 11px; color: #6B655D; }
  </style>
</head>
<body>
  <header>
    <div>
      <div class="eyebrow">${escapeHtml(t.dossier.editionLabel)}</div>
      <h1>${escapeHtml(t.dossier.title)}</h1>
    </div>
    <div class="eyebrow">${escapeHtml(t.footer.cities)}</div>
  </header>
  ${piecesHtml}
  ${
    monogram.trim() || note.trim()
      ? `<div class="meta-box">
          ${monogram.trim() ? `<p><strong>${escapeHtml(t.dossier.monogramLabel)}:</strong> ${escapeHtml(monogram.trim())}</p>` : ''}
          ${note.trim() ? `<p><strong>${escapeHtml(t.dossier.noteLabel)}:</strong> ${escapeHtml(note.trim())}</p>` : ''}
        </div>`
      : ''
  }
  <footer>
    <span>${escapeHtml(t.footer.appointment)}</span>
    <span>${escapeHtml(t.footer.copyright)}</span>
  </footer>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;

    win.document.open();
    win.document.write(html);
    win.document.close();
  };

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

                  {/* Live Bemberg Lining Inscription Preview */}
                  <div className="border-b border-plaster/20 pb-6">
                    <label htmlFor="dossier-monogram" className="eyebrow text-plaster block mb-3">
                      {t.dossier.monogramLabel}
                    </label>
                    <input
                      id="dossier-monogram"
                      type="text"
                      maxLength={32}
                      value={monogram}
                      onChange={(e) => setMonogram(e.target.value)}
                      placeholder={t.dossier.monogramPlaceholder}
                      className="w-full bg-obsidian border border-plaster/30 focus:border-gold outline-none px-4 py-3 f-body text-ivory placeholder:text-plaster/60 mb-4"
                    />

                    <div className="bg-obsidian border border-plaster/25 p-5">
                      <p className="eyebrow text-plaster mb-3 text-center">
                        {t.dossier.monogramPreview}
                      </p>
                      <div className="border border-gold/50 px-5 py-5 text-center flex flex-col items-center gap-2.5">
                        <img
                          src="assets/brand/nun-needle-gold.svg"
                          alt=""
                          aria-hidden="true"
                          className="h-6 w-auto"
                        />
                        <span className="eyebrow text-plaster">{t.dossier.editionLabel}</span>
                        <span className="f-display text-xl text-gold tracking-wide">
                          {monogram.trim() || t.dossier.monogramDefault}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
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
                <div className="flex items-center justify-between gap-4 pt-1">
                  <button
                    type="button"
                    onClick={handleExportPdf}
                    className="eyebrow text-gold hover:text-ivory transition-colors py-1 cursor-pointer"
                  >
                    {t.dossier.exportPdf}
                  </button>
                  <button
                    type="button"
                    onClick={clearDossier}
                    className="eyebrow text-plaster hover:text-ivory transition-colors py-1 cursor-pointer"
                  >
                    {t.dossier.clear}
                  </button>
                </div>
              </div>
            )}
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
