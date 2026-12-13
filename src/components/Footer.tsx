import collection from '../content/collection.json';
import { useLang } from '../i18n/LanguageProvider';

export function Footer() {
  const { t, L, toggle } = useLang();

  return (
    <footer className="border-t border-plaster/20 bg-obsidian">
      <div className="container-x py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-plaster/20">
          <div className="md:col-span-5 flex flex-col gap-5">
            <img src="assets/brand/nun-needle-gold.svg" alt={t.meta.title} className="h-8 w-auto self-start" />
            <p className="f-body text-plaster max-w-[38ch]">{t.footer.etiquette}</p>
            <p className="eyebrow text-gold">{t.footer.appointment}</p>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow text-plaster mb-5">{t.footer.columns.house}</p>
            <ul className="space-y-3">
              <li>
                <a href="#house" className="f-body text-ivory/85 hover:text-gold transition-colors">
                  {t.nav.house}
                </a>
              </li>
              <li>
                <a href="#collection" className="f-body text-ivory/85 hover:text-gold transition-colors">
                  {t.nav.collection}
                </a>
              </li>
              <li>
                <a href="#ritual" className="f-body text-ivory/85 hover:text-gold transition-colors">
                  {t.nav.ritual}
                </a>
              </li>
              <li>
                <a href="#salons" className="f-body text-ivory/85 hover:text-gold transition-colors">
                  {t.nav.salons}
                </a>
              </li>
              <li>
                <a href="#concierge" className="f-body text-ivory/85 hover:text-gold transition-colors">
                  {t.nav.concierge}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="eyebrow text-plaster mb-5">{t.footer.columns.editions}</p>
            <ul className="space-y-3">
              {collection.pieces.map((p) => (
                <li key={p.id}>
                  <a
                    href={`#piece-${p.number}`}
                    className="inline-flex items-baseline gap-3 f-body text-ivory/85 hover:text-gold transition-colors"
                  >
                    <span className="num text-gold text-xs">{p.number}</span>
                    <span>{L(p.name)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="eyebrow text-plaster">{t.footer.cities}</p>
          <p className="text-xs text-plaster">{t.footer.copyright}</p>
          <button
            type="button"
            onClick={toggle}
            aria-label={t.nav.toggleAria}
            className="eyebrow text-gold border border-plaster/30 px-3 py-1.5 hover:border-gold transition-colors cursor-pointer"
          >
            {t.nav.toggleLabel}
          </button>
        </div>
      </div>
    </footer>
  );
}
